import Link from "next/link"
import { SignedIn, SignedOut, SignInButton, SignOutButton, UserButton } from "@clerk/nextjs"
import { currentUser } from "@clerk/nextjs/server"
import { listIssues } from "@/lib/db/issues"
import DashboardClient from "@/app/citizen/DashboardClient"

export default async function CitizenDashboard() {
  const issues = await listIssues({ limit: 20 })
  const user = await currentUser()
  const displayName =
    user?.firstName ||
    user?.username ||
    user?.emailAddresses?.[0]?.emailAddress ||
    "Citizen"

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--sand)] text-[var(--ink)]">
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-70" />
      <div className="pointer-events-none absolute -top-24 right-[-8%] h-[260px] w-[260px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(30,122,117,0.3),transparent_70%)] blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(240,198,106,0.4),transparent_70%)] blur-3xl" />

      <header className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-10">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-ink-soft">Citizen workspace</p>
          <h1 className="font-serif text-3xl md:text-4xl animate-fade-up">Neighborhood Signal Board</h1>
          <p className="text-sm text-ink-soft">Track, verify, and escalate the issues affecting your ward.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em]"
          >
            Back home
          </Link>
          <SignedOut>
            <SignInButton mode="modal">
              <button className="rounded-full bg-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[var(--paper)]">
                Sign in
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <div className="flex items-center gap-3 rounded-full border border-[var(--stone)] bg-white/80 px-4 py-2">
              <span className="text-xs uppercase tracking-[0.2em] text-ink-soft">{displayName}</span>
              <UserButton />
              <SignOutButton>
                <button className="rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em]">
                  Log out
                </button>
              </SignOutButton>
            </div>
          </SignedIn>
        </div>
      </header>

      <SignedOut>
        <section className="mx-auto max-w-4xl px-6 pb-20">
          <div className="surface rounded-3xl p-8">
            <h2 className="text-xl font-semibold">Sign in to view your local signal feed</h2>
            <p className="mt-3 text-sm text-ink-soft">
              We keep civic reports tied to real communities and verified residents. Sign in to report, upvote, and
              track issues in your ward.
            </p>
            <div className="mt-6">
              <SignInButton mode="modal">
                <button className="rounded-full bg-[var(--ink)] px-6 py-3 text-xs uppercase tracking-[0.25em] text-[var(--paper)]">
                  Continue
                </button>
              </SignInButton>
            </div>
          </div>
        </section>
      </SignedOut>

      <SignedIn>
        <DashboardClient initialIssues={issues} />
      </SignedIn>
    </main>
  )
}
