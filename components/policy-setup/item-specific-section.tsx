"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Download, Upload, RotateCcw, Edit, Check, X } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ItemThreshold {
  id: string
  itemCode: string
  itemName: string
  minLevel: number
  maxLevel: number
  reorderPoint: number
  safetyStock: number
  usesGlobalDefaults: boolean
  originalMinLevel?: number
  originalMaxLevel?: number
  originalReorderPoint?: number
  originalSafetyStock?: number
}

interface ItemSpecificSectionProps {
  globalValues?: {
    minLevel: number
    maxLevel: number
    reorderPoint: number
    safetyStock: number
  }
  onGlobalApplied?: () => void
}

export function ItemSpecificSection({ globalValues, onGlobalApplied }: ItemSpecificSectionProps) {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [editingItem, setEditingItem] = useState<string | null>(null)
  const [editValues, setEditValues] = useState<Partial<ItemThreshold>>({})
  const [items, setItems] = useState<ItemThreshold[]>([
    {
      id: "1",
      itemCode: "ITM001",
      itemName: "Premium Widget A",
      minLevel: 50,
      maxLevel: 500,
      reorderPoint: 75,
      safetyStock: 10,
      usesGlobalDefaults: false,
    },
    {
      id: "2",
      itemCode: "ITM002",
      itemName: "Standard Component B",
      minLevel: 10,
      maxLevel: 100,
      reorderPoint: 15,
      safetyStock: 5,
      usesGlobalDefaults: true,
    },
    {
      id: "3",
      itemCode: "ITM003",
      itemName: "Bulk Material C",
      minLevel: 100,
      maxLevel: 1000,
      reorderPoint: 150,
      safetyStock: 25,
      usesGlobalDefaults: false,
    },
  ])

  useEffect(() => {
    if (globalValues) {
      setItems((prev) =>
        prev.map((item) => ({
          ...item,
          minLevel: globalValues.minLevel,
          maxLevel: globalValues.maxLevel,
          reorderPoint: globalValues.reorderPoint,
          safetyStock: globalValues.safetyStock,
          usesGlobalDefaults: true,
        })),
      )
      onGlobalApplied?.()
    }
  }, [globalValues, onGlobalApplied])

  const filteredItems = items.filter(
    (item) =>
      item.itemCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.itemName.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getGlobalDefaults = () => ({
    minLevel: globalValues?.minLevel || 10,
    maxLevel: globalValues?.maxLevel || 100,
    reorderPoint: globalValues?.reorderPoint || 15,
    safetyStock: globalValues?.safetyStock || 5,
  })

  const checkIfValuesMatchGlobal = (item: Partial<ItemThreshold>) => {
    const defaults = getGlobalDefaults()
    return (
      item.minLevel === defaults.minLevel &&
      item.maxLevel === defaults.maxLevel &&
      item.reorderPoint === defaults.reorderPoint &&
      item.safetyStock === defaults.safetyStock
    )
  }

  const handleEdit = (item: ItemThreshold) => {
    setEditingItem(item.id)
    setEditValues({
      minLevel: item.minLevel,
      maxLevel: item.maxLevel,
      reorderPoint: item.reorderPoint,
      safetyStock: item.safetyStock,
    })
  }

  const handleSave = (itemId: string) => {
    const matchesGlobal = checkIfValuesMatchGlobal(editValues)

    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? {
              ...item,
              ...editValues,
              usesGlobalDefaults: matchesGlobal,
            }
          : item,
      ),
    )

    setEditingItem(null)
    setEditValues({})

    toast({
      title: "Item Updated",
      description: `Item thresholds have been saved${matchesGlobal ? " and set to use global defaults" : " as custom override"}.`,
    })
  }

  const handleCancel = () => {
    setEditingItem(null)
    setEditValues({})
  }

  const handleResetToGlobal = (itemId: string) => {
    const defaults = getGlobalDefaults()
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? {
              ...item,
              minLevel: defaults.minLevel,
              maxLevel: defaults.maxLevel,
              reorderPoint: defaults.reorderPoint,
              safetyStock: defaults.safetyStock,
              usesGlobalDefaults: true,
            }
          : item,
      ),
    )
    toast({
      title: "Reset to Global",
      description: "Item has been reset to use global default values.",
    })
  }

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "CSV export is being prepared for download.",
    })
  }

  const handleImport = () => {
    toast({
      title: "Import Ready",
      description: "Please select a CSV file to import item thresholds.",
    })
  }

  const handleInputChange = (field: keyof ItemThreshold, value: string) => {
    setEditValues((prev) => ({
      ...prev,
      [field]: Number.parseInt(value) || 0,
    }))
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Item-Specific Overrides</CardTitle>
            <CardDescription>
              Override global settings for individual items. Items without overrides use global defaults.
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleImport} className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Import CSV
            </Button>
            <Button variant="outline" size="sm" onClick={handleExport} className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by item code or name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
            />
          </div>
        </div>

        <div className="border rounded-md">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item Code</TableHead>
                <TableHead>Item Name</TableHead>
                <TableHead>Min Level</TableHead>
                <TableHead>Max Level</TableHead>
                <TableHead>Reorder Point</TableHead>
                <TableHead>Safety Stock</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.itemCode}</TableCell>
                  <TableCell>{item.itemName}</TableCell>
                  <TableCell>
                    {editingItem === item.id ? (
                      <Input
                        type="number"
                        value={editValues.minLevel || ""}
                        onChange={(e) => handleInputChange("minLevel", e.target.value)}
                        className="w-24"
                      />
                    ) : (
                      <span className={item.usesGlobalDefaults ? "text-muted-foreground" : ""}>{item.minLevel}</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {editingItem === item.id ? (
                      <Input
                        type="number"
                        value={editValues.maxLevel || ""}
                        onChange={(e) => handleInputChange("maxLevel", e.target.value)}
                        className="w-24"
                      />
                    ) : (
                      <span className={item.usesGlobalDefaults ? "text-muted-foreground" : ""}>{item.maxLevel}</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {editingItem === item.id ? (
                      <Input
                        type="number"
                        value={editValues.reorderPoint || ""}
                        onChange={(e) => handleInputChange("reorderPoint", e.target.value)}
                        className="w-24"
                      />
                    ) : (
                      <span className={item.usesGlobalDefaults ? "text-muted-foreground" : ""}>
                        {item.reorderPoint}
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    {editingItem === item.id ? (
                      <Input
                        type="number"
                        value={editValues.safetyStock || ""}
                        onChange={(e) => handleInputChange("safetyStock", e.target.value)}
                        className="w-24"
                      />
                    ) : (
                      <span className={item.usesGlobalDefaults ? "text-muted-foreground" : ""}>{item.safetyStock}</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={item.usesGlobalDefaults ? "secondary" : "default"}>
                      {item.usesGlobalDefaults ? "Global Defaults" : "Custom Override"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      {editingItem === item.id ? (
                        <>
                          <Button variant="ghost" size="sm" onClick={() => handleSave(item.id)}>
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={handleCancel}>
                            <X className="h-4 w-4" />
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button variant="ghost" size="sm" onClick={() => handleEdit(item)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleResetToGlobal(item.id)}>
                            <RotateCcw className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
