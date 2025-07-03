"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DataTable } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import { Save, Plus, Edit, Trash2, Calculator } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Alert, AlertDescription } from "@/components/ui/alert"

// Sample data for item-specific reorder points
const reorderPoints = [
  {
    id: "1",
    itemCode: "ITM001",
    itemName: "Premium Widget A",
    category: "Electronics",
    reorderPoint: 75,
    leadTime: 7,
    avgDemand: 10,
    safetyStock: 5,
    calculationMethod: "Manual",
    status: "Active",
  },
  {
    id: "2",
    itemCode: "ITM002",
    itemName: "Standard Component B",
    category: "Components",
    reorderPoint: 40,
    leadTime: 5,
    avgDemand: 8,
    safetyStock: 0,
    calculationMethod: "Automatic",
    status: "Active",
  },
  {
    id: "3",
    itemCode: "ITM003",
    itemName: "Bulk Material C",
    category: "Raw Materials",
    reorderPoint: 150,
    leadTime: 14,
    avgDemand: 20,
    safetyStock: 30,
    calculationMethod: "Automatic",
    status: "Active",
  },
]

const ropColumns = [
  {
    accessorKey: "itemCode",
    header: "Item Code",
  },
  {
    accessorKey: "itemName",
    header: "Item Name",
  },
  {
    accessorKey: "reorderPoint",
    header: "ROP",
  },
  {
    accessorKey: "leadTime",
    header: "Lead Time (Days)",
  },
  {
    accessorKey: "avgDemand",
    header: "Avg Daily Demand",
  },
  {
    accessorKey: "safetyStock",
    header: "Safety Stock",
  },
  {
    accessorKey: "calculationMethod",
    header: "Method",
    cell: ({ row }) => {
      const method = row.getValue("calculationMethod")
      return <Badge variant={method === "Automatic" ? "default" : "secondary"}>{method}</Badge>
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status")
      return <Badge variant={status === "Active" ? "default" : "secondary"}>{status}</Badge>
    },
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      return (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Calculator className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      )
    },
  },
]

export function ReorderPointsTab() {
  const { toast } = useToast()
  const [autoCalculation, setAutoCalculation] = useState(true)
  const [defaultLeadTime, setDefaultLeadTime] = useState("7")
  const [safetyStockPercentage, setSafetyStockPercentage] = useState("15")
  const [demandForecastPeriod, setDemandForecastPeriod] = useState("30")

  const handleSaveGlobal = () => {
    toast({
      title: "ROP Settings Saved",
      description: "Reorder point settings have been updated successfully.",
    })
  }

  const handleRecalculateAll = () => {
    toast({
      title: "Recalculation Started",
      description: "All reorder points are being recalculated based on current settings.",
    })
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="global" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="global">Global ROP Settings</TabsTrigger>
          <TabsTrigger value="item-specific">Item-Specific ROP</TabsTrigger>
        </TabsList>

        <TabsContent value="global" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Global Reorder Point Settings</CardTitle>
              <CardDescription>Configure default settings for automatic reorder point calculations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="auto-calc">Enable Automatic ROP Calculation</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically calculate reorder points based on demand patterns and lead times
                  </p>
                </div>
                <Switch id="auto-calc" checked={autoCalculation} onCheckedChange={setAutoCalculation} />
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="default-lead-time">Default Lead Time (Days)</Label>
                  <Input
                    id="default-lead-time"
                    type="number"
                    value={defaultLeadTime}
                    onChange={(e) => setDefaultLeadTime(e.target.value)}
                    placeholder="Enter lead time in days"
                  />
                  <p className="text-sm text-muted-foreground">
                    Default supplier lead time for items without specific lead times
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="safety-stock">Safety Stock Percentage</Label>
                  <Input
                    id="safety-stock"
                    type="number"
                    value={safetyStockPercentage}
                    onChange={(e) => setSafetyStockPercentage(e.target.value)}
                    placeholder="Enter percentage"
                  />
                  <p className="text-sm text-muted-foreground">
                    Additional safety stock as percentage of average demand
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="forecast-period">Demand Forecast Period (Days)</Label>
                <Input
                  id="forecast-period"
                  type="number"
                  value={demandForecastPeriod}
                  onChange={(e) => setDemandForecastPeriod(e.target.value)}
                  placeholder="Enter period in days"
                />
                <p className="text-sm text-muted-foreground">
                  Historical period to analyze for calculating average demand
                </p>
              </div>

              <Alert>
                <Calculator className="h-4 w-4" />
                <AlertDescription>
                  <strong>ROP Formula:</strong> (Average Daily Demand × Lead Time) + Safety Stock
                  <br />
                  <strong>Safety Stock:</strong> Average Daily Demand × Safety Stock Percentage
                </AlertDescription>
              </Alert>

              <div className="flex justify-between">
                <Button variant="outline" onClick={handleRecalculateAll} className="flex items-center gap-2">
                  <Calculator className="h-4 w-4" />
                  Recalculate All ROPs
                </Button>
                <Button onClick={handleSaveGlobal} className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  Save Global Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="item-specific" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Item-Specific Reorder Points</CardTitle>
                  <CardDescription>Configure custom reorder points and parameters for individual items</CardDescription>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="flex items-center gap-2">
                      <Plus className="h-4 w-4" />
                      Add Item ROP
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Add Item-Specific Reorder Point</DialogTitle>
                      <DialogDescription>Set custom reorder point parameters for a specific item</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="item-select">Select Item</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose an item" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ITM004">ITM004 - New Product D</SelectItem>
                            <SelectItem value="ITM005">ITM005 - Special Component E</SelectItem>
                            <SelectItem value="ITM006">ITM006 - Custom Material F</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="lead-time">Lead Time (Days)</Label>
                          <Input id="lead-time" type="number" placeholder="Enter lead time" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="avg-demand">Average Daily Demand</Label>
                          <Input id="avg-demand" type="number" placeholder="Enter demand" />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="safety-stock-qty">Safety Stock Quantity</Label>
                          <Input id="safety-stock-qty" type="number" placeholder="Enter quantity" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="calculation-method">Calculation Method</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select method" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="automatic">Automatic</SelectItem>
                              <SelectItem value="manual">Manual</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="manual-rop">Manual Reorder Point (if manual method)</Label>
                        <Input id="manual-rop" type="number" placeholder="Enter reorder point" />
                      </div>

                      <div className="flex justify-end gap-2">
                        <Button variant="outline">Cancel</Button>
                        <Button>Add Reorder Point</Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <DataTable columns={ropColumns} data={reorderPoints} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
