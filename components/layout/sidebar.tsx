"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Boxes, ChevronDown, ChevronUp, FileText, IndianRupee, Package, Settings, Shield, ShoppingCart, Truck, FilePlus, FileCheck, LogIn, LogOut, Users, BarChart3, UserCheck, Home, Layers, Activity, ArrowRightLeft, FileOutput, Undo2, Calculator, TrendingUp, Upload, MapPin, Link2, Building, Cog, Eye, PlusCircle, List, Target } from "lucide-react"
import { cn } from "@/lib/utils"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Button } from "@/components/ui/button"
import { useFeatureFlag } from "@/lib/features/feature-context"

// Define the navigation structure with workspace → page group → page hierarchy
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
          {
            name: "Inventory Classification",
            href: "/inventory/inventory-classification",
            feature: "inventoryClassification",
          },
          { name: "Valuation Settings", href: "/inventory/valuation-settings", feature: "valuationReports" },
          { name: "Policy Setup", href: "/inventory/admin/policy-setup", feature: "coreInventory" },
          { name: "Location Master", href: "/inventory/admin/location-master", feature: "coreInventory" },
          { name: "Item-Supplier Mapping", href: "/inventory/admin/item-supplier-mapping", feature: "coreInventory" },
          { name: "Item-Location Mapping", href: "/inventory/admin/item-location-mapping", feature: "coreInventory" },
          { name: "Vendor Management", href: "/inventory/admin/vendor-management", feature: "vendorManagement" },
        ],
      },
    ],
  },
  {
    name: "Purchase Management",
    icon: ShoppingCart,
    href: "/purchase-management",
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

export function Sidebar({ collapsed = false }: { collapsed?: boolean }) {
  const pathname = usePathname()
  
  // Initialize state with empty arrays to prevent hydration mismatch
  const [openWorkspaces, setOpenWorkspaces] = React.useState<string[]>([])
  const [openPageGroups, setOpenPageGroups] = React.useState<string[]>([])
  
  // Set initial state after mount to avoid hydration issues
  React.useEffect(() => {
    setOpenWorkspaces([workspaces[0].name, workspaces[1].name, workspaces[2].name])
    setOpenPageGroups(["Stock", "Goods Receipt", "Costing & Valuation", "Invoice Management", "Admin", "Purchase Requisition", "Purchase Orders", "Gate Dashboard", "Material Movement", "Visitor Management", "Operations"])
  }, [])

  // Get feature flags
  const isCoreInventoryEnabled = useFeatureFlag("coreInventory")
  const isStockIssuesEnabled = useFeatureFlag("stockIssues")
  const isStockTransfersEnabled = useFeatureFlag("stockTransfers")
  const isGoodsReceiptEnabled = useFeatureFlag("goodsReceipt")
  const isReturnsEnabled = useFeatureFlag("returnsManagement")
  const isValuationEnabled = useFeatureFlag("valuationReports")
  const isInventoryCountEnabled = useFeatureFlag("inventoryCount")
  const isClassificationEnabled = useFeatureFlag("inventoryClassification")
  const isInvoiceManagementEnabled = useFeatureFlag("invoiceManagement")
  const isPurchaseManagementEnabled = useFeatureFlag("purchaseManagement")
  const isGateManagementEnabled = useFeatureFlag("gateManagement")
  const isGateInwardEnabled = useFeatureFlag("gateInwardEntry")
  const isGateOutwardEnabled = useFeatureFlag("gateOutwardEntry")
  const isVisitorManagementEnabled = useFeatureFlag("visitorManagement")
  const isGateAdminEnabled = useFeatureFlag("gateAdmin")
  const isVendorManagementEnabled = useFeatureFlag("vendorManagement")

  // Helper function to check if a workspace should be shown
  const isWorkspaceEnabled = (workspace: any) => {
    switch (workspace.name) {
      case "Purchase Management":
        return isPurchaseManagementEnabled
      case "Gate Management":
        return isGateManagementEnabled
      case "Inventory Management":
        return true // Always show inventory management as it's core
      default:
        return true
    }
  }

  // Helper function to check if a page should be shown
  const isPageEnabled = (page: any) => {
    if (!page.feature) return true // Always show pages without feature requirements

    switch (page.feature) {
      case "coreInventory":
        return isCoreInventoryEnabled
      case "stockIssues":
        return isStockIssuesEnabled
      case "stockTransfers":
        return isStockTransfersEnabled
      case "goodsReceipt":
        return isGoodsReceiptEnabled
      case "returnsManagement":
        return isReturnsEnabled
      case "valuationReports":
        return isValuationEnabled
      case "inventoryCount":
        return isInventoryCountEnabled
      case "inventoryClassification":
        return isClassificationEnabled
      case "invoiceManagement":
        return isInvoiceManagementEnabled
      case "purchaseManagement":
        return isPurchaseManagementEnabled
      case "gateManagement":
        return isGateManagementEnabled
      case "gateInwardEntry":
        return isGateInwardEnabled
      case "gateOutwardEntry":
        return isGateOutwardEnabled
      case "visitorManagement":
        return isVisitorManagementEnabled
      case "gateAdmin":
        return isGateAdminEnabled
      case "vendorManagement":
        return isVendorManagementEnabled
      default:
        return true
    }
  }

  // Helper function to check if a page group should be shown
  const isPageGroupEnabled = (pageGroup: any) => {
    return pageGroup.pages.some((page: any) => isPageEnabled(page))
  }

  // Helper function to check if workspace is active
  const isWorkspaceActive = (workspace: any) => {
    return workspace.pageGroups.some((pageGroup: any) =>
      pageGroup.pages.some((page: any) => pathname.startsWith(page.href))
    )
  }

  // Helper function to check if page group is active
  const isPageGroupActive = (pageGroup: any) => {
    return pageGroup.pages.some((page: any) => pathname.startsWith(page.href))
  }

  // Toggle workspace open/closed state
  const toggleWorkspace = (workspace: string) => {
    setOpenWorkspaces((prev) => (prev.includes(workspace) ? prev.filter((w) => w !== workspace) : [...prev, workspace]))
  }

  // Toggle page group open/closed state
  const togglePageGroup = (pageGroup: string) => {
    setOpenPageGroups((prev) => (prev.includes(pageGroup) ? prev.filter((p) => p !== pageGroup) : [...prev, pageGroup]))
  }

  return (
    <div
      className={cn(
        "h-[calc(100vh-3.5rem)] border-r bg-background text-foreground flex flex-col transition-all duration-300",
        collapsed ? "w-14" : "w-64",
      )}
    >
      <div className="flex-1 overflow-auto p-4">
        <nav className="space-y-4">
          {workspaces.map((workspace) => {
            if (!isWorkspaceEnabled(workspace)) return null
            const workspaceActive = isWorkspaceActive(workspace)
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
                {!collapsed && workspace.pageGroups
                  .filter((pageGroup) => isPageGroupEnabled(pageGroup))
                  .map((pageGroup) => {
                    const pageGroupActive = isPageGroupActive(pageGroup)
                    return (
                      <div key={pageGroup.name} className="pl-4 space-y-1 mb-2">
                        {/* Page Group Header */}
                        <div className="flex items-center px-2 py-1">
                          <pageGroup.icon className="h-4 w-4 mr-2 text-muted-foreground" />
                          <span className="text-sm font-medium text-foreground">{pageGroup.name}</span>
                        </div>

                        {/* Pages */}
                        <div className="pl-4 space-y-1">
                          {pageGroup.pages
                            .filter((page) => isPageEnabled(page))
                            .map((page) => {
                              const isActive = pathname === page.href
                              return (
                                <Button
                                  key={page.href}
                                  variant="ghost"
                                  size="sm"
                                  className={cn(
                                    "w-full justify-start text-sm h-8",
                                    isActive 
                                      ? "bg-accent text-accent-foreground font-medium" 
                                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                  )}
                                  asChild
                                >
                                  <Link href={page.href}>
                                    {/* Inventory Management Icons */}
                                    {page.name === "Dashboard" && page.href === "/inventory" && <Home className="h-4 w-4 mr-2" />}
                                    {page.name === "Overall Stock" && <Layers className="h-4 w-4 mr-2" />}
                                    {page.name === "Stock Health" && <Activity className="h-4 w-4 mr-2" />}
                                    {page.name === "Stock Transfer" && <ArrowRightLeft className="h-4 w-4 mr-2" />}
                                    {page.name === "Stock Issue" && <FileOutput className="h-4 w-4 mr-2" />}
                                    {page.name === "Returns Management" && <Undo2 className="h-4 w-4 mr-2" />}
                                    {page.name === "Inventory Count" && <Calculator className="h-4 w-4 mr-2" />}
                                    {page.name === "GR List" && <List className="h-4 w-4 mr-2" />}
                                    {page.name === "GR Entry" && <Truck className="h-4 w-4 mr-2" />}
                                    {page.name === "Inventory Valuation" && <TrendingUp className="h-4 w-4 mr-2" />}
                                    {page.name === "Invoice List" && <FileText className="h-4 w-4 mr-2" />}
                                    {page.name === "Create Invoice" && <PlusCircle className="h-4 w-4 mr-2" />}
                    
                                    {page.name === "Item Master" && <Package className="h-4 w-4 mr-2" />}
                                    {page.name === "Inventory Classification" && <Target className="h-4 w-4 mr-2" />}
                                    {page.name === "Valuation Settings" && <Settings className="h-4 w-4 mr-2" />}
                                    {page.name === "Policy Setup" && <Cog className="h-4 w-4 mr-2" />}
                                    {page.name === "Location Master" && <MapPin className="h-4 w-4 mr-2" />}
                                    {page.name === "Item-Supplier Mapping" && <Link2 className="h-4 w-4 mr-2" />}
                                    {page.name === "Item-Location Mapping" && <Building className="h-4 w-4 mr-2" />}
                                    {page.name === "Vendor Management" && <Users className="h-4 w-4 mr-2" />}
                                    
                                    {/* Purchase Management Icons */}
                                    {page.name === "Create PR" && <FilePlus className="h-4 w-4 mr-2" />}
                                    {page.name === "Approve PR" && <FileCheck className="h-4 w-4 mr-2" />}
                                    {page.name === "Create PO" && <FilePlus className="h-4 w-4 mr-2" />}
                                    {page.name === "View POs" && <Eye className="h-4 w-4 mr-2" />}
                                    
                                    {/* Gate Management Icons */}
                                    {page.name === "Dashboard" && page.href === "/gate-management/dashboard" && <BarChart3 className="h-4 w-4 mr-2" />}
                                    {page.name === "Inward Register" && <LogIn className="h-4 w-4 mr-2" />}
                                    {page.name === "Outward Register" && <LogOut className="h-4 w-4 mr-2" />}
                                    {page.name === "Visitor Log" && <UserCheck className="h-4 w-4 mr-2" />}
                                    {page.name === "Admin Config" && <Settings className="h-4 w-4 mr-2" />}
                                    
                                    {page.name}
                                  </Link>
                                </Button>
                              )
                            })}
                        </div>
                      </div>
                    )
                  })}
              </div>
            )
          })}

          {/* Other Sections */}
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
                <Button
                  variant="ghost"
                  size="sm"
                  className={cn(
                    "w-full justify-start text-sm h-8",
                    pathname.startsWith("/settings") 
                      ? "bg-accent text-accent-foreground font-medium" 
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                  asChild
                >
                  <Link href="/settings/features">
                    <Settings className="h-4 w-4 mr-2" />
                    Feature Management
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </div>
  )
}
