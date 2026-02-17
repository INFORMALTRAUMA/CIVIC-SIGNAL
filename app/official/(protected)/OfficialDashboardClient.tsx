"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import WardSelect from "@/app/citizen/WardSelect"
import SignalCard from "@/app/components/SignalCard"
import SignalGridMap from "@/app/components/SignalGridMap"
import type { IssueSummary } from "@/lib/db/issues"

const statusOptions = [
  { value: "", label: "All" },
  { value: "open", label: "Open" },
  { value: "in_progress", label: "In progress" },
  { value: "resolved", label: "Resolved" },
  { value: "closed", label: "Closed" }
]

export default function OfficialDashboardClient({ initialIssues }: { initialIssues: IssueSummary[] }) {
  const [showFilters, setShowFilters] = useState(false)
  const [status, setStatus] = useState("")
  const [wardId, setWardId] = useState("")

  const filteredIssues = useMemo(() => {
    return initialIssues.filter((issue) => {
      if (status && issue.status !== status) return false
      if (wardId && issue.ward_id !== wardId) return false
      return true
    })
  }, [initialIssues, status, wardId])

  const maxScore = useMemo(() => {
    const values = filteredIssues.map((issue) => issue.priority_score)
    return values.length ? Math.max(...values) : 1
  }, [filteredIssues])

  const topIssue = filteredIssues[0]
  const unopenedCount = filteredIssues.filter((issue) => issue.status === "open").length

  return (
    <section className="relative page-shell-wide grid gap-8 pb-20 lg:grid-cols-[1.4fr_0.6fr] lg:gap-10 xl:grid-cols-[1.6fr_0.55fr] xl:gap-12">
      <div className="space-y-6">
        <div className="surface rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold">Priority queue</h2>
              <span className="rounded-full border border-[var(--stone)] bg-[color-mix(in_oklch,var(--sun)_20%,var(--paper)_80%)] px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-[var(--ink)]">
                {unopenedCount} not opened
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowFilters((value) => !value)}
              className="rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em]"
            >
              {showFilters ? "Hide filters" : "Ward filters"}
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 grid gap-3 md:grid-cols-[1fr_1fr]">
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="w-full rounded-full border border-[var(--ink)] bg-[var(--paper)] px-4 py-2 text-xs uppercase tracking-[0.2em]"
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <WardSelect value={wardId} onChange={setWardId} />
            </div>
          )}

          {filteredIssues.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-[var(--stone)] p-8 text-center">
              <p className="text-sm text-ink-soft">No signals submitted yet.</p>
            </div>
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {filteredIssues.map((issue) => (
                <SignalCard
                  key={issue.id}
                  issue={issue}
                  href={`/official/issues/${issue.id}`}
                  maxScore={maxScore}
                  statusHint={issue.status === "open" ? "Not opened yet" : undefined}
                />
              ))}
            </div>
          )}
        </div>

        <div className="surface-muted rounded-3xl p-6">
          <h2 className="text-lg font-semibold">Ward analytics snapshot</h2>
          <div className="mt-4 grid gap-3 text-sm text-ink-soft sm:grid-cols-3">
            <div className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">Open</p>
              <p className="mt-2 text-xl font-semibold text-[var(--ink)]">
                {filteredIssues.filter((issue) => issue.status === "open").length}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">In progress</p>
              <p className="mt-2 text-xl font-semibold text-[var(--ink)]">
                {filteredIssues.filter((issue) => issue.status === "in_progress").length}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">Resolved</p>
              <p className="mt-2 text-xl font-semibold text-[var(--ink)]">
                {filteredIssues.filter((issue) => issue.status === "resolved").length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <aside className="space-y-6">
        <SignalGridMap
          wardCounts={filteredIssues.reduce<Record<string, number>>((acc, issue) => {
            if (issue.ward_id) {
              acc[issue.ward_id] = (acc[issue.ward_id] ?? 0) + 1
            }
            return acc
          }, {})}
        />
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
            {topIssue ? (
              <Link
                href={`/official/issues/${topIssue.id}`}
                className="inline-flex rounded-full bg-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[var(--paper)]"
              >
                Review top signal
              </Link>
            ) : (
              <button
                type="button"
                disabled
                className="rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em] text-ink-soft opacity-60"
              >
                Review top signal
              </button>
            )}
          </div>
        </div>
      </aside>
    </section>
  )
}
