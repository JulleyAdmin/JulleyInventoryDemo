"use client"

import { useState } from "react"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Search, Package, MapPin, Plus, X } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

interface AddMappingSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AddMappingSheet({ open, onOpenChange }: AddMappingSheetProps) {
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [formData, setFormData] = useState({
    warehouse: "",
    zone: "",
    bin: "",
    notes: "",
  })
  const { toast } = useToast()

  const mockItems = [
    { id: "1", sku: "SKU-001", name: "Wireless Headphones", category: "Electronics" },
    { id: "2", sku: "SKU-002", name: "USB Cable", category: "Electronics" },
    { id: "3", sku: "SKU-003", name: "Steel Bolts", category: "Hardware" },
  ]

  const handleSubmit = () => {
    if (selectedItems.length === 0) {
      toast({
        title: "No Items Selected",
        description: "Please select at least one item to map.",
        variant: "destructive",
      })
      return
    }

    if (!formData.warehouse || !formData.zone || !formData.bin) {
      toast({
        title: "Incomplete Location",
        description: "Please fill in all location fields.",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Mapping Created",
      description: `${selectedItems.length} item(s) mapped to ${formData.warehouse} > ${formData.zone} > ${formData.bin}`,
    })

    // Reset form
    setSelectedItems([])
    setFormData({ warehouse: "", zone: "", bin: "", notes: "" })
    onOpenChange(false)
  }

  const toggleItemSelection = (itemId: string) => {
    setSelectedItems((prev) => (prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]))
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[600px] sm:max-w-[600px]">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Add Item-Location Mapping
          </SheetTitle>
          <SheetDescription>
            Create new mappings by selecting items and assigning them to warehouse locations.
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6 py-6">
          {/* Item Selection */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              <Label className="text-base font-medium">Select Items</Label>
              {selectedItems.length > 0 && <Badge variant="secondary">{selectedItems.length} selected</Badge>}
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search items by name or SKU..." className="pl-10" />
            </div>

            <div className="border rounded-lg max-h-48 overflow-y-auto">
              {mockItems.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center justify-between p-3 border-b last:border-b-0 cursor-pointer hover:bg-muted/50 ${
                    selectedItems.includes(item.id) ? "bg-primary/10" : ""
                  }`}
                  onClick={() => toggleItemSelection(item.id)}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-4 h-4 border-2 rounded ${
                        selectedItems.includes(item.id) ? "bg-primary border-primary" : "border-muted-foreground"
                      }`}
                    >
                      {selectedItems.includes(item.id) && (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      )}
                    </div>
                    <Package className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-sm text-muted-foreground">{item.sku}</div>
                    </div>
                  </div>
                  <Badge variant="outline">{item.category}</Badge>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Location Assignment */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <Label className="text-base font-medium">Assign Location</Label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="warehouse">Warehouse</Label>
                <Select
                  value={formData.warehouse}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, warehouse: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select warehouse" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="main">Main Warehouse</SelectItem>
                    <SelectItem value="secondary">Secondary Warehouse</SelectItem>
                    <SelectItem value="cold-storage">Cold Storage</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="zone">Zone</Label>
                <Select
                  value={formData.zone}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, zone: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select zone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="a">Zone A</SelectItem>
                    <SelectItem value="b">Zone B</SelectItem>
                    <SelectItem value="c">Zone C</SelectItem>
                    <SelectItem value="d">Zone D</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bin">Bin</Label>
                <Input
                  id="bin"
                  placeholder="e.g., 001, A-01"
                  value={formData.bin}
                  onChange={(e) => setFormData((prev) => ({ ...prev, bin: e.target.value }))}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Add any additional notes about this mapping..."
                value={formData.notes}
                onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                rows={3}
              />
            </div>
          </div>

          {/* Selected Items Summary */}
          {selectedItems.length > 0 && (
            <>
              <Separator />
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Selected Items Summary</Label>
                <div className="flex flex-wrap gap-2">
                  {selectedItems.map((itemId) => {
                    const item = mockItems.find((i) => i.id === itemId)
                    return (
                      <Badge key={itemId} variant="secondary" className="flex items-center gap-1">
                        {item?.name}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-auto p-0 ml-1"
                          onClick={() => toggleItemSelection(itemId)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                    )
                  })}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="flex gap-3 pt-6 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="flex-1">
            Create Mapping
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
