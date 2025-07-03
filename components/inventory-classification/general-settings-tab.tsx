"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Info, Plus, Check, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface GeneralSettingsTabProps {
  onSettingsChange: (hasChanges: boolean) => void
}

// Define the initial state for tracking changes
const defaultSettings = {
  classificationMode: "automatic",
  enableOverride: true,
  classificationByValue: true,
  classificationByVolume: true,
  classificationByFrequency: true,
  classificationByMargin: false,
  classificationLevel: "global",
  warehouses: [
    { id: "wh1", name: "Main Warehouse", selected: true },
    { id: "wh2", name: "East Coast Warehouse", selected: false },
    { id: "wh3", name: "West Coast Warehouse", selected: false },
    { id: "wh4", name: "Central Warehouse", selected: true },
  ],
  categories: [
    { id: "cat1", name: "Raw Materials", selected: true },
    { id: "cat2", name: "Finished Goods", selected: true },
    { id: "cat3", name: "Packaging Materials", selected: false },
    { id: "cat4", name: "Spare Parts", selected: false },
  ],
}

export function GeneralSettingsTab({ onSettingsChange }: GeneralSettingsTabProps) {
  // Store the original settings when the component mounts
  const originalSettings = useRef(JSON.parse(JSON.stringify(defaultSettings)))

  // Current state
  const [settings, setSettings] = useState({ ...originalSettings.current })

  // Track if there are actual changes
  const [hasChanges, setHasChanges] = useState(false)

  // Check for changes whenever settings change
  useEffect(() => {
    const hasAnyChanges = JSON.stringify(settings) !== JSON.stringify(originalSettings.current)
    setHasChanges(hasAnyChanges)
    onSettingsChange(hasAnyChanges)
  }, [settings, onSettingsChange])

  // Reset to original values
  const resetToOriginal = () => {
    setSettings(JSON.parse(JSON.stringify(originalSettings.current)))
  }

  const updateSetting = (key: string, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const toggleWarehouseSelection = (id: string) => {
    setSettings((prev) => ({
      ...prev,
      warehouses: prev.warehouses.map((warehouse) =>
        warehouse.id === id ? { ...warehouse, selected: !warehouse.selected } : warehouse,
      ),
    }))
  }

  const toggleCategorySelection = (id: string) => {
    setSettings((prev) => ({
      ...prev,
      categories: prev.categories.map((category) =>
        category.id === id ? { ...category, selected: !category.selected } : category,
      ),
    }))
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Classification Mode & Scope</CardTitle>
          <CardDescription>
            Define how inventory items are classified and at what level the classification applies
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="classification-mode">Classification Mode</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">
                        Automatic: System classifies items based on rules
                        <br />
                        Manual: Users manually classify items
                        <br />
                        Mixed: System classifies but allows manual overrides
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <Select
                value={settings.classificationMode}
                onValueChange={(value) => updateSetting("classificationMode", value)}
              >
                <SelectTrigger id="classification-mode">
                  <SelectValue placeholder="Select classification mode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="automatic">Automatic</SelectItem>
                  <SelectItem value="manual">Manual</SelectItem>
                  <SelectItem value="mixed">Mixed</SelectItem>
                </SelectContent>
              </Select>

              {/* Mode explanation */}
              <div className="mt-2 p-3 bg-muted rounded-md">
                {settings.classificationMode === "automatic" && (
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 bg-blue-100 p-1 rounded-full">
                      <Check className="h-3 w-3 text-blue-700" />
                    </div>
                    <p className="text-sm">
                      System will automatically classify items based on the defined rules and formulas. Users cannot
                      override classifications.
                    </p>
                  </div>
                )}
                {settings.classificationMode === "manual" && (
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 bg-amber-100 p-1 rounded-full">
                      <Info className="h-3 w-3 text-amber-700" />
                    </div>
                    <p className="text-sm">
                      Users will manually assign classifications to items. System rules will not be applied
                      automatically.
                    </p>
                  </div>
                )}
                {settings.classificationMode === "mixed" && (
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 bg-green-100 p-1 rounded-full">
                      <Check className="h-3 w-3 text-green-700" />
                    </div>
                    <p className="text-sm">
                      System will suggest classifications based on rules, but users can override them with proper
                      justification.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="classification-level">Classification Level</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">
                        Global: Apply same rules across all warehouses
                        <br />
                        Warehouse-level: Different rules per warehouse
                        <br />
                        Category-level: Different rules per product category
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <Select
                value={settings.classificationLevel}
                onValueChange={(value) => updateSetting("classificationLevel", value)}
              >
                <SelectTrigger id="classification-level">
                  <SelectValue placeholder="Select classification level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="global">Global</SelectItem>
                  <SelectItem value="warehouse">Warehouse-level</SelectItem>
                  <SelectItem value="category">Category-level</SelectItem>
                </SelectContent>
              </Select>

              {/* Level explanation */}
              <div className="mt-2 p-3 bg-muted rounded-md">
                {settings.classificationLevel === "global" && (
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 bg-blue-100 p-1 rounded-full">
                      <Check className="h-3 w-3 text-blue-700" />
                    </div>
                    <p className="text-sm">
                      The same classification rules will be applied across all warehouses and product categories.
                    </p>
                  </div>
                )}
                {settings.classificationLevel === "warehouse" && (
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 bg-green-100 p-1 rounded-full">
                      <Check className="h-3 w-3 text-green-700" />
                    </div>
                    <p className="text-sm">
                      Different classification rules can be defined for each warehouse, allowing for location-specific
                      inventory management.
                    </p>
                  </div>
                )}
                {settings.classificationLevel === "category" && (
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 bg-green-100 p-1 rounded-full">
                      <Check className="h-3 w-3 text-green-700" />
                    </div>
                    <p className="text-sm">
                      Different classification rules can be defined for each product category, allowing for
                      category-specific inventory management.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {settings.classificationLevel === "warehouse" && (
            <Card className="border border-dashed">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Warehouse Selection</CardTitle>
                <CardDescription>Select warehouses to apply classification rules</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {settings.warehouses.map((warehouse) => (
                    <div key={warehouse.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`warehouse-${warehouse.id}`}
                        checked={warehouse.selected}
                        onCheckedChange={() => toggleWarehouseSelection(warehouse.id)}
                      />
                      <Label htmlFor={`warehouse-${warehouse.id}`} className="flex-1">
                        {warehouse.name}
                      </Label>
                      {warehouse.selected && <Badge className="bg-green-100 text-green-800">Selected</Badge>}
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center">
                  <Input placeholder="Add new warehouse" className="mr-2" />
                  <Button size="sm" variant="outline">
                    <Plus className="h-4 w-4 mr-1" />
                    Add
                  </Button>
                </div>
              </CardContent>
              <CardFooter className="bg-muted/30 text-xs text-muted-foreground">
                Classification rules will be applied separately to each selected warehouse
              </CardFooter>
            </Card>
          )}

          {settings.classificationLevel === "category" && (
            <Card className="border border-dashed">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Category Selection</CardTitle>
                <CardDescription>Select product categories to apply classification rules</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {settings.categories.map((category) => (
                    <div key={category.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`category-${category.id}`}
                        checked={category.selected}
                        onCheckedChange={() => toggleCategorySelection(category.id)}
                      />
                      <Label htmlFor={`category-${category.id}`} className="flex-1">
                        {category.name}
                      </Label>
                      {category.selected && <Badge className="bg-green-100 text-green-800">Selected</Badge>}
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center">
                  <Input placeholder="Add new category" className="mr-2" />
                  <Button size="sm" variant="outline">
                    <Plus className="h-4 w-4 mr-1" />
                    Add
                  </Button>
                </div>
              </CardContent>
              <CardFooter className="bg-muted/30 text-xs text-muted-foreground">
                Classification rules will be applied separately to each selected product category
              </CardFooter>
            </Card>
          )}

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="enable-override" className="text-base">
                  Enable Override with Justification
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Allow users to override system classification with proper justification
                </p>
              </div>
              <Switch
                id="enable-override"
                checked={settings.enableOverride}
                onCheckedChange={(checked) => updateSetting("enableOverride", checked)}
                disabled={settings.classificationMode === "manual"}
              />
            </div>

            {settings.classificationMode === "automatic" && settings.enableOverride && (
              <Alert variant="outline" className="bg-blue-50 border-blue-200">
                <AlertCircle className="h-4 w-4 text-blue-600" />
                <AlertDescription className="text-blue-800 text-sm">
                  Users will be able to override automatic classifications with proper justification and approval.
                </AlertDescription>
              </Alert>
            )}

            {settings.classificationMode === "manual" && (
              <Alert variant="outline" className="bg-amber-50 border-amber-200">
                <AlertCircle className="h-4 w-4 text-amber-600" />
                <AlertDescription className="text-amber-800 text-sm">
                  Override option is disabled in manual mode since users already manually set classifications.
                </AlertDescription>
              </Alert>
            )}
          </div>
        </CardContent>
        {hasChanges && (
          <CardFooter className="border-t pt-4 flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={resetToOriginal}>
              Reset to Default
            </Button>
          </CardFooter>
        )}
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Classification Criteria</CardTitle>
          <CardDescription>Select which factors should be considered when classifying inventory items</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="classification-by-value" className="text-base">
                  Value
                </Label>
                <p className="text-sm text-muted-foreground">
                  Classify items based on their monetary value (cost × quantity)
                </p>
              </div>
              <Switch
                id="classification-by-value"
                checked={settings.classificationByValue}
                onCheckedChange={(checked) => updateSetting("classificationByValue", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="classification-by-volume" className="text-base">
                  Volume
                </Label>
                <p className="text-sm text-muted-foreground">
                  Classify items based on their physical quantity or volume consumed
                </p>
              </div>
              <Switch
                id="classification-by-volume"
                checked={settings.classificationByVolume}
                onCheckedChange={(checked) => updateSetting("classificationByVolume", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="classification-by-frequency" className="text-base">
                  Frequency
                </Label>
                <p className="text-sm text-muted-foreground">
                  Classify items based on how often they are used or transacted
                </p>
              </div>
              <Switch
                id="classification-by-frequency"
                checked={settings.classificationByFrequency}
                onCheckedChange={(checked) => updateSetting("classificationByFrequency", checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="classification-by-margin" className="text-base">
                  Margin
                </Label>
                <p className="text-sm text-muted-foreground">
                  Classify items based on their profit margin contribution
                </p>
              </div>
              <Switch
                id="classification-by-margin"
                checked={settings.classificationByMargin}
                onCheckedChange={(checked) => updateSetting("classificationByMargin", checked)}
              />
            </div>
          </div>
        </CardContent>
        {hasChanges && (
          <CardFooter className="border-t pt-4 flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={resetToOriginal}>
              Reset to Default
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  )
}
