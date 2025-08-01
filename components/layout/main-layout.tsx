"use client"

import * as React from "react"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TopNavigation } from "@/components/layout/top-navigation"
import { SidebarOptimized } from "@/components/layout/sidebar-optimized"
import { BreadcrumbNavigation } from "@/components/layout/breadcrumb-navigation"
import { Toaster } from "@/components/ui/toaster"
import { EventBoundaryOptimized } from "@/components/event-boundary-optimized"
import { RouteMonitor } from "@/components/route-monitor"
import { PerformanceMonitor } from "@/components/performance-monitor"

interface MainLayoutProps {
  children: React.ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false)

  return (
    <div className="flex min-h-screen flex-col">
      <TopNavigation />

      <div className="flex flex-1">
        <SidebarOptimized collapsed={sidebarCollapsed} />

        <div className="flex-1 overflow-auto">
          <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 h-12">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="text-muted-foreground"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle sidebar</span>
              </Button>

              <BreadcrumbNavigation sidebarCollapsed={sidebarCollapsed} />
            </div>
          </div>

          <EventBoundaryOptimized>
            <React.Suspense fallback={null}>
              <main className="p-6">{children}</main>
            </React.Suspense>
          </EventBoundaryOptimized>
        </div>
      </div>

      <Toaster />
      {/* Temporarily disabled to stop compilation loop */}
      {/* <RouteMonitor /> */}
      {/* <PerformanceMonitor /> */}
    </div>
  )
}
