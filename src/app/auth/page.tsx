"use client"

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LoginForm } from '@/components/forms/login-form'
import { RegisterForm } from '@/components/forms/register-form'
import { SocialLogin } from '@/components/forms/social-login'
import { useAuth } from '@/components/providers/auth-provider'
import { ROUTES } from '@/constants'
import { toast } from 'sonner'

export default function AuthPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, loading } = useAuth()
  const [activeTab, setActiveTab] = useState('login')

  // Handle OAuth success/failure
  useEffect(() => {
    const error = searchParams.get('error')
    const success = searchParams.get('success')
    
    if (error === 'oauth_failed') {
      toast.error('OAuth authentication failed. Please try again.')
    }
    
    if (success === 'oauth_success') {
      toast.success('Successfully authenticated!')
      router.push(ROUTES.DASHBOARD)
    }
  }, [searchParams, router])

  // Redirect if already authenticated
  useEffect(() => {
    if (!loading && user) {
      router.push(ROUTES.DASHBOARD)
    }
  }, [user, loading, router])

  // Handle tab changes from URL parameters
  useEffect(() => {
    const tab = searchParams.get('tab')
    if (tab === 'register') {
      setActiveTab('register')
    }
  }, [searchParams])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (user) {
    return null // Will redirect
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/30 to-background p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-lg border-0">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto h-12 w-12 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
              C
            </div>
            <div className="space-y-2">
              <CardTitle className="text-2xl font-bold">
                {activeTab === 'login' ? 'Welcome back' : 'Create your account'}
              </CardTitle>
              <CardDescription className="text-base">
                {activeTab === 'login'
                  ? 'Sign in to your Crafted account'
                  : 'Start building your developer portfolio'}
              </CardDescription>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Sign In</TabsTrigger>
                <TabsTrigger value="register">Sign Up</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login" className="space-y-6 mt-6">
                <SocialLogin mode="login" />
                <LoginForm />
              </TabsContent>
              
              <TabsContent value="register" className="space-y-6 mt-6">
                <SocialLogin mode="register" />
                <RegisterForm />
              </TabsContent>
            </Tabs>
            
            <div className="text-center text-sm text-muted-foreground">
              {activeTab === 'login' ? (
                <span>
                  Don't have an account?{' '}
                  <button
                    onClick={() => setActiveTab('register')}
                    className="font-medium text-primary hover:underline"
                  >
                    Sign up
                  </button>
                </span>
              ) : (
                <span>
                  Already have an account?{' '}
                  <button
                    onClick={() => setActiveTab('login')}
                    className="font-medium text-primary hover:underline"
                  >
                    Sign in
                  </button>
                </span>
              )}
            </div>
          </CardContent>
        </Card>
        
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Join thousands of developers showcasing their work
          </p>
        </div>
      </div>
    </div>
  )
}