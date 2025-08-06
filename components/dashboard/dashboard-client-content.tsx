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
import { useFeatures } from "@/lib/features/feature-context"
import type { DashboardData } from "@/lib/dashboard/server-data"

interface DashboardClientContentProps {
  initialData: DashboardData
}

export function DashboardClientContent({ initialData }: DashboardClientContentProps) {
  const { toast } = useToast()
  const [timeRange, setTimeRange] = useState("7days")
  const [expandedApprovals, setExpandedApprovals] = useState(false)

  // Feature flags - memoized for performance
  const { enabledFeatures } = useFeatures()
  const featureFlags = useMemo(() => {
    const flags = new Set(enabledFeatures)
    return {
      isCoreInventoryEnabled: flags.has("coreInventory"),
      isStockIssuesEnabled: flags.has("stockIssues"),
      isStockTransfersEnabled: flags.has("stockTransfers"),
      isGoodsReceiptEnabled: flags.has("goodsReceipt"),
      isReturnsEnabled: flags.has("returnsManagement"),
      isValuationEnabled: flags.has("valuationReports"),
      isInventoryCountEnabled: flags.has("inventoryCount"),
    }
  }, [enabledFeatures])

  const handleRefresh = () => {
    toast({
      title: "Dashboard Refreshed",
      description: "Latest data has been loaded",
    })
  }

  // Memoized quick actions based on enabled features
  const quickActions = useMemo(() => {
    const actions = []

    if (featureFlags.isGoodsReceiptEnabled) {
      actions.push({
        icon: <ArrowDownCircle className="mr-2 h-4 w-4 text-green-500" />,
        label: "Create Goods Receipt",
        href: "/inventory/goods-receipt",
      })
    }

    if (featureFlags.isStockIssuesEnabled) {
      actions.push({
        icon: <ArrowUpCircle className="mr-2 h-4 w-4 text-orange-500" />,
        label: "Issue Stock",
        href: "/inventory/stock-issue/create",
      })
    }

    if (featureFlags.isStockTransfersEnabled) {
      actions.push({
        icon: <ArrowUpDown className="mr-2 h-4 w-4 text-blue-500" />,
        label: "Transfer Stock",
        href: "/inventory/stock-transfer/initiate",
      })
    }

    if (featureFlags.isInventoryCountEnabled) {
      actions.push({
        icon: <ClipboardList className="mr-2 h-4 w-4 text-purple-500" />,
        label: "Count Inventory",
        href: "/inventory/count",
      })
    }

    if (featureFlags.isReturnsEnabled) {
      actions.push({
        icon: <Truck className="mr-2 h-4 w-4 text-red-500" />,
        label: "Process Return",
        href: "/inventory/returns-management/create",
      })
    }

    return actions
  }, [featureFlags])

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
                  {featureFlags.isValuationEnabled && (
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

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          {featureFlags.isCoreInventoryEnabled && <TabsTrigger value="stock-status">Stock Status</TabsTrigger>}
          {(featureFlags.isGoodsReceiptEnabled || featureFlags.isStockIssuesEnabled || featureFlags.isStockTransfersEnabled || featureFlags.isReturnsEnabled) && (
            <TabsTrigger value="movements">Movements</TabsTrigger>
          )}
        </TabsList>

        {/* OVERVIEW TAB */}
        <TabsContent value="overview" className="space-y-4">
          {/* Key Metrics */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {featureFlags.isCoreInventoryEnabled && (
              <>
                <MetricCard
                  icon={<Package className="h-4 w-4 text-muted-foreground" />}
                  title="Total Items"
                  value={initialData.totalItems.toString()}
                  change="+42"
                  description="from last month"
                  link="/inventory/item-master"
                />
                <MetricCard
                  icon={<AlertTriangle className="h-4 w-4 text-amber-500" />}
                  title="Low Stock Items"
                  value={initialData.stockCounts.lowStock.toString()}
                  change="+12"
                  description="since last week"
                  link="/inventory/overall-stock?status=low-stock"
                />
                <MetricCard
                  icon={<ShieldAlert className="h-4 w-4 text-red-500" />}
                  title="Out of Stock Items"
                  value={initialData.stockCounts.outOfStock.toString()}
                  change="+3"
                  description="since last week"
                  link="/inventory/overall-stock?status=out-of-stock"
                />
                <MetricCard
                  icon={<CircleDollarSign className="h-4 w-4 text-blue-500" />}
                  title="Excess Stock"
                  value={initialData.stockCounts.excessStock.toString()}
                  change="+18"
                  description="since last month"
                  link="/inventory/overall-stock?status=excess-stock"
                />
              </>
            )}

            {featureFlags.isValuationEnabled && (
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
            {featureFlags.isCoreInventoryEnabled && (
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
                    {initialData.criticalAlerts.map((item, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="space-y-1">
                          <p className="text-sm font-medium leading-none">{item.productName}</p>
                          <p className="text-xs text-muted-foreground">
                            {item.sku} • {item.category}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={
                              item.status === "Out of Stock" 
                                ? "bg-red-500/10 text-red-500" 
                                : "bg-yellow-500/10 text-yellow-500"
                            }
                          >
                            {item.status}
                          </Badge>
                          <div className="text-sm font-medium">
                            {item.available} / {item.reorderPoint}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Enhanced Inventory Status - only show if core inventory is enabled */}
            {featureFlags.isCoreInventoryEnabled && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Inventory Status</CardTitle>
                      <CardDescription>Current stock levels across all warehouses</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/inventory/overall-stock">View Details</Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {initialData.inventoryStatusData.map((status, index) => (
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
            )}
          </div>
        </TabsContent>

        {/* Additional tabs would go here but removed for brevity */}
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