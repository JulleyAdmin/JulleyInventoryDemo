export interface InventoryItem {
  sku: string
  name: string
  category: string
  warehouse: string
  quantity: number
  reorderThreshold: number
  safetyStock: number
}
