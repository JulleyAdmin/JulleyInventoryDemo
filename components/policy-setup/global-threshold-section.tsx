"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Info, RefreshCw } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface GlobalThresholdSectionProps {
  onApplyGlobalToAll?: (globalValues: {
    minLevel: number
    maxLevel: number
    reorderPoint: number
    safetyStock: number
  }) => void
}

export function GlobalThresholdSection({ onApplyGlobalToAll }: GlobalThresholdSectionProps) {
  const { toast } = useToast()
  const [globalMin, setGlobalMin] = useState("10")
  const [globalMax, setGlobalMax] = useState("100")
  const [applyToAll, setApplyToAll] = useState(false)

  const handleApplyToAll = () => {
    if (applyToAll) {
      // This should trigger the parent component to update all items
      // We'll pass this function as a prop from the parent
      onApplyGlobalToAll?.({
        minLevel: Number.parseInt(globalMin) || 10,
        maxLevel: Number.parseInt(globalMax) || 100,
        reorderPoint: 15, // Default reorder point
        safetyStock: 5, // Default safety stock
      })

      toast({
        title: "Global Settings Applied",
        description: "Global threshold settings have been applied to all items.",
      })
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Global Threshold Setup</CardTitle>
        <CardDescription>
          Set default threshold values that apply to all items unless specifically overridden
        </CardDescription>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="global-min">Global Minimum Stock Level</Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>
                        Default minimum stock level for all items. Items below this level will trigger low stock alerts.
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="global-min"
                  type="number"
                  value={globalMin}
                  onChange={(e) => setGlobalMin(e.target.value)}
                  placeholder="Enter minimum stock level"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="global-max">Global Maximum Stock Level</Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>
                        Default maximum stock level for all items. Items above this level may be considered overstocked.
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="global-max"
                  type="number"
                  value={globalMax}
                  onChange={(e) => setGlobalMax(e.target.value)}
                  placeholder="Enter maximum stock level"
                />
              </div>
            </div>

            <div className="border-t pt-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="apply-to-all">Apply Global Settings to All Items</Label>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>
                          When enabled, these global settings will be applied to all items, overriding any existing
                          custom values.
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Override all item-specific thresholds with these global values
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Switch
                    id="apply-to-all"
                    checked={applyToAll}
                    onCheckedChange={(checked) => {
                      setApplyToAll(checked)
                      if (checked) {
                        handleApplyToAll()
                      }
                    }}
                  />
                  {applyToAll && (
                    <Button variant="outline" size="sm" onClick={handleApplyToAll} className="flex items-center gap-2">
                      <RefreshCw className="h-4 w-4" />
                      Apply Now
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  )
}
