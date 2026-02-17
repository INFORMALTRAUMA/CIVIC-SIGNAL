import Link from "next/link"
import { auth } from "@clerk/nextjs/server"
import { getIssueWithHistory } from "@/lib/db/issues"
import IssueActions from "@/app/citizen/issues/[id]/IssueActions"
import IssueRealtimePanels from "@/app/components/IssueRealtimePanels"
import VerifyResolution from "@/app/citizen/issues/[id]/VerifyResolution"
import { getWardName } from "@/lib/db/wards"

export default async function IssueDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { userId } = auth()
  const { id } = await params
  const { issue, history, media, resolution } = await getIssueWithHistory(id)
  const wardName = issue.ward_id ? await getWardName(issue.ward_id) : null

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--sand)] text-[var(--ink)]">
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-60" />
      <div className="pointer-events-none absolute -top-28 right-[-10%] h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(30,122,117,0.35),transparent_70%)] blur-3xl" />

      <header className="relative page-shell flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-ink-soft">Signal detail</p>
          <h1 className="font-serif text-3xl md:text-4xl animate-fade-up">{issue.title}</h1>
        </div>
        <Link
          href="/citizen"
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
            <div className="mt-5 text-xs uppercase tracking-[0.2em] text-ink-soft">
              Priority score: {issue.priority_score.toFixed(1)}
            </div>
          </div>

          <div className="surface-muted rounded-3xl p-6">
            <h2 className="text-base font-semibold">Community actions</h2>
            <p className="mt-2 text-xs text-ink-soft">
              Upvote to raise urgency or add your report to this signal.
            </p>
            <div className="mt-4">
              <IssueActions
                issueId={issue.id}
                userId={userId}
                initialUpvotes={issue.upvote_count}
                initialReports={issue.report_count}
              />
            </div>
          </div>

          <IssueRealtimePanels
            issueId={issue.id}
            initialIssue={issue}
            initialHistory={history}
            initialMedia={media}
            showStats={true}
            showHistory={true}
            showMedia={true}
          />

          {issue.status === "resolved" && (
            <VerifyResolution issueId={issue.id} userId={userId} initialCount={resolution?.verification_count ?? 0} />
          )}
        </div>

        <aside className="space-y-6">
          <div className="surface rounded-3xl p-6">
            <h3 className="text-base font-semibold">Location</h3>
            <p className="mt-3 text-sm text-ink-soft">{issue.address ?? "No address provided"}</p>
            <div className="mt-4 text-xs text-ink-soft">
              {(() => {
                const loc = issue.location as unknown
                if (!loc) return "Coordinates unavailable"
                if (typeof loc === "string") {
                  const match = loc.match(/POINT\\(([-\\d.]+)\\s+([-\\d.]+)\\)/i)
                  if (match) {
                    return `Lat ${Number(match[2])}, Lng ${Number(match[1])}`
                  }
                  return "Coordinates unavailable"
                }
                if (typeof loc === "object" && loc !== null) {
                  const coords = (loc as { coordinates?: number[] }).coordinates
                  if (Array.isArray(coords) && coords.length >= 2) {
                    return `Lat ${coords[1]}, Lng ${coords[0]}`
                  }
                }
                return "Coordinates unavailable"
              })()}
            </div>
          </div>
          <div className="surface-muted rounded-3xl p-6">
            <h3 className="text-base font-semibold">Created</h3>
            <p className="mt-3 text-sm text-ink-soft">
              {new Date(issue.created_at).toISOString().slice(0, 10)}
            </p>
          </div>
        </aside>
      </section>
    </main>
  )
}
