"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { DatePicker } from "@/components/ui/date-picker"
import { useToast } from "@/hooks/use-toast"
import { 
  Plus, 
  Trash2, 
  Upload, 
  FileText, 
  Save,
  Send,
  Info,
  Calculator,
  Link2,
  Truck,
  Package,
  IndianRupee,
  ChevronDown,
  ChevronRight
} from "lucide-react"
import { mockVendors } from "@/data/invoice-data"
import { grnData } from "@/data/grn-data"
import { cn } from "@/lib/utils"
import { format, addDays } from "date-fns"
import type { InvoiceItem } from "@/types/invoice"

export default function CreateInvoicePage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("details")
  
  const [formData, setFormData] = useState({
    invoice_number: generateInvoiceNumber(),
    invoice_date: new Date(),
    vendor_id: "",
    po_reference: "",
    grn_reference: "",
    payment_terms: "Net 30",
    place_of_supply: "Maharashtra",
    gst_type: "CGST+SGST" as "CGST+SGST" | "IGST",
    
    transporter_name: "",
    vehicle_number: "",
    delivery_mode: "",
    
    handling_charges: 0,
    other_charges: 0,
    discount_amount: 0,
    
    attachments: [] as File[]
  })
  
  // New structure for nested GRN items
  const [selectedGrns, setSelectedGrns] = useState<{
    id: string;
    grnNumber: string;
    poReference: string;
    vendor: string;
    items: Array<Partial<InvoiceItem & { grn_item_id: string }>>;
    isExpanded: boolean;
  }[]>([])

  const [grnSearchQuery, setGrnSearchQuery] = useState("")
  const [showGrnDropdown, setShowGrnDropdown] = useState(false)
  const [isUploading, setIsUploading] = useState(false)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (!target.closest('.grn-dropdown-container')) {
        setShowGrnDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const paymentTermsOptions = [
    { value: "Immediate", label: "Immediate" },
    { value: "Net 7", label: "Net 7 Days" },
    { value: "Net 15", label: "Net 15 Days" },
    { value: "Net 30", label: "Net 30 Days" },
    { value: "Net 45", label: "Net 45 Days" },
    { value: "Net 60", label: "Net 60 Days" },
  ]

  const deliveryModes = ["Road", "Rail", "Air", "Sea", "Courier"]

  const statesOfIndia = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ]

  function generateInvoiceNumber() {
    const year = new Date().getFullYear()
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
    return `INV-${year}-${random}`
  }

  const calculateDueDate = () => {
    const days = formData.payment_terms.match(/\d+/)?.[0]
    if (days) {
      return addDays(formData.invoice_date, parseInt(days))
    }
    return formData.invoice_date
  }

  const updateGSTType = (placeOfSupply: string) => {
    const vendorState = formData.vendor_id ? "Maharashtra" : "" // In real app, get from vendor data
    const newGSTType = placeOfSupply === vendorState ? "CGST+SGST" : "IGST"
    
    setFormData(prev => ({ ...prev, place_of_supply: placeOfSupply, gst_type: newGSTType }))
    
    // Update GST rates for all items in selected GRNs
    setSelectedGrns(prev => prev.map(grn => ({
      ...grn,
      items: grn.items.map(item => ({
      ...item,
      cgst_rate: newGSTType === "CGST+SGST" ? item.tax_rate! / 2 : 0,
      sgst_rate: newGSTType === "CGST+SGST" ? item.tax_rate! / 2 : 0,
      igst_rate: newGSTType === "IGST" ? item.tax_rate! : 0
      }))
    })))
  }

  // Handle GRN selection
  const handleGrnSelect = (grn: any) => {
    // Check if GRN is already selected
    if (selectedGrns.some(selectedGrn => selectedGrn.id === grn.id)) {
      return // Don't add duplicate GRNs
    }

    const grnItems = grn.items.map((item: any) => ({
      grn_item_id: `${grn.id}_${item.itemCode}`,
      product_id: item.itemCode,
      description: item.itemName,
      hsn_code: "", // Would need to be mapped from item master
      quantity: item.acceptedQuantity,
      unit: item.uom,
      unit_price: item.rate,
      discount_percent: 0,
      tax_rate: item.taxRate,
      cgst_rate: formData.gst_type === "CGST+SGST" ? item.taxRate / 2 : 0,
      sgst_rate: formData.gst_type === "CGST+SGST" ? item.taxRate / 2 : 0,
      igst_rate: formData.gst_type === "IGST" ? item.taxRate : 0
    }))

    const newGrnEntry = {
      id: grn.id,
      grnNumber: grn.grnNumber,
      poReference: grn.poReference,
      vendor: grn.vendor,
      items: grnItems,
      isExpanded: true
    }

    setSelectedGrns([...selectedGrns, newGrnEntry])
    setShowGrnDropdown(false)
    setGrnSearchQuery("")
  }

  const removeGrn = (grnId: string) => {
    setSelectedGrns(selectedGrns.filter(grn => grn.id !== grnId))
  }

  const toggleGrnExpansion = (grnId: string) => {
    setSelectedGrns(prev => prev.map(grn => 
      grn.id === grnId ? { ...grn, isExpanded: !grn.isExpanded } : grn
    ))
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    
    try {
      // In a real application, you would send the file to a backend service
      // that uses OCR/AI to extract invoice data
      
      // Simulating file processing delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock extracted data - in real app this would come from your OCR/AI service
      const extractedData = {
        invoice_number: `INV-2024-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
        invoice_date: new Date(),
        vendor_id: "vendor-001",
        payment_terms: "Net 30",
        place_of_supply: "Maharashtra",
        transporter_name: "ABC Transport",
        vehicle_number: "MH12AB1234",
        delivery_mode: "Road",
        handling_charges: 500,
        other_charges: 200,
        discount_amount: 1000,
        // Mock line items
        lineItems: [
          {
            grn_item_id: "mock_grn_001",
            product_id: "ITEM001",
            description: "Sample Product 1",
            hsn_code: "8471",
            quantity: 10,
            unit: "PCS",
            unit_price: 1000,
            discount_percent: 5,
            tax_rate: 18
          },
          {
            grn_item_id: "mock_grn_002", 
            product_id: "ITEM002",
            description: "Sample Product 2",
            hsn_code: "8472",
            quantity: 5,
            unit: "PCS",
            unit_price: 2000,
            discount_percent: 0,
            tax_rate: 18
          }
        ]
      }

      // Auto-populate form data
      setFormData(prev => ({
        ...prev,
        invoice_number: extractedData.invoice_number,
        invoice_date: extractedData.invoice_date,
        vendor_id: extractedData.vendor_id,
        payment_terms: extractedData.payment_terms,
        place_of_supply: extractedData.place_of_supply,
        transporter_name: extractedData.transporter_name,
        vehicle_number: extractedData.vehicle_number,
        delivery_mode: extractedData.delivery_mode,
        handling_charges: extractedData.handling_charges,
        other_charges: extractedData.other_charges,
        discount_amount: extractedData.discount_amount
      }))

      // Auto-populate line items as a mock GRN
      const mockGrn = {
        id: "uploaded_invoice_grn",
        grnNumber: "GRN-UPLOAD-001",
        poReference: "PO-UPLOAD-001",
        vendor: mockVendors.find(v => v.vendor_id === extractedData.vendor_id)?.name || "Uploaded Vendor",
        items: extractedData.lineItems.map(item => ({
          ...item,
          cgst_rate: formData.gst_type === "CGST+SGST" ? item.tax_rate / 2 : 0,
          sgst_rate: formData.gst_type === "CGST+SGST" ? item.tax_rate / 2 : 0,
          igst_rate: formData.gst_type === "IGST" ? item.tax_rate : 0
        })),
        isExpanded: true
      }

      setSelectedGrns([mockGrn])

      toast({
        title: "Invoice Uploaded Successfully",
        description: "All fields have been auto-populated from the uploaded invoice.",
      })

    } catch (error) {
      toast({
        title: "Upload Failed",
        description: "Failed to process the uploaded invoice. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsUploading(false)
      // Reset the file input
      event.target.value = ""
    }
  }

  const updateGrnItem = (grnId: string, itemId: string, field: keyof InvoiceItem, value: any) => {
    setSelectedGrns(prev => prev.map(grn => {
      if (grn.id !== grnId) return grn
      
      return {
        ...grn,
        items: grn.items.map(item => {
          if (item.grn_item_id !== itemId) return item
          
          const updated = { ...item, [field]: value }
    
    if (field === "tax_rate") {
      const taxRate = parseFloat(value) || 0
      if (formData.gst_type === "CGST+SGST") {
              updated.cgst_rate = taxRate / 2
              updated.sgst_rate = taxRate / 2
              updated.igst_rate = 0
      } else {
              updated.cgst_rate = 0
              updated.sgst_rate = 0
              updated.igst_rate = taxRate
      }
    }
    
          return updated
        })
      }
    }))
  }

  const calculateLineItemTotal = (item: Partial<InvoiceItem>) => {
    const quantity = item.quantity || 0
    const unitPrice = item.unit_price || 0
    const discountPercent = item.discount_percent || 0
    const taxRate = item.tax_rate || 0
    
    const subtotal = quantity * unitPrice
    const discountAmount = (subtotal * discountPercent) / 100
    const taxableAmount = subtotal - discountAmount
    const taxAmount = (taxableAmount * taxRate) / 100
    
    return {
      subtotal,
      discountAmount,
      taxableAmount,
      taxAmount,
      total: taxableAmount + taxAmount
    }
  }

  const calculateTotals = () => {
    // Flatten all items from all GRNs
    const allItems = selectedGrns.flatMap(grn => grn.items)
    const itemTotals = allItems.map(item => calculateLineItemTotal(item))
    
    const subtotal = itemTotals.reduce((sum, item) => sum + item.subtotal, 0)
    const totalDiscount = itemTotals.reduce((sum, item) => sum + item.discountAmount, 0) + formData.discount_amount
    const totalTax = itemTotals.reduce((sum, item) => sum + item.taxAmount, 0)
    const grandTotal = subtotal - totalDiscount + totalTax + formData.handling_charges + formData.other_charges
    
    return {
      subtotal,
      totalDiscount,
      totalTax,
      grandTotal
    }
  }

  const handleSaveDraft = async () => {
    setIsLoading(true)
    
    setTimeout(() => {
      toast({
        title: "Draft Saved",
        description: "Invoice saved as draft successfully",
      })
      setIsLoading(false)
      router.push("/inventory/invoice-management/list")
    }, 1000)
  }

  const handleFinalize = async () => {
    if (!formData.vendor_id) {
      toast({
        title: "Validation Error",
        description: "Please select a vendor",
        variant: "destructive"
      })
      return
    }
    
    if (selectedGrns.length === 0) {
      toast({
        title: "Validation Error",
        description: "Please add at least one GRN",
        variant: "destructive"
      })
      return
    }
    
    setIsLoading(true)
    
    setTimeout(() => {
      toast({
        title: "Invoice Created",
        description: `Invoice ${formData.invoice_number} has been finalized`,
      })
      setIsLoading(false)
      router.push("/inventory/invoice-management/list")
    }, 1500)
  }

  const totals = calculateTotals()
  const selectedVendor = mockVendors.find(v => v.vendor_id === formData.vendor_id)

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Create Invoice</h1>
          <p className="text-muted-foreground">Enter invoice details and line items</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              disabled={isUploading}
            />
            <Button variant="outline" disabled={isUploading}>
              <Upload className="h-4 w-4 mr-2" />
              {isUploading ? "Processing..." : "Upload Invoice"}
            </Button>
          </div>
          <Button variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="transporter">Transporter</TabsTrigger>
          <TabsTrigger value="items">Line Items</TabsTrigger>
          <TabsTrigger value="charges">Charges</TabsTrigger>
          <TabsTrigger value="attachments">Attachments</TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Invoice Details</CardTitle>
              <CardDescription>Basic invoice information and vendor details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="invoice_number">Invoice Number</Label>
                  <Input
                    id="invoice_number"
                    value={formData.invoice_number}
                    onChange={(e) => setFormData({ ...formData, invoice_number: e.target.value })}
                    placeholder="Auto-generated"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="invoice_date">Invoice Date</Label>
                  <DatePicker
                    date={formData.invoice_date}
                    setDate={(date) => setFormData({ ...formData, invoice_date: date || new Date() })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vendor">Vendor</Label>
                  <Select
                    value={formData.vendor_id}
                    onValueChange={(value) => setFormData({ ...formData, vendor_id: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select vendor" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockVendors.map((vendor) => (
                        <SelectItem key={vendor.vendor_id} value={vendor.vendor_id}>
                          {vendor.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {selectedVendor && (
                <div className="rounded-lg bg-muted p-3">
                  <div className="flex items-center gap-2">
                    <Info className="h-4 w-4" />
                    <span className="text-sm">GST Number: {selectedVendor.gst_number}</span>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="place_of_supply">Place of Supply</Label>
                  <Select
                    value={formData.place_of_supply}
                    onValueChange={updateGSTType}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {statesOfIndia.map((state) => (
                        <SelectItem key={state} value={state}>
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="payment_terms">Payment Terms</Label>
                  <Select
                    value={formData.payment_terms}
                    onValueChange={(value) => setFormData({ ...formData, payment_terms: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment terms" />
                    </SelectTrigger>
                    <SelectContent>
                      {paymentTermsOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Due Date</Label>
                  <Input
                    value={format(calculateDueDate(), "dd/MM/yyyy")}
                    disabled
                    className="bg-muted"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="po_reference">PO Reference (Optional)</Label>
                  <div className="flex gap-2">
                    <Input
                      id="po_reference"
                      value={formData.po_reference}
                      onChange={(e) => setFormData({ ...formData, po_reference: e.target.value })}
                      placeholder="PO-2024-XXX"
                    />
                    <Button variant="outline" size="icon">
                      <Link2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="grn_reference">GRN Reference (Optional)</Label>
                  <div className="flex gap-2">
                    <Input
                      id="grn_reference"
                      value={formData.grn_reference}
                      onChange={(e) => setFormData({ ...formData, grn_reference: e.target.value })}
                      placeholder="GRN-2024-XXX"
                    />
                    <Button variant="outline" size="icon">
                      <Link2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transporter" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Transporter Information</CardTitle>
              <CardDescription>Transportation and delivery details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="transporter_name">Transporter Name</Label>
                  <Input
                    id="transporter_name"
                    value={formData.transporter_name}
                    onChange={(e) => setFormData({ ...formData, transporter_name: e.target.value })}
                    placeholder="Enter transporter name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vehicle_number">Vehicle Number</Label>
                  <Input
                    id="vehicle_number"
                    value={formData.vehicle_number}
                    onChange={(e) => setFormData({ ...formData, vehicle_number: e.target.value })}
                    placeholder="MH-XX-XX-XXXX"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="delivery_mode">Delivery Mode</Label>
                  <Select
                    value={formData.delivery_mode}
                    onValueChange={(value) => setFormData({ ...formData, delivery_mode: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select mode" />
                    </SelectTrigger>
                    <SelectContent>
                      {deliveryModes.map((mode) => (
                        <SelectItem key={mode} value={mode}>
                          {mode}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="items" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Line Items</CardTitle>
              <CardDescription>Select GRN to auto-populate items, PO, quantities, and rates</CardDescription>
            </CardHeader>
            <CardContent>
              {/* GRN Selection */}
              <div className="mb-4">
                <div className="relative grn-dropdown-container">
                  <Input
                    placeholder="Search and select GRN..."
                    value={grnSearchQuery}
                    onChange={(e) => {
                      setGrnSearchQuery(e.target.value)
                      setShowGrnDropdown(true)
                    }}
                    onClick={() => setShowGrnDropdown(true)}
                  />
                  {showGrnDropdown && (
                    <div className="absolute z-10 w-full mt-1 bg-background border rounded-md shadow-lg max-h-48 overflow-auto">
                      {grnData
                        .filter(grn => 
                          !selectedGrns.some(selected => selected.id === grn.id) &&
                          (grn.grnNumber.toLowerCase().includes(grnSearchQuery.toLowerCase()) ||
                           grn.poReference.toLowerCase().includes(grnSearchQuery.toLowerCase()))
                        )
                        .map((grn) => (
                          <div
                            key={grn.id}
                            className="p-2 hover:bg-muted cursor-pointer"
                            onClick={() => handleGrnSelect(grn)}
                          >
                            <div className="font-medium">{grn.grnNumber}</div>
                            <div className="text-xs text-muted-foreground">
                              PO: {grn.poReference} | Vendor: {grn.vendor}
                            </div>
                          </div>
                        ))}
                      {grnData.filter(grn => 
                        !selectedGrns.some(selected => selected.id === grn.id) &&
                        (grn.grnNumber.toLowerCase().includes(grnSearchQuery.toLowerCase()) ||
                         grn.poReference.toLowerCase().includes(grnSearchQuery.toLowerCase()))
                      ).length === 0 && (
                        <div className="p-2 text-center text-muted-foreground">
                          {selectedGrns.length === grnData.length ? "All GRNs already selected" : "No GRNs found"}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Nested GRN Table */}
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[150px]">GRN</TableHead>
                      <TableHead className="w-[120px]">PO</TableHead>
                      <TableHead className="w-[100px]">No of Items</TableHead>
                      <TableHead className="w-[100px]">Total Qty</TableHead>
                      <TableHead className="w-[120px]">Total Amount (₹)</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedGrns.map((grn) => {
                      const totalQty = grn.items.reduce((sum, item) => sum + (item.quantity || 0), 0)
                      const totalAmount = grn.items.reduce((sum, item) => sum + calculateLineItemTotal(item).total, 0)
                      
                      return (
                        <React.Fragment key={grn.id}>
                          {/* GRN Summary Row */}
                          <TableRow key={grn.id} className="bg-muted/50 cursor-pointer hover:bg-muted/70" onClick={() => toggleGrnExpansion(grn.id)}>
                            <TableCell className="font-semibold">
                              <div className="flex items-center gap-2">
                                {grn.isExpanded ? (
                                  <ChevronDown className="h-4 w-4" />
                                ) : (
                                  <ChevronRight className="h-4 w-4" />
                                )}
                                {grn.grnNumber}
                              </div>
                            </TableCell>
                            <TableCell className="font-medium">
                              {grn.poReference}
                            </TableCell>
                            <TableCell className="text-center">
                              {grn.items.length}
                            </TableCell>
                            <TableCell className="text-center">
                              {totalQty}
                            </TableCell>
                            <TableCell className="text-right font-semibold">
                              ₹{totalAmount.toFixed(2)}
                            </TableCell>
                          <TableCell>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  removeGrn(grn.id)
                                }}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                          </TableCell>
                          </TableRow>
                          
                          {/* Nested Table for Items - Only show when expanded */}
                          {grn.isExpanded && (
                            <TableRow>
                              <TableCell colSpan={6} className="p-0 bg-background">
                                <div className="p-4 border-t">
                                  <Table>
                                    <TableHeader>
                                      <TableRow>
                                        <TableHead className="w-[250px]">Item</TableHead>
                                        <TableHead className="w-[80px]">Qty</TableHead>
                                        <TableHead className="w-[80px]">Unit</TableHead>
                                        <TableHead className="w-[100px]">Rate (₹)</TableHead>
                                        <TableHead className="w-[90px]">Discount %</TableHead>
                                        <TableHead className="w-[80px]">GST %</TableHead>
                                        <TableHead className="w-[120px]">Amount (₹)</TableHead>
                                      </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                      {grn.items.map((item) => {
                                        const itemTotal = calculateLineItemTotal(item)
                                        return (
                                          <TableRow key={item.grn_item_id}>
                          <TableCell>
                                              <div className="text-sm font-medium">{item.description}</div>
                                              <div className="text-xs text-muted-foreground">
                                                ID: {item.product_id}
                                              </div>
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              value={item.quantity || ""}
                                                onChange={(e) => updateGrnItem(grn.id, item.grn_item_id!, "quantity", parseFloat(e.target.value) || 0)}
                                                className="w-16 h-8"
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              value={item.unit || ""}
                                                onChange={(e) => updateGrnItem(grn.id, item.grn_item_id!, "unit", e.target.value)}
                                                className="w-16 h-8"
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              value={item.unit_price || ""}
                                                onChange={(e) => updateGrnItem(grn.id, item.grn_item_id!, "unit_price", parseFloat(e.target.value) || 0)}
                                                className="w-20 h-8"
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              value={item.discount_percent || ""}
                                                onChange={(e) => updateGrnItem(grn.id, item.grn_item_id!, "discount_percent", parseFloat(e.target.value) || 0)}
                                                className="w-16 h-8"
                            />
                          </TableCell>
                          <TableCell>
                            <Select
                              value={item.tax_rate?.toString() || "18"}
                                                onValueChange={(value) => updateGrnItem(grn.id, item.grn_item_id!, "tax_rate", parseFloat(value))}
                            >
                                                <SelectTrigger className="w-16 h-8">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="0">0%</SelectItem>
                                <SelectItem value="5">5%</SelectItem>
                                <SelectItem value="12">12%</SelectItem>
                                <SelectItem value="18">18%</SelectItem>
                                <SelectItem value="28">28%</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell className="text-right">
                                              ₹{itemTotal.total.toFixed(2)}
                          </TableCell>
                                          </TableRow>
                                        )
                                      })}
                                    </TableBody>
                                  </Table>
                                </div>
                          </TableCell>
                        </TableRow>
                          )}
                        </React.Fragment>
                      )
                    })}
                    
                    {selectedGrns.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          No GRNs selected. Use the search above to add GRNs.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
              
              <div className="mt-4 flex justify-between items-center">
                <div className="text-sm text-muted-foreground">
                  {selectedGrns.length} GRN(s) selected with {selectedGrns.reduce((sum, grn) => sum + grn.items.length, 0)} item(s)
                </div>
                <div className="text-sm text-muted-foreground">
                  GST Type: <span className="font-medium">{formData.gst_type}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="charges" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Additional Charges & Summary</CardTitle>
              <CardDescription>Add handling charges, discounts and view totals</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="handling_charges">Handling Charges (₹)</Label>
                  <Input
                    id="handling_charges"
                    type="number"
                    value={formData.handling_charges || ""}
                    onChange={(e) => setFormData({ ...formData, handling_charges: parseFloat(e.target.value) || 0 })}
                    placeholder="0.00"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="other_charges">Other Charges (₹)</Label>
                  <Input
                    id="other_charges"
                    type="number"
                    value={formData.other_charges || ""}
                    onChange={(e) => setFormData({ ...formData, other_charges: parseFloat(e.target.value) || 0 })}
                    placeholder="0.00"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="discount_amount">Additional Discount (₹)</Label>
                  <Input
                    id="discount_amount"
                    type="number"
                    value={formData.discount_amount || ""}
                    onChange={(e) => setFormData({ ...formData, discount_amount: parseFloat(e.target.value) || 0 })}
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div className="rounded-lg bg-muted p-6">
                <h3 className="font-semibold mb-4">Invoice Summary</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{totals.subtotal.toFixed(2)}</span>
                  </div>
                  {totals.totalDiscount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span>Total Discount</span>
                      <span className="text-red-600">- ₹{totals.totalDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  {formData.handling_charges > 0 && (
                    <div className="flex justify-between text-sm">
                      <span>Handling Charges</span>
                      <span>+ ₹{formData.handling_charges.toFixed(2)}</span>
                    </div>
                  )}
                  {formData.other_charges > 0 && (
                    <div className="flex justify-between text-sm">
                      <span>Other Charges</span>
                      <span>+ ₹{formData.other_charges.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Total Tax ({formData.gst_type})</span>
                    <span>₹{totals.totalTax.toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Grand Total</span>
                      <span>₹{totals.grandTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attachments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upload Invoice for Auto-Population</CardTitle>
              <CardDescription>Upload invoice PDF or image files for automatic data extraction</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed rounded-lg p-8 text-center relative">
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  disabled={isUploading}
                />
                <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="font-semibold mb-2">
                  {isUploading ? "Processing Invoice..." : "Drop invoice here or click to upload"}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Support for PDF, JPG, PNG files up to 10MB. Data will be automatically extracted and populated in all tabs.
                </p>
                {isUploading && (
                  <div className="flex items-center justify-center gap-2 text-blue-600">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                    <span className="text-sm">Extracting data from invoice...</span>
                  </div>
                )}
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Auto-Population Features:</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Invoice number, date, and vendor details</li>
                  <li>• Payment terms and place of supply</li>
                  <li>• Transporter information and vehicle details</li>
                  <li>• Line items with quantities, rates, and tax information</li>
                  <li>• Additional charges and discounts</li>
                </ul>
              </div>
              
              {formData.attachments.length > 0 && (
                <div className="mt-4 space-y-2">
                  <h4 className="font-medium">Uploaded Files</h4>
                  {formData.attachments.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-2 border rounded">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        <span className="text-sm">{file.name}</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setFormData({
                          ...formData,
                          attachments: formData.attachments.filter((_, i) => i !== index)
                        })}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="sticky bottom-0 bg-background border-t py-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-lg font-semibold">
            Total: ₹{totals.grandTotal.toFixed(2)}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleSaveDraft}
              disabled={isLoading}
            >
              <Save className="h-4 w-4 mr-2" />
              Save as Draft
            </Button>
            <Button
              onClick={handleFinalize}
              disabled={isLoading}
            >
              <Send className="h-4 w-4 mr-2" />
              Finalize Invoice
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}