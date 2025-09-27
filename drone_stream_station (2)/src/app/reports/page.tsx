"use client"

import React from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText } from 'lucide-react'

export default function ReportsPage() {
  return (
    <MainLayout title="Reports" subtitle="Generate and manage operational reports">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="text-blue-500 h-5 w-5" />
              <span>Report Management</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-secondary/20 border-2 border-dashed border-border rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Report generation and management interface will be implemented here</p>
                <p className="text-sm text-muted-foreground mt-2">Automated reporting features coming soon</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}