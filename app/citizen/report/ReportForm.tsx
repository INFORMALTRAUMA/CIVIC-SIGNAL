"use client"

import { useMemo, useState } from "react"
import { useAuth } from "@clerk/nextjs"
import Link from "next/link"
import { useRouter } from "next/navigation"
import MapPicker from "@/app/citizen/report/MapPicker"
import { createIssueAction } from "@/app/actions/issues"

type DuplicateMatch = {
  issue_id: string
  title: string
  description: string
  similarity: number
  distance_m: number
  priority_score: number
  status: string
  upvote_count: number
  report_count: number
}

export default function ReportForm() {
  const router = useRouter()
  const { userId, isLoaded, isSignedIn } = useAuth()
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [severity, setSeverity] = useState(3)
  const [address, setAddress] = useState("")
  const [coords, setCoords] = useState<{ lat: number | ""; lng: number | "" }>({ lat: "", lng: "" })

  const [duplicates, setDuplicates] = useState<DuplicateMatch[]>([])
  const [checking, setChecking] = useState(false)
  const [checkError, setCheckError] = useState<string | null>(null)
  const [upvotingId, setUpvotingId] = useState<string | null>(null)
  const [upvoteError, setUpvoteError] = useState<string | null>(null)
  const [reportingId, setReportingId] = useState<string | null>(null)
  const [reportError, setReportError] = useState<string | null>(null)
  const [confirmingId, setConfirmingId] = useState<string | null>(null)
  const [mediaFiles, setMediaFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([])
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null)
  const [showSuccessPrompt, setShowSuccessPrompt] = useState(false)
  const [submittedIssueId, setSubmittedIssueId] = useState<string | null>(null)

  const queryText = useMemo(() => [title, description].filter(Boolean).join(" ").trim(), [title, description])

  const handleDuplicateCheck = async () => {
    setCheckError(null)
    if (!queryText || queryText.length < 3) {
      setCheckError("Add a title or description first.")
      return
    }
    if (coords.lat === "" || coords.lng === "") {
      setCheckError("Pin the location before checking duplicates.")
      return
    }

    setChecking(true)
    try {
      const params = new URLSearchParams({
        lat: String(coords.lat),
        lng: String(coords.lng),
        query: queryText,
        radius: "300",
        threshold: "0.2"
      })
      const response = await fetch(`/api/issues/duplicates?${params.toString()}`)
      const payload = await response.json()
      if (!response.ok) {
        throw new Error(payload?.error ?? "Unable to check duplicates")
      }
      setDuplicates(payload.data ?? [])
    } catch (error) {
      setCheckError(error instanceof Error ? error.message : "Unable to check duplicates")
    } finally {
      setChecking(false)
    }
  }

  const handleUpvote = async (issueId: string) => {
    if (!userId) {
      setUpvoteError("Sign in to upvote.")
      return
    }
    setUpvoteError(null)
    setUpvotingId(issueId)
    try {
      const response = await fetch(`/api/issues/${issueId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "upvote", userId })
      })
      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error ?? "Unable to upvote")
      }
      setDuplicates((current) =>
        current.map((match) =>
          match.issue_id === issueId ? { ...match, upvote_count: match.upvote_count + 1 } : match
        )
      )
    } catch (error) {
      setUpvoteError(error instanceof Error ? error.message : "Unable to upvote")
    } finally {
      setUpvotingId(null)
    }
  }

  const handleReportDuplicate = async (issueId: string) => {
    if (!userId) {
      setReportError("Sign in to report.")
      return
    }
    setReportError(null)
    setReportingId(issueId)
    try {
      const response = await fetch(`/api/issues/${issueId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "report", userId, note: "Reported as duplicate from report form." })
      })
      if (!response.ok) {
        const payload = await response.json().catch(() => null)
        throw new Error(payload?.error ?? "Unable to report")
      }
      setDuplicates((current) =>
        current.map((match) =>
          match.issue_id === issueId ? { ...match, report_count: match.report_count + 1 } : match
        )
      )
    } catch (error) {
      setReportError(error instanceof Error ? error.message : "Unable to report")
    } finally {
      setReportingId(null)
    }
  }

  const handleMediaUpload = async (issueId: string) => {
    if (mediaFiles.length === 0) return
    if (!userId) {
      setUploadError("Sign in to upload media.")
      return
    }
    setUploading(true)
    setUploadError(null)
    try {
      const uploaded: string[] = []
      for (const file of mediaFiles) {
        const formData = new FormData()
        formData.set("issueId", issueId)
        formData.set("file", file)
        formData.set("contentType", file.type)
        formData.set("userId", userId)

        const response = await fetch("/api/issues/media", { method: "POST", body: formData })
        const payload = await response.json().catch(() => null)
        if (!response.ok) {
          throw new Error(payload?.error ?? "Upload failed")
        }
        if (payload?.data?.url) uploaded.push(payload.data.url)
      }
      setUploadedUrls(uploaded)
      setMediaFiles([])
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : "Upload failed")
    } finally {
      setUploading(false)
    }
  }

  return (
    <>
      <form
        action={async (formData) => {
          setSubmitError(null)
          setSubmitSuccess(null)
          if (!isLoaded) {
            setSubmitError("Loading user session. Please retry.")
            return
          }
          if (!isSignedIn || !userId) {
            setSubmitError("Sign in to submit a signal.")
            return
          }
        try {
          const result = await createIssueAction(formData)
          if (!result.ok) {
            setSubmitError(
              result.error?.fieldErrors
                ? `Validation error: ${JSON.stringify(result.error.fieldErrors)}`
                : "Unable to submit. Please check required fields."
            )
            return
          }
          if (!result.data?.id) {
            setSubmitError("Submission succeeded but no issue id was returned.")
            return
          }
          await handleMediaUpload(result.data.id)
          setSubmittedIssueId(result.data.id)
          setShowSuccessPrompt(true)
          setSubmitSuccess("Signal submitted successfully.")
          return
        } catch (error) {
          setSubmitError(error instanceof Error ? error.message : "Submission failed.")
        }
      }}
        className="surface rounded-3xl p-6 sm:p-8 space-y-8"
      >
      <input type="hidden" name="createdBy" value={userId ?? ""} />
      <div className="grid gap-6 md:grid-cols-2">
        <label className="grid gap-2 text-sm">
          Title
          <input
            name="title"
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] px-4 py-3 text-sm"
            placeholder="Open manhole near Central Market"
          />
        </label>
        <label className="grid gap-2 text-sm">
          Severity (1-5)
          <input
            name="severity"
            type="number"
            min={1}
            max={5}
            value={severity}
            onChange={(event) => setSeverity(Number(event.target.value))}
            className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] px-4 py-3 text-sm"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm">
        Description
        <textarea
          name="description"
          required
          rows={5}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] px-4 py-3 text-sm"
          placeholder="What is happening? Include landmarks, time, and impact."
        />
      </label>

      <MapPicker value={coords} onChange={setCoords} />

      <label className="grid gap-2 text-sm">
        Address (optional)
        <input
          name="address"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] px-4 py-3 text-sm"
          placeholder="Street, locality"
        />
      </label>

      <div className="surface rounded-3xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold">Upload photos or videos</p>
            <p className="text-xs text-ink-soft">Attach proof to strengthen the signal.</p>
          </div>
          <input
            type="file"
            accept="image/*,video/*"
            multiple
            onChange={(event) => setMediaFiles(Array.from(event.target.files ?? []))}
            className="text-xs"
          />
        </div>
        {mediaFiles.length > 0 && (
          <p className="mt-3 text-xs text-ink-soft">Selected {mediaFiles.length} file(s).</p>
        )}
        {uploading && <p className="mt-3 text-xs text-ink-soft">Uploading media...</p>}
        {uploadError && <p className="mt-3 text-xs uppercase tracking-[0.2em] text-red-700">{uploadError}</p>}
        {uploadedUrls.length > 0 && (
          <div className="mt-4 space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-ink-soft">Uploaded:</p>
            <ul className="space-y-1 text-xs text-ink-soft">
              {uploadedUrls.map((url) => (
                <li key={url} className="truncate">{url}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="surface rounded-3xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold">Check for duplicates</p>
            <p className="text-xs text-ink-soft">We look for similar reports within 300m using text similarity.</p>
          </div>
          <button
            type="button"
            onClick={handleDuplicateCheck}
            className="rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em]"
            disabled={checking}
          >
            {checking ? "Checking..." : "Check"}
          </button>
        </div>
        {checkError && <p className="mt-3 text-xs uppercase tracking-[0.2em] text-red-700">{checkError}</p>}
        {upvoteError && <p className="mt-3 text-xs uppercase tracking-[0.2em] text-red-700">{upvoteError}</p>}
        {reportError && <p className="mt-3 text-xs uppercase tracking-[0.2em] text-red-700">{reportError}</p>}
        {duplicates.length > 0 ? (
          <div className="mt-4 space-y-3">
            {duplicates.map((match) => (
              <div key={match.issue_id} className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">{match.title}</p>
                  <span className="text-xs font-semibold">{match.similarity.toFixed(2)}</span>
                </div>
                <p className="mt-2 text-xs text-ink-soft line-clamp-2">{match.description}</p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-ink-soft">
                  <span>{Math.round(match.distance_m)}m away</span>
                  <span>{match.upvote_count} upvotes</span>
                  <span>{match.report_count} reports</span>
                  <span className="rounded-full border border-[var(--stone)] px-3 py-1 uppercase tracking-[0.2em]">
                    {match.status.replace("_", " ")}
                  </span>
                </div>
                <div className="mt-4 space-y-3">
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => handleUpvote(match.issue_id)}
                      disabled={upvotingId === match.issue_id}
                      className="rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em]"
                    >
                      {upvotingId === match.issue_id ? "Upvoting..." : "Upvote this signal"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmingId(match.issue_id)}
                      disabled={reportingId === match.issue_id}
                      className="rounded-full bg-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[var(--paper)]"
                    >
                      Report as duplicate
                    </button>
                  </div>
                  {confirmingId === match.issue_id && (
                    <div className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] p-4 text-sm">
                      <p className="font-semibold">Confirm duplicate report?</p>
                      <p className="mt-2 text-xs text-ink-soft">
                        This will add your report to the existing signal instead of creating a new one.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => handleReportDuplicate(match.issue_id)}
                          disabled={reportingId === match.issue_id}
                          className="rounded-full bg-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[var(--paper)]"
                        >
                          {reportingId === match.issue_id ? "Reporting..." : "Confirm"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmingId(null)}
                          className="rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em]"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          !checking && <p className="mt-3 text-xs text-ink-soft">No nearby duplicates found.</p>
        )}
      </div>

      {submitError && <p className="text-xs uppercase tracking-[0.2em] text-red-700">{submitError}</p>}
      {submitSuccess && <p className="text-xs uppercase tracking-[0.2em] text-green-700">{submitSuccess}</p>}

        <div className="flex flex-wrap gap-4">
          <button
            type="submit"
            className="rounded-full bg-[var(--ink)] px-6 py-3 text-xs uppercase tracking-[0.25em] text-[var(--paper)]"
          >
            Submit signal
          </button>
          <Link
            href="/citizen"
            className="rounded-full border border-[var(--ink)] px-6 py-3 text-xs uppercase tracking-[0.25em]"
          >
            Cancel
          </Link>
        </div>
      </form>

      {showSuccessPrompt && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/35 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-[var(--stone)] bg-[var(--paper)] shadow-[var(--shadow-deep)]">
            <div className="h-1.5 w-full bg-[linear-gradient(90deg,var(--teal),var(--sun),var(--coral))]" />
            <div className="space-y-4 p-6 sm:p-8">
              <p className="text-[0.65rem] uppercase tracking-[0.3em] text-ink-soft">Signal received</p>
              <h3 className="font-display text-3xl leading-tight">Your civic signal has been submitted.</h3>
              <p className="text-sm text-ink-soft">
                What would you like to do next? You can track this signal live or continue reporting.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => (submittedIssueId ? router.push(`/citizen/issues/${submittedIssueId}`) : null)}
                  className="rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[var(--paper)]"
                >
                  Track this signal
                </button>
                <button
                  type="button"
                  onClick={() => router.push("/citizen")}
                  className="rounded-full border border-[var(--ink)] px-5 py-2.5 text-xs uppercase tracking-[0.2em]"
                >
                  Go to dashboard
                </button>
                <button
                  type="button"
                  onClick={() => setShowSuccessPrompt(false)}
                  className="rounded-full border border-[var(--stone)] px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-ink-soft"
                >
                  Report another
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
