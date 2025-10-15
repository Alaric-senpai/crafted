'use client'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Sparkles, Users, Zap, Star, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { ROUTES } from '@/constants'
import { useEffect, useRef, useState } from 'react'

export function CTASection() {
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
    <section ref={sectionRef} className="section relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-purple-600/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      
      <div className="container relative">
        <div className={`mx-auto max-w-5xl transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-primary px-8 py-20 lg:px-16 shadow-2xl">
            {/* Background pattern */}
            <div className="absolute inset-0 bg-grid opacity-10" />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/30" />
            
            {/* Floating elements */}
            <div className="absolute top-8 left-8 w-16 h-16 bg-white/10 rounded-full blur-xl animate-float" />
            <div className="absolute bottom-8 right-8 w-20 h-20 bg-white/10 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }} />
            <div className="absolute top-1/2 left-16 w-12 h-12 bg-white/10 rounded-full blur-lg animate-float" style={{ animationDelay: '4s' }} />
            
            <div className="relative text-center text-white">
              <Badge variant="secondary" className="mb-6 bg-white/20 text-white border-white/30 backdrop-blur-sm">
                <Users className="mr-2 h-4 w-4" />
                Join 25,000+ developers worldwide
              </Badge>
              
              <h2 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl animate-glow">
                Ready to showcase
                <br />
                <span className="text-yellow-300">your amazing work?</span>
              </h2>
              
              <p className="mb-8 text-xl sm:text-2xl opacity-90 leading-relaxed max-w-3xl mx-auto">
                Create your professional developer portfolio in minutes, not days.
                <br className="hidden sm:block" />
                <span className="text-yellow-200 font-medium">No credit card required.</span> Start building today.
              </p>

              {/* Features highlight */}
              <div className="mb-8 flex flex-wrap items-center justify-center gap-4 text-sm">
                <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 backdrop-blur-sm">
                  <CheckCircle className="h-4 w-4 text-green-300" />
                  <span>5-minute setup</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 backdrop-blur-sm">
                  <CheckCircle className="h-4 w-4 text-green-300" />
                  <span>GitHub integration</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 backdrop-blur-sm">
                  <CheckCircle className="h-4 w-4 text-green-300" />
                  <span>Custom domains</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 backdrop-blur-sm">
                  <CheckCircle className="h-4 w-4 text-green-300" />
                  <span>SEO optimized</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <Button size="lg" variant="secondary" className="btn-glow h-14 px-8 text-lg font-medium shadow-xl hover:shadow-2xl" asChild>
                  <Link href={ROUTES.AUTH}>
                    <Zap className="mr-2 h-5 w-5" />
                    Start Building Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white/20 text-white hover:bg-white/10 h-14 px-8 text-lg backdrop-blur-sm glass" 
                  asChild
                >
                  <Link href={ROUTES.DISCOVER}>
                    <Star className="mr-2 h-5 w-5" />
                    View Examples
                  </Link>
                </Button>
              </div>

              {/* Trust indicators */}
              <div className="text-sm opacity-80">
                <p className="mb-2">Trusted by developers at</p>
                <div className="flex items-center justify-center gap-6">
                  {['Google', 'Microsoft', 'Meta', 'Netflix', 'Airbnb'].map((company) => (
                    <span key={company} className="font-medium">{company}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}