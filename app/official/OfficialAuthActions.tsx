"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { createSupabaseBrowserClient } from "@/lib/supabase/client"

export default function OfficialAuthActions() {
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
    <div className="flex items-center gap-3">
      {email && <span className="text-xs uppercase tracking-[0.2em] text-ink-soft">{email}</span>}
      <button
        type="button"
        onClick={handleSignOut}
        disabled={busy}
        className="rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em]"
      >
        {busy ? "Signing out..." : "Sign out"}
      </button>
    </div>
  )
}
