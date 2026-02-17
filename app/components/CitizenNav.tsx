"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { usePathname } from "next/navigation"
import { LayoutDashboard, FilePlus2, SlidersHorizontal, ChevronLeft, ChevronRight, Activity, LogOut } from "lucide-react"
import { SignedIn, SignedOut, SignInButton, SignOutButton, UserButton, useUser } from "@clerk/nextjs"
import InstallPwaButton from "@/app/components/InstallPwaButton"

const navItems = [
  { href: "/citizen", label: "Dashboard", icon: LayoutDashboard },
  { href: "/citizen/report", label: "Report", icon: FilePlus2 },
  { href: "/citizen/settings", label: "Settings", icon: SlidersHorizontal }
]

const storageKey = "civic-sidebar-collapsed"

export default function CitizenNav() {
  const { user } = useUser()
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const displayName =
    user?.firstName || user?.username || user?.primaryEmailAddress?.emailAddress || "Citizen"
  const recentActivity = useMemo(
    () => [
      { label: "Resolved signal verified", meta: "Ward 4 • 2h ago" },
      { label: "New report added", meta: "Central Market • 5h ago" },
      { label: "Priority score updated", meta: "Live queue • 7h ago" }
    ],
    []
  )

  useEffect(() => {
    const stored = typeof window !== "undefined" ? window.localStorage.getItem(storageKey) : null
    const next = stored === "true"
    setCollapsed(next)
  }, [])

  useEffect(() => {
    if (typeof document === "undefined") return
    const width = collapsed ? "var(--sidebar-collapsed-width)" : "var(--sidebar-expanded-width)"
    document.documentElement.style.setProperty("--sidebar-width", width)
    if (typeof window !== "undefined") {
      window.localStorage.setItem(storageKey, String(collapsed))
    }
  }, [collapsed])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
      <aside
        className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:flex-col lg:border-r lg:border-[var(--stone)] lg:bg-[var(--paper)] lg:px-4 lg:py-6"
        style={{ width: "var(--sidebar-width)" }}
      >
        <div className="flex items-center gap-3 text-lg font-semibold">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--coral)]" />
          {!collapsed && "Civic Signal"}
        </div>

        <button
          type="button"
          onClick={() => setCollapsed((value) => !value)}
          className="mt-6 flex items-center justify-center rounded-full border border-[var(--stone)] p-2 text-ink-soft transition hover:bg-[var(--surface-muted)]"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>

        <nav className="mt-8 flex flex-1 flex-col gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex items-center gap-3 rounded-2xl border px-3 py-3 text-sm font-semibold transition ${
                isActive(item.href)
                  ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] shadow-[var(--shadow-soft)]"
                  : "border-transparent text-ink-soft hover:border-[var(--stone)] hover:bg-[var(--surface-muted)]"
              }`}
              title={item.label}
            >
              <item.icon size={18} className={isActive(item.href) ? "text-[var(--paper)]" : "text-ink-soft"} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          ))}
          <Link
            href="/"
            className={`group flex items-center gap-3 rounded-2xl border px-3 py-3 text-sm transition ${
              pathname === "/"
                ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                : "border-transparent text-ink-soft hover:border-[var(--stone)] hover:bg-[var(--surface-muted)]"
            }`}
            title="Back home"
          >
            <LayoutDashboard size={18} />
            {!collapsed && <span>Back home</span>}
          </Link>
        </nav>

        {!collapsed && (
          <div className="mt-6 rounded-3xl border border-[var(--stone)] bg-[var(--surface-muted)] p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.3em] text-ink-soft">Recent activity</p>
              <Activity size={14} className="text-ink-soft" />
            </div>
            <div className="mt-4 space-y-3">
              {recentActivity.map((item) => (
                <div key={item.label} className="rounded-2xl border border-[var(--stone)] bg-[var(--paper)] p-3">
                  <p className="text-sm font-semibold">{item.label}</p>
                  <p className="mt-1 text-xs text-ink-soft">{item.meta}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className={`mt-6 rounded-3xl border border-[var(--stone)] bg-[var(--surface-muted)] ${collapsed ? "p-3" : "p-4"}`}>
          <div className={collapsed ? "mb-3 flex justify-center" : "mb-4"}>
            <InstallPwaButton className={collapsed ? "px-3 py-2 text-[0.62rem]" : "w-full px-4 py-2 text-[0.62rem]"} />
          </div>
          <SignedOut>
            {!collapsed && <p className="text-xs uppercase tracking-[0.3em] text-ink-soft">Citizen access</p>}
            <SignInButton mode="modal">
              <button
                className={
                  collapsed
                    ? "mt-2 flex w-full items-center justify-center rounded-full bg-[var(--ink)] p-2 text-xs text-[var(--paper)]"
                    : "mt-4 w-full rounded-full bg-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.25em] text-[var(--paper)]"
                }
              >
                {collapsed ? "→" : "Sign in"}
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            {!collapsed && <p className="text-xs uppercase tracking-[0.3em] text-ink-soft">Signed in</p>}
            <div className={collapsed ? "mt-1 flex flex-col items-center gap-3" : "mt-3 flex items-center gap-3"}>
              <UserButton />
              {!collapsed && <span className="text-sm font-semibold">{displayName}</span>}
            </div>
            <SignOutButton>
              <button
                className={
                  collapsed
                    ? "mt-4 w-full rounded-full border border-[var(--ink)] p-2 text-xs"
                    : "mt-4 w-full rounded-full border border-[var(--ink)] px-4 py-2 text-xs uppercase tracking-[0.25em]"
                }
              >
                {collapsed ? <LogOut size={14} /> : "Log out"}
              </button>
            </SignOutButton>
          </SignedIn>
        </div>
      </aside>

      <div className="sticky top-0 z-40 border-b border-[var(--stone)] bg-[var(--paper)] backdrop-blur lg:hidden">
        <div className="page-shell-wide flex items-center justify-between py-4">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--coral)]" />
            Civic Signal
          </div>
          <div className="flex items-center gap-2">
            <InstallPwaButton />
            <SignedOut>
              <SignInButton mode="modal">
                <button className="rounded-full bg-[var(--ink)] px-3 py-2 text-xs uppercase tracking-[0.25em] text-[var(--paper)]">
                  Sign in
                </button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
        </div>
        <div className="page-shell-wide pb-3">
          <div className="flex items-center gap-2 overflow-x-auto">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] ${
                  isActive(item.href)
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                    : "border-[var(--stone)] bg-[var(--surface-muted)] text-ink-soft"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
