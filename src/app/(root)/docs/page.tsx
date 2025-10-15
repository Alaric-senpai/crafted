'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { 
  Search, 
  Book, 
  Code, 
  Palette,
  Settings,
  Users,
  Zap,
  ArrowRight,
  ExternalLink,
  Github,
  Sparkles,
  PlayCircle,
  FileText,
  Video,
  MessageCircle
} from 'lucide-react'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ROUTES } from '@/constants'

const documentationSections = [
  {
    title: 'Getting Started',
    icon: Zap,
    description: 'Learn the basics and get up and running quickly',
    articles: [
      { title: 'Quick Start Guide', description: 'Get your first portfolio live in 5 minutes', time: '5 min read', type: 'guide' },
      { title: 'Creating Your Account', description: 'Step-by-step account setup process', time: '3 min read', type: 'tutorial' },
      { title: 'Your First Project', description: 'Add your first project to your portfolio', time: '7 min read', type: 'tutorial' },
      { title: 'Publishing Your Portfolio', description: 'Make your portfolio live and shareable', time: '4 min read', type: 'guide' }
    ]
  },
  {
    title: 'Building Your Portfolio',
    icon: Palette,
    description: 'Design and customize your portfolio to perfection',
    articles: [
      { title: 'Choosing a Theme', description: 'Select and customize the perfect theme', time: '6 min read', type: 'guide' },
      { title: 'Custom Styling', description: 'Advanced customization with CSS', time: '12 min read', type: 'tutorial' },
      { title: 'Adding Projects', description: 'Showcase your work effectively', time: '8 min read', type: 'guide' },
      { title: 'Media Management', description: 'Upload and optimize images and videos', time: '5 min read', type: 'tutorial' }
    ]
  },
  {
    title: 'Advanced Features',
    icon: Code,
    description: 'Unlock the full potential of your portfolio',
    articles: [
      { title: 'Custom Domains', description: 'Set up your own domain name', time: '10 min read', type: 'tutorial' },
      { title: 'Analytics & Insights', description: 'Track your portfolio performance', time: '8 min read', type: 'guide' },
      { title: 'SEO Optimization', description: 'Improve your search engine ranking', time: '15 min read', type: 'guide' },
      { title: 'GitHub Integration', description: 'Sync your projects automatically', time: '12 min read', type: 'tutorial' }
    ]
  },
  {
    title: 'Team & Collaboration',
    icon: Users,
    description: 'Work together and manage team portfolios',
    articles: [
      { title: 'Team Workspaces', description: 'Create and manage team accounts', time: '9 min read', type: 'guide' },
      { title: 'User Permissions', description: 'Control access and roles', time: '6 min read', type: 'tutorial' },
      { title: 'Collaborative Editing', description: 'Work together on portfolios', time: '11 min read', type: 'guide' },
      { title: 'Review Process', description: 'Set up approval workflows', time: '8 min read', type: 'tutorial' }
    ]
  },
  {
    title: 'API & Integrations',
    icon: Settings,
    description: 'Integrate with your favorite tools and services',
    articles: [
      { title: 'API Documentation', description: 'Complete API reference guide', time: '20 min read', type: 'reference' },
      { title: 'Webhooks Setup', description: 'Automate workflows with webhooks', time: '14 min read', type: 'tutorial' },
      { title: 'Third-party Tools', description: 'Connect with external services', time: '10 min read', type: 'guide' },
      { title: 'Custom Integrations', description: 'Build your own integrations', time: '25 min read', type: 'advanced' }
    ]
  },
  {
    title: 'Best Practices',
    icon: Book,
    description: 'Tips and strategies for portfolio success',
    articles: [
      { title: 'Portfolio Design Tips', description: 'Create portfolios that stand out', time: '12 min read', type: 'guide' },
      { title: 'Writing Effective Descriptions', description: 'Tell your project stories well', time: '9 min read', type: 'guide' },
      { title: 'Performance Optimization', description: 'Keep your portfolio fast', time: '11 min read', type: 'tutorial' },
      { title: 'Accessibility Guidelines', description: 'Make your portfolio inclusive', time: '16 min read', type: 'guide' }
    ]
  }
]

const quickLinks = [
  { title: 'Video Tutorials', icon: Video, href: '/tutorials', description: 'Step-by-step video guides' },
  { title: 'Community Forum', icon: MessageCircle, href: '/community', description: 'Get help from the community' },
  { title: 'GitHub Repository', icon: Github, href: 'https://github.com', description: 'View source code and examples' },
  { title: 'API Reference', icon: Code, href: '/api-docs', description: 'Complete API documentation' }
]

const getTypeColor = (type: string) => {
  switch (type) {
    case 'guide': return 'bg-blue-500/10 text-blue-600 border-blue-500/20'
    case 'tutorial': return 'bg-green-500/10 text-green-600 border-green-500/20'
    case 'reference': return 'bg-purple-500/10 text-purple-600 border-purple-500/20'
    case 'advanced': return 'bg-orange-500/10 text-orange-600 border-orange-500/20'
    default: return 'bg-gray-500/10 text-gray-600 border-gray-500/20'
  }
}

export default function DocsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSection, setSelectedSection] = useState<string | null>(null)

  const filteredSections = documentationSections.filter(section =>
    section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    section.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    section.articles.some(article =>
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  )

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
                <Book className="mr-2 h-4 w-4 text-primary" />
                Documentation & Guides
              </Badge>
              
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl mb-6">
                Learn how to build
                <span className="text-gradient block mt-2"> amazing portfolios</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Comprehensive guides, tutorials, and resources to help you create
                <br className="hidden sm:block" />
                the perfect developer portfolio with Crafted.
              </p>

              {/* Search Bar */}
              <div className="relative max-w-2xl mx-auto mb-8">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search documentation..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-6 text-lg bg-background/50 backdrop-blur-sm border-primary/20 focus:border-primary"
                />
              </div>

              {/* Quick Links */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {quickLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <Card key={link.title} className="group glass border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                      <CardContent className="p-4 text-center">
                        <Icon className="h-8 w-8 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
                        <h3 className="font-semibold text-sm mb-1">{link.title}</h3>
                        <p className="text-xs text-muted-foreground">{link.description}</p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Documentation Sections */}
        <section className="section">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Sidebar Navigation */}
              <div className="lg:col-span-1">
                <div className="sticky top-32">
                  <h2 className="text-lg font-semibold mb-4">Documentation</h2>
                  <nav className="space-y-2">
                    {filteredSections.map((section) => {
                      const Icon = section.icon
                      return (
                        <button
                          key={section.title}
                          onClick={() => setSelectedSection(selectedSection === section.title ? null : section.title)}
                          className={`w-full text-left p-3 rounded-lg transition-colors flex items-center gap-3 ${
                            selectedSection === section.title
                              ? 'bg-primary/10 text-primary border border-primary/20'
                              : 'hover:bg-muted/50'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                          <div>
                            <div className="font-medium">{section.title}</div>
                            <div className="text-xs text-muted-foreground">{section.articles.length} articles</div>
                          </div>
                        </button>
                      )
                    })}
                  </nav>
                </div>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-2">
                {selectedSection ? (
                  // Show selected section details
                  <div>
                    {(() => {
                      const section = filteredSections.find(s => s.title === selectedSection)
                      if (!section) return null
                      
                      const Icon = section.icon
                      return (
                        <div>
                          <div className="mb-8">
                            <div className="flex items-center gap-3 mb-4">
                              <Icon className="h-8 w-8 text-primary" />
                              <div>
                                <h1 className="text-3xl font-bold">{section.title}</h1>
                                <p className="text-muted-foreground">{section.description}</p>
                              </div>
                            </div>
                          </div>

                          <div className="grid gap-6">
                            {section.articles.map((article) => (
                              <Card key={article.title} className="group glass border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                                <CardHeader>
                                  <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                      <div className="flex items-center gap-2 mb-2">
                                        <Badge variant="outline" className={`text-xs ${getTypeColor(article.type)}`}>
                                          {article.type}
                                        </Badge>
                                        <span className="text-xs text-muted-foreground">{article.time}</span>
                                      </div>
                                      <CardTitle className="group-hover:text-primary transition-colors">
                                        {article.title}
                                      </CardTitle>
                                    </div>
                                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                  </div>
                                </CardHeader>
                                <CardContent className="pt-0">
                                  <p className="text-muted-foreground">{article.description}</p>
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        </div>
                      )
                    })()}
                  </div>
                ) : (
                  // Show all sections overview
                  <div>
                    <div className="mb-8">
                      <h1 className="text-3xl font-bold mb-4">Documentation Overview</h1>
                      <p className="text-lg text-muted-foreground">
                        Browse through our comprehensive documentation to learn everything about building 
                        and managing your developer portfolio.
                      </p>
                    </div>

                    <div className="grid gap-8">
                      {filteredSections.map((section) => {
                        const Icon = section.icon
                        return (
                          <Card key={section.title} className="glass border-0 shadow-lg">
                            <CardHeader>
                              <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-primary/10">
                                  <Icon className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                  <CardTitle className="text-xl">{section.title}</CardTitle>
                                  <p className="text-muted-foreground">{section.description}</p>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent>
                              <div className="grid gap-3">
                                {section.articles.slice(0, 3).map((article) => (
                                  <div key={article.title} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors cursor-pointer group">
                                    <div>
                                      <div className="font-medium group-hover:text-primary transition-colors">
                                        {article.title}
                                      </div>
                                      <div className="text-sm text-muted-foreground">{article.time}</div>
                                    </div>
                                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                                  </div>
                                ))}
                                {section.articles.length > 3 && (
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    className="justify-start"
                                    onClick={() => setSelectedSection(section.title)}
                                  >
                                    View all {section.articles.length} articles
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                  </Button>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section bg-muted/30">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <div className="glass rounded-3xl p-8 lg:p-16 text-center">
                <div className="mb-6 inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm text-primary">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Ready to get started?
                </div>
                
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                  Start building your portfolio today
                </h2>
                
                <p className="text-xl text-muted-foreground mb-8">
                  Put your knowledge into practice and create your first portfolio in minutes.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button size="lg" className="btn-glow" asChild>
                    <Link href={ROUTES.AUTH}>
                      <PlayCircle className="mr-2 h-5 w-5" />
                      Start Building
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/community">
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Join Community
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
