"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowDownToLine,
  Calendar,
  Download,
  Filter,
  Plus,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Eye,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BreadcrumbNavigation } from "@/components/layout/breadcrumb-navigation"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { RouteGuard } from "@/lib/features/route-guard"

// Mock data for returns
const mockReturns = [
  {
    id: "RTN-V-230515-001",
    date: "2023-05-15",
    source: "Vendor",
    sourceName: "ABC Enterprises",
    reference: "GRN-2023-0542",
    items: 3,
    value: 4250.0,
    status: "Pending",
    reason: "Damaged in transit",
  },
  {
    id: "RTN-D-230514-002",
    date: "2023-05-14",
    source: "Department",
    sourceName: "Production",
    reference: "DEP-2023-0128",
    referenceIssueSlipNumber: "ISS-2023-0425",
    returnedBy: "Rajesh Kumar",
    receivedBy: "Priya Sharma",
    items: 5,
    value: 12800.0,
    status: "Approved",
    reason: "Quality issues",
  },
  {
    id: "RTN-V-230512-003",
    date: "2023-05-12",
    source: "Vendor",
    sourceName: "XYZ Industries",
    reference: "GRN-2023-0498",
    items: 1,
    value: 1200.0,
    status: "Completed",
    reason: "Wrong item shipped",
  },
  {
    id: "RTN-V-230510-004",
    date: "2023-05-10",
    source: "Vendor",
    sourceName: "Global Supplies Co.",
    reference: "GRN-2023-0115",
    items: 8,
    value: 9600.0,
    status: "Rejected",
    reason: "Expired products",
  },
  {
    id: "RTN-D-230508-005",
    date: "2023-05-08",
    source: "Department",
    sourceName: "Assembly",
    reference: "DEP-2023-0472",
    referenceIssueSlipNumber: "ISS-2023-0398",
    returnedBy: "Suresh Patel",
    receivedBy: "Amit Verma",
    items: 2,
    value: 3500.0,
    status: "Completed",
    reason: "Excess inventory",
  },
]

// Status badge component
function StatusBadge({ status }: { status: string }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
      case "Approved":
        return "bg-blue-100 text-blue-800 hover:bg-blue-200"
      case "Completed":
        return "bg-green-100 text-green-800 hover:bg-green-200"
      case "Rejected":
        return "bg-red-100 text-red-800 hover:bg-red-200"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200"
    }
  }

  return (
    <Badge className={`${getStatusColor(status)} font-medium`} variant="outline">
      {status}
    </Badge>
  )
}

function ReturnsListPageContent() {
  const [activeTab, setActiveTab] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  // Filter returns based on active tab and search query
  const filteredReturns = mockReturns.filter((item) => {
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "vendor" && item.source === "Vendor") ||
      (activeTab === "department" && item.source === "Department")

    const matchesSearch =
      item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.reason.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesTab && matchesSearch
  })

  // Calculate summary statistics
  const totalValue = filteredReturns.reduce((sum, item) => sum + item.value, 0)
  const pendingCount = filteredReturns.filter((item) => item.status === "Pending").length
  const completedCount = filteredReturns.filter((item) => item.status === "Completed").length

  return (
    <div className="space-y-4 p-6">
      {/* Breadcrumb Navigation */}
      <BreadcrumbNavigation
        items={[
          { title: "Inventory", href: "/inventory" },
          { title: "Returns Management", href: "/inventory/returns-management" },
        ]}
      />

      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Returns List</h1>
          <p className="text-muted-foreground mt-1">Manage and process returns to vendors and from departments</p>
        </div>
        <Button className="w-full sm:w-auto" asChild>
          <Link href="/inventory/returns-management/create">
            <Plus className="mr-2 h-4 w-4" />
            Create Return
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Returns Value</CardTitle>
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">For current filter selection</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending Returns</CardTitle>
            <RefreshCw className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingCount}</div>
            <p className="text-xs text-muted-foreground">Awaiting approval or processing</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Completed Returns</CardTitle>
            <ArrowDownToLine className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedCount}</div>
            <p className="text-xs text-muted-foreground">Successfully processed returns</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs and Filters */}
      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <TabsList>
            <TabsTrigger value="all">All Returns</TabsTrigger>
            <TabsTrigger value="vendor">Vendor Returns</TabsTrigger>
            <TabsTrigger value="department">Department Returns</TabsTrigger>
          </TabsList>
          <div className="flex items-center gap-2">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search returns..."
                className="w-full pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium leading-none">Filter Returns</h4>
                    <p className="text-sm text-muted-foreground">Narrow down returns by specific criteria</p>
                  </div>
                  <div className="grid gap-2">
                    <div className="grid grid-cols-3 items-center gap-4">
                      <label htmlFor="status">Status</label>
                      <Select defaultValue="all">
                        <SelectTrigger id="status" className="col-span-2 h-8">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Statuses</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="approved">Approved</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                          <SelectItem value="rejected">Rejected</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-3 items-center gap-4">
                      <label htmlFor="date">Date Range</label>
                      <div className="col-span-2 flex items-center gap-2">
                        <Button variant="outline" className="h-8 w-full justify-start text-left font-normal">
                          <Calendar className="mr-2 h-4 w-4" />
                          <span>Pick dates</span>
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 items-center gap-4">
                      <label htmlFor="value">Min Value</label>
                      <Input id="value" type="number" placeholder="0" className="col-span-2 h-8" />
                    </div>
                  </div>
                  <Button size="sm">Apply Filters</Button>
                </div>
              </PopoverContent>
            </Popover>
            <Button variant="outline" size="icon">
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Returns Table */}
        <TabsContent value="all" className="mt-4">
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[120px]">Return ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Source Name</TableHead>
                  <TableHead>Reference</TableHead>
                  <TableHead className="text-center">Items</TableHead>
                  <TableHead className="text-right">Value (₹)</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead className="text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReturns.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={10} className="h-24 text-center">
                      No returns found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredReturns.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        <Link
                          href={`/inventory/returns-management/details/${item.id}`}
                          className="text-blue-600 hover:underline"
                        >
                          {item.id}
                        </Link>
                      </TableCell>
                      <TableCell>{item.date}</TableCell>
                      <TableCell>{item.source}</TableCell>
                      <TableCell>{item.sourceName}</TableCell>
                      <TableCell>{item.reference}</TableCell>
                      <TableCell className="text-center">{item.items}</TableCell>
                      <TableCell className="text-right">{item.value.toLocaleString()}</TableCell>
                      <TableCell className="text-center">
                        <StatusBadge status={item.status} />
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate" title={item.reason}>
                        {item.reason}
                      </TableCell>
                      <TableCell>
                        <TooltipProvider>
                          <div className="flex justify-center space-x-2">
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                                  <Link href={`/inventory/returns-management/details/${item.id}`}>
                                    <Eye className="h-4 w-4" />
                                  </Link>
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>View Details</p>
                              </TooltipContent>
                            </Tooltip>

                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Download Return Document</p>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                        </TooltipProvider>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
        <TabsContent value="vendor" className="mt-4">
          {/* Same table structure as "all" tab but filtered for vendor returns */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[120px]">Return ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Source Name</TableHead>
                  <TableHead>Reference</TableHead>
                  <TableHead className="text-center">Items</TableHead>
                  <TableHead className="text-right">Value (₹)</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead className="text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReturns.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={10} className="h-24 text-center">
                      No vendor returns found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredReturns.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        <Link
                          href={`/inventory/returns-management/details/${item.id}`}
                          className="text-blue-600 hover:underline"
                        >
                          {item.id}
                        </Link>
                      </TableCell>
                      <TableCell>{item.date}</TableCell>
                      <TableCell>{item.source}</TableCell>
                      <TableCell>{item.sourceName}</TableCell>
                      <TableCell>{item.reference}</TableCell>
                      <TableCell className="text-center">{item.items}</TableCell>
                      <TableCell className="text-right">{item.value.toLocaleString()}</TableCell>
                      <TableCell className="text-center">
                        <StatusBadge status={item.status} />
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate" title={item.reason}>
                        {item.reason}
                      </TableCell>
                      <TableCell>
                        <TooltipProvider>
                          <div className="flex justify-center space-x-2">
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                                  <Link href={`/inventory/returns-management/details/${item.id}`}>
                                    <Eye className="h-4 w-4" />
                                  </Link>
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>View Details</p>
                              </TooltipContent>
                            </Tooltip>

                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Download Return Document</p>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                        </TooltipProvider>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
        <TabsContent value="department" className="mt-4">
          {/* Same table structure as "all" tab but filtered for department returns */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[120px]">Return ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Source Name</TableHead>
                  <TableHead>Reference</TableHead>
                  <TableHead className="text-center">Items</TableHead>
                  <TableHead className="text-right">Value (₹)</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead className="text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReturns.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={10} className="h-24 text-center">
                      No department returns found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredReturns.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        <Link
                          href={`/inventory/returns-management/details/${item.id}`}
                          className="text-blue-600 hover:underline"
                        >
                          {item.id}
                        </Link>
                      </TableCell>
                      <TableCell>{item.date}</TableCell>
                      <TableCell>{item.source}</TableCell>
                      <TableCell>{item.sourceName}</TableCell>
                      <TableCell>{item.reference}</TableCell>
                      <TableCell className="text-center">{item.items}</TableCell>
                      <TableCell className="text-right">{item.value.toLocaleString()}</TableCell>
                      <TableCell className="text-center">
                        <StatusBadge status={item.status} />
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate" title={item.reason}>
                        {item.reason}
                      </TableCell>
                      <TableCell>
                        <TooltipProvider>
                          <div className="flex justify-center space-x-2">
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                                  <Link href={`/inventory/returns-management/details/${item.id}`}>
                                    <Eye className="h-4 w-4" />
                                  </Link>
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>View Details</p>
                              </TooltipContent>
                            </Tooltip>

                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <Download className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Download Return Document</p>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                        </TooltipProvider>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default function ReturnsListPage() {
  return (
    <RouteGuard
      feature="returnsManagement"
      fallbackMessage="Returns Management feature is not enabled. Please contact your administrator to enable this feature."
    >
      <ReturnsListPageContent />
    </RouteGuard>
  )
}

// Missing component definition
function IndianRupee(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 3h12" />
      <path d="M6 8h12" />
      <path d="m6 13 8.5 8" />
      <path d="M6 13h3" />
      <path d="M9 13c6.667 0 6.667-10 0-10" />
    </svg>
  )
}
