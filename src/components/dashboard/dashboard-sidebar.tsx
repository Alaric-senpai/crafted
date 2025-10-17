"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,

  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from '@/components/ui/sidebar'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import {
  LayoutDashboard,
  FileText,
  ShoppingCart,
  Users,
  Mail,
  Settings,
  HelpCircle,
  Plus,
  FolderOpen,
  BarChart3,
  MessageSquare,
  Calendar,
  Bell,
  Search,
  Star,
  Download,
  Upload,
  Zap,
  Palette,
  Code2,
  Database,
  Globe,
  ChevronDown,
  ChevronRight,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface NavItem {
  title: string
  href: string
  icon: React.ReactNode
  badge?: string
  children?: NavItem[]
}

const navigationItems: NavItem[] = [
  {
    title: 'Overview',
    href: '/dashboard',
    icon: <LayoutDashboard className="h-4 w-4" />,
  },
  {
    title: 'Projects',
    href: '/dashboard/projects',
    icon: <FolderOpen className="h-4 w-4" />,
    badge: '12',
    children: [
      { title: 'All Projects', href: '/dashboard/projects', icon: <FolderOpen className="h-4 w-4" /> },
      { title: 'Create New', href: '/dashboard/projects/new', icon: <Plus className="h-4 w-4" /> },
      { title: 'Templates', href: '/dashboard/projects/templates', icon: <FileText className="h-4 w-4" /> },
      { title: 'Shared', href: '/dashboard/projects/shared', icon: <Users className="h-4 w-4" /> },
    ],
  },
  {
    title: 'Content',
    href: '/dashboard/content',
    icon: <FileText className="h-4 w-4" />,
    children: [
      { title: 'Blog Posts', href: '/dashboard/content/blog', icon: <FileText className="h-4 w-4" /> },
      { title: 'Pages', href: '/dashboard/content/pages', icon: <Globe className="h-4 w-4" /> },
      { title: 'Documentation', href: '/dashboard/content/docs', icon: <FileText className="h-4 w-4" /> },
      { title: 'Media Library', href: '/dashboard/content/media', icon: <Upload className="h-4 w-4" /> },
    ],
  },
  {
    title: 'Marketplace',
    href: '/dashboard/marketplace',
    icon: <ShoppingCart className="h-4 w-4" />,
    badge: 'New',
    children: [
      { title: 'My Products', href: '/dashboard/marketplace/products', icon: <ShoppingCart className="h-4 w-4" /> },
      { title: 'Sales Analytics', href: '/dashboard/marketplace/analytics', icon: <BarChart3 className="h-4 w-4" /> },
      { title: 'Reviews', href: '/dashboard/marketplace/reviews', icon: <Star className="h-4 w-4" /> },
      { title: 'Inquiries', href: '/dashboard/marketplace/inquiries', icon: <MessageSquare className="h-4 w-4" /> },
      { title: 'Upload New', href: '/dashboard/marketplace/upload', icon: <Upload className="h-4 w-4" /> },
    ],
  },
  {
    title: 'Analytics',
    href: '/dashboard/analytics',
    icon: <BarChart3 className="h-4 w-4" />,
    children: [
      { title: 'Overview', href: '/dashboard/analytics', icon: <BarChart3 className="h-4 w-4" /> },
      { title: 'Traffic', href: '/dashboard/analytics/traffic', icon: <Globe className="h-4 w-4" /> },
      { title: 'Downloads', href: '/dashboard/analytics/downloads', icon: <Download className="h-4 w-4" /> },
      { title: 'Revenue', href: '/dashboard/analytics/revenue', icon: <BarChart3 className="h-4 w-4" /> },
    ],
  },
  {
    title: 'Messages',
    href: '/dashboard/messages',
    icon: <MessageSquare className="h-4 w-4" />,
    badge: '3',
  },
  {
    title: 'Notifications',
    href: '/dashboard/notifications',
    icon: <Bell className="h-4 w-4" />,
    badge: '7',
  },
  {
    title: 'Calendar',
    href: '/dashboard/calendar',
    icon: <Calendar className="h-4 w-4" />,
  },
]

const toolsItems: NavItem[] = [
  {
    title: 'Code Editor',
    href: '/dashboard/tools/editor',
    icon: <Code2 className="h-4 w-4" />,
  },
  {
    title: 'Design Tools',
    href: '/dashboard/tools/design',
    icon: <Palette className="h-4 w-4" />,
  },
  {
    title: 'API Explorer',
    href: '/dashboard/tools/api',
    icon: <Database className="h-4 w-4" />,
  },
  {
    title: 'Performance',
    href: '/dashboard/tools/performance',
    icon: <Zap className="h-4 w-4" />,
  },
]

const supportItems: NavItem[] = [
  {
    title: 'Support Tickets',
    href: '/dashboard/support',
    icon: <HelpCircle className="h-4 w-4" />,
    badge: '2',
  },
  {
    title: 'Contact Support',
    href: '/dashboard/support/contact',
    icon: <Mail className="h-4 w-4" />,
  },
  {
    title: 'Knowledge Base',
    href: '/dashboard/support/docs',
    icon: <FileText className="h-4 w-4" />,
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const [expandedItems, setExpandedItems] = useState<string[]>(['Projects'])

  const toggleExpanded = (title: string) => {
    setExpandedItems(prev =>
      prev.includes(title)
        ? prev.filter(item => item !== title)
        : [...prev, title]
    )
  }

  const renderNavItem = (item: NavItem, level = 0) => {
    const isActive = pathname === item.href
    // Treat a parent as active when the pathname starts with the parent's href (including /dashboard)
    const isParentActive = pathname.startsWith(item.href + '/')
    const hasChildren = item.children && item.children.length > 0
    // Auto-expand parent when a child route is active or when user explicitly expanded it
    const isExpanded = hasChildren && (expandedItems.includes(item.title) || isParentActive)

    return (
      <div key={item.href} className={cn('space-y-1', level > 0 && 'ml-4')}>
        <div className="flex items-center">
          <Link
            href={item.href}
            className={cn(
              'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground flex-1',
              (isActive || isParentActive) && 'bg-accent text-accent-foreground',
              level > 0 && 'text-sm py-1.5'
            )}
          >
            {item.icon}
            <span className="flex-1">{item.title}</span>
            {item.badge && (
              <Badge variant="secondary" className="ml-auto text-xs">
                {item.badge}
              </Badge>
            )}
          </Link>
          {hasChildren && (
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 ml-1"
              onClick={() => toggleExpanded(item.title)}
              aria-expanded={isExpanded}
              aria-label={`${item.title} submenu`}
            >
              {isExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>
        {hasChildren && isExpanded && (
          <div className="space-y-1">
            {item.children!.map(child => renderNavItem(child, level + 1))}
          </div>
        )}
      </div>
    )
  }

  return (
    <Sidebar className="border-r bg-background">
      <SidebarHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Code2 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Crafted</h2>
            <p className="text-xs text-muted-foreground">Dashboard</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <div className="px-3 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search..."
              className="w-full rounded-md border border-input bg-background pl-10 pr-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
          </div>
        </div>

          <SidebarGroup>
            <SidebarGroupLabel>Main</SidebarGroupLabel>
            <SidebarGroupContent>
              {navigationItems.map(item => renderNavItem(item))}
            </SidebarGroupContent>
          </SidebarGroup>

          <Separator className="my-4" />

          <SidebarGroup>
            <SidebarGroupLabel>Tools</SidebarGroupLabel>
            <SidebarGroupContent>
              {toolsItems.map(item => renderNavItem(item))}
            </SidebarGroupContent>
          </SidebarGroup>

          <Separator className="my-4" />

          <SidebarGroup>
            <SidebarGroupLabel>Support</SidebarGroupLabel>
            <SidebarGroupContent>
              {supportItems.map(item => renderNavItem(item))}
            </SidebarGroupContent>
          </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="flex items-center gap-3 p-2 border rounded-lg">
          <Avatar className="h-8 w-8">
            <AvatarImage src="/avatars/user.jpg" alt="User" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">John Doe</p>
            <p className="text-xs text-muted-foreground truncate">john@example.com</p>
          </div>
          <Link href="/settings">
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Settings className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
