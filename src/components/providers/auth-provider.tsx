"use client"

import { createContext, useContext, useEffect, useState } from 'react'
import { account } from '@/lib/appwrite'
import { authService } from '@/services/auth'
import { User } from '@/types'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { ROUTES } from '@/constants'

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

  const checkAuth = async () => {
    try {
      setLoading(true)
      const session = await account.get()
      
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
              handle: authService.generateHandle(session.name),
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
  }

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

  useEffect(() => {
    checkAuth()
  }, [])

  const value = {
    user,
    loading,
    checkAuth,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}