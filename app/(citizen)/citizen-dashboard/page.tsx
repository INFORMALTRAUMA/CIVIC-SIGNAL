"use client"

import { useUser, useClerk } from "@clerk/nextjs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Plus,
  MapPin,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Eye,
  ThumbsUp,
  MessageSquare,
  Settings,
  User2,
  List
} from "lucide-react"

export default function CitizenDashboard() {
  const { isLoaded, user } = useUser()
  const { openUserProfile } = useClerk()

  // Get user's full name or first name
  const getUserName = () => {
    if (!user) return 'there'
    return user.fullName || user.firstName || 'there'
  }

  // Add a button to view all issues
  const viewAllIssues = () => {
    window.location.href = '/issues';
  };

  // Get user's initials for the avatar
  const getUserInitials = () => {
    if (!user) return <User2 className="h-5 w-5" />
    
    if (user.firstName && user.lastName) {
      return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase()
    }
    if (user.firstName) {
      return user.firstName[0].toUpperCase()
    }
    if (user.username) {
      return user.username[0].toUpperCase()
    }
    return <User2 className="h-5 w-5" />
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                className="gap-2 ml-auto md:ml-0"
                onClick={viewAllIssues}
              >
                <List className="h-4 w-4" />
                View All Issues
              </Button>
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-32" />
              </div>
              <Skeleton className="h-9 w-24" />
            </div>
          </div>
          {/* Add more skeleton loaders for the rest of the content */}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <Avatar className="h-12 w-12 border">
                <AvatarImage src={user?.imageUrl} alt={user?.fullName || 'User'} />
                <AvatarFallback className="bg-primary/10 text-primary">
                  {getUserInitials()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-semibold text-foreground">
                  Welcome back, {getUserName()}
                </h1>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full sm:w-auto"
              onClick={() => openUserProfile()}
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Issues Reported</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground">+3 this month</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Issues Upvoted</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">156</div>
              <p className="text-xs text-muted-foreground">+12 this week</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Issues Resolved</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">18</div>
              <p className="text-xs text-muted-foreground">75% resolution rate</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Community Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">892</div>
              <Progress value={89} className="mt-2 h-2" />
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="activity" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-muted/50">
            <TabsTrigger value="activity" className="data-[state=active]:bg-background data-[state=active]:shadow-sm">
              Recent Activity
            </TabsTrigger>
            <TabsTrigger value="map" className="data-[state=active]:bg-background data-[state=active]:shadow-sm">
              Issue Map
            </TabsTrigger>
            <TabsTrigger value="trending" className="data-[state=active]:bg-background data-[state=active]:shadow-sm">
              Trending Issues
            </TabsTrigger>
          </TabsList>

          {/* Recent Activity Tab */}
          <TabsContent value="activity" className="space-y-6">
            <Card className="border">
              <CardHeader>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader className="bg-muted/50">
                      <TableRow>
                        <TableHead className="w-[140px]">Timestamp</TableHead>
                        <TableHead>Action</TableHead>
                        <TableHead>Issue</TableHead>
                        <TableHead className="w-[120px]">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow className="hover:bg-muted/50">
                        <TableCell className="text-sm text-muted-foreground">2 hours ago</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Plus className="h-4 w-4 text-primary" />
                            <span className="text-sm">Reported</span>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">Pothole on Main St</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs">
                            <Clock className="h-3 w-3 mr-1 text-amber-500" />
                            Pending
                          </Badge>
                        </TableCell>
                      </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="text-sm text-muted-foreground">4 hours ago</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <ThumbsUp className="h-4 w-4 text-green-500" />
                          <span className="text-sm">Upvoted</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">Broken streetlight</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">
                          <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                          Resolved
                        </Badge>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="text-sm text-muted-foreground">1 day ago</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <MessageSquare className="h-4 w-4 text-purple-500" />
                          <span className="text-sm">Commented</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">Park maintenance</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">
                          <AlertCircle className="h-3 w-3 mr-1 text-blue-500" />
                          In Progress
                        </Badge>
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/50">
                      <TableCell className="text-sm text-muted-foreground">2 days ago</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Eye className="h-4 w-4 text-amber-500" />
                          <span className="text-sm">Viewed</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">Traffic signal timing</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">
                          <Clock className="h-3 w-3 mr-1 text-amber-500" />
                          Under Review
                        </Badge>
                      </TableCell>
                    </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Issue Map Tab */}
          <TabsContent value="map" className="space-y-6">
            <Card className="border">
              <CardHeader>
                <CardTitle className="text-lg">Issue Map - Your Ward</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-muted/30 rounded-lg flex items-center justify-center border-2 border-dashed border-border">
                  <div className="text-center p-6">
                    <MapPin className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                    <p className="text-muted-foreground font-medium">Interactive Map Placeholder</p>
                    <p className="text-sm text-muted-foreground mt-1">Map integration coming soon</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold">12</div>
                    <div className="text-sm text-muted-foreground">Active Issues</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">8</div>
                    <div className="text-sm text-muted-foreground">Resolved This Month</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">95%</div>
                    <div className="text-sm text-muted-foreground">Response Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Trending Issues Tab */}
          <TabsContent value="trending" className="space-y-6">
            <Card className="border">
              <CardHeader>
                <CardTitle className="text-lg">Trending Issues in Your Area</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0"></div>
                      <div>
                        <h4 className="font-medium">Pothole repairs needed</h4>
                        <p className="text-sm text-muted-foreground">Main Street & 5th Avenue</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">47 upvotes</div>
                      <Badge variant="outline" className="text-xs mt-1 bg-amber-500/10 text-amber-500 border-amber-500/20">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        Trending
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full flex-shrink-0"></div>
                      <div>
                        <h4 className="font-medium">Streetlight maintenance</h4>
                        <p className="text-sm text-muted-foreground">Oak Avenue, blocks 200-300</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">32 upvotes</div>
                      <Badge variant="outline" className="text-xs mt-1">
                        <Clock className="h-3 w-3 mr-1 text-blue-500" />
                        In Progress
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                      <div>
                        <h4 className="font-medium">Park cleanup request</h4>
                        <p className="text-sm text-muted-foreground">Central Park, east side</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">28 upvotes</div>
                      <Badge variant="outline" className="text-xs mt-1 text-green-500 border-green-500/20">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Scheduled
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2 hover:bg-muted/50">
              <Plus className="h-6 w-6 text-primary" />
              <span className="text-sm">Report Issue</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2 hover:bg-muted/50">
              <MapPin className="h-6 w-6 text-blue-500" />
              <span className="text-sm">View Map</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2 hover:bg-muted/50">
              <TrendingUp className="h-6 w-6 text-amber-500" />
              <span className="text-sm">Browse Issues</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2 hover:bg-muted/50">
              <MessageSquare className="h-6 w-6 text-purple-500" />
              <span className="text-sm">Community</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}