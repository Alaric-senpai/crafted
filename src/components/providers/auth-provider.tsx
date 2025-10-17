"use client"

import { createContext, useContext, useEffect, useState, useRef, useCallback } from 'react'
import * as authService  from '@/services/auth'
import { User } from '@/types'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { ROUTES } from '@/constants'
import { generateHandle } from '@/lib/utils'
import { getCurrentSession, getCurrentUser } from '@/services/users'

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
  const [loading, setLoading] = useState(false)
  const router = useRouter()


  // Stable checkAuth so consumers can call it safely without causing re-renders
  const checkAuth = useCallback(async () => {
    try {
      setLoading(true)

      // First check session availability
      const session = await getCurrentSession()
      console.log('Current session:', session)
      if (!session) {
        setUser(null)
        return
      }

      // Session exists; try to find profile in our DB
      const userProfile = await authService.getCurrentUser()
      if (userProfile) {
        setUser(userProfile)
        return
      }

      // If no profile exists in our DB, try to get account info from the Appwrite session
      const accountUser = await getCurrentUser()
      if (!accountUser) {
        // Can't proceed without account info; set to null
        setUser(null)
        return
      }

      // Create profile for OAuth users who might not have one
      try {
        await authService.createUserProfile({
          userId: accountUser.$id,
          email: accountUser.email,
          name: accountUser.name,
          handle: generateHandle(accountUser.name),
        })

        const newProfile = await authService.getCurrentUser()
        setUser(newProfile)
      } catch (error) {
        console.error('Failed to create user profile:', error)
        setUser(null)
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  // Run initial auth check on mount
  useEffect(() => {
    let mounted = true

      ; (async () => {
        if (!mounted) return
        await checkAuth()
      })()

    return () => {
      mounted = false
    }
  }, [checkAuth])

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



  const value = {
    user,
    loading,
    checkAuth,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}