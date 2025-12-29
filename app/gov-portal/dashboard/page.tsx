"use client"

import { UserButton, useUser } from "@clerk/nextjs"
import { GovNavigation } from "@/components/gov-navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { AlertCircle } from "lucide-react"

export default function GovDashboard() {
  const { user } = useUser()
  
  return (
    <div className="min-h-screen flex flex-col">
      <GovNavigation />
      <main className="flex-1 container mx-auto p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Government Dashboard</h1>
          </div>
          <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
            <Button asChild variant="outline" className="gap-2">
              <Link href="/gov-portal/issues">
                <AlertCircle className="h-4 w-4" />
                View All Issues
              </Link>
            </Button>
            <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              {user?.primaryEmailAddress?.emailAddress}
            </span>
              <UserButton afterSignOutUrl="/government" />
            </div>
          </div>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Dashboard cards */}
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h3 className="font-semibold mb-2">Total Reports</h3>
            <p className="text-3xl font-bold">1,234</p>
            <p className="text-sm text-muted-foreground mt-1">+12% from last month</p>
          </div>
          
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h3 className="font-semibold mb-2">Resolved</h3>
            <p className="text-3xl font-bold">856</p>
            <p className="text-sm text-muted-foreground mt-1">+8% from last month</p>
          </div>
          
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h3 className="font-semibold mb-2">In Progress</h3>
            <p className="text-3xl font-bold">189</p>
            <p className="text-sm text-muted-foreground mt-1">+3 from yesterday</p>
          </div>
          
          {/* Recent Activity */}
          <div className="md:col-span-2 lg:col-span-3 rounded-lg border p-6">
            <h3 className="font-semibold mb-4">Recent Activity</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="h-2 w-2 mt-2 rounded-full bg-primary" />
                <div>
                  <p className="font-medium">New report submitted in Ward 5</p>
                  <p className="text-sm text-muted-foreground">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-2 w-2 mt-2 rounded-full bg-primary" />
                <div>
                  <p className="font-medium">Issue #1234 marked as resolved</p>
                  <p className="text-sm text-muted-foreground">5 hours ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-2 w-2 mt-2 rounded-full bg-primary" />
                <div>
                  <p className="font-medium">New staff member added</p>
                  <p className="text-sm text-muted-foreground">1 day ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
