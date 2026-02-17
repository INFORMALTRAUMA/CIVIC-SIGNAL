"use client"

import Link from "next/link"
import type { IssueRecord } from "@/lib/db/issues"

export default function ResolvedSidebar({ issues }: { issues: IssueRecord[] }) {
  const resolved = issues.filter((issue) => issue.status === "resolved").slice(0, 5)

  return (
    <div className="surface-muted rounded-3xl p-6">
      <h3 className="text-base font-semibold">Recently resolved</h3>
      {resolved.length === 0 ? (
        <p className="mt-3 text-sm text-ink-soft">No resolved signals yet.</p>
      ) : (
        <div className="mt-4 space-y-3">
          {resolved.map((issue) => (
            <Link
              key={issue.id}
              href={`/citizen/issues/${issue.id}`}
              className="block rounded-2xl border border-[var(--stone)] bg-[var(--paper)] p-3 text-sm transition hover:-translate-y-0.5 hover:shadow"
            >
              <p className="font-semibold">{issue.title}</p>
              <p className="mt-1 text-xs text-ink-soft">{issue.upvote_count} upvotes</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
