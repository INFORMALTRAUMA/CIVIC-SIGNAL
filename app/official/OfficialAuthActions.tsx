"use client"

import { useEffect, useMemo, useState } from "react"
import { LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import { createSupabaseBrowserClient } from "@/lib/supabase/client"

export default function OfficialAuthActions({ compact = false }: { compact?: boolean }) {
  const router = useRouter()
  const supabase = useMemo(() => createSupabaseBrowserClient(), [])
  const [email, setEmail] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let active = true
    supabase.auth.getUser().then(({ data }) => {
      if (!active) return
      setEmail(data.user?.email ?? null)
    })
    return () => {
      active = false
    }
  }, [supabase])

  const handleSignOut = async () => {
    setBusy(true)
    await supabase.auth.signOut()
    router.replace("/official/login")
  }

  return (
    <div className={compact ? "flex items-center justify-center" : "flex items-center gap-3"}>
      {!compact && email && (
        <span className="max-w-[140px] truncate text-xs uppercase tracking-[0.2em] text-ink-soft">{email}</span>
      )}
      <button
        type="button"
        onClick={handleSignOut}
        disabled={busy}
        className={
          compact
            ? "rounded-full border border-[var(--ink)] p-2 text-xs"
            : "rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em]"
        }
      >
        {busy ? (
          compact ? (
            "..."
          ) : (
            "Signing out..."
          )
        ) : compact ? (
          <LogOut size={14} />
        ) : (
          "Sign out"
        )}
      </button>
    </div>
  )
}
