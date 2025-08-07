"use client"

import type React from "react"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useToast } from "@/components/ui/use-toast"
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpDown,
  BarChart3,
  Calendar,
  ChevronDown,
  ChevronUp,
  Download,
  Filter,
  Package,
  Plus,
  RefreshCw,
  ShieldAlert,
  TrendingDown,
  TrendingUp,
  Truck,
  ArrowUpCircle,
  ArrowDownCircle,
  ClipboardList,
  BarChart4,
  Zap,
  CircleDollarSign,
  Receipt,
  Clock,
  CheckCircle,
} from "lucide-react"
import { WarehouseSelector } from "@/components/inventory/warehouse-selector"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useFeatureFlag } from "@/lib/features/feature-context"
import { inventoryData as modelInventoryData, productData, getProductName } from "@/data/inventory-model-data"
import { calculateStockCounts, getInventoryStatusData } from "@/lib/inventory/stock-calculations"
import { mockInvoices } from "@/data/invoice-data"

// Remove the existing calculateStockCounts and getInventoryStatusData functions
// They are now imported from the utility file

export default function InventoryDashboard() {
  const { toast } = useToast()
  const [timeRange, setTimeRange] = useState("7days")
  const [expandedApprovals, setExpandedApprovals] = useState(false)

  // Feature flags - must be called at top level of component
  const isCoreInventoryEnabled = useFeatureFlag("coreInventory")
  const isStockIssuesEnabled = useFeatureFlag("stockIssues")
  const isStockTransfersEnabled = useFeatureFlag("stockTransfers")
  const isGoodsReceiptEnabled = useFeatureFlag("goodsReceipt")
  const isReturnsEnabled = useFeatureFlag("returnsManagement")
  const isValuationEnabled = useFeatureFlag("valuationReports")
  const isInventoryCountEnabled = useFeatureFlag("inventoryCount")
  const isInvoiceManagementEnabled = useFeatureFlag("invoiceManagement")

  // Memoized expensive calculations
  const stockCounts = useMemo(() => calculateStockCounts(), [])
  const inventoryStatusData = useMemo(() => getInventoryStatusData(), [])
  
  // Invoice analytics calculations
  const invoiceMetrics = useMemo(() => {
    const totalInvoices = mockInvoices.length
    const paidInvoices = mockInvoices.filter(inv => inv.payment_status === "Paid").length
    const pendingInvoices = mockInvoices.filter(inv => inv.payment_status === "Pending").length
    const overdueInvoices = mockInvoices.filter(inv => inv.payment_status === "Overdue").length
    const partialInvoices = mockInvoices.filter(inv => inv.payment_status === "Partial").length
    
    const totalValue = mockInvoices.reduce((sum, inv) => sum + inv.total_amount, 0)
    const pendingValue = mockInvoices
      .filter(inv => inv.payment_status === "Pending" || inv.payment_status === "Partial")
      .reduce((sum, inv) => sum + inv.total_amount, 0)
    const overdueValue = mockInvoices
      .filter(inv => inv.payment_status === "Overdue")
      .reduce((sum, inv) => sum + inv.total_amount, 0)
    
    return {
      total: totalInvoices,
      paid: paidInvoices,
      pending: pendingInvoices,
      overdue: overdueInvoices,
      partial: partialInvoices,
      totalValue,
      pendingValue,
      overdueValue,
      paidPercentage: totalInvoices > 0 ? (paidInvoices / totalInvoices) * 100 : 0,
      pendingPercentage: totalInvoices > 0 ? (pendingInvoices / totalInvoices) * 100 : 0,
      overduePercentage: totalInvoices > 0 ? (overdueInvoices / totalInvoices) * 100 : 0,
    }
  }, [])

  const handleRefresh = () => {
    toast({
      title: "Dashboard Refreshed",
      description: "Latest data has been loaded",
    })
  }

  // Memoized quick actions based on enabled features
  const quickActions = useMemo(() => {
    const actions = []

    if (isGoodsReceiptEnabled) {
      actions.push({
        icon: <ArrowDownCircle className="mr-2 h-4 w-4 text-green-500" />,
        label: "Create Goods Receipt",
        href: "/inventory/goods-receipt",
      })
    }

    if (isStockIssuesEnabled) {
      actions.push({
        icon: <ArrowUpCircle className="mr-2 h-4 w-4 text-orange-500" />,
        label: "Issue Stock",
        href: "/inventory/stock-issue/create",
      })
    }

    if (isStockTransfersEnabled) {
      actions.push({
        icon: <ArrowUpDown className="mr-2 h-4 w-4 text-blue-500" />,
        label: "Transfer Stock",
        href: "/inventory/stock-transfer/initiate",
      })
    }

    if (isInventoryCountEnabled) {
      actions.push({
        icon: <ClipboardList className="mr-2 h-4 w-4 text-purple-500" />,
        label: "Count Inventory",
        href: "/inventory/count",
      })
    }

    if (isReturnsEnabled) {
      actions.push({
        icon: <Truck className="mr-2 h-4 w-4 text-red-500" />,
        label: "Process Return",  
        href: "/inventory/returns-management/create",
      })
    }

    return actions
  }, [isGoodsReceiptEnabled, isStockIssuesEnabled, isStockTransfersEnabled, isInventoryCountEnabled, isReturnsEnabled])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Inventory Dashboard</h1>
            <p className="text-muted-foreground">
              Monitor your inventory levels, movements, and key metrics across all warehouses
            </p>
          </div>
          <div className="flex items-center gap-2">
            {quickActions.length > 0 && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Zap className="mr-2 h-4 w-4" />
                    Quick Actions
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>Inventory Operations</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {quickActions.map((action, index) => (
                    <DropdownMenuItem key={index} asChild>
                      <Link href={action.href} className="flex items-center">
                        {action.icon}
                        <span>{action.label}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                  {isValuationEnabled && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuLabel>Reports</DropdownMenuLabel>
                      <DropdownMenuItem asChild>
                        <Link href="/inventory/stock-health" className="flex items-center">
                          <BarChart4 className="mr-2 h-4 w-4 text-indigo-500" />
                          <span>Stock Health Report</span>
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            <Button variant="outline" size="sm" onClick={handleRefresh}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <WarehouseSelector />
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-8 gap-1">
            <Filter className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Filters</span>
          </Button>
          <Select defaultValue="7days" value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="h-8 w-[150px]">
              <SelectValue placeholder="Select Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="yesterday">Yesterday</SelectItem>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs
        defaultValue={
          "overview" // Always start with overview since it's always available
        }
        className="space-y-4"
      >
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          {isCoreInventoryEnabled && <TabsTrigger value="stock-status">Stock Status</TabsTrigger>}
          {(isGoodsReceiptEnabled || isStockIssuesEnabled || isStockTransfersEnabled || isReturnsEnabled) && (
            <TabsTrigger value="movements">Movements</TabsTrigger>
          )}
        </TabsList>

        {/* OVERVIEW TAB */}
        <TabsContent value="overview" className="space-y-4">
          {/* Key Metrics */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {isCoreInventoryEnabled && (
              <>
                <MetricCard
                  icon={<Package className="h-4 w-4 text-muted-foreground" />}
                  title="Total Items"
                  value={modelInventoryData.length.toString()}
                  change="+42"
                  description="from last month"
                  link="/inventory/item-master"
                />
                <MetricCard
                  icon={<AlertTriangle className="h-4 w-4 text-amber-500" />}
                  title="Low Stock Items"
                  value={stockCounts.lowStock.toString()}
                  change="+12"
                  description="since last week"
                  link="/inventory/overall-stock?status=low-stock"
                />
                <MetricCard
                  icon={<ShieldAlert className="h-4 w-4 text-red-500" />}
                  title="Out of Stock Items"
                  value={stockCounts.outOfStock.toString()}
                  change="+3"
                  description="since last week"
                  link="/inventory/overall-stock?status=out-of-stock"
                />
                <MetricCard
                  icon={<CircleDollarSign className="h-4 w-4 text-blue-500" />}
                  title="Excess Stock"
                  value={stockCounts.excessStock.toString()}
                  change="+18"
                  description="since last month"
                  link="/inventory/overall-stock?status=excess-stock"
                />
              </>
            )}

            {isValuationEnabled && (
              <MetricCard
                icon={<BarChart3 className="h-4 w-4 text-muted-foreground" />}
                title="Inventory Value"
                value="$1.2M"
                change="+$34K"
                description="from last month"
                link="/inventory/valuation"
              />
            )}
          </div>

          {/* 2x2 Layout for Main Widgets */}
          <div className="grid gap-4 md:grid-cols-2">
            {/* Critical Alerts - only show if core inventory is enabled */}
            {isCoreInventoryEnabled && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Critical Alerts</CardTitle>
                      <CardDescription>Items requiring immediate attention</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/inventory/overall-stock?status=low-stock">View All</Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {modelInventoryData
                      .filter((item) => {
                        const product = productData.find((p) => p.product_id === item.product_id)
                        if (!product) return false
                        const available = item.quantity_on_hand - item.quantity_allocated
                        return available <= product.reorder_point
                      })
                      .slice(0, 3)
                      .map((item, i) => {
                        const product = productData.find((p) => p.product_id === item.product_id)
                        const available = item.quantity_on_hand - item.quantity_allocated
                        return (
                          <div key={i} className="flex items-center justify-between">
                            <div className="space-y-1">
                              <p className="text-sm font-medium leading-none">{getProductName(item.product_id)}</p>
                              <p className="text-xs text-muted-foreground">
                                {product?.sku} • {product?.category_id}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge
                                variant="outline"
                                className={
                                  available === 0 ? "bg-red-500/10 text-red-500" : "bg-yellow-500/10 text-yellow-500"
                                }
                              >
                                {available === 0 ? "Out of Stock" : "Low Stock"}
                              </Badge>
                              <div className="text-sm font-medium">
                                {available} / {product?.reorder_point}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Pending Approvals - only show if any approval-related features are enabled */}
            {(isStockIssuesEnabled || isStockTransfersEnabled || isReturnsEnabled || isGoodsReceiptEnabled) && (
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base font-medium">Pending Approvals</CardTitle>
                      <CardDescription>Items awaiting your action</CardDescription>
                    </div>
                    <Badge>
                      {
                        [
                          { feature: "stockIssues", enabled: isStockIssuesEnabled },
                          { feature: "stockTransfers", enabled: isStockTransfersEnabled },
                          { feature: "returnsManagement", enabled: isReturnsEnabled },
                          { feature: "goodsReceipt", enabled: isGoodsReceiptEnabled },
                        ].filter((f) => f.enabled).length
                      }
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        id: "SI-2023-042",
                        type: "Stock Issue",
                        status: "Pending Approval",
                        date: "Today",
                        link: "/inventory/stock-issue/details/SI-2023-042",
                        feature: "stockIssues",
                      },
                      {
                        id: "TR-2023-078",
                        type: "Transfer",
                        status: "Awaiting Authorization",
                        date: "Yesterday",
                        link: "/inventory/stock-transfer/details/TR-2023-078",
                        feature: "stockTransfers",
                      },
                      {
                        id: "RET-2023-015",
                        type: "Return",
                        status: "Pending Review",
                        date: "2 days ago",
                        link: "/inventory/returns-management/details/RET-2023-015",
                        feature: "returnsManagement",
                      },
                      ...(expandedApprovals
                        ? [
                            {
                              id: "SI-2023-039",
                              type: "Stock Issue",
                              status: "Pending Approval",
                              date: "3 days ago",
                              link: "/inventory/stock-issue/details/SI-2023-039",
                              feature: "stockIssues",
                            },
                            {
                              id: "TR-2023-075",
                              type: "Transfer",
                              status: "Awaiting Authorization",
                              date: "3 days ago",
                              link: "/inventory/stock-transfer/details/TR-2023-075",
                              feature: "stockTransfers",
                            },
                            {
                              id: "GR-2023-028",
                              type: "Goods Receipt",
                              status: "Pending Verification",
                              date: "4 days ago",
                              link: "/inventory/goods-receipt/details/GR-2023-028",
                              feature: "goodsReceipt",
                            },
                            {
                              id: "RET-2023-012",
                              type: "Return",
                              status: "Pending Review",
                              date: "5 days ago",
                              link: "/inventory/returns-management/details/RET-2023-012",
                              feature: "returnsManagement",
                            },
                          ]
                        : []),
                    ]
                      .filter((item) => {
                        // Filter approvals based on enabled features
                        switch (item.feature) {
                          case "stockIssues":
                            return isStockIssuesEnabled
                          case "stockTransfers":
                            return isStockTransfersEnabled
                          case "returnsManagement":
                            return isReturnsEnabled
                          case "goodsReceipt":
                            return isGoodsReceiptEnabled
                          default:
                            return true
                        }
                      })
                      .map((item, i) => (
                        <div key={i} className="flex items-center justify-between">
                          <div className="space-y-1">
                            <Link href={item.link} className="text-sm font-medium hover:underline">
                              {item.type} #{item.id}
                            </Link>
                            <p className="text-xs text-muted-foreground">{item.status}</p>
                          </div>
                          <Badge variant="outline">{item.date}</Badge>
                        </div>
                      ))}
                    {[
                      { feature: "stockIssues", enabled: isStockIssuesEnabled },
                      { feature: "stockTransfers", enabled: isStockTransfersEnabled },
                      { feature: "returnsManagement", enabled: isReturnsEnabled },
                      { feature: "goodsReceipt", enabled: isGoodsReceiptEnabled },
                    ].filter((f) => f.enabled).length > 3 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full text-xs"
                        onClick={() => setExpandedApprovals(!expandedApprovals)}
                      >
                        {expandedApprovals ? (
                          <>
                            <ChevronUp className="mr-1 h-3 w-3" /> Show Less
                          </>
                        ) : (
                          <>
                            <ChevronDown className="mr-1 h-3 w-3" /> Show More
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Invoice Management Summary - only show if invoice management is enabled */}
            {isInvoiceManagementEnabled && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Receipt className="h-5 w-5" />
                        Invoices
                      </CardTitle>
                      <CardDescription>Payment status and financial overview</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/inventory/invoice-management/list">View All</Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <Link
                              href="/inventory/invoice-management/list?status=paid"
                              className="text-sm font-medium hover:underline"
                            >
                              Paid
                            </Link>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">{invoiceMetrics.paid}</div>
                            <div className="text-xs text-muted-foreground">({invoiceMetrics.paidPercentage.toFixed(1)}%)</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-yellow-500" />
                            <Link
                              href="/inventory/invoice-management/list?status=pending"
                              className="text-sm font-medium hover:underline"
                            >
                              Pending
                            </Link>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">{invoiceMetrics.pending}</div>
                            <div className="text-xs text-muted-foreground">({invoiceMetrics.pendingPercentage.toFixed(1)}%)</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                            <Link
                              href="/inventory/invoice-management/list?status=overdue"
                              className="text-sm font-medium hover:underline"
                            >
                              Overdue
                            </Link>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">{invoiceMetrics.overdue}</div>
                            <div className="text-xs text-muted-foreground">({invoiceMetrics.overduePercentage.toFixed(1)}%)</div>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="bg-muted/50 p-3 rounded-lg">
                          <div className="text-xs text-muted-foreground">Total Value</div>
                          <div className="text-lg font-semibold">₹{(invoiceMetrics.totalValue / 100000).toFixed(1)}L</div>
                        </div>
                        <div className="bg-yellow-50 dark:bg-yellow-950/20 p-2 rounded">
                          <div className="text-xs text-yellow-700 dark:text-yellow-300">Pending Amount</div>
                          <div className="text-sm font-medium text-yellow-800 dark:text-yellow-200">₹{(invoiceMetrics.pendingValue / 100000).toFixed(1)}L</div>
                        </div>
                        <div className="bg-red-50 dark:bg-red-950/20 p-2 rounded">
                          <div className="text-xs text-red-700 dark:text-red-300">Overdue Amount</div>
                          <div className="text-sm font-medium text-red-800 dark:text-red-200">₹{(invoiceMetrics.overdueValue / 100000).toFixed(1)}L</div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1" asChild>
                        <Link href="/inventory/invoice-management/create">
                          <Plus className="h-4 w-4 mr-1" />
                          New Invoice
                        </Link>
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1" asChild>
                        <Link href="/inventory/invoice-management/list?status=overdue">
                          <AlertTriangle className="h-4 w-4 mr-1" />
                          Review Overdue
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Upcoming Deliveries - only show if goods receipt is enabled */}
            {isGoodsReceiptEnabled && (
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base font-medium">Upcoming Deliveries</CardTitle>
                      <CardDescription>Expected goods receipts</CardDescription>
                    </div>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="icon" asChild>
                            <Link href="/inventory/goods-receipt/list">
                              <Calendar className="h-4 w-4" />
                            </Link>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>View all receipts</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        id: "PO-2023-042",
                        supplier: "Supplier A",
                        items: 3,
                        value: "$2,450",
                        eta: "Tomorrow",
                        link: "/inventory/goods-receipt/details/PO-2023-042",
                      },
                      {
                        id: "PO-2023-078",
                        supplier: "Supplier B",
                        items: 5,
                        value: "$4,780",
                        eta: "In 3 days",
                        link: "/inventory/goods-receipt/details/PO-2023-078",
                      },
                      {
                        id: "PO-2023-096",
                        supplier: "Supplier C",
                        items: 2,
                        value: "$1,250",
                        eta: "In 5 days",
                        link: "/inventory/goods-receipt/details/PO-2023-096",
                      },
                    ].map((delivery, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="space-y-1">
                          <Link href={delivery.link} className="text-sm font-medium hover:underline">
                            {delivery.id}
                          </Link>
                          <p className="text-xs text-muted-foreground">
                            {delivery.supplier} • {delivery.items} items
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{delivery.value}</p>
                          <p className="text-xs text-muted-foreground">{delivery.eta}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link href="/inventory/goods-receipt">Create GR Entry</Link>
                  </Button>
                </CardFooter>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* STOCK STATUS TAB */}
        <TabsContent value="stock-status" className="space-y-4">
          {isCoreInventoryEnabled ? (
            <>
              {/* Detailed Stock Analysis */}
              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Stock Distribution</CardTitle>
                    <CardDescription>Items by stock level categories</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {inventoryStatusData.map((status, index) => (
                        <div key={index} className="space-y-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: status.color }} />
                              <Link
                                href={`/inventory/overall-stock?status=${status.status.toLowerCase().replace(" ", "-")}`}
                                className="text-sm font-medium hover:underline"
                              >
                                {status.status}
                              </Link>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium">{status.count}</span>
                              <span className="text-xs text-muted-foreground">({status.percentage.toFixed(1)}%)</span>
                            </div>
                          </div>
                          <Progress
                            value={status.percentage}
                            className="h-2 bg-muted"
                            indicatorClassName="bg-current"
                            style={{ color: status.color }}
                          />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Category Breakdown</CardTitle>
                    <CardDescription>Stock levels by item category</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { category: "Bearings", total: 245, lowStock: 8, outOfStock: 2 },
                        { category: "Bolts & Fasteners", total: 189, lowStock: 12, outOfStock: 3 },
                        { category: "Gaskets & Seals", total: 156, lowStock: 6, outOfStock: 1 },
                        { category: "Hydraulic Parts", total: 134, lowStock: 9, outOfStock: 2 },
                        { category: "Electrical", total: 98, lowStock: 4, outOfStock: 1 },
                      ].map((cat, i) => (
                        <div key={i} className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{cat.category}</span>
                            <span className="text-sm">{cat.total} items</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Link
                              href={`/inventory/overall-stock?status=low-stock&category=${cat.category.toLowerCase().replace(/\s+/g, "-")}`}
                              className="text-yellow-600 hover:underline"
                            >
                              {cat.lowStock} low
                            </Link>
                            <Link
                              href={`/inventory/overall-stock?status=out-of-stock&category=${cat.category.toLowerCase().replace(/\s+/g, "-")}`}
                              className="text-red-600 hover:underline"
                            >
                              {cat.outOfStock} out
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Reorder Alerts</CardTitle>
                    <CardDescription>Items requiring immediate attention</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {modelInventoryData
                        .filter((item) => {
                          const product = productData.find((p) => p.product_id === item.product_id)
                          if (!product) return false
                          const available = item.quantity_on_hand - item.quantity_allocated
                          return available <= product.reorder_point
                        })
                        .slice(0, 5)
                        .map((item, i) => {
                          const product = productData.find((p) => p.product_id === item.product_id)
                          const available = item.quantity_on_hand - item.quantity_allocated
                          return (
                            <div key={i} className="flex items-center justify-between">
                              <div className="space-y-1">
                                <p className="text-sm font-medium leading-none">{getProductName(item.product_id)}</p>
                                <p className="text-xs text-muted-foreground">{product?.sku}</p>
                              </div>
                              <div className="text-right">
                                <Badge
                                  variant="outline"
                                  className={
                                    available === 0 ? "bg-red-500/10 text-red-500" : "bg-yellow-500/10 text-yellow-500"
                                  }
                                >
                                  {available === 0 ? "Out" : "Low"}
                                </Badge>
                                <div className="text-xs text-muted-foreground mt-1">
                                  {available} / {product?.reorder_point}
                                </div>
                              </div>
                            </div>
                          )
                        })}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link href="/inventory/overall-stock?status=low-stock">View All Alerts</Link>
                    </Button>
                  </CardFooter>
                </Card>
              </div>

              {/* Aging Inventory - only show if valuation reports is enabled */}
              {isValuationEnabled && (
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Aging Inventory</CardTitle>
                        <CardDescription>Items at risk of obsolescence</CardDescription>
                      </div>
                      <Button variant="outline" size="sm" asChild>
                        <Link href="/inventory/stock-health">View Details</Link>
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                            <span className="font-medium">0-30 days</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-sm">842 items</span>
                            <span className="text-sm font-medium">$845,670</span>
                          </div>
                        </div>
                        <Progress value={70} className="h-2 bg-muted" indicatorClassName="bg-green-500" />
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                            <span className="font-medium">31-90 days</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-sm">245 items</span>
                            <span className="text-sm font-medium">$235,450</span>
                          </div>
                        </div>
                        <Progress value={20} className="h-2 bg-muted" indicatorClassName="bg-yellow-500" />
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-orange-500" />
                            <span className="font-medium">91-180 days</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-sm">124 items</span>
                            <span className="text-sm font-medium">$98,350</span>
                          </div>
                        </div>
                        <Progress value={8} className="h-2 bg-muted" indicatorClassName="bg-orange-500" />
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <span className="font-medium">180+ days</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-sm">73 items</span>
                            <span className="text-sm font-medium">$45,530</span>
                          </div>
                        </div>
                        <Progress value={4} className="h-2 bg-muted" indicatorClassName="bg-red-500" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Location Utilization */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Location Utilization</CardTitle>
                      <CardDescription>Space usage across warehouses</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/inventory/admin/location-master">View Locations</Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { location: "Main Warehouse", utilization: 87, status: "critical", capacity: "2,500 sqft" },
                      {
                        location: "North Distribution Center",
                        utilization: 62,
                        status: "normal",
                        capacity: "3,200 sqft",
                      },
                      { location: "South Warehouse", utilization: 45, status: "low", capacity: "1,800 sqft" },
                      { location: "Returns Warehouse", utilization: 38, status: "low", capacity: "1,200 sqft" },
                      { location: "Quarantine Area", utilization: 72, status: "normal", capacity: "800 sqft" },
                    ].map((loc, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{loc.location}</span>
                          <span className="text-sm font-medium">{loc.utilization}%</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress
                            value={loc.utilization}
                            className="h-2 bg-muted flex-1"
                            indicatorClassName={
                              loc.status === "critical"
                                ? "bg-red-500"
                                : loc.status === "normal"
                                  ? "bg-amber-500"
                                  : "bg-green-500"
                            }
                          />
                          <span className="text-xs text-muted-foreground">{loc.capacity}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Package className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Core Inventory Required</h3>
                <p className="text-muted-foreground text-center mb-4">
                  Enable Core Inventory Management to view stock status and analytics.
                </p>
                <Button asChild>
                  <Link href="/settings/features">Enable Core Inventory</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* MOVEMENTS TAB */}
        <TabsContent value="movements" className="space-y-4">
          {/* Check if any movement-related features are enabled */}
          {(() => {
            const hasMovementFeatures =
              isGoodsReceiptEnabled || isStockIssuesEnabled || isStockTransfersEnabled || isReturnsEnabled
            const enabledMovementTypes = [
              { feature: "goodsReceipt", enabled: isGoodsReceiptEnabled, name: "Goods Receipt" },
              { feature: "stockIssues", enabled: isStockIssuesEnabled, name: "Stock Issues" },
              { feature: "stockTransfers", enabled: isStockTransfersEnabled, name: "Stock Transfers" },
              { feature: "returnsManagement", enabled: isReturnsEnabled, name: "Returns Management" },
            ].filter((type) => type.enabled)

            if (!hasMovementFeatures) {
              return (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Package className="h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Movement Features Available</h3>
                    <p className="text-muted-foreground text-center mb-4">
                      Enable inventory movement features to track transactions and view movement analytics.
                    </p>
                    <Button asChild>
                      <Link href="/settings/features">Manage Features</Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            }

            return (
              <>
                {/* Recent Movements */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Recent Movements</CardTitle>
                        <CardDescription>
                          Latest inventory transactions ({enabledMovementTypes.length} types enabled)
                        </CardDescription>
                      </div>
                      {isStockTransfersEnabled && (
                        <Button variant="outline" size="sm" asChild>
                          <Link href="/inventory/stock-transfer">View All</Link>
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        {
                          id: "TRX-001",
                          date: "2023-04-07",
                          type: "Receipt",
                          item: "Bearing 6201-ZZ",
                          quantity: 50,
                          location: "Main Warehouse",
                          reference: "PO-2023-042",
                          feature: "goodsReceipt",
                        },
                        {
                          id: "TRX-002",
                          date: "2023-04-07",
                          type: "Issue",
                          item: "Hex Bolt M8x25",
                          quantity: 150,
                          location: "Main Warehouse",
                          reference: "REQ-2023-078",
                          feature: "stockIssues",
                        },
                        {
                          id: "TRX-003",
                          date: "2023-04-06",
                          type: "Transfer",
                          item: "Allen Bolt M8x25",
                          quantity: 100,
                          location: "Main Warehouse → North Distribution Center",
                          reference: "TRF-2023-015",
                          feature: "stockTransfers",
                        },
                        {
                          id: "TRX-004",
                          date: "2023-04-06",
                          type: "Return",
                          item: "Bearing 6203-2RS",
                          quantity: 10,
                          location: "Returns Warehouse",
                          reference: "RET-2023-008",
                          feature: "returnsManagement",
                        },
                      ]
                        .filter((transaction) => {
                          // Filter transactions based on enabled features
                          switch (transaction.feature) {
                            case "goodsReceipt":
                              return isGoodsReceiptEnabled
                            case "stockIssues":
                              return isStockIssuesEnabled
                            case "stockTransfers":
                              return isStockTransfersEnabled
                            case "returnsManagement":
                              return isReturnsEnabled
                            default:
                              return false
                          }
                        })
                        .map((transaction, i) => (
                          <div key={i} className="flex items-center justify-between">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <Badge
                                  variant="outline"
                                  className={
                                    transaction.type === "Receipt"
                                      ? "bg-green-500/10 text-green-500"
                                      : transaction.type === "Issue"
                                        ? "bg-orange-500/10 text-orange-500"
                                        : transaction.type === "Transfer"
                                          ? "bg-blue-500/10 text-blue-500"
                                          : transaction.type === "Return"
                                            ? "bg-red-500/10 text-red-500"
                                            : "bg-purple-500/10 text-purple-500"
                                  }
                                >
                                  {transaction.type}
                                </Badge>
                                <p className="text-sm font-medium">{transaction.item}</p>
                              </div>
                              <p className="text-xs text-muted-foreground">
                                {transaction.id} • {transaction.date}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">
                                {transaction.type === "Adjustment" && transaction.quantity < 0 ? "" : "+"}
                                {transaction.quantity} units
                              </p>
                              <p className="text-xs text-muted-foreground">{transaction.location}</p>
                              <p className="text-xs text-muted-foreground">{transaction.reference}</p>
                            </div>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Movement Summary */}
                <div className="grid gap-4 md:grid-cols-2">
                  <Card>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-base font-medium">Movement by Type</CardTitle>
                          <CardDescription>Transaction distribution</CardDescription>
                        </div>
                        {isCoreInventoryEnabled && (
                          <Button variant="ghost" size="sm" asChild>
                            <Link href="/inventory/overall-stock">
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </Button>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {isGoodsReceiptEnabled && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">Receipts</span>
                              <span className="text-sm font-medium">245</span>
                            </div>
                            <Progress
                              value={(245 / 500) * 100}
                              className="h-2 bg-muted"
                              indicatorClassName="bg-green-500"
                            />
                          </div>
                        )}

                        {isStockIssuesEnabled && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">Issues</span>
                              <span className="text-sm font-medium">178</span>
                            </div>
                            <Progress
                              value={(178 / 500) * 100}
                              className="h-2 bg-muted"
                              indicatorClassName="bg-orange-500"
                            />
                          </div>
                        )}

                        {isStockTransfersEnabled && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">Transfers</span>
                              <span className="text-sm font-medium">92</span>
                            </div>
                            <Progress
                              value={(92 / 500) * 100}
                              className="h-2 bg-muted"
                              indicatorClassName="bg-blue-500"
                            />
                          </div>
                        )}

                        {isReturnsEnabled && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">Returns</span>
                              <span className="text-sm font-medium">53</span>
                            </div>
                            <Progress
                              value={(53 / 500) * 100}
                              className="h-2 bg-muted"
                              indicatorClassName="bg-red-500"
                            />
                          </div>
                        )}

                        {/* Show message if no movement types are enabled */}
                        {!isGoodsReceiptEnabled &&
                          !isStockIssuesEnabled &&
                          !isStockTransfersEnabled &&
                          !isReturnsEnabled && (
                            <div className="text-center py-4">
                              <p className="text-sm text-muted-foreground">No movement types enabled</p>
                            </div>
                          )}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-base font-medium">Top Moving Items</CardTitle>
                          <CardDescription>Items with highest transaction volume</CardDescription>
                        </div>
                        {isCoreInventoryEnabled && (
                          <Button variant="ghost" size="sm" asChild>
                            <Link href="/inventory/item-master">
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </Button>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      {isCoreInventoryEnabled ? (
                        <div className="space-y-4">
                          {[
                            { item: "Bearing 6201-ZZ", transactions: 45, trend: "up" },
                            { item: "Hex Bolt M8x25", transactions: 38, trend: "up" },
                            { item: "Allen Bolt M8x25", transactions: 32, trend: "down" },
                            { item: "Rubber Gasket", transactions: 28, trend: "neutral" },
                            { item: "Hydraulic Oil", transactions: 25, trend: "up" },
                          ].map((item, i) => (
                            <div key={i} className="flex items-center justify-between">
                              <p className="text-sm font-medium">{item.item}</p>
                              <div className="flex items-center gap-2">
                                <span className="text-sm">{item.transactions} transactions</span>
                                {item.trend === "up" ? (
                                  <TrendingUp className="h-4 w-4 text-green-500" />
                                ) : item.trend === "down" ? (
                                  <TrendingDown className="h-4 w-4 text-red-500" />
                                ) : (
                                  <ArrowUpDown className="h-4 w-4 text-amber-500" />
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Package className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">Core Inventory required</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </>
            )
          })()}
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Component for metric cards with trends
function MetricCard({
  icon,
  title,
  value,
  change,
  description,
  link,
}: {
  icon: React.ReactNode
  title: string
  value: string
  change: string
  description: string
  link: string
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">
          {change} {description}
        </p>
      </CardContent>
      <CardFooter className="p-2">
        <Button variant="ghost" size="sm" className="w-full text-xs" asChild>
          <Link href={link}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

// Component for stock health cards
function StockHealthCard({
  title,
  count,
  percentage,
  color,
  link,
}: {
  title: string
  count: number
  percentage: number
  color: "red" | "yellow" | "green" | "blue"
  link: string
}) {
  const colorMap = {
    red: "bg-red-500/10 text-red-500 border-red-200",
    yellow: "bg-yellow-500/10 text-yellow-500 border-yellow-200",
    green: "bg-green-500/10 text-green-500 border-green-200",
    blue: "bg-blue-500/10 text-blue-500 border-blue-200",
  }

  return (
    <Card className={`${colorMap[color]} border`}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{count}</div>
        <p className="text-xs">{percentage}% of total inventory</p>
      </CardContent>
      <CardFooter className="p-2">
        <Button variant="ghost" size="sm" className="w-full text-xs" asChild>
          <Link href={link}>View Items</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
