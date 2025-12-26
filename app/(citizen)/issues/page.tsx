"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {
  Search,
  Filter,
  Eye,
  ThumbsUp,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  CheckCircle,
  Clock,
  XCircle,
  MapPin,
  Calendar,
  User
} from "lucide-react"

// Mock data for demonstration
const mockIssues = [
  {
    id: "ISS-2024-001",
    title: "Pothole on Main Street",
    description: "Large pothole causing traffic hazards near the intersection of Main and Oak streets.",
    category: "Infrastructure",
    subcategory: "Road Conditions",
    status: "open",
    priority: "high",
    upvotes: 24,
    createdAt: "2024-12-20",
    updatedAt: "2024-12-25",
    location: "Main St & Oak St, Springfield",
    reporter: "John Doe",
    assignedTo: "Public Works Dept"
  },
  {
    id: "ISS-2024-002",
    title: "Broken Street Light",
    description: "Street light at 123 Elm Street has been out for 3 weeks.",
    category: "Infrastructure",
    subcategory: "Street Lights",
    status: "in_progress",
    priority: "medium",
    upvotes: 12,
    createdAt: "2024-12-18",
    updatedAt: "2024-12-24",
    location: "123 Elm St, Springfield",
    reporter: "Jane Smith",
    assignedTo: "Public Works Dept"
  },
  {
    id: "ISS-2024-003",
    title: "Illegal Dumping in Park",
    description: "Construction debris dumped illegally in Riverside Park.",
    category: "Environment",
    subcategory: "Illegal Dumping",
    status: "resolved",
    priority: "medium",
    upvotes: 8,
    createdAt: "2024-12-15",
    updatedAt: "2024-12-22",
    location: "Riverside Park, Springfield",
    reporter: "Mike Johnson",
    assignedTo: "Environmental Services"
  },
  {
    id: "ISS-2024-004",
    title: "Traffic Signal Malfunction",
    description: "Traffic light at 5th and Pine is stuck on red in all directions.",
    category: "Infrastructure",
    subcategory: "Traffic Signs",
    status: "open",
    priority: "critical",
    upvotes: 31,
    createdAt: "2024-12-22",
    updatedAt: "2024-12-26",
    location: "5th St & Pine St, Springfield",
    reporter: "Sarah Wilson",
    assignedTo: "Traffic Engineering"
  },
  {
    id: "ISS-2024-005",
    title: "Overgrown Vegetation Blocking Sidewalk",
    description: "Bushes and trees blocking pedestrian access on Maple Avenue.",
    category: "Infrastructure",
    subcategory: "Sidewalks",
    status: "in_progress",
    priority: "low",
    upvotes: 6,
    createdAt: "2024-12-19",
    updatedAt: "2024-12-23",
    location: "Maple Ave, Springfield",
    reporter: "Robert Brown",
    assignedTo: "Parks & Recreation"
  },
  {
    id: "ISS-2024-006",
    title: "Water Main Break",
    description: "Water main break causing flooding on Cedar Street.",
    category: "Utilities",
    subcategory: "Water",
    status: "resolved",
    priority: "critical",
    upvotes: 45,
    createdAt: "2024-12-21",
    updatedAt: "2024-12-24",
    location: "Cedar St, Springfield",
    reporter: "Lisa Davis",
    assignedTo: "Water Department"
  },
  {
    id: "ISS-2024-007",
    title: "Graffiti on Community Center",
    description: "Vandalism on the exterior walls of the downtown community center.",
    category: "Public Safety",
    subcategory: "Crime",
    status: "open",
    priority: "medium",
    upvotes: 15,
    createdAt: "2024-12-23",
    updatedAt: "2024-12-26",
    location: "Downtown Community Center, Springfield",
    reporter: "Tom Anderson",
    assignedTo: "Police Department"
  },
  {
    id: "ISS-2024-008",
    title: "Noise Complaint - Late Night Construction",
    description: "Construction work continuing past permitted hours causing disturbance.",
    category: "Environment",
    subcategory: "Noise",
    status: "under_review",
    priority: "medium",
    upvotes: 9,
    createdAt: "2024-12-24",
    updatedAt: "2024-12-26",
    location: "456 Oak St, Springfield",
    reporter: "Emily Chen",
    assignedTo: "Code Enforcement"
  }
]

// Make sure these match exactly with the values in your mock data
const statusConfig = {
  open: { label: "Open", color: "bg-destructive/10 text-destructive", icon: AlertCircle },
  in_progress: { label: "In Progress", color: "bg-warning/10 text-warning-foreground", icon: Clock },
  resolved: { label: "Resolved", color: "bg-success/10 text-success-foreground", icon: CheckCircle },
  under_review: { label: "Under Review", color: "bg-info/10 text-info-foreground", icon: Eye },
  closed: { label: "Closed", color: "bg-muted text-muted-foreground", icon: XCircle }
} as const;

// Make sure these match exactly with the values in your mock data
const priorityConfig = {
  high: { label: "High", color: "bg-destructive" },
  medium: { label: "Medium", color: "bg-warning" },
  low: { label: "Low", color: "bg-success" },
  none: { label: "None", color: "bg-muted-foreground" }
} as const;

// Type safety for status and priority values
type Status = keyof typeof statusConfig;
type Priority = keyof typeof priorityConfig;

const categories = ["Infrastructure", "Public Safety", "Environment", "Transportation", "Sanitation", "Other"]

export default function IssuesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedPriorities, setSelectedPriorities] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("newest")
  const [currentPage, setCurrentPage] = useState(1)
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const itemsPerPage = 10

  // Filter and search logic
  const filteredIssues = useMemo(() => {
    return mockIssues.filter(issue => {
      const matchesSearch = issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         issue.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         issue.location.toLowerCase().includes(searchQuery.toLowerCase())

      // Safely get status with fallback to 'open' if invalid
      const status = Object.keys(statusConfig).includes(issue.status) 
        ? issue.status as Status 
        : 'open' as const;

      // Safely get priority with fallback to 'none' if invalid
      const priority = Object.keys(priorityConfig).includes(issue.priority)
        ? issue.priority as Priority
        : 'none' as const;
      
      const matchesStatus = selectedStatuses.length === 0 || selectedStatuses.includes(status);
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(issue.category);
      const matchesPriority = selectedPriorities.length === 0 || selectedPriorities.includes(priority);

      return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
    }).sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case "oldest":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        case "most_upvotes":
          return b.upvotes - a.upvotes
        case "least_upvotes":
          return a.upvotes - b.upvotes
        default:
          return 0
      }
    })
  }, [searchQuery, selectedStatuses, selectedCategories, selectedPriorities, sortBy])

  // Pagination logic
  const totalPages = Math.ceil(filteredIssues.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedIssues = filteredIssues.slice(startIndex, startIndex + itemsPerPage)

  const handleStatusChange = (status: string, checked: boolean) => {
    setSelectedStatuses(prev =>
      checked ? [...prev, status] : prev.filter(s => s !== status)
    )
  }

  const handleCategoryChange = (category: string, checked: boolean) => {
    setSelectedCategories(prev =>
      checked ? [...prev, category] : prev.filter(c => c !== category)
    )
  }

  const handlePriorityChange = (priority: string, checked: boolean) => {
    setSelectedPriorities(prev =>
      checked ? [...prev, priority] : prev.filter(p => p !== priority)
    )
  }

  const clearFilters = () => {
    setSelectedStatuses([])
    setSelectedCategories([])
    setSelectedPriorities([])
    setSearchQuery("")
    setCurrentPage(1)
  }

  const FilterSidebar = () => (
    <Card className="h-fit border">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Filter className="h-4 w-4" />
          Filters
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Status Filter */}
        <div>
          <h4 className="font-medium text-sm mb-3">Status</h4>
          <div className="space-y-2">
            {Object.entries(statusConfig).map(([key, config]) => (
              <div key={key} className="flex items-center space-x-2">
                <Checkbox
                  id={`status-${key}`}
                  checked={selectedStatuses.includes(key)}
                  onCheckedChange={(checked) => handleStatusChange(key, checked as boolean)}
                />
                <label htmlFor={`status-${key}`} className="text-sm flex items-center gap-2">
                  <config.icon className={`h-3 w-3 ${config.color.split(' ')[1]}`} />
                  {config.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div>
          <h4 className="font-medium text-sm mb-3">Category</h4>
          <div className="space-y-2">
            {categories.map((category) => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox
                  id={`category-${category}`}
                  checked={selectedCategories.includes(category)}
                  onCheckedChange={(checked) => handleCategoryChange(category, checked as boolean)}
                />
                <label htmlFor={`category-${category}`} className="text-sm">
                  {category}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Filter */}
        <div>
          <h4 className="font-medium text-sm mb-3">Priority</h4>
          <div className="space-y-2">
            {Object.entries(priorityConfig).map(([key, config]) => (
              <div key={key} className="flex items-center space-x-2">
                <Checkbox
                  id={`priority-${key}`}
                  checked={selectedPriorities.includes(key)}
                  onCheckedChange={(checked) => handlePriorityChange(key, checked as boolean)}
                />
                <label htmlFor={`priority-${key}`} className="text-sm flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${config.color}`} />
                  {config.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Clear Filters */}
        <Button
          variant="outline"
          onClick={clearFilters}
          className="w-full"
          disabled={selectedStatuses.length === 0 && selectedCategories.length === 0 && selectedPriorities.length === 0 && !searchQuery}
        >
          Clear All Filters
        </Button>
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Community Issues</h1>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search issues..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                  <SelectItem value="most_upvotes">Most Upvotes</SelectItem>
                  <SelectItem value="least_upvotes">Least Upvotes</SelectItem>
                </SelectContent>
              </Select>

              {/* Mobile Filter Toggle */}
              <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden">
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <FilterSidebar />
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <FilterSidebar />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Summary */}
            <div className="mb-4 text-sm text-muted-foreground">
              Showing {paginatedIssues.length} of {filteredIssues.length} issues
            </div>

            {/* Issues Table */}
            <Card className="border">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-16">#</TableHead>
                      <TableHead>Issue</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead className="text-center">Upvotes</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedIssues.length > 0 ? (
                      paginatedIssues.map((issue) => {
                        // Safely get status and priority with fallbacks
                        const status = Object.keys(statusConfig).includes(issue.status)
                          ? issue.status as Status
                          : 'open' as const;
                        const priority = Object.keys(priorityConfig).includes(issue.priority)
                          ? issue.priority as Priority
                          : 'none' as const;
                        
                        const statusInfo = statusConfig[status];
                        const priorityInfo = priorityConfig[priority];
                        const StatusIcon = statusInfo.icon;
                        
                        return (
                          <TableRow key={issue.id} className="hover:bg-accent/50">
                            <TableCell className="font-mono text-sm text-muted-foreground">
                              {issue.id}
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="font-medium line-clamp-1">
                                  {issue.title}
                                </div>
                                <div className="text-sm text-muted-foreground line-clamp-1">
                                  {issue.description}
                                </div>
                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                  <MapPin className="h-3 w-3" />
                                  {issue.location}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <Badge variant="outline" className="text-xs">
                                  {issue.category}
                                </Badge>
                                <div className="text-xs text-muted-foreground">
                                  {issue.subcategory}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge className={`${statusInfo.color} text-xs`}>
                                <StatusIcon className="h-3 w-3 mr-1" />
                                {statusInfo.label}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${priorityInfo.color}`} />
                                <span className="text-sm capitalize">{priorityInfo.label}</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-center">
                              <div className="flex items-center justify-center gap-1">
                                <ThumbsUp className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium">{issue.upvotes}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="text-sm">
                                  <Calendar className="h-3 w-3 inline mr-1 text-muted-foreground" />
                                  {new Date(issue.createdAt).toLocaleDateString()}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  Updated: {new Date(issue.updatedAt).toLocaleDateString()}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex items-center justify-end gap-2">
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-accent">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-primary hover:text-primary/80 hover:bg-accent">
                                  <ThumbsUp className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        )
                      })
                    ) : (
                      <TableRow>
                        <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                          No issues found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6 flex justify-center">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        className={`${currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer hover:bg-accent"}`}
                      />
                    </PaginationItem>

                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      const pageNumber = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i
                      return (
                        <PaginationItem key={pageNumber}>
                          <PaginationLink
                            onClick={() => setCurrentPage(pageNumber)}
                            isActive={currentPage === pageNumber}
                            className="cursor-pointer"
                          >
                            {pageNumber}
                          </PaginationLink>
                        </PaginationItem>
                      )
                    })}

                    {totalPages > 5 && currentPage < totalPages - 2 && (
                      <PaginationItem>
                        <PaginationEllipsis className="text-muted-foreground" />
                      </PaginationItem>
                    )}

                    <PaginationItem>
                      <PaginationNext
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        className={`${currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer hover:bg-accent"}`}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}

            {/* Empty State */}
            {filteredIssues.length === 0 && (
              <Card className="mt-6 border">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <AlertCircle className="h-12 w-12 text-muted-foreground/50 mb-4" />
                  <h3 className="text-lg font-medium mb-2">No issues found</h3>
                  <p className="text-muted-foreground text-center mb-4">
                    {searchQuery || selectedStatuses.length > 0 || selectedCategories.length > 0 || selectedPriorities.length > 0
                      ? "Try adjusting your search or filter criteria."
                      : "No issues have been reported yet."}
                  </p>
                  {(searchQuery || selectedStatuses.length > 0 || selectedCategories.length > 0 || selectedPriorities.length > 0) && (
                    <Button variant="outline" onClick={clearFilters}>
                      Clear Filters
                    </Button>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}