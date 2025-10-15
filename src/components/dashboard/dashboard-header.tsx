"use client"

import React from 'react'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { 
  Bell,
  Search,
  Plus,
  Settings,
  User,
  LogOut,
  CreditCard,
  FileText,
  HelpCircle,
  Moon,
  Sun,
  Menu,
  ChevronDown,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'

interface BreadcrumbItem {
  label: string
  href?: string
}

const getPageInfo = (pathname: string): { title: string; breadcrumbs: BreadcrumbItem[] } => {
  const segments = pathname.split('/').filter(Boolean)
  
  if (pathname === '/dashboard') {
    return {
      title: 'Dashboard Overview',
      breadcrumbs: [{ label: 'Dashboard' }]
    }
  }

  const pageMap: Record<string, { title: string; breadcrumbs: BreadcrumbItem[] }> = {
    '/dashboard/projects': {
      title: 'Projects',
      breadcrumbs: [
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Projects' }
      ]
    },
    '/dashboard/projects/new': {
      title: 'Create New Project',
      breadcrumbs: [
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Projects', href: '/dashboard/projects' },
        { label: 'New Project' }
      ]
    },
    '/dashboard/marketplace': {
      title: 'Marketplace',
      breadcrumbs: [
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Marketplace' }
      ]
    },
    '/dashboard/analytics': {
      title: 'Analytics',
      breadcrumbs: [
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Analytics' }
      ]
    },
    '/dashboard/content': {
      title: 'Content Management',
      breadcrumbs: [
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Content' }
      ]
    },
    '/dashboard/content/blog': {
      title: 'Blog Posts',
      breadcrumbs: [
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Content', href: '/dashboard/content' },
        { label: 'Blog' }
      ]
    },
    '/dashboard/messages': {
      title: 'Messages',
      breadcrumbs: [
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Messages' }
      ]
    },
    '/dashboard/support': {
      title: 'Support Tickets',
      breadcrumbs: [
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Support' }
      ]
    },
    '/dashboard/tools/editor': {
      title: 'Code Editor',
      breadcrumbs: [
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Tools', href: '/dashboard/tools' },
        { label: 'Editor' }
      ]
    },
  }

  return pageMap[pathname] || {
    title: segments[segments.length - 1]?.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Dashboard',
    breadcrumbs: [
      { label: 'Dashboard', href: '/dashboard' },
      ...segments.slice(1).map((segment, index) => ({
        label: segment.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
        href: index === segments.length - 2 ? undefined : `/${segments.slice(0, index + 2).join('/')}`
      }))
    ]
  }
}

export function DashboardHeader() {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const { title, breadcrumbs } = getPageInfo(pathname)

  const notifications = [
    { id: 1, title: 'New comment on your project', time: '2 min ago', unread: true },
    { id: 2, title: 'Your template has been approved', time: '1 hour ago', unread: true },
    { id: 3, title: 'Welcome to Crafted!', time: '1 day ago', unread: false },
  ]

  const unreadCount = notifications.filter(n => n.unread).length

  const quickActions = [
    { label: 'New Project', href: '/dashboard/projects/new', icon: FileText },
    { label: 'Upload Template', href: '/dashboard/marketplace/upload', icon: Plus },
    { label: 'Write Blog Post', href: '/dashboard/content/blog/new', icon: FileText },
  ]

  return (
    <header className="border-b bg-background">
      <div className="flex h-16 items-center justify-between px-6">
        {/* Left side - Title and Breadcrumbs */}
        <div className="flex items-center space-x-4">
          <div>
            <h1 className="text-xl font-semibold">{title}</h1>
            <nav className="flex items-center space-x-1 text-sm text-muted-foreground">
              {breadcrumbs.map((crumb, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <span>/</span>}
                  {crumb.href ? (
                    <a href={crumb.href} className="hover:text-foreground transition-colors">
                      {crumb.label}
                    </a>
                  ) : (
                    <span className="text-foreground">{crumb.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          </div>
        </div>

        {/* Center - Search */}
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search projects, templates, docs..."
              className="w-full rounded-md border border-input bg-background pl-10 pr-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
          </div>
        </div>

        {/* Right side - Actions and User */}
        <div className="flex items-center space-x-4">
          {/* Quick Actions */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                <Plus className="h-4 w-4" />
                Create
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Quick Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {quickActions.map((action, index) => {
                const Icon = action.icon
                return (
                  <DropdownMenuItem key={index} asChild>
                    <a href={action.href} className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      {action.label}
                    </a>
                  </DropdownMenuItem>
                )
              })}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="h-9 w-9 p-0"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-9 w-9 p-0 relative">
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs">
                    {unreadCount}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel className="flex items-center justify-between">
                Notifications
                {unreadCount > 0 && (
                  <Badge variant="secondary">{unreadCount} new</Badge>
                )}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {notifications.map((notification) => (
                <DropdownMenuItem key={notification.id} className="flex flex-col items-start p-3">
                  <div className="flex items-start justify-between w-full">
                    <div className="flex-1">
                      <p className={cn(
                        "text-sm",
                        notification.unread && "font-medium"
                      )}>
                        {notification.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {notification.time}
                      </p>
                    </div>
                    {notification.unread && (
                      <div className="h-2 w-2 rounded-full bg-blue-500 mt-1 ml-2" />
                    )}
                  </div>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <a href="/dashboard/notifications" className="text-center w-full">
                  View all notifications
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                <Avatar className="h-9 w-9">
                  <AvatarImage src="/avatars/user.jpg" alt="User" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">John Doe</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    john@example.com
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <a href="/dashboard/profile" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Profile
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href="/dashboard/billing" className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  Billing
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href="/settings" className="flex items-center gap-2">
                  <Settings className="h-4 w-4" />
                  Settings
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href="/dashboard/support" className="flex items-center gap-2">
                  <HelpCircle className="h-4 w-4" />
                  Support
                </a>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex items-center gap-2 text-destructive">
                <LogOut className="h-4 w-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
