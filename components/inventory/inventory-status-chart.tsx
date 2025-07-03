"use client"

import { useMemo } from "react"
import type { Inventory } from "@/types/inventory-model"
import { getStockStatus } from "@/data/inventory-model-data"

interface InventoryStatusChartProps {
  data: Inventory[]
}

export function InventoryStatusChart({ data }: InventoryStatusChartProps) {
  const statusCounts = useMemo(() => {
    const counts = {
      inStock: 0,
      lowStock: 0,
      outOfStock: 0,
    }

    data.forEach((item) => {
      const status = getStockStatus(item)
      if (status === "In Stock") counts.inStock++
      else if (status === "Low Stock") counts.lowStock++
      else if (status === "Out of Stock") counts.outOfStock++
    })

    return counts
  }, [data])

  const total = data.length || 1 // Avoid division by zero
  const inStockPercentage = Math.round((statusCounts.inStock / total) * 100)
  const lowStockPercentage = Math.round((statusCounts.lowStock / total) * 100)
  const outOfStockPercentage = Math.round((statusCounts.outOfStock / total) * 100)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="text-sm font-medium">In Stock</div>
          <div className="text-2xl font-bold">{statusCounts.inStock}</div>
        </div>
        <div className="text-sm text-muted-foreground">{inStockPercentage}%</div>
      </div>
      <div className="h-2 w-full rounded-full bg-muted">
        <div className="h-full rounded-full bg-green-500" style={{ width: `${inStockPercentage}%` }} />
      </div>

      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="text-sm font-medium">Low Stock</div>
          <div className="text-2xl font-bold">{statusCounts.lowStock}</div>
        </div>
        <div className="text-sm text-muted-foreground">{lowStockPercentage}%</div>
      </div>
      <div className="h-2 w-full rounded-full bg-muted">
        <div className="h-full rounded-full bg-yellow-500" style={{ width: `${lowStockPercentage}%` }} />
      </div>

      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="text-sm font-medium">Out of Stock</div>
          <div className="text-2xl font-bold">{statusCounts.outOfStock}</div>
        </div>
        <div className="text-sm text-muted-foreground">{outOfStockPercentage}%</div>
      </div>
      <div className="h-2 w-full rounded-full bg-muted">
        <div className="h-full rounded-full bg-red-500" style={{ width: `${outOfStockPercentage}%` }} />
      </div>
    </div>
  )
}
