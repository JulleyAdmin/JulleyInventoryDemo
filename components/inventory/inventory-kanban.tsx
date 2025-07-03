"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Info, MoreHorizontal, BarChart3 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  productData,
  getProductName,
  getProductSku,
  getCategoryName,
  getWarehouseName,
} from "@/data/inventory-model-data"
import type { Inventory } from "@/types/inventory-model"
import { getStockStatus, getPolicySettings } from "@/lib/inventory/stock-calculations"

interface InventoryKanbanProps {
  filteredData: Inventory[]
  onViewProductDetails?: (item: Inventory) => void
  onViewInventoryDetails?: (item: Inventory) => void
  onAdjustStock?: (item: Inventory) => void
  onTransferStock?: (item: Inventory) => void
}

export function InventoryKanban({
  filteredData,
  onViewProductDetails,
  onViewInventoryDetails,
  onAdjustStock,
  onTransferStock,
}: InventoryKanbanProps) {
  // Get policy settings for consistent stock status calculation
  const policySettings = getPolicySettings()

  // Group items by stock status using the policy-based calculation
  const inStockItems = filteredData.filter((item) => {
    const status = getStockStatus(item, policySettings)
    return status === "In Stock"
  })

  const lowStockItems = filteredData.filter((item) => {
    const status = getStockStatus(item, policySettings)
    return status === "Low Stock"
  })

  const outOfStockItems = filteredData.filter((item) => {
    const status = getStockStatus(item, policySettings)
    return status === "Out of Stock"
  })

  const excessStockItems = filteredData.filter((item) => {
    const status = getStockStatus(item, policySettings)
    return status === "Excess Stock"
  })

  const columns = [
    {
      id: "in-stock",
      title: "In Stock",
      items: inStockItems,
      color: "bg-green-500/10 border-green-500/20",
      badge: "bg-green-500/10 text-green-500 hover:bg-green-500/20",
    },
    {
      id: "low-stock",
      title: "Low Stock",
      items: lowStockItems,
      color: "bg-yellow-500/10 border-yellow-500/20",
      badge: "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20",
    },
    {
      id: "out-of-stock",
      title: "Out of Stock",
      items: outOfStockItems,
      color: "bg-red-500/10 border-red-500/20",
      badge: "bg-red-500/10 text-red-500 hover:bg-red-500/20",
    },
    {
      id: "excess-stock",
      title: "Excess Stock",
      items: excessStockItems,
      color: "bg-blue-500/10 border-blue-500/20",
      badge: "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20",
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
      {columns.map((column) => (
        <div key={column.id} className={`rounded-lg border p-4 ${column.color}`}>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-medium">{column.title}</h3>
            <Badge variant="outline" className={column.badge}>
              {column.items.length}
            </Badge>
          </div>
          <div className="flex flex-col gap-2 overflow-auto" style={{ maxHeight: "calc(100vh - 300px)" }}>
            {column.items.map((item) => {
              const product = productData.find((p) => p.product_id === item.product_id)
              if (!product) return null

              const available = item.quantity_on_hand - item.quantity_allocated

              return (
                <Card key={item.inventory_id} className="border bg-card">
                  <CardHeader className="flex flex-row items-start justify-between p-3">
                    <div className="grid gap-0.5">
                      <CardTitle className="text-sm font-medium">{getProductName(item.product_id)}</CardTitle>
                      <p className="text-xs text-muted-foreground">SKU: {getProductSku(item.product_id)}</p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => onAdjustStock && onAdjustStock(item)}>
                          Adjust Stock
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onTransferStock && onTransferStock(item)}>
                          Transfer Stock
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </CardHeader>
                  <CardContent className="p-3 pt-0">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex flex-col">
                        <span className="text-muted-foreground">On Hand</span>
                        <span className="font-medium">{item.quantity_on_hand}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-muted-foreground">Available</span>
                        <span className="font-medium">{available}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-muted-foreground">Category</span>
                        <span className="font-medium">{getCategoryName(product.category_id)}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-muted-foreground">Warehouse</span>
                        <span className="font-medium">{getWarehouseName(item.warehouse_id)}</span>
                      </div>
                    </div>
                    <div className="mt-3 flex justify-between">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={() => onViewInventoryDetails && onViewInventoryDetails(item)}
                      >
                        <BarChart3 className="h-4 w-4" />
                        <span className="sr-only">View Inventory Details</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={() => onViewProductDetails && onViewProductDetails(item)}
                      >
                        <Info className="h-4 w-4" />
                        <span className="sr-only">View Product Details</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
            {column.items.length === 0 && (
              <div className="flex h-24 items-center justify-center rounded-md border border-dashed">
                <p className="text-sm text-muted-foreground">No items</p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
