import { Footer } from '@/components/layout/footer'
import { Header } from '@/components/layout/header'
import React from 'react'

const BaseLayout = ({children}: {children:React.ReactNode}) => {
  return (
    <>

        <Header />
            {children}
        <Footer />
    </>
  )
}

export default BaseLayout
