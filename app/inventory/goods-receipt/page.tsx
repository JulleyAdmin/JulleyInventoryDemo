"use client"

import { useState, useRef, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Barcode,
  Calendar,
  ChevronDown,
  FileText,
  Loader2,
  Plus,
  Printer,
  Save,
  Search,
  Truck,
  Upload,
  X,
  Check,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { toast } from "@/components/ui/use-toast"
import { useRouter } from "next/navigation"
import { Textarea } from "@/components/ui/textarea"
import { RouteGuard } from "@/lib/features/route-guard"

// Mock data for POs
const mockPOs = [
  { id: "PO-2023-001", vendor: "ABC Suppliers", date: "2023-05-15" },
  { id: "PO-2023-002", vendor: "XYZ Corporation", date: "2023-05-18" },
  { id: "PO-2023-003", vendor: "Global Traders", date: "2023-05-20" },
]

// Mock data for vendors
const mockVendors = [
  { id: "V001", name: "ABC Suppliers", address: "123 Supplier St, Vendor City" },
  { id: "V002", name: "XYZ Corporation", address: "456 Corp Ave, Business Town" },
  { id: "V003", name: "Global Traders", address: "789 Trade Blvd, Commerce City" },
]

// Mock data for locations
const mockLocations = [
  { id: "L001", name: "Main Warehouse" },
  { id: "L002", name: "North Depot" },
  { id: "L003", name: "South Warehouse" },
]

// Mock data for inward numbers (from gate management)
const mockInwardNumbers = [
  { id: "GIN-2024-001", vehicleNo: "MH-12-AB-1234", transporterName: "ABC Logistics", date: "2024-01-15" },
  { id: "GIN-2024-002", vehicleNo: "KA-05-CD-5678", transporterName: "XYZ Transport", date: "2024-01-15" },
  { id: "GIN-2024-003", vehicleNo: "TN-09-EF-9012", transporterName: "Quick Delivery", date: "2024-01-16" },
  { id: "GIN-2024-004", vehicleNo: "AP-28-GH-3456", transporterName: "Fast Logistics", date: "2024-01-16" },
]

// Mock data for cost centers
const mockCostCenters = [
  { id: "CC-001", name: "Production Department", code: "PROD-001" },
  { id: "CC-002", name: "Maintenance Department", code: "MAINT-001" },
  { id: "CC-003", name: "Quality Control", code: "QC-001" },
  { id: "CC-004", name: "Research & Development", code: "RND-001" },
]

// Mock data for receipt reasons
const mockReceiptReasons = [
  { id: "RR-001", name: "Emergency Purchase", description: "Urgent material requirement" },
  { id: "RR-002", name: "Sample/Trial", description: "Sample materials for testing" },
  { id: "RR-003", name: "Replacement", description: "Replacement for defective items" },
  { id: "RR-004", name: "Consignment", description: "Consignment stock" },
  { id: "RR-005", name: "Return Credit", description: "Return credit from vendor" },
]

// Generate a random GR number
const generateGRNumber = () => {
  return `GRN-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000)).padStart(4, "0")}`
}

export default function GREntryPage() {
  const router = useRouter()
  const [grNumber, setGrNumber] = useState(generateGRNumber())
  const [receiptMode, setReceiptMode] = useState<"po-based" | "direct">("po-based")
  const [selectedPO, setSelectedPO] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const [items, setItems] = useState<any[]>([])
  const [isFileUploadOpen, setIsFileUploadOpen] = useState(true) // Set to true by default
  const [poSearchQuery, setPoSearchQuery] = useState("")
  const [showPoDropdown, setShowPoDropdown] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const [uploadedFiles, setUploadedFiles] = useState({
    invoice: null,
    deliveryNote: null,
    eWayBill: null,
    inspectionReport: null,
  })

  // Add a new state for inspection data
  const [inspectionData, setInspectionData] = useState({
    inspectedBy: "",
    inspectionDate: new Date().toISOString().split("T")[0],
    status: "Passed",
    notes: "",
  })

  // New state variables for additional fields
  const [formData, setFormData] = useState({
    inwardNumber: "",
    invoiceNumber: "",
    reasonForReceipt: "",
    costCenter: "",
    receivingLocation: "",
  })

  // Function to handle PO selection
  const handlePOSelect = (poId: string) => {
    setIsLoading(true)
    setSelectedPO(poId)
    setPoSearchQuery(poId) // Update the search input with selected PO
    setShowPoDropdown(false) // Close the dropdown after selection

    // Simulate loading PO data
    setTimeout(() => {
      // Add some mock items based on the PO
      setItems([
        {
          id: "1",
          code: "ITM001",
          description: "Widget A",
          uom: "PCS",
          qtyOrdered: 100,
          qtyReceived: 100,
          qtyRejected: 0,
          gstRate: 18,
          rate: 50,
          total: 5000,
        },
        {
          id: "2",
          code: "ITM002",
          description: "Component B",
          uom: "BOX",
          qtyOrdered: 20,
          qtyReceived: 20,
          qtyRejected: 0,
          gstRate: 12,
          rate: 200,
          total: 4000,
        },
      ])
      setIsLoading(false)
      toast({
        title: "PO Loaded",
        description: `Purchase Order ${poId} has been loaded successfully.`,
      })
    }, 1000)
  }

  // Function to handle receipt mode change
  const handleReceiptModeChange = (mode: "po-based" | "direct") => {
    setReceiptMode(mode)
    if (mode === "direct") {
      setSelectedPO("")
      setPoSearchQuery("")
      setItems([])
    }
  }

  // Function to add a new item row
  const addItemRow = () => {
    setItems([
      ...items,
      {
        id: `new-${items.length + 1}`,
        code: "",
        description: "",
        uom: "",
        qtyOrdered: 0,
        qtyReceived: 0,
        qtyRejected: 0,
        gstRate: 0,
        rate: 0,
        total: 0,
      },
    ])
  }

  // Update the items state to include rejected quantity
  const updateItemQuantity = (id: string, field: "qtyReceived" | "qtyRejected", qty: number) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: qty }
          // Recalculate total based on received quantity
          if (field === "qtyReceived") {
            updatedItem.total = qty * item.rate
          }
          return updatedItem
        }
        return item
      }),
    )
  }

  // Function to handle file upload
  const handleFileUpload = (type: "invoice" | "deliveryNote" | "eWayBill" | "inspectionReport") => {
    // Simulate file upload
    setUploadedFiles({
      ...uploadedFiles,
      [type]: {
        name: `${type}-document.pdf`,
        size: "1.2 MB",
        type: "application/pdf",
        uploadedAt: new Date().toISOString(),
      },
    })

    toast({
      title: "File Uploaded",
      description: `${type.charAt(0).toUpperCase() + type.slice(1).replace(/([A-Z])/g, " $1")} has been uploaded successfully.`,
    })
  }

  // Function to remove uploaded file
  const removeUploadedFile = (type: "invoice" | "deliveryNote" | "eWayBill" | "inspectionReport") => {
    setUploadedFiles({
      ...uploadedFiles,
      [type]: null,
    })

    toast({
      title: "File Removed",
      description: `${type.charAt(0).toUpperCase() + type.slice(1).replace(/([A-Z])/g, " $1")} has been removed.`,
    })
  }

  // Add a function to handle inspection data changes
  const handleInspectionChange = (field: string, value: string) => {
    setInspectionData({
      ...inspectionData,
      [field]: value,
    })
  }

  // Function to handle GRN submission
  const handleSubmitGRN = () => {
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      toast({
        title: "GRN Submitted",
        description: `Goods Receipt Note ${grNumber} has been submitted successfully.`,
      })

      // Reset the form with a new GR number
      setGrNumber(generateGRNumber())
      setReceiptMode("po-based")
      setSelectedPO("")
      setPoSearchQuery("")
      setItems([])
      setUploadedFiles({
        invoice: null,
        deliveryNote: null,
        eWayBill: null,
        inspectionReport: null,
      })
      setInspectionData({
        inspectedBy: "",
        inspectionDate: new Date().toISOString().split("T")[0],
        status: "Passed",
        notes: "",
      })
      setIsLoading(false)

      // Optionally redirect to the GR list page
      // router.push('/inventory/goods-receipt/list')
    }, 1500)
  }

  // Calculate totals
  const subtotal = items.reduce((sum, item) => sum + item.total, 0)
  const gstAmount = items.reduce((sum, item) => sum + (item.total * item.gstRate) / 100, 0)
  const grandTotal = subtotal + gstAmount

  // Get filtered POs based on search query
  const filteredPOs = mockPOs.filter(
    (po) =>
      po.id.toLowerCase().includes(poSearchQuery.toLowerCase()) ||
      po.vendor.toLowerCase().includes(poSearchQuery.toLowerCase()),
  )

  // Focus the search input when the dropdown opens
  useEffect(() => {
    if (showPoDropdown && searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }, [showPoDropdown])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchInputRef.current &&
        !searchInputRef.current.contains(event.target as Node) &&
        !(event.target as HTMLElement).closest(".po-dropdown")
      ) {
        setShowPoDropdown(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return (
    <RouteGuard
      feature="goodsReceipt"
      fallbackMessage="Goods Receipt Notes feature is not available with your current subscription. Please enable it in Feature Management to access this functionality."
    >
      <div className="container mx-auto py-6 space-y-6 pb-20">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">GR Entry</h1>
            <p className="text-muted-foreground">Create a new goods receipt note</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-sm px-3 py-1">
              {grNumber}
            </Badge>
            <Badge variant="outline" className="text-sm px-3 py-1">
              <Calendar className="h-3.5 w-3.5 mr-1" />
              {new Date().toLocaleDateString()}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel - 1/3 width */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Receipt Mode</CardTitle>
                <CardDescription>Select how you want to create this receipt</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs
                  defaultValue="po-based"
                  onValueChange={(value) => handleReceiptModeChange(value as "po-based" | "direct")}
                >
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="po-based">PO-Based</TabsTrigger>
                    <TabsTrigger value="direct">Direct Receipt</TabsTrigger>
                  </TabsList>
                  <TabsContent value="po-based" className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label htmlFor="po-search">Search Purchase Order</Label>
                      <div className="relative">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
                        <Input
                          id="po-search"
                          ref={searchInputRef}
                          placeholder="Enter PO number"
                          className="pl-8"
                          value={poSearchQuery}
                          onChange={(e) => {
                            setPoSearchQuery(e.target.value)
                            setShowPoDropdown(true)
                          }}
                          onClick={() => setShowPoDropdown(true)}
                        />

                        {showPoDropdown && (
                          <div className="absolute z-10 w-full mt-1 bg-background border rounded-md shadow-lg po-dropdown">
                            <div className="p-2">
                              <ScrollArea className="h-[250px]">
                                <div className="space-y-1 p-1">
                                  {filteredPOs.length > 0 ? (
                                    filteredPOs.map((po) => (
                                      <div
                                        key={po.id}
                                        className="p-2 rounded-md cursor-pointer hover:bg-muted transition-colors"
                                        onClick={() => handlePOSelect(po.id)}
                                      >
                                        <div className="font-medium">{po.id}</div>
                                        <div className="text-sm text-muted-foreground">{po.vendor}</div>
                                        <div className="text-xs text-muted-foreground">Date: {po.date}</div>
                                      </div>
                                    ))
                                  ) : (
                                    <div className="p-3 text-center text-muted-foreground">
                                      No purchase orders found
                                    </div>
                                  )}
                                </div>
                              </ScrollArea>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="receiving-location">Receiving Location</Label>
                      <Select 
                        value={formData.receivingLocation} 
                        onValueChange={(value) => setFormData({...formData, receivingLocation: value})}
                      >
                        <SelectTrigger id="receiving-location">
                          <SelectValue placeholder="Select receiving location" />
                        </SelectTrigger>
                        <SelectContent>
                          {mockLocations.map((location) => (
                            <SelectItem key={location.id} value={location.id}>
                              {location.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="inward-number-po">Inward Number</Label>
                      <Select 
                        value={formData.inwardNumber} 
                        onValueChange={(value) => setFormData({...formData, inwardNumber: value})}
                      >
                        <SelectTrigger id="inward-number-po">
                          <SelectValue placeholder="Select inward number" />
                        </SelectTrigger>
                        <SelectContent>
                          {mockInwardNumbers.map((inward) => (
                            <SelectItem key={inward.id} value={inward.id}>
                              <div className="flex flex-col">
                                <span className="font-medium">{inward.id}</span>
                                <span className="text-xs text-muted-foreground">
                                  {inward.vehicleNo} - {inward.transporterName}
                                </span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="invoice-number-po">Invoice Number</Label>
                      <Input 
                        id="invoice-number-po" 
                        placeholder="Enter invoice number"
                        value={formData.invoiceNumber}
                        onChange={(e) => setFormData({...formData, invoiceNumber: e.target.value})}
                      />
                    </div>
                  </TabsContent>
                  <TabsContent value="direct" className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label htmlFor="vendor">Select Vendor</Label>
                      <Select>
                        <SelectTrigger id="vendor">
                          <SelectValue placeholder="Select vendor" />
                        </SelectTrigger>
                        <SelectContent>
                          {mockVendors.map((vendor) => (
                            <SelectItem key={vendor.id} value={vendor.id}>
                              {vendor.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Receiving Location</Label>
                      <Select>
                        <SelectTrigger id="location">
                          <SelectValue placeholder="Select location" />
                        </SelectTrigger>
                        <SelectContent>
                          {mockLocations.map((location) => (
                            <SelectItem key={location.id} value={location.id}>
                              {location.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="inward-number-direct">Inward Number</Label>
                      <Select 
                        value={formData.inwardNumber} 
                        onValueChange={(value) => setFormData({...formData, inwardNumber: value})}
                      >
                        <SelectTrigger id="inward-number-direct">
                          <SelectValue placeholder="Select inward number" />
                        </SelectTrigger>
                        <SelectContent>
                          {mockInwardNumbers.map((inward) => (
                            <SelectItem key={inward.id} value={inward.id}>
                              <div className="flex flex-col">
                                <span className="font-medium">{inward.id}</span>
                                <span className="text-xs text-muted-foreground">
                                  {inward.vehicleNo} - {inward.transporterName}
                                </span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="invoice-no">Invoice Number</Label>
                      <Input 
                        id="invoice-no" 
                        placeholder="Enter invoice number"
                        value={formData.invoiceNumber}
                        onChange={(e) => setFormData({...formData, invoiceNumber: e.target.value})}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="invoice-date">Invoice Date</Label>
                      <Input id="invoice-date" type="date" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reason-receipt">Reason for Receipt</Label>
                      <Select 
                        value={formData.reasonForReceipt} 
                        onValueChange={(value) => setFormData({...formData, reasonForReceipt: value})}
                      >
                        <SelectTrigger id="reason-receipt">
                          <SelectValue placeholder="Select reason for receipt" />
                        </SelectTrigger>
                        <SelectContent>
                          {mockReceiptReasons.map((reason) => (
                            <SelectItem key={reason.id} value={reason.id}>
                              <div className="flex flex-col">
                                <span className="font-medium">{reason.name}</span>
                                <span className="text-xs text-muted-foreground">
                                  {reason.description}
                                </span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cost-center">Cost Center</Label>
                      <Select 
                        value={formData.costCenter} 
                        onValueChange={(value) => setFormData({...formData, costCenter: value})}
                      >
                        <SelectTrigger id="cost-center">
                          <SelectValue placeholder="Select cost center" />
                        </SelectTrigger>
                        <SelectContent>
                          {mockCostCenters.map((center) => (
                            <SelectItem key={center.id} value={center.id}>
                              <div className="flex flex-col">
                                <span className="font-medium">{center.name}</span>
                                <span className="text-xs text-muted-foreground">
                                  {center.code}
                                </span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - 2/3 width */}
          <div className="lg:col-span-2 space-y-6">
            {/* PO Details Card - Only shown when a PO is selected */}
            {selectedPO && receiptMode === "po-based" && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>PO Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground">PO Number</div>
                      <div className="font-medium">{selectedPO}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Vendor</div>
                      <div>{mockPOs.find((po) => po.id === selectedPO)?.vendor}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">PO Date</div>
                      <div>{mockPOs.find((po) => po.id === selectedPO)?.date}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Items</div>
                      <div>{items.length}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Line Items</CardTitle>
                  <CardDescription>Items being received</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={addItemRow}>
                    <Plus className="h-4 w-4 mr-1" />
                    Add Item
                  </Button>
                  <Button variant="outline" size="sm">
                    <Barcode className="h-4 w-4 mr-1" />
                    Scan Barcode
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="flex justify-center items-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  </div>
                ) : (
                  <div className="border rounded-md">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[100px]">Item Code</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead className="w-[80px]">UOM</TableHead>
                          <TableHead className="w-[100px]">Qty Ordered</TableHead>
                          <TableHead className="w-[100px]">Qty Received</TableHead>
                          <TableHead className="w-[100px]">Qty Rejected</TableHead>
                          <TableHead className="w-[80px]">GST %</TableHead>
                          <TableHead className="w-[100px]">Rate</TableHead>
                          <TableHead className="w-[100px] text-right">Total</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {items.length > 0 ? (
                          items.map((item) => (
                            <TableRow key={item.id}>
                              <TableCell>{item.code}</TableCell>
                              <TableCell>{item.description}</TableCell>
                              <TableCell>{item.uom}</TableCell>
                              <TableCell>{item.qtyOrdered}</TableCell>
                              <TableCell>
                                <Input
                                  type="number"
                                  value={item.qtyReceived}
                                  onChange={(e) =>
                                    updateItemQuantity(item.id, "qtyReceived", Number.parseInt(e.target.value))
                                  }
                                  className="h-8 w-20"
                                />
                              </TableCell>
                              <TableCell>
                                <Input
                                  type="number"
                                  value={item.qtyRejected}
                                  onChange={(e) =>
                                    updateItemQuantity(item.id, "qtyRejected", Number.parseInt(e.target.value))
                                  }
                                  className="h-8 w-20"
                                />
                              </TableCell>
                              <TableCell>{item.gstRate}%</TableCell>
                              <TableCell>₹{item.rate.toFixed(2)}</TableCell>
                              <TableCell className="text-right">₹{item.total.toFixed(2)}</TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={9} className="text-center py-4 text-muted-foreground">
                              {receiptMode === "po-based"
                                ? "Select a purchase order to load items"
                                : "Add items to the receipt"}
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                )}

                {items.length > 0 && (
                  <div className="mt-4 space-y-2 border-t pt-4">
                    <div className="flex justify-between">
                      <span className="font-medium">Subtotal:</span>
                      <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">GST:</span>
                      <span>₹{gstAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold">
                      <span>Grand Total:</span>
                      <span>₹{grandTotal.toFixed(2)}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg">Document Uploads</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsFileUploadOpen(!isFileUploadOpen)}
                  className="h-8 w-8 p-0"
                >
                  <ChevronDown className={`h-5 w-5 transition-transform ${isFileUploadOpen ? "rotate-180" : ""}`} />
                </Button>
              </CardHeader>
              {isFileUploadOpen && (
                <CardContent className="pt-0">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="border-dashed">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-center">
                          <CardTitle className="text-sm">Invoice</CardTitle>
                          {!uploadedFiles.invoice && (
                            <Badge variant="outline" className="text-xs">
                              Required
                            </Badge>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        {uploadedFiles.invoice ? (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <FileText className="h-4 w-4 mr-2 text-muted-foreground" />
                                <span className="text-sm truncate max-w-[150px]">{uploadedFiles.invoice.name}</span>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => removeUploadedFile("invoice")}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {uploadedFiles.invoice.size} • Uploaded{" "}
                              {new Date(uploadedFiles.invoice.uploadedAt).toLocaleTimeString()}
                            </div>
                            <Badge variant="secondary" className="text-xs">
                              <Check className="h-3 w-3 mr-1" />
                              Uploaded
                            </Badge>
                          </div>
                        ) : (
                          <div
                            className="flex flex-col items-center justify-center h-24 border border-dashed rounded-md bg-muted/50 cursor-pointer hover:bg-muted/70 transition-colors"
                            onClick={() => handleFileUpload("invoice")}
                          >
                            <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                            <span className="text-sm text-muted-foreground">Click to upload</span>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <Card className="border-dashed">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-center">
                          <CardTitle className="text-sm">Delivery Note</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        {uploadedFiles.deliveryNote ? (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <FileText className="h-4 w-4 mr-2 text-muted-foreground" />
                                <span className="text-sm truncate max-w-[150px]">
                                  {uploadedFiles.deliveryNote.name}
                                </span>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => removeUploadedFile("deliveryNote")}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {uploadedFiles.deliveryNote.size} • Uploaded{" "}
                              {new Date(uploadedFiles.deliveryNote.uploadedAt).toLocaleTimeString()}
                            </div>
                            <Badge variant="secondary" className="text-xs">
                              <Check className="h-3 w-3 mr-1" />
                              Uploaded
                            </Badge>
                          </div>
                        ) : (
                          <div
                            className="flex flex-col items-center justify-center h-24 border border-dashed rounded-md bg-muted/50 cursor-pointer hover:bg-muted/70 transition-colors"
                            onClick={() => handleFileUpload("deliveryNote")}
                          >
                            <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                            <span className="text-sm text-muted-foreground">Click to upload</span>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <Card className="border-dashed">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-center">
                          <CardTitle className="text-sm">E-Way Bill</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        {uploadedFiles.eWayBill ? (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <FileText className="h-4 w-4 mr-2 text-muted-foreground" />
                                <span className="text-sm truncate max-w-[150px]">{uploadedFiles.eWayBill.name}</span>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => removeUploadedFile("eWayBill")}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {uploadedFiles.eWayBill.size} • Uploaded{" "}
                              {new Date(uploadedFiles.eWayBill.uploadedAt).toLocaleTimeString()}
                            </div>
                            <Badge variant="secondary" className="text-xs">
                              <Check className="h-3 w-3 mr-1" />
                              Uploaded
                            </Badge>
                          </div>
                        ) : (
                          <div
                            className="flex flex-col items-center justify-center h-24 border border-dashed rounded-md bg-muted/50 cursor-pointer hover:bg-muted/70 transition-colors"
                            onClick={() => handleFileUpload("eWayBill")}
                          >
                            <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                            <span className="text-sm text-muted-foreground">Click to upload</span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              )}
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg">Inspection Report</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsFileUploadOpen(!isFileUploadOpen)}
                  className="h-8 w-8 p-0"
                >
                  <ChevronDown className={`h-5 w-5 transition-transform ${isFileUploadOpen ? "rotate-180" : ""}`} />
                </Button>
              </CardHeader>
              {isFileUploadOpen && (
                <CardContent className="pt-0 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="inspected-by">Inspected By</Label>
                      <Input
                        id="inspected-by"
                        value={inspectionData.inspectedBy}
                        onChange={(e) => handleInspectionChange("inspectedBy", e.target.value)}
                        placeholder="Enter inspector name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="inspection-date">Inspection Date</Label>
                      <Input
                        id="inspection-date"
                        type="date"
                        value={inspectionData.inspectionDate}
                        onChange={(e) => handleInspectionChange("inspectionDate", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="inspection-status">Inspection Status</Label>
                      <Select
                        value={inspectionData.status}
                        onValueChange={(value) => handleInspectionChange("status", value)}
                      >
                        <SelectTrigger id="inspection-status">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Passed">Passed</SelectItem>
                          <SelectItem value="Failed">Failed</SelectItem>
                          <SelectItem value="Conditional">Conditional Pass</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="inspection-report">Inspection Report</Label>
                      {uploadedFiles.inspectionReport ? (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <FileText className="h-4 w-4 mr-2 text-muted-foreground" />
                              <span className="text-sm truncate max-w-[150px]">
                                {uploadedFiles.inspectionReport.name}
                              </span>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6"
                              onClick={() => removeUploadedFile("inspectionReport")}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {uploadedFiles.inspectionReport.size} • Uploaded{" "}
                            {new Date(uploadedFiles.inspectionReport.uploadedAt).toLocaleTimeString()}
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            <Check className="h-3 w-3 mr-1" />
                            Uploaded
                          </Badge>
                        </div>
                      ) : (
                        <div
                          className="flex flex-col items-center justify-center h-24 border border-dashed rounded-md bg-muted/50 cursor-pointer hover:bg-muted/70 transition-colors"
                          onClick={() => handleFileUpload("inspectionReport")}
                        >
                          <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                          <span className="text-sm text-muted-foreground">Click to upload</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="inspection-notes">Inspection Notes</Label>
                    <Textarea
                      id="inspection-notes"
                      placeholder="Enter inspection notes, quality observations, or any special handling instructions"
                      value={inspectionData.notes}
                      onChange={(e) => handleInspectionChange("notes", e.target.value)}
                      className="min-h-[100px]"
                    />
                  </div>

                  {items.some((item) => item.qtyRejected > 0) && (
                    <div className="p-4 border rounded-md bg-amber-50 dark:bg-amber-950/20">
                      <div className="flex items-start">
                        <div className="mr-3 mt-0.5">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5 text-amber-500"
                          >
                            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                            <line x1="12" y1="9" x2="12" y2="13"></line>
                            <line x1="12" y1="17" x2="12.01" y2="17"></line>
                          </svg>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-amber-800 dark:text-amber-200">
                            Rejected Items Detected
                          </h4>
                          <p className="mt-1 text-sm text-amber-700 dark:text-amber-300">
                            Please ensure you've provided inspection details and reason for rejection. Consider creating
                            a return request for rejected items.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              )}
            </Card>
          </div>
        </div>

        {/* Sticky Action Bar */}
        <div className="fixed bottom-0 left-0 right-0 border-t bg-background p-4 flex justify-between items-center z-10">
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <Printer className="h-4 w-4 mr-2" />
              Print Labels
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline">Cancel</Button>
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button onClick={handleSubmitGRN} disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Truck className="h-4 w-4 mr-2" />
                  Submit GRN
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </RouteGuard>
  )
}
