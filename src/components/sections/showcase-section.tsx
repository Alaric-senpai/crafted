'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ExternalLink, Github, Heart, Eye, Star, ArrowRight, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { ROUTES } from '@/constants'
import { useEffect, useRef, useState } from 'react'

// Mock data for showcase
const showcaseProjects = [
  {
    id: '1',
    title: 'AI-Powered E-commerce Dashboard',
    description: 'A modern admin dashboard for e-commerce platforms with real-time analytics, AI insights, and beautiful visualizations.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Chart.js'],
    user: {
      name: 'Sarah Chen',
      handle: 'sarahchen',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face',
    },
    likes: 124,
    views: 2840,
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
    category: 'Dashboard'
  },
  {
    id: '2',
    title: 'Real-time AI Chat Application',
    description: 'Intelligent chat app with AI integration, real-time messaging, and beautiful animations powered by OpenAI.',
    image: 'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=600&h=400&fit=crop',
    techStack: ['Next.js', 'OpenAI', 'Socket.io', 'Prisma'],
    user: {
      name: 'Alex Rodriguez',
      handle: 'alexr',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
    },
    likes: 189,
    views: 3420,
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: false,
    category: 'AI'
  },
  {
    id: '3',
    title: 'Secure Mobile Banking App',
    description: 'Next-generation mobile banking interface with biometric authentication, real-time transactions, and comprehensive security.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop',
    techStack: ['React Native', 'Node.js', 'MongoDB', 'JWT'],
    user: {
      name: 'Maya Patel',
      handle: 'mayap',
      avatar: 'https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?w=80&h=80&fit=crop&crop=face',
    },
    likes: 256,
    views: 4180,
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
    category: 'Mobile'
  },
  {
    id: '4',
    title: 'Creative Portfolio Website',
    description: 'Stunning portfolio website with smooth animations, interactive elements, and optimized performance.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    techStack: ['Next.js', 'Framer Motion', 'GSAP', 'Sanity'],
    user: {
      name: 'Jordan Kim',
      handle: 'jordank',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
    },
    likes: 92,
    views: 1750,
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: false,
    category: 'Portfolio'
  },
  {
    id: '5',
    title: 'SaaS Analytics Platform',
    description: 'Comprehensive analytics platform for SaaS businesses with real-time metrics, custom dashboards, and team collaboration.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    techStack: ['Vue.js', 'D3.js', 'PostgreSQL', 'Redis'],
    user: {
      name: 'Emma Wilson',
      handle: 'emmaw',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
    },
    likes: 178,
    views: 3200,
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: false,
    category: 'SaaS'
  },
  {
    id: '6',
    title: 'NFT Marketplace Platform',
    description: 'Modern NFT marketplace with Web3 integration, smart contracts, and beautiful UI for digital art trading.',
    image: 'https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=600&h=400&fit=crop',
    techStack: ['React', 'Web3.js', 'Solidity', 'IPFS'],
    user: {
      name: 'David Park',
      handle: 'davidp',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
    },
    likes: 143,
    views: 2650,
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
    category: 'Web3'
  },
]

export function ShowcaseSection() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set())
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const sectionRef = useRef<HTMLElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  const categories = ['All', 'Dashboard', 'AI', 'Mobile', 'Portfolio', 'SaaS', 'Web3']
  
  const filteredProjects = selectedCategory === 'All' 
    ? showcaseProjects 
    : showcaseProjects.filter(project => project.category === selectedCategory)

  useEffect(() => {
    const observers = cardRefs.current.map((card, index) => {
      if (!card) return null
      
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleCards(prev => new Set([...prev, index]))
          }
        },
        { threshold: 0.1 }
      )
      
      observer.observe(card)
      return observer
    })

    return () => {
      observers.forEach(observer => observer?.disconnect())
    }
  }, [filteredProjects])

  return (
    <section id="showcase" ref={sectionRef} className="section relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5" />
      
      <div className="container relative">
        <div className="mx-auto max-w-4xl text-center mb-16">
          <Badge variant="outline" className="mb-4 px-3 py-1">
            <Star className="mr-2 h-4 w-4 text-yellow-500" />
            Featured Projects
          </Badge>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl mb-6">
            Discover amazing
            <span className="text-gradient block mt-2"> developer projects</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            Get inspired by portfolios from our community of talented developers
            and designers from around the world. Real projects, real impact.
          </p>
          
          {/* Category filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={`transition-all duration-200 ${
                  selectedCategory === category 
                    ? 'btn-glow' 
                    : 'hover:bg-primary/10'
                }`}
              >
                {category}
              </Button>
            ))}
          </div>

          <Button size="lg" className="btn-glow" asChild>
            <Link href={ROUTES.DISCOVER}>
              <Sparkles className="mr-2 h-5 w-5" />
              Explore All Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => {
            const isVisible = visibleCards.has(index)
            
            return (
              <div
                key={project.id}
                ref={el => cardRefs.current[index] = el}
                className={`transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <Card className="group glass border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden h-full">
                  {/* Project Image */}
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Overlay content */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      {project.featured && (
                        <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-600 border-yellow-500/30">
                          <Star className="mr-1 h-3 w-3" />
                          Featured
                        </Badge>
                      )}
                      <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">
                        {project.category}
                      </Badge>
                    </div>
                    
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex gap-2">
                        <Button size="sm" variant="secondary" className="glass" asChild>
                          <Link href={project.githubUrl}>
                            <Github className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button size="sm" variant="secondary" className="glass" asChild>
                          <Link href={project.liveUrl}>
                            <ExternalLink className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    {/* User info */}
                    <div className="flex items-center space-x-3 mb-4">
                      <Avatar className="h-10 w-10 ring-2 ring-primary/20">
                        <AvatarImage src={project.user.avatar} alt={project.user.name} />
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {project.user.name[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-sm">{project.user.name}</p>
                        <p className="text-xs text-muted-foreground">@{project.user.handle}</p>
                      </div>
                    </div>
                    
                    {/* Project details */}
                    <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                    
                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="text-xs bg-muted/50 hover:bg-primary/10 transition-colors"
                        >
                          {tech}
                        </Badge>
                      ))}
                      {project.techStack.length > 3 && (
                        <Badge variant="outline" className="text-xs bg-muted/50">
                          +{project.techStack.length - 3}
                        </Badge>
                      )}
                    </div>
                    
                    {/* Stats */}
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Heart className="h-4 w-4 text-red-500" />
                          <span>{project.likes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="h-4 w-4 text-blue-500" />
                          <span>{project.views.toLocaleString()}</span>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-primary hover:text-primary/80 p-0 h-auto"
                        asChild
                      >
                        <Link href={`/@${project.user.handle}`}>
                          View Profile
                          <ArrowRight className="ml-1 h-3 w-3" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Ready to showcase your work?</h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of developers who have already built their dream portfolios with Crafted.
            </p>
            <Button size="lg" className="btn-glow" asChild>
              <Link href={ROUTES.AUTH}>
                Start Building Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
