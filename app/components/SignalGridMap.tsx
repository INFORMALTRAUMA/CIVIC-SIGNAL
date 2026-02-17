"use client"

import { useEffect, useMemo, useState } from "react"

type Ward = {
  id: string
  name: string
}

type SignalGridMapProps = {
  wardCounts: Record<string, number>
  title?: string
}

export default function SignalGridMap({ wardCounts, title = "Ward activity" }: SignalGridMapProps) {
  const [wards, setWards] = useState<Ward[]>([])

  useEffect(() => {
    const load = async () => {
      const response = await fetch("/api/wards")
      const payload = await response.json().catch(() => null)
      if (response.ok) {
        setWards(payload?.data ?? [])
      }
    }
    load()
  }, [])

  const entries = useMemo(() => {
    const list = Object.entries(wardCounts)
      .map(([id, count]) => ({
        id,
        count,
        name: wards.find((ward) => ward.id === id)?.name ?? "Ward"
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 12)

    return list
  }, [wardCounts, wards])

  const max = Math.max(1, ...entries.map((entry) => entry.count))

  return (
    <div className="surface rounded-3xl p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold">{title}</h3>
        <span className="text-xs font-condensed text-ink-soft">Live heatmap</span>
      </div>
      <p className="mt-2 text-xs text-ink-soft">Density by ward based on active signals.</p>

      {entries.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-[var(--stone)] p-6 text-center">
          <p className="text-sm text-ink-soft">No ward activity yet.</p>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          {entries.map((entry) => {
            const intensity = entry.count / max
            const opacity = 0.12 + intensity * 0.38
            return (
              <div
                key={entry.id}
                className="group relative overflow-hidden rounded-2xl border border-[var(--stone)] bg-[var(--paper)] p-3 shadow-[0_10px_20px_rgba(0,0,0,0.06)] transition hover:-translate-y-0.5"
              >
                <div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background: `linear-gradient(140deg, color-mix(in srgb, var(--teal) ${Math.round(
                      opacity * 100
                    )}%, transparent), color-mix(in srgb, var(--sun) ${Math.round(opacity * 100)}%, transparent))`
                  }}
                />
                <div className="relative">
                <div className="flex items-center justify-between text-[0.65rem] font-condensed text-ink-soft">
                  <span>Ward</span>
                  <span className="font-metric">{entry.count}</span>
                </div>
                <p className="mt-2 text-xs font-semibold">{entry.name}</p>
                <div className="mt-3 h-1.5 rounded-full bg-[var(--surface-muted)]/60">
                  <div
                    className="h-1.5 rounded-full bg-[var(--ink)]/55 transition-all"
                    style={{ width: `${Math.max(12, intensity * 100)}%` }}
                  />
                </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <div className="mt-4 flex items-center justify-between text-xs text-ink-soft">
        <span>Low</span>
        <div className="h-2 w-32 rounded-full bg-[linear-gradient(90deg,rgba(30,122,117,0.2),rgba(240,198,106,0.7))]" />
        <span>High</span>
      </div>
    </div>
  )
}
