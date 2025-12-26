"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Search,
  Filter,
  Grid3X3,
  List,
  Eye,
  Edit,
  Share,
  Plus,
  MapPin,
  Calendar,
  TrendingUp,
  AlertCircle
} from "lucide-react"

// Mock data for reports
const mockReports = [
  {
    id: "1",
    title: "Pothole on Main Street",
    category: "Infrastructure",
    status: "Resolved",
    priority: 85,
    upvotes: 12,
    location: "Downtown Ward 3",
    dateReported: "2024-12-20",
    lastUpdated: "2024-12-25",
    description: "Large pothole causing traffic hazards and vehicle damage."
  },
  {
    id: "2",
    title: "Broken Street Light",
    category: "Public Safety",
    status: "In Progress",
    priority: 72,
    upvotes: 8,
    location: "Residential Ward 7",
    dateReported: "2024-12-22",
    lastUpdated: "2024-12-24",
    description: "Street light has been out for 3 days, affecting visibility."
  },
  {
    id: "3",
    title: "Illegal Dumping in Park",
    category: "Environment",
    status: "Pending",
    priority: 45,
    upvotes: 15,
    location: "Central Park Ward 2",
    dateReported: "2024-12-26",
    lastUpdated: "2024-12-26",
    description: "Construction waste dumped illegally in public park area."
  },
  {
    id: "4",
    title: "Traffic Signal Malfunction",
    category: "Transportation",
    status: "Under Review",
    priority: 90,
    upvotes: 23,
    location: "Intersection Ward 5",
    dateReported: "2024-12-18",
    lastUpdated: "2024-12-23",
    description: "Traffic light stuck on red, causing major traffic congestion."
  },
  {
    id: "5",
    title: "Graffiti on Community Center",
    category: "Property",
    status: "Closed",
    priority: 30,
    upvotes: 5,
    location: "Community Ward 1",
    dateReported: "2024-12-15",
    lastUpdated: "2024-12-20",
    description: "Vandalism requiring cleanup and repainting."
  },
  {
    id: "6",
    title: "Flooding in Basement",
    category: "Infrastructure",
    status: "Resolved",
    priority: 78,
    upvotes: 9,
    location: "Residential Ward 4",
    dateReported: "2024-12-10",
    lastUpdated: "2024-12-19",
    description: "Recurring flooding issue in apartment building basement."
  }
]

const statusColors = {
  "Pending": "bg-yellow-100 text-yellow-800 border-yellow-200",
  "Under Review": "bg-blue-100 text-blue-800 border-blue-200",
  "In Progress": "bg-blue-100 text-blue-800 border-blue-200",
  "Resolved": "bg-green-100 text-green-800 border-green-200",
  "Closed": "bg-gray-100 text-gray-800 border-gray-200"
}

const statusTabs = [
  { value: "all", label: "All" },
  { value: "Pending", label: "Reported" },
  { value: "Under Review", label: "Under Review" },
  { value: "In Progress", label: "In Progress" },
  { value: "Resolved", label: "Resolved" },
  { value: "Closed", label: "Closed" }
]

export default function MyReportsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("newest")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [activeTab, setActiveTab] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)

  const itemsPerPage = 6

  // Filter and sort reports
  const filteredAndSortedReports = useMemo(() => {
    let filtered = mockReports

    // Filter by tab
    if (activeTab !== "all") {
      filtered = filtered.filter(report => report.status === activeTab)
    }

    // Filter by search
    if (searchQuery) {
      filtered = filtered.filter(report =>
        report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.dateReported).getTime() - new Date(a.dateReported).getTime()
        case "oldest":
          return new Date(a.dateReported).getTime() - new Date(b.dateReported).getTime()
        case "priority":
          return b.priority - a.priority
        default:
          return 0
      }
    })

    return filtered
  }, [mockReports, activeTab, searchQuery, sortBy])

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedReports.length / itemsPerPage)
  const paginatedReports = filteredAndSortedReports.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handleTabChange = (value: string) => {
    setActiveTab(value)
    setCurrentPage(1)
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    setCurrentPage(1)
  }

  const handleSortChange = (value: string) => {
    setSortBy(value)
    setCurrentPage(1)
  }

  const ReportCard = ({ report }: { report: typeof mockReports[0] }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg line-clamp-2">{report.title}</CardTitle>
          <Badge className={statusColors[report.status as keyof typeof statusColors]}>
            {report.status}
          </Badge>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Badge variant="outline">{report.category}</Badge>
          <div className="flex items-center gap-1">
            <TrendingUp className="h-3 w-3" />
            {report.priority}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-slate-600 line-clamp-2">{report.description}</p>
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {report.location}
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {new Date(report.dateReported).toLocaleDateString()}
          </div>
        </div>
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-slate-500">
            {report.upvotes} upvotes
          </span>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              <Eye className="h-3 w-3 mr-1" />
              View
            </Button>
            {report.status === "Pending" && (
              <Button size="sm" variant="outline">
                <Edit className="h-3 w-3 mr-1" />
                Edit
              </Button>
            )}
            <Button size="sm" variant="outline">
              <Share className="h-3 w-3 mr-1" />
              Share
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  const ReportTableRow = ({ report }: { report: typeof mockReports[0] }) => (
    <TableRow>
      <TableCell>
        <div>
          <div className="font-medium">{report.title}</div>
          <div className="text-sm text-slate-600 line-clamp-1">{report.description}</div>
        </div>
      </TableCell>
      <TableCell>
        <Badge variant="outline">{report.category}</Badge>
      </TableCell>
      <TableCell>
        <Badge className={statusColors[report.status as keyof typeof statusColors]}>
          {report.status}
        </Badge>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-1">
          <TrendingUp className="h-3 w-3" />
          {report.priority}
        </div>
      </TableCell>
      <TableCell>{report.upvotes}</TableCell>
      <TableCell className="text-sm text-slate-600">{report.location}</TableCell>
      <TableCell className="text-sm text-slate-600">
        {new Date(report.dateReported).toLocaleDateString()}
      </TableCell>
      <TableCell>
        <div className="flex gap-1">
          <Button size="sm" variant="outline">
            <Eye className="h-3 w-3" />
          </Button>
          {report.status === "Pending" && (
            <Button size="sm" variant="outline">
              <Edit className="h-3 w-3" />
            </Button>
          )}
          <Button size="sm" variant="outline">
            <Share className="h-3 w-3" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  )

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-12 w-full" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-64 w-full" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">My Reports</h1>
        <div className="flex items-center gap-6 text-sm text-foreground/80">
          <span>Total: {mockReports.length} reports</span>
          <span>Resolved: {mockReports.filter(r => r.status === "Resolved").length}</span>
          <span>In Progress: {mockReports.filter(r => r.status === "In Progress").length}</span>
        </div>
      </div>

      {/* Control Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search reports..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={sortBy} onValueChange={handleSortChange}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="oldest">Oldest First</SelectItem>
            <SelectItem value="priority">Priority Score</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("grid")}
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("list")}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Status Tabs */}
      <Tabs value={activeTab} onValueChange={handleTabChange} className="mb-6">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
          {statusTabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="text-xs">
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Content Area */}
        {statusTabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            {paginatedReports.length === 0 ? (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  No reports found matching your criteria. Try adjusting your search or filters.
                  <Button variant="link" className="p-0 ml-2 h-auto">
                    <Plus className="h-4 w-4 mr-1" />
                    Report New Issue
                  </Button>
                </AlertDescription>
              </Alert>
            ) : viewMode === "grid" ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedReports.map((report) => (
                  <ReportCard key={report.id} report={report} />
                ))}
              </div>
            ) : (
              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Upvotes</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedReports.map((report) => (
                      <ReportTableRow key={report.id} report={report} />
                    ))}
                  </TableBody>
                </Table>
              </Card>
            )}
          </TabsContent>
        ))}
      </Tabs>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-8">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <PaginationItem key={page}>
                  <PaginationLink
                    onClick={() => setCurrentPage(page)}
                    isActive={currentPage === page}
                    className="cursor-pointer"
                  >
                    {page}
                  </PaginationLink>
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  )
}