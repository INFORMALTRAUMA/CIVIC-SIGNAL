"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import {
  AlertCircle,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  MapPin,
  Calendar,
  User,
  ThumbsUp,
  MessageSquare,
  Camera,
  FileText,
  ArrowLeft,
  Share,
  Flag,
  Phone,
  Mail,
  ExternalLink,
  ChevronRight,
  Building,
  AlertTriangle
} from "lucide-react"

// Mock issue data - in a real app, this would come from an API based on the ID
const mockIssue = {
  id: "ISS-2024-001",
  title: "Pothole on Main Street",
  description: "Large pothole causing traffic hazards near the intersection of Main and Oak streets. The pothole is approximately 3 feet wide and 6 inches deep, creating a significant safety risk for vehicles and cyclists. Multiple residents have reported near-misses and one minor accident has occurred. The area experiences heavy traffic during rush hours, making this a critical safety concern that requires immediate attention.",
  category: "Infrastructure",
  subcategory: "Road Conditions",
  status: "in_progress",
  priority: "high",
  upvotes: 24,
  createdAt: "2024-12-20",
  updatedAt: "2024-12-25",
  location: {
    address: "Main Street & Oak Street",
    city: "Springfield",
    zipCode: "62701",
    coordinates: { lat: 39.7817, lng: -89.6501 }
  },
  reporter: {
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "(555) 123-4567",
    avatar: null
  },
  assignedTo: {
    department: "Public Works Department",
    contact: "maintenance@springfield.gov",
    phone: "(555) 987-6543"
  },
  progress: {
    percentage: 65,
    stage: "Assessment & Planning",
    estimatedCompletion: "2024-12-30",
    lastUpdate: "2024-12-25"
  },
  media: [
    { id: 1, type: "image", url: "/placeholder-pothole-1.jpg", caption: "Main view of the pothole" },
    { id: 2, type: "image", url: "/placeholder-pothole-2.jpg", caption: "Close-up showing depth" },
    { id: 3, type: "image", url: "/placeholder-pothole-3.jpg", caption: "Traffic impact during rush hour" }
  ],
  timeline: [
    {
      id: 1,
      date: "2024-12-20",
      time: "09:15 AM",
      action: "Issue Reported",
      description: "Issue submitted by John Doe via Civic Signal platform",
      actor: "John Doe",
      type: "creation"
    },
    {
      id: 2,
      date: "2024-12-20",
      time: "02:30 PM",
      action: "Issue Acknowledged",
      description: "Public Works Department acknowledged receipt and began initial assessment",
      actor: "Public Works Dept",
      type: "acknowledgment"
    },
    {
      id: 3,
      date: "2024-12-21",
      time: "10:45 AM",
      action: "Site Inspection Scheduled",
      description: "Field inspection scheduled for December 22nd",
      actor: "Public Works Dept",
      type: "update"
    },
    {
      id: 4,
      date: "2024-12-22",
      time: "08:30 AM",
      action: "Site Inspection Completed",
      description: "Field assessment completed. Confirmed safety hazard and traffic impact.",
      actor: "Field Inspector",
      type: "inspection"
    },
    {
      id: 5,
      date: "2024-12-25",
      time: "03:15 PM",
      action: "Repair Planning",
      description: "Materials ordered and repair scheduled for December 28th. Traffic control plan developed.",
      actor: "Public Works Dept",
      type: "update"
    }
  ],
  comments: [
    {
      id: 1,
      author: {
        name: "Sarah Johnson",
        avatar: null,
        role: "Resident"
      },
      content: "This pothole has been getting worse for weeks. I saw a cyclist almost crash here yesterday. Please prioritize this repair!",
      timestamp: "2024-12-21 11:30 AM",
      upvotes: 8
    },
    {
      id: 2,
      author: {
        name: "Mike Chen",
        avatar: null,
        role: "Business Owner"
      },
      content: "As a business owner on this street, this is affecting our customers. We've had complaints about the road conditions. When can we expect this to be fixed?",
      timestamp: "2024-12-22 09:15 AM",
      upvotes: 5
    },
    {
      id: 3,
      author: {
        name: "Public Works Dept",
        avatar: null,
        role: "Government"
      },
      content: "Thank you for your patience. We've completed our assessment and confirmed this is a high-priority repair. Materials have been ordered and we expect to begin work by December 28th. We'll post traffic updates here.",
      timestamp: "2024-12-25 03:20 PM",
      upvotes: 0
    }
  ]
}

const statusConfig = {
  open: { 
    label: "Open", 
    color: "bg-destructive/10 text-destructive-foreground border border-destructive/20", 
    icon: AlertCircle 
  },
  in_progress: { 
    label: "In Progress", 
    color: "bg-warning/10 text-warning-foreground border border-warning/20", 
    icon: Clock 
  },
  resolved: { 
    label: "Resolved", 
    color: "bg-success/10 text-success-foreground border border-success/20", 
    icon: CheckCircle 
  },
  under_review: { 
    label: "Under Review", 
    color: "bg-info/10 text-info-foreground border border-info/20", 
    icon: Eye 
  },
  closed: { 
    label: "Closed", 
    color: "bg-muted/50 text-muted-foreground border border-muted-foreground/20", 
    icon: XCircle 
  }
}

const priorityConfig = {
  critical: { 
    label: "Critical", 
    color: "bg-destructive", 
    score: 5,
    textColor: "text-destructive-foreground"
  },
  high: { 
    label: "High", 
    color: "bg-orange-500/90", 
    score: 4,
    textColor: "text-orange-50"
  },
  medium: { 
    label: "Medium", 
    color: "bg-warning", 
    score: 3,
    textColor: "text-warning-foreground"
  },
  low: { 
    label: "Low", 
    color: "bg-success", 
    score: 2,
    textColor: "text-success-foreground"
  }
}

const timelineIcons = {
  creation: FileText,
  acknowledgment: CheckCircle,
  update: Clock,
  inspection: Eye,
  resolution: CheckCircle
}

const relatedIssues = [
  { id: "ISS-2024-015", title: "Multiple potholes on Oak Street", status: "open", upvotes: 12 },
  { id: "ISS-2024-023", title: "Street light out near Main & Oak", status: "resolved", upvotes: 8 },
  { id: "ISS-2024-034", title: "Traffic signal timing issues", status: "in_progress", upvotes: 15 }
]

export default function IssueDetailPage() {
  const params = useParams()
  const issueId = params.id as string
  const [newComment, setNewComment] = useState("")
  const [isSubmittingComment, setIsSubmittingComment] = useState(false)

  // In a real app, you'd fetch the issue data based on issueId
  const issue = mockIssue

  const handleUpvote = () => {
    // Handle upvote logic
    console.log("Upvoting issue:", issueId)
  }

  const handleCommentSubmit = async () => {
    if (!newComment.trim()) return

    setIsSubmittingComment(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setNewComment("")
    setIsSubmittingComment(false)
  }

  const StatusIcon = statusConfig[issue.status as keyof typeof statusConfig].icon

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Back Navigation */}
        <div className="mb-6">
          <Button variant="ghost" className="mb-4 text-foreground hover:bg-muted/50">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Issues
          </Button>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <Badge className={`${statusConfig[issue.status as keyof typeof statusConfig].color} border`}>
                  <StatusIcon className="h-3 w-3 mr-1.5" />
                  {statusConfig[issue.status as keyof typeof statusConfig].label}
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1.5 border-muted-foreground/30">
                  <div className={`w-2 h-2 rounded-full ${priorityConfig[issue.priority as keyof typeof priorityConfig].color}`} />
                  <span className="text-foreground">
                    Priority: {priorityConfig[issue.priority as keyof typeof priorityConfig].label}
                  </span>
                  <span className="text-muted-foreground">
                    ({priorityConfig[issue.priority as keyof typeof priorityConfig].score}/5)
                  </span>
                </Badge>
              </div>
              <h1 className="text-3xl font-bold tracking-tight mb-2">{issue.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5 bg-muted/30 px-2 py-1 rounded-md">
                  <FileText className="h-3.5 w-3.5" />
                  {issue.id}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  Reported {new Date(issue.createdAt).toLocaleDateString()}
                </span>
                <span className="flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5" />
                  {issue.reporter.name}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Share className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Flag className="h-4 w-4 mr-2" />
                Report
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Issue Description
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{issue.description}</p>
                <Separator className="my-4" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-muted-foreground">Category:</span>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="border-muted-foreground/30">
                        {issue.category}
                      </Badge>
                      <span className="text-muted-foreground">• {issue.subcategory}</span>
                    </div>
                  </div>
                  <div>
                    <span className="font-medium text-muted-foreground">Assigned To:</span>
                    <div className="flex items-center gap-2 mt-1">
                      <Building className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{issue.assignedTo.department}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Location Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Location Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">{issue.location.address}</p>
                      <p className="text-muted-foreground">{issue.location.city}, {issue.location.zipCode}</p>
                    </div>
                  </div>
                  <div className="bg-muted/30 rounded-lg p-4 border border-muted">
                    <p className="text-sm text-muted-foreground mb-2">Map View</p>
                    <div className="aspect-video bg-muted/50 rounded flex items-center justify-center">
                      <MapPin className="h-8 w-8 text-muted-foreground/50" />
                      <span className="ml-2 text-muted-foreground/70">Interactive Map</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Progress Tracking */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Resolution Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium">Current Stage: {issue.progress.stage}</span>
                      <span className="text-gray-600">{issue.progress.percentage}% Complete</span>
                    </div>
                    <Progress value={issue.progress.percentage} className="h-2" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-900">Estimated Completion:</span>
                      <p className="text-gray-700">{new Date(issue.progress.estimatedCompletion).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-900">Last Update:</span>
                      <p className="text-gray-700">{new Date(issue.progress.lastUpdate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Activity Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {issue.timeline.map((event, index) => {
                    const TimelineIcon = timelineIcons[event.type as keyof typeof timelineIcons]
                    return (
                      <div key={event.id} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <TimelineIcon className="h-4 w-4 text-primary" />
                          </div>
                          {index < issue.timeline.length - 1 && (
                            <div className="w-px h-8 bg-gray-200 mt-2" />
                          )}
                        </div>
                        <div className="flex-1 pb-4">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="font-medium text-foreground">{event.action}</span>
                            <span className="text-xs text-muted-foreground">
                              {event.date} at {event.time}
                            </span>
                          </div>
                          <p className="text-foreground/90 text-sm mb-2">{event.description}</p>
                          <p className="text-xs text-muted-foreground">by {event.actor}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Media Gallery */}
            {issue.media.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Camera className="h-5 w-5" />
                    Media & Documentation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {issue.media.map((item) => (
                      <div key={item.id} className="group cursor-pointer">
                        <div className="aspect-video bg-muted/50 rounded-lg flex items-center justify-center mb-2 group-hover:bg-muted/70 transition-colors">
                          <Camera className="h-8 w-8 text-muted-foreground/50" />
                        </div>
                        <p className="text-sm text-muted-foreground">{item.caption}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Comments Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Community Discussion ({issue.comments.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Add Comment */}
                <div className="space-y-4">
                  <Textarea
                    placeholder="Share your thoughts or updates about this issue..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="min-h-24"
                  />
                  <div className="flex justify-end">
                    <Button
                      onClick={handleCommentSubmit}
                      disabled={!newComment.trim() || isSubmittingComment}
                    >
                      {isSubmittingComment ? "Posting..." : "Post Comment"}
                    </Button>
                  </div>
                </div>

                <Separator />

                {/* Comments List */}
                <div className="space-y-4">
                  {issue.comments.map((comment) => (
                    <div key={comment.id} className="flex gap-4 group">
                      <Avatar className="w-8 h-8 border border-muted-foreground/20">
                        <AvatarImage src={comment.author.avatar || undefined} />
                        <AvatarFallback className="bg-muted/50">
                          {comment.author.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="font-medium text-foreground">{comment.author.name}</span>
                          <Badge variant="outline" className="text-xs h-5 border-muted-foreground/30">
                            {comment.author.role}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                        </div>
                        <p className="text-foreground/90 mb-2 text-sm">{comment.content}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <button className="flex items-center gap-1.5 hover:text-foreground transition-colors">
                            <ThumbsUp className="h-3.5 w-3.5" />
                            <span className="text-xs">{comment.upvotes}</span>
                          </button>
                          <button className="text-xs hover:text-foreground transition-colors">
                            Reply
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Right Column */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" onClick={handleUpvote}>
                  <ThumbsUp className="h-4 w-4 mr-2" />
                  Upvote ({issue.upvotes})
                </Button>
                <Button variant="outline" className="w-full">
                  <Share className="h-4 w-4 mr-2" />
                  Share Issue
                </Button>
                <Button variant="outline" className="w-full">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View on Map
                </Button>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Assigned Department</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Building className="h-4 w-4 text-gray-400" />
                      <span>{issue.assignedTo.department}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span>{issue.assignedTo.contact}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span>{issue.assignedTo.phone}</span>
                    </div>
                  </div>
                </div>
                <Separator />
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Reporter</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <span>{issue.reporter.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span>{issue.reporter.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span>{issue.reporter.phone}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Related Issues */}
            <Card>
              <CardHeader>
                <CardTitle>Related Issues</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {relatedIssues.map((relatedIssue) => {
                    const RelatedStatusIcon = statusConfig[relatedIssue.status as keyof typeof statusConfig].icon
                    return (
                      <div key={relatedIssue.id} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors border border-muted/50">
                        <RelatedStatusIcon className="h-4 w-4 text-muted-foreground mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground line-clamp-2">
                            {relatedIssue.title}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge 
                              variant="outline"
                              className={`${statusConfig[relatedIssue.status as keyof typeof statusConfig].color} text-xs h-5`}
                            >
                              {statusConfig[relatedIssue.status as keyof typeof statusConfig].label}
                            </Badge>
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <ThumbsUp className="h-3 w-3" />
                              {relatedIssue.upvotes}
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Issue Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>Issue Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Community Upvotes</span>
                    <span className="font-medium text-foreground">{issue.upvotes}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Days Open</span>
                    <span className="font-medium text-foreground">
                      {Math.floor((new Date().getTime() - new Date(issue.createdAt).getTime()) / (1000 * 60 * 60 * 24))}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Comments</span>
                    <span className="font-medium text-foreground">{issue.comments.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Priority Score</span>
                    <span className={`font-medium ${priorityConfig[issue.priority as keyof typeof priorityConfig].textColor} px-2 py-0.5 rounded-full text-xs`}>
                      {priorityConfig[issue.priority as keyof typeof priorityConfig].score}/5
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}