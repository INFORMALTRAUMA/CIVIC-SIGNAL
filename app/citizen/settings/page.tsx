import Link from "next/link"
import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs"
import ThemeSettings from "@/app/citizen/settings/ThemeSettings"

export default function CitizenSettingsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--sand)] text-[var(--ink)]">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
      <div className="pointer-events-none absolute -top-24 right-[-10%] h-[260px] w-[260px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(30,122,117,0.35),transparent_70%)] blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-20%] left-[-12%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(240,198,106,0.4),transparent_70%)] blur-3xl" />

      <header className="relative page-shell-narrow flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between lg:py-10">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-ink-soft">User settings</p>
          <h1 className="font-serif text-3xl md:text-4xl animate-fade-up">Personalize your signal view</h1>
          <p className="text-sm text-ink-soft">Choose a theme and tune your workspace experience.</p>
        </div>
        <Link
          href="/citizen"
          className="rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em]"
        >
          Back to dashboard
        </Link>
      </header>

      <section className="relative page-shell-narrow pb-20">
        <SignedOut>
          <div className="surface rounded-3xl p-8 text-center">
            <h2 className="text-xl font-semibold">Sign in to update your settings</h2>
            <p className="mt-3 text-sm text-ink-soft">
              Your theme preferences sync with your account so every device stays aligned.
            </p>
            <div className="mt-6">
              <SignInButton mode="modal">
                <button className="rounded-full bg-[var(--ink)] px-6 py-3 text-xs uppercase tracking-[0.25em] text-[var(--paper)]">
                  Continue
                </button>
              </SignInButton>
            </div>
          </div>
        </SignedOut>

        <SignedIn>
          <ThemeSettings />
        </SignedIn>
      </section>
    </main>
  )
}
