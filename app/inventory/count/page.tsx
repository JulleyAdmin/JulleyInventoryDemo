"use client"

import { useState } from "react"
import { Download, Filter, ChevronDown, X } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { CycleCountView } from "@/components/inventory-count/cycle-count-view"
import { DiscrepancyView } from "@/components/inventory-count/discrepancy-view"
import { CountHistoryView } from "@/components/inventory-count/count-history-view"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible"
import { RouteGuard } from "@/lib/features/route-guard"

// Wrap the entire page content with RouteGuard
export default function InventoryCountPage() {
  const [isFilterExpanded, setIsFilterExpanded] = useState(false)
  const [activeTab, setActiveTab] = useState("cycle-count")
  const [filters, setFilters] = useState({
    warehouse: "all",
    location: "all",
    binZone: "",
    itemCategory: "all",
    dateRange: "",
    status: "all",
    onlyMyTasks: false,
  })

  const handleExport = () => {
    // TODO: Implement export functionality
    console.log("Exporting data...")
  }

  const handleFilterChange = (filterName: string, value: any) => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      [filterName]: value,
    }))
  }

  const handleResetFilters = () => {
    setFilters({
      warehouse: "all",
      location: "all",
      binZone: "",
      itemCategory: "all",
      dateRange: "",
      status: "all",
      onlyMyTasks: false,
    })
  }

  const activeFilterCount = Object.keys(filters).filter((key) => {
    if (key === "onlyMyTasks") {
      return filters[key as keyof typeof filters] === true
    } else {
      return filters[key as keyof typeof filters] !== "all" && filters[key as keyof typeof filters] !== ""
    }
  }).length

  return (
    <RouteGuard feature="inventoryCount">
      <div className="container mx-auto p-4 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold">Inventory Count</h1>
            <p className="text-muted-foreground">Schedule, record, and reconcile inventory counts</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Horizontal Filter Bar */}
        <Card className="p-4">
          <Collapsible open={isFilterExpanded} onOpenChange={setIsFilterExpanded} className="w-full">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <h3 className="font-medium">Filters</h3>
                {activeFilterCount > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {activeFilterCount} active
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2">
                {activeFilterCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={handleResetFilters} className="h-8 px-2">
                    <X className="h-3.5 w-3.5 mr-1" />
                    Reset
                  </Button>
                )}
                {/* Replace the CollapsibleTrigger with a Button that directly controls state */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 px-2"
                  onClick={() => setIsFilterExpanded(!isFilterExpanded)}
                >
                  <ChevronDown className={`h-4 w-4 transition-transform ${isFilterExpanded ? "rotate-180" : ""}`} />
                </Button>
              </div>
            </div>

            <CollapsibleContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="warehouse" className="text-sm">
                    Warehouse
                  </Label>
                  <Select value={filters.warehouse} onValueChange={(value) => handleFilterChange("warehouse", value)}>
                    <SelectTrigger id="warehouse">
                      <SelectValue placeholder="All Warehouses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Warehouses</SelectItem>
                      <SelectItem value="main">Main Warehouse</SelectItem>
                      <SelectItem value="north">North Warehouse</SelectItem>
                      <SelectItem value="south">South Warehouse</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location" className="text-sm">
                    Location
                  </Label>
                  <Select value={filters.location} onValueChange={(value) => handleFilterChange("location", value)}>
                    <SelectTrigger id="location">
                      <SelectValue placeholder="All Locations" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      <SelectItem value="rack-a">Rack A</SelectItem>
                      <SelectItem value="rack-b">Rack B</SelectItem>
                      <SelectItem value="rack-c">Rack C</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="binZone" className="text-sm">
                    Bin/Zone
                  </Label>
                  <Input
                    id="binZone"
                    value={filters.binZone}
                    onChange={(e) => handleFilterChange("binZone", e.target.value)}
                    placeholder="Enter bin or zone"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="itemCategory" className="text-sm">
                    Item Category
                  </Label>
                  <Select
                    value={filters.itemCategory}
                    onValueChange={(value) => handleFilterChange("itemCategory", value)}
                  >
                    <SelectTrigger id="itemCategory">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="raw">Raw Materials</SelectItem>
                      <SelectItem value="finished">Finished Goods</SelectItem>
                      <SelectItem value="packaging">Packaging</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateRange" className="text-sm">
                    Schedule
                  </Label>
                  <Select value={filters.dateRange} onValueChange={(value) => handleFilterChange("dateRange", value)}>
                    <SelectTrigger id="dateRange">
                      <SelectValue placeholder="Select schedule" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="this-week">This Week</SelectItem>
                      <SelectItem value="custom">Custom Range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status" className="text-sm">
                    Status
                  </Label>
                  <Select value={filters.status} onValueChange={(value) => handleFilterChange("status", value)}>
                    <SelectTrigger id="status">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2 self-end">
                  <Switch
                    id="onlyMyTasks"
                    checked={filters.onlyMyTasks}
                    onCheckedChange={(checked) => handleFilterChange("onlyMyTasks", checked)}
                  />
                  <Label htmlFor="onlyMyTasks" className="text-sm">
                    Only My Tasks
                  </Label>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full sm:w-auto grid grid-cols-3 mb-4">
            <TabsTrigger value="cycle-count">Cycle Count</TabsTrigger>
            <TabsTrigger value="discrepancy">Discrepancies</TabsTrigger>
            <TabsTrigger value="history">Count History</TabsTrigger>
          </TabsList>

          <div className="w-full">
            <TabsContent value="cycle-count" className="mt-0">
              <CycleCountView filters={filters} />
            </TabsContent>

            <TabsContent value="discrepancy" className="mt-0">
              <DiscrepancyView filters={filters} />
            </TabsContent>

            <TabsContent value="history" className="mt-0">
              <CountHistoryView filters={filters} />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </RouteGuard>
  )
}
