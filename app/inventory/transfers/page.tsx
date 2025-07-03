"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpDown, Calendar, Download, Filter, Plus, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { warehouseData } from "@/data/inventory-model-data"
import { RouteGuard } from "@/lib/features/route-guard"

// Sample transfer data
const transfersData = [
  {
    id: "TRF-0001",
    date: new Date(2023, 3, 15),
    sourceWarehouse: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RL",
    destinationWarehouse: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RM",
    itemCount: 5,
    status: "completed",
    createdBy: "John Doe",
  },
  {
    id: "TRF-0002",
    date: new Date(2023, 3, 18),
    sourceWarehouse: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RM",
    destinationWarehouse: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RN",
    itemCount: 3,
    status: "in-transit",
    createdBy: "Jane Smith",
  },
  {
    id: "TRF-0003",
    date: new Date(2023, 3, 20),
    sourceWarehouse: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RL",
    destinationWarehouse: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RN",
    itemCount: 8,
    status: "draft",
    createdBy: "John Doe",
  },
  {
    id: "TRF-0004",
    date: new Date(2023, 3, 22),
    sourceWarehouse: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RN",
    destinationWarehouse: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RL",
    itemCount: 2,
    status: "completed",
    createdBy: "Jane Smith",
  },
  {
    id: "TRF-0005",
    date: new Date(2023, 3, 25),
    sourceWarehouse: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RM",
    destinationWarehouse: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RL",
    itemCount: 4,
    status: "in-transit",
    createdBy: "John Doe",
  },
]

export default function TransfersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [date, setDate] = useState<Date | undefined>(undefined)
  const [statusFilter, setStatusFilter] = useState<string | null>(null)

  // Filter transfers based on search query, date, and status
  const filteredTransfers = transfersData.filter((transfer) => {
    const matchesSearch = searchQuery
      ? transfer.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        getWarehouseName(transfer.sourceWarehouse).toLowerCase().includes(searchQuery.toLowerCase()) ||
        getWarehouseName(transfer.destinationWarehouse).toLowerCase().includes(searchQuery.toLowerCase())
      : true

    const matchesDate = date ? transfer.date.toDateString() === date.toDateString() : true

    const matchesStatus = statusFilter ? transfer.status === statusFilter : true

    return matchesSearch && matchesDate && matchesStatus
  })

  const getWarehouseName = (warehouseId: string) => {
    const warehouse = warehouseData.find((w) => w.warehouse_id === warehouseId)
    return warehouse ? warehouse.name : "Unknown Warehouse"
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "draft":
        return (
          <Badge variant="outline" className="bg-gray-500/10 text-gray-500">
            Draft
          </Badge>
        )
      case "in-transit":
        return (
          <Badge variant="outline" className="bg-blue-500/10 text-blue-500">
            In Transit
          </Badge>
        )
      case "completed":
        return (
          <Badge variant="outline" className="bg-green-500/10 text-green-500">
            Completed
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <RouteGuard
      feature="stockTransfers"
      fallbackMessage="Stock Transfers feature is not available with your current subscription. Please enable it in Feature Management to access this functionality."
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Stock Transfers</h1>
            <p className="text-muted-foreground">Manage and track inventory transfers between warehouses</p>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>

            <Button size="sm" asChild>
              <Link href="/inventory/transfers/create">
                <Plus className="mr-2 h-4 w-4" />
                New Transfer
              </Link>
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle>All Transfers</CardTitle>
            <CardDescription>View and manage all stock transfers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-4">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search transfers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8"
                  />
                </div>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn("w-[240px] justify-start text-left font-normal", !date && "text-muted-foreground")}
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : "Filter by date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <CalendarComponent mode="single" selected={date} onSelect={setDate} initialFocus />
                  </PopoverContent>
                </Popover>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="gap-2">
                      <Filter className="h-4 w-4" />
                      {statusFilter ? (
                        <span className="capitalize">{statusFilter.replace("-", " ")}</span>
                      ) : (
                        "Filter by status"
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[200px] p-0" align="start">
                    <div className="p-2 space-y-1">
                      <Button variant="ghost" className="w-full justify-start" onClick={() => setStatusFilter(null)}>
                        All Statuses
                      </Button>
                      <Button variant="ghost" className="w-full justify-start" onClick={() => setStatusFilter("draft")}>
                        Draft
                      </Button>
                      <Button
                        variant="ghost"
                        className="w-full justify-start"
                        onClick={() => setStatusFilter("in-transit")}
                      >
                        In Transit
                      </Button>
                      <Button
                        variant="ghost"
                        className="w-full justify-start"
                        onClick={() => setStatusFilter("completed")}
                      >
                        Completed
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>

                {(date || statusFilter) && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setDate(undefined)
                      setStatusFilter(null)
                    }}
                  >
                    Clear Filters
                  </Button>
                )}
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">
                        <Button variant="ghost" className="p-0 font-medium">
                          Transfer #
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                      </TableHead>
                      <TableHead>
                        <Button variant="ghost" className="p-0 font-medium">
                          Date
                          <ArrowUpDown className="ml-2 h-4 w-4" />
                        </Button>
                      </TableHead>
                      <TableHead>Source</TableHead>
                      <TableHead>Destination</TableHead>
                      <TableHead>Items</TableHead>
                      <TableHead>Created By</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTransfers.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} className="h-24 text-center">
                          No transfers found.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredTransfers.map((transfer) => (
                        <TableRow key={transfer.id}>
                          <TableCell className="font-medium">{transfer.id}</TableCell>
                          <TableCell>{format(transfer.date, "MMM d, yyyy")}</TableCell>
                          <TableCell>{getWarehouseName(transfer.sourceWarehouse)}</TableCell>
                          <TableCell>{getWarehouseName(transfer.destinationWarehouse)}</TableCell>
                          <TableCell>{transfer.itemCount} items</TableCell>
                          <TableCell>{transfer.createdBy}</TableCell>
                          <TableCell>{getStatusBadge(transfer.status)}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm" asChild>
                              <Link href={`/inventory/transfers/${transfer.id}`}>View</Link>
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </RouteGuard>
  )
}
