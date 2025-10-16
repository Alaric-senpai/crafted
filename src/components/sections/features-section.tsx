'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Palette,
  Zap,
  Globe,
  Search,
  Heart,
  Shield,
  Smartphone,
  BarChart3,
  Github,
  Sparkles,
  Cpu,
  Lock
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Built with Next.js 15 and optimized for speed. Your portfolio loads instantly with SSR.',
    badge: 'Performance',
    color: 'bg-yellow-500/10 text-yellow-600',
    iconColor: 'text-yellow-600'
  },
  {
    icon: Palette,
    title: 'Beautiful Themes',
    description: 'Choose from stunning pre-built themes or customize every detail to match your brand.',
    badge: 'Design',
    color: 'bg-pink-500/10 text-pink-600',
    iconColor: 'text-pink-600'
  },
  // {
  //   icon: Globe,
  //   title: 'Custom Domains',
  //   description: 'Use your own domain or get a free crafted.dev subdomain for professional presence.',
  //   badge: 'Pro',
  //   color: 'bg-blue-500/10 text-blue-600',
  //   iconColor: 'text-blue-600'
  // },
  {
    icon: Search,
    title: 'SEO Optimized',
    description: 'Built-in SEO optimization ensures your portfolio gets discovered by recruiters.',
    badge: 'Marketing',
    color: 'bg-green-500/10 text-green-600',
    iconColor: 'text-green-600'
  },
  {
    icon: Heart,
    title: 'Social Features',
    description: 'Like, bookmark, and discover amazing projects from the developer community.',
    badge: 'Community',
    color: 'bg-red-500/10 text-red-600',
    iconColor: 'text-red-600'
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Your data is secure with Appwrite backend and granular privacy controls.',
    badge: 'Security',
    color: 'bg-indigo-500/10 text-indigo-600',
    iconColor: 'text-indigo-600'
  },
  {
    icon: Smartphone,
    title: 'Mobile Responsive',
    description: 'Your portfolio looks perfect on every device, from mobile to desktop.',
    badge: 'Responsive',
    color: 'bg-purple-500/10 text-purple-600',
    iconColor: 'text-purple-600'
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Track views, engagement, and see how your portfolio performs over time.',
    badge: 'Insights',
    color: 'bg-cyan-500/10 text-cyan-600',
    iconColor: 'text-cyan-600'
  },
  {
    icon: Github,
    title: 'GitHub Integration',
    description: 'Sync projects directly from GitHub and keep your portfolio up to date automatically.',
    badge: 'Integration',
    color: 'bg-slate-500/10 text-slate-600',
    iconColor: 'text-slate-600'
  },
]

export function FeaturesSection() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set())
  const sectionRef = useRef<HTMLElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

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
  }, [])

  return (
    <section ref={sectionRef} className="section relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center mb-20">
          <Badge variant="outline" className="mb-4 px-3 py-1">
            <Sparkles className="mr-2 h-4 w-4" />
            Powerful Features
          </Badge>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl mb-6">
            Everything you need to
            <span className="text-gradient block mt-2"> showcase your work</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            From beautiful themes to powerful integrations, Crafted provides all the tools
            you need to create a portfolio that stands out from the crowd.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            const isVisible = visibleCards.has(index)
            
            return (
              <div
                key={feature.title}
                ref={el => cardRefs.current[index] = el}
                className={`transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Card className="group glass border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 card-hover h-full">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`h-14 w-14 rounded-xl ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className={`h-7 w-7 ${feature.iconColor}`} />
                      </div>
                      <Badge variant="secondary" className="text-xs font-medium">
                        {feature.badge}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl font-semibold group-hover:text-primary transition-colors">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed text-muted-foreground">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>

        {/* Bottom section */}
        <div className="mt-20 text-center">
          <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <Cpu className="h-8 w-8 text-primary mr-3" />
              <h3 className="text-2xl font-bold">Built for Performance</h3>
            </div>
            <p className="text-muted-foreground mb-6">
              Powered by cutting-edge technologies for maximum speed and reliability.
            </p>
            <div className="flex items-center justify-center gap-6 text-sm">
              <div className="flex items-center">
                <Lock className="h-4 w-4 text-green-500 mr-2" />
                <span>99.9% Uptime</span>
              </div>
              <div className="flex items-center">
                <Zap className="h-4 w-4 text-yellow-500 mr-2" />
                <span>Sub-second Load</span>
              </div>
              <div className="flex items-center">
                <Shield className="h-4 w-4 text-blue-500 mr-2" />
                <span>Enterprise Security</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}