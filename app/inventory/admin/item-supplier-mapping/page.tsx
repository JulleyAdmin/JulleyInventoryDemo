"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Download,
  Upload,
  Copy,
  Info,
  ArrowUpDown,
  Check,
  X,
  ArrowLeftRight,
} from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useToast } from "@/components/ui/use-toast"

// Mock data for items
const items = [
  { id: "ITM001", name: "Premium Cotton T-Shirt", category: "Apparel" },
  { id: "ITM002", name: "Leather Wallet", category: "Accessories" },
  { id: "ITM003", name: "Wireless Headphones", category: "Electronics" },
  { id: "ITM004", name: "Ceramic Coffee Mug", category: "Kitchenware" },
  { id: "ITM005", name: "Stainless Steel Water Bottle", category: "Kitchenware" },
  { id: "ITM006", name: "Bluetooth Speaker", category: "Electronics" },
  { id: "ITM007", name: "Cotton Socks (3-pack)", category: "Apparel" },
  { id: "ITM008", name: "Leather Belt", category: "Accessories" },
  { id: "ITM009", name: "Smartphone Case", category: "Electronics" },
  { id: "ITM010", name: "Desk Lamp", category: "Home Goods" },
  { id: "ITM011", name: "Notebook Set", category: "Stationery" },
  { id: "ITM012", name: "Yoga Mat", category: "Fitness" },
]

// Mock data for suppliers
const suppliers = [
  { id: "SUP001", name: "TextilePro Manufacturing", country: "India", gstNumber: "29AADCB2230M1ZT" },
  { id: "SUP002", name: "Global Fabrics Inc.", country: "China", gstNumber: "" },
  { id: "SUP003", name: "Premium Leather Goods", country: "Italy", gstNumber: "" },
  { id: "SUP004", name: "TechAudio Solutions", country: "Taiwan", gstNumber: "" },
  { id: "SUP005", name: "Global Electronics Ltd.", country: "China", gstNumber: "" },
  { id: "SUP006", name: "HomeGoods Manufacturing", country: "Vietnam", gstNumber: "" },
  { id: "SUP007", name: "Eco-Friendly Products Co.", country: "Thailand", gstNumber: "" },
]

// Mock data for item-supplier mappings
const itemSupplierMappingsData = {
  ITM001: [
    {
      id: "ISM001",
      supplierId: "SUP001",
      supplierName: "TextilePro Manufacturing",
      isPreferred: true,
      purchaseUOM: "Dozen",
      currency: "INR",
      rate: 950.75,
      leadTime: 7,
      gst: 18,
      status: "Active",
    },
    {
      id: "ISM002",
      supplierId: "SUP002",
      supplierName: "Global Fabrics Inc.",
      isPreferred: false,
      purchaseUOM: "Dozen",
      currency: "INR",
      rate: 890.25,
      leadTime: 10,
      gst: 18,
      status: "Active",
    },
  ],
  ITM002: [
    {
      id: "ISM003",
      supplierId: "SUP003",
      supplierName: "Premium Leather Goods",
      isPreferred: true,
      purchaseUOM: "Piece",
      currency: "INR",
      rate: 1425.5,
      leadTime: 14,
      gst: 18,
      status: "Active",
    },
  ],
  ITM003: [
    {
      id: "ISM004",
      supplierId: "SUP004",
      supplierName: "TechAudio Solutions",
      isPreferred: true,
      purchaseUOM: "Piece",
      currency: "INR",
      rate: 3499.99,
      leadTime: 21,
      gst: 28,
      status: "Active",
    },
    {
      id: "ISM005",
      supplierId: "SUP005",
      supplierName: "Global Electronics Ltd.",
      isPreferred: false,
      purchaseUOM: "Piece",
      currency: "INR",
      rate: 2999.99,
      leadTime: 30,
      gst: 28,
      status: "Inactive",
    },
  ],
  ITM004: [
    {
      id: "ISM006",
      supplierId: "SUP006",
      supplierName: "HomeGoods Manufacturing",
      isPreferred: true,
      purchaseUOM: "Box",
      currency: "INR",
      rate: 499.75,
      leadTime: 15,
      gst: 12,
      status: "Active",
    },
  ],
  ITM005: [
    {
      id: "ISM007",
      supplierId: "SUP006",
      supplierName: "HomeGoods Manufacturing",
      isPreferred: true,
      purchaseUOM: "Box",
      currency: "INR",
      rate: 699.25,
      leadTime: 15,
      gst: 12,
      status: "Active",
    },
  ],
}

// Mock supplier-to-item mappings (derived from itemSupplierMappingsData)
const supplierItemMappingsData = (() => {
  const result: Record<string, any[]> = {}

  // Initialize with empty arrays for all suppliers
  suppliers.forEach((supplier) => {
    result[supplier.id] = []
  })

  // Populate with data from itemSupplierMappingsData
  Object.entries(itemSupplierMappingsData).forEach(([itemId, mappings]) => {
    const item = items.find((i) => i.id === itemId)
    if (!item) return

    mappings.forEach((mapping) => {
      if (!result[mapping.supplierId]) {
        result[mapping.supplierId] = []
      }

      result[mapping.supplierId].push({
        id: mapping.id,
        itemId: itemId,
        itemName: item.name,
        isPreferred: mapping.isPreferred,
        purchaseUOM: mapping.purchaseUOM,
        currency: mapping.currency,
        rate: mapping.rate,
        leadTime: mapping.leadTime,
        gst: mapping.gst,
        status: mapping.status,
      })
    })
  })

  return result
})()

// Mock pricing history data
const pricingHistoryData = {
  ITM001: [
    {
      date: "2023-01-15",
      supplierId: "SUP001",
      supplierName: "TextilePro Manufacturing",
      rate: 850.5,
      currency: "INR",
    },
    {
      date: "2023-03-20",
      supplierId: "SUP001",
      supplierName: "TextilePro Manufacturing",
      rate: 899.99,
      currency: "INR",
    },
    {
      date: "2023-06-10",
      supplierId: "SUP001",
      supplierName: "TextilePro Manufacturing",
      rate: 950.75,
      currency: "INR",
    },
    { date: "2023-01-10", supplierId: "SUP002", supplierName: "Global Fabrics Inc.", rate: 825.0, currency: "INR" },
    { date: "2023-04-05", supplierId: "SUP002", supplierName: "Global Fabrics Inc.", rate: 860.5, currency: "INR" },
    { date: "2023-07-15", supplierId: "SUP002", supplierName: "Global Fabrics Inc.", rate: 890.25, currency: "INR" },
  ],
  ITM002: [
    { date: "2023-02-10", supplierId: "SUP003", supplierName: "Premium Leather Goods", rate: 1350.0, currency: "INR" },
    { date: "2023-05-15", supplierId: "SUP003", supplierName: "Premium Leather Goods", rate: 1425.5, currency: "INR" },
  ],
  ITM003: [
    { date: "2023-01-20", supplierId: "SUP004", supplierName: "TechAudio Solutions", rate: 3299.99, currency: "INR" },
    { date: "2023-04-10", supplierId: "SUP004", supplierName: "TechAudio Solutions", rate: 3499.99, currency: "INR" },
    {
      date: "2023-01-15",
      supplierId: "SUP005",
      supplierName: "Global Electronics Ltd.",
      rate: 2799.99,
      currency: "INR",
    },
    {
      date: "2023-05-20",
      supplierId: "SUP005",
      supplierName: "Global Electronics Ltd.",
      rate: 2999.99,
      currency: "INR",
    },
  ],
  ITM004: [
    { date: "2023-02-05", supplierId: "SUP006", supplierName: "HomeGoods Manufacturing", rate: 450.0, currency: "INR" },
    {
      date: "2023-06-15",
      supplierId: "SUP006",
      supplierName: "HomeGoods Manufacturing",
      rate: 499.75,
      currency: "INR",
    },
  ],
  ITM005: [
    { date: "2023-03-10", supplierId: "SUP006", supplierName: "HomeGoods Manufacturing", rate: 650.0, currency: "INR" },
    {
      date: "2023-07-05",
      supplierId: "SUP006",
      supplierName: "HomeGoods Manufacturing",
      rate: 699.25,
      currency: "INR",
    },
  ],
}

export default function ItemSupplierMappingPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [isBulkCopyDialogOpen, setIsBulkCopyDialogOpen] = useState(false)
  const [selectedTab, setSelectedTab] = useState("suppliers")
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null)
  const [selectedSupplierId, setSelectedSupplierId] = useState<string | null>(null)
  const [mappingDirection, setMappingDirection] = useState<"itemToSupplier" | "supplierToItem">("itemToSupplier")
  const { toast } = useToast()

  // Auto-select the first item/supplier on page load or when direction changes
  useEffect(() => {
    if (mappingDirection === "itemToSupplier") {
      if (items.length > 0) {
        setSelectedItemId(items[0].id)
      }
      // Clear supplier selection when switching to item-to-supplier
      setSelectedSupplierId(null)
    } else {
      if (suppliers.length > 0) {
        setSelectedSupplierId(suppliers[0].id)
      }
      // Clear item selection when switching to supplier-to-item
      setSelectedItemId(null)
    }
  }, [mappingDirection])

  // Filter items based on search term
  const filteredItems = items.filter((item) => {
    return (
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  // Filter suppliers based on search term
  const filteredSuppliers = suppliers.filter((supplier) => {
    return (
      supplier.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  // Handle bulk copy
  const handleBulkCopy = () => {
    setIsBulkCopyDialogOpen(false)
    toast({
      title: "Mappings copied",
      description: "The supplier mappings have been copied to the selected items.",
    })
  }

  // Toggle mapping direction
  const toggleMappingDirection = () => {
    setMappingDirection(mappingDirection === "itemToSupplier" ? "supplierToItem" : "itemToSupplier")
    setSearchTerm("")
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Item-Supplier Mapping</h1>
          <p className="text-muted-foreground">Manage relationships between inventory items and their suppliers</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Label htmlFor="mapping-direction" className="text-sm font-medium">
              {mappingDirection === "itemToSupplier" ? "Item → Supplier" : "Supplier → Item"}
            </Label>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={toggleMappingDirection}
                title="Toggle mapping direction"
              >
                <ArrowLeftRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsBulkCopyDialogOpen(true)}>
              <Copy className="mr-2 h-4 w-4" />
              Bulk Copy
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              Import
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Panel */}
        <div className="neumorphic-card p-4">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder={mappingDirection === "itemToSupplier" ? "Search items..." : "Search suppliers..."}
                className="pl-8 w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {mappingDirection === "itemToSupplier" ? (
              <>
                <div className="text-sm font-medium">Items ({filteredItems.length})</div>
                <div className="border rounded-md overflow-hidden">
                  <ItemList
                    items={filteredItems}
                    selectedItemId={selectedItemId}
                    setSelectedItemId={setSelectedItemId}
                  />
                </div>
              </>
            ) : (
              <>
                <div className="text-sm font-medium">Suppliers ({filteredSuppliers.length})</div>
                <div className="border rounded-md overflow-hidden">
                  <SupplierList
                    suppliers={filteredSuppliers}
                    selectedSupplierId={selectedSupplierId}
                    setSelectedSupplierId={setSelectedSupplierId}
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right Panel */}
        <div className="md:col-span-2">
          {mappingDirection === "itemToSupplier" ? (
            <SupplierMappingDetail selectedItemId={selectedItemId} />
          ) : (
            <ItemMappingDetail selectedSupplierId={selectedSupplierId} />
          )}
        </div>
      </div>

      {/* Bulk Copy Dialog */}
      <Dialog open={isBulkCopyDialogOpen} onOpenChange={setIsBulkCopyDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Bulk Copy Supplier Mappings</DialogTitle>
            <DialogDescription>Copy supplier mappings to multiple items.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>Select Suppliers to Copy From</Label>
              <div className="border rounded-md p-2 max-h-40 overflow-y-auto">
                {suppliers.map((supplier) => (
                  <div key={`source-${supplier.id}`} className="flex items-center space-x-2 py-1">
                    <Checkbox id={`source-supplier-${supplier.id}`} />
                    <Label htmlFor={`source-supplier-${supplier.id}`} className="text-sm cursor-pointer">
                      {supplier.name} ({supplier.id})
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Select Target Items</Label>
              <div className="border rounded-md p-2 max-h-40 overflow-y-auto">
                {items.map((item) => (
                  <div key={`target-${item.id}`} className="flex items-center space-x-2 py-1">
                    <Checkbox id={`target-item-${item.id}`} />
                    <Label htmlFor={`target-item-${item.id}`} className="text-sm cursor-pointer">
                      {item.name} ({item.id})
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Copy Options</Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="preserve-preferred" />
                  <Label htmlFor="preserve-preferred" className="text-sm">
                    Preserve existing preferred suppliers
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="overwrite-existing" />
                  <Label htmlFor="overwrite-existing" className="text-sm">
                    Overwrite existing mappings
                  </Label>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsBulkCopyDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleBulkCopy}>Copy Mappings</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Item List Component
function ItemList({
  items,
  selectedItemId,
  setSelectedItemId,
}: {
  items: any[]
  selectedItemId: string | null
  setSelectedItemId: (id: string) => void
}) {
  return (
    <div className="max-h-[calc(100vh-280px)] overflow-y-auto">
      <table className="w-full">
        <thead className="bg-muted/50 sticky top-0">
          <tr>
            <th className="text-left text-xs font-medium text-muted-foreground p-2">Item Code</th>
            <th className="text-left text-xs font-medium text-muted-foreground p-2">Item Name</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr
              key={item.id}
              className={`border-b hover:bg-muted/50 cursor-pointer ${
                selectedItemId === item.id ? "bg-primary/10 border-l-4 border-l-primary" : ""
              }`}
              onClick={() => setSelectedItemId(item.id)}
            >
              <td className="p-2 text-sm">{item.id}</td>
              <td className="p-2 text-sm font-medium">{item.name}</td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr>
              <td colSpan={2} className="p-4 text-center text-muted-foreground">
                No items found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

// Supplier List Component
function SupplierList({
  suppliers,
  selectedSupplierId,
  setSelectedSupplierId,
}: {
  suppliers: any[]
  selectedSupplierId: string | null
  setSelectedSupplierId: (id: string) => void
}) {
  return (
    <div className="max-h-[calc(100vh-280px)] overflow-y-auto">
      <table className="w-full">
        <thead className="bg-muted/50 sticky top-0">
          <tr>
            <th className="text-left text-xs font-medium text-muted-foreground p-2">Supplier Code</th>
            <th className="text-left text-xs font-medium text-muted-foreground p-2">Supplier Name</th>
            <th className="text-left text-xs font-medium text-muted-foreground p-2">Country</th>
          </tr>
        </thead>
        <tbody>
          {suppliers.map((supplier) => (
            <tr
              key={supplier.id}
              className={`border-b hover:bg-muted/50 cursor-pointer ${
                selectedSupplierId === supplier.id ? "bg-primary/10 border-l-4 border-l-primary" : ""
              }`}
              onClick={() => setSelectedSupplierId(supplier.id)}
            >
              <td className="p-2 text-sm">{supplier.id}</td>
              <td className="p-2 text-sm font-medium">{supplier.name}</td>
              <td className="p-2 text-sm">{supplier.country}</td>
            </tr>
          ))}
          {suppliers.length === 0 && (
            <tr>
              <td colSpan={3} className="p-4 text-center text-muted-foreground">
                No suppliers found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

// Supplier Mapping Detail Component (Item -> Supplier view)
function SupplierMappingDetail({ selectedItemId }: { selectedItemId: string | null }) {
  const [sortColumn, setSortColumn] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")
  const [editingRow, setEditingRow] = useState<string | null>(null)
  const [isAddingRow, setIsAddingRow] = useState(false)
  const [newRowData, setNewRowData] = useState({
    supplierId: "",
    purchaseUOM: "Piece",
    rate: "",
    leadTime: "",
    gst: "",
    status: "Active",
  })
  const [editRowData, setEditRowData] = useState<any>({})
  const { toast } = useToast()

  const getSupplierMappings = (itemId: string) => {
    return itemSupplierMappingsData[itemId as keyof typeof itemSupplierMappingsData] || []
  }

  const getPricingHistory = (itemId: string) => {
    return pricingHistoryData[itemId as keyof typeof pricingHistoryData] || []
  }

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortColumn(column)
      setSortDirection("asc")
    }
  }

  const handleSetPreferredSupplier = (mappingId: string) => {
    toast({
      title: "Preferred supplier updated",
      description: "The supplier has been set as the preferred for this item.",
    })
  }

  const handleEditRow = (mapping: any) => {
    setEditingRow(mapping.id)
    setEditRowData({
      purchaseUOM: mapping.purchaseUOM,
      rate: mapping.rate,
      leadTime: mapping.leadTime,
      gst: mapping.gst,
      status: mapping.status,
    })
  }

  const handleSaveEdit = (mappingId: string) => {
    setEditingRow(null)
    toast({
      title: "Supplier mapping updated",
      description: "The supplier mapping has been updated successfully.",
    })
  }

  const handleCancelEdit = () => {
    setEditingRow(null)
  }

  const handleAddRow = () => {
    setIsAddingRow(true)
  }

  const handleSaveNewRow = () => {
    setIsAddingRow(false)
    toast({
      title: "Supplier added",
      description: "The new supplier has been added successfully.",
    })
    // Reset new row data
    setNewRowData({
      supplierId: "",
      purchaseUOM: "Piece",
      rate: "",
      leadTime: "",
      gst: "",
      status: "Active",
    })
  }

  const handleCancelNewRow = () => {
    setIsAddingRow(false)
  }

  const handleDeleteMapping = (mapping: any) => {
    toast({
      title: "Supplier mapping deleted",
      description: `The mapping for ${mapping.supplierName} has been deleted.`,
    })
  }

  if (!selectedItemId) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <div className="rounded-full bg-muted/50 p-3 mb-4">
          <Info className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium">No Item Selected</h3>
        <p className="text-muted-foreground mt-1">
          Select an item from the list to view and manage its supplier mappings.
        </p>
      </div>
    )
  }

  const selectedItem = items.find((item) => item.id === selectedItemId)
  const supplierMappings = getSupplierMappings(selectedItemId)
  const pricingHistory = getPricingHistory(selectedItemId)

  const sortedMappings = [...supplierMappings]
  if (sortColumn) {
    sortedMappings.sort((a, b) => {
      const aValue = a[sortColumn as keyof typeof a]
      const bValue = b[sortColumn as keyof typeof b]

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortDirection === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue)
      }

      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1
      return 0
    })
  }

  return (
    <div className="space-y-4 p-4 neumorphic-card">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">{selectedItem?.name}</h2>
          <p className="text-sm text-muted-foreground">Item Code: {selectedItem?.id}</p>
        </div>
        <Button onClick={handleAddRow} disabled={isAddingRow}>
          <Plus className="mr-2 h-4 w-4" />
          Add Supplier
        </Button>
      </div>

      <Tabs defaultValue="suppliers" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="suppliers">Suppliers</TabsTrigger>
          <TabsTrigger value="history">Pricing History</TabsTrigger>
        </TabsList>

        <TabsContent value="suppliers" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <div className="rounded-md border overflow-x-auto">
                <table className="w-full min-w-[800px]">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="py-3 px-2 text-left text-xs font-medium">Preferred</th>
                      <th
                        className="py-3 px-2 text-left text-xs font-medium cursor-pointer"
                        onClick={() => handleSort("supplierName")}
                      >
                        <div className="flex items-center">
                          Supplier Name
                          {sortColumn === "supplierName" && <ArrowUpDown className="ml-1 h-3 w-3" />}
                        </div>
                      </th>
                      <th
                        className="py-3 px-2 text-left text-xs font-medium cursor-pointer"
                        onClick={() => handleSort("supplierId")}
                      >
                        <div className="flex items-center">
                          Supplier Code
                          {sortColumn === "supplierId" && <ArrowUpDown className="ml-1 h-3 w-3" />}
                        </div>
                      </th>
                      <th
                        className="py-3 px-2 text-left text-xs font-medium cursor-pointer"
                        onClick={() => handleSort("purchaseUOM")}
                      >
                        <div className="flex items-center">
                          Purchase UOM
                          {sortColumn === "purchaseUOM" && <ArrowUpDown className="ml-1 h-3 w-3" />}
                        </div>
                      </th>
                      <th className="py-3 px-2 text-left text-xs font-medium">Currency</th>
                      <th
                        className="py-3 px-2 text-left text-xs font-medium cursor-pointer"
                        onClick={() => handleSort("rate")}
                      >
                        <div className="flex items-center">
                          Rate
                          {sortColumn === "rate" && <ArrowUpDown className="ml-1 h-3 w-3" />}
                        </div>
                      </th>
                      <th
                        className="py-3 px-2 text-left text-xs font-medium cursor-pointer"
                        onClick={() => handleSort("leadTime")}
                      >
                        <div className="flex items-center">
                          Lead Time
                          {sortColumn === "leadTime" && <ArrowUpDown className="ml-1 h-3 w-3" />}
                        </div>
                      </th>
                      <th
                        className="py-3 px-2 text-center text-xs font-medium cursor-pointer"
                        onClick={() => handleSort("gst")}
                      >
                        <div className="flex items-center justify-center">
                          GST (%)
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger>
                                <Info className="ml-1 h-3 w-3 text-muted-foreground" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="text-xs max-w-xs">
                                  GST percentage applied to this item. If supplier has a different GST rate, it will
                                  override the default item GST.
                                </p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                          {sortColumn === "gst" && <ArrowUpDown className="ml-1 h-3 w-3" />}
                        </div>
                      </th>
                      <th
                        className="py-3 px-2 text-center text-xs font-medium cursor-pointer"
                        onClick={() => handleSort("status")}
                      >
                        <div className="flex items-center justify-center">
                          Status
                          {sortColumn === "status" && <ArrowUpDown className="ml-1 h-3 w-3" />}
                        </div>
                      </th>
                      <th className="py-3 px-2 text-center text-xs font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* New Row Form */}
                    {isAddingRow && (
                      <tr className="border-b bg-muted/20">
                        <td className="py-3 px-2 text-center">
                          <RadioGroup defaultValue="" className="flex">
                            <RadioGroupItem value="new" id="preferred-new" className="mx-auto" />
                          </RadioGroup>
                        </td>
                        <td className="py-3 px-2">
                          <Select
                            value={newRowData.supplierId}
                            onValueChange={(value) => setNewRowData({ ...newRowData, supplierId: value })}
                          >
                            <SelectTrigger className="h-8 w-full">
                              <SelectValue placeholder="Select supplier" />
                            </SelectTrigger>
                            <SelectContent>
                              {suppliers.map((supplier) => (
                                <SelectItem key={supplier.id} value={supplier.id}>
                                  {supplier.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="py-3 px-2 text-sm">
                          {newRowData.supplierId ? suppliers.find((s) => s.id === newRowData.supplierId)?.id : "-"}
                        </td>
                        <td className="py-3 px-2">
                          <Select
                            value={newRowData.purchaseUOM}
                            onValueChange={(value) => setNewRowData({ ...newRowData, purchaseUOM: value })}
                          >
                            <SelectTrigger className="h-8 w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Piece">Piece</SelectItem>
                              <SelectItem value="Dozen">Dozen</SelectItem>
                              <SelectItem value="Box">Box</SelectItem>
                              <SelectItem value="Carton">Carton</SelectItem>
                              <SelectItem value="Kg">Kg</SelectItem>
                              <SelectItem value="Meter">Meter</SelectItem>
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="py-3 px-2 text-sm">INR</td>
                        <td className="py-3 px-2">
                          <Input
                            type="number"
                            step="0.01"
                            placeholder="Rate"
                            className="h-8 w-full"
                            value={newRowData.rate}
                            onChange={(e) => setNewRowData({ ...newRowData, rate: e.target.value })}
                          />
                        </td>
                        <td className="py-3 px-2">
                          <Input
                            type="number"
                            placeholder="Days"
                            className="h-8 w-full"
                            value={newRowData.leadTime}
                            onChange={(e) => setNewRowData({ ...newRowData, leadTime: e.target.value })}
                          />
                        </td>
                        <td className="py-3 px-2">
                          <Input
                            type="number"
                            placeholder="GST %"
                            className="h-8 w-full"
                            value={newRowData.gst}
                            onChange={(e) => setNewRowData({ ...newRowData, gst: e.target.value })}
                          />
                        </td>
                        <td className="py-3 px-2">
                          <Select
                            value={newRowData.status}
                            onValueChange={(value) => setNewRowData({ ...newRowData, status: value })}
                          >
                            <SelectTrigger className="h-8 w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Active">Active</SelectItem>
                              <SelectItem value="Inactive">Inactive</SelectItem>
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="py-3 px-2 text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon" onClick={handleSaveNewRow}>
                              <Check className="h-4 w-4 text-green-600" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={handleCancelNewRow}>
                              <X className="h-4 w-4 text-red-600" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    )}

                    {/* Existing Rows */}
                    {sortedMappings.map((mapping) => (
                      <tr key={mapping.id} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-2 text-center">
                          <RadioGroup
                            defaultValue={mapping.isPreferred ? mapping.id : undefined}
                            onValueChange={(value) => handleSetPreferredSupplier(value)}
                            className="flex"
                          >
                            <RadioGroupItem value={mapping.id} id={`preferred-${mapping.id}`} className="mx-auto" />
                          </RadioGroup>
                        </td>
                        <td className="py-3 px-2 text-sm font-medium">{mapping.supplierName}</td>
                        <td className="py-3 px-2 text-sm">{mapping.supplierId}</td>

                        {/* Editable fields */}
                        {editingRow === mapping.id ? (
                          <>
                            <td className="py-3 px-2">
                              <Select
                                value={editRowData.purchaseUOM}
                                onValueChange={(value) => setEditRowData({ ...editRowData, purchaseUOM: value })}
                              >
                                <SelectTrigger className="h-8 w-full">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Piece">Piece</SelectItem>
                                  <SelectItem value="Dozen">Dozen</SelectItem>
                                  <SelectItem value="Box">Box</SelectItem>
                                  <SelectItem value="Carton">Carton</SelectItem>
                                  <SelectItem value="Kg">Kg</SelectItem>
                                  <SelectItem value="Meter">Meter</SelectItem>
                                </SelectContent>
                              </Select>
                            </td>
                            <td className="py-3 px-2 text-sm">INR</td>
                            <td className="py-3 px-2">
                              <Input
                                type="number"
                                step="0.01"
                                className="h-8 w-full"
                                value={editRowData.rate}
                                onChange={(e) => setEditRowData({ ...editRowData, rate: e.target.value })}
                              />
                            </td>
                            <td className="py-3 px-2">
                              <Input
                                type="number"
                                className="h-8 w-full"
                                value={editRowData.leadTime}
                                onChange={(e) => setEditRowData({ ...editRowData, leadTime: e.target.value })}
                              />
                            </td>
                            <td className="py-3 px-2">
                              <Input
                                type="number"
                                className="h-8 w-full"
                                value={editRowData.gst}
                                onChange={(e) => setEditRowData({ ...editRowData, gst: e.target.value })}
                              />
                            </td>
                            <td className="py-3 px-2">
                              <Select
                                value={editRowData.status}
                                onValueChange={(value) => setEditRowData({ ...editRowData, status: value })}
                              >
                                <SelectTrigger className="h-8 w-full">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Active">Active</SelectItem>
                                  <SelectItem value="Inactive">Inactive</SelectItem>
                                </SelectContent>
                              </Select>
                            </td>
                          </>
                        ) : (
                          <>
                            <td className="py-3 px-2 text-sm">{mapping.purchaseUOM}</td>
                            <td className="py-3 px-2 text-sm">{mapping.currency}</td>
                            <td className="py-3 px-2 text-sm">{mapping.rate.toFixed(2)}</td>
                            <td className="py-3 px-2 text-sm">{mapping.leadTime} days</td>
                            <td className="py-3 px-2 text-sm">{mapping.gst}%</td>
                            <td className="py-3 px-2 text-center text-sm">
                              <Badge variant={mapping.status === "Active" ? "default" : "secondary"}>
                                {mapping.status}
                              </Badge>
                            </td>
                          </>
                        )}

                        <td className="py-3 px-2 text-right">
                          <div className="flex justify-end gap-2">
                            {editingRow === mapping.id ? (
                              <>
                                <Button variant="ghost" size="icon" onClick={() => handleSaveEdit(mapping.id)}>
                                  <Check className="h-4 w-4 text-green-600" />
                                </Button>
                                <Button variant="ghost" size="icon" onClick={handleCancelEdit}>
                                  <X className="h-4 w-4 text-red-600" />
                                </Button>
                              </>
                            ) : (
                              <>
                                <Button variant="ghost" size="icon" onClick={() => handleEditRow(mapping)}>
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" onClick={() => handleDeleteMapping(mapping)}>
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}

                    {sortedMappings.length === 0 && !isAddingRow && (
                      <tr>
                        <td colSpan={10} className="p-4 text-center text-muted-foreground">
                          No supplier mappings found for this item.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardContent className="p-4">
              {pricingHistory.length > 0 ? (
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Pricing History</h3>
                  <div className="rounded-md border overflow-x-auto">
                    <table className="w-full min-w-[600px]">
                      <thead>
                        <tr className="border-b bg-muted/50">
                          <th className="py-3 px-4 text-left text-xs font-medium">Date</th>
                          <th className="py-3 px-4 text-left text-xs font-medium">Supplier</th>
                          <th className="py-3 px-4 text-left text-xs font-medium">Currency</th>
                          <th className="py-3 px-4 text-left text-xs font-medium">Rate</th>
                          <th className="py-3 px-4 text-left text-xs font-medium">Change</th>
                        </tr>
                      </thead>
                      <tbody>
                        {pricingHistory
                          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                          .map((record, index, array) => {
                            // Calculate price change percentage
                            let changePercent = 0
                            if (index < array.length - 1) {
                              const prevRecord = array.find(
                                (r) => r.supplierId === record.supplierId && new Date(r.date) < new Date(record.date),
                              )
                              if (prevRecord) {
                                changePercent = ((record.rate - prevRecord.rate) / prevRecord.rate) * 100
                              }
                            }

                            return (
                              <tr key={`${record.supplierId}-${record.date}`} className="border-b hover:bg-muted/50">
                                <td className="py-3 px-4 text-sm">{new Date(record.date).toLocaleDateString()}</td>
                                <td className="py-3 px-4 text-sm font-medium">{record.supplierName}</td>
                                <td className="py-3 px-4 text-sm">{record.currency}</td>
                                <td className="py-3 px-4 text-sm">{record.rate.toFixed(2)}</td>
                                <td className="py-3 px-4 text-sm">
                                  {changePercent !== 0 && (
                                    <span className={changePercent > 0 ? "text-red-500" : "text-green-500"}>
                                      {changePercent > 0 ? "+" : ""}
                                      {changePercent.toFixed(2)}%
                                    </span>
                                  )}
                                </td>
                              </tr>
                            )
                          })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="rounded-full bg-muted/50 p-3 mb-4">
                    <Info className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium">No Pricing History</h3>
                  <p className="text-muted-foreground mt-1 max-w-md">
                    There is no pricing history available for this item yet.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Item Mapping Detail Component (Supplier -> Item view)
function ItemMappingDetail({ selectedSupplierId }: { selectedSupplierId: string | null }) {
  const [sortColumn, setSortColumn] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")
  const [editingRow, setEditingRow] = useState<string | null>(null)
  const [isAddingRow, setIsAddingRow] = useState(false)
  const [newRowData, setNewRowData] = useState({
    itemId: "",
    purchaseUOM: "Piece",
    rate: "",
    leadTime: "",
    gst: "",
    status: "Active",
  })
  const [editRowData, setEditRowData] = useState<any>({})
  const { toast } = useToast()

  const getItemMappings = (supplierId: string) => {
    return supplierItemMappingsData[supplierId as keyof typeof supplierItemMappingsData] || []
  }

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortColumn(column)
      setSortDirection("asc")
    }
  }

  const handleSetPreferredItem = (mappingId: string) => {
    toast({
      title: "Preferred item updated",
      description: "This item has been set as preferred for the supplier.",
    })
  }

  const handleEditRow = (mapping: any) => {
    setEditingRow(mapping.id)
    setEditRowData({
      purchaseUOM: mapping.purchaseUOM,
      rate: mapping.rate,
      leadTime: mapping.leadTime,
      gst: mapping.gst,
      status: mapping.status,
    })
  }

  const handleSaveEdit = (mappingId: string) => {
    setEditingRow(null)
    toast({
      title: "Item mapping updated",
      description: "The item mapping has been updated successfully.",
    })
  }

  const handleCancelEdit = () => {
    setEditingRow(null)
  }

  const handleAddRow = () => {
    setIsAddingRow(true)
  }

  const handleSaveNewRow = () => {
    setIsAddingRow(false)
    toast({
      title: "Item added",
      description: "The new item has been added successfully.",
    })
    // Reset new row data
    setNewRowData({
      itemId: "",
      purchaseUOM: "Piece",
      rate: "",
      leadTime: "",
      gst: "",
      status: "Active",
    })
  }

  const handleCancelNewRow = () => {
    setIsAddingRow(false)
  }

  const handleDeleteMapping = (mapping: any) => {
    toast({
      title: "Item mapping deleted",
      description: `The mapping for ${mapping.itemName} has been deleted.`,
    })
  }

  if (!selectedSupplierId) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <div className="rounded-full bg-muted/50 p-3 mb-4">
          <Info className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium">No Supplier Selected</h3>
        <p className="text-muted-foreground mt-1">
          Select a supplier from the list to view and manage its item mappings.
        </p>
      </div>
    )
  }

  const selectedSupplier = suppliers.find((supplier) => supplier.id === selectedSupplierId)
  const itemMappings = getItemMappings(selectedSupplierId)

  const sortedMappings = [...itemMappings]
  if (sortColumn) {
    sortedMappings.sort((a, b) => {
      const aValue = a[sortColumn as keyof typeof a]
      const bValue = b[sortColumn as keyof typeof b]

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortDirection === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue)
      }

      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1
      return 0
    })
  }

  return (
    <div className="space-y-4 p-4 neumorphic-card">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">{selectedSupplier?.name}</h2>
          <p className="text-sm text-muted-foreground">Supplier Code: {selectedSupplier?.id}</p>
        </div>
        <Button onClick={handleAddRow} disabled={isAddingRow}>
          <Plus className="mr-2 h-4 w-4" />
          Add Item
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="rounded-md border overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="py-3 px-2 text-left text-xs font-medium">Preferred</th>
                  <th
                    className="py-3 px-2 text-left text-xs font-medium cursor-pointer"
                    onClick={() => handleSort("itemName")}
                  >
                    <div className="flex items-center">
                      Item Name
                      {sortColumn === "itemName" && <ArrowUpDown className="ml-1 h-3 w-3" />}
                    </div>
                  </th>
                  <th
                    className="py-3 px-2 text-left text-xs font-medium cursor-pointer"
                    onClick={() => handleSort("itemId")}
                  >
                    <div className="flex items-center">
                      Item Code
                      {sortColumn === "itemId" && <ArrowUpDown className="ml-1 h-3 w-3" />}
                    </div>
                  </th>
                  <th
                    className="py-3 px-2 text-left text-xs font-medium cursor-pointer"
                    onClick={() => handleSort("purchaseUOM")}
                  >
                    <div className="flex items-center">
                      Purchase UOM
                      {sortColumn === "purchaseUOM" && <ArrowUpDown className="ml-1 h-3 w-3" />}
                    </div>
                  </th>
                  <th className="py-3 px-2 text-left text-xs font-medium">Currency</th>
                  <th
                    className="py-3 px-2 text-left text-xs font-medium cursor-pointer"
                    onClick={() => handleSort("rate")}
                  >
                    <div className="flex items-center">
                      Rate
                      {sortColumn === "rate" && <ArrowUpDown className="ml-1 h-3 w-3" />}
                    </div>
                  </th>
                  <th
                    className="py-3 px-2 text-left text-xs font-medium cursor-pointer"
                    onClick={() => handleSort("leadTime")}
                  >
                    <div className="flex items-center">
                      Lead Time
                      {sortColumn === "leadTime" && <ArrowUpDown className="ml-1 h-3 w-3" />}
                    </div>
                  </th>
                  <th
                    className="py-3 px-2 text-left text-xs font-medium cursor-pointer"
                    onClick={() => handleSort("gst")}
                  >
                    <div className="flex items-center">GST (%)</div>
                  </th>
                  <th
                    className="py-3 px-2 text-left text-xs font-medium cursor-pointer"
                    onClick={() => handleSort("status")}
                  >
                    <div className="flex items-center">
                      Status
                      {sortColumn === "status" && <ArrowUpDown className="ml-1 h-3 w-3" />}
                    </div>
                  </th>
                  <th className="py-3 px-2 text-right text-xs font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* New Row Form */}
                {isAddingRow && (
                  <tr className="border-b bg-muted/20">
                    <td className="py-3 px-2 text-center">
                      <RadioGroup defaultValue="" className="flex">
                        <RadioGroupItem value="new" id="preferred-new" className="mx-auto" />
                      </RadioGroup>
                    </td>
                    <td className="py-3 px-2">
                      <Select
                        value={newRowData.itemId}
                        onValueChange={(value) => setNewRowData({ ...newRowData, itemId: value })}
                      >
                        <SelectTrigger className="h-8 w-full">
                          <SelectValue placeholder="Select item" />
                        </SelectTrigger>
                        <SelectContent>
                          {items.map((item) => (
                            <SelectItem key={item.id} value={item.id}>
                              {item.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="py-3 px-2 text-sm">
                      {newRowData.itemId ? items.find((i) => i.id === newRowData.itemId)?.id : "-"}
                    </td>
                    <td className="py-3 px-2">
                      <Select
                        value={newRowData.purchaseUOM}
                        onValueChange={(value) => setNewRowData({ ...newRowData, purchaseUOM: value })}
                      >
                        <SelectTrigger className="h-8 w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Piece">Piece</SelectItem>
                          <SelectItem value="Dozen">Dozen</SelectItem>
                          <SelectItem value="Box">Box</SelectItem>
                          <SelectItem value="Carton">Carton</SelectItem>
                          <SelectItem value="Kg">Kg</SelectItem>
                          <SelectItem value="Meter">Meter</SelectItem>
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="py-3 px-2 text-sm">INR</td>
                    <td className="py-3 px-2">
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="Rate"
                        className="h-8 w-full"
                        value={newRowData.rate}
                        onChange={(e) => setNewRowData({ ...newRowData, rate: e.target.value })}
                      />
                    </td>
                    <td className="py-3 px-2">
                      <Input
                        type="number"
                        placeholder="Days"
                        className="h-8 w-full"
                        value={newRowData.leadTime}
                        onChange={(e) => setNewRowData({ ...newRowData, leadTime: e.target.value })}
                      />
                    </td>
                    <td className="py-3 px-2">
                      <Input
                        type="number"
                        placeholder="GST %"
                        className="h-8 w-full"
                        value={newRowData.gst}
                        onChange={(e) => setNewRowData({ ...newRowData, gst: e.target.value })}
                      />
                    </td>
                    <td className="py-3 px-2">
                      <Select
                        value={newRowData.status}
                        onValueChange={(value) => setNewRowData({ ...newRowData, status: value })}
                      >
                        <SelectTrigger className="h-8 w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Active">Active</SelectItem>
                          <SelectItem value="Inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="py-3 px-2 text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={handleSaveNewRow}>
                          <Check className="h-4 w-4 text-green-600" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={handleCancelNewRow}>
                          <X className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                )}

                {/* Existing Rows */}
                {sortedMappings.map((mapping) => (
                  <tr key={mapping.id} className="border-b hover:bg-muted/50">
                    <td className="py-3 px-2 text-center">
                      <RadioGroup
                        defaultValue={mapping.isPreferred ? mapping.id : undefined}
                        onValueChange={(value) => handleSetPreferredItem(value)}
                        className="flex"
                      >
                        <RadioGroupItem value={mapping.id} id={`preferred-${mapping.id}`} className="mx-auto" />
                      </RadioGroup>
                    </td>
                    <td className="py-3 px-2 text-sm font-medium">{mapping.itemName}</td>
                    <td className="py-3 px-2 text-sm">{mapping.itemId}</td>

                    {/* Editable fields */}
                    {editingRow === mapping.id ? (
                      <>
                        <td className="py-3 px-2">
                          <Select
                            value={editRowData.purchaseUOM}
                            onValueChange={(value) => setEditRowData({ ...editRowData, purchaseUOM: value })}
                          >
                            <SelectTrigger className="h-8 w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Piece">Piece</SelectItem>
                              <SelectItem value="Dozen">Dozen</SelectItem>
                              <SelectItem value="Box">Box</SelectItem>
                              <SelectItem value="Carton">Carton</SelectItem>
                              <SelectItem value="Kg">Kg</SelectItem>
                              <SelectItem value="Meter">Meter</SelectItem>
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="py-3 px-2 text-sm">INR</td>
                        <td className="py-3 px-2">
                          <Input
                            type="number"
                            step="0.01"
                            className="h-8 w-full"
                            value={editRowData.rate}
                            onChange={(e) => setEditRowData({ ...editRowData, rate: e.target.value })}
                          />
                        </td>
                        <td className="py-3 px-2">
                          <Input
                            type="number"
                            className="h-8 w-full"
                            value={editRowData.leadTime}
                            onChange={(e) => setEditRowData({ ...editRowData, leadTime: e.target.value })}
                          />
                        </td>
                        <td className="py-3 px-2">
                          <Input
                            type="number"
                            className="h-8 w-full"
                            value={editRowData.gst}
                            onChange={(e) => setEditRowData({ ...editRowData, gst: e.target.value })}
                          />
                        </td>
                        <td className="py-3 px-2">
                          <Select
                            value={editRowData.status}
                            onValueChange={(value) => setEditRowData({ ...editRowData, status: value })}
                          >
                            <SelectTrigger className="h-8 w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Active">Active</SelectItem>
                              <SelectItem value="Inactive">Inactive</SelectItem>
                            </SelectContent>
                          </Select>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="py-3 px-2 text-sm">{mapping.purchaseUOM}</td>
                        <td className="py-3 px-2 text-sm">{mapping.currency}</td>
                        <td className="py-3 px-2 text-sm">{mapping.rate.toFixed(2)}</td>
                        <td className="py-3 px-2 text-sm">{mapping.leadTime} days</td>
                        <td className="py-3 px-2 text-sm">{mapping.gst}%</td>
                        <td className="py-3 px-2 text-sm">
                          <Badge variant={mapping.status === "Active" ? "default" : "secondary"}>
                            {mapping.status}
                          </Badge>
                        </td>
                      </>
                    )}

                    <td className="py-3 px-2 text-right">
                      <div className="flex justify-end gap-2">
                        {editingRow === mapping.id ? (
                          <>
                            <Button variant="ghost" size="icon" onClick={() => handleSaveEdit(mapping.id)}>
                              <Check className="h-4 w-4 text-green-600" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={handleCancelEdit}>
                              <X className="h-4 w-4 text-red-600" />
                            </Button>
                          </>
                        ) : (
                          <>
                            <Button variant="ghost" size="icon" onClick={() => handleEditRow(mapping)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => handleDeleteMapping(mapping)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {sortedMappings.length === 0 && !isAddingRow && (
                  <tr>
                    <td colSpan={10} className="p-4 text-center text-muted-foreground">
                      No item mappings found for this supplier.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
