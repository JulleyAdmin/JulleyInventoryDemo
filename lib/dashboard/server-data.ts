// Server-side data calculations for dashboard
import { inventoryData, productData } from "@/data/inventory-model-data"

// Policy settings interface (duplicated to avoid client-side dependencies)
interface PolicySettings {
  includeAllocatedStock: boolean
  includeInTransitStock: boolean
  includeChannelInventory: boolean
}

const DEFAULT_POLICY_SETTINGS: PolicySettings = {
  includeAllocatedStock: false,
  includeInTransitStock: false,
  includeChannelInventory: false,
}

export interface DashboardData {
  stockCounts: {
    inStock: number
    lowStock: number
    outOfStock: number
    excessStock: number
  }
  inventoryStatusData: Array<{
    status: string
    count: number
    color: string
    percentage: number
  }>
  totalItems: number
  criticalAlerts: Array<{
    product_id: string
    productName: string
    sku: string
    category: string
    available: number
    reorderPoint: number
    status: "Out of Stock" | "Low Stock"
  }>
}

// Server-side calculation - runs once per request
export function calculateDashboardData(policySettings: PolicySettings = DEFAULT_POLICY_SETTINGS): DashboardData {
  let inStock = 0
  let lowStock = 0
  let outOfStock = 0
  let excessStock = 0
  const criticalAlerts: DashboardData['criticalAlerts'] = []

  inventoryData.forEach((item) => {
    const product = productData.find((p) => p.product_id === item.product_id)
    if (!product) return

    // Calculate available inventory based on policy
    let available = item.quantity_on_hand

    if (policySettings.includeInTransitStock) {
      available += item.quantity_intransit || 0
    }

    if (policySettings.includeChannelInventory) {
      available += item.channel_inventory || 0
    }

    if (!policySettings.includeAllocatedStock) {
      available -= item.quantity_allocated || 0
    }

    available = Math.max(0, available)

    // Determine status
    const reorderPoint = product.reorder_point || 0
    let status: "In Stock" | "Low Stock" | "Out of Stock" | "Excess Stock"

    if (available <= 0) {
      status = "Out of Stock"
      outOfStock++
    } else if (available <= reorderPoint) {
      status = "Low Stock"
      lowStock++
    } else if (available > reorderPoint * 3) {
      status = "Excess Stock"
      excessStock++
    } else {
      status = "In Stock"
      inStock++
    }

    // Add to critical alerts if needed
    if (status === "Out of Stock" || status === "Low Stock") {
      criticalAlerts.push({
        product_id: item.product_id,
        productName: product.name,
        sku: product.sku,
        category: product.category_id || "Unknown",
        available,
        reorderPoint,
        status: status as "Out of Stock" | "Low Stock"
      })
    }
  })

  const stockCounts = { inStock, lowStock, outOfStock, excessStock }
  const total = inStock + lowStock + outOfStock + excessStock

  const inventoryStatusData = [
    {
      status: "In Stock",
      count: inStock,
      color: "#22c55e",
      percentage: total > 0 ? (inStock / total) * 100 : 0,
    },
    {
      status: "Low Stock",
      count: lowStock,
      color: "#eab308",
      percentage: total > 0 ? (lowStock / total) * 100 : 0,
    },
    {
      status: "Out of Stock",
      count: outOfStock,
      color: "#ef4444",
      percentage: total > 0 ? (outOfStock / total) * 100 : 0,
    },
    {
      status: "Excess Stock",
      count: excessStock,
      color: "#3b82f6",
      percentage: total > 0 ? (excessStock / total) * 100 : 0,
    },
  ]

  return {
    stockCounts,
    inventoryStatusData,
    totalItems: inventoryData.length,
    criticalAlerts: criticalAlerts.slice(0, 3) // Limit to top 3 for performance
  }
}