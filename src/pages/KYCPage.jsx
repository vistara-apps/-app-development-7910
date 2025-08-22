import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Progress } from '../components/Progress'
import { Shield, User, FileText, Camera, CheckCircle } from 'lucide-react'

export function KYCPage() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    { title: 'Personal Information', icon: User },
    { title: 'Document Upload', icon: FileText },
    { title: 'Identity Verification', icon: Camera },
    { title: 'Review & Submit', icon: CheckCircle }
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleSubmit = () => {
    alert('KYC application submitted successfully!')
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <Shield className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">KYC Verification</h1>
          <p className="text-lg text-muted">Complete your identity verification to participate in token sales</p>
        </div>

        <Card className="mb-8">
          <Progress value={currentStep + 1} max={steps.length} showLabel className="mb-4" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {steps.map((step, index) => (
              <div 
                key={index}
                className={`flex flex-col items-center text-center p-4 rounded-lg ${
                  index === currentStep ? 'bg-primary/10' : 
                  index < currentStep ? 'bg-green-50' : 'bg-gray-50'
                }`}
              >
                <step.icon className={`h-8 w-8 mb-3 ${
                  index < currentStep ? 'text-green-500' :
                  index === currentStep ? 'text-primary' : 'text-gray-400'
                }`} />
                <h3 className="text-sm font-medium text-gray-900">{step.title}</h3>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Step {currentStep + 1}: {steps[currentStep].title}
          </h2>
          
          {currentStep === 0 && <PersonalInfoStep />}
          {currentStep === 1 && <DocumentStep />}
          {currentStep === 2 && <VerificationStep />}
          {currentStep === 3 && <ReviewStep />}

          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
            >
              Previous
            </Button>
            
            {currentStep === steps.length - 1 ? (
              <Button variant="primary" onClick={handleSubmit}>
                <Shield className="mr-2 h-4 w-4" />
                Submit for Review
              </Button>
            ) : (
              <Button variant="primary" onClick={handleNext}>
                Next
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}

function PersonalInfoStep() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
          <input type="text" className="input" placeholder="Enter your first name" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
          <input type="text" className="input" placeholder="Enter your last name" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
        <input type="email" className="input" placeholder="your@email.com" />
      </div>
    </div>
  )
}

function DocumentStep() {
  return (
    <div className="space-y-6">
      <p className="text-muted">Please upload clear images of your identification documents.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <FileText className="h-8 w-8 mx-auto mb-2 text-gray-400" />
          <p className="text-sm font-medium">Upload ID Front</p>
        </div>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <FileText className="h-8 w-8 mx-auto mb-2 text-gray-400" />
          <p className="text-sm font-medium">Upload ID Back</p>
        </div>
      </div>
    </div>
  )
}

function VerificationStep() {
  return (
    <div className="space-y-6 text-center">
      <Camera className="h-16 w-16 text-primary mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-gray-900">Take a Selfie</h3>
      <p className="text-muted">Take a clear selfie holding your ID document for verification.</p>
      <Button variant="primary">Start Camera</Button>
    </div>
  )
}

function ReviewStep() {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Review Your Information</h3>
      <div className="space-y-4">
        <div className="flex justify-between py-3 border-b">
          <span className="text-muted">Name:</span>
          <span className="font-medium">John Doe</span>
        </div>
        <div className="flex justify-between py-3 border-b">
          <span className="text-muted">Email:</span>
          <span className="font-medium">john@example.com</span>
        </div>
        <div className="flex justify-between py-3 border-b">
          <span className="text-muted">Documents:</span>
          <span className="text-green-600 flex items-center">
            <CheckCircle className="h-4 w-4 mr-1" />
            Uploaded
          </span>
        </div>
      </div>
    </div>
  )
}