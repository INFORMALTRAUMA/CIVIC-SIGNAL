import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs"
import { listIssues } from "@/lib/db/issues"
import DashboardClient from "@/app/citizen/DashboardClient"

export default async function CitizenDashboard() {
  const issues = await listIssues({ limit: 20 })
  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--sand)] text-[var(--ink)]">
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-70" />
      <div className="pointer-events-none absolute -top-24 right-[-8%] h-[260px] w-[260px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(30,122,117,0.3),transparent_70%)] blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(240,198,106,0.4),transparent_70%)] blur-3xl" />

      <header className="relative page-shell-wide flex flex-col gap-4 py-8 lg:py-10">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-ink-soft">Citizen workspace</p>
          <h1 className="font-serif text-3xl md:text-4xl animate-fade-up">Neighborhood Signal Board</h1>
          <p className="text-sm text-ink-soft">Track, verify, and escalate the issues affecting your ward.</p>
        </div>
      </header>

      <SignedOut>
        <section className="page-shell-narrow pb-20">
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
