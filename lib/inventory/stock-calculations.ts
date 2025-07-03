import { inventoryData, productData } from "@/data/inventory-model-data"

// Policy settings interface
export interface PolicySettings {
  includeAllocatedStock: boolean
  includeInTransitStock: boolean
  includeChannelInventory: boolean
}

// Default policy settings (matching the default toggles in policy setup)
export const DEFAULT_POLICY_SETTINGS: PolicySettings = {
  includeAllocatedStock: false,
  includeInTransitStock: false,
  includeChannelInventory: false,
}

// Get policy settings from localStorage or use defaults
export function getPolicySettings(): PolicySettings {
  if (typeof window === "undefined") {
    return DEFAULT_POLICY_SETTINGS
  }

  try {
    const stored = localStorage.getItem("inventoryPolicySettings")
    if (stored) {
      const parsed = JSON.parse(stored)
      return {
        includeAllocatedStock: parsed.includeAllocatedStock ?? DEFAULT_POLICY_SETTINGS.includeAllocatedStock,
        includeInTransitStock: parsed.includeInTransitStock ?? DEFAULT_POLICY_SETTINGS.includeInTransitStock,
        includeChannelInventory: parsed.includeChannelInventory ?? DEFAULT_POLICY_SETTINGS.includeChannelInventory,
      }
    }
  } catch (error) {
    console.error("Failed to parse policy settings:", error)
  }

  return DEFAULT_POLICY_SETTINGS
}

// Save policy settings to localStorage
export function savePolicySettings(settings: PolicySettings): void {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem("inventoryPolicySettings", JSON.stringify(settings))
  } catch (error) {
    console.error("Failed to save policy settings:", error)
  }
}

// Calculate available inventory based on policy settings
export function calculateAvailableInventory(item: any, policySettings: PolicySettings): number {
  let available = item.quantity_on_hand

  // Add in-transit stock if policy allows
  if (policySettings.includeInTransitStock) {
    available += item.quantity_intransit || 0
  }

  // Add channel inventory if policy allows
  if (policySettings.includeChannelInventory) {
    available += item.channel_inventory || 0
  }

  // Subtract allocated stock if policy requires
  if (policySettings.includeAllocatedStock) {
    available -= item.quantity_allocated || 0
  } else {
    // If not including allocated stock in status calculation,
    // we still need to subtract it from available inventory
    available -= item.quantity_allocated || 0
  }

  return Math.max(0, available) // Ensure non-negative
}

// Calculate total inventory based on policy settings
export function calculateTotalInventory(item: any, policySettings: PolicySettings): number {
  let total = item.quantity_on_hand

  // Add in-transit stock if policy allows
  if (policySettings.includeInTransitStock) {
    total += item.quantity_intransit || 0
  }

  // Add channel inventory if policy allows
  if (policySettings.includeChannelInventory) {
    total += item.channel_inventory || 0
  }

  return total
}

// Determine stock status based on policy settings
export function getStockStatus(
  item: any,
  policySettings: PolicySettings,
): "In Stock" | "Low Stock" | "Out of Stock" | "Excess Stock" {
  const product = productData.find((p) => p.product_id === item.product_id)
  if (!product) return "Out of Stock"

  const available = calculateAvailableInventory(item, policySettings)
  const reorderPoint = product.reorder_point || 0

  if (available <= 0) return "Out of Stock"
  if (available <= reorderPoint) return "Low Stock"
  if (available > reorderPoint * 3) return "Excess Stock" // Consider excess if more than 3x reorder point
  return "In Stock"
}

// Calculate stock counts for dashboard and reports
export function calculateStockCounts(policySettings?: PolicySettings) {
  const settings = policySettings || getPolicySettings()

  let inStock = 0
  let lowStock = 0
  let outOfStock = 0
  let excessStock = 0

  inventoryData.forEach((item) => {
    const status = getStockStatus(item, settings)

    switch (status) {
      case "In Stock":
        inStock++
        break
      case "Low Stock":
        lowStock++
        break
      case "Out of Stock":
        outOfStock++
        break
      case "Excess Stock":
        excessStock++
        break
    }
  })

  return { inStock, lowStock, outOfStock, excessStock }
}

// Get inventory status data for charts and displays
export function getInventoryStatusData(policySettings?: PolicySettings) {
  const counts = calculateStockCounts(policySettings)
  const total = counts.inStock + counts.lowStock + counts.outOfStock + counts.excessStock

  return [
    {
      status: "In Stock",
      count: counts.inStock,
      color: "#22c55e",
      percentage: total > 0 ? (counts.inStock / total) * 100 : 0,
    },
    {
      status: "Low Stock",
      count: counts.lowStock,
      color: "#eab308",
      percentage: total > 0 ? (counts.lowStock / total) * 100 : 0,
    },
    {
      status: "Out of Stock",
      count: counts.outOfStock,
      color: "#ef4444",
      percentage: total > 0 ? (counts.outOfStock / total) * 100 : 0,
    },
    {
      status: "Excess Stock",
      count: counts.excessStock,
      color: "#3b82f6",
      percentage: total > 0 ? (counts.excessStock / total) * 100 : 0,
    },
  ]
}
