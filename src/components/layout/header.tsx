"use client"

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ThemeToggle } from '@/components/theme-toggle'
import { UserMenu } from '@/components/layout/user-menu'
import { Menu, X, Sparkles, Store, Search, Crown } from 'lucide-react'
import { ROUTES } from '@/constants'
import { AnimatedThemeToggler } from '../ui/animated-theme-toggler'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navigationItems = [
    {
      href: ROUTES.DISCOVER,
      label: 'Discover',
      icon: Search,
      description: 'Explore amazing projects'
    },
    {
      href: '/marketplace',
      label: 'Marketplace',
      icon: Store,
      badge: 'New',
      description: 'Premium templates & themes'
    },
    {
      href: '/pricing',
      label: 'Pricing',
      icon: Crown,
      description: 'Simple, transparent pricing'
    }
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 glass">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href={ROUTES.HOME} className="flex items-center space-x-2 group">
          <div className="h-8 w-8 rounded-lg bg-gradient-primary text-white flex items-center justify-center font-bold text-sm shadow-lg group-hover:shadow-xl transition-shadow">
            C
          </div>
          <span className="font-bold text-xl bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            Crafted
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navigationItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative group px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-primary/10"
              >
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  <span className="group-hover:text-primary transition-colors">
                    {item.label}
                  </span>
                  {item.badge && (
                    <Badge variant="secondary" className="text-xs bg-primary/10 text-primary border-primary/20">
                      {item.badge}
                    </Badge>
                  )}
                </div>
              </Link>
            )
          })}
        </nav>

        {/* Right Side */}
        <div className="flex items-center space-x-3">
          <AnimatedThemeToggler />
          <UserMenu />

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background/95 backdrop-blur-xl">
          <div className="container py-6 space-y-3">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between p-3 rounded-lg hover:bg-primary/5 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{item.label}</span>
                        {item.badge && (
                          <Badge variant="secondary" className="text-xs bg-primary/10 text-primary border-primary/20">
                            {item.badge}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </Link>
              )
            })}

            {/* Mobile CTA */}
            <div className="pt-4 border-t border-border/50">
              <Button className="w-full btn-glow" asChild>
                <Link href={ROUTES.AUTH.LOGIN}>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Get Started Free
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}