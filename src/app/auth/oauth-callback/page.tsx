"use client"

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { handleOAuthCallback } from '@/lib/auth-actions'
import { useAuth } from '@/components/providers/auth-provider'
import { ROUTES } from '@/constants'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'

export default function OAuthCallbackPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { checkAuth } = useAuth()
  const [isProcessing, setIsProcessing] = useState(true)

  useEffect(() => {
    const processOAuthCallback = async () => {
      try {
        const userId = searchParams.get('userId')
        const secret = searchParams.get('secret')
        
        if (!userId || !secret) {
          toast.error('Invalid OAuth callback parameters')
          router.push(`${ROUTES.AUTH}?error=oauth_failed`)
          return
        }
        
        const result = await handleOAuthCallback(userId, secret)
        
        if (result.success) {
          await checkAuth() // Refresh auth state
          toast.success('Successfully authenticated!')
          router.push(result.redirectTo || ROUTES.DASHBOARD)
        } else {
          toast.error(result.error || 'OAuth authentication failed')
          router.push(`${ROUTES.AUTH}?error=oauth_failed`)
        }
      } catch (error) {
        console.error('OAuth callback error:', error)
        toast.error('Authentication failed')
        router.push(`${ROUTES.AUTH}?error=oauth_failed`)
      } finally {
        setIsProcessing(false)
      }
    }

    processOAuthCallback()
  }, [searchParams, router, checkAuth])

  if (isProcessing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="mx-auto h-8 w-8 animate-spin" />
          <div className="space-y-2">
            <h2 className="text-lg font-semibold">Completing authentication...</h2>
            <p className="text-sm text-muted-foreground">
              Please wait while we set up your account.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h2 className="text-lg font-semibold">Redirecting...</h2>
        <p className="text-sm text-muted-foreground">
          If you are not redirected automatically, please try again.
        </p>
      </div>
    </div>
  )
}