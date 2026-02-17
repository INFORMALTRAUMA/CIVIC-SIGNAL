"use client"

import { useEffect, useState } from "react"
import { applyTheme, defaultTheme, isThemeId, themeEvent, themeOptions } from "@/lib/theme"

export default function ThemeSettings() {
  const [active, setActive] = useState(defaultTheme)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      const response = await fetch("/api/user-settings", { cache: "no-store" })
      const payload = await response.json().catch(() => null)
      if (response.ok && isThemeId(payload?.data?.theme)) {
        setActive(payload.data.theme)
        applyTheme(payload.data.theme, true)
      }
    }
    load()
  }, [])

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail
      if (isThemeId(detail)) {
        setActive(detail)
      }
    }
    window.addEventListener(themeEvent, handler)
    return () => window.removeEventListener(themeEvent, handler)
  }, [])

  const updateTheme = async (themeId: string) => {
    if (!isThemeId(themeId)) return
    setActive(themeId)
    setMessage(null)
    applyTheme(themeId, true)
    setSaving(true)
    try {
      const response = await fetch("/api/user-settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme: themeId })
      })
      if (!response.ok) {
        throw new Error("Unable to save")
      }
      setMessage("Theme saved to your profile.")
    } catch {
      setMessage("Theme saved locally, but sync failed.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="surface rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold">Theme</h2>
            <p className="mt-2 text-sm text-ink-soft">Choose the palette that feels right for your city.</p>
          </div>
          <span className="rounded-full border border-[var(--stone)] px-4 py-2 text-xs uppercase tracking-[0.3em] text-ink-soft">
            Saved to profile
          </span>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {themeOptions.map((theme) => (
            <button
              key={theme.id}
              type="button"
              onClick={() => updateTheme(theme.id)}
              className={`group rounded-3xl border px-5 py-5 text-left transition ${
                active === theme.id
                  ? "border-[var(--ink)] bg-[var(--paper)] shadow-[var(--shadow-soft)]"
                  : "border-[var(--stone)] bg-[var(--paper)]"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">{theme.label}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.3em] text-ink-soft">{theme.hint}</p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[0.6rem] uppercase tracking-[0.3em] ${
                    active === theme.id ? "bg-[var(--ink)] text-[var(--paper)]" : "border border-[var(--stone)]"
                  }`}
                >
                  {active === theme.id ? "Active" : "Select"}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-4 gap-2">
                <span className="h-6 rounded-full" style={{ backgroundColor: theme.palette.ink }} />
                <span className="h-6 rounded-full" style={{ backgroundColor: theme.palette.teal }} />
                <span className="h-6 rounded-full" style={{ backgroundColor: theme.palette.sun }} />
                <span className="h-6 rounded-full" style={{ backgroundColor: theme.palette.coral }} />
              </div>
            </button>
          ))}
        </div>

        {message && <p className="mt-4 text-xs uppercase tracking-[0.3em] text-ink-soft">{message}</p>}
        {saving && <p className="mt-2 text-xs uppercase tracking-[0.3em] text-ink-soft">Saving…</p>}
      </div>
    </div>
  )
}
