"use client"

import { useEffect, useState } from "react"
import { createSupabaseBrowserClient } from "@/lib/supabase/client"
import MediaGallery from "@/app/components/MediaGallery"
import type { IssueMedia, IssueRecord, IssueStatusHistory } from "@/lib/db/issues"

type IssueRealtimePanelsProps = {
  issueId: string
  initialIssue: IssueRecord
  initialHistory: IssueStatusHistory[]
  initialMedia: IssueMedia[]
  showStats?: boolean
  showHistory?: boolean
  showMedia?: boolean
}

export default function IssueRealtimePanels({
  issueId,
  initialIssue,
  initialHistory,
  initialMedia,
  showStats = true,
  showHistory = true,
  showMedia = true
}: IssueRealtimePanelsProps) {
  const [issue, setIssue] = useState<IssueRecord>(initialIssue)
  const [history, setHistory] = useState<IssueStatusHistory[]>(initialHistory)
  const [media, setMedia] = useState<IssueMedia[]>(initialMedia)

  useEffect(() => {
    const supabase = createSupabaseBrowserClient()
    const channel = supabase
      .channel(`issue-detail-${issueId}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "issues", filter: `id=eq.${issueId}` },
        () => refresh()
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "issue_status_history", filter: `issue_id=eq.${issueId}` },
        () => refresh()
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "issue_media", filter: `issue_id=eq.${issueId}` },
        () => refresh()
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "issue_resolutions", filter: `issue_id=eq.${issueId}` },
        () => refresh()
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [issueId])

  const refresh = async () => {
    const response = await fetch(`/api/issues/${issueId}/detail`)
    if (!response.ok) return
    const payload = await response.json()
    if (!payload?.data) return
    setIssue(payload.data.issue)
    setHistory(payload.data.history)
    setMedia(payload.data.media)
  }

  return (
    <div className="space-y-6">
      {showStats && (
        <div className="surface rounded-3xl p-6">
          <h3 className="text-base font-semibold">Signal stats</h3>
          <div className="mt-4 grid gap-3 text-sm text-ink-soft">
            <div className="flex items-center justify-between">
              <span>Upvotes</span>
              <span className="font-semibold">{issue.upvote_count}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Reports</span>
              <span className="font-semibold">{issue.report_count}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Priority score</span>
              <span className="font-semibold">{issue.priority_score.toFixed(1)}</span>
            </div>
          </div>
        </div>
      )}

      {showHistory && (
        <div className="surface-muted rounded-3xl p-6">
          <h2 className="text-base font-semibold">Status updates</h2>
          {history.length === 0 ? (
            <p className="mt-3 text-sm text-ink-soft">No updates posted yet.</p>
          ) : (
            <div className="mt-4 space-y-4">
              {history.map((entry) => (
                <div key={entry.id} className="rounded-2xl border border-[var(--stone)] bg-white p-4">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-ink-soft">
                    <span>{entry.status.replace("_", " ")}</span>
                  <span>{new Date(entry.created_at).toISOString().replace("T", " ").slice(0, 19)}</span>
                  </div>
                  {entry.note && <p className="mt-2 text-sm text-ink-soft">{entry.note}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showMedia && (
        <div className="surface rounded-3xl p-6">
          <h2 className="text-base font-semibold">Media</h2>
          {media.length === 0 ? (
            <p className="mt-3 text-sm text-ink-soft">No photos or videos attached yet.</p>
          ) : (
            <div className="mt-4">
              <MediaGallery items={media} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
