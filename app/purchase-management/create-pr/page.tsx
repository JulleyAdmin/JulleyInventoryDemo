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
  FilePlus,
  Plus,
  Trash2,
  ChevronRight,
  Search,
  Check,
  Clock,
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
import { CollapsibleApprovalProcess } from "@/components/purchase-management/simple-timeline"

// Sample product catalog
const productCatalog = [
  { id: 1, name: "Laptop - Dell XPS 15", price: 1899.99 },
  { id: 2, name: 'Monitor - LG 27" 4K', price: 349.99 },
  { id: 3, name: "Keyboard - Logitech MX Keys", price: 119.99 },
  { id: 4, name: "Mouse - Logitech MX Master", price: 99.99 },
  { id: 5, name: "Docking Station - CalDigit TS4", price: 399.99 },
  { id: 6, name: "Headphones - Sony WH-1000XM5", price: 349.99 },
  { id: 7, name: "Office Chair - Herman Miller Aeron", price: 1395.0 },
  { id: 8, name: "Desk - Standing Desk Converter", price: 299.99 },
  { id: 9, name: "Webcam - Logitech Brio", price: 199.99 },
  { id: 10, name: "Software License - Adobe Creative Cloud (Annual)", price: 599.88 },
  { id: 11, name: "Printer - HP LaserJet Pro", price: 299.99 },
  { id: 12, name: "Scanner - Epson WorkForce", price: 199.99 },
  { id: 13, name: "External Hard Drive - 2TB", price: 89.99 },
  { id: 14, name: "USB Hub - 7 Port", price: 39.99 },
  { id: 15, name: "Wireless Router - Netgear", price: 149.99 },
]

interface LineItem {
  id: number
  item: any
  description: string
  quantity: number
  unitPrice: number
  total: number
}

export default function CreatePurchaseRequisition() {
  const [requestor, setRequestor] = useState("Alex Morgan") // Auto-populated based on logged-in user
  const [date, setDate] = useState<Date>()
  const [justification, setJustification] = useState("")
  const [department, setDepartment] = useState("Information Technology")
  const [priority, setPriority] = useState("")
  const [lineItems, setLineItems] = useState<LineItem[]>([
    { id: 1, item: null, description: "", quantity: 1, unitPrice: 0, total: 0 },
  ])
  const [subtotal, setSubtotal] = useState(0)
  const [tax, setTax] = useState(0)
  const [total, setTotal] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [attachments, setAttachments] = useState<File[]>([])
  const [isTimelineOpen, setIsTimelineOpen] = useState(true)
  const [openPopover, setOpenPopover] = useState<number | null>(null)
  const { toast } = useToast()

  // Calculate totals whenever line items change
  useEffect(() => {
    const newSubtotal = lineItems.reduce((sum, item) => sum + item.total, 0)
    const newTax = newSubtotal * 0.18 // 18% GST

    setSubtotal(newSubtotal)
    setTax(newTax)
    setTotal(newSubtotal + newTax)
  }, [lineItems])

  const updateLineItem = (id: number, field: keyof LineItem, value: any) => {
    setLineItems((items) =>
      items.map((item) => {
        if (item.id === id) {
          const updated = { ...item, [field]: value }
          
          // If we're updating the item, also update the unit price and description
          if (field === "item" && value) {
            updated.unitPrice = value.price
            updated.description = value.name
          }
          
          // Recalculate total whenever quantity or unitPrice changes
          if (field === "quantity" || field === "unitPrice" || field === "item") {
            updated.total = updated.quantity * updated.unitPrice
          }
          
          return updated
        }
        return item
      })
    )
  }

  const addLineItem = () => {
    const newId = Math.max(...lineItems.map((item) => item.id)) + 1
    setLineItems([...lineItems, { id: newId, item: null, description: "", quantity: 1, unitPrice: 0, total: 0 }])
  }

  const removeLineItem = (id: number) => {
    if (lineItems.length > 1) {
      setLineItems(lineItems.filter((item) => item.id !== id))
    }
  }

  const handleSaveDraft = () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      toast({
        title: "Draft saved",
        description: "Your purchase requisition draft has been saved.",
      })
    }, 1000)
  }

  const handleSubmit = () => {
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      toast({
        title: "Requisition submitted",
        description: "Your purchase requisition has been submitted for approval.",
      })
    }, 1500)
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setAttachments([...attachments, ...files])
  }

  const removeAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index))
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6 max-w-6xl">
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Create Purchase Requisition</h1>
              <p className="text-muted-foreground mt-1">PR-2024-0042 (Draft)</p>
            </div>
            <Badge variant="outline" className="flex items-center gap-2">
              <Info className="h-4 w-4" />
              AI Assistant Available
            </Badge>
          </div>

          {/* Approval Process */}
          <CollapsibleApprovalProcess 
            isTimelineOpen={isTimelineOpen} 
            setIsTimelineOpen={setIsTimelineOpen} 
          />

          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Enter the basic details for your purchase requisition</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="requestor">Requestor *</Label>
                  <Input
                    id="requestor"
                    value={requestor}
                    readOnly
                    className="bg-muted/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department *</Label>
                  <Select value={department} onValueChange={setDepartment}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Information Technology">Information Technology</SelectItem>
                      <SelectItem value="Human Resources">Human Resources</SelectItem>
                      <SelectItem value="Finance">Finance</SelectItem>
                      <SelectItem value="Marketing">Marketing</SelectItem>
                      <SelectItem value="Operations">Operations</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority</Label>
                  <Select value={priority} onValueChange={setPriority}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Required By *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !date && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              <div className="space-y-2 mt-6">
                <Label htmlFor="justification">Business Justification *</Label>
                <Textarea
                  id="justification"
                  placeholder="Explain why this purchase is necessary..."
                  value={justification}
                  onChange={(e) => setJustification(e.target.value)}
                  rows={4}
                />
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
                          <p>Add one or more items to your purchase requisition. At least one item is required.</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </CardTitle>
                  <CardDescription>Add items you need to purchase</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={addLineItem}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Line Item
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[250px]">Item Name *</TableHead>
                      <TableHead className="w-[300px]">Description</TableHead>
                      <TableHead className="w-[100px] text-right">Quantity *</TableHead>
                      <TableHead className="w-[150px] text-right">Unit Price *</TableHead>
                      <TableHead className="w-[150px] text-right">Total</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {lineItems.map((item) => (
                      <TableRow key={item.id} className="group">
                        <TableCell>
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
                                {item.item
                                  ? item.item.name.substring(0, 20) + (item.item.name.length > 20 ? "..." : "")
                                  : "Select an item"}
                                <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-[400px] p-0" align="start">
                              <Command>
                                <CommandInput placeholder="Search items..." className="h-9" />
                                <CommandList>
                                  <CommandEmpty>No items found.</CommandEmpty>
                                  <CommandGroup className="max-h-[300px] overflow-auto">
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
                        </TableCell>
                        <TableCell>
                          <Input
                            placeholder="Item description"
                            value={item.description}
                            onChange={(e) => updateLineItem(item.id, "description", e.target.value)}
                          />
                        </TableCell>
                        <TableCell className="text-right">
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Input
                                  type="number"
                                  min="1"
                                  value={item.quantity}
                                  onChange={(e) => updateLineItem(item.id, "quantity", parseInt(e.target.value) || 0)}
                                  className="w-20 ml-auto text-right"
                                />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Enter the quantity needed (minimum 1)</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end">
                            <span className="mr-2">₹</span>
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={item.unitPrice}
                                    onChange={(e) => updateLineItem(item.id, "unitPrice", parseFloat(e.target.value) || 0)}
                                    className="w-24 text-right"
                                  />
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Enter the price per unit</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          ₹{item.total.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeLineItem(item.id)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                            disabled={lineItems.length <= 1}
                          >
                            <Trash2 className="h-4 w-4 text-muted-foreground" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Attachments */}
          <Card>
            <CardHeader>
              <CardTitle>Attachments</CardTitle>
              <CardDescription>Upload supporting documents (optional)</CardDescription>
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
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <Paperclip className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Click to upload files or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      PDF, DOC, DOCX, XLS, XLSX up to 10MB each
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

          {/* Cost Summary */}
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <span className="text-muted-foreground">Subtotal</span>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-4 w-4 ml-1">
                            <Info className="h-3 w-3" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Sum of all line items (quantity × unit price)</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <span className="text-muted-foreground">Estimated Tax (18% GST)</span>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-4 w-4 ml-1">
                            <Info className="h-3 w-3" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs">
                          <p>Standard GST rate of 18% applied to subtotal. Actual tax may vary based on final vendor selection and tax exemption status.</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                  <span>₹{tax.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-lg">₹{total.toFixed(2)}</span>
                </div>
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
                    disabled={isSubmitting}
                  >
                    <Send className="h-4 w-4" />
                    {isSubmitting ? "Submitting..." : "Submit for Approval"}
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