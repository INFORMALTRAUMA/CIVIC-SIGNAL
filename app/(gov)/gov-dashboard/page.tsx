import { UserButton, useUser } from "@clerk/nextjs"

export default function GovDashboard() {
  const { user } = useUser()
  
  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Government Dashboard</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            {user?.primaryEmailAddress?.emailAddress}
          </span>
          <UserButton afterSignOutUrl="/gov-auth/login" />
        </div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Dashboard cards */}
        <div className="rounded-lg border bg-card p-6 shadow-sm">
          <h3 className="text-lg font-medium">Total Reports</h3>
          <p className="mt-2 text-3xl font-bold">1,234</p>
          <p className="text-sm text-muted-foreground">+12% from last month</p>
        </div>
        
        <div className="rounded-lg border bg-card p-6 shadow-sm">
          <h3 className="text-lg font-medium">Pending Actions</h3>
          <p className="mt-2 text-3xl font-bold">42</p>
          <p className="text-sm text-muted-foreground">Requires attention</p>
        </div>
        
        <div className="rounded-lg border bg-card p-6 shadow-sm">
          <h3 className="text-lg font-medium">Resolved Issues</h3>
          <p className="mt-2 text-3xl font-bold">856</p>
          <p className="text-sm text-muted-foreground">+8% from last month</p>
        </div>
      </div>
      
      <div className="mt-8 rounded-lg border bg-card p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
              <div>
                <p className="font-medium">New report submitted</p>
                <p className="text-sm text-muted-foreground">Pothole on Main St</p>
              </div>
              <span className="text-sm text-muted-foreground">2h ago</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
