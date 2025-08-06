"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, Save, Send, Package, ArrowLeft, Calendar } from "lucide-react"
import { departments, mockProductDetails } from "@/data/stock-request-data"
import { mockDepartmentAllocations } from "@/data/department-allocation-data"
import { RouteGuard } from "@/lib/features/route-guard"
import { format } from "date-fns"
import { mockItems } from "@/data/item-master-data"

interface RequestItem {
  id: string
  productId: string
  productName: string
  quantityRequired: number
  uom: string
  priority: "Low" | "Medium" | "High"
  purpose: string
  allocatedQty?: number
}

function StockRequestCreateContent() {
  const router = useRouter()
  
  // Generate request number on component mount
  const generateRequestNumber = () => {
    const year = new Date().getFullYear()
    const randomNum = Math.floor(Math.random() * 10000).toString().padStart(4, "0")
    return `SR-${year}-${randomNum}`
  }
  
  const [requestNumber] = useState(generateRequestNumber())
  const [requestedBy] = useState("John Smith") // In real app, get from session
  const [requestingDepartment, setRequestingDepartment] = useState("Production") // Auto-populated from user session
  const [location, setLocation] = useState("")
  const [requestDate, setRequestDate] = useState(format(new Date(), "yyyy-MM-dd"))
  const [requiredByDate, setRequiredByDate] = useState("")
  const [purpose, setPurpose] = useState("")
  const [items, setItems] = useState<RequestItem[]>([])

  // Initialize with a default required by date (5 days from now)
  useEffect(() => {
    const defaultRequiredDate = new Date()
    defaultRequiredDate.setDate(defaultRequiredDate.getDate() + 5)
    setRequiredByDate(format(defaultRequiredDate, "yyyy-MM-dd"))
  }, [])

  // Auto-populate requesting department based on logged-in user
  useEffect(() => {
    // In real app, fetch from user session/context
    // For now, simulate with John Smith from Production department
    const currentUser = "John Smith" // This would come from auth context
    const userDepartmentMapping = {
      "John Smith": "Production",
      "Sarah Johnson": "Quality Control", 
      "Mike Wilson": "Maintenance",
      "Emily Brown": "R&D"
    }
    
    const userDept = userDepartmentMapping[currentUser as keyof typeof userDepartmentMapping] || "Production"
    setRequestingDepartment(userDept)
  }, [])

  const addItem = () => {
    const newItem: RequestItem = {
      id: Date.now().toString(),
      productId: "",
      productName: "",
      quantityRequired: 1,
      uom: "PCS",
      priority: "Medium",
      purpose: ""
    }
    setItems([...items, newItem])
    // Remove modal functionality - item will be edited inline
  }

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id))
  }

  const updateItem = (id: string, updates: Partial<RequestItem>) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ))
  }

  // Helper function to get allocated quantity for a department-product combination
  const getAllocatedQuantity = (department: string, productId: string) => {
    const allocation = mockDepartmentAllocations.find(
      alloc => alloc.department === department && alloc.product_id === productId && alloc.status === "Active"
    )
    return allocation?.monthly_allocation || 0
  }

  const selectProductForItem = (itemId: string, product: any) => {
    const allocatedQty = getAllocatedQuantity(requestingDepartment, product.id)
    updateItem(itemId, {
      productId: product.id,
      productName: product.name,
      uom: "PCS", // Default UOM since baseUom doesn't exist in mockItems
      allocatedQty: allocatedQty
    })
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "destructive"
      case "Medium":
        return "default"
      case "Low":
        return "secondary"
      default:
        return "default"
    }
  }

  const handleSaveDraft = () => {
    // In real app, save to backend
    alert(`Request ${requestNumber} saved as draft`)
    router.push("/inventory/stock-request")
  }

  const handleSubmit = () => {
    // Validation
    if (!requestingDepartment || !location || !purpose || items.length === 0) {
      alert("Please fill all required fields and add at least one item")
      return
    }

    // In real app, submit to backend
    alert(`Request ${requestNumber} submitted for approval`)
    router.push("/inventory/stock-request")
  }

  // Available products for inline selection
  const availableProducts = mockItems

  return (
    <div className="container mx-auto py-6 space-y-8">
      {/* Header with Request Number and Date at top right - matching Stock Issue style */}
      <div className="flex justify-between items-center">
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-1">
            <Button variant="ghost" size="sm" className="gap-1" onClick={() => router.push("/inventory/stock-request")}>
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Stock Request</h1>
          <p className="text-muted-foreground">
            Create a new stock request for inter-departmental inventory needs
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-full bg-background border px-4 py-2 text-sm font-medium text-foreground">{requestNumber}</div>

          <div className="rounded-full bg-background border px-4 py-2 text-sm font-medium flex items-center gap-2 text-foreground">
            <Calendar className="h-4 w-4" />
            <input
              type="date"
              value={requestDate}
              onChange={(e) => setRequestDate(e.target.value)}
              className="border-none p-0 w-[110px] focus:outline-none focus:ring-0 bg-transparent text-foreground"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        {/* Request Information */}
        <Card>
          <CardHeader>
            <CardTitle>Request Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Requested By</Label>
                <Input value={requestedBy} disabled />
              </div>
              <div className="space-y-2">
                <Label>Requesting Department *</Label>
                <Select value={requestingDepartment} onValueChange={setRequestingDepartment} disabled>
                  <SelectTrigger className="bg-muted">
                    <SelectValue placeholder="Auto-populated from user profile" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept} value={dept}>
                        {dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Location *</Label>
                <Select value={location} onValueChange={setLocation}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="wh-1">Main Warehouse</SelectItem>
                    <SelectItem value="wh-2">North Distribution Center</SelectItem>
                    <SelectItem value="wh-3">South Distribution Center</SelectItem>
                    <SelectItem value="store-1">Retail Store - Downtown</SelectItem>
                    <SelectItem value="store-2">Retail Store - Westside</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Required By Date *</Label>
                <Input 
                  type="date" 
                  value={requiredByDate} 
                  onChange={(e) => setRequiredByDate(e.target.value)}
                  min={requestDate}
                />
              </div>
              <div className="col-span-2 space-y-2">
                <Label>Purpose / Notes *</Label>
                <Textarea 
                  placeholder="Enter the purpose for this stock request"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  rows={3}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Line Items */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Requested Items</CardTitle>
              <Button onClick={addItem} size="sm">
                <Plus className="mr-2 h-4 w-4" /> Add Item
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {items.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No items added. Click "Add Item" to start adding items to this request.
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Quantity Required</TableHead>
                    <TableHead>Allocated Qty</TableHead>
                    <TableHead>UOM</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Purpose</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        {item.productName ? (
                          <div className="flex items-center gap-2">
                            <Package className="h-4 w-4 text-muted-foreground" />
                            {item.productName}
                          </div>
                        ) : (
                          <Select 
                            value={item.productId} 
                            onValueChange={(value) => {
                              const product = availableProducts.find(p => p.id === value)
                              if (product) selectProductForItem(item.id, product)
                            }}
                          >
                            <SelectTrigger className="w-[200px]">
                              <SelectValue placeholder="Select product..." />
                            </SelectTrigger>
                            <SelectContent>
                              {availableProducts.map((product) => (
                                <SelectItem key={product.id} value={product.id}>
                                  <div>
                                    <div className="font-medium">{product.name}</div>
                                    <div className="text-xs text-muted-foreground">{product.sku}</div>
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={item.quantityRequired}
                          onChange={(e) => updateItem(item.id, { quantityRequired: parseInt(e.target.value) || 1 })}
                          className={`w-24 ${item.allocatedQty && item.quantityRequired > item.allocatedQty ? 'border-orange-500 bg-orange-50' : ''}`}
                          min="1"
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="bg-muted px-2 py-1 rounded text-sm font-medium">
                          {item.allocatedQty || 0}
                        </div>
                      </TableCell>
                      <TableCell>{item.uom}</TableCell>
                      <TableCell>
                        <Select 
                          value={item.priority} 
                          onValueChange={(value: "Low" | "Medium" | "High") => updateItem(item.id, { priority: value })}
                        >
                          <SelectTrigger className="w-28">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Low">
                              <Badge variant="secondary">Low</Badge>
                            </SelectItem>
                            <SelectItem value="Medium">
                              <Badge variant="default">Medium</Badge>
                            </SelectItem>
                            <SelectItem value="High">
                              <Badge variant="destructive">High</Badge>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <Input
                          value={item.purpose}
                          onChange={(e) => updateItem(item.id, { purpose: e.target.value })}
                          className="w-40"
                          placeholder="Purpose for this item"
                        />
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={handleSaveDraft}>
            <Save className="mr-2 h-4 w-4" /> Save as Draft
          </Button>
          <Button onClick={handleSubmit}>
            <Send className="mr-2 h-4 w-4" /> Submit for Approval
          </Button>
        </div>
      </div>

    </div>
  )
}

export default function StockRequestCreatePage() {
  return (
    <RouteGuard feature="stockIssues">
      <StockRequestCreateContent />
    </RouteGuard>
  )
}