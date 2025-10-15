"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  FileText,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Edit,
  Eye,
  Trash2,
  Calendar,
  User,
  Globe,
  Image,
  Video,
  FileIcon,
  BarChart3,
} from 'lucide-react'
import Link from 'next/link'

export default function ContentPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('all')

  const contentItems = [
    {
      id: 1,
      title: 'Getting Started with React Hooks',
      type: 'blog',
      status: 'published',
      author: 'John Doe',
      publishDate: '2025-10-10',
      views: 1234,
      likes: 89,
      comments: 23,
      excerpt: 'Learn the fundamentals of React Hooks and how to use them effectively in your applications.',
    },
    {
      id: 2,
      title: 'Next.js Best Practices Guide',
      type: 'page',
      status: 'draft',
      author: 'John Doe',
      publishDate: null,
      views: 0,
      likes: 0,
      comments: 0,
      excerpt: 'A comprehensive guide covering Next.js best practices for building production applications.',
    },
    {
      id: 3,
      title: 'API Documentation - User Management',
      type: 'docs',
      status: 'published',
      author: 'Jane Smith',
      publishDate: '2025-10-08',
      views: 567,
      likes: 34,
      comments: 12,
      excerpt: 'Complete documentation for user management API endpoints and authentication.',
    },
    {
      id: 4,
      title: 'Dashboard UI Components',
      type: 'page',
      status: 'published',
      author: 'John Doe',
      publishDate: '2025-10-05',
      views: 890,
      likes: 67,
      comments: 18,
      excerpt: 'Showcase of reusable UI components used throughout the dashboard.',
    },
  ]

  const mediaItems = [
    {
      id: 1,
      name: 'hero-banner.jpg',
      type: 'image',
      size: '2.4 MB',
      uploadDate: '2025-10-10',
      dimensions: '1920x1080',
    },
    {
      id: 2,
      name: 'demo-video.mp4',
      type: 'video',
      size: '15.6 MB',
      uploadDate: '2025-10-08',
      duration: '2:34',
    },
    {
      id: 3,
      name: 'user-guide.pdf',
      type: 'document',
      size: '1.2 MB',
      uploadDate: '2025-10-05',
      pages: 24,
    },
  ]

  const filteredContent = contentItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTab = activeTab === 'all' || item.type === activeTab
    return matchesSearch && matchesTab
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-500'
      case 'draft': return 'bg-yellow-500'
      case 'archived': return 'bg-gray-500'
      default: return 'bg-gray-500'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'blog': return <FileText className="h-4 w-4" />
      case 'page': return <Globe className="h-4 w-4" />
      case 'docs': return <FileIcon className="h-4 w-4" />
      default: return <FileText className="h-4 w-4" />
    }
  }

  const getMediaIcon = (type: string) => {
    switch (type) {
      case 'image': return <Image className="h-8 w-8" />
      case 'video': return <Video className="h-8 w-8" />
      case 'document': return <FileIcon className="h-8 w-8" />
      default: return <FileIcon className="h-8 w-8" />
    }
  }

  const stats = [
    { label: 'Total Posts', value: '24', icon: FileText },
    { label: 'Published', value: '18', icon: Globe },
    { label: 'Drafts', value: '6', icon: Edit },
    { label: 'Total Views', value: '12.4K', icon: Eye },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Content Management</h1>
          <p className="text-muted-foreground">
            Create, manage, and publish your content across all platforms
          </p>
        </div>
        <div className="flex gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Create Content
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href="/dashboard/content/blog/new">
                  <FileText className="h-4 w-4 mr-2" />
                  Blog Post
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/dashboard/content/pages/new">
                  <Globe className="h-4 w-4 mr-2" />
                  Page
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/dashboard/content/docs/new">
                  <FileIcon className="h-4 w-4 mr-2" />
                  Documentation
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button asChild>
            <Link href="/dashboard/content/media">
              <Image className="h-4 w-4 mr-2" />
              Media Library
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="all">All Content</TabsTrigger>
            <TabsTrigger value="blog">Blog Posts</TabsTrigger>
            <TabsTrigger value="page">Pages</TabsTrigger>
            <TabsTrigger value="docs">Documentation</TabsTrigger>
          </TabsList>
          
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        <TabsContent value={activeTab} className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Content Library</CardTitle>
              <CardDescription>
                Manage all your content in one place
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredContent.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="p-2 border rounded-lg">
                        {getTypeIcon(item.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium truncate">{item.title}</h3>
                          <Badge variant="secondary" className={`text-white ${getStatusColor(item.status)}`}>
                            {item.status}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {item.type.toUpperCase()}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                          {item.excerpt}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {item.author}
                          </span>
                          {item.publishDate && (
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {item.publishDate}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {item.views} views
                          </span>
                          <span className="flex items-center gap-1">
                            <BarChart3 className="h-3 w-3" />
                            {item.likes} likes
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/dashboard/content/${item.type}/${item.id}/preview`}>
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/dashboard/content/${item.type}/${item.id}/edit`}>
                          <Edit className="h-4 w-4" />
                        </Link>
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Globe className="h-4 w-4 mr-2" />
                            Publish
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Recent Media */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Media</CardTitle>
              <CardDescription>Recently uploaded files and assets</CardDescription>
            </div>
            <Button variant="outline" asChild>
              <Link href="/dashboard/content/media">
                View All Media
              </Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {mediaItems.map((item) => (
              <div key={item.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 border rounded-lg">
                    {getMediaIcon(item.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium truncate">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">{item.size}</p>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground space-y-1">
                  <div>Uploaded: {item.uploadDate}</div>
                  {item.type === 'image' && item.dimensions && (
                    <div>Dimensions: {item.dimensions}</div>
                  )}
                  {item.type === 'video' && item.duration && (
                    <div>Duration: {item.duration}</div>
                  )}
                  {item.type === 'document' && item.pages && (
                    <div>Pages: {item.pages}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
