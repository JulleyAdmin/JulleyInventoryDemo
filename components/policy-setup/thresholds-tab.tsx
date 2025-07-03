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
import { Save, Plus, Edit, Trash2 } from "lucide-react"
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

// Sample data for item-specific thresholds
const itemThresholds = [
  {
    id: "1",
    itemCode: "ITM001",
    itemName: "Premium Widget A",
    category: "Electronics",
    minThreshold: 50,
    maxThreshold: 500,
    status: "Active",
  },
  {
    id: "2",
    itemCode: "ITM002",
    itemName: "Standard Component B",
    category: "Components",
    minThreshold: 25,
    maxThreshold: 250,
    status: "Active",
  },
  {
    id: "3",
    itemCode: "ITM003",
    itemName: "Bulk Material C",
    category: "Raw Materials",
    minThreshold: 100,
    maxThreshold: 1000,
    status: "Inactive",
  },
]

const columns = [
  {
    accessorKey: "itemCode",
    header: "Item Code",
  },
  {
    accessorKey: "itemName",
    header: "Item Name",
  },
  {
    accessorKey: "category",
    header: "Category",
  },
  {
    accessorKey: "minThreshold",
    header: "Min Threshold",
  },
  {
    accessorKey: "maxThreshold",
    header: "Max Threshold",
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
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      )
    },
  },
]

export function ThresholdsTab() {
  const { toast } = useToast()
  const [globalMinThreshold, setGlobalMinThreshold] = useState("10")
  const [globalMaxThreshold, setGlobalMaxThreshold] = useState("1000")
  const [lowStockPercentage, setLowStockPercentage] = useState("20")
  const [excessStockMultiplier, setExcessStockMultiplier] = useState("3")

  const handleSaveGlobal = () => {
    toast({
      title: "Global Thresholds Saved",
      description: "Global threshold settings have been updated successfully.",
    })
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="global" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="global">Global Thresholds</TabsTrigger>
          <TabsTrigger value="item-specific">Item-Specific Thresholds</TabsTrigger>
        </TabsList>

        <TabsContent value="global" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Global Threshold Settings</CardTitle>
              <CardDescription>
                Set default minimum and maximum inventory thresholds that apply to all items unless overridden
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="global-min">Default Minimum Threshold</Label>
                  <Input
                    id="global-min"
                    type="number"
                    value={globalMinThreshold}
                    onChange={(e) => setGlobalMinThreshold(e.target.value)}
                    placeholder="Enter minimum quantity"
                  />
                  <p className="text-sm text-muted-foreground">Default minimum stock level for all items</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="global-max">Default Maximum Threshold</Label>
                  <Input
                    id="global-max"
                    type="number"
                    value={globalMaxThreshold}
                    onChange={(e) => setGlobalMaxThreshold(e.target.value)}
                    placeholder="Enter maximum quantity"
                  />
                  <p className="text-sm text-muted-foreground">Default maximum stock level for all items</p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="low-stock">Low Stock Alert Percentage</Label>
                  <Input
                    id="low-stock"
                    type="number"
                    value={lowStockPercentage}
                    onChange={(e) => setLowStockPercentage(e.target.value)}
                    placeholder="Enter percentage"
                  />
                  <p className="text-sm text-muted-foreground">
                    Trigger low stock alerts when inventory falls below this percentage of minimum threshold
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="excess-stock">Excess Stock Multiplier</Label>
                  <Input
                    id="excess-stock"
                    type="number"
                    value={excessStockMultiplier}
                    onChange={(e) => setExcessStockMultiplier(e.target.value)}
                    placeholder="Enter multiplier"
                  />
                  <p className="text-sm text-muted-foreground">
                    Consider stock as excess when it exceeds maximum threshold by this multiplier
                  </p>
                </div>
              </div>

              <div className="flex justify-end">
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
                  <CardTitle>Item-Specific Thresholds</CardTitle>
                  <CardDescription>
                    Configure custom thresholds for individual items that override global settings
                  </CardDescription>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="flex items-center gap-2">
                      <Plus className="h-4 w-4" />
                      Add Item Threshold
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Item-Specific Threshold</DialogTitle>
                      <DialogDescription>
                        Set custom minimum and maximum thresholds for a specific item
                      </DialogDescription>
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
                          <Label htmlFor="item-min">Minimum Threshold</Label>
                          <Input id="item-min" type="number" placeholder="Enter minimum" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="item-max">Maximum Threshold</Label>
                          <Input id="item-max" type="number" placeholder="Enter maximum" />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline">Cancel</Button>
                        <Button>Add Threshold</Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <DataTable columns={columns} data={itemThresholds} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
