"use client"

import { useState, useEffect } from "react"
import { format } from "date-fns"
import {
  CalendarIcon,
  Info,
  Save,
  Send,
  X,
  Paperclip,
  XCircle,
  Plus,
  Trash2,
  Search,
  FileText,
  Building2,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useToast } from "@/components/ui/use-toast"

// Sample data for vendors
const vendors = [
  { id: 1, name: "Tech Solutions Pvt Ltd", gstin: "29ABCDE1234F1Z5", address: "Bangalore, Karnataka" },
  { id: 2, name: "Office Supplies Co.", gstin: "27FGHIJ5678K2L6", address: "Mumbai, Maharashtra" },
  { id: 3, name: "Industrial Equipment Ltd", gstin: "36MNOPQ9012R3M7", address: "Hyderabad, Telangana" },
  { id: 4, name: "Stationery World", gstin: "19STUVW3456X4N8", address: "Delhi, NCR" },
]

// Sample approved PRs
const approvedPRs = [
  {
    id: "PR-2024-0042",
    title: "IT Equipment for New Hires",
    requester: "Alex Morgan",
    department: "Information Technology",
    requestedDate: new Date("2024-12-15"),
    amount: 4599.97,
    items: [
      { id: 1, name: "Laptop - Dell XPS 15", quantity: 2, unitPrice: 1899.99, total: 3799.98 },
      { id: 2, name: 'Monitor - LG 27" 4K', quantity: 2, unitPrice: 349.99, total: 699.98 },
    ]
  },
  {
    id: "PR-2024-0039",
    title: "Office Supplies Restock",
    requester: "Taylor Swift",
    department: "Administration",
    requestedDate: new Date("2024-12-10"),
    amount: 1250.75,
    items: [
      { id: 3, name: "Copy Paper (Case)", quantity: 10, unitPrice: 45.99, total: 459.9 },
      { id: 4, name: "Ink Cartridges", quantity: 15, unitPrice: 29.99, total: 449.85 },
    ]
  }
]

// Sample product catalog for manual PO creation
const productCatalog = [
  { id: 1, name: "Laptop - Dell XPS 15", price: 1899.99, unit: "Nos" },
  { id: 2, name: 'Monitor - LG 27" 4K', price: 349.99, unit: "Nos" },
  { id: 3, name: "Copy Paper (Case)", price: 45.99, unit: "Case" },
  { id: 4, name: "Ink Cartridges", price: 29.99, unit: "Set" },
  { id: 5, name: "Office Chair", price: 12000.00, unit: "Nos" },
  { id: 6, name: "Printer - HP LaserJet", price: 15000.00, unit: "Nos" },
]

interface LineItem {
  id: number
  item: any
  quantity: number
  rate: number
  unit: string
  cgst: number
  sgst: number
  igst: number
  discount: number
  discountType: "percentage" | "amount"
  total: number
}

export default function CreatePurchaseOrder() {
  const [mode, setMode] = useState<"pr" | "manual">("manual")
  const [selectedPR, setSelectedPR] = useState<any>(null)
  const [poNumber, setPONumber] = useState("PO-2024-0001")
  const [selectedVendor, setSelectedVendor] = useState<any>(null)
  const [poDate, setPODate] = useState<Date>(new Date())
  const [deliveryDate, setDeliveryDate] = useState<Date>()
  const [requestedDate, setRequestedDate] = useState<Date | null>(null)
  const [lineItems, setLineItems] = useState<LineItem[]>([])
  const [handlingCharges, setHandlingCharges] = useState(0)
  const [otherCharges, setOtherCharges] = useState(0)
  const [deliveryLocation, setDeliveryLocation] = useState("")
  const [paymentTerms, setPaymentTerms] = useState("")
  const [validity, setValidity] = useState("")
  const [attachments, setAttachments] = useState<File[]>([])
  const [openPopover, setOpenPopover] = useState<number | null>(null)
  const [openVendorPopover, setOpenVendorPopover] = useState(false)
  const [openPRPopover, setOpenPRPopover] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const { toast } = useToast()

  // Auto-generate PO number
  useEffect(() => {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const day = String(today.getDate()).padStart(2, '0')
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
    setPONumber(`PO-${year}${month}${day}-${random}`)
  }, [])

  // Calculate totals for line items
  const calculateLineItemTotal = (item: LineItem) => {
    const baseAmount = item.quantity * item.rate
    const discountAmount = item.discountType === "percentage" 
      ? (baseAmount * item.discount) / 100 
      : item.discount
    const afterDiscount = baseAmount - discountAmount
    const cgstAmount = (afterDiscount * item.cgst) / 100
    const sgstAmount = (afterDiscount * item.sgst) / 100
    const igstAmount = (afterDiscount * item.igst) / 100
    return afterDiscount + cgstAmount + sgstAmount + igstAmount
  }

  // Update line item
  const updateLineItem = (id: number, field: keyof LineItem, value: any) => {
    setLineItems((items) =>
      items.map((item) => {
        if (item.id === id) {
          const updated = { ...item, [field]: value }
          
          // Auto-populate rate and unit when item is selected
          if (field === "item" && value) {
            updated.rate = value.price
            updated.unit = value.unit
          }
          
          // Recalculate total
          updated.total = calculateLineItemTotal(updated)
          return updated
        }
        return item
      })
    )
  }

  // Add new line item
  const addLineItem = () => {
    const newId = lineItems.length > 0 ? Math.max(...lineItems.map((item) => item.id)) + 1 : 1
    setLineItems([...lineItems, { 
      id: newId, 
      item: null, 
      quantity: 1, 
      rate: 0, 
      unit: "Nos", 
      cgst: 9, 
      sgst: 9, 
      igst: 0, 
      discount: 0, 
      discountType: "percentage", 
      total: 0 
    }])
  }

  // Remove line item
  const removeLineItem = (id: number) => {
    setLineItems(lineItems.filter((item) => item.id !== id))
  }

  // Handle PR selection
  const handlePRSelection = (pr: any) => {
    setSelectedPR(pr)
    setRequestedDate(pr.requestedDate)
    setLineItems(pr.items.map((item: any, index: number) => ({
      id: index + 1,
      item: { name: item.name, price: item.unitPrice, unit: "Nos" },
      quantity: item.quantity,
      rate: item.unitPrice,
      unit: "Nos",
      cgst: 9,
      sgst: 9,
      igst: 0,
      discount: 0,
      discountType: "percentage" as const,
      total: calculateLineItemTotal({
        id: index + 1,
        item: null,
        quantity: item.quantity,
        rate: item.unitPrice,
        unit: "Nos",
        cgst: 9,
        sgst: 9,
        igst: 0,
        discount: 0,
        discountType: "percentage" as const,
        total: 0
      })
    })))
    setOpenPRPopover(false)
  }

  // Calculate totals
  const subtotal = lineItems.reduce((sum, item) => sum + (item.quantity * item.rate), 0)
  const totalDiscount = lineItems.reduce((sum, item) => {
    const baseAmount = item.quantity * item.rate
    return sum + (item.discountType === "percentage" 
      ? (baseAmount * item.discount) / 100 
      : item.discount)
  }, 0)
  const afterDiscount = subtotal - totalDiscount
  const totalTax = lineItems.reduce((sum, item) => {
    const baseAmount = item.quantity * item.rate
    const discountAmount = item.discountType === "percentage" 
      ? (baseAmount * item.discount) / 100 
      : item.discount
    const afterDiscountAmount = baseAmount - discountAmount
    return sum + (afterDiscountAmount * (item.cgst + item.sgst + item.igst)) / 100
  }, 0)
  const grandTotal = afterDiscount + totalTax + handlingCharges + otherCharges

  // Handle file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setAttachments([...attachments, ...files])
  }

  // Remove attachment
  const removeAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index))
  }

  // Handle save draft
  const handleSaveDraft = () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      toast({
        title: "Draft saved",
        description: "Your purchase order draft has been saved.",
      })
    }, 1000)
  }

  // Handle submit
  const handleSubmit = () => {
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      toast({
        title: "PO Created",
        description: `Purchase order ${poNumber} has been created and sent to vendor.`,
      })
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6 max-w-7xl">
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Create Purchase Order</h1>
              <p className="text-muted-foreground mt-1">{poNumber} (Draft)</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Tara AI Enabled
              </Badge>
              <div className="flex gap-2">
                <Button
                  variant={mode === "manual" ? "default" : "outline"}
                  onClick={() => {
                    setMode("manual")
                    setSelectedPR(null)
                    setRequestedDate(null)
                  }}
                  size="sm"
                >
                  Manual PO
                </Button>
                <Button
                  variant={mode === "pr" ? "default" : "outline"}
                  onClick={() => setMode("pr")}
                  size="sm"
                >
                  From PR
                </Button>
              </div>
            </div>
          </div>

          {/* PO Information */}
          <Card>
            <CardHeader>
              <CardTitle>PO Information</CardTitle>
              <CardDescription>Basic purchase order details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {mode === "pr" && (
                  <>
                    <div className="space-y-2">
                      <Label>Linked PR *</Label>
                      <Popover open={openPRPopover} onOpenChange={setOpenPRPopover}>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-between"
                            role="combobox"
                          >
                            {selectedPR ? selectedPR.id : "Select approved PR"}
                            <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-[400px] p-0" align="start">
                          <Command>
                            <CommandInput placeholder="Search PRs..." className="h-9" />
                            <CommandList>
                              <CommandEmpty>No approved PRs found.</CommandEmpty>
                              <CommandGroup className="max-h-[300px] overflow-auto">
                                {approvedPRs.map((pr) => (
                                  <CommandItem
                                    key={pr.id}
                                    value={pr.id}
                                    className="cursor-pointer"
                                    onSelect={(currentValue) => {
                                      const selectedPR = approvedPRs.find(p => p.id === currentValue)
                                      if (selectedPR) {
                                        handlePRSelection(selectedPR)
                                        setOpenPRPopover(false)
                                      }
                                    }}
                                  >
                                    <div 
                                      className="flex flex-col w-full"
                                      onPointerDown={(e) => {
                                        e.preventDefault()
                                        setTimeout(() => {
                                          handlePRSelection(pr)
                                          setOpenPRPopover(false)
                                        }, 0)
                                      }}
                                    >
                                      <span className="font-medium">{pr.id}</span>
                                      <span className="text-sm text-muted-foreground">{pr.title}</span>
                                      <span className="text-sm text-muted-foreground">₹{pr.amount.toLocaleString()}</span>
                                    </div>
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </CommandList>
                          </Command>
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="space-y-2">
                      <Label>Requested Date</Label>
                      <Input
                        value={requestedDate ? format(requestedDate, "PPP") : ""}
                        readOnly
                        className="bg-muted/50"
                        placeholder="Select a PR to see requested date"
                      />
                    </div>
                  </>
                )}
                <div className="space-y-2">
                  <Label htmlFor="po-number">PO Number *</Label>
                  <Input
                    id="po-number"
                    value={poNumber}
                    readOnly
                    className="bg-muted/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Vendor *</Label>
                  <Popover open={openVendorPopover} onOpenChange={setOpenVendorPopover}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-between"
                        role="combobox"
                      >
                        {selectedVendor ? selectedVendor.name : "Select vendor"}
                        <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[400px] p-0" align="start">
                      <Command>
                        <CommandInput placeholder="Search vendors..." className="h-9" />
                        <CommandList>
                          <CommandEmpty>No vendors found.</CommandEmpty>
                          <CommandGroup className="max-h-[300px] overflow-auto">
                            {vendors.map((vendor) => (
                              <CommandItem
                                key={vendor.id}
                                value={vendor.name}
                                className="cursor-pointer"
                                onSelect={(currentValue) => {
                                  const selectedVendor = vendors.find(v => v.name === currentValue)
                                  if (selectedVendor) {
                                    setSelectedVendor(selectedVendor)
                                    setOpenVendorPopover(false)
                                  }
                                }}
                              >
                                <div 
                                  className="flex flex-col w-full"
                                  onPointerDown={(e) => {
                                    e.preventDefault()
                                    setTimeout(() => {
                                      setSelectedVendor(vendor)
                                      setOpenVendorPopover(false)
                                    }, 0)
                                  }}
                                >
                                  <span className="font-medium">{vendor.name}</span>
                                  <span className="text-sm text-muted-foreground">GSTIN: {vendor.gstin}</span>
                                  <span className="text-sm text-muted-foreground">{vendor.address}</span>
                                </div>
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label>PO Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !poDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {poDate ? format(poDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={poDate}
                        onSelect={setPODate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label>Delivery Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !deliveryDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {deliveryDate ? format(deliveryDate, "PPP") : "Pick delivery date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={deliveryDate}
                        onSelect={setDeliveryDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Line Items */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    Line Items
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-6 w-6 p-0">
                            <Info className="h-4 w-4 text-muted-foreground" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Add items to your purchase order with tax calculations</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </CardTitle>
                  <CardDescription>Items to be purchased with rates and taxes</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={addLineItem}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Item
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[200px]">Item *</TableHead>
                      <TableHead className="w-[80px]">Qty *</TableHead>
                      <TableHead className="w-[100px]">Rate *</TableHead>
                      <TableHead className="w-[80px]">Unit</TableHead>
                      <TableHead className="w-[80px]">CGST%</TableHead>
                      <TableHead className="w-[80px]">SGST%</TableHead>
                      <TableHead className="w-[80px]">IGST%</TableHead>
                      <TableHead className="w-[100px]">Discount</TableHead>
                      <TableHead className="w-[120px]">Total</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {lineItems.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={10} className="text-center py-8 text-muted-foreground">
                          No items added. Click "Add Item" to start adding line items.
                        </TableCell>
                      </TableRow>
                    ) : (
                      lineItems.map((item) => (
                      <TableRow key={item.id} className="group">
                        <TableCell>
                          {mode === "pr" && selectedPR ? (
                            <div className="font-medium">{item.item?.name}</div>
                          ) : (
                            <Popover
                              open={openPopover === item.id}
                              onOpenChange={(open) => setOpenPopover(open ? item.id : null)}
                            >
                              <PopoverTrigger asChild>
                                <Button
                                  variant="outline"
                                  className="w-full justify-between"
                                  role="combobox"
                                >
                                  {item.item ? item.item.name.substring(0, 20) + "..." : "Select item"}
                                  <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-[300px] p-0" align="start">
                                <Command>
                                  <CommandInput placeholder="Search items..." className="h-9" />
                                  <CommandList>
                                    <CommandEmpty>No items found.</CommandEmpty>
                                    <CommandGroup className="max-h-[200px] overflow-auto">
                                      {productCatalog.map((product) => (
                                        <CommandItem
                                          key={product.id}
                                          value={product.name}
                                          onSelect={() => {
                                            updateLineItem(item.id, "item", product)
                                            setOpenPopover(null)
                                          }}
                                        >
                                          <div className="flex flex-col">
                                            <span>{product.name}</span>
                                            <span className="text-sm text-muted-foreground">₹{product.price.toFixed(2)}</span>
                                          </div>
                                        </CommandItem>
                                      ))}
                                    </CommandGroup>
                                  </CommandList>
                                </Command>
                              </PopoverContent>
                            </Popover>
                          )}
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => updateLineItem(item.id, "quantity", parseInt(e.target.value) || 0)}
                            className="w-16 text-center"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            step="0.01"
                            value={item.rate}
                            onChange={(e) => updateLineItem(item.id, "rate", parseFloat(e.target.value) || 0)}
                            className="w-20"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            value={item.unit}
                            onChange={(e) => updateLineItem(item.id, "unit", e.target.value)}
                            className="w-16"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max="50"
                            step="0.1"
                            value={item.cgst}
                            onChange={(e) => updateLineItem(item.id, "cgst", parseFloat(e.target.value) || 0)}
                            className="w-16"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max="50"
                            step="0.1"
                            value={item.sgst}
                            onChange={(e) => updateLineItem(item.id, "sgst", parseFloat(e.target.value) || 0)}
                            className="w-16"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max="50"
                            step="0.1"
                            value={item.igst}
                            onChange={(e) => updateLineItem(item.id, "igst", parseFloat(e.target.value) || 0)}
                            className="w-16"
                          />
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Input
                              type="number"
                              min="0"
                              step="0.01"
                              value={item.discount}
                              onChange={(e) => updateLineItem(item.id, "discount", parseFloat(e.target.value) || 0)}
                              className="w-16"
                            />
                            <Select
                              value={item.discountType}
                              onValueChange={(value) => updateLineItem(item.id, "discountType", value)}
                            >
                              <SelectTrigger className="w-12">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="percentage">%</SelectItem>
                                <SelectItem value="amount">₹</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">
                          ₹{item.total.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeLineItem(item.id)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 className="h-4 w-4 text-muted-foreground" />
                          </Button>
                        </TableCell>
                      </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Commercials */}
          <Card>
            <CardHeader>
              <CardTitle>Commercials</CardTitle>
              <CardDescription>Additional charges and total calculations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="handling-charges">Handling Charges</Label>
                    <Input
                      id="handling-charges"
                      type="number"
                      min="0"
                      step="0.01"
                      value={handlingCharges}
                      onChange={(e) => setHandlingCharges(parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="other-charges">Other Charges</Label>
                    <Input
                      id="other-charges"
                      type="number"
                      min="0"
                      step="0.01"
                      value={otherCharges}
                      onChange={(e) => setOtherCharges(parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal:</span>
                      <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Total Discount:</span>
                      <span>-₹{totalDiscount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Total Tax:</span>
                      <span>₹{totalTax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Handling Charges:</span>
                      <span>₹{handlingCharges.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Other Charges:</span>
                      <span>₹{otherCharges.toFixed(2)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                      <span>Grand Total:</span>
                      <span>₹{grandTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card>
            <CardHeader>
              <CardTitle>Terms & Conditions</CardTitle>
              <CardDescription>Delivery and payment terms</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="delivery-location">Delivery Location *</Label>
                    <Textarea
                      id="delivery-location"
                      value={deliveryLocation}
                      onChange={(e) => setDeliveryLocation(e.target.value)}
                      placeholder="Enter complete delivery address"
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="payment-terms">Payment Terms *</Label>
                    <Select value={paymentTerms} onValueChange={setPaymentTerms}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select payment terms" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="net-30">Net 30 Days</SelectItem>
                        <SelectItem value="net-45">Net 45 Days</SelectItem>
                        <SelectItem value="net-60">Net 60 Days</SelectItem>
                        <SelectItem value="advance">100% Advance</SelectItem>
                        <SelectItem value="partial">50% Advance, 50% on Delivery</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="validity">PO Validity *</Label>
                    <Select value={validity} onValueChange={setValidity}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select validity period" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30-days">30 Days</SelectItem>
                        <SelectItem value="60-days">60 Days</SelectItem>
                        <SelectItem value="90-days">90 Days</SelectItem>
                        <SelectItem value="120-days">120 Days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Attachments */}
          <Card>
            <CardHeader>
              <CardTitle>Attachments</CardTitle>
              <CardDescription>Upload quotations, specifications, or other documents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-muted-foreground transition-colors">
                  <input
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <Paperclip className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Click to upload files or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      PDF, DOC, DOCX, XLS, XLSX, Images up to 10MB each
                    </p>
                  </label>
                </div>

                {attachments.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Attached files:</p>
                    <ul className="space-y-2">
                      {attachments.map((file, index) => (
                        <li
                          key={index}
                          className="flex items-center justify-between text-sm p-2 rounded-md bg-muted/50 border"
                        >
                          <div className="flex items-center">
                            <Paperclip className="h-3 w-3 mr-2 opacity-70" />
                            <span className="truncate max-w-[200px]">{file.name}</span>
                            <span className="ml-2 text-xs opacity-70">
                              ({(file.size / 1024).toFixed(1)} KB)
                            </span>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0"
                            onClick={() => removeAttachment(index)}
                          >
                            <XCircle className="h-4 w-4" />
                            <span className="sr-only">Remove {file.name}</span>
                          </Button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-center">
                <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground">
                  <X className="h-4 w-4" />
                  Cancel
                </Button>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="gap-2"
                    onClick={handleSaveDraft}
                    disabled={isSaving}
                  >
                    <Save className="h-4 w-4" />
                    {isSaving ? "Saving..." : "Save Draft"}
                  </Button>
                  <Button
                    className="gap-2"
                    onClick={handleSubmit}
                    disabled={isSubmitting || !selectedVendor || lineItems.some(item => !item.item)}
                  >
                    <Send className="h-4 w-4" />
                    {isSubmitting ? "Creating..." : "Create PO"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
} 