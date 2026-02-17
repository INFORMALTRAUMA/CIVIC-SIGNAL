"use client"

import { SignIn, useAuth } from "@clerk/nextjs"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useMemo } from "react"

export default function SignInPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { isLoaded, isSignedIn } = useAuth()
  const redirectUrl = useMemo(() => searchParams.get("redirect_url") || "/citizen", [searchParams])
  const redirectPath = useMemo(() => {
    if (!redirectUrl) return "/citizen"
    try {
      if (redirectUrl.startsWith("http")) {
        const url = new URL(redirectUrl)
        if (url.origin === window.location.origin) {
          return `${url.pathname}${url.search}${url.hash}` || "/citizen"
        }
      }
    } catch {
      // fall through to raw redirectUrl
    }
    return redirectUrl
  }, [redirectUrl])

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return
    router.replace(redirectPath)
  }, [isLoaded, isSignedIn, redirectPath, router])

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--sand)] text-[var(--ink)] px-4 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-70" />
      <div className="pointer-events-none absolute -top-24 right-[-12%] h-[240px] w-[240px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(228,95,90,0.35),transparent_70%)] blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-25%] left-[-10%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(30,122,117,0.35),transparent_70%)] blur-3xl" />

      <div className="relative w-full max-w-md rounded-3xl border border-[var(--stone)] bg-[var(--paper)] p-6 shadow-[var(--shadow-deep)]">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--stone)] bg-[var(--paper)] px-4 py-2 text-[0.65rem] uppercase tracking-[0.4em]">
          <span className="h-2 w-2 rounded-full bg-[var(--coral)]" />
          Citizen access
        </div>
        <h1 className="text-2xl font-semibold animate-fade-up">Sign in</h1>
        <p className="mt-2 text-sm text-ink-soft">Access Civic Signal with your account.</p>
        <div className="mt-6">
          <SignIn routing="hash" forceRedirectUrl={redirectPath} fallbackRedirectUrl="/citizen" />
        </div>
      </div>
    </main>
  )
}
