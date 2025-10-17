"use client"

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { githubLoginAction, googleLoginAction } from '@/lib/auth-actions'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'
import { FcGoogle, } from 'react-icons/fc'
import { FaGithub } from 'react-icons/fa'

export type ActionMode = 'login' | 'register'

interface SocialLoginProps {
  mode?: ActionMode
}

export function SocialLogin({ mode = 'login' }: SocialLoginProps) {
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const handleGithubLogin = () => {
    if (isPending) return
    setLoadingProvider('github')
    startTransition(async () => {
      try {
        const result = await githubLoginAction(mode)
        if (result?.success && result.redirectTo) {
          // navigate to the oauth provider URL
          window.location.assign(result.redirectTo)
        } else {
          toast.error(result?.error || 'Failed to start GitHub OAuth')
          setLoadingProvider(null)
        }
      } catch (error) {
        toast.error('Failed to authenticate with GitHub')
        setLoadingProvider(null)
      }
    })
  }

  const handleGoogleLogin = () => {
    if (isPending) return
    setLoadingProvider('google')
    startTransition(async () => {
      try {
        const result = await googleLoginAction(mode)
        if (result?.success && result.redirectTo) {
          window.location.assign(result.redirectTo)
        } else {
          toast.error(result?.error || 'Failed to start Google OAuth')
          setLoadingProvider(null)
        }
      } catch (error) {
        toast.error('Failed to authenticate with Google')
        setLoadingProvider(null)
      }
    })
  }

  const actionText = mode === 'login' ? 'Sign in' : 'Sign up'

  return (
    <div className="space-y-4">
      <div className="space-y-2 flex flex-row gap-3">
        <Button
          type="button"
          variant="outline"
          className="w-1/2"
          onClick={handleGithubLogin}
          disabled={isPending}
        >
          {loadingProvider === 'github' ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <FaGithub className="mr-2 h-4 w-4" />
          )}
          {actionText} with GitHub
        </Button>

        <Button
          type="button"
          variant="outline"
          className="w-1/2"
          onClick={handleGoogleLogin}
          disabled={isPending}
        >
          {loadingProvider === 'google' ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <FcGoogle className="mr-2 h-4 w-4" />
          )}
          {actionText} with Google
        </Button>
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <Separator className="w-full" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with email
          </span>
        </div>
      </div>
    </div>
  )
}