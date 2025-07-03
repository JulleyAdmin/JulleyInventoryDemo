"use client"

import { Boxes, ChevronDown, Package, Settings, FileOutput, ClipboardList } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useFeatureFlag } from "@/lib/features/feature-context"

export function AppSidebar() {
  const isCoreInventoryEnabled = useFeatureFlag("coreInventory")
  const isStockIssuesEnabled = useFeatureFlag("stockIssues")
  const isStockTransfersEnabled = useFeatureFlag("stockTransfers")
  const isInventoryCountEnabled = useFeatureFlag("inventoryCount")

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="p-2">
          <Input placeholder="Search..." className="h-8" />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Inventory</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/inventory">
                    <Boxes className="h-4 w-4" />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {isCoreInventoryEnabled && (
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <Link href="/inventory/overall-stock">
                      <Package className="h-4 w-4" />
                      <span>Overall Stock</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}

              {isStockIssuesEnabled && (
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <Link href="/inventory/stock-issue">
                      <FileOutput className="h-4 w-4" />
                      <span>Stock Issues</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}

              {isInventoryCountEnabled && (
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <Link href="/inventory/count">
                      <ClipboardList className="h-4 w-4" />
                      <span>Inventory Count</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}

              {isStockTransfersEnabled && (
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <Link href="/inventory/transfers">
                      <ChevronDown className="h-4 w-4" />
                      <span>Transfers</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Settings</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/settings/features">
                    <Settings className="h-4 w-4" />
                    <span>Feature Management</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
