import { Metadata } from 'next'
import { ClerkProvider } from "@clerk/nextjs"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Navigation } from '../components/navigation'
import { ThemeProvider } from '../components/theme-provider'

export const metadata: Metadata = {
  title: {
    default: 'CIVIC SIGNAL',
    template: '%s | CIVIC SIGNAL',
  },
  description: 'A civic issue reporting platform',
  icons: {
    icon: '/favicon.ico',
  },
}

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export default function RootLayout({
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
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      afterSignInUrl="/citizen-dashboard"
      afterSignUpUrl="/citizen-dashboard"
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
              <Navigation />
              <main className="flex-1">
                {children}
              </main>
            <footer className="border-t py-4 mt-8">
              <div className="container">
                <p className="text-center text-sm text-muted-foreground">
                  &copy; {new Date().getFullYear()} CIVIC SIGNAL. All rights reserved.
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
