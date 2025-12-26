"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Slider } from "@/components/ui/slider"
import { Steps } from "@/components/ui/steps"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Badge } from "@/components/ui/badge"
import {
  MapPin,
  Camera,
  Upload,
  CheckCircle,
  AlertTriangle,
  Info,
  ArrowLeft,
  ArrowRight,
  Send
} from "lucide-react"

const issueSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters").max(100, "Title must be less than 100 characters"),
  description: z.string().min(20, "Description must be at least 20 characters").max(1000, "Description must be less than 1000 characters"),
  category: z.string().min(1, "Please select a category"),
  subcategory: z.string().optional(),
  severity: z.number().min(1).max(5),
  address: z.string().min(5, "Please provide a valid address"),
  city: z.string().min(2, "Please provide a city"),
  zipCode: z.string().regex(/^\d{5}(-\d{4})?$/, "Please provide a valid ZIP code"),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
})

type IssueFormData = z.infer<typeof issueSchema>

const steps = [
  { id: "details", title: "Details", description: "Basic information" },
  { id: "category", title: "Category", description: "Issue type" },
  { id: "location", title: "Location", description: "Where it occurred" },
  { id: "media", title: "Media", description: "Photos & files" },
  { id: "review", title: "Review", description: "Confirm submission" },
]

const categories = {
  infrastructure: {
    name: "Infrastructure",
    subcategories: ["Potholes", "Street Lights", "Traffic Signs", "Sidewalks", "Road Conditions"]
  },
  environment: {
    name: "Environment",
    subcategories: ["Illegal Dumping", "Tree Issues", "Water Pollution", "Air Quality", "Noise"]
  },
  public_safety: {
    name: "Public Safety",
    subcategories: ["Crime", "Fire Hazards", "Building Safety", "Traffic Safety", "Emergency Services"]
  },
  utilities: {
    name: "Utilities",
    subcategories: ["Water", "Sewer", "Electricity", "Gas", "Internet/Cable"]
  },
  other: {
    name: "Other",
    subcategories: ["General Complaint", "Suggestion", "Question"]
  }
}

export default function ReportIssuePage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Type assertion to handle Zod v2 to v3 compatibility
  const form = useForm<z.infer<typeof issueSchema>>({
    // @ts-ignore - Temporary workaround for Zod version mismatch
    resolver: zodResolver(issueSchema as any),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      subcategory: "",
      severity: 3,
      address: "",
      city: "",
      zipCode: "",
      latitude: undefined,
      longitude: undefined,
    },
  })

  const selectedCategory = form.watch("category")

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setUploadedFiles(prev => [...prev, ...files])
  }

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const nextStep = async () => {
    const fieldsToValidate = getFieldsForStep(currentStep)
    const isValid = await form.trigger(fieldsToValidate)
    if (isValid) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1))
    }
  }

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0))
  }

  const getFieldsForStep = (step: number): (keyof IssueFormData)[] => {
    switch (step) {
      case 0: return ["title", "description"]
      case 1: return ["category", "subcategory", "severity"]
      case 2: return ["address", "city", "zipCode"]
      default: return []
    }
  }

  const onSubmit = async (data: IssueFormData) => {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    console.log("Submitting issue:", { ...data, files: uploadedFiles })
    setIsSubmitting(false)
    // Handle success/error states
  }

  const severityLabels = ["Minor", "Low", "Medium", "High", "Critical"]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Report a Civic Issue</h1>
          <p className="text-muted-foreground">Help improve your community by reporting issues that need attention.</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <Steps steps={steps} currentStep={currentStep} />
        </div>

        {/* Form */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Step 1: Details */}
            {currentStep === 0 && (
              <Card className="border border-muted">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Info className="h-5 w-5 text-muted-foreground" />
                    Issue Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Alert className="bg-muted/30">
                    <Info className="h-4 w-4 text-muted-foreground" />
                    <AlertDescription className="text-muted-foreground">
                      Provide clear, specific details about the issue to help us understand and address it effectively.
                    </AlertDescription>
                  </Alert>

                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Issue Title <span className="text-destructive">*</span></FormLabel>
                        <FormControl>
                          <Input placeholder="Brief description of the issue" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description <span className="text-destructive">*</span></FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Provide detailed information about the issue, including when it occurs, how it affects the community, and any other relevant details."
                            className="min-h-32"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            )}

            {/* Step 2: Category */}
            {currentStep === 1 && (
              <Card className="border border-muted">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-muted-foreground" />
                    Issue Category
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category <span className="text-destructive">*</span></FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select issue category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {Object.entries(categories).map(([key, category]) => (
                              <SelectItem key={key} value={key}>
                                {category.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {selectedCategory && (
                    <FormField
                      control={form.control}
                      name="subcategory"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Subcategory</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select subcategory (optional)" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {categories[selectedCategory as keyof typeof categories]?.subcategories.map((sub) => (
                                <SelectItem key={sub} value={sub}>
                                  {sub}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  <FormField
                    control={form.control}
                    name="severity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Severity Level: {severityLabels[field.value - 1]}</FormLabel>
                        <FormControl>
                          <div className="px-3">
                            <Slider
                              min={1}
                              max={5}
                              step={1}
                              value={[field.value]}
                              onValueChange={(value) => field.onChange(value[0])}
                              className="w-full"
                            />
                            <div className="flex justify-between text-xs text-muted-foreground mt-1">
                              <span>Minor</span>
                              <span>Critical</span>
                            </div>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            )}

            {/* Step 3: Location */}
            {currentStep === 2 && (
              <Card className="border border-muted">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    Location Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Alert className="bg-muted/30">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <AlertDescription className="text-muted-foreground">
                      Accurate location information helps us route your issue to the appropriate department and respond more quickly.
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Street Address <span className="text-red-500">*</span></FormLabel>
                          <FormControl>
                            <Input placeholder="123 Main Street" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>City <span className="text-red-500">*</span></FormLabel>
                          <FormControl>
                            <Input placeholder="Springfield" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="zipCode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>ZIP Code <span className="text-red-500">*</span></FormLabel>
                          <FormControl>
                            <Input placeholder="12345" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Map Placeholder */}
                  <div className="border-2 border-dashed border-muted-foreground/20 rounded-lg p-8 text-center bg-muted/30">
                    <MapPin className="h-12 w-12 text-muted-foreground/40 mx-auto mb-4" />
                    <p className="text-foreground font-medium">Interactive Map</p>
                    <p className="text-sm text-muted-foreground mt-1">Map integration coming soon. Location will be verified automatically.</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 4: Media */}
            {currentStep === 3 && (
              <Card className="border border-muted">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Camera className="h-5 w-5 text-muted-foreground" />
                    Media & Documentation
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Alert className="bg-muted/30">
                    <Camera className="h-4 w-4 text-muted-foreground" />
                    <AlertDescription className="text-muted-foreground">
                      Photos and videos help us better understand and assess the issue. Maximum 5 files, 10MB each.
                    </AlertDescription>
                  </Alert>

                  <div className="border-2 border-dashed border-muted-foreground/20 rounded-lg p-8 text-center bg-muted/5 hover:bg-muted/10 transition-colors">
                    <Upload className="h-12 w-12 text-muted-foreground/40 mx-auto mb-4" />
                    <div className="space-y-2">
                      <p className="text-foreground font-medium">Upload Photos or Videos</p>
                      <p className="text-sm text-muted-foreground">Drag and drop files here, or click to browse</p>
                      <input
                        type="file"
                        multiple
                        accept="image/*,video/*"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="file-upload"
                      />
                      <label htmlFor="file-upload">
                        <Button type="button" variant="outline" className="mt-2">
                          Choose Files
                        </Button>
                      </label>
                    </div>
                  </div>

                  {uploadedFiles.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-medium text-gray-900">Uploaded Files</h4>
                      <div className="space-y-2">
                        {uploadedFiles.map((file, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg border border-muted">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-muted/50 rounded flex items-center justify-center">
                                <span className="text-xs text-muted-foreground">
                                  {file.type.startsWith('image/') ? '📷' : '🎥'}
                                </span>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-foreground">{file.name}</p>
                                <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                              </div>
                            </div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFile(index)}
                              className="text-destructive hover:text-destructive/90"
                            >
                              Remove
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Step 5: Review */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <Card className="border border-muted">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-muted-foreground" />
                      Review Your Submission
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <Alert className="bg-warning/10 border-warning/20">
                      <AlertTriangle className="h-4 w-4 text-warning" />
                      <AlertDescription className="text-warning-foreground">
                        Please review all information carefully before submitting. You can go back to make changes.
                      </AlertDescription>
                    </Alert>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium text-muted-foreground mb-2">Issue Details</h4>
                          <div className="space-y-2 text-sm">
                            <p><span className="font-medium text-muted-foreground">Title:</span> <span className="text-foreground">{form.getValues("title")}</span></p>
                            <p><span className="font-medium text-muted-foreground">Category:</span> <span className="text-foreground">{categories[form.getValues("category") as keyof typeof categories]?.name}</span></p>
                            {form.getValues("subcategory") && (
                              <p><span className="font-medium text-muted-foreground">Subcategory:</span> <span className="text-foreground">{form.getValues("subcategory")}</span></p>
                            )}
                            <p><span className="font-medium text-muted-foreground">Severity:</span> <span className="text-foreground">{severityLabels[form.getValues("severity") - 1]}</span></p>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-medium text-foreground mb-2">Location</h4>
                          <div className="space-y-1 text-sm">
                            <p className="text-foreground">{form.getValues("address")}</p>
                            <p className="text-foreground">{form.getValues("city")}, {form.getValues("zipCode")}</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium text-foreground mb-2">Description</h4>
                          <p className="text-sm text-foreground/90 bg-muted/30 p-3 rounded-lg">
                            {form.getValues("description")}
                          </p>
                        </div>

                        {uploadedFiles.length > 0 && (
                          <div>
                            <h4 className="font-medium text-foreground mb-2">Attached Files</h4>
                            <div className="flex flex-wrap gap-2">
                              {uploadedFiles.map((file, index) => (
                                <Badge key={index} variant="outline" className="text-xs bg-muted/30">
                                  {file.name}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 0}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </Button>

              <div className="flex gap-3">
                {currentStep < steps.length - 1 ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    className="flex items-center gap-2"
                  >
                    Next
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Submit Issue
                      </>
                    )}
                  </Button>
                )}
              </div>
            </div>
          </form>
        </Form>
      </div>
    </div>
  )
}