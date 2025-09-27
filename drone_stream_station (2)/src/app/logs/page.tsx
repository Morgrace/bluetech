"use client"

import React from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Terminal } from 'lucide-react'

export default function LogsPage() {
  return (
    <MainLayout title="System Logs" subtitle="Monitor system activity and events">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Terminal className="text-green-500 h-5 w-5" />
              <span>System Logs</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-secondary/20 border-2 border-dashed border-border rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <Terminal className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">System logs viewer will be implemented here</p>
                <p className="text-sm text-muted-foreground mt-2">Real-time log monitoring coming soon</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}