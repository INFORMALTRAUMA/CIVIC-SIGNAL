import { GovNavigation } from "../../../components/gov-navigation"

export default function ReportsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <GovNavigation />
      <main className="flex-1 container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-8">Reports</h1>
        
        <div className="grid gap-6">
          <div className="rounded-lg border p-6">
            <h2 className="text-xl font-semibold mb-4">All Reported Issues</h2>
            <p className="text-muted-foreground">
              List of all reported civic issues will be displayed here.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
