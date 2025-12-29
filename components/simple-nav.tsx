"use client"

import Link from "next/link"
import { ModeToggleWrapper } from "./client/mode-toggle-wrapper"

export function SimpleNav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="w-full max-w-[2000px] mx-auto flex h-16 items-center justify-between px-4">
        {/* Left side - Logo */}
        <Link href="/" className="flex items-center">
          <span className="text-xl font-bold whitespace-nowrap">CIVIC SIGNAL</span>
        </Link>

        {/* Right side - Dark mode toggle */}
        <div className="flex items-center gap-2">
          <ModeToggleWrapper />
        </div>
      </div>
    </header>
  )
}
