"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { 
  Boxes, 
  FileText, 
  IndianRupee, 
  Package, 
  Settings, 
  Shield, 
  ShoppingCart, 
  Truck,
  FilePlus, 
  FileCheck, 
  LogIn, 
  LogOut, 
  Users, 
  BarChart3, 
  UserCheck, 
  Home, 
  Layers, 
  Activity, 
  ArrowRightLeft, 
  FileOutput, 
  Undo2, 
  Calculator, 
  TrendingUp, 
  MapPin, 
  Link2,
  HelpCircle, 
  Building, 
  Cog, 
  Eye, 
  PlusCircle, 
  List, 
  Target 
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useFeatures } from "@/lib/features/feature-context"
import { NavigationLink } from "@/components/navigation/navigation-link"

// Icon mapping for pages
const PAGE_ICONS = {
  // Inventory Management
  "Dashboard": Home,
  "Overall Stock": Layers,
  "Stock Health": Activity,
  "Stock Transfer": ArrowRightLeft,
  "Stock Request": HelpCircle,
  "Stock Issue": FileOutput,
  "Returns Management": Undo2,
  "Inventory Count": Calculator,
  "GR List": List,
  "GR Entry": Truck,
  "Inventory Valuation": TrendingUp,
  "Invoice List": FileText,
  "Create Invoice": PlusCircle,
  "Item Master": Package,
  "Inventory Classification": Target,
  "Valuation Settings": Settings,
  "Policy Setup": Cog,
  "Location Master": MapPin,
  "Item-Supplier Mapping": Link2,
  "Item-Location Mapping": Building,
  "Department Allocation": Users,
  "Vendor Management": Users,
  // Purchase Management
  "Create PR": FilePlus,
  "Approve PR": FileCheck,
  "Create PO": FilePlus,
  "View POs": Eye,
  // Gate Management
  "Inward Register": LogIn,
  "Outward Register": LogOut,
  "Visitor Log": UserCheck,
  "Admin Config": Settings,
} as const

// Define the navigation structure
const workspaces = [
  {
    name: "Inventory Management",
    icon: Boxes,
    href: "/inventory",
    pageGroups: [
      {
        name: "Stock",
        icon: Package,
        pages: [
          { name: "Dashboard", href: "/inventory" },
          { name: "Overall Stock", href: "/inventory/overall-stock", feature: "coreInventory" },
          { name: "Stock Health", href: "/inventory/stock-health", feature: "valuationReports" },
          { name: "Stock Transfer", href: "/inventory/stock-transfer", feature: "stockTransfers" },
          { name: "Stock Request", href: "/inventory/stock-request", feature: "stockIssues" },
          { name: "Stock Issue", href: "/inventory/stock-issue", feature: "stockIssues" },
          { name: "Returns Management", href: "/inventory/returns-management", feature: "returnsManagement" },
          { name: "Inventory Count", href: "/inventory/count", feature: "inventoryCount" },
        ],
      },
      {
        name: "Goods Receipt",
        icon: Truck,
        pages: [
          { name: "GR List", href: "/inventory/goods-receipt/list", feature: "goodsReceipt" },
          { name: "GR Entry", href: "/inventory/goods-receipt", feature: "goodsReceipt" },
        ],
      },
      {
        name: "Costing & Valuation",
        icon: IndianRupee,
        pages: [{ name: "Inventory Valuation", href: "/inventory/valuation", feature: "valuationReports" }],
      },
      {
        name: "Invoice Management",
        icon: FileText,
        pages: [
          { name: "Invoice List", href: "/inventory/invoice-management/list", feature: "invoiceManagement" },
          { name: "Create Invoice", href: "/inventory/invoice-management/create", feature: "invoiceManagement" },
        ],
      },
      {
        name: "Admin",
        icon: Shield,
        pages: [
          { name: "Item Master", href: "/inventory/item-master", feature: "coreInventory" },
          { name: "Inventory Classification", href: "/inventory/inventory-classification", feature: "inventoryClassification" },
          { name: "Valuation Settings", href: "/inventory/valuation-settings", feature: "valuationReports" },
          { name: "Policy Setup", href: "/inventory/admin/policy-setup", feature: "coreInventory" },
          { name: "Location Master", href: "/inventory/admin/location-master", feature: "coreInventory" },
          { name: "Item-Supplier Mapping", href: "/inventory/admin/item-supplier-mapping", feature: "coreInventory" },
          { name: "Item-Location Mapping", href: "/inventory/admin/item-location-mapping", feature: "coreInventory" },
          { name: "Department Allocation", href: "/inventory/admin/department-allocation", feature: "coreInventory" },
          { name: "Vendor Management", href: "/inventory/admin/vendor-management", feature: "vendorManagement" },
        ],
      },
    ],
  },
  {
    name: "Purchase Management",
    icon: ShoppingCart,
    href: "/purchase-management",
    feature: "purchaseManagement",
    pageGroups: [
      {
        name: "Purchase Requisition",
        icon: FileText,
        pages: [
          { name: "Create PR", href: "/purchase-management/create-pr", feature: "purchaseManagement" },
          { name: "Approve PR", href: "/purchase-management/approve-pr", feature: "purchaseManagement" },
        ],
      },
      {
        name: "Purchase Orders",
        icon: Package,
        pages: [
          { name: "Create PO", href: "/purchase-management/create-po", feature: "purchaseManagement" },
          { name: "View POs", href: "/purchase-management/view-po", feature: "purchaseManagement" },
        ],
      },
    ],
  },
  {
    name: "Gate Management",
    icon: Shield,
    href: "/gate-management",
    feature: "gateManagement",
    pageGroups: [
      {
        name: "Gate Dashboard",
        icon: BarChart3,
        pages: [
          { name: "Dashboard", href: "/gate-management/dashboard", feature: "gateManagement" },
        ],
      },
      {
        name: "Material Movement",
        icon: Truck,
        pages: [
          { name: "Inward Register", href: "/gate-management/inward", feature: "gateInwardEntry" },
          { name: "Outward Register", href: "/gate-management/outward", feature: "gateOutwardEntry" },
        ],
      },
      {
        name: "Visitor Management",
        icon: Users,
        pages: [
          { name: "Visitor Log", href: "/gate-management/visitors", feature: "visitorManagement" },
        ],
      },
      {
        name: "Operations",
        icon: Settings,
        pages: [
          { name: "Admin Config", href: "/gate-management/admin", feature: "gateAdmin" },
        ],
      },
    ],
  },
]

export function SidebarOptimized({ collapsed = false }: { collapsed?: boolean }) {
  const pathname = usePathname()
  const { enabledFeatures } = useFeatures()
  const [mounted, setMounted] = React.useState(false)
  
  // Prevent hydration mismatches
  React.useEffect(() => {
    setMounted(true)
  }, [])
  
  // Memoize feature flags check - single object instead of multiple hooks
  const features = React.useMemo(() => {
    const featureSet = new Set(enabledFeatures)
    return {
      has: (feature: string) => !feature || featureSet.has(feature),
      // Pre-compute common feature combinations
      isPurchaseEnabled: featureSet.has("purchaseManagement"),
      isGateEnabled: featureSet.has("gateManagement"),
    }
  }, [enabledFeatures])

  // Pre-filter navigation data based on features - memoized
  const filteredWorkspaces = React.useMemo(() => {
    return workspaces
      .filter(workspace => features.has(workspace.feature || ''))
      .map(workspace => ({
        ...workspace,
        pageGroups: workspace.pageGroups
          .map(group => ({
            ...group,
            pages: group.pages.filter(page => features.has(page.feature || ''))
          }))
          .filter(group => group.pages.length > 0)
      }))
      .filter(workspace => workspace.pageGroups.length > 0)
  }, [features])

  // Memoize active state calculations
  const activeStates = React.useMemo(() => {
    const states: Record<string, boolean> = {}
    
    filteredWorkspaces.forEach(workspace => {
      const workspaceActive = workspace.pageGroups.some(group =>
        group.pages.some(page => pathname.startsWith(page.href))
      )
      states[workspace.name] = workspaceActive
      
      workspace.pageGroups.forEach(group => {
        const groupActive = group.pages.some(page => pathname.startsWith(page.href))
        states[`${workspace.name}-${group.name}`] = groupActive
      })
    })
    
    return states
  }, [pathname, filteredWorkspaces])

  // Don't render until mounted to prevent hydration mismatch
  if (!mounted) {
    return (
      <div
        className={cn(
          "h-[calc(100vh-3.5rem)] border-r bg-background text-foreground flex flex-col",
          "transition-[width] duration-150",
          collapsed ? "w-14" : "w-64",
        )}
      />
    )
  }

  return (
    <div
      className={cn(
        "h-[calc(100vh-3.5rem)] border-r bg-background text-foreground flex flex-col",
        "transition-[width] duration-150", // Faster transition
        collapsed ? "w-14" : "w-64",
      )}
    >
      <div className="flex-1 overflow-auto p-4">
        <nav className="space-y-4" suppressHydrationWarning>
          {filteredWorkspaces.map((workspace) => {
            const workspaceActive = activeStates[workspace.name]
            return (
              <div key={workspace.name}>
                {/* Workspace Header */}
                <div className={cn(
                  "flex items-center px-2 py-1.5 mb-1 rounded-md",
                  workspaceActive ? "bg-accent" : ""
                )}>
                  <workspace.icon className={cn(
                    "h-4 w-4 mr-2",
                    workspaceActive ? "text-accent-foreground" : "text-muted-foreground",
                    collapsed && "mx-auto mr-0"
                  )} />
                  {!collapsed && (
                    <span className={cn(
                      "text-sm font-medium",
                      workspaceActive ? "text-accent-foreground" : "text-muted-foreground"
                    )}>
                      {workspace.name}
                    </span>
                  )}
                </div>

                {/* Page Groups */}
                {!collapsed && workspace.pageGroups.map((pageGroup) => {
                  const pageGroupActive = activeStates[`${workspace.name}-${pageGroup.name}`]
                  return (
                    <div key={pageGroup.name} className="pl-4 space-y-1 mb-2">
                      {/* Page Group Header */}
                      <div className="flex items-center px-2 py-1">
                        <pageGroup.icon className="h-4 w-4 mr-2 text-muted-foreground" />
                        <span className="text-sm font-medium text-foreground">{pageGroup.name}</span>
                      </div>

                      {/* Pages */}
                      <div className="pl-4 space-y-1">
                        {pageGroup.pages.map((page) => (
                          <NavigationLink
                            key={page.href}
                            href={page.href}
                            isActive={pathname === page.href}
                            icon={PAGE_ICONS[page.name as keyof typeof PAGE_ICONS]}
                          >
                            {page.name}
                          </NavigationLink>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            )
          })}

          {/* Settings Section */}
          <div>
            <div className="flex items-center px-2 py-1.5 mb-1">
              <Settings className={cn(
                "h-4 w-4 mr-2 text-muted-foreground",
                collapsed && "mx-auto mr-0"
              )} />
              {!collapsed && (
                <span className="text-sm font-medium text-muted-foreground">Settings</span>
              )}
            </div>
            {!collapsed && (
              <div className="pl-4 space-y-1">
                <NavigationLink
                  href="/settings/features"
                  isActive={pathname.startsWith("/settings")}
                  icon={Settings}
                >
                  Feature Management
                </NavigationLink>
              </div>
            )}
          </div>
        </nav>
      </div>
    </div>
  )
}