"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Users,
  Truck,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  RefreshCw,
  X
} from "lucide-react"
import { sampleGateDashboardSummary } from "@/data/gate-management-data"

export default function GateDashboardPage() {
  const [dateRange, setDateRange] = useState("today")
  const [refreshing, setRefreshing] = useState(false)
  const [selectedAlert, setSelectedAlert] = useState<any>(null)
  const [selectedException, setSelectedException] = useState<any>(null)
  const router = useRouter()
  const dashboardData = sampleGateDashboardSummary

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 1000)
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "Error":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case "Warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "Info":
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      default:
        return <AlertTriangle className="h-4 w-4" />
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "High":
        return <Badge variant="destructive">High</Badge>
      case "Medium":
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Medium</Badge>
      case "Low":
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Low</Badge>
      default:
        return <Badge variant="outline">{priority}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Gate Operations Dashboard</h1>
          <p className="text-muted-foreground">
            Real-time overview of gate activities, alerts, and performance metrics
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={refreshing}>
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Truck className="h-4 w-4" />
              Vehicles In/Out
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardData.todayStats.vehiclesIn}/{dashboardData.todayStats.vehiclesOut}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 inline mr-1" />
              +15% from yesterday
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Users className="h-4 w-4" />
              Visitors In/Out
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardData.todayStats.visitorsIn}/{dashboardData.todayStats.visitorsOut}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 inline mr-1" />
              +8% from yesterday
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Material Movements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardData.todayStats.materialInward}/{dashboardData.todayStats.materialOutward}</div>
            <p className="text-xs text-muted-foreground">Inward/Outward</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Avg Processing Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardData.realtimeData.avgProcessingTime}m</div>
            <p className="text-xs text-muted-foreground">
              <TrendingDown className="h-3 w-3 inline mr-1" />
              -2m from yesterday
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Real-time Status */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Current Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Vehicles Currently Inside</span>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                {dashboardData.realtimeData.currentVehiclesInside}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Visitors Currently Inside</span>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                {dashboardData.realtimeData.currentVisitorsInside}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Peak Hours</span>
              <span className="text-sm font-medium">{dashboardData.realtimeData.peakHours}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Pending Approvals</span>
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                {dashboardData.todayStats.pendingApprovals}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              className="w-full justify-start" 
              variant="outline"
              onClick={() => router.push('/gate-management/inward')}
            >
              <Truck className="h-4 w-4 mr-2" />
              New Vehicle Entry
            </Button>
            <Button 
              className="w-full justify-start" 
              variant="outline"
              onClick={() => router.push('/gate-management/visitors')}
            >
              <Users className="h-4 w-4 mr-2" />
              New Visitor Entry
            </Button>
            <Button 
              className="w-full justify-start" 
              variant="outline"
              onClick={() => {
                // Generate report functionality
                alert('Report generation will be implemented in next phase')
              }}
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
            <Button 
              className="w-full justify-start" 
              variant="outline"
              onClick={() => {
                // Scroll to alerts section
                document.getElementById('alerts-section')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <AlertTriangle className="h-4 w-4 mr-2" />
              View All Alerts
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Alerts Section */}
      <Card id="alerts-section">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Active Alerts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {dashboardData.alerts.map((alert) => (
            <Alert key={alert.id} className={alert.type === "Error" ? "border-red-200" : alert.type === "Warning" ? "border-yellow-200" : "border-blue-200"}>
              {getAlertIcon(alert.type)}
              <AlertDescription className="flex justify-between items-center">
                <span>{alert.message}</span>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-muted-foreground">
                    {new Date(alert.time).toLocaleTimeString()}
                  </span>
                  <Dialog>
                    <DialogTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-3 w-3" />
                  </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          {getAlertIcon(alert.type)}
                          Alert Details - {alert.type}
                        </DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium">Message:</label>
                          <p className="text-sm text-muted-foreground mt-1">{alert.message}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium">Time:</label>
                          <p className="text-sm text-muted-foreground mt-1">
                            {new Date(alert.time).toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <label className="text-sm font-medium">Alert ID:</label>
                          <p className="text-sm text-muted-foreground mt-1">{alert.id}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium">Type:</label>
                          <p className="text-sm text-muted-foreground mt-1">{alert.type}</p>
                        </div>
                        <div className="flex gap-2 pt-4">
                          <Button size="sm" variant="outline">
                            Mark as Resolved
                          </Button>
                          <Button size="sm" variant="outline">
                            Escalate Issue
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </AlertDescription>
            </Alert>
          ))}
        </CardContent>
      </Card>

      {/* Exceptions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Exceptions & Issues</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Exception ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dashboardData.exceptions.map((exception) => (
                <TableRow key={exception.id}>
                  <TableCell className="font-medium">{exception.id}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{exception.type}</Badge>
                  </TableCell>
                  <TableCell className="max-w-md">
                    <div className="truncate">{exception.description}</div>
                  </TableCell>
                  <TableCell>{getPriorityBadge(exception.priority)}</TableCell>
                  <TableCell>{new Date(exception.time).toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={exception.status === "Open" ? "destructive" : "secondary"}>
                      {exception.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            <AlertTriangle className="h-5 w-5" />
                            Exception Details - {exception.id}
                          </DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="text-sm font-medium">Exception ID:</label>
                              <p className="text-sm text-muted-foreground mt-1">{exception.id}</p>
                            </div>
                            <div>
                              <label className="text-sm font-medium">Type:</label>
                              <p className="text-sm text-muted-foreground mt-1">{exception.type}</p>
                            </div>
                            <div>
                              <label className="text-sm font-medium">Priority:</label>
                              <div className="mt-1">{getPriorityBadge(exception.priority)}</div>
                            </div>
                            <div>
                              <label className="text-sm font-medium">Status:</label>
                              <div className="mt-1">
                                <Badge variant={exception.status === "Open" ? "destructive" : "secondary"}>
                                  {exception.status}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Description:</label>
                            <p className="text-sm text-muted-foreground mt-1">{exception.description}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Time Occurred:</label>
                            <p className="text-sm text-muted-foreground mt-1">
                              {new Date(exception.time).toLocaleString()}
                            </p>
                          </div>
                          <div className="flex gap-2 pt-4">
                            <Button size="sm" variant="outline">
                              Assign to Operator
                            </Button>
                            <Button size="sm" variant="outline">
                              Mark as Resolved
                            </Button>
                            <Button size="sm" variant="outline">
                              Escalate to Management
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Today's Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Material Inward:</span>
              <span className="font-medium">{dashboardData.todayStats.materialInward}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Material Outward:</span>
              <span className="font-medium">{dashboardData.todayStats.materialOutward}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Exceptions:</span>
              <span className="font-medium text-red-600">{dashboardData.todayStats.exceptions}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Gate Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Processing Efficiency:</span>
              <span className="font-medium text-green-600">94%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Security Compliance:</span>
              <span className="font-medium text-green-600">98%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Document Accuracy:</span>
              <span className="font-medium text-green-600">96%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Tara AI Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">OCR Accuracy:</span>
              <span className="font-medium">95%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Risk Predictions:</span>
              <span className="font-medium">12 alerts</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Auto-Processing:</span>
              <span className="font-medium text-green-600">78%</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 