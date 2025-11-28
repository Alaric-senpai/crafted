"use server"

import { createAccount as serverCreateAccount, login as serverLogin, getCurrentUser as serverGetCurrentUser, logout as serverLogout, createUserProfile as serverCreateUserProfile, isHandleAvailable as serverIsHandleAvailable } from '@/services/auth'
import { headers } from 'next/headers'
import { OAuthProvider } from 'node-appwrite'
import { z } from 'zod'
import { ROUTES } from '@/constants'
import { setSession, clearSession, setCookie } from '@/lib/cookies/cookies'
import { ActionMode } from '@/components/forms/social-login'
import { CreateAdminClient, CreateClientSession } from './clients'
import { sendWelcomeEmail } from './mailing'
import { generateHandle } from './utils'
import { getCurrentSession, getCurrentUser } from '@/services/users'
import chalk from 'chalk'
import { withRetry } from './helpers'

// Validation schemas
const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

export type AuthResult = {
  success: boolean
  error?: string
  redirectTo?: string
}

// Get the current origin for OAuth redirects
async function getOrigin() {
  const headersList = await headers()
  const host = headersList.get('host')
  const protocol = headersList.get('x-forwarded-proto') || 'http'
  return `${protocol}://${host}`
}

// Login with email and password
export async function loginAction(prevState: any, formData: FormData): Promise<AuthResult> {
  try {
    const data = {
      email: formData.get('email') as string,
      password: formData.get('password') as string,
    }

    // Validate input
    const validatedData = loginSchema.parse(data)

    // Attempt login
    const session = await withRetry(() => serverLogin(validatedData.email, validatedData.password), 3, 1000, 'loginAction')

    // Set session cookie
    if (session && session.$id) {
      await setSession(session.$id)
    }

    return {
      success: true,
      redirectTo: ROUTES.DASHBOARD,
    }
  } catch (error: any) {
    console.error('Login error:', error)

    if (error.code === 401) {
      return {
        success: false,
        error: 'Invalid email or password',
      }
    }

    if (error.name === 'ZodError') {
      return {
        success: false,
        error: error.errors[0]?.message || 'Validation error',
      }
    }

    return {
      success: false,
      error: error.message || 'Failed to sign in. Please try again.',
    }
  }
}

// Register new user
export async function registerAction(prevState: any, formData: FormData): Promise<AuthResult> {
  try {
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      password: formData.get('password') as string,
      confirmPassword: formData.get('confirmPassword') as string,
    }

    // Validate input
    const validatedData = registerSchema.parse(data)

    // Check if user already exists (i.e. already logged in)
    try {
      const client = await CreateClientSession()
      if (client) {
        try {
          await client.accounts.get()
          return {
            success: false,
            error: 'You are already logged in',
          }
        } catch {
          // not actually logged in, continue
        }
      }
    } catch (err) {
      // ignore and continue
    }

    // Create account
    const session = await withRetry(() => serverCreateAccount(
      validatedData.email,
      validatedData.password,
      validatedData.name
    ), 3, 1000, 'registerAction')

    // Set session cookie
    if (session && session.$id) {
      await setSession(session.$id)
    }

    // Send welcome email
    try {
      await withRetry(() => sendWelcomeEmail(validatedData.email, validatedData.name), 2, 1000, 'sendWelcomeEmail')
    } catch (emailError) {
      console.error('Failed to send welcome email:', emailError)
      // Don't fail registration if email fails
    }

    return {
      success: true,
      redirectTo: ROUTES.DASHBOARD,
    }
  } catch (error: any) {
    console.error('Registration error:', error)

    if (error.code === 409) {
      return {
        success: false,
        error: 'An account with this email already exists',
      }
    }

    if (error.name === 'ZodError') {
      return {
        success: false,
        error: error.errors[0]?.message || 'Validation error',
      }
    }

    return {
      success: false,
      error: error.message || 'Failed to create account. Please try again.',
    }
  }
}

// Logout user
export async function logoutAction(): Promise<AuthResult> {
  try {
    await withRetry(() => serverLogout(), 2, 1000, 'logoutAction')

    // Clear session cookie
    await clearSession()

    return {
      success: true,
      redirectTo: ROUTES.HOME,
    }
  } catch (error: any) {
    console.error('Logout error:', error)

    // Clear session cookie even if logout fails
    await clearSession()

    return {
      success: false,
      error: 'Failed to logout. Please try again.',
    }
  }
}

// GitHub OAuth login
export async function githubLoginAction(mode: ActionMode = 'login'): Promise<AuthResult> {
  const origin = await getOrigin()
  const successUrl = `${origin}/auth/oauth-callback`
  const failureUrl = `${origin}/auth/${mode == 'login' ? 'sign-in' : 'register'}?error=oauth_failed`


  try {
    // Create OAuth2 session
    const { accounts: account } = await CreateAdminClient()
    const redirectUrl = await withRetry(async () => {
      return await account.createOAuth2Token(
        OAuthProvider.Github,
        successUrl,
        failureUrl
      )
    })

    if (redirectUrl) {
      return { success: true, redirectTo: redirectUrl.toString() }
    }
  } catch (error: any) {
    console.error('GitHub OAuth error:', error)
    return { success: false, error: 'OAuth redirect failed', redirectTo: failureUrl }
  }
  return { success: false, error: 'Failed to create OAuth redirect', redirectTo: failureUrl }
}

// Google OAuth login
export async function googleLoginAction(mode: ActionMode = 'login'): Promise<AuthResult> {
  const origin = await getOrigin()
  const successUrl = `${origin}/auth/oauth-callback`
  const failureUrl = `${origin}/auth/${mode == 'login' ? 'sign-in' : 'register'}?error=oauth_failed`

  try {
    // Create OAuth2 session
    const { accounts: account } = await CreateAdminClient()
    const redirectUrl = await withRetry(() => account.createOAuth2Token(
      OAuthProvider.Google,
      successUrl,
      failureUrl

    ), 3, 1000, 'googleOAuth')
    if (redirectUrl) {
      return { success: true, redirectTo: redirectUrl.toString() }
    }

  } catch (error: any) {
    console.error('Google OAuth error:', error)
    return { success: false, error: 'OAuth redirect failed', redirectTo: failureUrl }
  }
  return { success: false, error: 'Failed to create OAuth redirect', redirectTo: failureUrl }
}

// Handle OAuth callback
export async function handleOAuthCallback(userId: string, secret: string): Promise<AuthResult> {
  try {

    const { accounts: account } = await CreateAdminClient()
    // Create session from OAuth callback
    const session = await withRetry(async () => {
      return await account.createSession(userId, secret)
    }, 4, 1000, 'create outh session')

    if (!session) {
      return {
        success: false,
        error: "Failed to initialize user sesssion. check on network oor try again"

      }
    }


    console.info('OAuth session created:', chalk.greenBright(session))

    // Store the session ID (not the secret) in the cookie
    await setSession(session.$id)

    if (session.$id) {
      return {
        success: true,
        redirectTo: ROUTES.DASHBOARD,
      }
    }
    return {
      success: false,
      error: 'Failed to retrieve user information. Please try again.',
    }



  } catch (error: any) {
    console.error('OAuth callback error:', error)
    return {
      success: false,
      error: 'Failed to complete authentication. Please try again.',
    }
  }
}

// Check if handle is available
export async function checkHandleAvailability(handle: string): Promise<{ available: boolean }> {
  try {
    const available = await withRetry(() => serverIsHandleAvailable(handle), 3, 1000, 'checkHandleAvailability')
    return { available }
  } catch (error) {
    console.error('Handle check error:', error)
    return { available: false }
  }
}