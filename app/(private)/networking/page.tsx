import React from 'react'
import { Metadata } from 'next'
import { MainLayout } from '@/components/layout/MainLayout'
import { UserGroupIcon } from '@heroicons/react/24/outline'

export const metadata: Metadata = {
  title: 'Networking',
  description: 'Manage your professional network and connections.',
}

export default function NetworkingPage() {
  return (
    <MainLayout>
      <div className="container mx-auto p-6">
        <div className="flex items-center gap-3 mb-6">
          <UserGroupIcon className="size-8 text-primary" />
          <h1 className="text-3xl font-bold">Networking</h1>
        </div>
        <div className="bg-card rounded-lg shadow-sm border p-8">
          <p className="text-muted-foreground text-center">
            Networking feature coming soon.
          </p>
        </div>
      </div>
    </MainLayout>
  )
}

