"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import {
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  MapPin,
  BarChart3,
  PieChart,
  Activity,
  UserCheck,
  AlertCircle,
  Calendar,
  Target,
  Zap,
  Building,
  ChevronRight,
  Filter,
  Download,
  RefreshCw,
  Eye
} from "lucide-react"

// Mock data for the dashboard
const overviewMetrics = [
  {
    title: "Total Issues",
    value: "1,247",
    change: "+12%",
    changeType: "increase",
    icon: AlertTriangle,
    description: "Active community reports"
  },
  {
    title: "Resolution Rate",
    value: "78%",
    change: "+5%",
    changeType: "increase",
    icon: CheckCircle,
    description: "Issues resolved this month"
  },
  {
    title: "Avg Response Time",
    value: "2.4 days",
    change: "-0.3 days",
    changeType: "decrease",
    icon: Clock,
    description: "Time to first response"
  },
  {
    title: "Community Engagement",
    value: "3,421",
    change: "+18%",
    changeType: "increase",
    icon: Users,
    description: "Active citizens this month"
  }
]

const priorityIssues = [
  {
    id: "ISS-2024-001",
    title: "Water Main Break - Downtown",
    category: "Utilities",
    ward: "Ward 3",
    status: "critical",
    priority: "critical",
    upvotes: 156,
    daysOpen: 2,
    assignedTo: "Water Department"
  },
  {
    id: "ISS-2024-002",
    title: "Traffic Signal Failure - Main & Oak",
    category: "Infrastructure",
    ward: "Ward 1",
    status: "high",
    priority: "high",
    upvotes: 89,
    daysOpen: 1,
    assignedTo: "Traffic Engineering"
  },
  {
    id: "ISS-2024-003",
    title: "Illegal Dumping - Riverside Park",
    category: "Environment",
    ward: "Ward 4",
    status: "high",
    priority: "high",
    upvotes: 67,
    daysOpen: 3,
    assignedTo: "Environmental Services"
  },
  {
    id: "ISS-2024-004",
    title: "Pothole Cluster - Industrial District",
    category: "Infrastructure",
    ward: "Ward 2",
    status: "medium",
    priority: "medium",
    upvotes: 45,
    daysOpen: 5,
    assignedTo: "Public Works"
  },
  {
    id: "ISS-2024-005",
    title: "Street Light Outage - Residential Area",
    category: "Infrastructure",
    ward: "Ward 5",
    status: "medium",
    priority: "medium",
    upvotes: 34,
    daysOpen: 7,
    assignedTo: "Public Works"
  },
  {
    id: "ISS-2024-006",
    title: "Noise Complaint - Construction Site",
    category: "Environment",
    ward: "Ward 3",
    status: "low",
    priority: "low",
    upvotes: 23,
    daysOpen: 4,
    assignedTo: "Code Enforcement"
  },
  {
    id: "ISS-2024-007",
    title: "Sidewalk Repair - School Zone",
    category: "Infrastructure",
    ward: "Ward 1",
    status: "medium",
    priority: "medium",
    upvotes: 28,
    daysOpen: 6,
    assignedTo: "Public Works"
  },
  {
    id: "ISS-2024-008",
    title: "Graffiti Removal - Community Center",
    category: "Public Safety",
    ward: "Ward 4",
    status: "low",
    priority: "low",
    upvotes: 19,
    daysOpen: 8,
    assignedTo: "Facilities Maintenance"
  }
]

const categoryAnalytics = [
  { category: "Infrastructure", total: 423, resolved: 312, percentage: 74 },
  { category: "Utilities", total: 198, resolved: 156, percentage: 79 },
  { category: "Environment", total: 167, resolved: 134, percentage: 80 },
  { category: "Public Safety", total: 145, resolved: 98, percentage: 68 },
  { category: "Other", total: 89, resolved: 67, percentage: 75 }
]

const wardAnalytics = [
  { ward: "Ward 1", issues: 234, resolved: 187, population: 15420 },
  { ward: "Ward 2", issues: 198, resolved: 156, population: 12890 },
  { ward: "Ward 3", issues: 267, resolved: 201, population: 18750 },
  { ward: "Ward 4", issues: 189, resolved: 145, population: 16230 },
  { ward: "Ward 5", issues: 156, resolved: 124, population: 14350 }
]

const statusConfig = {
  critical: { 
    label: "Critical", 
    color: "bg-destructive/10 text-destructive border border-destructive/20",
    icon: AlertCircle
  },
  high: { 
    label: "High", 
    color: "bg-warning/10 text-warning-foreground border border-warning/20",
    icon: AlertTriangle
  },
  medium: { 
    label: "Medium", 
    color: "bg-info/10 text-info-foreground border border-info/20",
    icon: Clock
  },
  low: { 
    label: "Low", 
    color: "bg-success/10 text-success-foreground border border-success/20",
    icon: CheckCircle
  }
}

const wards = [
  "All Wards",
  "Ward 1",
  "Ward 2",
  "Ward 3",
  "Ward 4",
  "Ward 5"
]

export default function OfficialDashboardPage() {
  const [selectedWard, setSelectedWard] = useState("All Wards")
  const [timeRange, setTimeRange] = useState("30d")

  const filteredIssues = selectedWard === "All Wards"
    ? priorityIssues
    : priorityIssues.filter(issue => issue.ward === selectedWard)

  const filteredCategoryAnalytics = categoryAnalytics.map(cat => ({
    ...cat,
    total: Math.floor(cat.total * (selectedWard === "All Wards" ? 1 : 0.8)),
    resolved: Math.floor(cat.resolved * (selectedWard === "All Wards" ? 1 : 0.8))
  })).map(cat => ({
    ...cat,
    percentage: Math.round((cat.resolved / cat.total) * 100)
  }))

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl space-y-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Official Dashboard</h1>
              <p className="text-muted-foreground mt-1">Government analytics and issue management overview</p>
            </div>

            <div className="flex items-center gap-4">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="90d">Last 90 days</SelectItem>
                  <SelectItem value="1y">Last year</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>

              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {/* Ward Selector */}
        <div className="mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">Filter by Ward:</span>
                </div>
                <Select value={selectedWard} onValueChange={setSelectedWard}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {wards.map((ward) => (
                      <SelectItem key={ward} value={ward}>
                        {ward}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {selectedWard !== "All Wards" && (
                  <Badge variant="outline" className="ml-2">
                    {wardAnalytics.find(w => w.ward === selectedWard)?.population.toLocaleString()} residents
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Overview Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {overviewMetrics.map((metric, index) => {
            const Icon = metric.icon
            return (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                      <p className="text-3xl font-bold mt-1">{metric.value}</p>
                      <p className="text-xs text-muted-foreground mt-1">{metric.description}</p>
                    </div>
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center">
                    <span className={`text-sm font-medium ${
                      metric.changeType === 'increase' ? 'text-green-600' : 'text-destructive'
                    }`}>
                      {metric.change}
                    </span>
                    <span className="text-sm text-muted-foreground ml-2">vs last period</span>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Issue Trends Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Issue Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-muted/20 rounded-lg border border-border/50 flex items-center justify-center">
                <div className="text-center p-4">
                  <BarChart3 className="h-12 w-12 text-muted-foreground/40 mx-auto mb-4" />
                  <p className="font-medium">Issue Volume by Category</p>
                  <p className="text-sm text-muted-foreground mt-1">Bar chart visualization</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Resolution Rate Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Resolution Analytics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <PieChart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 font-medium">Resolution Rate by Category</p>
                  <p className="text-sm text-gray-500 mt-1">Pie chart visualization</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Priority Issues Table */}
          <Card className="lg:col-span-2">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                <span>Priority Issues</span>
                <Badge variant="secondary" className="ml-1">
                  {filteredIssues.length}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead className="font-semibold">Issue</TableHead>
                    <TableHead className="font-semibold">Category</TableHead>
                    <TableHead className="font-semibold">Ward</TableHead>
                    <TableHead className="font-semibold">Priority</TableHead>
                    <TableHead className="font-semibold">Upvotes</TableHead>
                    <TableHead className="font-semibold">Days Open</TableHead>
                    <TableHead className="font-semibold text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredIssues.slice(0, 10).map((issue) => {
                    const priority = issue.priority as keyof typeof statusConfig;
                    const { icon: PriorityIcon, ...status } = statusConfig[priority];
                    
                    return (
                      <TableRow key={issue.id} className="hover:bg-muted/50">
                        <TableCell className="py-3">
                          <div>
                            <div className="font-medium">{issue.title}</div>
                            <div className="text-sm text-muted-foreground">{issue.id}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs">
                            {issue.category}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">{issue.ward}</TableCell>
                        <TableCell>
                          <Badge className={`${status.color} text-xs flex items-center gap-1`}>
                            <PriorityIcon className="h-3 w-3" />
                            {status.label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <TrendingUp className="h-4 w-4 text-muted-foreground" />
                            <span>{issue.upvotes}</span>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{issue.daysOpen}</TableCell>
                        <TableCell>
                          <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-muted">
                              <Eye className="h-4 w-4" />
                              <span className="sr-only">View</span>
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-muted">
                              <UserCheck className="h-4 w-4" />
                              <span className="sr-only">Assign</span>
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Category Analytics */}
          <Card className="h-full">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                <span>Category Performance</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                {filteredCategoryAnalytics.map((category, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{category.category}</span>
                      <span className="text-muted-foreground">{category.percentage}% resolved</span>
                    </div>
                    <Progress value={category.percentage} className="h-2" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{category.resolved} of {category.total} resolved</span>
                      <span>{category.total - category.resolved} remaining</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button className="h-20 flex-col gap-2">
                <UserCheck className="h-6 w-6" />
                <span>Assign Issues</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <AlertCircle className="h-6 w-6" />
                <span>Escalate Critical</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <Activity className="h-6 w-6" />
                <span>Generate Report</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <Calendar className="h-6 w-6" />
                <span>Schedule Review</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}