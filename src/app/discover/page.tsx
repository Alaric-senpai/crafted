'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  Search, 
  Filter, 
  Heart, 
  Eye, 
  Github, 
  ExternalLink, 
  Star,
  TrendingUp,
  Clock,
  Users,
  ArrowRight,
  Sparkles,
  Loader2
} from 'lucide-react'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { useProjects } from '@/lib/hooks/use-projects'
import { SearchFilters } from '@/types'

// Categories for filtering (simplified for demo)
const categories = ['All', 'Dashboard', 'AI', 'Mobile', 'Portfolio', 'SaaS', 'Web3']
const sortOptions = [
  { value: 'trending', label: 'Trending', icon: TrendingUp },
  { value: 'newest', label: 'Most Recent', icon: Clock },
  { value: 'popular', label: 'Most Popular', icon: Heart },
  { value: 'oldest', label: 'Most Viewed', icon: Eye }
]

export default function DiscoverPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState<SearchFilters['sortBy']>('trending')

  // Build filters object
  const filters: SearchFilters = {
    query: searchQuery || undefined,
    sortBy: sortBy,
  }

  // Use hook to fetch real data
  const { projects, loading, meta, refetch } = useProjects(filters)

  // Format date helper
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="section relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-radial opacity-50" />
          <div className="absolute inset-0 bg-grid opacity-20" />
          
          <div className="container relative">
            <div className="mx-auto max-w-4xl text-center">
              <Badge variant="outline" className="mb-4 px-3 py-1">
                <Sparkles className="mr-2 h-4 w-4 text-primary" />
                Discover Amazing Projects
              </Badge>
              
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl mb-6">
                Explore
                <span className="text-gradient block mt-2"> Developer Portfolios</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Get inspired by incredible projects from our community of talented developers.
                <br className="hidden sm:block" />
                Find your next favorite project or discover new techniques.
              </p>

              {/* Search Bar */}
              <div className="relative max-w-2xl mx-auto mb-8">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search projects, technologies, or developers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-6 text-lg bg-background/50 backdrop-blur-sm border-primary/20 focus:border-primary"
                />
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{meta?.total || 0}</div>
                  <div className="text-sm text-muted-foreground">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">
                    {new Set(projects.map(p => p.userId)).size}
                  </div>
                  <div className="text-sm text-muted-foreground">Developers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">
                    {projects.reduce((sum, p) => sum + p.viewsCount, 0)}
                  </div>
                  <div className="text-sm text-muted-foreground">Views</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filters and Controls */}
        <section className="section border-b bg-muted/30">
          <div className="container">
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
              {/* Categories */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="rounded-full"
                  >
                    {category}
                  </Button>
                ))}
              </div>

              {/* Sort */}
              <div className="flex gap-4 items-center">
                <span className="text-sm text-muted-foreground">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SearchFilters['sortBy'])}
                  className="px-3 py-2 bg-background border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="section">
          <div className="container">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-2 text-muted-foreground">Loading projects...</span>
              </div>
            ) : projects.length === 0 ? (
              <div className="text-center py-12">
                <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No projects found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search criteria or browse all projects
                </p>
                <Button 
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedCategory('All')
                    setSortBy('trending')
                  }}
                  variant="outline"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {projects.map((project) => (
                    <Card key={project.$id} className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300 bg-background/50 backdrop-blur-sm">
                      <div className="relative">
                        {project.featured && (
                          <Badge className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground">
                            <Star className="mr-1 h-3 w-3 fill-current" />
                            Featured
                          </Badge>
                        )}
                        
                        <div className="aspect-video relative overflow-hidden bg-muted">
                          {project.images && project.images.length > 0 ? (
                            <img
                              src={project.images[0]}
                              alt={project.title}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center">
                              <span className="text-4xl font-bold text-muted-foreground">
                                {project.title[0]}
                              </span>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          
                          {/* Overlay Actions */}
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="flex gap-2">
                              {project.liveUrl && (
                                <Button size="sm" variant="secondary" asChild>
                                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                    <ExternalLink className="h-4 w-4 mr-1" />
                                    Live
                                  </a>
                                </Button>
                              )}
                              {project.githubUrl && (
                                <Button size="sm" variant="secondary" asChild>
                                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                    <Github className="h-4 w-4 mr-1" />
                                    Code
                                  </a>
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-lg mb-1 line-clamp-2">
                              {project.title}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-3 mb-3">
                              {project.description}
                            </p>
                          </div>
                        </div>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-1 mb-4">
                          {project.techStack.slice(0, 4).map((tech) => (
                            <Badge key={tech} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                          {project.techStack.length > 4 && (
                            <Badge variant="outline" className="text-xs">
                              +{project.techStack.length - 4}
                            </Badge>
                          )}
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1 mb-4">
                          {project.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        {/* Author and Stats */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={project.user?.avatar} />
                              <AvatarFallback className="text-xs">
                                {project.user?.name?.[0] || 'U'}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                              <Link 
                                href={`/@${project.user?.handle || 'user'}`}
                                className="text-sm font-medium hover:text-primary transition-colors"
                              >
                                {project.user?.name || 'Anonymous'}
                              </Link>
                              <span className="text-xs text-muted-foreground">
                                @{project.user?.handle || 'user'}
                              </span>
                            </div>
                            {project.user?.isVerified && (
                              <Star className="h-4 w-4 text-blue-500 fill-blue-500" />
                            )}
                          </div>
                        </div>

                        {/* Stats and Date */}
                        <div className="flex items-center justify-between pt-4 border-t">
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Heart className="h-4 w-4" />
                              <span>{project.likesCount}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Eye className="h-4 w-4" />
                              <span>{project.viewsCount}</span>
                            </div>
                          </div>
                          
                          <span className="text-xs text-muted-foreground">
                            {formatDate(project.$createdAt)}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Pagination */}
                {meta && meta.totalPages > 1 && (
                  <div className="flex justify-center gap-2">
                    <Button
                      variant="outline"
                      disabled={!meta.hasPrevPage}
                      onClick={() => refetch(meta.page - 1)}
                    >
                      Previous
                    </Button>
                    <span className="flex items-center px-4 text-sm text-muted-foreground">
                      Page {meta.page} of {meta.totalPages}
                    </span>
                    <Button
                      variant="outline"
                      disabled={!meta.hasNextPage}
                      onClick={() => refetch(meta.page + 1)}
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}
