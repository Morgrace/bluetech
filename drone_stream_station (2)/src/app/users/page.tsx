"use client"

import React from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users } from 'lucide-react'

export default function UsersPage() {
  return (
    <MainLayout title="User Management" subtitle="Manage system users and permissions">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="text-indigo-500 h-5 w-5" />
              <span>User Administration</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-secondary/20 border-2 border-dashed border-border rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">User management interface will be implemented here</p>
                <p className="text-sm text-muted-foreground mt-2">Role-based access control coming soon</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}