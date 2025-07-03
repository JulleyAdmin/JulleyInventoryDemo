"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

interface ThresholdsParametersTabProps {
  onThresholdsChange: () => void
}

export function ThresholdsParametersTab({ onThresholdsChange }: ThresholdsParametersTabProps) {
  const [classAThreshold, setClassAThreshold] = useState(20)
  const [classBThreshold, setClassBThreshold] = useState(30)
  const [classCThreshold, setClassCThreshold] = useState(50)

  const handleClassAChange = (value: number[]) => {
    const newValue = value[0]
    setClassAThreshold(newValue)
    setClassBThreshold(Math.min(classBThreshold, 100 - newValue))
    setClassCThreshold(100 - newValue - classBThreshold)
    onThresholdsChange()
  }

  const handleClassBChange = (value: number[]) => {
    const newValue = value[0]
    setClassBThreshold(newValue)
    setClassCThreshold(100 - classAThreshold - newValue)
    onThresholdsChange()
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>ABC Classification Thresholds</CardTitle>
          <CardDescription>Define the thresholds for ABC classification categories</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="class-a-threshold">Class A: Top {classAThreshold}% of value</Label>
              <span className="text-sm font-medium">{classAThreshold}%</span>
            </div>
            <Slider
              id="class-a-threshold"
              defaultValue={[classAThreshold]}
              max={80}
              step={1}
              onValueChange={handleClassAChange}
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="class-b-threshold">Class B: Next {classBThreshold}% of value</Label>
              <span className="text-sm font-medium">{classBThreshold}%</span>
            </div>
            <Slider
              id="class-b-threshold"
              defaultValue={[classBThreshold]}
              max={50}
              step={1}
              onValueChange={handleClassBChange}
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="class-c-threshold">Class C: Remaining {classCThreshold}% of value</Label>
              <span className="text-sm font-medium">{classCThreshold}%</span>
            </div>
            <Slider id="class-c-threshold" defaultValue={[classCThreshold]} max={100} step={1} disabled />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Special Classification Parameters</CardTitle>
          <CardDescription>Define parameters for special classification cases</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="new-sku-months">New SKU Classification Period (months)</Label>
              <Input
                id="new-sku-months"
                type="number"
                defaultValue={3}
                min={1}
                max={12}
                onChange={onThresholdsChange}
              />
              <p className="text-sm text-muted-foreground">
                Auto-classify to 'N' for items with less than this many months of data
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dormancy-threshold">Dormancy Threshold (days)</Label>
              <Input
                id="dormancy-threshold"
                type="number"
                defaultValue={180}
                min={30}
                max={365}
                onChange={onThresholdsChange}
              />
              <p className="text-sm text-muted-foreground">Flag items as dormant if no activity for this many days</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="obsolete-threshold">Obsolete Threshold (days)</Label>
              <Input
                id="obsolete-threshold"
                type="number"
                defaultValue={365}
                min={90}
                max={730}
                onChange={onThresholdsChange}
              />
              <p className="text-sm text-muted-foreground">
                Flag items as obsolete if inactive for this many days AND no active PRs/POs
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reclassification-period">Auto-Reclassification Period (days)</Label>
              <Input
                id="reclassification-period"
                type="number"
                defaultValue={30}
                min={7}
                max={90}
                onChange={onThresholdsChange}
              />
              <p className="text-sm text-muted-foreground">Automatically reclassify items every this many days</p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <div className="space-y-0.5">
              <Label htmlFor="auto-reclassify-toggle">Auto-trigger reclassification on threshold change</Label>
              <p className="text-sm text-muted-foreground">
                Automatically reclassify all items when thresholds are changed
              </p>
            </div>
            <Switch id="auto-reclassify-toggle" onCheckedChange={onThresholdsChange} />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
