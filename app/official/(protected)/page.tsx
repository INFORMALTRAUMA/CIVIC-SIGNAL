import Link from "next/link"
import { listIssuesAdminSummary } from "@/lib/db/issues"
import OfficialDashboardClient from "@/app/official/(protected)/OfficialDashboardClient"

export const dynamic = "force-dynamic"
export const revalidate = 0

export default async function OfficialDashboard() {
  const issues = await listIssuesAdminSummary({ limit: 12 })

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--sand)] text-[var(--ink)]">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" />
      <div className="pointer-events-none absolute top-[-15%] right-[-10%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(228,95,90,0.35),transparent_70%)] blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-20%] left-[-8%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(30,122,117,0.35),transparent_70%)] blur-3xl" />

      <header className="relative page-shell-wide flex flex-col gap-4 py-8 lg:py-10">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-ink-soft">Official workspace</p>
          <h1 className="font-serif text-3xl md:text-4xl animate-fade-up">City Signal Command</h1>
          <p className="text-sm text-ink-soft">Operational queue and resolution tracking for your wards.</p>
        </div>
      </header>

      <OfficialDashboardClient initialIssues={issues} />
    </main>
  )
}
