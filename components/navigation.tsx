"use client"

import { useState } from "react"
import Link from "next/link"
import { SignOutButton, useUser, useClerk } from "@clerk/nextjs"
import { LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ModeToggleWrapper } from "./client/mode-toggle-wrapper"
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog"

export function Navigation() {
  const [showSignOutConfirm, setShowSignOutConfirm] = useState(false)
  const { isSignedIn } = useUser()
  const { signOut } = useClerk()

  const handleSignOut = async () => {
    try {
      await signOut()
      window.location.href = '/';
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="h-16 flex items-center w-full">
        <div className="flex items-center flex-1">
          <Link href="/" className="font-bold text-xl pl-4 pr-6">
            CIVIC SIGNAL
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/citizen-dashboard" className="text-sm font-medium hover:underline">
              Home
            </Link>
            {isSignedIn && (
              <>
                <Link href="/report-issue" className="text-sm font-medium hover:underline">
                  Report Issue
                </Link>
                <Link href="/my-reports" className="text-sm font-medium hover:underline">
                  My Reports
                </Link>
              </>
            )}
          </nav>
        </div>
        <div className="flex items-center gap-1 pr-4">
          <ModeToggleWrapper />
          {isSignedIn && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9"
                onClick={() => setShowSignOutConfirm(true)}
              >
                <LogOut className="h-4 w-4" />
                <span className="sr-only">Sign out</span>
              </Button>
              <SignOutButton>
                <button className="hidden" />
              </SignOutButton>
            </>
          )}
        </div>

        <ConfirmationDialog
          open={showSignOutConfirm}
          onOpenChange={setShowSignOutConfirm}
          onConfirm={handleSignOut}
          title="Sign Out"
          description="Are you sure you want to sign out?"
          confirmText="Sign Out"
        />
      </div>
    </header>
  )
}
