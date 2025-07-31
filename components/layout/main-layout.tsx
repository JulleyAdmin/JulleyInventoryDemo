"use client"

import * as React from "react"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TopNavigation } from "@/components/layout/top-navigation"
import { Sidebar } from "@/components/layout/sidebar"
import { BreadcrumbNavigation } from "@/components/layout/breadcrumb-navigation"
import { Toaster } from "@/components/ui/toaster"
import { EventBoundary } from "@/components/event-boundary"
import { RouteMonitor } from "@/components/route-monitor"

interface MainLayoutProps {
  children: React.ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false)

  return (
    <div className="flex min-h-screen flex-col">
      <TopNavigation />

      <div className="flex flex-1">
        <Sidebar collapsed={sidebarCollapsed} />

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

          <EventBoundary>
            <main className="p-6">{children}</main>
          </EventBoundary>
        </div>
      </div>

      <Toaster />
      <RouteMonitor />
    </div>
  )
}
