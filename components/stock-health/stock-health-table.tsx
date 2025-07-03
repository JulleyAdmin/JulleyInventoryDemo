"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { ChevronDown, ChevronUp, Info, Package } from "lucide-react"

// Sample data
export const stockItems = [
  {
    id: "1",
    itemCode: "RM001",
    itemName: "Aluminum Sheet",
    uom: "Sheets",
    warehouse: "Main Warehouse",
    batchNo: "B-2023-001",
    grnDate: "2023-01-15",
    qtyOnHand: 250,
    daysInStock: 25,
    unitCost: 120,
    totalValue: 30000,
    status: "Active",
  },
  {
    id: "2",
    itemCode: "RM002",
    itemName: "Steel Rod",
    uom: "Pcs",
    warehouse: "Production Store",
    batchNo: "B-2023-002",
    grnDate: "2023-01-10",
    qtyOnHand: 500,
    daysInStock: 45,
    unitCost: 80,
    totalValue: 40000,
    status: "Active",
  },
  {
    id: "3",
    itemCode: "FG001",
    itemName: "Electric Motor",
    uom: "Units",
    warehouse: "Distribution Center",
    batchNo: "B-2023-003",
    grnDate: "2022-12-05",
    qtyOnHand: 50,
    daysInStock: 75,
    unitCost: 1200,
    totalValue: 60000,
    status: "Active",
  },
  {
    id: "4",
    itemCode: "SP001",
    itemName: "Bearing 6201",
    uom: "Pcs",
    warehouse: "Main Warehouse",
    batchNo: "B-2022-045",
    grnDate: "2022-10-20",
    qtyOnHand: 100,
    daysInStock: 120,
    unitCost: 50,
    totalValue: 5000,
    status: "Active",
  },
  {
    id: "5",
    itemCode: "PK001",
    itemName: "Cardboard Box",
    uom: "Pcs",
    warehouse: "Packaging Store",
    batchNo: "B-2022-050",
    grnDate: "2022-11-15",
    qtyOnHand: 1000,
    daysInStock: 95,
    unitCost: 10,
    totalValue: 10000,
    status: "Active",
  },
  {
    id: "6",
    itemCode: "RM003",
    itemName: "Copper Wire",
    uom: "Kg",
    warehouse: "Main Warehouse",
    batchNo: "B-2022-055",
    grnDate: "2022-09-10",
    qtyOnHand: 200,
    daysInStock: 160,
    unitCost: 300,
    totalValue: 60000,
    status: "Active",
  },
  {
    id: "7",
    itemCode: "CN001",
    itemName: "Lubricant Oil",
    uom: "Liters",
    warehouse: "Maintenance Store",
    batchNo: "B-2022-060",
    grnDate: "2022-08-05",
    qtyOnHand: 50,
    daysInStock: 195,
    unitCost: 150,
    totalValue: 7500,
    status: "Near Expiry",
  },
  {
    id: "8",
    itemCode: "FG002",
    itemName: "Control Panel",
    uom: "Units",
    warehouse: "Distribution Center",
    batchNo: "B-2023-004",
    grnDate: "2023-01-25",
    qtyOnHand: 25,
    daysInStock: 15,
    unitCost: 2500,
    totalValue: 62500,
    status: "Active",
  },
  {
    id: "9",
    itemCode: "SP002",
    itemName: "Hydraulic Valve",
    uom: "Pcs",
    warehouse: "Main Warehouse",
    batchNo: "B-2022-065",
    grnDate: "2022-07-15",
    qtyOnHand: 30,
    daysInStock: 215,
    unitCost: 350,
    totalValue: 10500,
    status: "Obsolete",
  },
  {
    id: "10",
    itemCode: "RM004",
    itemName: "Plastic Granules",
    uom: "Kg",
    warehouse: "Production Store",
    batchNo: "B-2022-070",
    grnDate: "2022-12-20",
    qtyOnHand: 500,
    daysInStock: 60,
    unitCost: 80,
    totalValue: 40000,
    status: "Active",
  },
]

interface StockHealthTableProps {
  data: typeof stockItems
}

export function StockHealthTable({ data }: StockHealthTableProps) {
  const [sortField, setSortField] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")
  const [searchTerm, setSearchTerm] = useState("")

  // Handle sort
  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  // Get aging bucket
  const getAgingBucket = (days: number) => {
    if (days <= 30) return { label: "0-30d", color: "bg-green-500/10 text-green-500" }
    if (days <= 60) return { label: "31-60d", color: "bg-green-400/10 text-green-400" }
    if (days <= 90) return { label: "61-90d", color: "bg-yellow-500/10 text-yellow-500" }
    if (days <= 180) return { label: "91-180d", color: "bg-orange-500/10 text-orange-500" }
    if (days <= 365) return { label: "181-365d", color: "bg-orange-700/10 text-orange-700" }
    return { label: ">365d", color: "bg-red-500/10 text-red-500" }
  }

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-500/10 text-green-500"
      case "Near Expiry":
        return "bg-orange-500/10 text-orange-500"
      case "Obsolete":
        return "bg-red-500/10 text-red-500"
      default:
        return "bg-gray-500/10 text-gray-500"
    }
  }

  // Filter and sort data
  const filteredData = data
    .filter((item) => {
      if (!searchTerm) return true
      return (
        item.itemCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.warehouse.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.batchNo.toLowerCase().includes(searchTerm.toLowerCase())
      )
    })
    .sort((a, b) => {
      if (!sortField) return 0

      let aValue: any = a[sortField as keyof typeof a]
      let bValue: any = b[sortField as keyof typeof b]

      if (typeof aValue === "string") {
        aValue = aValue.toLowerCase()
        bValue = bValue.toLowerCase()
      }

      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1
      return 0
    })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="relative w-64">
          <Input
            placeholder="Search items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
          />
          <Package className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        </div>
        <div className="text-sm text-muted-foreground">
          Showing {filteredData.length} of {data.length} items
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader className="sticky top-0 bg-background">
            <TableRow>
              <TableHead className="cursor-pointer" onClick={() => handleSort("itemCode")}>
                <div className="flex items-center">
                  Item Code / Name
                  {sortField === "itemCode" && (
                    <span className="ml-1">
                      {sortDirection === "asc" ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  )}
                </div>
              </TableHead>
              <TableHead>UOM</TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("warehouse")}>
                <div className="flex items-center">
                  Warehouse
                  {sortField === "warehouse" && (
                    <span className="ml-1">
                      {sortDirection === "asc" ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  )}
                </div>
              </TableHead>
              <TableHead>Batch No.</TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("grnDate")}>
                <div className="flex items-center">
                  GRN Date
                  {sortField === "grnDate" && (
                    <span className="ml-1">
                      {sortDirection === "asc" ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  )}
                </div>
              </TableHead>
              <TableHead className="text-right">Qty On Hand</TableHead>
              <TableHead className="cursor-pointer text-right" onClick={() => handleSort("daysInStock")}>
                <div className="flex items-center justify-end">
                  Days in Stock
                  {sortField === "daysInStock" && (
                    <span className="ml-1">
                      {sortDirection === "asc" ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  )}
                </div>
              </TableHead>
              <TableHead>Aging Bucket</TableHead>
              <TableHead className="text-right">Total Value</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={10} className="h-24 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <Package className="h-8 w-8 text-muted-foreground/50" />
                    <p className="mt-2 text-lg font-medium">No items found</p>
                    <p className="text-sm text-muted-foreground">Try adjusting your filters or search term</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredData.map((item) => {
                const agingBucket = getAgingBucket(item.daysInStock)
                return (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div className="flex flex-col">
                        <div className="flex items-center">
                          <span className="font-medium">{item.itemCode}</span>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button variant="ghost" size="sm" className="h-6 w-6 p-0 ml-1">
                                  <Info className="h-3.5 w-3.5 text-muted-foreground" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Item details and specifications</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                        <span className="text-sm text-muted-foreground">{item.itemName}</span>
                      </div>
                    </TableCell>
                    <TableCell>{item.uom}</TableCell>
                    <TableCell>{item.warehouse}</TableCell>
                    <TableCell>{item.batchNo}</TableCell>
                    <TableCell>{item.grnDate}</TableCell>
                    <TableCell className="text-right">{item.qtyOnHand.toLocaleString()}</TableCell>
                    <TableCell className="text-right">{item.daysInStock}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={agingBucket.color}>
                        {agingBucket.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">₹{item.totalValue.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(item.status)}>
                        {item.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
