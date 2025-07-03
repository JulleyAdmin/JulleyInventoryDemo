export interface Feature {
  id: string
  name: string
  description: string
  price: number // in INR per month
  dependencies: string[]
  category: "core" | "operations" | "reports" | "admin" | "system"
  icon: string
}

export const FEATURES: Record<string, Feature> = {
  coreInventory: {
    id: "coreInventory",
    name: "Core Inventory Management",
    description: "Basic inventory tracking, stock levels, and item management",
    price: 1000,
    dependencies: [],
    category: "core",
    icon: "Package",
  },
  purchaseOrders: {
    id: "purchaseOrders",
    name: "Purchase Orders (PO)",
    description: "Create and manage purchase orders for inventory replenishment",
    price: 500,
    dependencies: ["coreInventory"],
    category: "operations",
    icon: "ShoppingCart",
  },
  goodsReceipt: {
    id: "goodsReceipt",
    name: "Goods Receipt Notes (GRN)",
    description: "Track and manage incoming inventory receipts",
    price: 500,
    dependencies: ["purchaseOrders"],
    category: "operations",
    icon: "Truck",
  },
  stockIssues: {
    id: "stockIssues",
    name: "Stock Issues",
    description: "Issue stock for production, sales, or internal use",
    price: 400,
    dependencies: ["coreInventory"],
    category: "operations",
    icon: "FileOutput",
  },
  stockTransfers: {
    id: "stockTransfers",
    name: "Stock Transfers",
    description: "Transfer stock between warehouses and locations",
    price: 400,
    dependencies: ["coreInventory"],
    category: "operations",
    icon: "ArrowRightLeft",
  },
  inventoryCount: {
    id: "inventoryCount",
    name: "Inventory Count",
    description: "Cycle counting, physical inventory, and discrepancy management",
    price: 800,
    dependencies: ["coreInventory"],
    category: "operations",
    icon: "Calculator",
  },
  inventoryClassification: {
    id: "inventoryClassification",
    name: "Inventory Classification",
    description: "ABC analysis, classification rules, and automated categorization",
    price: 1200,
    dependencies: ["coreInventory"],
    category: "reports",
    icon: "BarChart3",
  },
  returnsManagement: {
    id: "returnsManagement",
    name: "Returns Management",
    description: "Handle product returns and reverse logistics",
    price: 300,
    dependencies: ["stockIssues"],
    category: "operations",
    icon: "Undo2",
  },
  valuationReports: {
    id: "valuationReports",
    name: "Valuation Reports",
    description: "Generate inventory valuation and financial reports",
    price: 600,
    dependencies: ["coreInventory"],
    category: "reports",
    icon: "TrendingUp",
  },
  userManagement: {
    id: "userManagement",
    name: "User Management",
    description: "Manage users, roles, and permissions",
    price: 300,
    dependencies: [],
    category: "admin",
    icon: "Users",
  },
  notifications: {
    id: "notifications",
    name: "Notifications",
    description: "Real-time alerts and notification system",
    price: 200,
    dependencies: ["coreInventory"],
    category: "system",
    icon: "Bell",
  },
  auditLogs: {
    id: "auditLogs",
    name: "Audit Logs",
    description: "Track all system activities and changes",
    price: 200,
    dependencies: ["userManagement"],
    category: "system",
    icon: "FileText",
  },
  invoiceManagement: {
    id: "invoiceManagement",
    name: "Invoice Management",
    description: "Manage vendor invoices with OCR, PO/GRN linking, and GST calculations",
    price: 800,
    dependencies: ["goodsReceipt"],
    category: "operations",
    icon: "FileText",
  },
  purchaseManagement: {
    id: "purchaseManagement",
    name: "Purchase Management",
    description: "Create and manage purchase requisitions with approval workflows",
    price: 600,
    dependencies: ["coreInventory"],
    category: "operations",
    icon: "ShoppingCart",
  },
  gateManagement: {
    id: "gateManagement",
    name: "Gate Management",
    description: "Manage inbound/outbound materials, vehicles, visitors with security checks and audit logs",
    price: 800,
    dependencies: ["coreInventory"],
    category: "operations",
    icon: "Shield",
  },
  gateInwardEntry: {
    id: "gateInwardEntry",
    name: "Gate Inward Entry",
    description: "Material inward register with PO/GRN linking and security verification",
    price: 300,
    dependencies: ["gateManagement"],
    category: "operations",
    icon: "TruckIcon",
  },
  gateOutwardEntry: {
    id: "gateOutwardEntry",
    name: "Gate Outward Entry",
    description: "Material outward register with gate passes and approval logs",
    price: 300,
    dependencies: ["gateManagement"],
    category: "operations",
    icon: "LogOut",
  },
  visitorManagement: {
    id: "visitorManagement",
    name: "Visitor Management",
    description: "Visitor and vehicle entry/exit logs with security tracking",
    price: 200,
    dependencies: ["gateManagement"],
    category: "operations",
    icon: "Users",
  },
  gateAdmin: {
    id: "gateAdmin",
    name: "Gate Administration",
    description: "Configure vehicle types, visit purposes, guards, and gate locations",
    price: 200,
    dependencies: ["gateManagement"],
    category: "admin",
    icon: "Settings",
  },
  vendorManagement: {
    id: "vendorManagement",
    name: "Vendor Management",
    description: "Centralized vendor onboarding, approval workflows, performance tracking, and classification",
    price: 1000,
    dependencies: ["coreInventory"],
    category: "admin",
    icon: "Users",
  },
}

export type FeatureKey = keyof typeof FEATURES

export const calculateTotalPrice = (enabledFeatures: string[]): number => {
  return enabledFeatures.reduce((total, featureId) => {
    const feature = FEATURES[featureId]
    return total + (feature ? feature.price : 0)
  }, 0)
}

export const validateDependencies = (featureId: string, enabledFeatures: string[]) => {
  const feature = FEATURES[featureId]
  if (!feature) return { isValid: false, missingDependencies: [] }

  const missingDependencies = feature.dependencies.filter((dep) => !enabledFeatures.includes(dep))
  return {
    isValid: missingDependencies.length === 0,
    missingDependencies,
  }
}

export const getDependentFeatures = (featureId: string): string[] => {
  return Object.values(FEATURES)
    .filter((feature) => feature.dependencies.includes(featureId))
    .map((feature) => feature.id)
}

export const getAllDependencies = (featureId: string): string[] => {
  const feature = FEATURES[featureId]
  if (!feature) return []

  const dependencies = [...feature.dependencies]

  // Recursively get dependencies of dependencies
  feature.dependencies.forEach((depId) => {
    const subDependencies = getAllDependencies(depId)
    dependencies.push(...subDependencies)
  })

  return [...new Set(dependencies)] // Remove duplicates
}
