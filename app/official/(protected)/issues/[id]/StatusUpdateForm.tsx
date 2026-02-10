"use client"

import { useState } from "react"
import { updateIssueAction } from "@/app/actions/issues"

type StatusUpdateFormProps = {
  issueId: string
  currentStatus: string
  officialId: string | null
}

const statuses = [
  { value: "open", label: "Open" },
  { value: "in_progress", label: "In progress" },
  { value: "resolved", label: "Resolved" },
  { value: "closed", label: "Closed" }
]

export default function StatusUpdateForm({ issueId, currentStatus, officialId }: StatusUpdateFormProps) {
  const [status, setStatus] = useState(currentStatus)
  const [note, setNote] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async () => {
    if (!officialId) {
      setError("Sign in to update status.")
      return
    }

    setError(null)
    setSuccess(false)
    setBusy(true)

    try {
      const response = await fetch("/api/issues/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          issueId,
          status,
          note: note || null,
          changedBy: officialId
        })
      })
      const payload = await response.json().catch(() => null)
      if (!response.ok) {
        throw new Error(payload?.error ?? "Unable to update status")
      }
      setSuccess(true)
      setNote("")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update status")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-4">
      <label className="grid gap-2 text-sm">
        Status
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] px-4 py-3 text-sm"
        >
          {statuses.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2 text-sm">
        Public note
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          rows={4}
          className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] px-4 py-3 text-sm"
          placeholder="Share progress details for residents."
        />
      </label>

      <button
        type="button"
        onClick={handleSubmit}
        disabled={busy}
        className="rounded-full bg-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[var(--paper)]"
      >
        {busy ? "Updating..." : "Post update"}
      </button>

      {error && <p className="text-xs uppercase tracking-[0.2em] text-red-700">{error}</p>}
      {success && <p className="text-xs uppercase tracking-[0.2em] text-green-700">Update posted.</p>}
    </div>
  )
}
