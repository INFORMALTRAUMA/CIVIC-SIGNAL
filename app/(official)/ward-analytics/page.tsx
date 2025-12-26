"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import {
  CalendarIcon,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  LineChart,
  Download,
  FileText,
  MapPin,
  Users,
  Clock,
  Target,
  AlertTriangle,
  CheckCircle,
  Activity,
  Building,
  ChevronDown,
  Filter,
  RefreshCw
} from "lucide-react"
import { format } from "date-fns"

// Mock data for ward analytics
const wardMetrics = {
  "Ward 1": {
    population: 15420,
    issues: 234,
    resolved: 187,
    avgResolutionTime: 3.2,
    satisfaction: 4.2,
    topCategories: ["Infrastructure", "Utilities", "Public Safety"],
    performance: "above_average"
  },
  "Ward 2": {
    population: 12890,
    issues: 198,
    resolved: 156,
    avgResolutionTime: 4.1,
    satisfaction: 3.8,
    topCategories: ["Infrastructure", "Environment", "Other"],
    performance: "average"
  },
  "Ward 3": {
    population: 18750,
    issues: 267,
    resolved: 201,
    avgResolutionTime: 2.8,
    satisfaction: 4.5,
    topCategories: ["Utilities", "Infrastructure", "Environment"],
    performance: "above_average"
  },
  "Ward 4": {
    population: 16230,
    issues: 189,
    resolved: 145,
    avgResolutionTime: 5.2,
    satisfaction: 3.6,
    topCategories: ["Environment", "Public Safety", "Infrastructure"],
    performance: "below_average"
  },
  "Ward 5": {
    population: 14350,
    issues: 156,
    resolved: 124,
    avgResolutionTime: 3.9,
    satisfaction: 4.0,
    topCategories: ["Infrastructure", "Utilities", "Other"],
    performance: "average"
  }
}

const cityAverages = {
  issuesPerCapita: 0.012,
  resolutionRate: 78.5,
  avgResolutionTime: 3.8,
  satisfaction: 4.0
}

const categoryBreakdown = [
  { category: "Infrastructure", ward1: 89, ward2: 67, ward3: 98, ward4: 56, ward5: 45, cityAvg: 71 },
  { category: "Utilities", ward1: 45, ward2: 38, ward3: 67, ward4: 34, ward5: 28, cityAvg: 42 },
  { category: "Environment", ward1: 34, ward2: 41, ward3: 45, ward4: 52, ward5: 32, cityAvg: 41 },
  { category: "Public Safety", ward1: 38, ward2: 29, ward3: 32, ward4: 31, ward5: 26, cityAvg: 31 },
  { category: "Other", ward1: 28, ward2: 23, ward3: 25, ward4: 16, ward5: 25, cityAvg: 23 }
]

const resolutionTimeBreakdown = [
  { timeRange: "0-1 days", ward1: 23, ward2: 18, ward3: 31, ward4: 12, ward5: 19, cityAvg: 21 },
  { timeRange: "2-3 days", ward1: 45, ward2: 38, ward3: 52, ward4: 34, ward5: 41, cityAvg: 42 },
  { timeRange: "4-7 days", ward1: 34, ward2: 41, ward3: 38, ward4: 45, ward5: 36, cityAvg: 39 },
  { timeRange: "8-14 days", ward1: 28, ward2: 32, ward3: 25, ward4: 38, ward5: 29, cityAvg: 30 },
  { timeRange: "15+ days", ward1: 12, ward2: 15, ward3: 8, ward4: 23, ward5: 13, cityAvg: 14 }
]

const wards = Object.keys(wardMetrics)
const performanceConfig = {
  above_average: { 
    label: "Above Average", 
    color: "bg-success/10 text-success-foreground border border-success/20" 
  },
  average: { 
    label: "Average", 
    color: "bg-warning/10 text-warning-foreground border border-warning/20" 
  },
  below_average: { 
    label: "Below Average", 
    color: "bg-destructive/10 text-destructive-foreground border border-destructive/20" 
  }
}

export default function WardAnalyticsPage() {
  const [selectedWard, setSelectedWard] = useState("Ward 1")
  const [timeRange, setTimeRange] = useState("30d")
  type DateRange = {
    from: Date;
    to: Date;
  };

  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: new Date(2024, 11, 1), // December 1, 2024
    to: new Date(2024, 11, 27)   // December 27, 2024
  })

  const selectedWardData = wardMetrics[selectedWard as keyof typeof wardMetrics]
  const resolutionRate = Math.round((selectedWardData.resolved / selectedWardData.issues) * 100)

  const getPerformanceComparison = (wardValue: number, cityValue: number) => {
    const difference = ((wardValue - cityValue) / cityValue) * 100
    return {
      difference: Math.abs(difference),
      isAbove: difference > 0,
      isBelow: difference < 0
    }
  }

  const issuesPerCapita = selectedWardData.issues / selectedWardData.population
  const issuesComparison = getPerformanceComparison(issuesPerCapita, cityAverages.issuesPerCapita)
  const resolutionComparison = getPerformanceComparison(resolutionRate / 100, cityAverages.resolutionRate / 100)
  const timeComparison = getPerformanceComparison(selectedWardData.avgResolutionTime, cityAverages.avgResolutionTime)
  const satisfactionComparison = getPerformanceComparison(selectedWardData.satisfaction, cityAverages.satisfaction)

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Ward Analytics</h1>
              <p className="text-muted-foreground mt-1">Detailed performance insights by administrative ward</p>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <RefreshCw className="h-4 w-4" />
                <span>Refresh Data</span>
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                <span>Export Report</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Control Panel */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Ward:</span>
                </div>
                <Select value={selectedWard} onValueChange={setSelectedWard}>
                  <SelectTrigger className="w-40">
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
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Date Range:</span>
                </div>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-64 justify-start">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateRange?.from ? (
                        dateRange.to ? (
                          <>
                            {format(dateRange.from, 'LLL dd, y')} - {format(dateRange.to, 'LLL dd, y')}
                          </>
                        ) : (
                          format(dateRange.from, "LLL dd, y")
                        )
                      ) : (
                        <span>Pick a date range</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      initialFocus
                      mode="range"
                      defaultMonth={dateRange?.from}
                      selected={dateRange}
                      onSelect={(range) => {
                        if (range?.from && range?.to) {
                          setDateRange({
                            from: range.from,
                            to: range.to
                          });
                        }
                      }}
                      numberOfMonths={2}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Time Range:</span>
                </div>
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
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Issues Reported</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{selectedWardData.issues}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {selectedWardData.population.toLocaleString()} residents
                  </p>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <AlertTriangle className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <div className="mt-2 flex items-center text-sm">
                  {issuesComparison.isAbove ? (
                    <TrendingUp className="h-4 w-4 text-success mr-1" />
                  ) : issuesComparison.isBelow ? (
                    <TrendingDown className="h-4 w-4 text-destructive mr-1" />
                  ) : null}
                  <span className={issuesComparison.isAbove ? "text-success" : issuesComparison.isBelow ? "text-destructive" : "text-muted-foreground"}>
                    {issuesComparison.isAbove ? '+' : ''}{issuesComparison.difference.toFixed(1)}% vs city average
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Resolution Rate</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{resolutionRate}%</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {selectedWardData.resolved} of {selectedWardData.issues} resolved
                  </p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <div className="mt-2 flex items-center text-sm">
                  {resolutionComparison.isAbove ? (
                    <TrendingUp className="h-4 w-4 text-success mr-1" />
                  ) : resolutionComparison.isBelow ? (
                    <TrendingDown className="h-4 w-4 text-destructive mr-1" />
                  ) : null}
                  <span className={resolutionComparison.isAbove ? "text-success" : resolutionComparison.isBelow ? "text-destructive" : "text-muted-foreground"}>
                    {resolutionComparison.isAbove ? '+' : ''}{resolutionComparison.difference.toFixed(1)}% vs city average
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Resolution Time</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{selectedWardData.avgResolutionTime}d</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Days to resolve issues
                  </p>
                </div>
                <div className="bg-orange-50 p-3 rounded-lg">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <div className="mt-2 flex items-center text-sm">
                  {timeComparison.isBelow ? (
                    <TrendingDown className="h-4 w-4 text-success mr-1" />
                  ) : timeComparison.isAbove ? (
                    <TrendingUp className="h-4 w-4 text-destructive mr-1" />
                  ) : null}
                  <span className={timeComparison.isBelow ? "text-success" : timeComparison.isAbove ? "text-destructive" : "text-muted-foreground"}>
                    {timeComparison.isBelow ? '' : '+'}{timeComparison.difference.toFixed(1)}d vs city average
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Citizen Satisfaction</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{selectedWardData.satisfaction}/5</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Average rating
                  </p>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <div className="mt-2 flex items-center text-sm">
                  {satisfactionComparison.isAbove ? (
                    <TrendingUp className="h-4 w-4 text-success mr-1" />
                  ) : satisfactionComparison.isBelow ? (
                    <TrendingDown className="h-4 w-4 text-destructive mr-1" />
                  ) : null}
                  <span className={satisfactionComparison.isAbove ? "text-success" : satisfactionComparison.isBelow ? "text-destructive" : "text-muted-foreground"}>
                    {satisfactionComparison.isAbove ? '+' : ''}{satisfactionComparison.difference.toFixed(1)} vs city average
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Issues by Category - {selectedWard}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 font-medium">Category Distribution Chart</p>
                  <p className="text-sm text-gray-500 mt-1">Bar chart showing issues by category</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LineChart className="h-5 w-5" />
                Resolution Trends - {selectedWard}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <LineChart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 font-medium">Resolution Time Trends</p>
                  <p className="text-sm text-gray-500 mt-1">Line chart showing resolution patterns</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Comparison */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Performance vs City Average - {selectedWard}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-blue-50 rounded-lg p-4">
                  <AlertTriangle className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm font-medium text-gray-900">Issues per Capita</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {(issuesPerCapita * 1000).toFixed(1)}
                  </p>
                  <p className="text-xs text-gray-500">per 1,000 residents</p>
                  <Badge className={`mt-2 ${issuesComparison.isAbove ? 'bg-red-100 text-red-800' : issuesComparison.isBelow ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {issuesComparison.isAbove ? 'Above' : issuesComparison.isBelow ? 'Below' : 'At'} Average
                  </Badge>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-green-50 rounded-lg p-4">
                  <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p className="text-sm font-medium text-gray-900">Resolution Rate</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{resolutionRate}%</p>
                  <p className="text-xs text-gray-500">vs {cityAverages.resolutionRate}% city avg</p>
                  <Badge className={`mt-2 ${resolutionComparison.isAbove ? 'bg-green-100 text-green-800' : resolutionComparison.isBelow ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                    {resolutionComparison.isAbove ? 'Above' : resolutionComparison.isBelow ? 'Below' : 'At'} Average
                  </Badge>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-orange-50 rounded-lg p-4">
                  <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                  <p className="text-sm font-medium text-gray-900">Resolution Time</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{selectedWardData.avgResolutionTime}d</p>
                  <p className="text-xs text-gray-500">vs {cityAverages.avgResolutionTime}d city avg</p>
                  <Badge className={`mt-2 ${timeComparison.isBelow ? 'bg-green-100 text-green-800' : timeComparison.isAbove ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                    {timeComparison.isBelow ? 'Faster' : timeComparison.isAbove ? 'Slower' : 'Same as'} Average
                  </Badge>
                </div>
              </div>

              <div className="text-center">
                <div className="bg-purple-50 rounded-lg p-4">
                  <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <p className="text-sm font-medium text-gray-900">Satisfaction</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{selectedWardData.satisfaction}</p>
                  <p className="text-xs text-gray-500">out of 5 stars</p>
                  <Badge className={`mt-2 ${satisfactionComparison.isAbove ? 'bg-green-100 text-green-800' : satisfactionComparison.isBelow ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                    {satisfactionComparison.isAbove ? 'Above' : satisfactionComparison.isBelow ? 'Below' : 'At'} Average
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Issues by Category</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px] font-semibold">Ward</TableHead>
                    <TableHead className="font-semibold">Population</TableHead>
                    <TableHead className="font-semibold">Issues</TableHead>
                    <TableHead className="font-semibold">Resolved</TableHead>
                    <TableHead className="font-semibold">Resolution Rate</TableHead>
                    <TableHead className="font-semibold">Avg. Resolution</TableHead>
                    <TableHead className="text-right font-semibold">Satisfaction</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categoryBreakdown.map((row, index) => {
                    const wardValue = row[selectedWard.toLowerCase().replace(' ', '') as keyof typeof row] as number
                    const variance = ((wardValue - row.cityAvg) / row.cityAvg) * 100
                    return (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{row.category}</TableCell>
                        <TableCell className="text-center">{wardValue}</TableCell>
                        <TableCell className="text-center">{row.cityAvg}</TableCell>
                        <TableCell className="text-center">
                          <Badge className={variance > 0 ? 'bg-red-100 text-red-800' : variance < 0 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {variance > 0 ? '+' : ''}{variance.toFixed(1)}%
                          </Badge>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Resolution Time Distribution</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Time Range</TableHead>
                    <TableHead className="text-center">{selectedWard}</TableHead>
                    <TableHead className="text-center">City Avg</TableHead>
                    <TableHead className="text-center">Performance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {resolutionTimeBreakdown.map((row, index) => {
                    const wardValue = row[selectedWard.toLowerCase().replace(' ', '') as keyof typeof row] as number
                    const performance = wardValue > row.cityAvg ? 'above' : wardValue < row.cityAvg ? 'below' : 'average'
                    return (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{row.timeRange}</TableCell>
                        <TableCell className="text-center">{wardValue}%</TableCell>
                        <TableCell className="text-center">{row.cityAvg}%</TableCell>
                        <TableCell className="text-center">
                          <Badge className={
                            performance === 'above' ? 'bg-red-100 text-red-800' :
                            performance === 'below' ? 'bg-green-100 text-green-800' :
                            'bg-gray-100 text-gray-800'
                          }>
                            {performance === 'above' ? 'Higher' : performance === 'below' ? 'Lower' : 'Average'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Export Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Generate Reports
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button className="h-20 flex-col gap-2">
                <Download className="h-6 w-6" />
                <span>Performance Report</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <FileText className="h-6 w-6" />
                <span>Category Analysis</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <Activity className="h-6 w-6" />
                <span>Trend Analysis</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2">
                <Building className="h-6 w-6" />
                <span>Ward Comparison</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}