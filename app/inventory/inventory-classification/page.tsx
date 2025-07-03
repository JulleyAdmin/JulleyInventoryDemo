"use client"

import { useState, useRef } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, Play } from "lucide-react"
import { ClassificationFormulaTab } from "@/components/inventory-classification/classification-formula-tab"
import { GeneralSettingsTab } from "@/components/inventory-classification/general-settings-tab"
import { ThresholdsParametersTab } from "@/components/inventory-classification/thresholds-parameters-tab"
import { LifecycleRulesTab } from "@/components/inventory-classification/lifecycle-rules-tab"
import { SimulationPreviewTab } from "@/components/inventory-classification/simulation-preview-tab"
import { useToast } from "@/components/ui/use-toast"
import { RouteGuard } from "@/lib/features/route-guard"

// Wrap the entire page content with RouteGuard
export default function InventoryClassificationPage() {
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("general")
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [isSimulating, setIsSimulating] = useState(false)
  const [hasSimulationResults, setHasSimulationResults] = useState(false)

  // Store original values for all tabs
  const originalValues = useRef({
    general: null,
    formula: null,
    thresholds: null,
    lifecycle: null,
  })

  const handleTabChange = (value: string) => {
    if (hasUnsavedChanges) {
      // In a real app, you might want to show a confirmation dialog here
      if (confirm("You have unsaved changes. Are you sure you want to leave this tab?")) {
        setActiveTab(value)
      }
    } else {
      setActiveTab(value)
    }
  }

  const handleChange = (hasChanges: boolean) => {
    setHasUnsavedChanges(hasChanges)
  }

  const handleSave = () => {
    // In a real app, this would save the changes to the server
    setHasUnsavedChanges(false)
    toast({
      title: "Settings saved",
      description: "Your classification settings have been saved.",
    })
  }

  const handleDiscard = () => {
    // In a real app, this would reset the form to the last saved state
    setHasUnsavedChanges(false)
    toast({
      title: "Changes discarded",
      description: "Your changes have been discarded.",
      variant: "destructive",
    })
  }

  const handleApply = () => {
    // In a real app, this would apply the changes system-wide
    setHasUnsavedChanges(false)
    toast({
      title: "Settings applied",
      description: "Your classification settings have been applied system-wide.",
    })
  }

  const handleRunSimulation = () => {
    setIsSimulating(true)

    // Simulate API call
    setTimeout(() => {
      setIsSimulating(false)
      setHasSimulationResults(true)
      setActiveTab("simulation")

      toast({
        title: "Simulation complete",
        description: "Classification simulation has been completed successfully.",
      })
    }, 2000)
  }

  return (
    <RouteGuard feature="inventoryClassification">
      <div className="container mx-auto py-6 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Inventory Classification</h1>
            <p className="text-muted-foreground">
              Configure ABC classification rules and parameters for inventory items
            </p>
          </div>
          <Button variant="outline" onClick={handleRunSimulation} disabled={isSimulating}>
            {isSimulating ? (
              <>Running Simulation...</>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" />
                Run Simulation
              </>
            )}
          </Button>
        </div>

        {hasUnsavedChanges && (
          <Card className="bg-yellow-50 border-yellow-200">
            <CardContent className="p-4 flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-yellow-600" />
              <p className="text-yellow-800">You have unsaved changes. Save or discard before leaving.</p>
            </CardContent>
          </Card>
        )}

        <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-4">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="general">General Settings</TabsTrigger>
            <TabsTrigger value="formula">Classification Formula</TabsTrigger>
            <TabsTrigger value="thresholds">Thresholds & Parameters</TabsTrigger>
            <TabsTrigger value="lifecycle">Lifecycle Rules</TabsTrigger>
            <TabsTrigger value="simulation">Simulation & Preview</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-4">
            <GeneralSettingsTab onSettingsChange={handleChange} />
          </TabsContent>

          <TabsContent value="formula" className="space-y-4">
            <ClassificationFormulaTab onFormulaChange={handleChange} />
          </TabsContent>

          <TabsContent value="thresholds" className="space-y-4">
            <ThresholdsParametersTab onThresholdsChange={handleChange} />
          </TabsContent>

          <TabsContent value="lifecycle" className="space-y-4">
            <LifecycleRulesTab onRulesChange={handleChange} />
          </TabsContent>

          <TabsContent value="simulation" className="space-y-4">
            <SimulationPreviewTab isLoading={isSimulating} />
          </TabsContent>
        </Tabs>

        {hasUnsavedChanges && (
          <div className="fixed bottom-0 left-0 right-0 bg-background border-t p-4 flex justify-end gap-2 z-10">
            <Button variant="outline" onClick={handleDiscard}>
              Discard Changes
            </Button>
            <Button variant="outline" onClick={handleSave}>
              Save Draft
            </Button>
            <Button onClick={handleApply}>Apply System-wide</Button>
          </div>
        )}
      </div>
    </RouteGuard>
  )
}
