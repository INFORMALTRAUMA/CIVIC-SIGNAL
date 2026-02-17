"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { usePathname } from "next/navigation"
import { ClipboardList, LayoutDashboard, ChevronLeft, ChevronRight, Activity } from "lucide-react"
import OfficialAuthActions from "@/app/official/OfficialAuthActions"
import ThemeSwitcher from "@/app/components/ThemeSwitcher"
import InstallPwaButton from "@/app/components/InstallPwaButton"

const navItems = [
  { href: "/official", label: "Dashboard", icon: LayoutDashboard },
  { href: "/official", label: "Priority queue", icon: ClipboardList }
]

const storageKey = "civic-sidebar-collapsed"

export default function OfficialNav() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const recentActivity = useMemo(
    () => [
      { label: "Status updated", meta: "Signal #142 • 1h ago" },
      { label: "Resolution verified", meta: "Ward 3 • 3h ago" },
      { label: "New report escalated", meta: "Ward 8 • 6h ago" }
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
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--teal)]" />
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

        <p className="mt-6 text-xs uppercase tracking-[0.3em] text-ink-soft">Official</p>

        <nav className="mt-6 flex flex-1 flex-col gap-2">
          {navItems.map((item, index) => (
            <Link
              key={`${item.href}-${index}`}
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
          {!collapsed && <p className="text-xs uppercase tracking-[0.3em] text-ink-soft">Signed in</p>}
          <OfficialAuthActions compact={collapsed} />
        </div>

      </aside>

      <div className="hidden lg:fixed lg:bottom-6 lg:right-6 lg:z-40 lg:block">
        <ThemeSwitcher placement="inline" />
      </div>

      <div className="sticky top-0 z-40 border-b border-[var(--stone)] bg-[var(--paper)] backdrop-blur lg:hidden">
        <div className="page-shell-wide flex items-center justify-between py-4">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--teal)]" />
            Civic Signal
          </div>
          <div className="flex items-center gap-2">
            <InstallPwaButton />
            <ThemeSwitcher placement="inline" />
            <OfficialAuthActions />
          </div>
        </div>
        <div className="page-shell-wide pb-3">
          <div className="flex items-center gap-2 overflow-x-auto">
            {navItems.map((item, index) => (
              <Link
                key={`${item.href}-${index}`}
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
