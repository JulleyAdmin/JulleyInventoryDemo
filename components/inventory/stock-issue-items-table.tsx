"use client"

import { useState, useEffect, useRef } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Trash2, Search } from "lucide-react"
import { mockDepartmentAllocations } from "@/data/department-allocation-data"

// Mock inventory items for dropdown with rates
const inventoryItems = [
  { code: "ITM001", name: "Laptop - Dell XPS 13", unit: "EA", rate: 85000.00 },
  { code: "ITM002", name: 'Monitor - 27" Dell UltraSharp', unit: "EA", rate: 35000.00 },
  { code: "ITM003", name: "Keyboard - Logitech MX Keys", unit: "EA", rate: 12000.00 },
  { code: "ITM004", name: "Mouse - Logitech MX Master", unit: "EA", rate: 8500.00 },
  { code: "ITM005", name: "Headphones - Sony WH-1000XM4", unit: "EA", rate: 25000.00 },
  { code: "ITM006", name: "Docking Station - Dell WD19TB", unit: "EA", rate: 18000.00 },
  { code: "ITM007", name: "USB-C Cable - 2m", unit: "EA", rate: 1500.00 },
  { code: "ITM008", name: "HDMI Cable - 2m", unit: "EA", rate: 800.00 },
  { code: "ITM009", name: "Power Adapter - 65W USB-C", unit: "EA", rate: 4500.00 },
  { code: "ITM010", name: "Webcam - Logitech C920", unit: "EA", rate: 9500.00 },
]

// Reasons for stock issue
const issueReasons = [
  "Production",
  "R&D",
  "Marketing",
  "Sales Demo",
  "Office Use",
  "Damaged/Defective",
  "Expired",
  "Quality Control",
  "Other",
]

export function StockIssueItemsTable({ items = [], updateItems, showAddButton = false, department = "" }) {
  // Initialize local state from props only once
  const [localItems, setLocalItems] = useState(items)
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredItems, setFilteredItems] = useState(inventoryItems)
  const [activeDropdownIndex, setActiveDropdownIndex] = useState(null)
  const searchInputRefs = useRef({})

  // Check if any items have requestQuantity to show the column
  const hasRequestQuantity = localItems.some(item => item.requestQuantity !== undefined)

  // Helper function to get allocated quantity for a department-product combination
  const getAllocatedQuantity = (dept: string, productCode: string) => {
    if (!dept || !productCode) return 0
    // Map product code back to product ID for allocation lookup
    const productIdMap: { [key: string]: string } = {
      "ITM001": "prod001", "ITM002": "prod002", "ITM003": "prod003",
      "ITM004": "prod004", "ITM005": "prod005", "ITM006": "prod006",
      "ITM007": "prod007", "ITM008": "prod008", "ITM009": "prod009", "ITM010": "prod010"
    }
    const productId = productIdMap[productCode]
    if (!productId) return 0
    
    const allocation = mockDepartmentAllocations.find(
      alloc => alloc.department === dept && alloc.product_id === productId && alloc.status === "Active"
    )
    return allocation?.monthly_allocation || 0
  }

  // Update local items when props change, but only if they're different
  useEffect(() => {
    // Deep comparison to avoid unnecessary updates
    const itemsChanged = JSON.stringify(items) !== JSON.stringify(localItems)
    if (itemsChanged) {
      setLocalItems(items)
    }
  }, [items])

  // Filter items based on search term
  useEffect(() => {
    if (searchTerm) {
      const filtered = inventoryItems.filter(
        (item) =>
          item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.name.toLowerCase().includes(searchTerm.toLowerCase()),
      )
      setFilteredItems(filtered)
    } else {
      setFilteredItems(inventoryItems)
    }
  }, [searchTerm])

  // Handle clicks outside the dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (activeDropdownIndex !== null) {
        const currentRef = searchInputRefs.current[activeDropdownIndex]
        if (currentRef && !currentRef.contains(event.target)) {
          setActiveDropdownIndex(null)
        }
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [activeDropdownIndex])

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...localItems]
    
    // If changing quantity, validate against current stock
    if (field === 'quantity') {
      const item = updatedItems[index]
      const currentStock = item.currentStock || 0
      const requestQuantity = item.requestQuantity || 9999
      
      // Don't allow quantity to exceed current stock or request quantity
      const maxAllowed = Math.min(currentStock, requestQuantity)
      if (currentStock > 0 && value > maxAllowed) {
        value = maxAllowed
      }
    }
    
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value,
    }

    setLocalItems(updatedItems)
    // Update parent component immediately after local state change
    updateItems(updatedItems)
  }

  const handleSelectItem = (index, itemCode) => {
    const selectedItem = inventoryItems.find((item) => item.code === itemCode)
    if (selectedItem) {
      const updatedItems = [...localItems]
      updatedItems[index] = {
        ...updatedItems[index],
        itemCode: selectedItem.code,
        itemName: selectedItem.name,
        unit: selectedItem.unit,
        rate: selectedItem.rate,
        isNew: false,
      }
      setLocalItems(updatedItems)
      updateItems(updatedItems)
      setActiveDropdownIndex(null) // Close dropdown after selection
      setSearchTerm("") // Reset search term
    }
  }

  const handleRemoveItem = (index) => {
    const updatedItems = [...localItems]
    updatedItems.splice(index, 1)
    setLocalItems(updatedItems)
    // Update parent component immediately after local state change
    updateItems(updatedItems)

    // If this was the active dropdown, clear it
    if (activeDropdownIndex === index) {
      setActiveDropdownIndex(null)
    }
  }

  const handleSearchFocus = (index) => {
    setActiveDropdownIndex(index)
  }

  return (
    <div className="space-y-4">
      {localItems.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">No items added. Click "Add Items" to begin.</div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[120px]">Item Code</TableHead>
              <TableHead className="w-[180px]">Item Name</TableHead>
              <TableHead className="w-[100px]">Current Stock</TableHead>
              <TableHead className="w-[90px]">Allocated Qty</TableHead>
              {hasRequestQuantity && <TableHead className="w-[90px]">Request Qty</TableHead>}
              <TableHead className="w-[100px]">Issue Qty</TableHead>
              <TableHead className="w-[80px]">Unit</TableHead>
              <TableHead className="w-[120px]">Rate</TableHead>
              <TableHead className="w-[100px]">Returnable</TableHead>
              <TableHead className="min-w-[150px]">Reason</TableHead>
              <TableHead className="min-w-[200px]">Notes</TableHead>
              <TableHead className="w-[60px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {localItems.map((item, index) => (
              <TableRow key={item.id || index}>
                {item.isNew ? (
                  <>
                    <TableCell colSpan={hasRequestQuantity ? 5 : 4}>
                      <div className="relative w-3/4" ref={(el) => (searchInputRefs.current[index] = el)}>
                        <div className="flex items-center border rounded-full h-8 px-3">
                          <Search className="h-4 w-4 mr-2 text-muted-foreground" />
                          <input
                            type="text"
                            placeholder="Search for an item..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onFocus={() => handleSearchFocus(index)}
                            className="w-full h-full border-none focus:outline-none text-sm bg-transparent"
                          />
                        </div>
                        {activeDropdownIndex === index && (
                          <div className="absolute z-10 w-full mt-1 border rounded-md bg-background shadow-md">
                            <div className="max-h-[200px] overflow-y-auto">
                              {filteredItems.length === 0 ? (
                                <div className="p-2 text-sm text-muted-foreground">No items found</div>
                              ) : (
                                <div className="divide-y">
                                  {filteredItems.map((invItem) => (
                                    <div
                                      key={invItem.code}
                                      className="p-2 hover:bg-muted cursor-pointer text-sm"
                                      onClick={() => handleSelectItem(index, invItem.code)}
                                    >
                                      <div className="font-medium">{invItem.code}</div>
                                      <div>{invItem.name}</div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        min="1"
                        max={item.currentStock || 9999}
                        value={item.quantity || 1}
                        onChange={(e) => handleItemChange(index, "quantity", Number.parseInt(e.target.value) || 1)}
                        className={`h-8 ${(item.quantity || 0) > (item.currentStock || 0) && item.currentStock ? 'border-red-500 bg-red-50' : ''}`}
                      />
                      {(item.quantity || 0) > (item.currentStock || 0) && item.currentStock && (
                        <div className="text-xs text-red-500 mt-1">
                          Exceeds stock ({item.currentStock || 0})
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <Select value={item.unit || "EA"} onValueChange={(value) => handleItemChange(index, "unit", value)}>
                        <SelectTrigger className="h-8">
                          <SelectValue placeholder="Unit" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="EA">EA</SelectItem>
                          <SelectItem value="KG">KG</SelectItem>
                          <SelectItem value="LTR">LTR</SelectItem>
                          <SelectItem value="BOX">BOX</SelectItem>
                          <SelectItem value="PKT">PKT</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        step="0.01"
                        min="0"
                        value={item.rate || ""}
                        onChange={(e) => handleItemChange(index, "rate", parseFloat(e.target.value) || 0)}
                        className="h-8"
                        placeholder="0.00"
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center">
                        <Switch
                          checked={item.returnable || false}
                          onCheckedChange={(checked) => handleItemChange(index, "returnable", checked)}
                        />
                      </div>
                    </TableCell>
                    <TableCell>
                      <Select value={item.reason || ""} onValueChange={(value) => handleItemChange(index, "reason", value)}>
                        <SelectTrigger className="h-8">
                          <SelectValue placeholder="Select reason" />
                        </SelectTrigger>
                        <SelectContent>
                          {issueReasons.map((reason) => (
                            <SelectItem key={reason} value={reason}>
                              {reason}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Input
                        value={item.notes || ""}
                        onChange={(e) => handleItemChange(index, "notes", e.target.value)}
                        className="h-8"
                        placeholder="Optional notes"
                      />
                    </TableCell>
                    <TableCell>
                      {!item.requestQuantity && (
                        <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(index)} className="h-8 w-8">
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Remove</span>
                        </Button>
                      )}
                    </TableCell>
                  </>
                ) : (
                  <>
                    <TableCell>{item.code}</TableCell>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>
                      <div className="text-center font-medium">
                        <span className={item.currentStock > 0 ? "text-green-600" : "text-red-600"}>
                          {item.currentStock || 0}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-center bg-muted px-2 py-1 rounded text-sm font-medium">
                        {getAllocatedQuantity(department, item.code) || 0}
                      </div>
                    </TableCell>
                    {hasRequestQuantity && (
                      <TableCell>
                        <div className="text-center bg-muted px-2 py-1 rounded text-sm font-medium">
                          {item.requestQuantity || 0}
                        </div>
                      </TableCell>
                    )}
                    <TableCell>
                      <Input
                        type="number"
                        min="0"
                        max={Math.min(item.currentStock || 0, item.requestQuantity || 9999)}
                        value={item.quantity || ""}
                        onChange={(e) => handleItemChange(index, "quantity", parseInt(e.target.value) || 0)}
                        className={`h-8 w-20 ${(item.quantity || 0) > (item.currentStock || 0) ? 'border-red-500 bg-red-50' : ''}`}
                        placeholder="0"
                      />
                      {(item.quantity || 0) > (item.currentStock || 0) && (
                        <div className="text-xs text-red-500 mt-1">
                          Exceeds stock ({item.currentStock || 0})
                        </div>
                      )}
                    </TableCell>
                    <TableCell>{item.unit}</TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        step="0.01"
                        min="0"
                        value={item.rate || ""}
                        onChange={(e) => handleItemChange(index, "rate", parseFloat(e.target.value) || 0)}
                        className="h-8"
                        placeholder="0.00"
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center">
                        <Switch
                          checked={item.returnable || false}
                          onCheckedChange={(checked) => handleItemChange(index, "returnable", checked)}
                        />
                      </div>
                    </TableCell>
                    <TableCell>
                      <Select value={item.reason || ""} onValueChange={(value) => handleItemChange(index, "reason", value)}>
                        <SelectTrigger className="h-8">
                          <SelectValue placeholder="Select reason" />
                        </SelectTrigger>
                        <SelectContent>
                          {issueReasons.map((reason) => (
                            <SelectItem key={reason} value={reason}>
                              {reason}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Input
                        value={item.notes || ""}
                        onChange={(e) => handleItemChange(index, "notes", e.target.value)}
                        className="h-8"
                        placeholder="Optional notes"
                      />
                    </TableCell>
                    <TableCell>
                      {!item.requestQuantity && (
                        <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(index)} className="h-8 w-8">
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Remove</span>
                        </Button>
                      )}
                    </TableCell>
                  </>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  )
}