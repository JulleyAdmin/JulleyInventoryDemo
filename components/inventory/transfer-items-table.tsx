"use client"

import { useState } from "react"
import { Plus, Search, Trash2, AlertTriangle, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  inventoryData,
  productData,
  getProductName,
  getProductSku,
  getCategoryName,
  getUomShortName,
  getLocationCode,
} from "@/data/inventory-model-data"

interface TransferItemsTableProps {
  sourceWarehouseId: string
  items: any[]
  onAddItem: (item: any) => void
  onRemoveItem: (index: number) => void
  onUpdateItem: (index: number, updatedItem: any) => void
  readOnly?: boolean
}

export function TransferItemsTable({
  sourceWarehouseId,
  items,
  onAddItem,
  onRemoveItem,
  onUpdateItem,
  readOnly = false,
}: TransferItemsTableProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedItem, setSelectedItem] = useState<any | null>(null)
  const [transferQuantity, setTransferQuantity] = useState<number>(1)
  const [transferReason, setTransferReason] = useState<string>("rebalancing")
  const [dialogOpen, setDialogOpen] = useState(false)

  // Filter inventory items from the source warehouse
  const availableItems = inventoryData.filter(
    (item) =>
      item.warehouse_id === sourceWarehouseId &&
      item.quantity_on_hand > 0 &&
      !items.some((transferItem) => transferItem.inventoryId === item.inventory_id),
  )

  // Filter available items based on search query
  const filteredItems = availableItems.filter((item) => {
    const product = productData.find((p) => p.product_id === item.product_id)
    if (!product) return false

    return (
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      getCategoryName(product.category_id).toLowerCase().includes(searchQuery.toLowerCase())
    )
  })

  const handleAddItemClick = (item: any) => {
    const product = productData.find((p) => p.product_id === item.product_id)
    if (!product) return

    setSelectedItem({
      ...item,
      productName: getProductName(item.product_id),
      sku: getProductSku(item.product_id),
      category: getCategoryName(product.category_id),
      uom: getUomShortName(product.uom_id),
      location: getLocationCode(item.location_id),
    })
    setTransferQuantity(1)
    setDialogOpen(true)
  }

  const handleConfirmAdd = () => {
    if (!selectedItem) return

    const newItem = {
      inventoryId: selectedItem.inventory_id,
      productId: selectedItem.product_id,
      productName: selectedItem.productName,
      sku: selectedItem.sku,
      category: selectedItem.category,
      uom: selectedItem.uom,
      location: selectedItem.location,
      availableQuantity: selectedItem.quantity_on_hand,
      transferQuantity,
      reason: transferReason,
    }

    onAddItem(newItem)
    setDialogOpen(false)
    setSelectedItem(null)
    setTransferQuantity(1)
    setTransferReason("rebalancing")
  }

  const handleQuantityChange = (index: number, newQuantity: number) => {
    const item = items[index]
    if (newQuantity > 0 && newQuantity <= item.availableQuantity) {
      onUpdateItem(index, { ...item, transferQuantity: newQuantity })
    }
  }

  const handleReasonChange = (index: number, newReason: string) => {
    const item = items[index]
    onUpdateItem(index, { ...item, reason: newReason })
  }

  const transferReasons = [
    { value: "rebalancing", label: "Rebalancing Stock" },
    { value: "consolidation", label: "Warehouse Consolidation" },
    { value: "relocation", label: "Product Relocation" },
    { value: "quality-check", label: "Quality Check" },
    { value: "other", label: "Other" },
  ]

  return (
    <div className="space-y-4">
      {!readOnly && (
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search items by name, SKU, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8"
            />
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Item
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Transfer Item</DialogTitle>
                <DialogDescription>Select an item from the source warehouse to transfer</DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="search-items">Search Items</Label>
                  <div className="relative">
                    <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="search-items"
                      placeholder="Search by name, SKU, or category"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-8"
                    />
                  </div>
                </div>

                <div className="max-h-[200px] overflow-y-auto border rounded-md">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Item</TableHead>
                        <TableHead>Available</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredItems.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center py-4">
                            No items found
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredItems.map((item) => {
                          const product = productData.find((p) => p.product_id === item.product_id)
                          if (!product) return null

                          return (
                            <TableRow key={item.inventory_id}>
                              <TableCell>
                                <div className="font-medium">{getProductName(item.product_id)}</div>
                                <div className="text-xs text-muted-foreground">{getProductSku(item.product_id)}</div>
                              </TableCell>
                              <TableCell>
                                {item.quantity_on_hand} {getUomShortName(product.uom_id)}
                              </TableCell>
                              <TableCell>{getLocationCode(item.location_id)}</TableCell>
                              <TableCell>
                                <Button variant="ghost" size="sm" onClick={() => handleAddItemClick(item)}>
                                  Select
                                </Button>
                              </TableCell>
                            </TableRow>
                          )
                        })
                      )}
                    </TableBody>
                  </Table>
                </div>

                {selectedItem && (
                  <div className="space-y-4 pt-2">
                    <div className="rounded-md bg-muted p-3">
                      <div className="font-medium">{selectedItem.productName}</div>
                      <div className="text-sm text-muted-foreground">
                        {selectedItem.sku} • {selectedItem.category}
                      </div>
                      <div className="mt-2 flex items-center text-sm">
                        <Info className="mr-1 h-4 w-4 text-blue-500" />
                        <span className="font-medium text-blue-500">
                          Available: {selectedItem.quantity_on_hand} {selectedItem.uom}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="transfer-quantity">Transfer Quantity</Label>
                        <Input
                          id="transfer-quantity"
                          type="number"
                          min={1}
                          max={selectedItem.quantity_on_hand}
                          value={transferQuantity}
                          onChange={(e) => setTransferQuantity(Number(e.target.value))}
                        />
                        <div className="text-xs text-muted-foreground">
                          Available: {selectedItem.quantity_on_hand} {selectedItem.uom}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="transfer-reason">Transfer Reason</Label>
                        <Select value={transferReason} onValueChange={setTransferReason}>
                          <SelectTrigger id="transfer-reason">
                            <SelectValue placeholder="Select reason" />
                          </SelectTrigger>
                          <SelectContent>
                            {transferReasons.map((reason) => (
                              <SelectItem key={reason.value} value={reason.value}>
                                {reason.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleConfirmAdd} disabled={!selectedItem || transferQuantity <= 0}>
                  Add Item
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      )}

      {items.length === 0 ? (
        <div className="flex h-[200px] items-center justify-center rounded-md border border-dashed p-8 text-center">
          <div className="space-y-3">
            <AlertTriangle className="mx-auto h-12 w-12 text-muted-foreground/50" />
            <h3 className="text-lg font-medium">No Items Added</h3>
            <p className="text-sm text-muted-foreground">
              {readOnly
                ? "No items have been added to this transfer yet."
                : "Search and add items from the source warehouse to transfer."}
            </p>
          </div>
        </div>
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Available</TableHead>
                <TableHead>Transfer Qty</TableHead>
                <TableHead>Reason</TableHead>
                {!readOnly && <TableHead></TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{item.productName}</TableCell>
                  <TableCell>{item.sku}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>{item.location}</TableCell>
                  <TableCell>
                    {item.availableQuantity} {item.uom}
                  </TableCell>
                  <TableCell>
                    {readOnly ? (
                      <Badge variant="outline" className="bg-primary/10 text-primary">
                        {item.transferQuantity} {item.uom}
                      </Badge>
                    ) : (
                      <Input
                        type="number"
                        min={1}
                        max={item.availableQuantity}
                        value={item.transferQuantity}
                        onChange={(e) => handleQuantityChange(index, Number(e.target.value))}
                        className="w-20"
                      />
                    )}
                  </TableCell>
                  <TableCell>
                    {readOnly ? (
                      transferReasons.find((reason) => reason.value === item.reason)?.label || item.reason
                    ) : (
                      <Select value={item.reason} onValueChange={(value) => handleReasonChange(index, value)}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Select reason" />
                        </SelectTrigger>
                        <SelectContent>
                          {transferReasons.map((reason) => (
                            <SelectItem key={reason.value} value={reason.value}>
                              {reason.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  </TableCell>
                  {!readOnly && (
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onRemoveItem(index)}
                        className="text-destructive hover:text-destructive/80 hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
