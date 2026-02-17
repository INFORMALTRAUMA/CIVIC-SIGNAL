"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useAuth } from "@clerk/nextjs"
import IssueFeed from "@/app/citizen/IssueFeed"
import IssuesMap from "@/app/citizen/IssuesMap"
import ResolvedSidebar from "@/app/citizen/ResolvedSidebar"
import SignalGridMap from "@/app/components/SignalGridMap"
import type { IssueRecord } from "@/lib/db/issues"

export default function DashboardClient({ initialIssues }: { initialIssues: IssueRecord[] }) {
  const [issues, setIssues] = useState<IssueRecord[]>(initialIssues)
  const { userId } = useAuth()

  const stats = useMemo(() => {
    return {
      open: issues.filter((issue) => issue.status === "open").length,
      inProgress: issues.filter((issue) => issue.status === "in_progress").length,
      resolved: issues.filter((issue) => issue.status === "resolved").length
    }
  }, [issues])

  return (
    <section className="relative page-shell-wide grid gap-8 pb-20 lg:grid-cols-[1.4fr_0.6fr] lg:gap-10 xl:grid-cols-[1.6fr_0.55fr] xl:gap-14">
      <div className="space-y-6">
        <div className="surface rounded-3xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Report a civic issue</h2>
              <p className="mt-2 text-sm text-ink-soft">
                Start with a location and brief description. We will help you check if it already exists.
              </p>
            </div>
            <div className="rounded-full bg-[var(--ink)]/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-ink-soft">
              Signal intake
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Link
              href="/citizen/report"
              className="rounded-2xl border border-[var(--ink)] px-4 py-3 text-center text-xs uppercase tracking-[0.2em]"
            >
              Add new report
            </Link>
            <Link
              href="/citizen"
              className="rounded-2xl bg-[var(--ink)] px-4 py-3 text-center text-xs uppercase tracking-[0.2em] text-[var(--paper)]"
            >
              View nearby signals
            </Link>
          </div>
        </div>

        <div className="surface rounded-3xl p-6">
          <h3 className="text-base font-semibold">Ward pulse</h3>
          <div className="mt-4 grid gap-3 text-sm text-ink-soft sm:grid-cols-3">
            <div className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">Open</p>
              <p className="mt-2 text-xl font-semibold text-[var(--ink)]">{stats.open}</p>
            </div>
            <div className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">In progress</p>
              <p className="mt-2 text-xl font-semibold text-[var(--ink)]">{stats.inProgress}</p>
            </div>
            <div className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">Resolved</p>
              <p className="mt-2 text-xl font-semibold text-[var(--ink)]">{stats.resolved}</p>
            </div>
          </div>
        </div>

        <IssueFeed initialIssues={initialIssues} onIssuesChange={setIssues} userId={userId} />
      </div>

      <aside className="space-y-6">
        <SignalGridMap
          wardCounts={issues.reduce<Record<string, number>>((acc, issue) => {
            if (issue.ward_id) {
              acc[issue.ward_id] = (acc[issue.ward_id] ?? 0) + 1
            }
            return acc
          }, {})}
        />
        <IssuesMap issues={issues} />

        <ResolvedSidebar issues={issues} />

        <div className="surface-muted rounded-3xl p-6">
          <h3 className="text-base font-semibold">Verification checklist</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-soft">
            <li>Confirm the location on the map.</li>
            <li>Attach a photo or short video.</li>
            <li>Upvote existing issues instead of duplicating.</li>
          </ul>
        </div>
      </aside>
    </section>
  )
}
