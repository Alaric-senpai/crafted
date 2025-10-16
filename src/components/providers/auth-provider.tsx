"use client"

import { createContext, useContext, useEffect, useState, useRef, useCallback } from 'react'
import { authService } from '@/services/auth-client'
import { User } from '@/types'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { ROUTES } from '@/constants'
import { CreateClientSession } from '@/lib/clients'
import { generateHandle } from '@/lib/utils'

interface AuthContextType {
  user: User | null
  loading: boolean
  checkAuth: () => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }: { children: React.ReactNode }) {

  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  // Hold the client in a ref so creating it doesn't trigger renders
  const clientRef = useRef<any | null>(null)

  // Stable checkAuth so consumers can call it safely without causing re-renders
  const checkAuth = useCallback(async () => {
    try {
      setLoading(true)
      // Prefer the already-created client; if missing, create one for this call
      const cli = clientRef.current ?? (await CreateClientSession())
      if (!clientRef.current) clientRef.current = cli

      const session = await cli?.accounts.get()

      if (session) {
        // Get user profile from database
        const userProfile = await authService.getCurrentUser()

        if (userProfile) {
          setUser(userProfile)
        } else {
          // Create profile for OAuth users who might not have one
          try {
            await authService.createUserProfile({
              userId: session.$id,
              email: session.email,
              name: session.name,
              handle: generateHandle(session.name),
            })

            // Fetch the newly created profile
            const newProfile = await authService.getCurrentUser()
            setUser(newProfile)
          } catch (error) {
            console.error('Failed to create user profile:', error)
            setUser(null)
          }
        }
      } else {
        setUser(null)
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = async () => {
    try {
      await authService.logout()
      setUser(null)
      toast.success('Logged out successfully')
      router.push(ROUTES.HOME)
      router.refresh()
    } catch (error) {
      console.error('Logout failed:', error)
      toast.error('Failed to logout')
    }
  }

  // Initialize client once on mount and run an initial auth check.
  useEffect(() => {
    let mounted = true

      ; (async () => {
        try {
          // Create client and store in ref. This keeps async work out of render path.
          clientRef.current = await CreateClientSession()
        } catch (err) {
          // If client creation fails, checkAuth will attempt to create a client on demand.
          console.warn('CreateClientSession failed during init:', err)
        }

        // Only call checkAuth if component is still mounted
        if (mounted) {
          checkAuth()
        }
      })()

    return () => {
      mounted = false
    }
  }, [checkAuth])

  const value = {
    user,
    loading,
    checkAuth,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}