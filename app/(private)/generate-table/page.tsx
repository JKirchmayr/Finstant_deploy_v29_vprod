'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { MainLayout } from '@/components/layout/MainLayout'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useFeatureAccess } from '@/hooks/useFeatureAccess'

type TabType = 'Companies' | 'Investors'

export default function GenerateTablePage() {
  const [activeTab, setActiveTab] = useState<TabType>('Companies')
  const { canAccessGenerateTable, loading } = useFeatureAccess()
  const router = useRouter()

  const tabs: TabType[] = ['Companies', 'Investors']

  // Redirect if user doesn't have access
  useEffect(() => {
    if (!loading && !canAccessGenerateTable) {
      router.push('/copilot')
    }
  }, [canAccessGenerateTable, loading, router])

  // Show loading state while checking access
  if (loading) {
    return (
      <MainLayout>
        <div className="container mx-auto p-6 flex items-center justify-center min-h-[calc(100vh-120px)]">
          <div className="text-center">Loading...</div>
        </div>
      </MainLayout>
    )
  }

  // Don't render the page content if user doesn't have access
  if (!canAccessGenerateTable) {
    return null
  }

  return (
    <MainLayout>
      <div className="container mx-auto p-6 flex items-center justify-center min-h-[calc(100vh-120px)]">
        <div className="bg-white rounded-2xl shadow-lg border p-12 w-full max-w-5xl">
          <h1 className="text-4xl font-bold text-center mb-8">Generate Table</h1>
          
          {/* Tab Selection */}
          <div className="mb-8">
            <h2 className="text-xl font-medium mb-4">What are you looking for?</h2>
            <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-3 px-6 rounded-md text-base font-medium transition-colors ${
                    activeTab === tab
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Search Prompt */}
          <div className="mb-8">
            <h2 className="text-xl font-medium mb-4">Enter your search prompt</h2>
            <Textarea
              placeholder=""
              className="min-h-[200px] resize-none text-base border-2 rounded-lg"
            />
          </div>

          {/* Additional Filters */}
          <div>
            <h2 className="text-xl font-medium mb-4">Select additional filter</h2>
            <Button
              variant="secondary"
              className="bg-gray-300 hover:bg-gray-400 text-gray-700 font-medium px-6 py-2 rounded-md"
            >
              + Filter
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

