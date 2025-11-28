import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { AuthProvider } from '@/components/providers/auth-provider'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: {
    default: 'Crafted - Developer Portfolio Builder',
    template: '%s | Crafted',
  },
  description: 'Create stunning developer portfolios in minutes. Showcase your projects, skills, and experience with a modern, clean design.',
  keywords: ['portfolio', 'developer', 'designer', 'projects', 'showcase', 'code'],
  authors: [{ name: 'Alaric senpai', url: "https://devcharles.me/" }],
  creator: 'alaric senpai',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_APP_URL,
    title: 'Crafted - Developer Portfolio Builder',
    description: 'Create stunning developer portfolios in minutes.',
    siteName: 'Crafted',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Crafted - Developer Portfolio Builder',
    description: 'Create stunning developer portfolios in minutes.',
    creator: '@crafted_dev',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            {children}
            <Toaster richColors closeButton />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}