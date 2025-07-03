"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  Plus,
  Truck,
  Building,
  FileText,
  Save,
  Send,
  Upload,
  X,
  Scan,
  AlertCircle,
  Camera,
  Paperclip,
  ArrowLeft,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BreadcrumbNavigation } from "@/components/layout/breadcrumb-navigation"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

// Mock data for suppliers
const suppliers = [
  { id: "SUP001", name: "ABC Enterprises" },
  { id: "SUP002", name: "XYZ Industries" },
  { id: "SUP003", name: "Global Supplies Co." },
  { id: "SUP004", name: "Tech Components Ltd." },
  { id: "SUP005", name: "Mega Distributors" },
]

// Mock data for departments
const departments = [
  { id: "DEP001", name: "Production" },
  { id: "DEP002", name: "Assembly" },
  { id: "DEP003", name: "Quality Control" },
  { id: "DEP004", name: "Packaging" },
  { id: "DEP005", name: "Warehouse" },
]

// Mock data for GRN references
const grnReferences = [
  {
    id: "GRN001",
    date: "2023-05-10",
    supplier: "SUP001",
    items: [
      {
        id: "ITM001",
        code: "RAW-1001",
        name: "Aluminum Sheet 2mm",
        uom: "Sheet",
        batch: "B2023-05",
        qtySupplied: 100,
        unitRate: 450,
      },
      {
        id: "ITM003",
        code: "RAW-1003",
        name: "Copper Wire 1.5mm",
        uom: "Roll",
        batch: "B2023-07",
        qtySupplied: 50,
        unitRate: 850,
      },
    ],
  },
  {
    id: "GRN002",
    date: "2023-05-12",
    supplier: "SUP002",
    items: [
      {
        id: "ITM002",
        code: "RAW-1002",
        name: "Steel Rod 10mm",
        uom: "Meter",
        batch: "B2023-06",
        qtySupplied: 200,
        unitRate: 120,
      },
      {
        id: "ITM005",
        code: "COMP-2002",
        name: "Circuit Board A1",
        uom: "Piece",
        batch: "B2023-09",
        qtySupplied: 80,
        unitRate: 350,
      },
    ],
  },
  {
    id: "GRN003",
    date: "2023-05-15",
    supplier: "SUP001",
    items: [
      {
        id: "ITM004",
        code: "COMP-2001",
        name: "Electric Motor 0.5HP",
        uom: "Piece",
        batch: "B2023-08",
        qtySupplied: 30,
        unitRate: 1200,
      },
    ],
  },
  {
    id: "GRN004",
    date: "2023-05-18",
    supplier: "SUP003",
    items: [
      {
        id: "ITM001",
        code: "RAW-1001",
        name: "Aluminum Sheet 2mm",
        uom: "Sheet",
        batch: "B2023-10",
        qtySupplied: 50,
        unitRate: 460,
      },
    ],
  },
  {
    id: "GRN005",
    date: "2023-05-20",
    supplier: "SUP004",
    items: [
      {
        id: "ITM005",
        code: "COMP-2002",
        name: "Circuit Board A1",
        uom: "Piece",
        batch: "B2023-11",
        qtySupplied: 120,
        unitRate: 340,
      },
    ],
  },
]

// Mock data for items
const items = [
  {
    id: "ITM001",
    code: "RAW-1001",
    name: "Aluminum Sheet 2mm",
    uom: "Sheet",
    batch: "B2023-05",
    qtySupplied: 100,
    unitRate: 450,
  },
  {
    id: "ITM002",
    code: "RAW-1002",
    name: "Steel Rod 10mm",
    uom: "Meter",
    batch: "B2023-06",
    qtySupplied: 200,
    unitRate: 120,
  },
  {
    id: "ITM003",
    code: "RAW-1003",
    name: "Copper Wire 1.5mm",
    uom: "Roll",
    batch: "B2023-07",
    qtySupplied: 50,
    unitRate: 850,
  },
  {
    id: "ITM004",
    code: "COMP-2001",
    name: "Electric Motor 0.5HP",
    uom: "Piece",
    batch: "B2023-08",
    qtySupplied: 30,
    unitRate: 1200,
  },
  {
    id: "ITM005",
    code: "COMP-2002",
    name: "Circuit Board A1",
    uom: "Piece",
    batch: "B2023-09",
    qtySupplied: 80,
    unitRate: 350,
  },
]

// Mock data for department items
const departmentItems = [
  {
    id: "DEPT001",
    code: "RAW-1001",
    name: "Aluminum Sheet 2mm",
    uom: "Sheet",
    qtyIssued: 50,
    department: "DEP001",
  },
  {
    id: "DEPT002",
    code: "RAW-1002",
    name: "Steel Rod 10mm",
    uom: "Meter",
    qtyIssued: 100,
    department: "DEP002",
  },
  {
    id: "DEPT003",
    code: "RAW-1003",
    name: "Copper Wire 1.5mm",
    uom: "Roll",
    qtyIssued: 25,
    department: "DEP001",
  },
  {
    id: "DEPT004",
    code: "COMP-2001",
    name: "Electric Motor 0.5HP",
    uom: "Piece",
    qtyIssued: 15,
    department: "DEP003",
  },
  {
    id: "DEPT005",
    code: "COMP-2002",
    name: "Circuit Board A1",
    uom: "Piece",
    qtyIssued: 40,
    department: "DEP002",
  },
]

// Return reasons
const returnReasons = [
  { id: "RSN001", name: "Damaged" },
  { id: "RSN002", name: "Expired" },
  { id: "RSN003", name: "Rejected" },
  { id: "RSN004", name: "Wrong Item" },
  { id: "RSN005", name: "Excess Quantity" },
  { id: "RSN006", name: "Quality Issues" },
  { id: "RSN007", name: "Others" },
]

// Return basis options
const returnBasisOptions = [
  { id: "BASIS001", name: "Excess" },
  { id: "BASIS002", name: "Unused" },
  { id: "BASIS003", name: "Rejected" },
]

// Status badge component
function StatusBadge({ status }: { status: string }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Draft":
        return "bg-gray-100 text-gray-800 hover:bg-gray-200"
      case "Pending Pickup":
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

// Editable cell component
function EditableCell({
  value,
  onChange,
  type = "text",
  max,
  min = 0,
}: {
  value: string | number
  onChange: (value: string | number) => void
  type?: "text" | "number"
  max?: number
  min?: number
}) {
  return (
    <Input
      type={type}
      value={value}
      onChange={(e) => onChange(type === "number" ? Number.parseFloat(e.target.value) : e.target.value)}
      className="h-8 w-full"
      max={max}
      min={min}
    />
  )
}

// Select cell component
function SelectCell({
  value,
  onChange,
  options,
}: {
  value: string
  onChange: (value: string) => void
  options: { id: string; name: string }[]
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="h-8 w-full">
        <SelectValue placeholder="Select" />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.id} value={option.id}>
            {option.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

// Generate a reference number
function generateReferenceNumber(prefix: string) {
  const date = new Date()
  const year = date.getFullYear().toString().slice(-2)
  const month = (date.getMonth() + 1).toString().padStart(2, "0")
  const day = date.getDate().toString().padStart(2, "0")
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0")
  return `${prefix}-${year}${month}${day}-${random}`
}

export default function ReturnsManagementPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("vendor")
  const [vendorItems, setVendorItems] = useState<
    {
      id: string
      itemId: string
      code: string
      name: string
      batch: string
      uom: string
      qtySupplied: number
      qtyReturning: number
      unitRate: number
      amount: number
      remarks: string
      selected: boolean
    }[]
  >([])
  const [departmentItems, setDepartmentItems] = useState<
    {
      id: string
      itemId: string
      code: string
      name: string
      uom: string
      qtyIssued: number
      qtyReturning: number
      returnBasis: string
      remarks: string
    }[]
  >([])
  const [selectedSupplier, setSelectedSupplier] = useState("")
  const [selectedGRN, setSelectedGRN] = useState("")
  const [returnDate, setReturnDate] = useState("")
  const [returnType, setReturnType] = useState("partial")
  const [returnReason, setReturnReason] = useState("")
  const [remarks, setRemarks] = useState("")
  const [status, setStatus] = useState("Draft")
  const [selectedDepartment, setSelectedDepartment] = useState("")
  const [referenceNo, setReferenceNo] = useState(generateReferenceNumber("RTN-V"))
  const [departmentReferenceNo, setDepartmentReferenceNo] = useState(generateReferenceNumber("RTN-D"))
  const [departmentReturnDate, setDepartmentReturnDate] = useState("")
  const [departmentReturnReason, setDepartmentReturnReason] = useState("")
  const [departmentRemarks, setDepartmentRemarks] = useState("")
  const [referenceIssueSlipNumber, setReferenceIssueSlipNumber] = useState("")
  const [returnedBy, setReturnedBy] = useState("")
  const [receivedBy, setReceivedBy] = useState("")
  const [showBarcodeScanner, setShowBarcodeScanner] = useState(false)
  const [showVendorAttachments, setShowVendorAttachments] = useState(false)
  const [showDepartmentAttachments, setShowDepartmentAttachments] = useState(false)
  const barcodeInputRef = useRef<HTMLInputElement>(null)
  const [availableGRNItems, setAvailableGRNItems] = useState<any[]>([])

  // Effect to set current date as default
  useEffect(() => {
    const today = new Date().toISOString().split("T")[0]
    setReturnDate(today)
    setDepartmentReturnDate(today)
  }, [])

  // Effect to filter items when supplier and GRN are selected
  useEffect(() => {
    if (selectedSupplier && selectedGRN && selectedGRN !== "no-grn") {
      const grn = grnReferences.find((g) => g.id === selectedGRN)
      if (grn) {
        // Map GRN items to the format needed for the table
        const mappedItems = grn.items.map((item) => ({
          id: `${item.id}-${Date.now()}`,
          itemId: item.id,
          code: item.code,
          name: item.name,
          batch: item.batch,
          uom: item.uom,
          qtySupplied: item.qtySupplied,
          qtyReturning: 0,
          unitRate: item.unitRate,
          amount: 0,
          remarks: "",
          selected: false,
        }))
        setAvailableGRNItems(mappedItems)
        // Clear the current vendor items
        setVendorItems([])
      }
    } else {
      setAvailableGRNItems([])
    }
  }, [selectedSupplier, selectedGRN])

  // Calculate totals for vendor returns
  const vendorTotalItems = vendorItems.length
  const vendorTotalValue = vendorItems.reduce((sum, item) => sum + item.amount, 0)

  // Calculate totals for department returns
  const departmentTotalItems = departmentItems.length
  const departmentTotalQty = departmentItems.reduce((sum, item) => sum + item.qtyReturning, 0)

  // Handle adding a vendor item
  const handleAddVendorItem = () => {
    const newItem = {
      id: `temp-${Date.now()}`,
      itemId: "",
      code: "",
      name: "",
      batch: "",
      uom: "",
      qtySupplied: 0,
      qtyReturning: 0,
      unitRate: 0,
      amount: 0,
      remarks: "",
      selected: true,
    }
    setVendorItems([...vendorItems, newItem])
  }

  // Handle adding a department item
  const handleAddDepartmentItem = () => {
    const newItem = {
      id: `temp-${Date.now()}`,
      itemId: "",
      code: "",
      name: "",
      uom: "",
      qtyIssued: 0,
      qtyReturning: 0,
      returnBasis: "",
      remarks: "",
    }
    setDepartmentItems([...departmentItems, newItem])
  }

  // Handle removing a vendor item
  const handleRemoveVendorItem = (id: string) => {
    setVendorItems(vendorItems.filter((item) => item.id !== id))
  }

  // Handle removing a department item
  const handleRemoveDepartmentItem = (id: string) => {
    setDepartmentItems(departmentItems.filter((item) => item.id !== id))
  }

  // Handle updating a vendor item
  const handleUpdateVendorItem = (id: string, field: string, value: any) => {
    setVendorItems(
      vendorItems.map((item) => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: value }

          // Auto-calculate amount when qty or rate changes
          if (field === "qtyReturning" || field === "unitRate") {
            updatedItem.amount = updatedItem.qtyReturning * updatedItem.unitRate
          }

          return updatedItem
        }
        return item
      }),
    )
  }

  // Handle updating a department item
  const handleUpdateDepartmentItem = (id: string, field: string, value: any) => {
    setDepartmentItems(
      departmentItems.map((item) => {
        if (item.id === id) {
          return { ...item, [field]: value }
        }
        return item
      }),
    )
  }

  // Handle selecting an item from the dropdown
  const handleSelectVendorItem = (id: string, itemId: string) => {
    const selectedItem = items.find((item) => item.id === itemId)
    if (selectedItem) {
      setVendorItems(
        vendorItems.map((item) => {
          if (item.id === id) {
            return {
              ...item,
              itemId: selectedItem.id,
              code: selectedItem.code,
              name: selectedItem.name,
              batch: selectedItem.batch,
              uom: selectedItem.uom,
              qtySupplied: selectedItem.qtySupplied,
              unitRate: selectedItem.unitRate,
              amount: 0, // Reset amount when item changes
              qtyReturning: 0, // Reset qty when item changes
            }
          }
          return item
        }),
      )
    }
  }

  // Handle selecting a department item from the dropdown
  const handleSelectDepartmentItem = (id: string, itemId: string) => {
    const selectedItem = departmentItems.find((item) => item.id === itemId)
    if (selectedItem) {
      setDepartmentItems(
        departmentItems.map((item) => {
          if (item.id === id) {
            return {
              ...item,
              itemId: selectedItem.id,
              code: selectedItem.code,
              name: selectedItem.name,
              uom: selectedItem.uom,
              qtyIssued: selectedItem.qtyIssued,
              qtyReturning: 0, // Reset qty when item changes
              returnBasis: "", // Reset basis when item changes
            }
          }
          return item
        }),
      )
    }
  }

  // Handle barcode scan
  const handleBarcodeScan = (e: React.FormEvent) => {
    e.preventDefault()
    if (barcodeInputRef.current) {
      const barcode = barcodeInputRef.current.value
      // In a real app, you would look up the item by barcode
      // For this demo, we'll just add the first item
      if (barcode && items.length > 0) {
        const selectedItem = items[0]
        if (activeTab === "vendor") {
          const newItem = {
            id: `scan-${Date.now()}`,
            itemId: selectedItem.id,
            code: selectedItem.code,
            name: selectedItem.name,
            batch: selectedItem.batch,
            uom: selectedItem.uom,
            qtySupplied: selectedItem.qtySupplied,
            qtyReturning: 1, // Default to 1
            unitRate: selectedItem.unitRate,
            amount: selectedItem.unitRate, // 1 * unitRate
            remarks: "",
            selected: true,
          }
          setVendorItems([...vendorItems, newItem])
        } else {
          const deptItem = departmentItems[0]
          const newItem = {
            id: `scan-${Date.now()}`,
            itemId: deptItem.id,
            code: deptItem.code,
            name: deptItem.name,
            uom: deptItem.uom,
            qtyIssued: deptItem.qtyIssued,
            qtyReturning: 1, // Default to 1
            returnBasis: returnBasisOptions[0].id,
            remarks: "",
          }
          setDepartmentItems([...departmentItems, newItem])
        }
        barcodeInputRef.current.value = ""
      }
    }
  }

  // Handle form submission
  const handleSubmit = (action: "save" | "submit") => {
    // In a real app, you would save the data to the server
    setStatus(action === "save" ? "Draft" : "Pending Pickup")
    // Show success message
    alert(`Return ${action === "save" ? "saved as draft" : "submitted"} successfully!`)
  }

  // Handle selecting GRN items to add to return
  const handleSelectGRNItem = (id: string, selected: boolean) => {
    setAvailableGRNItems(availableGRNItems.map((item) => (item.id === id ? { ...item, selected } : item)))
  }

  // Handle adding selected GRN items to the return
  const handleAddSelectedItems = () => {
    const selectedItems = availableGRNItems.filter((item) => item.selected)
    setVendorItems([...vendorItems, ...selectedItems])
    // Clear selection
    setAvailableGRNItems(availableGRNItems.map((item) => ({ ...item, selected: false })))
  }

  // Handle navigating to returns list
  const handleViewAllReturns = () => {
    router.push("/inventory/returns-management/list")
  }

  return (
    <div className="space-y-4 p-6">
      {/* Breadcrumb Navigation */}
      <BreadcrumbNavigation
        items={[
          { title: "Inventory", href: "/inventory" },
          { title: "Returns Management", href: "/inventory/returns-management" },
          { title: "Create Return", href: "/inventory/returns-management/create" },
        ]}
      />

      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="mr-2"
            onClick={() => router.push("/inventory/returns-management")}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold tracking-tight">Create Return</h1>
          <StatusBadge status={status} />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => setShowBarcodeScanner(!showBarcodeScanner)}>
            <Scan className="mr-2 h-4 w-4" />
            Scan Barcode
          </Button>
          <Button variant="outline" onClick={handleViewAllReturns}>
            <FileText className="mr-2 h-4 w-4" />
            View All Returns
          </Button>
        </div>
      </div>

      {/* Barcode Scanner */}
      {showBarcodeScanner && (
        <Card className="bg-muted/50">
          <CardContent className="pt-6">
            <form onSubmit={handleBarcodeScan} className="flex items-center gap-2">
              <Input
                ref={barcodeInputRef}
                type="text"
                placeholder="Scan barcode or enter item code"
                className="flex-1"
                autoFocus
              />
              <Button type="submit">
                <Scan className="mr-2 h-4 w-4" />
                Add Item
              </Button>
              <Button type="button" variant="ghost" onClick={() => setShowBarcodeScanner(false)}>
                <X className="h-4 w-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Main Content */}
      <Tabs defaultValue="vendor" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="vendor" className="flex items-center gap-2">
            <Truck className="h-4 w-4" />
            Return to Vendor
          </TabsTrigger>
          <TabsTrigger value="department" className="flex items-center gap-2">
            <Building className="h-4 w-4" />
            Return from Department
          </TabsTrigger>
        </TabsList>

        {/* Return to Vendor Tab */}
        <TabsContent value="vendor" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Return to Vendor Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="reference-no">Reference No.</Label>
                  <Input id="reference-no" value={referenceNo} readOnly className="bg-muted/50" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="supplier">Supplier Name</Label>
                  <Select value={selectedSupplier} onValueChange={setSelectedSupplier}>
                    <SelectTrigger id="supplier">
                      <SelectValue placeholder="Select Supplier" />
                    </SelectTrigger>
                    <SelectContent>
                      {suppliers.map((supplier) => (
                        <SelectItem key={supplier.id} value={supplier.id}>
                          {supplier.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="grn">GRN Number</Label>
                  <Select value={selectedGRN} onValueChange={setSelectedGRN}>
                    <SelectTrigger id="grn">
                      <SelectValue placeholder="Select GRN or No GRN" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="no-grn">No GRN (Direct Return)</SelectItem>
                      {grnReferences
                        .filter((grn) => !selectedSupplier || grn.supplier === selectedSupplier)
                        .map((grn) => (
                          <SelectItem key={grn.id} value={grn.id}>
                            {grn.id} ({grn.date})
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="return-date">Return Date</Label>
                  <Input
                    id="return-date"
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="return-type">Return Type</Label>
                  <Select value={returnType} onValueChange={setReturnType}>
                    <SelectTrigger id="return-type">
                      <SelectValue placeholder="Select Return Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="partial">Partial</SelectItem>
                      <SelectItem value="full">Full</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason">Return Reason</Label>
                  <Select value={returnReason} onValueChange={setReturnReason}>
                    <SelectTrigger id="reason">
                      <SelectValue placeholder="Select Reason" />
                    </SelectTrigger>
                    <SelectContent>
                      {returnReasons.map((reason) => (
                        <SelectItem key={reason.id} value={reason.id}>
                          {reason.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="attachments" className="flex items-center gap-2">
                    <Paperclip className="h-4 w-4" />
                    Attachments
                  </Label>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => setShowVendorAttachments(!showVendorAttachments)}
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    {showVendorAttachments ? "Hide Attachments" : "Add Attachments"}
                  </Button>
                </div>
              </div>

              {showVendorAttachments && (
                <div className="rounded-md border bg-muted/30 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <h4 className="text-sm font-medium">Upload Documents or Photos</h4>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Camera className="mr-2 h-4 w-4" />
                        Take Photo
                      </Button>
                      <Button size="sm" variant="outline">
                        <Upload className="mr-2 h-4 w-4" />
                        Upload File
                      </Button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <div className="flex h-24 w-24 items-center justify-center rounded-md border border-dashed">
                      <Plus className="h-8 w-8 text-muted-foreground" />
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="remarks">Remarks</Label>
                <Textarea
                  id="remarks"
                  placeholder="Enter any additional notes or remarks"
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* GRN Items Selection */}
          {selectedSupplier && selectedGRN && selectedGRN !== "no-grn" && availableGRNItems.length > 0 && (
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Available GRN Items</CardTitle>
                <Button
                  onClick={handleAddSelectedItems}
                  size="sm"
                  disabled={!availableGRNItems.some((item) => item.selected)}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Selected Items
                </Button>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[50px]">Select</TableHead>
                        <TableHead>Item Code & Name</TableHead>
                        <TableHead>Batch / Serial</TableHead>
                        <TableHead>UOM</TableHead>
                        <TableHead className="text-center">Qty Supplied</TableHead>
                        <TableHead className="text-right">Unit Rate (₹)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {availableGRNItems.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>
                            <Checkbox
                              checked={item.selected}
                              onCheckedChange={(checked) => handleSelectGRNItem(item.id, checked === true)}
                            />
                          </TableCell>
                          <TableCell>
                            <div className="font-medium">{item.code}</div>
                            <div className="text-xs text-muted-foreground">{item.name}</div>
                          </TableCell>
                          <TableCell>{item.batch}</TableCell>
                          <TableCell>{item.uom}</TableCell>
                          <TableCell className="text-center">{item.qtySupplied}</TableCell>
                          <TableCell className="text-right">{item.unitRate.toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Return Items</CardTitle>
              {(!selectedGRN || selectedGRN === "no-grn") && (
                <Button onClick={handleAddVendorItem} size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Item
                </Button>
              )}
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[180px]">Item Code & Name</TableHead>
                      <TableHead>Batch / Serial</TableHead>
                      <TableHead>UOM</TableHead>
                      <TableHead className="text-center">Qty Supplied</TableHead>
                      <TableHead className="text-center">Qty Returning</TableHead>
                      <TableHead className="text-right">Unit Rate (₹)</TableHead>
                      <TableHead className="text-right">Amount (₹)</TableHead>
                      <TableHead>Remarks</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {vendorItems.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={9} className="h-24 text-center">
                          No items added. Click "Add Item" to add return items.
                        </TableCell>
                      </TableRow>
                    ) : (
                      vendorItems.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>
                            <Select
                              value={item.itemId}
                              onValueChange={(value) => handleSelectVendorItem(item.id, value)}
                            >
                              <SelectTrigger className="h-8">
                                <SelectValue placeholder="Select Item" />
                              </SelectTrigger>
                              <SelectContent>
                                {items.map((i) => (
                                  <SelectItem key={i.id} value={i.id}>
                                    {i.code} - {i.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            {item.name && <div className="mt-1 text-xs text-muted-foreground">{item.name}</div>}
                          </TableCell>
                          <TableCell>{item.batch}</TableCell>
                          <TableCell>{item.uom}</TableCell>
                          <TableCell className="text-center">{item.qtySupplied}</TableCell>
                          <TableCell>
                            <EditableCell
                              type="number"
                              value={item.qtyReturning}
                              onChange={(value) => handleUpdateVendorItem(item.id, "qtyReturning", value)}
                              max={item.qtySupplied}
                            />
                            {item.qtyReturning > item.qtySupplied && (
                              <div className="mt-1 flex items-center text-xs text-red-500">
                                <AlertCircle className="mr-1 h-3 w-3" />
                                Exceeds supplied qty
                              </div>
                            )}
                          </TableCell>
                          <TableCell className="text-right">{item.unitRate.toLocaleString()}</TableCell>
                          <TableCell className="text-right">{item.amount.toLocaleString()}</TableCell>
                          <TableCell>
                            <EditableCell
                              value={item.remarks}
                              onChange={(value) => handleUpdateVendorItem(item.id, "remarks", value)}
                            />
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleRemoveVendorItem(item.id)}
                              className="h-8 w-8"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t bg-muted/50 px-6 py-4">
              <div className="flex items-center gap-4">
                <div>
                  <span className="text-sm font-medium">Total Items:</span>
                  <span className="ml-2 text-lg font-bold">{vendorTotalItems}</span>
                </div>
                <div>
                  <span className="text-sm font-medium">Total Value:</span>
                  <span className="ml-2 text-lg font-bold">₹{vendorTotalValue.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handleSubmit("save")}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Draft
                </Button>
                <Button onClick={() => handleSubmit("submit")}>
                  <Send className="mr-2 h-4 w-4" />
                  Submit Return
                </Button>
              </div>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* Return from Department Tab */}
        <TabsContent value="department" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Return from Department Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="dept-reference-no">Reference No.</Label>
                  <Input id="dept-reference-no" value={departmentReferenceNo} readOnly className="bg-muted/50" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                    <SelectTrigger id="department">
                      <SelectValue placeholder="Select Department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((department) => (
                        <SelectItem key={department.id} value={department.id}>
                          {department.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dept-return-date">Return Date</Label>
                  <Input
                    id="dept-return-date"
                    type="date"
                    value={departmentReturnDate}
                    onChange={(e) => setDepartmentReturnDate(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dept-reason">Return Reason</Label>
                  <Select value={departmentReturnReason} onValueChange={setDepartmentReturnReason}>
                    <SelectTrigger id="dept-reason">
                      <SelectValue placeholder="Select Reason" />
                    </SelectTrigger>
                    <SelectContent>
                      {returnReasons.map((reason) => (
                        <SelectItem key={reason.id} value={reason.id}>
                          {reason.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reference-issue-slip">Reference Issue Slip Number</Label>
                  <Input
                    id="reference-issue-slip"
                    placeholder="Enter issue slip number"
                    value={referenceIssueSlipNumber}
                    onChange={(e) => setReferenceIssueSlipNumber(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="returned-by">Returned By</Label>
                  <Input
                    id="returned-by"
                    placeholder="Enter name of person returning"
                    value={returnedBy}
                    onChange={(e) => setReturnedBy(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="received-by">Received By</Label>
                  <Input
                    id="received-by"
                    placeholder="Enter name of person receiving"
                    value={receivedBy}
                    onChange={(e) => setReceivedBy(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="attachments" className="flex items-center gap-2">
                    <Paperclip className="h-4 w-4" />
                    Attachments
                  </Label>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => setShowDepartmentAttachments(!showDepartmentAttachments)}
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    {showDepartmentAttachments ? "Hide Attachments" : "Add Attachments"}
                  </Button>
                </div>
              </div>

              {showDepartmentAttachments && (
                <div className="rounded-md border bg-muted/30 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <h4 className="text-sm font-medium">Upload Documents or Photos</h4>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Camera className="mr-2 h-4 w-4" />
                        Take Photo
                      </Button>
                      <Button size="sm" variant="outline">
                        <Upload className="mr-2 h-4 w-4" />
                        Upload File
                      </Button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <div className="flex h-24 w-24 items-center justify-center rounded-md border border-dashed">
                      <Plus className="h-8 w-8 text-muted-foreground" />
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="dept-remarks">Remarks</Label>
                <Textarea
                  id="dept-remarks"
                  placeholder="Enter any additional notes or remarks"
                  value={departmentRemarks}
                  onChange={(e) => setDepartmentRemarks(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Return Items</CardTitle>
              <Button onClick={handleAddDepartmentItem} size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Add Item
              </Button>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[180px]">Item Code & Name</TableHead>
                      <TableHead>UOM</TableHead>
                      <TableHead className="text-center">Original Issued Qty</TableHead>
                      <TableHead className="text-center">Qty Returned</TableHead>
                      <TableHead>Return Basis</TableHead>
                      <TableHead>Remarks</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {departmentItems.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="h-24 text-center">
                          No items added. Click "Add Item" to add return items.
                        </TableCell>
                      </TableRow>
                    ) : (
                      departmentItems.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>
                            <Select
                              value={item.itemId}
                              onValueChange={(value) => handleSelectDepartmentItem(item.id, value)}
                            >
                              <SelectTrigger className="h-8">
                                <SelectValue placeholder="Select Item" />
                              </SelectTrigger>
                              <SelectContent>
                                {departmentItems
                                  .filter((i) => !selectedDepartment || i.department === selectedDepartment)
                                  .map((i) => (
                                    <SelectItem key={i.id} value={i.id}>
                                      {i.code} - {i.name}
                                    </SelectItem>
                                  ))}
                              </SelectContent>
                            </Select>
                            {item.name && <div className="mt-1 text-xs text-muted-foreground">{item.name}</div>}
                          </TableCell>
                          <TableCell>{item.uom}</TableCell>
                          <TableCell className="text-center">{item.qtyIssued}</TableCell>
                          <TableCell>
                            <EditableCell
                              type="number"
                              value={item.qtyReturning}
                              onChange={(value) => handleUpdateDepartmentItem(item.id, "qtyReturning", value)}
                              max={item.qtyIssued}
                            />
                            {item.qtyReturning > item.qtyIssued && (
                              <div className="mt-1 flex items-center text-xs text-red-500">
                                <AlertCircle className="mr-1 h-3 w-3" />
                                Exceeds issued qty
                              </div>
                            )}
                          </TableCell>
                          <TableCell>
                            <SelectCell
                              value={item.returnBasis}
                              onChange={(value) => handleUpdateDepartmentItem(item.id, "returnBasis", value)}
                              options={returnBasisOptions}
                            />
                          </TableCell>
                          <TableCell>
                            <EditableCell
                              value={item.remarks}
                              onChange={(value) => handleUpdateDepartmentItem(item.id, "remarks", value)}
                            />
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleRemoveDepartmentItem(item.id)}
                              className="h-8 w-8"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t bg-muted/50 px-6 py-4">
              <div className="flex items-center gap-4">
                <div>
                  <span className="text-sm font-medium">Total Items:</span>
                  <span className="ml-2 text-lg font-bold">{departmentTotalItems}</span>
                </div>
                <div>
                  <span className="text-sm font-medium">Total Quantity:</span>
                  <span className="ml-2 text-lg font-bold">{departmentTotalQty}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handleSubmit("save")}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Draft
                </Button>
                <Button onClick={() => handleSubmit("submit")}>
                  <Send className="mr-2 h-4 w-4" />
                  Submit Return
                </Button>
              </div>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
