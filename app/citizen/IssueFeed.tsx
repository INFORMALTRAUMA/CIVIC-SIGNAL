"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { createSupabaseBrowserClient } from "@/lib/supabase/client"
import type { IssueRecord } from "@/lib/db/issues"
import WardSelect from "@/app/citizen/WardSelect"

const statusOptions = [
  { value: "", label: "All" },
  { value: "open", label: "Open" },
  { value: "in_progress", label: "In progress" },
  { value: "resolved", label: "Resolved" },
  { value: "closed", label: "Closed" }
]

type IssueFeedProps = {
  initialIssues: IssueRecord[]
  onIssuesChange?: (issues: IssueRecord[]) => void
  userId: string | null
}

type Ward = {
  id: string
  name: string
}

export default function IssueFeed({ initialIssues, onIssuesChange, userId }: IssueFeedProps) {
  const [issues, setIssues] = useState<IssueRecord[]>(initialIssues)
  const [status, setStatus] = useState("")
  const [search, setSearch] = useState("")
  const [wardId, setWardId] = useState("")
  const [radius, setRadius] = useState(500)
  const [lat, setLat] = useState("")
  const [lng, setLng] = useState("")
  const [loading, setLoading] = useState(false)
  const [verifying, setVerifying] = useState<string | null>(null)
  const [verifiedIds, setVerifiedIds] = useState<Set<string>>(new Set())
  const [wardMap, setWardMap] = useState<Record<string, string>>({})
  const [verificationCounts, setVerificationCounts] = useState<Record<string, number>>({})

  const queryString = useMemo(() => {
    const params = new URLSearchParams()
    if (status) params.set("status", status)
    if (search) params.set("search", search)
    if (wardId) params.set("wardId", wardId)
    if (lat && lng && radius) {
      params.set("lat", lat)
      params.set("lng", lng)
      params.set("radius", String(radius))
    }
    params.set("limit", "20")
    return params.toString()
  }, [status, search, wardId, lat, lng, radius])

  const fetchIssues = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/issues?${queryString}`)
      const payload = await response.json()
      if (!response.ok) {
        throw new Error(payload?.error ?? "Unable to load issues")
      }
      const data = payload.data ?? []
      setIssues(data)
      onIssuesChange?.(data)
    } catch {
      // Ignore for now
    } finally {
      setLoading(false)
    }
  }

  const fetchVerified = async (issueIds: string[]) => {
    if (!userId || issueIds.length === 0) return
    try {
      const results = await Promise.all(
        issueIds.map(async (id) => {
          const response = await fetch(`/api/issues/${id}/verification?userId=${userId}`)
          const payload = await response.json().catch(() => null)
          return response.ok && payload?.data?.verified ? id : null
        })
      )
      const verified = results.filter(Boolean) as string[]
      setVerifiedIds(new Set(verified))
    } catch {
      // Ignore
    }
  }

  const fetchWardMap = async () => {
    try {
      const response = await fetch("/api/wards")
      const payload = await response.json().catch(() => null)
      if (!response.ok) return
      const entries = (payload?.data ?? []) as Ward[]
      const map: Record<string, string> = {}
      for (const ward of entries) {
        map[ward.id] = ward.name
      }
      setWardMap(map)
    } catch {
      // Ignore
    }
  }

  const fetchVerificationCounts = async (issueIds: string[]) => {
    if (issueIds.length === 0) return
    try {
      const response = await fetch(`/api/issues/verifications?ids=${issueIds.join(",")}`)
      const payload = await response.json().catch(() => null)
      if (!response.ok) return
      setVerificationCounts(payload?.data ?? {})
    } catch {
      // Ignore
    }
  }

  useEffect(() => {
    fetchIssues()
  }, [queryString])

  useEffect(() => {
    fetchWardMap()
  }, [])

  useEffect(() => {
    const supabase = createSupabaseBrowserClient()
    const channel = supabase
      .channel("issues-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "issues" },
        () => {
          fetchIssues()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [queryString])

  useEffect(() => {
    if (!userId) return
    const resolvedIds = issues.filter((issue) => issue.status === "resolved").map((issue) => issue.id)
    fetchVerified(resolvedIds)
  }, [issues, userId])

  useEffect(() => {
    const ids = issues.map((issue) => issue.id)
    fetchVerificationCounts(ids)
  }, [issues])

  const handleUseLocation = () => {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition((position) => {
      setLat(position.coords.latitude.toFixed(6))
      setLng(position.coords.longitude.toFixed(6))
    })
  }

  const handleVerify = async (issueId: string) => {
    if (!userId) return
    setVerifying(issueId)
    try {
      const response = await fetch(`/api/issues/${issueId}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId })
      })
      if (!response.ok) {
        throw new Error("Unable to verify")
      }
      setVerifiedIds((current) => new Set(current).add(issueId))
      setVerificationCounts((current) => ({
        ...current,
        [issueId]: (current[issueId] ?? 0) + 1
      }))
    } catch {
      // Ignore for now
    } finally {
      setVerifying(null)
    }
  }

  return (
    <div className="surface rounded-3xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Priority queue</h2>
          <p className="mt-1 text-xs uppercase tracking-[0.3em] text-ink-soft">Live sorting by impact</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="rounded-full border border-[var(--ink)] bg-white px-4 py-2 text-xs uppercase tracking-[0.2em]"
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search"
            className="rounded-full border border-[var(--ink)] bg-white px-4 py-2 text-xs"
          />
          <WardSelect value={wardId} onChange={setWardId} />
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-[1fr_1fr_auto]">
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.2em] text-ink-soft">Latitude</label>
          <input
            value={lat}
            onChange={(event) => setLat(event.target.value)}
            placeholder="12.9716"
            className="rounded-2xl border border-[var(--stone)] bg-white px-4 py-2 text-xs"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.2em] text-ink-soft">Longitude</label>
          <input
            value={lng}
            onChange={(event) => setLng(event.target.value)}
            placeholder="77.5946"
            className="rounded-2xl border border-[var(--stone)] bg-white px-4 py-2 text-xs"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.2em] text-ink-soft">Radius (m)</label>
          <input
            type="range"
            min={100}
            max={5000}
            step={100}
            value={radius}
            onChange={(event) => setRadius(Number(event.target.value))}
            className="w-full accent-[var(--teal)]"
          />
          <div className="text-xs text-ink-soft">{radius} meters</div>
        </div>
        <div className="md:col-span-3">
          <button
            type="button"
            onClick={handleUseLocation}
            className="rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em]"
          >
            Use my location
          </button>
        </div>
      </div>

      {loading && <p className="mt-3 text-xs uppercase tracking-[0.2em] text-ink-soft">Refreshing...</p>}

      {issues.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-[var(--stone)] p-8 text-center">
          <p className="text-sm text-ink-soft">No signals yet. Start by reporting or upvoting an issue.</p>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {issues.map((issue) => (
            <div key={issue.id} className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] p-4">
              <div className="flex items-center justify-between">
                <Link href={`/citizen/issues/${issue.id}`} className="text-sm font-semibold hover:underline">
                  {issue.title}
                </Link>
                <span className="rounded-full bg-[var(--ink)] px-3 py-1 text-[0.65rem] uppercase tracking-[0.3em] text-[var(--paper)]">
                  {issue.priority_score.toFixed(1)}
                </span>
              </div>
              <p className="mt-2 text-xs text-ink-soft line-clamp-2">{issue.description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-ink-soft">
                <span className="chip">{issue.status.replace("_", " ")}</span>
                {issue.ward_id && <span className="chip">{wardMap[issue.ward_id] ?? "Ward"}</span>}
                {verificationCounts[issue.id] !== undefined && (
                  <span className="chip">Verified {verificationCounts[issue.id]}</span>
                )}
                <span>{issue.upvote_count} upvotes</span>
                <span>{issue.report_count} reports</span>
              </div>
              {issue.status === "resolved" && userId && !verifiedIds.has(issue.id) && (
                <div className="mt-3 rounded-2xl border border-[var(--stone)] bg-white p-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="uppercase tracking-[0.2em] text-ink-soft">Resolved? Verify</span>
                    <button
                      type="button"
                      onClick={() => handleVerify(issue.id)}
                      disabled={verifying === issue.id}
                      className="rounded-full bg-[var(--ink)] px-3 py-2 text-xs uppercase tracking-[0.2em] text-[var(--paper)] disabled:opacity-60"
                    >
                      {verifying === issue.id ? "Verifying..." : "Verify"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
