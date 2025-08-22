import React from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Tabs } from '../components/Tabs'
import { TrendingUp, Users, DollarSign, Rocket } from 'lucide-react'

export function DashboardPage() {
  const stats = [
    { title: 'Total Raised', value: '$450,000', icon: DollarSign },
    { title: 'Active Projects', value: '2', icon: Rocket },
    { title: 'Total Investors', value: '165', icon: Users },
    { title: 'Success Rate', value: '85%', icon: TrendingUp }
  ]

  const tabsData = [
    { label: 'Overview', content: <OverviewContent stats={stats} /> },
    { label: 'Projects', content: <ProjectsContent /> },
    { label: 'Analytics', content: <AnalyticsContent /> },
    { label: 'Settings', content: <SettingsContent /> }
  ]

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
            <p className="text-muted">Manage your token launches and track performance</p>
          </div>
          <Link to="/launch">
            <Button variant="primary">
              <Rocket className="mr-2 h-4 w-4" />
              New Launch
            </Button>
          </Link>
        </div>
        <Tabs tabs={tabsData} />
      </div>
    </div>
  )
}

function OverviewContent({ stats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
            </div>
            <stat.icon className="h-8 w-8 text-primary" />
          </div>
        </Card>
      ))}
    </div>
  )
}

function ProjectsContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">All Projects</h2>
        <Link to="/launch">
          <Button variant="primary">Create New Project</Button>
        </Link>
      </div>
      <Card>
        <p className="text-center text-muted py-8">No projects yet. Create your first token launch!</p>
      </Card>
    </div>
  )
}

function AnalyticsContent() {
  return (
    <Card>
      <h3 className="font-medium text-gray-900 mb-4">Analytics Coming Soon</h3>
      <p className="text-muted">Detailed analytics and insights will be available here.</p>
    </Card>
  )
}

function SettingsContent() {
  return (
    <Card>
      <h3 className="font-medium text-gray-900 mb-4">Account Settings</h3>
      <p className="text-muted">Manage your account preferences and subscription.</p>
    </Card>
  )
}