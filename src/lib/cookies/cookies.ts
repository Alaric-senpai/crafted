"use server"
import { cookies } from 'next/headers'
import { CookieOptions } from './types'
import { ROLE_COOKIE, SESSION_COOKIE } from './constants'

// Keep the cookie defaults internal to avoid exporting objects from a "use server" file
const DEFAULT_COOKIE_OPTIONS: CookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
  maxAge: 60 * 60 * 24 * 30, // 30 days
}

// Low-level cookie helpers (async functions only)
export async function setCookie(
  name: string,
  value: string,
  options: CookieOptions = {}
): Promise<void> {
  const cookieStore = await cookies()
  const finalOptions = { ...DEFAULT_COOKIE_OPTIONS, ...options }
  cookieStore.set(name, value, finalOptions as any)
}

export async function getCookie(name: string): Promise<string | undefined> {
  const cookieStore = await cookies()
  const cookie = cookieStore.get(name)
  return cookie?.value
}

export async function deleteCookie(name: string): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete(name)
}

export async function hasCookie(name: string): Promise<boolean> {
  const cookieStore = await cookies()
  return cookieStore.has(name)
}

export async function getAllCookies(): Promise<{ [key: string]: string }> {
  const cookieStore = await cookies()
  const all = cookieStore.getAll()
  return all.reduce((acc, cookie) => {
    acc[cookie.name] = cookie.value
    return acc
  }, {} as { [key: string]: string })
}

// Session-specific helpers (async functions exported)
const USER_PREFS_COOKIE = 'user-preferences'
const THEME_COOKIE = 'theme'

export async function setSession(sessionId: string): Promise<void> {
  await setCookie(SESSION_COOKIE, sessionId, {
    maxAge: 60 * 60 * 24 * 30,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
  })
}


export async function setRoles(role:string):Promise<void>{
    await setCookie(ROLE_COOKIE, role, {
      maxAge: 60 * 60 * 24 * 30,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
    })
}


export async function getRole():Promise<string| undefined>{
  return await getCookie(ROLE_COOKIE)
}

export async function getSession(): Promise<string | undefined> {
  return await getCookie(SESSION_COOKIE)
}

export async function clearSession(): Promise<void> {
  await deleteCookie(SESSION_COOKIE)
  await deleteCookie(ROLE_COOKIE)
}

export async function setUserPreferences(preferences: object): Promise<void> {
  await setCookie(USER_PREFS_COOKIE, JSON.stringify(preferences), {
    maxAge: 60 * 60 * 24 * 365,
    httpOnly: false,
  })
}

export async function getUserPreferences<T = any>(): Promise<T | null> {
  const prefs = await getCookie(USER_PREFS_COOKIE)
  if (!prefs) return null

  try {
    return JSON.parse(prefs) as T
  } catch {
    return null
  }
}

export async function setTheme(theme: 'light' | 'dark' | 'system'): Promise<void> {
  await setCookie(THEME_COOKIE, theme, {
    maxAge: 60 * 60 * 24 * 365,
    httpOnly: false,
  })
}

export async function getTheme(): Promise<'light' | 'dark' | 'system' | null> {
  const theme = await getCookie(THEME_COOKIE)
  return theme as 'light' | 'dark' | 'system' | null
}

