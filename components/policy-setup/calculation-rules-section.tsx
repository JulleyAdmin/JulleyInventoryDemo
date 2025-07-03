"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Info } from "lucide-react"
import { getPolicySettings, savePolicySettings, type PolicySettings } from "@/lib/inventory/stock-calculations"
import { useToast } from "@/components/ui/use-toast"

interface CalculationRule {
  id: string
  label: string
  description: string
  tooltip: string
  enabled: boolean
}

export function CalculationRulesSection() {
  const { toast } = useToast()
  const [rules, setRules] = useState<CalculationRule[]>(() => {
    const policySettings = getPolicySettings()
    return [
      {
        id: "allocated-stock",
        label: "Include Allocated Stock in Status Calculation",
        description: "Include stock that has been allocated to orders in availability calculations",
        tooltip:
          "When enabled, allocated stock will be considered as unavailable for new orders and will affect stock status calculations.",
        enabled: policySettings.includeAllocatedStock,
      },
      {
        id: "in-transit-stock",
        label: "Include In-Transit Stock",
        description: "Include inventory currently being transferred between locations",
        tooltip:
          "When enabled, stock that is currently in transit between warehouses will be included in total available inventory calculations.",
        enabled: policySettings.includeInTransitStock,
      },
      {
        id: "channel-inventory",
        label: "Include Channel Inventory",
        description: "Include inventory allocated to specific sales channels",
        tooltip:
          "When enabled, inventory that has been allocated to specific sales channels (e.g., online, retail) will be included in total inventory calculations.",
        enabled: policySettings.includeChannelInventory,
      },
    ]
  })

  const handleToggle = (ruleId: string) => {
    setRules((prev) => {
      const updated = prev.map((rule) => (rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule))

      // Save to localStorage
      const policySettings: PolicySettings = {
        includeAllocatedStock: updated.find((r) => r.id === "allocated-stock")?.enabled || false,
        includeInTransitStock: updated.find((r) => r.id === "in-transit-stock")?.enabled || false,
        includeChannelInventory: updated.find((r) => r.id === "channel-inventory")?.enabled || false,
      }

      savePolicySettings(policySettings)

      toast({
        title: "Calculation Rule Updated",
        description: "Stock calculations will be updated based on the new settings.",
      })

      return updated
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Calculation Rules</CardTitle>
        <CardDescription>
          Configure which inventory types are included in stock status and availability calculations
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <TooltipProvider>
          {rules.map((rule) => (
            <Card
              key={rule.id}
              className="border-l-4 border-l-transparent data-[enabled=true]:border-l-primary"
              data-enabled={rule.enabled}
            >
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <Label htmlFor={rule.id} className="font-medium">
                          {rule.label}
                        </Label>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs">
                            <p>{rule.tooltip}</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                      <p className="text-sm text-muted-foreground">{rule.description}</p>
                    </div>
                  </div>
                  <Switch id={rule.id} checked={rule.enabled} onCheckedChange={() => handleToggle(rule.id)} />
                </div>
              </CardContent>
            </Card>
          ))}
        </TooltipProvider>
      </CardContent>
    </Card>
  )
}
