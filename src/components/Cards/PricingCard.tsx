
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
    Check,
    X,
    Star,
    ArrowRight,
    LucideProps,
    LucideIcon
} from 'lucide-react'
import Link from 'next/link'
import { ForwardRefExoticComponent, RefAttributes } from 'react'


type Props = {
    plan:any;
    icon: LucideIcon;
    price:any
    billingCycle?: 'monthly' | 'yearly';
}

const PricingCard = ({plan, icon, price, billingCycle}:Props) => {
    const Icon = plan.icon

  return (
        <Card 
        key={plan.name} 
        className={`relative oveflow-x-hidden transition-all duration-300 hover:-translate-y-2 ${
            plan.popular 
            ? 'ring-2 ring-primary shadow-xl shadow-primary/20 scale-105' 
            : 'glass border-0 shadow-lg hover:shadow-xl'
        }`}
        >
        {/* {plan.popular && (
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-primary" />
        )} */}
        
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
            {plan.features.map((feature:any, featureIndex:number) => (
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
}

export default PricingCard
