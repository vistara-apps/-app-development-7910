import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { Progress } from '../components/Progress'
import { DollarSign, Shield, CheckCircle } from 'lucide-react'

export function InvestorPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [investmentAmount, setInvestmentAmount] = useState('')
  
  const project = {
    id: id,
    name: 'DeFi Protocol Token',
    symbol: 'DPT',
    tokenPrice: 0.10,
    raised: 150000,
    target: 200000,
    minInvestment: 100,
    maxInvestment: 10000
  }
  
  const tokensToReceive = investmentAmount ? 
    (parseFloat(investmentAmount) / project.tokenPrice) : 0

  const handleInvest = () => {
    alert('Investment successful!')
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Card className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <span className="text-primary font-bold text-xl">{project.symbol}</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
                <p className="text-muted">Token Price: ${project.tokenPrice} USDC</p>
              </div>
            </div>
          </div>
          <Progress value={project.raised} max={project.target} showLabel />
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Make Investment</h2>
            
            <div className="space-y-4">
              <Input
                label="Investment Amount (USDC)"
                type="number"
                min={project.minInvestment}
                max={project.maxInvestment}
                placeholder={`Min: $${project.minInvestment}, Max: $${project.maxInvestment}`}
                value={investmentAmount}
                onChange={(e) => setInvestmentAmount(e.target.value)}
                icon={DollarSign}
              />
              
              {investmentAmount && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between">
                    <span>Total tokens:</span>
                    <span className="font-semibold">{tokensToReceive.toFixed(2)} {project.symbol}</span>
                  </div>
                </div>
              )}
              
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={handleInvest}
                disabled={!investmentAmount}
              >
                Invest ${investmentAmount || '0'}
              </Button>
            </div>
          </Card>
          
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Investment Limits</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted">Minimum Investment:</span>
                <span className="font-medium">${project.minInvestment}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Maximum Investment:</span>
                <span className="font-medium">${project.maxInvestment}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Token Price:</span>
                <span className="font-medium">${project.tokenPrice} USDC</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">KYC Required:</span>
                <span className="flex items-center">
                  <Shield className="h-4 w-4 text-green-600 mr-1" />
                  <span className="text-green-600">Yes</span>
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}