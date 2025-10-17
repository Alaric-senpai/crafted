"use client"

import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/providers/auth-provider'
import { ROUTES } from '@/constants'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  ArrowUpRight,
  TrendingUp,
  Users,
  FileText,
  ShoppingCart,
  Download,
  Star,
  Calendar,
  Clock,
  Plus,
  BarChart3,
  Zap,
  Target,
  Activity,
} from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push(ROUTES.AUTH.LOGIN)
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    return null // Will redirect
  }

  const stats = [
    {
      title: 'Total Revenue',
      value: '$12,435',
      change: '+12.5%',
      changeType: 'positive' as const,
      icon: TrendingUp,
      description: 'From last month'
    },
    {
      title: 'Active Projects',
      value: '23',
      change: '+3',
      changeType: 'positive' as const,
      icon: FileText,
      description: 'Currently in progress'
    },
    {
      title: 'Template Downloads',
      value: '1,847',
      change: '+18.2%',
      changeType: 'positive' as const,
      icon: Download,
      description: 'This month'
    },
    {
      title: 'Marketplace Sales',
      value: '89',
      change: '+7',
      changeType: 'positive' as const,
      icon: ShoppingCart,
      description: 'New sales this week'
    }
  ]

  const recentProjects = [
    {
      id: 1,
      name: 'E-commerce Platform',
      status: 'In Progress',
      progress: 75,
      dueDate: '2025-11-15',
      team: [
        { name: 'Alice Johnson', avatar: '/avatars/alice.jpg' },
        { name: 'Bob Smith', avatar: '/avatars/bob.jpg' },
        { name: 'Carol Brown', avatar: '/avatars/carol.jpg' },
      ],
      priority: 'High'
    },
    {
      id: 2,
      name: 'Mobile App Design',
      status: 'Review',
      progress: 90,
      dueDate: '2025-10-20',
      team: [
        { name: 'David Wilson', avatar: '/avatars/david.jpg' },
        { name: 'Eva Davis', avatar: '/avatars/eva.jpg' },
      ],
      priority: 'Medium'
    },
    {
      id: 3,
      name: 'Website Redesign',
      status: 'Planning',
      progress: 20,
      dueDate: '2025-12-01',
      team: [
        { name: 'Frank Miller', avatar: '/avatars/frank.jpg' },
      ],
      priority: 'Low'
    },
  ]

  const recentActivity = [
    {
      id: 1,
      type: 'project',
      message: 'New comment on E-commerce Platform',
      time: '2 minutes ago',
      user: 'Alice Johnson'
    },
    {
      id: 2,
      type: 'sale',
      message: 'Template "Modern Dashboard" was purchased',
      time: '15 minutes ago',
      user: 'Customer'
    },
    {
      id: 3,
      type: 'project',
      message: 'Mobile App Design moved to Review',
      time: '1 hour ago',
      user: 'Bob Smith'
    },
    {
      id: 4,
      type: 'upload',
      message: 'New template uploaded: "Landing Page Pro"',
      time: '2 hours ago',
      user: 'You'
    },
  ]

  const quickActions = [
    {
      title: 'Create Project',
      description: 'Start a new project',
      href: '/dashboard/projects/new',
      icon: Plus,
      color: 'bg-blue-500'
    },
    {
      title: 'Upload Template',
      description: 'Share your work',
      href: '/dashboard/marketplace/upload',
      icon: ArrowUpRight,
      color: 'bg-green-500'
    },
    {
      title: 'View Analytics',
      description: 'Check performance',
      href: '/dashboard/analytics',
      icon: BarChart3,
      color: 'bg-purple-500'
    },
    {
      title: 'Manage Team',
      description: 'Invite collaborators',
      href: '/dashboard/team',
      icon: Users,
      color: 'bg-orange-500'
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-500'
      case 'Medium': return 'bg-yellow-500'
      case 'Low': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'bg-blue-500'
      case 'Review': return 'bg-orange-500'
      case 'Planning': return 'bg-gray-500'
      case 'Completed': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name || 'User'}! 👋</h1>
            <p className="text-blue-100 text-lg">
              You have 3 active projects and 7 new notifications waiting for you.
            </p>
          </div>
          <div className="hidden md:block">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 text-sm text-blue-100">
                <Calendar className="h-4 w-4" />
                Today: {new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <span className={`flex items-center ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <TrendingUp className="h-3 w-3 mr-1" />
                    {stat.change}
                  </span>
                  <span className="ml-2">{stat.description}</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Projects */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Projects</CardTitle>
                  <CardDescription>Your active and recent projects</CardDescription>
                </div>
                <Link href="/dashboard/projects">
                  <Button variant="outline" size="sm">
                    View All
                    <ArrowUpRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentProjects.map((project) => (
                  <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-medium">{project.name}</h4>
                        <Badge variant="secondary" className={`text-white ${getStatusColor(project.status)}`}>
                          {project.status}
                        </Badge>
                        <div className={`h-2 w-2 rounded-full ${getPriorityColor(project.priority)}`} />
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          Due {project.dueDate}
                        </span>
                        <span>{project.progress}% complete</span>
                      </div>
                      <Progress value={project.progress} className="h-2 mb-2" />
                      <div className="flex items-center gap-1">
                        {project.team.map((member, i) => (
                          <Avatar key={i} className="h-6 w-6">
                            <AvatarImage src={member.avatar} alt={member.name} />
                            <AvatarFallback className="text-xs">
                              {member.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                        {project.team.length > 3 && (
                          <div className="h-6 w-6 rounded-full bg-muted border text-xs flex items-center justify-center">
                            +{project.team.length - 3}
                          </div>
                        )}
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <ArrowUpRight className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Activity */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks to get started</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {quickActions.map((action, index) => {
                  const Icon = action.icon
                  return (
                    <Link key={index} href={action.href}>
                      <div className="p-3 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                        <div className={`h-8 w-8 rounded-lg ${action.color} flex items-center justify-center mb-2`}>
                          <Icon className="h-4 w-4 text-white" />
                        </div>
                        <h4 className="font-medium text-sm">{action.title}</h4>
                        <p className="text-xs text-muted-foreground">{action.description}</p>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest updates and notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="h-2 w-2 rounded-full bg-blue-500 mt-2" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{activity.message}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{activity.user}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {activity.time}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <Link href="/dashboard/notifications">
                  <Button variant="outline" size="sm" className="w-full">
                    View All Activity
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+24%</div>
            <p className="text-xs text-muted-foreground">Project completion rate</p>
            <div className="mt-4 flex items-center gap-2">
              <Target className="h-4 w-4 text-green-600" />
              <span className="text-sm">Above target</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Active Goals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8/12</div>
            <p className="text-xs text-muted-foreground">Goals completed</p>
            <Progress value={67} className="mt-4" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Team Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">98%</div>
            <p className="text-xs text-muted-foreground">Task completion rate</p>
            <div className="mt-4 flex items-center gap-2">
              <Activity className="h-4 w-4 text-blue-600" />
              <span className="text-sm">Excellent</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}