import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Progress } from '../components/Progress'
import { DollarSign, Users, TrendingUp, Clock } from 'lucide-react'

export function ProjectDetailPage() {
  const { id } = useParams()
  
  const project = {
    id: id,
    name: 'DeFi Protocol Token',
    symbol: 'DPT',
    description: 'A revolutionary DeFi protocol for cross-chain liquidity provision.',
    raised: 150000,
    target: 200000,
    investors: 45,
    tokenPrice: 0.10,
    daysLeft: 12
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <span className="text-primary font-bold text-xl">{project.symbol}</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{project.name}</h1>
                <p className="text-muted">{project.symbol}</p>
              </div>
            </div>
            <Link to={`/invest/${project.id}`}>
              <Button variant="primary">Invest Now</Button>
            </Link>
          </div>
          <p className="text-lg text-gray-700">{project.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="text-center">
            <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">${project.raised.toLocaleString()}</p>
            <p className="text-sm text-muted">Raised</p>
          </Card>
          <Card className="text-center">
            <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{project.investors}</p>
            <p className="text-sm text-muted">Investors</p>
          </Card>
          <Card className="text-center">
            <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">${project.tokenPrice}</p>
            <p className="text-sm text-muted">Token Price</p>
          </Card>
          <Card className="text-center">
            <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{project.daysLeft}</p>
            <p className="text-sm text-muted">Days Left</p>
          </Card>
        </div>

        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Funding Progress</h2>
          <Progress value={project.raised} max={project.target} showLabel />
        </Card>
      </div>
    </div>
  )
}