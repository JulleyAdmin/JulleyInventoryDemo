"use client"

import { useState, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { MoreHorizontal, MapPin, Package, Edit3, Trash2, ChevronDown, ChevronRight, Building, Grid3X3, Archive } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { useToast } from "@/components/ui/use-toast"
import { mockItems } from "@/data/item-master-data"

interface TableLayoutProps {
  filters: any
  selectedItems: string[]
  onSelectionChange: (items: string[]) => void
}

// Hierarchical location data from location master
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

// Mock item-location mappings using real item master data
const mockItemLocationMappings = [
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
]

// Hierarchical Location Picker Component
function HierarchicalLocationPicker({ 
  open, 
  onOpenChange, 
  onLocationSelect, 
  currentLocation 
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onLocationSelect: (warehouseId: string, zoneId: string, binId: string) => void
  currentLocation?: { warehouseId: string, zoneId: string, binId: string }
}) {
  const [selectedWarehouse, setSelectedWarehouse] = useState(currentLocation?.warehouseId || "")
  const [selectedZone, setSelectedZone] = useState(currentLocation?.zoneId || "")
  const [selectedBin, setSelectedBin] = useState(currentLocation?.binId || "")
  const [expandedWarehouses, setExpandedWarehouses] = useState<string[]>([])
  const [expandedZones, setExpandedZones] = useState<string[]>([])

  // Reset state when dialog opens with current location
  useEffect(() => {
    if (open && currentLocation) {
      setSelectedWarehouse(currentLocation.warehouseId || "")
      setSelectedZone(currentLocation.zoneId || "")
      setSelectedBin(currentLocation.binId || "")
      
      // Auto-expand to show current selection
      if (currentLocation.warehouseId) {
        setExpandedWarehouses(prev => 
          prev.includes(currentLocation.warehouseId) 
            ? prev 
            : [...prev, currentLocation.warehouseId]
        )
      }
      if (currentLocation.zoneId) {
        setExpandedZones(prev => 
          prev.includes(currentLocation.zoneId) 
            ? prev 
            : [...prev, currentLocation.zoneId]
        )
      }
    }
  }, [open, currentLocation])

  const toggleWarehouse = (warehouseId: string) => {
    setExpandedWarehouses(prev => 
      prev.includes(warehouseId) 
        ? prev.filter(id => id !== warehouseId)
        : [...prev, warehouseId]
    )
  }

  const toggleZone = (zoneId: string) => {
    setExpandedZones(prev => 
      prev.includes(zoneId) 
        ? prev.filter(id => id !== zoneId)
        : [...prev, zoneId]
    )
  }

  const handleWarehouseSelect = (warehouseId: string) => {
    setSelectedWarehouse(warehouseId)
    setSelectedZone("")
    setSelectedBin("")
    if (!expandedWarehouses.includes(warehouseId)) {
      setExpandedWarehouses(prev => [...prev, warehouseId])
    }
  }

  const handleZoneSelect = (zoneId: string) => {
    // Find the warehouse that contains this zone
    const parentWarehouse = locationHierarchy.find(warehouse => 
      warehouse.zones.some(zone => zone.id === zoneId)
    )
    
    if (parentWarehouse) {
      setSelectedWarehouse(parentWarehouse.id)
      if (!expandedWarehouses.includes(parentWarehouse.id)) {
        setExpandedWarehouses(prev => [...prev, parentWarehouse.id])
      }
    }
    
    setSelectedZone(zoneId)
    setSelectedBin("")
    if (!expandedZones.includes(zoneId)) {
      setExpandedZones(prev => [...prev, zoneId])
    }
  }

  const handleBinSelect = (binId: string) => {
    // Find the zone and warehouse that contain this bin
    let parentWarehouse = null
    let parentZone = null
    
    for (const warehouse of locationHierarchy) {
      for (const zone of warehouse.zones) {
        if (zone.bins.some(bin => bin.id === binId)) {
          parentWarehouse = warehouse
          parentZone = zone
          break
        }
      }
      if (parentWarehouse) break
    }
    
    if (parentWarehouse && parentZone) {
      setSelectedWarehouse(parentWarehouse.id)
      setSelectedZone(parentZone.id)
      
      // Auto-expand parent containers
      if (!expandedWarehouses.includes(parentWarehouse.id)) {
        setExpandedWarehouses(prev => [...prev, parentWarehouse.id])
      }
      if (!expandedZones.includes(parentZone.id)) {
        setExpandedZones(prev => [...prev, parentZone.id])
      }
    }
    
    setSelectedBin(binId)
  }

  const handleConfirm = () => {
    if (selectedWarehouse && selectedZone && selectedBin) {
      onLocationSelect(selectedWarehouse, selectedZone, selectedBin)
      // Reset state after successful selection
      setSelectedWarehouse("")
      setSelectedZone("")
      setSelectedBin("")
      setExpandedWarehouses([])
      setExpandedZones([])
      onOpenChange(false)
    }
  }

  const handleCancel = () => {
    // Reset all state to clean slate
    setSelectedWarehouse("")
    setSelectedZone("")
    setSelectedBin("")
    setExpandedWarehouses([])
    setExpandedZones([])
    onOpenChange(false)
  }

  const handleDialogClose = (open: boolean) => {
    if (!open) {
      // Clean up state when dialog is closed
      setSelectedWarehouse("")
      setSelectedZone("")
      setSelectedBin("")
      setExpandedWarehouses([])
      setExpandedZones([])
    }
    onOpenChange(open)
  }

  const getLocationPath = () => {
    if (!selectedWarehouse) return "No location selected"
    
    const warehouse = locationHierarchy.find(w => w.id === selectedWarehouse)
    const zone = warehouse?.zones.find(z => z.id === selectedZone)
    const bin = zone?.bins.find(b => b.id === selectedBin)
    
    let path = warehouse?.name || ""
    if (zone) path += ` → ${zone.name}`
    if (bin) path += ` → ${bin.name}`
    
    return path
  }

  return (
    <Dialog open={open} onOpenChange={handleDialogClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Select Location</DialogTitle>
          <DialogDescription>
            Choose a warehouse, zone, and bin for this item mapping.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Current Selection Display */}
          <div className="p-3 bg-muted rounded-lg">
            <div className="text-sm font-medium mb-1">Selected Location:</div>
            <div className="text-sm text-muted-foreground">{getLocationPath()}</div>
          </div>

          {/* Hierarchical Location Tree */}
          <div className="space-y-2 max-h-96 overflow-y-auto border rounded-lg p-4">
            {locationHierarchy.map((warehouse) => (
              <div key={warehouse.id} className="space-y-2">
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleWarehouse(warehouse.id)}
                    className="p-1 h-6 w-6"
                  >
                    {expandedWarehouses.includes(warehouse.id) ? (
                      <ChevronDown className="h-3 w-3" />
                    ) : (
                      <ChevronRight className="h-3 w-3" />
                    )}
                  </Button>
                  <Building className="h-4 w-4 text-blue-600" />
                  <Button
                    variant={selectedWarehouse === warehouse.id ? "default" : "ghost"}
                    size="sm"
                    onClick={() => handleWarehouseSelect(warehouse.id)}
                    className={`justify-start h-8 ${
                      selectedWarehouse === warehouse.id
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted"
                    }`}
                  >
                    {warehouse.name}
                  </Button>
                </div>

                {expandedWarehouses.includes(warehouse.id) && (
                  <div className="ml-8 space-y-2">
                    {warehouse.zones.map((zone) => (
                      <div key={zone.id} className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleZone(zone.id)}
                            className="p-1 h-6 w-6"
                          >
                            {expandedZones.includes(zone.id) ? (
                              <ChevronDown className="h-3 w-3" />
                            ) : (
                              <ChevronRight className="h-3 w-3" />
                            )}
                          </Button>
                          <Grid3X3 className="h-4 w-4 text-green-600" />
                          <Button
                            variant={selectedZone === zone.id ? "default" : "ghost"}
                            size="sm"
                            onClick={() => handleZoneSelect(zone.id)}
                            className={`justify-start h-8 ${
                              selectedZone === zone.id
                                ? "bg-primary text-primary-foreground"
                                : "hover:bg-muted"
                            }`}
                          >
                            {zone.name}
                          </Button>
                        </div>

                        {expandedZones.includes(zone.id) && (
                          <div className="ml-8 space-y-1">
                            {zone.bins.map((bin) => (
                              <div key={bin.id} className="flex items-center gap-2">
                                <div className="w-6" /> {/* Spacer for alignment */}
                                <Archive className="h-4 w-4 text-orange-600" />
                                <Button
                                  variant={selectedBin === bin.id ? "default" : "ghost"}
                                  size="sm"
                                  onClick={() => handleBinSelect(bin.id)}
                                  className={`justify-start h-8 ${
                                    selectedBin === bin.id
                                      ? "bg-primary text-primary-foreground"
                                      : "hover:bg-muted"
                                  }`}
                                >
                                  {bin.name}
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button 
            onClick={handleConfirm}
            disabled={!selectedWarehouse || !selectedZone || !selectedBin}
          >
            Assign Location
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function ItemLocationTableLayout({ filters, selectedItems, onSelectionChange }: TableLayoutProps) {
  const [editingCell, setEditingCell] = useState<string | null>(null)
  const [showLocationPicker, setShowLocationPicker] = useState(false)
  const [currentEditingItem, setCurrentEditingItem] = useState<string | null>(null)
  const { toast } = useToast()

  // Get location details by ID
  const getLocationDetails = (warehouseId: string, zoneId: string, binId: string) => {
    const warehouse = locationHierarchy.find(w => w.id === warehouseId)
    const zone = warehouse?.zones.find(z => z.id === zoneId)
    const bin = zone?.bins.find(b => b.id === binId)
    
    return {
      warehouse: warehouse?.name || "",
      zone: zone?.name || "",
      bin: bin?.name || "",
      warehouseName: warehouse?.name || "",
      zoneName: zone?.name || "",
      binName: bin?.name || ""
    }
  }

  // Initialize itemsWithLocations as state
  const [itemsWithLocations, setItemsWithLocations] = useState(() => {
    return mockItems.map(item => {
      const mapping = mockItemLocationMappings.find(m => m.itemId === item.id)
      if (mapping) {
        const locationDetails = getLocationDetails(mapping.warehouseId, mapping.zoneId, mapping.binId)
        return {
          ...item,
          mappingId: mapping.id,
          warehouseId: mapping.warehouseId,
          zoneId: mapping.zoneId,
          binId: mapping.binId,
          quantity: mapping.quantity,
          status: mapping.status,
          lastUpdated: mapping.lastUpdated,
          ...locationDetails
        }
      }
      return {
        ...item,
        mappingId: null,
        warehouseId: "",
        zoneId: "",
        binId: "",
        quantity: 0,
        status: "unmapped",
        lastUpdated: "",
        warehouse: "",
        zone: "",
        bin: "",
        warehouseName: "",
        zoneName: "",
        binName: ""
      }
    })
  })

  const handleLocationUpdate = (itemId: string, field: string, value: string) => {
    toast({
      title: "Location Updated",
      description: `${field} updated for item ${itemId}`,
    })
    setEditingCell(null)
  }

  const handleLocationSelect = (warehouseId: string, zoneId: string, binId: string) => {
    if (currentEditingItem) {
      const locationDetails = getLocationDetails(warehouseId, zoneId, binId)
      
      // Update the itemsWithLocations state
      setItemsWithLocations(prevItems => 
        prevItems.map(item => 
          item.id === currentEditingItem 
            ? {
                ...item,
                warehouseId,
                zoneId,
                binId,
                warehouseName: locationDetails.warehouseName,
                zoneName: locationDetails.zoneName,
                binName: locationDetails.binName,
                status: 'mapped',
                lastUpdated: new Date().toLocaleDateString('en-GB')
              }
            : item
        )
      )
      
      toast({
        title: "Location Assigned",
        description: `Item mapped to ${locationDetails.warehouseName} → ${locationDetails.zoneName} → ${locationDetails.binName}`,
      })
      setCurrentEditingItem(null)
    }
  }

  const openLocationPicker = (itemId: string) => {
    setCurrentEditingItem(itemId)
    setShowLocationPicker(true)
  }

  const closeLocationPicker = (open?: boolean) => {
    if (open === false || open === undefined) {
      setShowLocationPicker(false)
      setCurrentEditingItem(null)
    } else if (open === true) {
      setShowLocationPicker(true)
    }
  }

  const getCurrentItemLocation = () => {
    if (!currentEditingItem) return undefined
    const item = itemsWithLocations.find(i => i.id === currentEditingItem)
    return {
      warehouseId: item?.warehouseId || "",
      zoneId: item?.zoneId || "",
      binId: item?.binId || ""
    }
  }

  const handleSelectItem = (itemId: string, checked: boolean) => {
    if (checked) {
      onSelectionChange([...selectedItems, itemId])
    } else {
      onSelectionChange(selectedItems.filter((id) => id !== itemId))
    }
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      onSelectionChange(itemsWithLocations.map((item) => item.id))
    } else {
      onSelectionChange([])
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "mapped":
        return (
          <Badge variant="outline" className="text-green-600 border-green-600">
            Mapped
          </Badge>
        )
      case "unmapped":
        return (
          <Badge variant="outline" className="text-red-600 border-red-600">
            Unmapped
          </Badge>
        )
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox 
                  checked={selectedItems.length === itemsWithLocations.length} 
                  onCheckedChange={handleSelectAll} 
                />
              </TableHead>
              <TableHead>Item Details</TableHead>
              <TableHead>Warehouse</TableHead>
              <TableHead>Zone</TableHead>
              <TableHead>Bin</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead className="w-12">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {itemsWithLocations.map((item) => (
              <TableRow key={item.id} className="group">
                <TableCell>
                    <Checkbox
                      checked={selectedItems.includes(item.id)}
                      onCheckedChange={(checked) => handleSelectItem(item.id, checked as boolean)}
                    />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-muted-foreground text-sm">{item.sku}</div>
                        <Badge variant="secondary" className="text-xs">
                          {item.category}
                        </Badge>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    {item.warehouseName || <span className="text-muted-foreground italic">Not assigned</span>}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    {item.zoneName || <span className="text-muted-foreground italic">Not assigned</span>}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    {item.binName || <span className="text-muted-foreground italic">Not assigned</span>}
                  </div>
                </TableCell>
                <TableCell>
                  {editingCell === `${item.id}-quantity` ? (
                    <Input
                      type="number"
                      defaultValue={item.quantity.toString()}
                      onBlur={(e) => {
                        handleLocationUpdate(item.id, "quantity", e.target.value)
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === "Escape") {
                          setEditingCell(null)
                        }
                      }}
                      autoFocus
                      className="h-8 w-20"
                    />
                  ) : (
                    <Button
                      variant="ghost"
                      className="h-8 px-2 justify-start font-normal"
                      onClick={() => setEditingCell(`${item.id}-quantity`)}
                    >
                      {item.quantity || <span className="text-muted-foreground italic">0</span>}
                      <Edit3 className="h-3 w-3 ml-2 opacity-0 group-hover:opacity-100" />
                    </Button>
                  )}
                </TableCell>
                <TableCell>{getStatusBadge(item.status)}</TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {item.lastUpdated || "Not updated"}
                </TableCell>
                <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => openLocationPicker(item.id)}>
                          <MapPin className="h-4 w-4 mr-2" />
                        {item.warehouseId ? "Edit Location" : "Assign Location"}
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Remove Mapping
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <HierarchicalLocationPicker
        open={showLocationPicker}
        onOpenChange={closeLocationPicker}
        onLocationSelect={handleLocationSelect}
        currentLocation={getCurrentItemLocation()}
      />
    </div>
  )
}
