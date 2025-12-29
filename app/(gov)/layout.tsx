import { Metadata } from 'next'
import { ClerkProvider } from "@clerk/nextjs"
import { Geist, Geist_Mono } from "next/font/google"
import "../globals.css"
import { GovNavigation } from '@/components/gov-navigation'
import { ThemeProvider } from '@/components/theme-provider'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: 'Government Portal | CIVIC SIGNAL',
  description: 'Government portal for CIVIC SIGNAL',
}

export default function GovLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider 
      appearance={{
        elements: {
          formButtonPrimary: "bg-slate-900 hover:bg-slate-700 text-sm normal-case",
        },
      }}
      signInUrl="/gov-auth/login/[[...sign-in]]"
      signUpUrl="/gov-auth/register/[[...sign-up]]"
      afterSignInUrl="/gov-dashboard"
      afterSignUpUrl="/gov-dashboard"
    >
      <html lang="en" suppressHydrationWarning className={geistSans.variable}>
        <body className={`antialiased bg-background text-foreground min-h-screen ${geistMono.variable}`}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div className="flex flex-col min-h-screen">
              <GovNavigation />
              <main className="flex-1">
                {children}
              </main>
              <footer className="border-t py-4 mt-8">
                <div className="container">
                  <p className="text-center text-sm text-muted-foreground">
                    &copy; {new Date().getFullYear()} CIVIC SIGNAL Government Portal. All rights reserved.
                  </p>
                </div>
              </footer>
            </div>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  )
}
