'use client'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Github, Star, Sparkles, Zap, Users } from 'lucide-react'
import Link from 'next/link'
import { ROUTES } from '@/constants'
import { useEffect, useRef, useState } from 'react'
import { FaGithub } from 'react-icons/fa'

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-radial" />
      <div className="absolute inset-0 bg-grid opacity-40" />
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-float" />
      <div className="absolute top-40 right-20 w-32 h-32 bg-blue-500/10 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-20 left-20 w-24 h-24 bg-purple-500/10 rounded-full blur-xl animate-float" style={{ animationDelay: '4s' }} />
      
      <div className="container relative z-10">
        <div className={`mx-auto max-w-5xl text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {/* Announcement Badge */}
          <div className="mb-8 inline-flex animate-slide-up">
            <Badge variant="outline" className="glass px-4 py-2 text-sm font-medium">
              <Sparkles className="mr-2 h-4 w-4 text-primary" />
              Introducing AI-powered portfolio generation
              <span className="ml-2 text-xs text-primary">NEW</span>
            </Badge>
          </div>

          {/* Main heading */}
          <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl animate-slide-up">
            Build Your
            <span className="text-gradient block mt-2"> Dream Portfolio </span>
            <span className="text-gradient-secondary">in Minutes</span>
          </h1>

          {/* Subtitle */}
          <p className="mb-8 text-xl text-muted-foreground sm:text-2xl max-w-3xl mx-auto leading-relaxed animate-fade-in">
            Create stunning, professional portfolios that showcase your projects, skills, and experience. 
            <br className="hidden sm:block" />
            <span className="text-primary font-medium">No design skills required.</span> Just focus on your code.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-scale-in">
            <Button size="lg" className="btn-glow h-14 px-8 text-lg font-medium" asChild>
              <Link href={ROUTES.AUTH.REGISTER}>
                <Zap className="mr-2 h-5 w-5" />
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="h-14 px-8 text-lg glass" asChild>
              <Link href="#showcase">
                <FaGithub className="mr-2 h-5 w-5" />
                View Examples
              </Link>
            </Button>
          </div>

          {/* Trust indicators */}
          {/* <div className="mb-12 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <p className="text-sm text-muted-foreground mb-4">Trusted by developers at</p>
            <div className="flex items-center justify-center gap-8 opacity-60">
              {['Google', 'Microsoft', 'Meta', 'Netflix', 'Spotify'].map((company) => (
                <div key={company} className="text-lg font-semibold">{company}</div>
              ))}
            </div>
          </div> */}

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mx-auto max-w-2xl animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div className="glass p-6 rounded-2xl card-hover">
              <div className="flex items-center justify-center mb-2">
                <Users className="h-6 w-6 text-primary mr-2" />
                <div className="text-3xl font-bold text-gradient">25+</div>
              </div>
              <div className="text-sm text-muted-foreground">Active Developers</div>
            </div>
            <div className="glass p-6 rounded-2xl card-hover">
              <div className="flex items-center justify-center mb-2">
                <Star className="h-6 w-6 text-primary mr-2" />
                <div className="text-3xl font-bold text-gradient">15+</div>
              </div>
              <div className="text-sm text-muted-foreground">Portfolios Created</div>
            </div>
            <div className="glass p-6 rounded-2xl card-hover">
              <div className="flex items-center justify-center mb-2">
                <Sparkles className="h-6 w-6 text-primary mr-2" />
                <div className="text-3xl font-bold text-gradient">4.9★</div>
              </div>
              <div className="text-sm text-muted-foreground">User Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}