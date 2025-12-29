import { Button } from "@/components/ui/button"
import { SignInButton } from "@clerk/nextjs"
import Link from "next/link"
import { SimpleNav } from "@/components/simple-nav"

export default function GovernmentLanding() {
  return (
    <div className="min-h-screen flex flex-col">
      <SimpleNav />
      <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-background to-muted/20 p-4">
        <div className="text-center space-y-8 max-w-2xl">
          <h1 className="text-5xl font-bold tracking-tight">CIVIC SIGNAL</h1>
          <p className="text-xl text-muted-foreground">
            Government Portal - Access your dashboard to manage and analyze civic issues
          </p>
          <div className="pt-4">
            <SignInButton mode="modal" fallbackRedirectUrl="/gov-portal/dashboard">
              <Button size="lg" className="px-8 py-6 text-lg">
                Government Sign In
              </Button>
            </SignInButton>
          </div>
        </div>
      </div>
    </div>
  )
}
