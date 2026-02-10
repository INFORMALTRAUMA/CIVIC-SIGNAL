import Link from "next/link"
import { listIssues } from "@/lib/db/issues"
import OfficialAuthActions from "@/app/official/OfficialAuthActions"

export const dynamic = "force-dynamic"
export const revalidate = 0

export default async function OfficialDashboard() {
  const issues = await listIssues({ limit: 12 })

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--sand)] text-[var(--ink)]">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" />
      <div className="pointer-events-none absolute top-[-15%] right-[-10%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(228,95,90,0.35),transparent_70%)] blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-20%] left-[-8%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(30,122,117,0.35),transparent_70%)] blur-3xl" />

      <header className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-10">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-ink-soft">Official workspace</p>
          <h1 className="font-serif text-3xl md:text-4xl animate-fade-up">City Signal Command</h1>
          <p className="text-sm text-ink-soft">Operational queue and resolution tracking for your wards.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em]"
          >
            Back home
          </Link>
          <OfficialAuthActions />
        </div>
      </header>

      <section className="relative mx-auto grid max-w-6xl gap-8 px-6 pb-20 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <div className="surface rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Priority queue</h2>
              <button className="rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em]">
                Ward filters
              </button>
            </div>
            {issues.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-[var(--stone)] p-8 text-center">
                <p className="text-sm text-ink-soft">No signals submitted yet.</p>
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {issues.map((issue) => (
                  <div key={issue.id} className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] p-4">
                    <div className="flex items-center justify-between">
                      <Link
                        href={`/official/issues/${issue.id}`}
                        className="text-sm font-semibold hover:underline"
                      >
                        {issue.title}
                      </Link>
                      <span className="rounded-full bg-[var(--ink)] px-3 py-1 text-[0.65rem] uppercase tracking-[0.3em] text-[var(--paper)]">
                        {issue.priority_score.toFixed(1)}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-ink-soft line-clamp-2">{issue.description}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-ink-soft">
                      <span className="chip">{issue.status.replace("_", " ")}</span>
                      <span>{issue.upvote_count} upvotes</span>
                      <span>{issue.report_count} reports</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="surface-muted rounded-3xl p-6">
            <h2 className="text-lg font-semibold">Ward analytics snapshot</h2>
            <div className="mt-4 grid gap-3 text-sm text-ink-soft">
              <div className="flex items-center justify-between">
                <span>Total open signals</span>
                <span className="font-semibold text-[var(--ink)]">
                  {issues.filter((issue) => issue.status === "open").length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>In progress</span>
                <span className="font-semibold text-[var(--ink)]">
                  {issues.filter((issue) => issue.status === "in_progress").length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Resolved</span>
                <span className="font-semibold text-[var(--ink)]">
                  {issues.filter((issue) => issue.status === "resolved").length}
                </span>
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="surface rounded-3xl p-6">
            <h3 className="text-base font-semibold">Response highlights</h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-soft">
              <li>Assign top signals to teams with clear owners.</li>
              <li>Keep status updates visible to residents.</li>
              <li>Verify resolutions with citizen confirmation.</li>
            </ul>
          </div>

          <div className="surface rounded-3xl p-6">
            <h3 className="text-base font-semibold">Next action</h3>
            <p className="mt-3 text-sm text-ink-soft">
              Select a signal to update status, add notes, and coordinate field work.
            </p>
            <div className="mt-4">
              <button className="rounded-full bg-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[var(--paper)]">
                Review top signal
              </button>
            </div>
          </div>
        </aside>
      </section>
    </main>
  )
}
