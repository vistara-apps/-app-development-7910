import React, { useState } from 'react'
import { Input } from './Input'
import { Card } from './Card'
import { DollarSign, TrendingUp } from 'lucide-react'

export function TokenConfigForm() {
  const [formData, setFormData] = useState({
    tokenPrice: '',
    totalTokens: '',
    hardCap: '',
    softCap: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Token Sale Configuration</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Token Price"
          name="tokenPrice"
          type="number"
          step="0.001"
          placeholder="0.10"
          value={formData.tokenPrice}
          onChange={handleChange}
          icon={DollarSign}
        />
        
        <Input
          label="Total Tokens for Sale"
          name="totalTokens"
          type="number"
          placeholder="100000"
          value={formData.totalTokens}
          onChange={handleChange}
          icon={TrendingUp}
        />
        
        <Input
          label="Hard Cap"
          name="hardCap"
          type="number"
          placeholder="10000"
          value={formData.hardCap}
          onChange={handleChange}
          icon={DollarSign}
        />
        
        <Input
          label="Soft Cap"
          name="softCap"
          type="number"
          placeholder="5000"
          value={formData.softCap}
          onChange={handleChange}
          icon={DollarSign}
        />
      </div>
      
      <Card className="bg-blue-50 border-blue-200">
        <h4 className="text-sm font-medium text-blue-900">Token Sale Summary</h4>
        <div className="mt-2 text-sm text-blue-700 space-y-1">
          <p>• Total raise target: {formData.hardCap || '0'} USDC</p>
          <p>• Token allocation: {formData.totalTokens || '0'} tokens</p>
          <p>• Price per token: {formData.tokenPrice || '0'} USDC</p>
        </div>
      </Card>
    </div>
  )
}