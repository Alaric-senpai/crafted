"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  FolderOpen,
  Calendar,
  Users,
  Star,
  Clock,
  BarChart3,
  Edit,
  Eye,
  Trash2,
  Share2,
  Download,
  GitBranch,
  Code2,
  Palette,
  Globe,
  Smartphone,
  Database,
  Zap,
} from 'lucide-react'
import Link from 'next/link'

interface Project {
  id: string
  name: string
  description: string
  status: 'planning' | 'in-progress' | 'review' | 'completed' | 'on-hold'
  priority: 'low' | 'medium' | 'high'
  progress: number
  category: string
  technology: string[]
  team: TeamMember[]
  createdAt: string
  dueDate: string
  lastActivity: string
  thumbnail?: string
  isStarred: boolean
  isPublic: boolean
  downloads: number
  views: number
  likes: number
}

interface TeamMember {
  id: string
  name: string
  email: string
  avatar: string
  role: string
}

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [activeTab, setActiveTab] = useState('all')

  const projects: Project[] = [
    {
      id: '1',
      name: 'E-commerce Dashboard',
      description: 'A comprehensive admin dashboard for managing online stores with real-time analytics and inventory management.',
      status: 'in-progress',
      priority: 'high',
      progress: 75,
      category: 'web-app',
      technology: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],
      team: [
        { id: '1', name: 'Sarah Chen', email: 'sarah@example.com', avatar: '/avatars/sarah.jpg', role: 'Lead Developer' },
        { id: '2', name: 'Mike Johnson', email: 'mike@example.com', avatar: '/avatars/mike.jpg', role: 'UI Designer' },
        { id: '3', name: 'Alex Rivera', email: 'alex@example.com', avatar: '/avatars/alex.jpg', role: 'Backend Developer' },
      ],
      createdAt: '2025-09-15',
      dueDate: '2025-11-30',
      lastActivity: '2025-10-15T09:30:00Z',
      thumbnail: '/projects/ecommerce-dashboard.jpg',
      isStarred: true,
      isPublic: false,
      downloads: 0,
      views: 234,
      likes: 18,
    },
    {
      id: '2',
      name: 'Mobile Banking App',
      description: 'Secure and user-friendly mobile banking application with biometric authentication and seamless transactions.',
      status: 'review',
      priority: 'high',
      progress: 90,
      category: 'mobile-app',
      technology: ['React Native', 'TypeScript', 'Firebase', 'Node.js'],
      team: [
        { id: '4', name: 'Emma Davis', email: 'emma@example.com', avatar: '/avatars/emma.jpg', role: 'Mobile Developer' },
        { id: '5', name: 'John Smith', email: 'john@example.com', avatar: '/avatars/john.jpg', role: 'Security Engineer' },
      ],
      createdAt: '2025-08-01',
      dueDate: '2025-10-20',
      lastActivity: '2025-10-14T16:45:00Z',
      thumbnail: '/projects/banking-app.jpg',
      isStarred: false,
      isPublic: true,
      downloads: 1247,
      views: 3456,
      likes: 89,
    },
    {
      id: '3',
      name: 'Portfolio Website Template',
      description: 'Modern and responsive portfolio website template for designers and developers to showcase their work.',
      status: 'completed',
      priority: 'medium',
      progress: 100,
      category: 'template',
      technology: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'MDX'],
      team: [
        { id: '6', name: 'Lisa Wong', email: 'lisa@example.com', avatar: '/avatars/lisa.jpg', role: 'Designer' },
      ],
      createdAt: '2025-09-01',
      dueDate: '2025-10-01',
      lastActivity: '2025-10-01T12:00:00Z',
      thumbnail: '/projects/portfolio-template.jpg',
      isStarred: true,
      isPublic: true,
      downloads: 2841,
      views: 7892,
      likes: 156,
    },
    {
      id: '4',
      name: 'AI Content Generator',
      description: 'Intelligent content generation tool powered by machine learning for creating blog posts, social media content, and marketing copy.',
      status: 'planning',
      priority: 'medium',
      progress: 15,
      category: 'ai-tool',
      technology: ['Python', 'FastAPI', 'OpenAI', 'React', 'PostgreSQL'],
      team: [
        { id: '7', name: 'David Kim', email: 'david@example.com', avatar: '/avatars/david.jpg', role: 'AI Engineer' },
        { id: '8', name: 'Anna Martinez', email: 'anna@example.com', avatar: '/avatars/anna.jpg', role: 'Product Manager' },
      ],
      createdAt: '2025-10-10',
      dueDate: '2025-12-15',
      lastActivity: '2025-10-13T10:20:00Z',
      thumbnail: '/projects/ai-generator.jpg',
      isStarred: false,
      isPublic: false,
      downloads: 0,
      views: 45,
      likes: 3,
    },
    {
      id: '5',
      name: 'Component Library',
      description: 'Comprehensive React component library with TypeScript support, extensive documentation, and Storybook integration.',
      status: 'on-hold',
      priority: 'low',
      progress: 40,
      category: 'library',
      technology: ['React', 'TypeScript', 'Storybook', 'Rollup', 'Jest'],
      team: [
        { id: '9', name: 'Chris Taylor', email: 'chris@example.com', avatar: '/avatars/chris.jpg', role: 'Frontend Developer' },
      ],
      createdAt: '2025-07-15',
      dueDate: '2025-11-01',
      lastActivity: '2025-09-20T14:15:00Z',
      thumbnail: '/projects/component-library.jpg',
      isStarred: false,
      isPublic: true,
      downloads: 567,
      views: 1234,
      likes: 42,
    },
  ]

  const categories = [
    { value: 'web-app', label: 'Web Application', icon: Globe },
    { value: 'mobile-app', label: 'Mobile App', icon: Smartphone },
    { value: 'template', label: 'Template', icon: Palette },
    { value: 'library', label: 'Library', icon: Code2 },
    { value: 'ai-tool', label: 'AI Tool', icon: Zap },
    { value: 'api', label: 'API', icon: Database },
  ]

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.technology.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesStatus = filterStatus === 'all' || project.status === filterStatus
    const matchesCategory = filterCategory === 'all' || project.category === filterCategory
    
    const matchesTab = activeTab === 'all' || 
                      (activeTab === 'starred' && project.isStarred) ||
                      (activeTab === 'public' && project.isPublic) ||
                      (activeTab === 'private' && !project.isPublic)
    
    return matchesSearch && matchesStatus && matchesCategory && matchesTab
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning': return 'bg-gray-500'
      case 'in-progress': return 'bg-blue-500'
      case 'review': return 'bg-orange-500'
      case 'completed': return 'bg-green-500'
      case 'on-hold': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  const getCategoryIcon = (category: string) => {
    const categoryData = categories.find(c => c.value === category)
    return categoryData?.icon || FolderOpen
  }

  const stats = [
    { label: 'Total Projects', value: projects.length, icon: FolderOpen },
    { label: 'Active Projects', value: projects.filter(p => p.status === 'in-progress').length, icon: BarChart3 },
    { label: 'Completed', value: projects.filter(p => p.status === 'completed').length, icon: Star },
    { label: 'Team Members', value: new Set(projects.flatMap(p => p.team.map(t => t.id))).size, icon: Users },
  ]

  const ProjectCard = ({ project }: { project: Project }) => {
    const CategoryIcon = getCategoryIcon(project.category)
    
    return (
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 border rounded-lg">
                <CategoryIcon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold truncate">{project.name}</h3>
                  {project.isStarred && <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />}
                  <Badge variant={project.isPublic ? 'default' : 'secondary'} className="text-xs">
                    {project.isPublic ? 'Public' : 'Private'}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="secondary" className={`text-white ${getStatusColor(project.status)}`}>
                    {project.status.replace('-', ' ')}
                  </Badge>
                  <div className={`h-2 w-2 rounded-full ${getPriorityColor(project.priority)}`} />
                </div>
              </div>
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href={`/dashboard/projects/${project.id}`}>
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={`/dashboard/projects/${project.id}/edit`}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <GitBranch className="h-4 w-4 mr-2" />
                  Clone
                </DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground line-clamp-2">
            {project.description}
          </p>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Progress</span>
              <span>{project.progress}%</span>
            </div>
            <Progress value={project.progress} className="h-2" />
          </div>
          
          <div className="flex flex-wrap gap-1">
            {project.technology.slice(0, 3).map((tech) => (
              <Badge key={tech} variant="outline" className="text-xs">
                {tech}
              </Badge>
            ))}
            {project.technology.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{project.technology.length - 3}
              </Badge>
            )}
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              {project.team.slice(0, 3).map((member) => (
                <Avatar key={member.id} className="h-6 w-6">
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
            
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Eye className="h-3 w-3" />
                {project.views}
              </span>
              <span className="flex items-center gap-1">
                <Download className="h-3 w-3" />
                {project.downloads}
              </span>
              <span className="flex items-center gap-1">
                <Star className="h-3 w-3" />
                {project.likes}
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              Due {new Date(project.dueDate).toLocaleDateString()}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {new Date(project.lastActivity).toLocaleString()}
            </span>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="text-muted-foreground">
            Manage and track your development projects and templates
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/dashboard/projects/templates">
              <Palette className="h-4 w-4 mr-2" />
              Browse Templates
            </Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard/projects/new">
              <Plus className="h-4 w-4 mr-2" />
              New Project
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

      {/* Projects Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="all">All Projects</TabsTrigger>
            <TabsTrigger value="starred">Starred</TabsTrigger>
            <TabsTrigger value="public">Public</TabsTrigger>
            <TabsTrigger value="private">Private</TabsTrigger>
          </TabsList>
          
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => setFilterStatus('all')}>
                  All Status
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterStatus('in-progress')}>
                  In Progress
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterStatus('completed')}>
                  Completed
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterStatus('review')}>
                  Review
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <TabsContent value={activeTab} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          
          {filteredProjects.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <FolderOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No projects found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchQuery || filterStatus !== 'all' || filterCategory !== 'all'
                    ? 'Try adjusting your search criteria.'
                    : 'Create your first project to get started.'}
                </p>
                <Button asChild>
                  <Link href="/dashboard/projects/new">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Project
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
