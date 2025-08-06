"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Calendar, Filter, Plus, Search, Eye, Edit, Printer } from "lucide-react"
import Link from "next/link"
import { mockStockRequests, requestSummary, departments, mockUsers, mockProductDetails, getRequestItems } from "@/data/stock-request-data"
import { RouteGuard } from "@/lib/features/route-guard"
import { format } from "date-fns"

function StockRequestPageContent() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterDepartment, setFilterDepartment] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterDate, setFilterDate] = useState("all")

  // Filter the data based on search term and filters
  const filteredRequests = mockStockRequests.filter((request) => {
    // Search term filter
    const matchesSearch =
      searchTerm === "" ||
      request.request_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.requesting_department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.purpose.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mockUsers[request.requested_by]?.name.toLowerCase().includes(searchTerm.toLowerCase())

    // Department filter
    const matchesDepartment = filterDepartment === "all" || request.requesting_department === filterDepartment

    // Status filter
    const matchesStatus = filterStatus === "all" || request.status === filterStatus

    // Date filter (simplified for demo)
    const matchesDate = filterDate === "all" // In a real app, we would compare dates

    return matchesSearch && matchesDepartment && matchesStatus && matchesDate
  })

  // Get unique statuses for filter
  const statuses = ["Draft", "Submitted", "Approved", "Issued", "Closed", "Rejected"]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Draft":
        return "secondary"
      case "Submitted":
        return "default"
      case "Approved":
        return "outline"
      case "Issued":
        return "default"
      case "Closed":
        return "secondary"
      case "Rejected":
        return "destructive"
      default:
        return "default"
    }
  }

  const getStatusBadgeVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case "Draft":
        return "secondary"
      case "Submitted":
        return "default"
      case "Approved":
        return "outline"
      case "Issued":
        return "default"
      case "Closed":
        return "secondary"
      case "Rejected":
        return "destructive"
      default:
        return "default"
    }
  }

  const getTotalItems = (requestId: string) => {
    return getRequestItems(requestId).length
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Stock Requests</h1>
        <Link href="/inventory/stock-request/create">
          <Button>
            <Plus className="mr-2 h-4 w-4" /> New Stock Request
          </Button>
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-6 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{requestSummary.total}</div>
            <p className="text-sm text-muted-foreground">Total Requests</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-gray-500">{requestSummary.draft}</div>
            <p className="text-sm text-muted-foreground">Draft</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">{requestSummary.submitted}</div>
            <p className="text-sm text-muted-foreground">Submitted</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">{requestSummary.approved}</div>
            <p className="text-sm text-muted-foreground">Approved</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-orange-600">{requestSummary.issued}</div>
            <p className="text-sm text-muted-foreground">Issued</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-red-600">{requestSummary.rejected}</div>
            <p className="text-sm text-muted-foreground">Rejected</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex gap-4 items-center">
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search requests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={filterDepartment} onValueChange={setFilterDepartment}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                {statuses.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <Select value={filterDate} onValueChange={setFilterDate}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Date Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Requests Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Request No</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Requested By</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Total Items</TableHead>
                <TableHead>Approved By</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRequests.map((request) => (
                <TableRow key={request.request_id}>
                  <TableCell className="font-medium">{request.request_number}</TableCell>
                  <TableCell>{request.requesting_department}</TableCell>
                  <TableCell>{mockUsers[request.requested_by]?.name || "Unknown"}</TableCell>
                  <TableCell>{format(new Date(request.request_date), "dd MMM yyyy")}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(request.status)}>
                      {request.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{getTotalItems(request.request_id)}</TableCell>
                  <TableCell>
                    {request.approved_by ? mockUsers[request.approved_by]?.name || "-" : "-"}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Link href={`/inventory/stock-request/details/${request.request_id}`}>
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                      {request.status === "Draft" && (
                        <Link href={`/inventory/stock-request/edit/${request.request_id}`}>
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </Link>
                      )}
                      <Button size="sm" variant="outline">
                        <Printer className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export default function StockRequestPage() {
  return (
    <RouteGuard feature="stockIssues">
      <StockRequestPageContent />
    </RouteGuard>
  )
}