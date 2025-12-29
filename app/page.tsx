import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { SignInButton, SignUpButton, SignedIn, SignedOut } from "@clerk/nextjs"
import {
  Shield,
  Users,
  BarChart3,
  Camera,
  CheckCircle,
  ArrowRight,
  Building2,
  Award,
  Clock,
  Target,
  LogIn,
  UserPlus,
  User
} from "lucide-react"
import { SimpleNav } from "@/components/simple-nav"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <SimpleNav />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-muted/20 to-background py-20 lg:py-32 flex-1">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Empowering Communities Through
              <span className="text-muted-foreground block">Transparent Governance</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Civic Signal bridges the gap between citizens and government with real-time issue tracking,
              transparent progress updates, and data-driven accountability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <SignedOut>
                <SignInButton mode="modal">
                  <Button size="lg" className="px-8 py-3">
                    Sign In
                    <LogIn className="ml-2 h-4 w-4" />
                  </Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button size="lg" variant="outline" className="px-8 py-3">
                    Create Account
                    <UserPlus className="ml-2 h-4 w-4" />
                  </Button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <Button asChild size="lg" className="px-8 py-3">
                  <Link href="/citizen-dashboard">
                    Go to Dashboard
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </SignedIn>
            </div>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <Badge variant="outline" className="px-4 py-2">
                <Shield className="h-4 w-4 mr-2" />
                Secure & Private
              </Badge>
              <Badge variant="outline" className="px-4 py-2">
                <Clock className="h-4 w-4 mr-2" />
                Real-time Updates
              </Badge>
              <Badge variant="outline" className="px-4 py-2">
                <Users className="h-4 w-4 mr-2" />
                Community Driven
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 lg:py-24 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              The Challenge of Civic Engagement
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Traditional civic reporting systems are fragmented, slow, and lack transparency.
              Citizens struggle to report issues effectively, while government agencies face challenges
              in prioritizing and resolving community concerns efficiently.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="text-center">
                <div className="w-12 h-12 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="font-semibold mb-2">Delayed Response</h3>
                <p className="text-sm text-muted-foreground">Issues languish for weeks or months without updates</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="font-semibold mb-2">Lack of Accountability</h3>
                <p className="text-sm text-muted-foreground">No clear tracking or responsibility for resolution</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="font-semibold mb-2">Limited Participation</h3>
                <p className="text-sm text-muted-foreground">Complex systems discourage citizen engagement</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Benefits */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              A Modern Solution for Civic Engagement
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Civic Signal transforms civic reporting with technology that serves both citizens and government.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="w-10 h-10 bg-muted/50 rounded-lg flex items-center justify-center mb-3">
                  <Camera className="h-5 w-5 text-muted-foreground" />
                </div>
                <CardTitle className="text-lg">Easy Reporting</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Submit issues with photos, location data, and descriptions through an intuitive mobile interface.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="w-10 h-10 bg-muted/50 rounded-lg flex items-center justify-center mb-3">
                  <BarChart3 className="h-5 w-5 text-muted-foreground" />
                </div>
                <CardTitle className="text-lg">Real-time Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Monitor issue status with live updates, progress indicators, and automated notifications.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="w-10 h-10 bg-muted/50 rounded-lg flex items-center justify-center mb-3">
                  <Shield className="h-5 w-5 text-muted-foreground" />
                </div>
                <CardTitle className="text-lg text-slate-900 dark:text-white">Transparent Process</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Public dashboards show all reported issues with clear status updates and resolution timelines.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="w-10 h-10 bg-muted/50 rounded-lg flex items-center justify-center mb-3">
                  <Users className="h-5 w-5 text-muted-foreground" />
                </div>
                <CardTitle className="text-lg text-slate-900 dark:text-white">Community Focused</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Built with community input to address real needs and encourage widespread participation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Proven Results</h2>
            <p className="text-lg text-muted-foreground">
              Real impact through data-driven civic engagement.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="text-4xl md:text-5xl font-bold mb-3">85%</div>
                <Progress value={85} className="w-full mb-4" />
                <div className="text-lg font-semibold mb-1">Issues Resolved</div>
                <p className="text-sm text-muted-foreground">Within 30 days</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="text-4xl md:text-5xl font-bold mb-3">2.3</div>
                <div className="text-lg font-semibold mb-1">Days Average</div>
                <p className="text-sm text-muted-foreground">Response Time</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="text-4xl md:text-5xl font-bold mb-3">50K+</div>
                <div className="text-lg font-semibold mb-1">Active Users</div>
                <p className="text-sm text-muted-foreground">Community Members</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900 dark:text-white">
              How Civic Signal Works
            </h2>
            <p className="text-lg text-slate-600 dark:text-gray-300 max-w-2xl mx-auto">
              A streamlined process from issue reporting to resolution.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center relative">
                <div className="w-16 h-16 bg-slate-900 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  1
                </div>
                <div className="text-4xl font-bold">Report</div>
                <p className="text-muted-foreground mt-2">
                  Citizens submit issues with photos, location data, and detailed descriptions through our secure platform.
                </p>
                <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-slate-200 dark:bg-gray-800 -translate-x-8"></div>
              </div>

              <div className="text-center relative">
                <div className="w-16 h-16 bg-slate-900 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  2
                </div>
                <div className="text-4xl font-bold">Process</div>
                <p className="text-muted-foreground mt-2">
                  Government agencies review, prioritize, and assign issues with transparent status updates throughout.
                </p>
                <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-slate-200 dark:bg-gray-800 -translate-x-8"></div>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-slate-900 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  3
                </div>
                <div className="text-4xl font-bold">Resolve</div>
                <p className="text-muted-foreground mt-2">
                  Issues are resolved with documented solutions, and citizens receive confirmation and impact reports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Government Partners */}
      <section className="py-16 lg:py-24 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by Government Agencies</h2>
            <p className="text-lg text-muted-foreground">
              Civic Signal partners with municipalities and government agencies nationwide.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6 text-center">
                <Building2 className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
                <h3 className="font-semibold">City of Springfield</h3>
                <p className="text-sm text-muted-foreground">Population 150K+</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6 text-center">
                <Building2 className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
                <h3 className="font-semibold">County of Jefferson</h3>
                <p className="text-sm text-muted-foreground">Regional Government</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6 text-center">
                <Building2 className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
                <h3 className="font-semibold">State of Liberty</h3>
                <p className="text-sm text-muted-foreground">State-wide Platform</p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6 text-center">
                <Building2 className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
                <h3 className="font-semibold">Metro District</h3>
                <p className="text-sm text-muted-foreground">Urban Planning</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900 dark:text-white">
              Join the Movement for Better Communities
            </h2>
            <p className="text-lg text-slate-600 dark:text-gray-300 mb-8">
              Whether you're a citizen with a concern or a government official serving your community,
              Civic Signal provides the tools for transparent, effective civic engagement.
            </p>
            <div className="flex justify-center">
              <SignUpButton mode="modal">
                <Button size="lg" className="bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-gray-200 text-white px-8 py-3">
                  Start Reporting Issues
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </SignUpButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
