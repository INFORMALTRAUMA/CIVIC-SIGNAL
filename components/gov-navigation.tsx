"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { SignOutButton, useUser, useClerk } from "@clerk/nextjs"
import { LayoutDashboard, BarChart2, AlertCircle, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ModeToggleWrapper } from "./client/mode-toggle-wrapper"
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog"

const navItems = [
  {
    name: "Dashboard",
    href: "/gov-portal/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Ward Analytics",
    href: "/gov-portal/ward-analytics",
    icon: BarChart2,
  },
  {
    name: "Reports",
    href: "/gov-portal/reports",
    icon: AlertCircle,
  },
]

export function GovNavigation() {
  const [showSignOutConfirm, setShowSignOutConfirm] = useState(false)
  const { isSignedIn } = useUser()
  const { signOut } = useClerk()
  const pathname = usePathname()

  const handleSignOut = async () => {
    try {
      await signOut()
      window.location.href = '/';
    } catch (error) {
      console.error('Error signing out:', error);
    } finally {
      setShowSignOutConfirm(false);
    }
  };

  const handleSignOutClick = () => {
    setShowSignOutConfirm(true);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="w-full max-w-[2000px] mx-auto flex h-16 items-center justify-between px-4">
        {/* Left side - Logo and Navigation */}
        <div className="flex items-center gap-8">
          <Link href="/gov-portal/dashboard" className="flex items-center">
            <span className="text-xl font-bold whitespace-nowrap">GOV PORTAL</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              
              return (
                <Button
                  key={item.href}
                  asChild
                  variant="ghost"
                  className={`flex items-center gap-2 ${isActive ? 'bg-accent' : ''}`}
                >
                  <Link href={item.href}>
                    <Icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                </Button>
              );
            })}
          </nav>
        </div>

        {/* Right side - Actions */}
        <div className="flex items-center gap-1 ml-auto">
          <ModeToggleWrapper />
          
          {isSignedIn && (
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9"
              onClick={handleSignOutClick}
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
              <span className="sr-only">Sign out</span>
            </Button>
          )}

          <ConfirmationDialog
            open={showSignOutConfirm}
            onOpenChange={setShowSignOutConfirm}
            title="Sign Out"
            description="Are you sure you want to sign out?"
            confirmText="Sign Out"
            onConfirm={handleSignOut}
          />
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden border-t">
        <div className="flex justify-around py-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            
            return (
              <Button
                key={`mobile-${item.href}`}
                asChild
                variant="ghost"
                size="sm"
                className={`flex-1 flex-col h-auto gap-1 ${isActive ? 'bg-accent' : ''}`}
              >
                <Link href={item.href}>
                  <Icon className="h-4 w-4" />
                  <span className="text-xs">{item.name}</span>
                </Link>
              </Button>
            );
          })}
        </div>
      </div>

      {/* Sign Out Confirmation Dialog */}
      <ConfirmationDialog
        open={showSignOutConfirm}
        onOpenChange={setShowSignOutConfirm}
        onConfirm={handleSignOut}
        title="Sign Out"
        description="Are you sure you want to sign out?"
        confirmText="Sign Out"
      />
    </header>
  )
}
