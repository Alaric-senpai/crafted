'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Check, 
  X, 
  Star, 
  Zap, 
  Crown, 
  Sparkles,
  Users,
  Heart,
  Shield,
  ArrowRight
} from 'lucide-react'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ROUTES } from '@/constants'

const plans = [
  {
    name: 'Free',
    price: 0,
    description: 'Perfect for getting started',
    icon: Heart,
    popular: false,
    features: [
      { name: '1 Portfolio', included: true },
      { name: 'Basic Templates', included: true },
      { name: 'Custom Domain', included: false },
      { name: 'Analytics', included: false },
      { name: 'Priority Support', included: false },
      { name: 'Advanced Themes', included: false },
      { name: 'Team Collaboration', included: false },
      { name: 'White Label', included: false }
    ],
    cta: 'Get Started Free',
    href: ROUTES.AUTH
  },
  {
    name: 'Pro',
    price: 9,
    description: 'For serious developers',
    icon: Zap,
    popular: true,
    features: [
      { name: 'Unlimited Portfolios', included: true },
      { name: 'Premium Templates', included: true },
      { name: 'Custom Domain', included: true },
      { name: 'Advanced Analytics', included: true },
      { name: 'Priority Support', included: true },
      { name: 'Advanced Themes', included: false },
      { name: 'Team Collaboration', included: false },
      { name: 'White Label', included: false }
    ],
    cta: 'Start Pro Trial',
    href: ROUTES.AUTH
  },
  {
    name: 'Team',
    price: 29,
    description: 'For teams and agencies',
    icon: Users,
    popular: false,
    features: [
      { name: 'Everything in Pro', included: true },
      { name: 'Team Workspaces', included: true },
      { name: 'Advanced Themes', included: true },
      { name: 'Team Collaboration', included: true },
      { name: 'Advanced Analytics', included: true },
      { name: 'Priority Support', included: true },
      { name: 'Custom Integrations', included: true },
      { name: 'White Label', included: false }
    ],
    cta: 'Start Team Trial',
    href: ROUTES.AUTH
  },
  {
    name: 'Enterprise',
    price: 99,
    description: 'For large organizations',
    icon: Crown,
    popular: false,
    features: [
      { name: 'Everything in Team', included: true },
      { name: 'White Label Solution', included: true },
      { name: 'SSO Integration', included: true },
      { name: 'Advanced Security', included: true },
      { name: 'Dedicated Support', included: true },
      { name: 'Custom Development', included: true },
      { name: 'SLA Guarantee', included: true },
      { name: 'On-premise Option', included: true }
    ],
    cta: 'Contact Sales',
    href: '/contact'
  }
]

const faqs = [
  {
    question: 'What happens when I upgrade or downgrade?',
    answer: 'Changes to your plan take effect immediately. When upgrading, you\'ll be charged a prorated amount. When downgrading, you\'ll receive a credit for the unused portion.'
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer: 'Yes, you can cancel your subscription at any time. Your plan will remain active until the end of your current billing period.'
  },
  {
    question: 'Do you offer refunds?',
    answer: 'We offer a 30-day money-back guarantee for all paid plans. If you\'re not satisfied, contact us for a full refund.'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, PayPal, and for Enterprise plans, we also support bank transfers and custom invoicing.'
  },
  {
    question: 'Can I change my plan later?',
    answer: 'Absolutely! You can upgrade or downgrade your plan at any time from your account settings. Changes take effect immediately.'
  },
  {
    question: 'Is there a limit to portfolio views?',
    answer: 'No, there are no limits on portfolio views or visitors. All plans include unlimited traffic and bandwidth.'
  }
]

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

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
                Simple, Transparent Pricing
              </Badge>
              
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl mb-6">
                Choose the
                <span className="text-gradient block mt-2"> perfect plan</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Start free and scale as you grow. No hidden fees, no surprise charges.
                <br className="hidden sm:block" />
                All plans include core features to build amazing portfolios.
              </p>

              {/* Billing Toggle */}
              <div className="flex items-center justify-center gap-4 mb-12">
                <span className={`text-sm ${billingCycle === 'monthly' ? 'text-foreground' : 'text-muted-foreground'}`}>
                  Monthly
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                  className="relative w-16 h-8 p-0"
                >
                  <div className={`absolute w-6 h-6 rounded-full bg-primary transition-transform ${
                    billingCycle === 'yearly' ? 'translate-x-4' : 'translate-x-0'
                  }`} />
                </Button>
                <div className="flex items-center gap-2">
                  <span className={`text-sm ${billingCycle === 'yearly' ? 'text-foreground' : 'text-muted-foreground'}`}>
                    Yearly
                  </span>
                  <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-green-500/20">
                    Save 20%
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="section">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {plans.map((plan, index) => {
                const Icon = plan.icon
                const price = billingCycle === 'yearly' ? Math.floor(plan.price * 0.8) : plan.price
                
                return (
                  <Card 
                    key={plan.name} 
                    className={`relative overflow-hidden transition-all duration-300 hover:-translate-y-2 ${
                      plan.popular 
                        ? 'ring-2 ring-primary shadow-xl shadow-primary/20 scale-105' 
                        : 'glass border-0 shadow-lg hover:shadow-xl'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-primary" />
                    )}
                    
                    <CardHeader className="text-center pb-4">
                      {plan.popular && (
                        <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 btn-glow">
                          <Star className="mr-1 h-3 w-3" />
                          Most Popular
                        </Badge>
                      )}
                      
                      <div className={`mx-auto w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                        plan.popular 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-primary/10 text-primary'
                      }`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      
                      <CardTitle className="text-xl font-bold">{plan.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{plan.description}</p>
                      
                      <div className="mt-4">
                        <div className="flex items-baseline justify-center gap-1">
                          <span className="text-4xl font-bold">${price}</span>
                          <span className="text-muted-foreground">/month</span>
                        </div>
                        {billingCycle === 'yearly' && plan.price > 0 && (
                          <p className="text-xs text-muted-foreground mt-1">
                            <span className="line-through">${plan.price}/month</span> billed annually
                          </p>
                        )}
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <Button 
                        className={`w-full ${plan.popular ? 'btn-glow' : ''}`}
                        variant={plan.popular ? 'default' : 'outline'}
                        asChild
                      >
                        <Link href={plan.href}>
                          {plan.cta}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                      
                      <ul className="space-y-3">
                        {plan.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center gap-3">
                            {feature.included ? (
                              <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                            ) : (
                              <X className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                            )}
                            <span className={`text-sm ${
                              feature.included ? 'text-foreground' : 'text-muted-foreground'
                            }`}>
                              {feature.name}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Features Comparison */}
        <section className="section bg-muted/30">
          <div className="container">
            <div className="mx-auto max-w-4xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Compare all features
              </h2>
              <p className="text-lg text-muted-foreground">
                See exactly what's included in each plan
              </p>
            </div>

            <div className="glass rounded-2xl p-8 overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="text-left py-4 pr-4">Features</th>
                    {plans.map((plan) => (
                      <th key={plan.name} className="text-center py-4 px-4 min-w-32">
                        <div className="flex flex-col items-center gap-2">
                          <span className="font-semibold">{plan.name}</span>
                          <span className="text-sm text-muted-foreground">
                            ${billingCycle === 'yearly' ? Math.floor(plan.price * 0.8) : plan.price}/mo
                          </span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {['Custom Domain', 'Analytics', 'Priority Support', 'Advanced Themes', 'Team Collaboration', 'White Label'].map((feature) => (
                    <tr key={feature} className="border-b border-border/25">
                      <td className="py-4 pr-4 font-medium">{feature}</td>
                      {plans.map((plan) => {
                        const hasFeature = plan.features.find(f => f.name.includes(feature.split(' ')[0]))?.included
                        return (
                          <td key={plan.name} className="text-center py-4 px-4">
                            {hasFeature ? (
                              <Check className="h-5 w-5 text-green-500 mx-auto" />
                            ) : (
                              <X className="h-5 w-5 text-muted-foreground mx-auto" />
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                  Frequently asked questions
                </h2>
                <p className="text-lg text-muted-foreground">
                  Can't find the answer you're looking for? Contact our support team.
                </p>
              </div>

              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <Card key={index} className="glass border-0">
                    <CardHeader 
                      className="cursor-pointer" 
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    >
                      <CardTitle className="text-lg flex items-center justify-between">
                        {faq.question}
                        <div className={`transition-transform ${openFaq === index ? 'rotate-45' : ''}`}>
                          +
                        </div>
                      </CardTitle>
                    </CardHeader>
                    {openFaq === index && (
                      <CardContent className="pt-0">
                        <p className="text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </p>
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <div className="glass rounded-3xl p-8 lg:p-16 text-center">
                <div className="mb-6 inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm text-primary">
                  <Shield className="mr-2 h-4 w-4" />
                  30-day money-back guarantee
                </div>
                
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                  Ready to get started?
                </h2>
                
                <p className="text-xl text-muted-foreground mb-8">
                  Join thousands of developers who have already built their dream portfolios.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button size="lg" className="btn-glow" asChild>
                    <Link href={ROUTES.AUTH}>
                      <Sparkles className="mr-2 h-5 w-5" />
                      Start Free Trial
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/contact">
                      Contact Sales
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
