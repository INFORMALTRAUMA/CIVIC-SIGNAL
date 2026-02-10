"use client"

import { useState } from "react"
import { useAuth } from "@clerk/nextjs"

type IssueActionsProps = {
  issueId: string
  userId?: string | null
  initialUpvotes: number
  initialReports: number
}

export default function IssueActions({ issueId, userId: userIdProp, initialUpvotes, initialReports }: IssueActionsProps) {
  const { userId, isLoaded, isSignedIn } = useAuth()
  const effectiveUserId = userIdProp ?? userId
  const isAuthenticated = Boolean(effectiveUserId) || (isLoaded && isSignedIn)
  const [upvotes, setUpvotes] = useState(initialUpvotes)
  const [reports, setReports] = useState(initialReports)
  const [busy, setBusy] = useState<"upvote" | "report" | null>(null)
  const [error, setError] = useState<string | null>(null)

  const send = async (action: "upvote" | "report") => {
    if (!isLoaded) {
      setError("Loading session. Try again.")
      return
    }
    if (!isAuthenticated || !effectiveUserId) {
      setError("Sign in to continue.")
      return
    }
    setError(null)
    setBusy(action)
    try {
      const response = await fetch(`/api/issues/${issueId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, userId: effectiveUserId })
      })
      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error ?? "Request failed")
      }
      if (action === "upvote") setUpvotes((value) => value + 1)
      if (action === "report") setReports((value) => value + 1)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed")
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => send("upvote")}
          disabled={busy === "upvote"}
          className="rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em]"
        >
          {busy === "upvote" ? "Upvoting..." : `Upvote (${upvotes})`}
        </button>
        <button
          type="button"
          onClick={() => send("report")}
          disabled={busy === "report"}
          className="rounded-full bg-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[var(--paper)]"
        >
          {busy === "report" ? "Reporting..." : `Report (${reports})`}
        </button>
      </div>
      {error && <p className="text-xs uppercase tracking-[0.2em] text-red-700">{error}</p>}
    </div>
  )
}
