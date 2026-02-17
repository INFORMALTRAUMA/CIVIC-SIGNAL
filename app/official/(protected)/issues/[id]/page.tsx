import Link from "next/link"
import { getIssueWithHistoryAdmin } from "@/lib/db/issues"
import StatusUpdateForm from "@/app/official/(protected)/issues/[id]/StatusUpdateForm"
import IssueRealtimePanels from "@/app/components/IssueRealtimePanels"
import { getWardName } from "@/lib/db/wards"
import { createSupabaseServerClient } from "@/lib/supabase/server"

export default async function OfficialIssuePage({ params }: { params: Promise<{ id: string }> }) {
  const supabase = await createSupabaseServerClient()
  const { data } = await supabase.auth.getUser()
  const officialId = data.user?.id ?? null
  const { id } = await params
  const { issue, history, media, resolution } = await getIssueWithHistoryAdmin(id)
  const wardName = issue.ward_id ? await getWardName(issue.ward_id) : null

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--sand)] text-[var(--ink)]">
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-70" />
      <div className="pointer-events-none absolute -top-24 right-[-12%] h-[240px] w-[240px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(228,95,90,0.35),transparent_70%)] blur-3xl" />

      <header className="relative page-shell flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-ink-soft">Official update</p>
          <h1 className="font-serif text-3xl md:text-4xl animate-fade-up">{issue.title}</h1>
        </div>
        <Link
          href="/official"
          className="rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em]"
        >
          Back to dashboard
        </Link>
      </header>

      <section className="relative page-shell grid gap-8 pb-20 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10 xl:gap-12">
        <div className="space-y-6">
          <div className="surface rounded-3xl p-6">
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-ink-soft">
              <span className="chip">{issue.status.replace("_", " ")}</span>
              <span className="chip">{issue.priority}</span>
              <span className="chip">Severity {issue.severity}</span>
              {wardName && <span className="chip">Ward {wardName}</span>}
            </div>
            <p className="mt-4 text-sm text-ink-soft">{issue.description}</p>
          </div>

          <IssueRealtimePanels
            issueId={issue.id}
            initialIssue={issue}
            initialHistory={history}
            initialMedia={media}
            showStats={false}
            showHistory={true}
            showMedia={true}
          />
        </div>

        <aside className="space-y-6">
          <div className="surface rounded-3xl p-6">
            <h3 className="text-base font-semibold">Update status</h3>
            <p className="mt-2 text-xs text-ink-soft">Add a note for the public dashboard.</p>
            <div className="mt-4">
              <StatusUpdateForm issueId={issue.id} currentStatus={issue.status} officialId={officialId} />
            </div>
          </div>

          <IssueRealtimePanels
            issueId={issue.id}
            initialIssue={issue}
            initialHistory={history}
            initialMedia={media}
            showStats={true}
            showHistory={false}
            showMedia={false}
          />

          <div className="surface-muted rounded-3xl p-6">
            <h3 className="text-base font-semibold">Citizen verifications</h3>
            <div className="mt-3 flex items-center justify-between text-sm text-ink-soft">
              <span>Confirmed resolutions</span>
              <span className="font-semibold">{resolution?.verification_count ?? 0}</span>
            </div>
            <p className="mt-2 text-xs text-ink-soft">Count updates in real time as citizens verify.</p>
          </div>
        </aside>
      </section>
    </main>
  )
}
