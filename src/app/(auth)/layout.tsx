'use client'
import { getSession } from '@/lib/cookies/cookies'
import { getCurrentSession } from '@/services/users'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'

const AuthLayout = ({children}:{children:React.ReactNode}) => {
  const router = useRouter()
  useEffect(()=>{
      const initLayout = async()=>{
        const session = await getSession()
        if(session){

          const user = await getCurrentSession()
          router.replace('/dashboard')
          // router.replace('/auth/l  ogin')
        }
      }

      initLayout()
  }, [])
  return (
    <>
        {children}
    </>
  )
}

export default AuthLayout
