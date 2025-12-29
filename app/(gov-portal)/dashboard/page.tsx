import { UserButton, useUser } from "@clerk/nextjs"
import { GovNavigation } from "../../../components/gov-navigation"

export default function GovDashboard() {
  const { user } = useUser()
  
  return (
    <div className="min-h-screen flex flex-col">
      <GovNavigation />
      <main className="flex-1 container mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Government Dashboard</h1>
          <div className="flex items-center gap-4">
            <UserButton afterSignOutUrl="/government" />
          </div>
        </div>
        
        <div className="grid gap-6">
          <div className="rounded-lg border p-6">
            <h2 className="text-xl font-semibold mb-4">Welcome, {user?.firstName || 'Government User'}</h2>
            <p className="text-muted-foreground">
              Access and manage civic issues from your dashboard.
            </p>
          </div>
          
          {/* Add more dashboard components here */}
        </div>
      </main>
    </div>
  )
}
