"use client"

import type { IssueRecord } from "@/lib/db/issues"

export default function IssuesMap({ issues }: { issues: IssueRecord[] }) {
  const recent = issues.slice(0, 5)

  const getCoords = (location: unknown) => {
    if (!location) return null
    if (typeof location === "string") {
      const match = location.match(/POINT\\(([-\\d.]+)\\s+([-\\d.]+)\\)/i)
      if (match) {
        return { lng: Number(match[1]), lat: Number(match[2]) }
      }
      return null
    }
    if (typeof location === "object" && location !== null) {
      const coords = (location as { coordinates?: number[] }).coordinates
      if (Array.isArray(coords) && coords.length >= 2) {
        return { lng: Number(coords[0]), lat: Number(coords[1]) }
      }
    }
    return null
  }

  return (
    <div className="surface rounded-3xl p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold">Location overview</h3>
        <span className="chip">Map offline</span>
      </div>
      <p className="mt-2 text-xs text-ink-soft">Map view removed. Use coordinates in filters or issue details.</p>

      {recent.length === 0 ? (
        <p className="mt-4 text-sm text-ink-soft">No locations yet.</p>
      ) : (
        <div className="mt-4 space-y-3">
          {recent.map((issue) => (
            <div key={issue.id} className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] p-3 text-sm">
              <p className="font-semibold">{issue.title}</p>
              {(() => {
                const coords = getCoords(issue.location)
                if (!coords) {
                  return <p className="mt-1 text-xs text-ink-soft">Coordinates unavailable</p>
                }
                return (
                  <p className="mt-1 text-xs text-ink-soft">
                    Lat {coords.lat}, Lng {coords.lng}
                  </p>
                )
              })()}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
