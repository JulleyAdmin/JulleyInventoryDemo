"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Info, Save } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"

export function CalculationLogicTab() {
  const { toast } = useToast()
  const [calculationMethod, setCalculationMethod] = useState("fifo")
  const [valuationMethod, setValuationMethod] = useState("weighted_average")
  const [includeInTransit, setIncludeInTransit] = useState(true)
  const [includeChannelInventory, setIncludeChannelInventory] = useState(false)
  const [autoAdjustments, setAutoAdjustments] = useState(true)

  const handleSave = () => {
    toast({
      title: "Settings Saved",
      description: "Inventory calculation logic has been updated successfully.",
    })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Inventory Calculation Method</CardTitle>
          <CardDescription>
            Configure how inventory quantities and values are calculated across the system
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <Label className="text-base font-medium">Cost Flow Method</Label>
            <RadioGroup value={calculationMethod} onValueChange={setCalculationMethod}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="fifo" id="fifo" />
                <Label htmlFor="fifo" className="font-normal">
                  FIFO (First In, First Out)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="lifo" id="lifo" />
                <Label htmlFor="lifo" className="font-normal">
                  LIFO (Last In, First Out)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="weighted_average" id="weighted_average" />
                <Label htmlFor="weighted_average" className="font-normal">
                  Weighted Average
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="specific_identification" id="specific_identification" />
                <Label htmlFor="specific_identification" className="font-normal">
                  Specific Identification
                </Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          <div className="space-y-4">
            <Label className="text-base font-medium">Valuation Method</Label>
            <Select value={valuationMethod} onValueChange={setValuationMethod}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select valuation method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weighted_average">Weighted Average Cost</SelectItem>
                <SelectItem value="standard_cost">Standard Cost</SelectItem>
                <SelectItem value="moving_average">Moving Average</SelectItem>
                <SelectItem value="last_purchase_price">Last Purchase Price</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          <div className="space-y-4">
            <Label className="text-base font-medium">Available Inventory Calculation</Label>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="include-transit">Include In-Transit Inventory</Label>
                  <p className="text-sm text-muted-foreground">
                    Include inventory that is currently in transit between locations
                  </p>
                </div>
                <Switch id="include-transit" checked={includeInTransit} onCheckedChange={setIncludeInTransit} />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="include-channel">Include Channel Inventory</Label>
                  <p className="text-sm text-muted-foreground">Include inventory allocated to sales channels</p>
                </div>
                <Switch
                  id="include-channel"
                  checked={includeChannelInventory}
                  onCheckedChange={setIncludeChannelInventory}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="auto-adjustments">Enable Automatic Adjustments</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically adjust inventory based on system transactions
                  </p>
                </div>
                <Switch id="auto-adjustments" checked={autoAdjustments} onCheckedChange={setAutoAdjustments} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Changes to calculation methods will affect all future transactions. Historical data will remain unchanged.
          Consider running a full inventory reconciliation after making changes.
        </AlertDescription>
      </Alert>

      <div className="flex justify-end">
        <Button onClick={handleSave} className="flex items-center gap-2">
          <Save className="h-4 w-4" />
          Save Configuration
        </Button>
      </div>
    </div>
  )
}
