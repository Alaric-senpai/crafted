"use client"

import React, { createContext, useContext } from 'react'
import { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { User } from '@/types'
import { getCurrentUser as serverGetCurrentUser } from '@/services/users-client'
import { logoutAction } from '@/lib/auth-actions'
import { useRouter } from 'next/navigation'
import { ROUTES } from '@/constants'
import { toast } from 'sonner'

interface AuthContextType {
    user: User | null | undefined
    loading: boolean
    logout: () => Promise<void>
    refetch: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

// Create a client for the provider
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1,
            refetchOnWindowFocus: false,
            staleTime: 5 * 60 * 1000, // 5 minutes
        },
    },
})

function AuthProviderInner({ children }: { children: React.ReactNode }) {
    const router = useRouter()
    const queryClient = useQueryClient()

    // Fetch current user using TanStack Query
    const { data: user, isLoading, refetch } = useQuery({
        queryKey: ['currentUser'],
        queryFn: async () => {
            try {
                const userData = await serverGetCurrentUser()
                return userData
            } catch (error) {
                console.error('Failed to fetch user:', error)
                return null
            }
        },
        retry: false,
        staleTime: 5 * 60 * 1000, // 5 minutes
    })

    // Logout mutation
    const logoutMutation = useMutation({
        mutationFn: async () => {
            await logoutAction()
        },
        onSuccess: () => {
            // Clear all queries
            queryClient.clear()
            toast.success('Logged out successfully')
            router.push(ROUTES.HOME)
            router.refresh()
        },
        onError: (error) => {
            console.error('Logout failed:', error)
            toast.error('Failed to logout')
        },
    })

    const logout = async () => {
        await logoutMutation.mutateAsync()
    }

    const value: AuthContextType = {
        user: user ?? null,
        loading: isLoading,
        logout,
        refetch: () => refetch(),
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
    return (
        <QueryClientProvider client={queryClient}>
            <AuthProviderInner>{children}</AuthProviderInner>
        </QueryClientProvider>
    )
}
