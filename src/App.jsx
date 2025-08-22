import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { HomePage } from './pages/HomePage'
import { LaunchPage } from './pages/LaunchPage'
import { DashboardPage } from './pages/DashboardPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { InvestorPage } from './pages/InvestorPage'
import { KYCPage } from './pages/KYCPage'

function App() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/launch" element={<LaunchPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/project/:id" element={<ProjectDetailPage />} />
          <Route path="/invest/:id" element={<InvestorPage />} />
          <Route path="/kyc" element={<KYCPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App