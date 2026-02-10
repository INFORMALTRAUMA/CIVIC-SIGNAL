import Link from "next/link"
import ReportForm from "@/app/citizen/report/ReportForm"

export default function ReportIssuePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--sand)] text-[var(--ink)]">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
      <div className="pointer-events-none absolute -top-28 right-[-12%] h-[240px] w-[240px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(240,198,106,0.5),transparent_70%)] blur-3xl" />
      <header className="relative mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 py-10">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-ink-soft">New signal</p>
          <h1 className="font-serif text-3xl md:text-4xl animate-fade-up">Report a civic issue</h1>
          <p className="text-sm text-ink-soft">Pin the location, describe the issue, and attach evidence.</p>
        </div>
        <Link
          href="/citizen"
          className="rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.2em]"
        >
          Back to dashboard
        </Link>
      </header>

      <section className="relative mx-auto max-w-4xl px-6 pb-20">
        <ReportForm />
      </section>
    </main>
  )
}
