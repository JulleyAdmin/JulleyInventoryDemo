"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Calendar, Filter, Plus, Search, Eye } from "lucide-react"
import Link from "next/link"
import { mockIssuedItems, departmentSummary } from "@/data/stock-issue-data"
import { RouteGuard } from "@/lib/features/route-guard"

function StockIssuePageContent() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterDepartment, setFilterDepartment] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterDate, setFilterDate] = useState("all")

  // Filter the data based on search term and filters
  const filteredItems = mockIssuedItems.filter((item) => {
    // Search term filter
    const matchesSearch =
      searchTerm === "" ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.requestedBy.toLowerCase().includes(searchTerm.toLowerCase())

    // Department filter
    const matchesDepartment = filterDepartment === "all" || item.department === filterDepartment

    // Status filter
    const matchesStatus = filterStatus === "all" || item.status === filterStatus

    // Date filter (simplified for demo)
    const matchesDate = filterDate === "all" // In a real app, we would compare dates

    return matchesSearch && matchesDepartment && matchesStatus && matchesDate
  })

  // Get unique departments for filter
  const departments = Array.from(new Set(mockIssuedItems.map((item) => item.department)))

  // Get unique statuses for filter
  const statuses = Array.from(new Set(mockIssuedItems.map((item) => item.status)))

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800"
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Stock Issue</h1>
          <p className="text-muted-foreground">Manage and track items issued from inventory to various departments</p>
        </div>
        <Button asChild>
          <Link href="/inventory/stock-issue/create">
            <Plus className="mr-2 h-4 w-4" /> Create Stock Issue
          </Link>
        </Button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2">
        {departmentSummary.map((dept) => (
          <div key={dept.department} className="min-w-[200px] flex-shrink-0">
            <Card>
              <CardContent className="p-4">
                <h3 className="font-medium">{dept.department}</h3>
                <p className="text-sm text-muted-foreground">Issues this month</p>
                <div className="flex justify-between mt-2">
                  <div>
                    <p className="text-2xl font-bold">{dept.count}</p>
                    <p className="text-xs text-muted-foreground">Issues</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">{dept.quantity}</p>
                    <p className="text-xs text-muted-foreground">Items</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-end">
        <div className="w-full md:w-1/4">
          <label className="text-sm font-medium mb-2 block">Search</label>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search issues..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="w-full md:w-1/4">
          <label className="text-sm font-medium mb-2 block">Department</label>
          <Select value={filterDepartment} onValueChange={setFilterDepartment}>
            <SelectTrigger>
              <SelectValue placeholder="All Departments" />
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
        <div className="w-full md:w-1/4">
          <label className="text-sm font-medium mb-2 block">Status</label>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger>
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {statuses.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="w-full md:w-1/4">
          <label className="text-sm font-medium mb-2 block">Date Range</label>
          <Select value={filterDate} onValueChange={setFilterDate}>
            <SelectTrigger>
              <SelectValue placeholder="All Time" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          More Filters
        </Button>
      </div>

      <div className="border rounded-md">
        <div className="flex justify-between items-center px-4 py-3 bg-muted/40 border-b">
          <h3 className="text-lg font-medium">Recent Stock Issues</h3>
          <Button variant="outline" size="sm" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            View Calendar
          </Button>
        </div>
        <div className="p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[120px]">Issue #</TableHead>
                <TableHead className="w-[120px]">Date</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Location</TableHead>
                <TableHead className="w-[100px]">Items</TableHead>
                <TableHead>Requested By</TableHead>
                <TableHead className="w-[100px]">Status</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                    No stock issues found matching your filters.
                  </TableCell>
                </TableRow>
              ) : (
                filteredItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.id}</TableCell>
                    <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>
                    <TableCell>{item.department}</TableCell>
                    <TableCell>{item.location}</TableCell>
                    <TableCell>{item.itemCount}</TableCell>
                    <TableCell>{item.requestedBy}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(item.status)}>
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/inventory/stock-issue/details/${item.id}`}>
                          <Eye className="h-4 w-4" />
                          <span className="sr-only">View details</span>
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}

export default function StockIssuePage() {
  return (
    <RouteGuard
      feature="stockIssues"
      fallbackMessage="Stock Issues feature is not enabled. Please contact your administrator to enable this feature."
    >
      <StockIssuePageContent />
    </RouteGuard>
  )
}
