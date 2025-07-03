"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Package, MapPin, Plus, MoreVertical, AlertCircle } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useToast } from "@/components/ui/use-toast"
import { mockItems } from "@/data/item-master-data"

interface KanbanLayoutProps {
  filters: any
  selectedItems: string[]
  onSelectionChange: (items: string[]) => void
}

interface Item {
  id: string
  sku: string
  name: string
  quantity: number
  category: string
  status: string
}

interface BinItem {
  id: string
  sku: string
  name: string
  quantity: number
}

interface Bin {
  id: string
  name: string
  code: string
  capacity: number
  used: number
  items: BinItem[]
}

interface Zone {
  id: string
  name: string
  code: string
  bins: Bin[]
}

interface Warehouse {
  id: string
  name: string
  code: string
  zones: Zone[]
}

interface ItemLocationMapping {
  id: string
  itemId: string
  warehouseId: string
  zoneId: string
  binId: string
  quantity: number
  status: "mapped" | "unmapped"
  lastUpdated: string
}

// Hierarchical location data from location master (same as table layout)
const locationHierarchy = [
  {
    id: "MAW",
    name: "Main Assembly Warehouse",
    code: "MAW",
    zones: [
      {
        id: "MAW-Z001",
        name: "Zone A - Electronics Assembly",
        code: "Z001",
        bins: [
          { id: "MAW-Z001-B001", name: "Flight Controller Rack", code: "B001" },
          { id: "MAW-Z001-B002", name: "GPS Module Rack", code: "B002" },
          { id: "MAW-Z001-B003", name: "ESC Storage Rack", code: "B003" },
        ]
          },
          {
        id: "MAW-Z002",
        name: "Zone B - Propulsion Components",
        code: "Z002",
        bins: [
          { id: "MAW-Z002-B001", name: "Propeller Storage", code: "B001" },
          { id: "MAW-Z002-B002", name: "Motor Storage", code: "B002" },
        ]
      },
      {
        id: "MAW-Z003",
        name: "Zone C - Power Systems",
        code: "Z003",
        bins: [
          { id: "MAW-Z003-B001", name: "Battery Storage", code: "B001" },
          { id: "MAW-Z003-B002", name: "Power Distribution Boards", code: "B002" },
        ]
      },
    ]
  },
  {
    id: "QHZ",
    name: "QA Hold Zone",
    code: "QHZ",
    zones: [
      {
        id: "QHZ-Z001",
        name: "Zone A - Inspection Area",
        code: "Z001",
        bins: [
          { id: "QHZ-Z001-B001", name: "Incoming Inspection", code: "B001" },
          { id: "QHZ-Z001-B002", name: "Quality Hold", code: "B002" },
        ]
      }
    ]
  }
]

// Mock item-location mappings using real item master data (same as table layout)
const mockItemLocationMappings: ItemLocationMapping[] = [
  {
    id: "1",
    itemId: "DRN-001",
    warehouseId: "MAW",
    zoneId: "MAW-Z001",
    binId: "MAW-Z001-B001",
    quantity: 45,
    status: "mapped",
    lastUpdated: "2023-08-15",
  },
  {
    id: "2",
    itemId: "DRN-002",
    warehouseId: "MAW",
    zoneId: "MAW-Z002",
    binId: "MAW-Z002-B001",
    quantity: 120,
    status: "mapped",
    lastUpdated: "2023-08-18",
  },
  {
    id: "3",
    itemId: "DRN-003",
    warehouseId: "",
    zoneId: "",
    binId: "",
    quantity: 75,
    status: "unmapped",
    lastUpdated: "",
  },
  {
    id: "4",
    itemId: "DRN-004",
    warehouseId: "MAW",
    zoneId: "MAW-Z003",
    binId: "MAW-Z003-B001",
    quantity: 30,
    status: "mapped",
    lastUpdated: "2023-08-20",
  },
  {
    id: "5",
    itemId: "DRN-005",
    warehouseId: "MAW",
    zoneId: "MAW-Z001",
    binId: "MAW-Z001-B003",
    quantity: 85,
    status: "mapped",
    lastUpdated: "2023-08-05",
  },
  {
    id: "6",
    itemId: "DRN-006",
    warehouseId: "",
    zoneId: "",
    binId: "",
    quantity: 60,
    status: "unmapped",
    lastUpdated: "",
  },
  {
    id: "7",
    itemId: "DRN-007",
    warehouseId: "",
    zoneId: "",
    binId: "",
    quantity: 25,
    status: "unmapped",
    lastUpdated: "",
  },
  {
    id: "8",
    itemId: "DRN-008",
    warehouseId: "QHZ",
    zoneId: "QHZ-Z001",
    binId: "QHZ-Z001-B001",
    quantity: 15,
    status: "mapped",
    lastUpdated: "2023-08-22",
  },
]

// Convert location hierarchy to warehouse structure with capacity info
const createWarehouseStructure = (): Warehouse[] => {
  return locationHierarchy.map(warehouse => ({
    id: warehouse.id,
    name: warehouse.name,
    code: warehouse.code,
    zones: warehouse.zones.map(zone => ({
      id: zone.id,
      name: zone.name,
      code: zone.code,
      bins: zone.bins.map(bin => ({
        id: bin.id,
        name: bin.name,
        code: bin.code,
        capacity: getDefaultCapacity(bin.name), // Assign capacity based on bin type
        used: 0,
        items: []
      }))
    }))
  }))
}

// Helper function to assign default capacity based on bin type
const getDefaultCapacity = (binName: string): number => {
  if (binName.toLowerCase().includes('battery')) return 1500
  if (binName.toLowerCase().includes('propeller')) return 1000
  if (binName.toLowerCase().includes('motor')) return 1200
  if (binName.toLowerCase().includes('flight controller')) return 800
  if (binName.toLowerCase().includes('gps')) return 600
  if (binName.toLowerCase().includes('esc')) return 700
  if (binName.toLowerCase().includes('power distribution')) return 800
  if (binName.toLowerCase().includes('inspection')) return 500
  if (binName.toLowerCase().includes('quality hold')) return 300
  return 500 // default capacity
}

export function ItemLocationKanbanLayout({ filters, selectedItems, onSelectionChange }: KanbanLayoutProps) {
  const [draggedItem, setDraggedItem] = useState<Item | null>(null)
  const [warehouses, setWarehouses] = useState<Warehouse[]>([])
  const [unmappedItems, setUnmappedItems] = useState<Item[]>([])
  const [itemLocationMappings, setItemLocationMappings] = useState<ItemLocationMapping[]>([])
  const [showAllocationDialog, setShowAllocationDialog] = useState(false)
  const [allocationDetails, setAllocationDetails] = useState<{
    item: Item | null
    bin: Bin | null
    warehouse: Warehouse | null
    zone: Zone | null
    availableSpace: number
    suggestedQuantity: number
    customQuantity: number
  }>({
    item: null,
    bin: null,
    warehouse: null,
    zone: null,
    availableSpace: 0,
    suggestedQuantity: 0,
    customQuantity: 0
  })
  const { toast } = useToast()

  // Initialize data from real sources
  useEffect(() => {
    // Initialize item location mappings
    setItemLocationMappings(mockItemLocationMappings)
    
    // Initialize warehouses with current mappings
    const warehousesWithItems = createWarehouseStructure()
    
    // Populate bins with mapped items from real item master data
    mockItemLocationMappings.forEach(mapping => {
      if (mapping.status === "mapped" && mapping.warehouseId && mapping.zoneId && mapping.binId) {
        const item = mockItems.find(i => i.id === mapping.itemId)
        if (item) {
          const warehouse = warehousesWithItems.find(w => w.id === mapping.warehouseId)
          if (warehouse) {
            const zone = warehouse.zones.find(z => z.id === mapping.zoneId)
            if (zone) {
              const bin = zone.bins.find(b => b.id === mapping.binId)
              if (bin) {
                bin.items.push({
                  id: item.id,
                  sku: item.sku,
                  name: item.name,
                  quantity: mapping.quantity
                })
                bin.used += mapping.quantity
              }
            }
          }
        }
      }
    })
    
    setWarehouses(warehousesWithItems)
    
    // Get ALL items from item master, showing unmapped ones in unmapped section
    // This matches the table layout behavior
    const unmappedItemsData = mockItems.map(item => {
      const mapping = mockItemLocationMappings.find(m => m.itemId === item.id)
      
      // If no mapping exists or mapping is unmapped, show in unmapped section
      if (!mapping || mapping.status === "unmapped") {
        return {
          id: item.id,
          sku: item.sku,
          name: item.name,
          quantity: mapping?.quantity || 0, // Use mapping quantity if exists, otherwise 0
          category: item.category,
          status: item.status
        }
      }
      return null
    }).filter(Boolean) as Item[]
    
    setUnmappedItems(unmappedItemsData)
  }, [])

  const handleDragStart = (e: React.DragEvent, item: Item) => {
    setDraggedItem(item)
    e.dataTransfer.effectAllowed = "move"
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }

  const calculateAvailableSpace = (bin: Bin): number => {
    return bin.capacity - bin.used
  }

  const handleDrop = (e: React.DragEvent, targetBin: Bin, warehouse: Warehouse, zone: Zone) => {
    e.preventDefault()
    if (!draggedItem) return

    const availableSpace = calculateAvailableSpace(targetBin)
    
    if (availableSpace <= 0) {
      toast({
        title: "No Space Available",
        description: `${targetBin.name} is at full capacity`,
        variant: "destructive"
      })
      setDraggedItem(null)
      return
    }

    // Calculate suggested quantity based on available space
    const suggestedQuantity = Math.min(draggedItem.quantity, availableSpace)

    setAllocationDetails({
      item: draggedItem,
      bin: targetBin,
      warehouse,
      zone,
      availableSpace,
      suggestedQuantity,
      customQuantity: suggestedQuantity
    })
    
    setShowAllocationDialog(true)
    setDraggedItem(null)
  }

  const handleConfirmAllocation = () => {
    if (!allocationDetails.item || !allocationDetails.bin) return

    const quantityToAllocate = allocationDetails.customQuantity
    const item = allocationDetails.item
    const bin = allocationDetails.bin

    if (quantityToAllocate <= 0 || quantityToAllocate > item.quantity) {
      toast({
        title: "Invalid Quantity",
        description: "Please enter a valid quantity",
        variant: "destructive"
      })
      return
    }

    if (quantityToAllocate > allocationDetails.availableSpace) {
      toast({
        title: "Insufficient Space",
        description: `Only ${allocationDetails.availableSpace} units of space available`,
        variant: "destructive"
      })
      return
    }

    // Update warehouses data
    setWarehouses(prevWarehouses => {
      return prevWarehouses.map(warehouse => {
        if (warehouse.id === allocationDetails.warehouse?.id) {
          return {
            ...warehouse,
            zones: warehouse.zones.map(zone => {
              if (zone.id === allocationDetails.zone?.id) {
                return {
                  ...zone,
                  bins: zone.bins.map(binItem => {
                    if (binItem.id === bin.id) {
                      // Check if item already exists in bin
                      const existingItemIndex = binItem.items.findIndex(i => i.id === item.id)
                      let updatedItems
                      
                      if (existingItemIndex >= 0) {
                        // Update existing item quantity
                        updatedItems = binItem.items.map((binItem, index) => 
                          index === existingItemIndex 
                            ? { ...binItem, quantity: binItem.quantity + quantityToAllocate }
                            : binItem
                        )
                      } else {
                        // Add new item to bin
                        updatedItems = [...binItem.items, {
                          id: item.id,
                          sku: item.sku,
                          name: item.name,
                          quantity: quantityToAllocate
                        }]
                      }

                      return {
                        ...binItem,
                        used: binItem.used + quantityToAllocate,
                        items: updatedItems
                      }
                    }
                    return binItem
                  })
                }
              }
              return zone
            })
          }
        }
        return warehouse
      })
    })

    // Update item location mappings
    setItemLocationMappings(prevMappings => {
      const existingMappingIndex = prevMappings.findIndex(m => m.itemId === item.id && m.status === "unmapped")
      
      if (existingMappingIndex >= 0) {
        const updatedMappings = [...prevMappings]
        const existingMapping = updatedMappings[existingMappingIndex]
        
        if (quantityToAllocate === existingMapping.quantity) {
          // Fully allocate - update existing mapping
          updatedMappings[existingMappingIndex] = {
            ...existingMapping,
            warehouseId: allocationDetails.warehouse!.id,
            zoneId: allocationDetails.zone!.id,
            binId: bin.id,
            status: "mapped",
            lastUpdated: new Date().toISOString().split('T')[0]
          }
        } else {
          // Partial allocation - update existing and create new mapped entry
          updatedMappings[existingMappingIndex] = {
            ...existingMapping,
            quantity: existingMapping.quantity - quantityToAllocate
          }
          
          // Create new mapped entry
          updatedMappings.push({
            id: `mapping-${Date.now()}`,
            itemId: item.id,
            warehouseId: allocationDetails.warehouse!.id,
            zoneId: allocationDetails.zone!.id,
            binId: bin.id,
            quantity: quantityToAllocate,
            status: "mapped",
            lastUpdated: new Date().toISOString().split('T')[0]
          })
        }
        
        return updatedMappings
      }
      
      return prevMappings
    })

    // Update unmapped items
    setUnmappedItems(prevItems => {
      return prevItems.map(unmappedItem => {
        if (unmappedItem.id === item.id) {
          const remainingQuantity = unmappedItem.quantity - quantityToAllocate
          return remainingQuantity > 0 
            ? { ...unmappedItem, quantity: remainingQuantity }
            : null
        }
        return unmappedItem
      }).filter(Boolean) as Item[]
    })

    toast({
      title: "Item Allocated Successfully",
      description: `${quantityToAllocate} units of ${item.name} allocated to ${allocationDetails.warehouse?.name} > ${allocationDetails.zone?.name} > ${bin.name}`,
    })

    setShowAllocationDialog(false)
    setAllocationDetails({
      item: null,
      bin: null,
      warehouse: null,
      zone: null,
      availableSpace: 0,
      suggestedQuantity: 0,
      customQuantity: 0
    })
  }

  const getUtilizationColor = (used: number, capacity: number) => {
    const percentage = (used / capacity) * 100
    if (percentage >= 90) return "bg-red-500"
    if (percentage >= 70) return "bg-yellow-500"
    return "bg-green-500"
  }

  return (
    <>
    <div className="grid grid-cols-12 gap-6 h-[800px]">
      {/* Unmapped Items Panel */}
      <div className="col-span-3">
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Unmapped Items
              <Badge variant="secondary">{unmappedItems.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[600px]">
              <div className="space-y-2">
                {unmappedItems.map((item) => (
                  <Card
                    key={item.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, item)}
                    className="cursor-move hover:shadow-md transition-shadow border-dashed border-2 border-muted-foreground/30 hover:border-primary"
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center gap-2">
                        <Package className="h-4 w-4 text-muted-foreground" />
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm truncate">{item.name}</div>
                          <div className="text-xs text-muted-foreground">{item.sku}</div>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {item.category}
                            </Badge>
                            <span className="text-xs font-medium">Qty: {item.quantity}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                  {unmappedItems.length === 0 && (
                    <div className="text-center text-muted-foreground py-8">
                      <Package className="h-8 w-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">All items have been mapped</p>
                    </div>
                  )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Location Hierarchy */}
      <div className="col-span-9">
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Warehouse Locations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[600px]">
                <Accordion type="multiple" defaultValue={warehouses.map(w => w.id)} className="space-y-4">
                  {warehouses.map((warehouse) => (
                  <AccordionItem key={warehouse.id} value={warehouse.id} className="border rounded-lg">
                    <AccordionTrigger className="px-4 py-3 hover:no-underline">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-primary rounded-full"></div>
                        <span className="font-semibold">{warehouse.name}</span>
                        <Badge variant="outline">{warehouse.zones.length} zones</Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4">
                      <Accordion type="multiple" defaultValue={warehouse.zones.map((z) => z.id)}>
                        {warehouse.zones.map((zone) => (
                          <AccordionItem key={zone.id} value={zone.id} className="border-none">
                            <AccordionTrigger className="py-2 hover:no-underline">
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-secondary rounded-full ml-4"></div>
                                <span className="font-medium">{zone.name}</span>
                                <Badge variant="secondary">{zone.bins.length} bins</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent>
                              <div className="grid grid-cols-3 gap-3 ml-8">
                                  {zone.bins.map((bin) => {
                                    const availableSpace = calculateAvailableSpace(bin)
                                    return (
                                  <Card
                                    key={bin.id}
                                    className={`cursor-pointer transition-all duration-200 hover:shadow-md min-h-[120px] ${
                                          draggedItem ? 
                                            availableSpace > 0 
                                              ? "border-dashed border-2 border-green-500/50 bg-green-50/50" 
                                              : "border-dashed border-2 border-red-500/50 bg-red-50/50"
                                            : ""
                                    }`}
                                    onDragOver={handleDragOver}
                                    onDrop={(e) => handleDrop(e, bin, warehouse, zone)}
                                  >
                                    <CardHeader className="pb-2">
                                      <div className="flex items-center justify-between">
                                        <CardTitle className="text-sm">{bin.name}</CardTitle>
                                        <DropdownMenu>
                                          <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                              <MoreVertical className="h-3 w-3" />
                                            </Button>
                                          </DropdownMenuTrigger>
                                          <DropdownMenuContent align="end">
                                            <DropdownMenuItem>
                                              <Plus className="h-4 w-4 mr-2" />
                                              Add Item
                                            </DropdownMenuItem>
                                            <DropdownMenuItem>Edit Bin</DropdownMenuItem>
                                          </DropdownMenuContent>
                                        </DropdownMenu>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <div className="flex-1 bg-muted rounded-full h-2">
                                          <div
                                            className={`h-2 rounded-full transition-all ${getUtilizationColor(bin.used, bin.capacity)}`}
                                            style={{ width: `${(bin.used / bin.capacity) * 100}%` }}
                                          ></div>
                                        </div>
                                        <span className="text-xs text-muted-foreground">
                                          {bin.used}/{bin.capacity}
                                        </span>
                                      </div>
                                          {availableSpace > 0 && (
                                            <div className="text-xs text-green-600 font-medium">
                                              {availableSpace} units available
                                            </div>
                                          )}
                                    </CardHeader>
                                    <CardContent className="pt-0">
                                      <div className="space-y-1">
                                        {bin.items.length > 0 ? (
                                          bin.items.map((item) => (
                                                <div key={`${item.id}-${bin.id}`} className="bg-muted/50 rounded p-2 text-xs">
                                              <div className="font-medium truncate">{item.name}</div>
                                              <div className="text-muted-foreground">{item.sku}</div>
                                              <div className="font-medium">Qty: {item.quantity}</div>
                                            </div>
                                          ))
                                        ) : (
                                          <div className="text-center text-muted-foreground text-xs py-4 border-2 border-dashed border-muted-foreground/30 rounded">
                                            Drop items here
                                          </div>
                                        )}
                                      </div>
                                    </CardContent>
                                  </Card>
                                    )
                                  })}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>

      {/* Allocation Dialog */}
      <Dialog open={showAllocationDialog} onOpenChange={setShowAllocationDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Allocate Item to Location</DialogTitle>
            <DialogDescription>
              Configure the quantity to allocate to this bin location.
            </DialogDescription>
          </DialogHeader>
          
          {allocationDetails.item && allocationDetails.bin && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <Label className="font-medium">Item</Label>
                  <p className="text-muted-foreground">{allocationDetails.item.name}</p>
                  <p className="text-xs text-muted-foreground">{allocationDetails.item.sku}</p>
                </div>
                <div>
                  <Label className="font-medium">Location</Label>
                  <p className="text-muted-foreground">
                    {allocationDetails.warehouse?.name} → {allocationDetails.zone?.name} → {allocationDetails.bin.name}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <Label className="font-medium">Available Quantity</Label>
                  <p className="text-muted-foreground">{allocationDetails.item.quantity} units</p>
                </div>
                <div>
                  <Label className="font-medium">Available Space</Label>
                  <p className="text-muted-foreground">{allocationDetails.availableSpace} units</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity to Allocate</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  max={Math.min(allocationDetails.item.quantity, allocationDetails.availableSpace)}
                  value={allocationDetails.customQuantity}
                  onChange={(e) => setAllocationDetails(prev => ({
                    ...prev,
                    customQuantity: parseInt(e.target.value) || 0
                  }))}
                />
                <p className="text-xs text-muted-foreground">
                  Maximum: {Math.min(allocationDetails.item.quantity, allocationDetails.availableSpace)} units
                </p>
              </div>

              {allocationDetails.customQuantity < allocationDetails.item.quantity && (
                <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                  <AlertCircle className="h-4 w-4 text-blue-600" />
                  <p className="text-sm text-blue-800">
                    {allocationDetails.item.quantity - allocationDetails.customQuantity} units will remain in unmapped items
                  </p>
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAllocationDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleConfirmAllocation}>
              Allocate Items
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
