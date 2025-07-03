"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table2, Kanban, Plus, Download, Upload, ScanLine } from "lucide-react"
import { ItemLocationFilterPane } from "@/components/item-location/item-location-filter-pane"
import { ItemLocationTableLayout } from "@/components/item-location/item-location-table-layout"
import { ItemLocationKanbanLayout } from "@/components/item-location/item-location-kanban-layout"
import { QRScannerDialog } from "@/components/item-location/qr-scanner-dialog"
import { AddMappingSheet } from "@/components/item-location/add-mapping-sheet"
import { BulkActionsBar } from "@/components/item-location/bulk-actions-bar"
import { useToast } from "@/components/ui/use-toast"

export default function ItemLocationMappingPage() {
  const [activeLayout, setActiveLayout] = useState<"table" | "kanban">("table")
  const [showQRScanner, setShowQRScanner] = useState(false)
  const [showAddMapping, setShowAddMapping] = useState(false)
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [filters, setFilters] = useState({
    search: "",
    warehouse: "",
    zone: "",
    category: "",
    status: "",
    assigned: "",
  })
  const { toast } = useToast()

  const handleExport = (format: "csv" | "excel") => {
    toast({
      title: "Export Started",
      description: `Exporting item-location mappings as ${format.toUpperCase()}...`,
    })
  }

  const handleImport = () => {
    toast({
      title: "Import Feature",
      description: "Bulk import functionality will be available soon.",
    })
  }

  const handleQRScan = (code: string) => {
    toast({
      title: "QR Code Scanned",
      description: `Location code: ${code}`,
    })
    setShowQRScanner(false)
  }

  const mappingStats = {
    totalItems: 1247,
    mappedItems: 1089,
    unmappedItems: 158,
    totalLocations: 456,
    utilizationRate: 87.3,
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Item-Location Mapping</h1>
          <p className="text-muted-foreground">
            Manage item assignments to warehouse locations with hierarchical mapping
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => handleExport("csv")}>
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleExport("excel")}>
            <Download className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
          <Button variant="outline" size="sm" onClick={handleImport}>
            <Upload className="h-4 w-4 mr-2" />
            Import
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowQRScanner(true)}>
            <ScanLine className="h-4 w-4 mr-2" />
            Scan Location
          </Button>
          <Button onClick={() => setShowAddMapping(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Mapping
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mappingStats.totalItems.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mapped Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{mappingStats.mappedItems.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unmapped Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{mappingStats.unmappedItems.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Locations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mappingStats.totalLocations.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Utilization Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{mappingStats.utilizationRate}%</div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Pane */}
      <ItemLocationFilterPane filters={filters} onFiltersChange={setFilters} />

      {/* Bulk Actions Bar */}
      {selectedItems.length > 0 && (
        <BulkActionsBar
          selectedCount={selectedItems.length}
          onClearSelection={() => setSelectedItems([])}
          onBulkAssign={() => {}}
          onBulkRemove={() => {}}
        />
      )}

      {/* Layout Switcher and Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Item-Location Mappings</CardTitle>
              <CardDescription>Assign items to specific warehouse locations using table or kanban view</CardDescription>
            </div>
            <Tabs value={activeLayout} onValueChange={(value) => setActiveLayout(value as "table" | "kanban")}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger 
                  value="table" 
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <Table2 className="h-4 w-4" />
                  Table View
                </TabsTrigger>
                <TabsTrigger 
                  value="kanban" 
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <Kanban className="h-4 w-4" />
                  Kanban View
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeLayout} className="w-full">
            <TabsContent value="table" className="mt-0">
              <ItemLocationTableLayout
                filters={filters}
                selectedItems={selectedItems}
                onSelectionChange={setSelectedItems}
              />
            </TabsContent>
            <TabsContent value="kanban" className="mt-0">
              <ItemLocationKanbanLayout
                filters={filters}
                selectedItems={selectedItems}
                onSelectionChange={setSelectedItems}
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Dialogs and Sheets */}
      <QRScannerDialog open={showQRScanner} onOpenChange={setShowQRScanner} onScan={handleQRScan} />

      <AddMappingSheet open={showAddMapping} onOpenChange={setShowAddMapping} />
    </div>
  )
}
