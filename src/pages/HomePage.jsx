import React from 'react'
import { Link } from 'react-router-dom'
import { Shield, TrendingUp, Users, Zap, CheckCircle, ArrowRight } from 'lucide-react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'

export function HomePage() {
  const features = [
    {
      icon: Shield,
      title: 'Automated KYC/AML Integration',
      description: 'Ensure regulatory compliance with integrated verification processes for all investors.'
    },
    {
      icon: TrendingUp,
      title: 'Secure Smart Contract Deployment',
      description: 'Deploy pre-audited, battle-tested smart contracts with customizable parameters.'
    },
    {
      icon: Users,
      title: 'Tiered Staking for Early Access',
      description: 'Reward early supporters with preferential access through staking mechanisms.'
    },
    {
      icon: Zap,
      title: 'Automated Liquidity Provision',
      description: 'Seamlessly set up initial liquidity pools on DEXs for immediate trading.'
    }
  ]

  const pricingPlans = [
    {
      name: 'Starter',
      price: '$99',
      period: '/month',
      description: 'Perfect for small token launches',
      features: [
        'Basic KYC integration',
        'Standard smart contracts',
        'Up to 1,000 investors',
        'Email support'
      ]
    },
    {
      name: 'Pro',
      price: '$299',
      period: '/month',
      description: 'Advanced features for growing projects',
      features: [
        'Advanced KYC/AML suite',
        'Custom smart contracts',
        'Up to 10,000 investors',
        'Tiered staking pools',
        'Priority support'
      ],
      featured: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'Full-service solution for large launches',
      features: [
        'White-label solution',
        'Unlimited investors',
        'Custom integrations',
        'Dedicated support',
        'Legal consultation'
      ]
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6 animate-fade-in">
            Launch Compliant and Secure Solana Tokens
          </h1>
          <p className="text-xl text-muted mb-8 max-w-2xl mx-auto animate-slide-up">
            Streamlined investor verification and automated liquidity for professional token launches on Solana
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Link to="/launch">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Launch Your Token
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Everything You Need for a Successful Launch
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Our comprehensive platform handles compliance, security, and liquidity so you can focus on building your project
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted text-sm">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Choose Your Launch Plan
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Flexible pricing to match your project's needs and scale
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card 
                key={index} 
                className={`relative text-center ${plan.featured ? 'ring-2 ring-primary' : ''}`}
              >
                {plan.featured && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-muted text-sm mb-4">
                  {plan.description}
                </p>
                <div className="mb-6">
                  <span className="text-3xl font-bold text-gray-900">
                    {plan.price}
                  </span>
                  <span className="text-muted">
                    {plan.period}
                  </span>
                </div>
                
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button 
                  variant={plan.featured ? 'primary' : 'outline'} 
                  className="w-full"
                >
                  Get Started
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Launch Your Token?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join hundreds of successful projects that have launched securely on Solana
          </p>
          <Link to="/launch">
            <Button variant="secondary" size="lg">
              Start Your Launch Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}