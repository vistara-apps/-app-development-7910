import React, { useState } from 'react'
import clsx from 'clsx'

export function Tabs({ tabs, defaultTab = 0, onChange }) {
  const [activeTab, setActiveTab] = useState(defaultTab)
  
  const handleTabChange = (index) => {
    setActiveTab(index)
    onChange?.(index)
  }
  
  return (
    <div className="w-full">
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => handleTabChange(index)}
              className={clsx(
                'py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200',
                activeTab === index
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              )}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
      
      <div className="mt-6">
        {tabs[activeTab]?.content}
      </div>
    </div>
  )
}