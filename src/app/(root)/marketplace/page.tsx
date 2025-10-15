'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  Search, 
  Filter, 
  Star, 
  Download, 
  Eye,
  Heart,
  Palette,
  Layout,
  Smartphone,
  Code,
  Sparkles,
  Crown,
  Zap,
  Users,
  TrendingUp,
  ExternalLink,
  Github,
  Loader2
} from 'lucide-react'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { useTemplates, useTemplateDownload } from '@/lib/hooks/use-templates'
import { useCategories } from '@/lib/hooks/use-categories'
import { TemplateFilters } from '@/types'

const priceFilters = ['all', 'free', 'premium']
const sortOptions = [
  { value: 'featured', label: 'Featured', icon: Star },
  { value: 'popular', label: 'Most Popular', icon: TrendingUp },
  { value: 'rating', label: 'Highest Rated', icon: Star },
  { value: 'downloads', label: 'Most Downloaded', icon: Download },
  { value: 'price-low', label: 'Price: Low to High', icon: Zap },
  { value: 'price-high', label: 'Price: High to Low', icon: Crown }
]

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedPriceFilter, setSelectedPriceFilter] = useState<'all' | 'free' | 'premium'>('all')
  const [sortBy, setSortBy] = useState<TemplateFilters['sortBy']>('featured')

  // Build filters object
  const filters: TemplateFilters = {
    query: searchQuery || undefined,
    category: selectedCategory || undefined,
    type: selectedPriceFilter === 'all' ? undefined : selectedPriceFilter,
    sortBy: sortBy,
  }

  // Use hooks to fetch data
  const { templates, loading, meta, refetch } = useTemplates(filters)
  const { categories, loading: categoriesLoading } = useCategories()
  const { downloading, downloadTemplate } = useTemplateDownload()

  const getCategoryIcon = (categorySlug: string) => {
    switch (categorySlug) {
      case 'portfolio': return Code
      case 'blog': return Layout
      case 'dashboard': return Layout
      case 'landing-page': return Smartphone
      case 'ecommerce': return Layout
      case 'saas': return Palette
      default: return Layout
    }
  }

  const handleDownload = async (templateId: string) => {
    // For demo purposes, we'll just simulate download
    // In real app, you'd check user authentication first
    try {
      await downloadTemplate(templateId, 'demo-user-id')
    } catch (error) {
      console.error('Download failed:', error)
    }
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
                Premium Templates & Themes
              </Badge>
              
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl mb-6">
                Template
                <span className="text-gradient block mt-2"> Marketplace</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Discover premium templates, themes, and UI kits to accelerate your next project.
                <br className="hidden sm:block" />
                From portfolios to dashboards, find the perfect starting point.
              </p>

              {/* Search Bar */}
              <div className="relative max-w-2xl mx-auto mb-8">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search templates, themes, and UI kits..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-6 text-lg bg-background/50 backdrop-blur-sm border-primary/20 focus:border-primary"
                />
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{meta?.total || 0}</div>
                  <div className="text-sm text-muted-foreground">Templates</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">
                    {templates.filter(t => t.type === 'free').length}
                  </div>
                  <div className="text-sm text-muted-foreground">Free Items</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">
                    {templates.reduce((sum, t) => sum + t.downloadsCount, 0)}
                  </div>
                  <div className="text-sm text-muted-foreground">Downloads</div>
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
                <Button
                  variant={selectedCategory === '' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory('')}
                  className="rounded-full"
                >
                  All Categories
                </Button>
                {!categoriesLoading && categories.map((category) => {
                  const IconComponent = getCategoryIcon(category.slug)
                  return (
                    <Button
                      key={category.$id}
                      variant={selectedCategory === category.$id ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedCategory(selectedCategory === category.$id ? '' : category.$id)}
                      className="rounded-full"
                    >
                      <IconComponent className="mr-2 h-4 w-4" />
                      {category.name}
                    </Button>
                  )
                })}
              </div>

              {/* Filters and Sort */}
              <div className="flex gap-4 items-center">
                {/* Price Filter */}
                <div className="flex gap-1 bg-background rounded-lg p-1 border">
                  {priceFilters.map((filter) => (
                    <Button
                      key={filter}
                      variant={selectedPriceFilter === filter ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setSelectedPriceFilter(filter as any)}
                      className="rounded-md capitalize"
                    >
                      {filter}
                    </Button>
                  ))}
                </div>

                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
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

        {/* Templates Grid */}
        <section className="section">
          <div className="container">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-2 text-muted-foreground">Loading templates...</span>
              </div>
            ) : templates.length === 0 ? (
              <div className="text-center py-12">
                <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No templates found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search criteria or browse all categories
                </p>
                <Button 
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedCategory('')
                    setSelectedPriceFilter('all')
                    setSortBy('featured')
                  }}
                  variant="outline"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {templates.map((template) => (
                    <Card key={template.$id} className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300 bg-background/50 backdrop-blur-sm">
                      <div className="relative">
                        {template.featured && (
                          <Badge className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground">
                            <Star className="mr-1 h-3 w-3 fill-current" />
                            Featured
                          </Badge>
                        )}
                        {template.type === 'premium' && template.originalPrice && (
                          <Badge variant="destructive" className="absolute top-3 right-3 z-10">
                            Save ${template.originalPrice - template.price}
                          </Badge>
                        )}
                        
                        <div className="aspect-video relative overflow-hidden bg-muted">
                          <img
                            src={template.image}
                            alt={template.name}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          
                          {/* Overlay Actions */}
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="flex gap-2">
                              {template.demoUrl && (
                                <Button size="sm" variant="secondary" asChild>
                                  <a href={template.demoUrl} target="_blank" rel="noopener noreferrer">
                                    <Eye className="h-4 w-4 mr-1" />
                                    Demo
                                  </a>
                                </Button>
                              )}
                              <Button 
                                size="sm" 
                                variant="default"
                                onClick={() => handleDownload(template.$id)}
                                disabled={downloading}
                              >
                                {downloading ? (
                                  <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                                ) : (
                                  <Download className="h-4 w-4 mr-1" />
                                )}
                                {template.type === 'free' ? 'Free' : `$${template.price}`}
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>

                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-lg mb-1 line-clamp-1">
                              {template.name}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                              {template.description}
                            </p>
                          </div>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1 mb-4">
                          {template.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {template.tags.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{template.tags.length - 3}
                            </Badge>
                          )}
                        </div>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-1 mb-4">
                          {template.techStack.slice(0, 4).map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>

                        {/* Author and Stats */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={template.author?.avatar} />
                              <AvatarFallback className="text-xs">
                                {template.author?.name?.[0] || 'A'}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm text-muted-foreground">
                              {template.author?.name || 'Anonymous'}
                            </span>
                            {template.author?.verified && (
                              <Star className="h-3 w-3 text-blue-500 fill-blue-500" />
                            )}
                          </div>
                          
                          <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <span>{template.rating}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Download className="h-3 w-3" />
                              <span>{template.downloadsCount}</span>
                            </div>
                          </div>
                        </div>

                        {/* Price */}
                        <div className="flex items-center justify-between mt-4 pt-4 border-t">
                          <div className="flex items-center gap-2">
                            {template.type === 'free' ? (
                              <span className="text-lg font-bold text-green-600">Free</span>
                            ) : (
                              <>
                                <span className="text-lg font-bold text-primary">
                                  ${template.price}
                                </span>
                                {template.originalPrice && template.originalPrice > template.price && (
                                  <span className="text-sm text-muted-foreground line-through">
                                    ${template.originalPrice}
                                  </span>
                                )}
                              </>
                            )}
                          </div>
                          
                          <div className="flex gap-2">
                            {template.githubUrl && (
                              <Button size="sm" variant="outline" asChild>
                                <a href={template.githubUrl} target="_blank" rel="noopener noreferrer">
                                  <Github className="h-4 w-4" />
                                </a>
                              </Button>
                            )}
                            <Button size="sm" variant="ghost">
                              <Heart className="h-4 w-4" />
                            </Button>
                          </div>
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
