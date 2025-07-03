"use client"

import { SelectItem } from "@/components/ui/select"

import { SelectContent } from "@/components/ui/select"

import { SelectValue } from "@/components/ui/select"

import { SelectTrigger } from "@/components/ui/select"

import { Select } from "@/components/ui/select"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, ClipboardList, FileText, Info, Loader2, Plus, Save, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { format } from "date-fns"
import { toast } from "@/components/ui/use-toast"

// Generate a random transfer slip number
const generateTransferSlipNumber = () => {
  const prefix = "TRF"
  const date = new Date()
  const year = date.getFullYear().toString().slice(2)
  const month = (date.getMonth() + 1).toString().padStart(2, "0")
  const random = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, "0")
  return `${prefix}/${year}${month}/${random}`
}

// Mock data
const warehouses = [
  { id: "WH001", name: "Main Warehouse", code: "MAIN" },
  { id: "WH002", name: "Retail Store A", code: "RSA" },
  { id: "WH003", name: "Retail Store B", code: "RSB" },
  { id: "WH004", name: "Supplier Warehouse", code: "SUPP" },
]

const products = [
  { id: "P001", name: "Laptop Dell XPS 13", sku: "LAP-DEL-001", uom: "PCS", availableQty: 15 },
  { id: "P002", name: "iPhone 13 Pro", sku: "PHN-APP-002", uom: "PCS", availableQty: 28 },
  { id: "P003", name: "Samsung 4K TV", sku: "TV-SAM-003", uom: "PCS", availableQty: 7 },
  { id: "P004", name: "Office Chair", sku: "FRN-CHR-004", uom: "PCS", availableQty: 22 },
  { id: "P005", name: "Wireless Mouse", sku: "ACC-MOU-005", uom: "PCS", availableQty: 45 },
]

// Define the line item interface
interface LineItem {
  id: string
  productId: string
  description: string
  quantity: number
  uom: string
  availableQty: number
  remarks?: string
}

export default function InitiateStockTransferPage() {
  const router = useRouter()
  const [transferSlipNumber] = useState(generateTransferSlipNumber())
  const [transferDate] = useState(new Date())
  const [sourceWarehouse, setSourceWarehouse] = useState("")
  const [destinationWarehouse, setDestinationWarehouse] = useState("")
  const [isReturnable, setIsReturnable] = useState(false)
  const [lineItems, setLineItems] = useState<LineItem[]>([])
  const [notes, setNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Add a new line item
  const addLineItem = () => {
    const newItem: LineItem = {
      id: Math.random().toString(36).substring(2, 9),
      productId: "",
      description: "",
      quantity: 1,
      uom: "",
      availableQty: 0,
      remarks: "",
    }
    setLineItems([...lineItems, newItem])
  }

  // Remove a line item
  const removeLineItem = (id: string) => {
    setLineItems(lineItems.filter((item) => item.id !== id))
  }

  // Update a line item
  const updateLineItem = (id: string, field: keyof LineItem, value: any) => {
    setLineItems(
      lineItems.map((item) => {
        if (item.id === id) {
          if (field === "productId") {
            const product = products.find((p) => p.id === value)
            return {
              ...item,
              [field]: value,
              description: product ? product.name : "",
              uom: product ? product.uom : "",
              availableQty: product ? product.availableQty : 0,
            }
          }
          return { ...item, [field]: value }
        }
        return item
      }),
    )
  }

  // Validate the form
  const validateForm = () => {
    if (!sourceWarehouse) {
      toast({
        title: "Validation Error",
        description: "Source warehouse is required",
        variant: "destructive",
      })
      return false
    }

    if (!destinationWarehouse) {
      toast({
        title: "Validation Error",
        description: "Destination warehouse is required",
        variant: "destructive",
      })
      return false
    }

    if (sourceWarehouse === destinationWarehouse) {
      toast({
        title: "Validation Error",
        description: "Source and destination warehouses cannot be the same",
        variant: "destructive",
      })
      return false
    }

    if (lineItems.length === 0) {
      toast({
        title: "Validation Error",
        description: "At least one item is required",
        variant: "destructive",
      })
      return false
    }

    for (let i = 0; i < lineItems.length; i++) {
      const item = lineItems[i]
      if (!item.productId) {
        toast({
          title: "Validation Error",
          description: `Item ${i + 1}: Product is required`,
          variant: "destructive",
        })
        return false
      }
      if (item.quantity <= 0) {
        toast({
          title: "Validation Error",
          description: `Item ${i + 1}: Quantity must be greater than 0`,
          variant: "destructive",
        })
        return false
      }
      if (item.quantity > item.availableQty) {
        toast({
          title: "Validation Error",
          description: `Item ${i + 1}: Transfer quantity (${item.quantity}) exceeds available quantity (${item.availableQty})`,
          variant: "destructive",
        })
        return false
      }
    }

    return true
  }

  // Handle save draft
  const handleSaveDraft = () => {
    if (validateForm()) {
      toast({
        title: "Draft Saved",
        description: `Transfer slip ${transferSlipNumber} has been saved as draft.`,
      })
    }
  }

  // Handle submit for approval
  const handleSubmitForApproval = () => {
    if (validateForm()) {
      setIsSubmitting(true)
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false)
        toast({
          title: "Transfer Submitted",
          description: `Transfer slip ${transferSlipNumber} has been submitted for approval.`,
        })
        router.push("/inventory/stock-transfer/")
      }, 1500)
    }
  }

  // Handle cancel
  const handleCancel = () => {
    if (confirm("Are you sure you want to cancel? All changes will be lost.")) {
      router.push("/inventory/stock-transfer/")
    }
  }

  // Calculate total items and quantity
  const totalItems = lineItems.length
  const totalQuantity = lineItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <>
      <div className="mb-6">
        <Button variant="outline" size="sm" onClick={() => router.push("/inventory/stock-transfer")} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Initiate Stock Transfer</h1>
            <p className="text-muted-foreground">Create a new stock transfer between warehouses</p>
          </div>
          <Badge variant="outline" className="bg-blue-500/10 text-blue-500 px-3 py-1">
            Draft
          </Badge>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Transfer Details Card */}
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Transfer Details
              </CardTitle>
              <CardDescription>Basic information about the stock transfer</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Source Warehouse */}
                <div className="space-y-2">
                  <Label htmlFor="source-warehouse">Source Warehouse</Label>
                  <Select value={sourceWarehouse} onValueChange={setSourceWarehouse}>
                    <SelectTrigger id="source-warehouse">
                      <SelectValue placeholder="Select source warehouse" />
                    </SelectTrigger>
                    <SelectContent>
                      {warehouses
                        .filter((w) => w.id !== destinationWarehouse)
                        .map((warehouse) => (
                          <SelectItem key={warehouse.id} value={warehouse.id}>
                            {warehouse.name} ({warehouse.code})
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Destination Warehouse */}
                <div className="space-y-2">
                  <Label htmlFor="destination-warehouse">Destination Warehouse</Label>
                  <Select value={destinationWarehouse} onValueChange={setDestinationWarehouse}>
                    <SelectTrigger id="destination-warehouse">
                      <SelectValue placeholder="Select destination warehouse" />
                    </SelectTrigger>
                    <SelectContent>
                      {warehouses
                        .filter((w) => w.id !== sourceWarehouse)
                        .map((warehouse) => (
                          <SelectItem key={warehouse.id} value={warehouse.id}>
                            {warehouse.name} ({warehouse.code})
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Transfer Slip Number */}
                <div className="space-y-2">
                  <Label htmlFor="transfer-slip-number">Transfer Slip Number</Label>
                  <div className="relative">
                    <Input id="transfer-slip-number" value={transferSlipNumber} readOnly className="bg-muted/50" />
                    <Info className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  </div>
                </div>

                {/* Transfer Date */}
                <div className="space-y-2">
                  <Label htmlFor="transfer-date">Requested Transfer Date</Label>
                  <Input id="transfer-date" value={format(transferDate, "PPP")} readOnly className="bg-muted/50" />
                </div>
              </div>

              {/* Returnable Toggle */}
              <div className="flex items-center space-x-2">
                <Switch id="returnable" checked={isReturnable} onCheckedChange={setIsReturnable} />
                <Label htmlFor="returnable" className="cursor-pointer">
                  Mark as Returnable
                </Label>
                <Info className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          {/* Transfer Items Card */}
          <Card className="md:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <ClipboardList className="h-5 w-5 text-primary" />
                  Transfer Items
                </CardTitle>
                <CardDescription>Add items to be transferred</CardDescription>
              </div>
              <Button size="sm" onClick={addLineItem}>
                <Plus className="mr-2 h-4 w-4" />
                Add Item
              </Button>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b bg-muted/50">
                        <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Product</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Description</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Available</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Transfer Qty</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">UOM</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Remarks</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {lineItems.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                            <div className="flex flex-col items-center justify-center gap-2">
                              <ClipboardList className="h-8 w-8 text-muted-foreground/50" />
                              <p>No items added yet</p>
                              <Button variant="outline" size="sm" onClick={addLineItem}>
                                <Plus className="mr-2 h-4 w-4" />
                                Add Item
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        lineItems.map((item, index) => (
                          <tr key={item.id} className="border-b hover:bg-muted/50 transition-colors">
                            <td className="px-4 py-3">
                              <Select
                                value={item.productId}
                                onValueChange={(value) => updateLineItem(item.id, "productId", value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select product" />
                                </SelectTrigger>
                                <SelectContent>
                                  {products.map((product) => (
                                    <SelectItem key={product.id} value={product.id}>
                                      {product.name} ({product.sku})
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </td>
                            <td className="px-4 py-3">
                              <Input
                                value={item.description}
                                onChange={(e) => updateLineItem(item.id, "description", e.target.value)}
                                readOnly
                                className="bg-muted/50"
                              />
                            </td>
                            <td className="px-4 py-3">
                              <Badge variant="outline" className="bg-blue-500/10 text-blue-500">
                                {item.availableQty} {item.uom}
                              </Badge>
                            </td>
                            <td className="px-4 py-3">
                              <Input
                                type="number"
                                min="1"
                                max={item.availableQty}
                                value={item.quantity}
                                onChange={(e) =>
                                  updateLineItem(item.id, "quantity", Number.parseInt(e.target.value) || 0)
                                }
                                className="w-20"
                              />
                              {item.quantity > item.availableQty && (
                                <div className="text-xs text-red-500 mt-1">Exceeds available quantity</div>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              <Input value={item.uom} readOnly className="w-20 bg-muted/50" />
                            </td>
                            <td className="px-4 py-3">
                              <Input
                                placeholder="Optional"
                                value={item.remarks || ""}
                                onChange={(e) => updateLineItem(item.id, "remarks", e.target.value)}
                              />
                            </td>
                            <td className="px-4 py-3">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removeLineItem(item.id)}
                                className="text-destructive hover:text-destructive/80 hover:bg-destructive/10"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t bg-muted/20 flex justify-between">
              <div className="text-sm text-muted-foreground">
                {totalItems} {totalItems === 1 ? "item" : "items"} • {totalQuantity}{" "}
                {totalQuantity === 1 ? "unit" : "units"} total
              </div>
              <Button variant="outline" size="sm" onClick={addLineItem}>
                <Plus className="mr-2 h-4 w-4" />
                Add Another Item
              </Button>
            </CardFooter>
          </Card>

          {/* Notes Card */}
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Add any additional notes about this transfer..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="min-h-[100px] resize-y"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-4 sticky bottom-0 bg-background p-4 border-t">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button variant="outline" onClick={handleSaveDraft}>
            <Save className="mr-2 h-4 w-4" />
            Save Draft
          </Button>
          <Button onClick={handleSubmitForApproval} disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <ArrowRight className="mr-2 h-4 w-4" />
                Submit for Approval
              </>
            )}
          </Button>
        </div>
      </div>
    </>
  )
}
