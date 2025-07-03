"use client"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RouteGuard } from "@/lib/features/route-guard"
import { BreadcrumbNavigation } from "@/components/layout/breadcrumb-navigation"
import { CalculationRulesSection } from "@/components/policy-setup/calculation-rules-section"
import { ThresholdSetupTab } from "@/components/policy-setup/threshold-setup-tab"
import { AlertsNotificationsSection } from "@/components/policy-setup/alerts-notifications-section"
import { Settings, Target, Bell, Save, RotateCcw } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const breadcrumbItems = [
  { label: "Inventory", href: "/inventory" },
  { label: "Admin", href: "/inventory/admin" },
  { label: "Policy Setup", href: "/inventory/admin/policy-setup" },
]

export default function PolicySetupPage() {
  const { toast } = useToast()

  const handleSaveSettings = () => {
    toast({
      title: "Settings Saved",
      description: "All policy settings have been saved successfully.",
    })
  }

  const handleResetToDefault = () => {
    toast({
      title: "Reset to Defaults",
      description: "All settings have been reset to their default values.",
    })
  }

  return (
    <RouteGuard feature="coreInventory">
      <div className="container mx-auto py-6 space-y-6">
        <BreadcrumbNavigation items={breadcrumbItems} />

        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Policy Setup</h1>
          <p className="text-muted-foreground">
            Configure inventory calculation rules, thresholds, and notification settings for your organization
          </p>
        </div>

        <Tabs defaultValue="calculation-rules" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="calculation-rules" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Calculation Rules
            </TabsTrigger>
            <TabsTrigger value="threshold-setup" className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              Threshold Setup
            </TabsTrigger>
            <TabsTrigger value="alerts-notifications" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Alerts & Notifications
            </TabsTrigger>
          </TabsList>

          <TabsContent value="calculation-rules" className="mt-6">
            <CalculationRulesSection />
          </TabsContent>

          <TabsContent value="threshold-setup" className="mt-6">
            <ThresholdSetupTab />
          </TabsContent>

          <TabsContent value="alerts-notifications" className="mt-6">
            <AlertsNotificationsSection />
          </TabsContent>

          {/* Action Bar - Fixed at bottom across all tabs */}
          <div className="flex items-center justify-between pt-6 border-t mt-8">
            <Button variant="outline" onClick={handleResetToDefault} className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4" />
              Reset to Default
            </Button>
            <Button onClick={handleSaveSettings} className="flex items-center gap-2">
              <Save className="h-4 w-4" />
              Save Settings
            </Button>
          </div>
        </Tabs>
      </div>
    </RouteGuard>
  )
}
