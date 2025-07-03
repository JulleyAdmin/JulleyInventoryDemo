"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { toast } from "@/components/ui/use-toast"
import {
  Search,
  Plus,
  Edit,
  Trash2,
  ChevronRight,
  ChevronDown,
  Warehouse,
  Grid3X3,
  Archive,
  Download,
  QrCode,
  Clock,
  AlertCircle,
  MapPin,
  ArrowLeft,
  FolderOpen,
  Info,
} from "lucide-react"

// Update the initialLocations array to reflect drone manufacturing warehouses
const initialLocations = [
  {
    id: "MAW",
    name: "Main Assembly Warehouse",
    code: "MAW",
    type: "Warehouse",
    status: "Active",
    capacity: 15000,
    utilizationPercentage: 78,
    lastUpdated: "2023-05-15",
    isEmpty: false,
    children: [
      {
        id: "MAW-Z001",
        name: "Zone A - Electronics Assembly",
        code: "Z001",
        type: "Storage",
        status: "Active",
        capacity: 5000,
        utilizationPercentage: 85,
        lastUpdated: "2023-06-10",
        isEmpty: false,
        children: [
          {
            id: "MAW-Z001-B001",
            name: "Flight Controller Rack",
            code: "B001",
            type: "Storage",
            status: "Active",
            capacity: 800,
            utilizationPercentage: 90,
            lastUpdated: "2023-07-05",
            isEmpty: false,
            lastActivity: "2023-08-15 - Stock Receipt: 30 units of Flight Controller X500 Pro",
            hasBarcode: true,
          },
          {
            id: "MAW-Z001-B002",
            name: "GPS Module Rack",
            code: "B002",
            type: "Storage",
            status: "Active",
            capacity: 600,
            utilizationPercentage: 75,
            lastUpdated: "2023-07-08",
            isEmpty: false,
            lastActivity: "2023-08-10 - Stock Issue: 15 units of GPS Module M8N",
            hasBarcode: true,
          },
          {
            id: "MAW-Z001-B003",
            name: "ESC Storage Rack",
            code: "B003",
            type: "Storage",
            status: "Active",
            capacity: 700,
            utilizationPercentage: 80,
            lastUpdated: "2023-07-12",
            isEmpty: false,
            lastActivity: "2023-08-05 - Stock Receipt: 50 units of ESC 40A",
            hasBarcode: true,
          },
        ],
      },
      {
        id: "MAW-Z002",
        name: "Zone B - Propulsion Components",
        code: "Z002",
        type: "Storage",
        status: "Active",
        capacity: 4000,
        utilizationPercentage: 65,
        lastUpdated: "2023-06-15",
        isEmpty: false,
        children: [
          {
            id: "MAW-Z002-B001",
            name: "Propeller Storage",
            code: "B001",
            type: "Storage",
            status: "Active",
            capacity: 1000,
            utilizationPercentage: 60,
            lastUpdated: "2023-07-20",
            isEmpty: false,
            lastActivity: "2023-08-18 - Stock Receipt: 50 sets of Carbon Fiber Propeller Set 9450",
            hasBarcode: true,
          },
          {
            id: "MAW-Z002-B002",
            name: "Motor Storage",
            code: "B002",
            type: "Storage",
            status: "Active",
            capacity: 1200,
            utilizationPercentage: 70,
            lastUpdated: "2023-07-22",
            isEmpty: false,
            lastActivity: "2023-08-01 - Stock Receipt: 80 units of Brushless Motor 2306 2400KV",
            hasBarcode: true,
          },
        ],
      },
      {
        id: "MAW-Z003",
        name: "Zone C - Power Systems",
        code: "Z003",
        type: "Storage",
        status: "Active",
        capacity: 3000,
        utilizationPercentage: 75,
        lastUpdated: "2023-06-20",
        isEmpty: false,
        children: [
          {
            id: "MAW-Z003-B001",
            name: "Battery Storage",
            code: "B001",
            type: "Storage",
            status: "Active",
            capacity: 1500,
            utilizationPercentage: 80,
            lastUpdated: "2023-07-25",
            isEmpty: false,
            lastActivity: "2023-08-20 - Stock Receipt: 40 units of LiPo Battery 4S 5200mAh",
            hasBarcode: true,
          },
          {
            id: "MAW-Z003-B002",
            name: "Power Distribution Boards",
            code: "B002",
            type: "Storage",
            status: "Active",
            capacity: 800,
            utilizationPercentage: 65,
            lastUpdated: "2023-07-28",
            isEmpty: false,
            lastActivity: "2023-08-22 - Stock Issue: 15 units of Power Distribution Board",
            hasBarcode: true,
          },
        ],
      },
    ],
  },
  {
    id: "QHZ",
    name: "QA Hold Zone",
    code: "QHZ",
    type: "Warehouse",
    status: "Active",
    capacity: 5000,
    utilizationPercentage: 40,
    lastUpdated: "2023-06-20",
    isEmpty: false,
    children: [
      {
        id: "QHZ-Z001",
        name: "Zone A - Inspection Area",
        code: "Z001",
        type: "QA Hold",
        status: "Active",
        capacity: 2000,
        utilizationPercentage: 45,
        lastUpdated: "2023-07-05",
        isEmpty: false,
        children: [
          {
            id: "QHZ-Z001-B001",
            name: "Electronics QA Bay",
            code: "B001",
            type: "QA Hold",
            status: "Active",
            capacity: 800,
            utilizationPercentage: 50,
            lastUpdated: "2023-08-01",
            isEmpty: false,
            lastActivity: "2023-08-20 - QA Check: 5 units of Flight Controller X500 Pro",
            hasBarcode: true,
          },
          {
            id: "QHZ-Z001-B002",
            name: "Camera Systems QA",
            code: "B002",
            type: "QA Hold",
            status: "Active",
            capacity: 600,
            utilizationPercentage: 40,
            lastUpdated: "2023-08-05",
            isEmpty: false,
            lastActivity: "2023-08-15 - QA Check: 10 units of 4K Camera Gimbal System",
            hasBarcode: true,
          },
        ],
      },
      {
        id: "QHZ-Z002",
        name: "Zone B - Battery Testing",
        code: "Z002",
        type: "QA Hold",
        status: "Active",
        capacity: 1500,
        utilizationPercentage: 35,
        lastUpdated: "2023-07-10",
        isEmpty: false,
        children: [
          {
            id: "QHZ-Z002-B001",
            name: "Battery Test Station",
            code: "B001",
            type: "QA Hold",
            status: "Active",
            capacity: 800,
            utilizationPercentage: 40,
            lastUpdated: "2023-08-05",
            isEmpty: false,
            lastActivity: "2023-08-15 - QA Check: 8 units of LiPo Battery 4S 5200mAh",
            hasBarcode: true,
          },
          {
            id: "QHZ-Z002-B002",
            name: "Discharge Test Area",
            code: "B002",
            type: "QA Hold",
            status: "Active",
            capacity: 400,
            utilizationPercentage: 25,
            lastUpdated: "2023-08-10",
            isEmpty: false,
            lastActivity: "2023-08-10 - Battery Discharge Testing",
            hasBarcode: true,
          },
        ],
      },
    ],
  },
  {
    id: "FDP",
    name: "Field Depot",
    code: "FDP",
    type: "Warehouse",
    status: "Active",
    capacity: 8000,
    utilizationPercentage: 30,
    lastUpdated: "2023-06-25",
    isEmpty: false,
    children: [
      {
        id: "FDP-Z001",
        name: "Zone A - Spare Parts",
        code: "Z001",
        type: "Storage",
        status: "Active",
        capacity: 3000,
        utilizationPercentage: 40,
        lastUpdated: "2023-07-15",
        isEmpty: false,
        children: [
          {
            id: "FDP-Z001-B001",
            name: "Propeller Storage",
            code: "B001",
            type: "Storage",
            status: "Active",
            capacity: 600,
            utilizationPercentage: 45,
            lastUpdated: "2023-08-01",
            isEmpty: false,
            lastActivity: "2023-08-20 - Stock Receipt: 15 sets of Carbon Fiber Propeller Set 9450",
            hasBarcode: true,
          },
          {
            id: "FDP-Z001-B002",
            name: "GPS Module Storage",
            code: "B002",
            type: "Storage",
            status: "Active",
            capacity: 500,
            utilizationPercentage: 35,
            lastUpdated: "2023-08-05",
            isEmpty: false,
            lastActivity: "2023-08-15 - Stock Receipt: 12 units of GPS Module M8N",
            hasBarcode: true,
          },
        ],
      },
      {
        id: "FDP-Z002",
        name: "Zone B - Field Repair Kits",
        code: "Z002",
        type: "Storage",
        status: "Active",
        capacity: 2000,
        utilizationPercentage: 25,
        lastUpdated: "2023-07-20",
        isEmpty: false,
        children: [
          {
            id: "FDP-Z002-B001",
            name: "Transmitter Storage",
            code: "B001",
            type: "Storage",
            status: "Active",
            capacity: 400,
            utilizationPercentage: 50,
            lastUpdated: "2023-08-10",
            isEmpty: false,
            lastActivity: "2023-08-20 - Stock Receipt: 20 units of 5.8GHz Video Transmitter 600mW",
            hasBarcode: true,
          },
          {
            id: "FDP-Z002-B002",
            name: "Emergency Repair Kits",
            code: "B002",
            type: "Storage",
            status: "Active",
            capacity: 600,
            utilizationPercentage: 15,
            lastUpdated: "2023-08-15",
            isEmpty: false,
            lastActivity: "2023-08-15 - Kit Assembly: 10 Field Repair Kits prepared",
            hasBarcode: true,
          },
        ],
      },
    ],
  },
]

// Location types for dropdown
const locationTypes = ["Warehouse", "Storage", "Dispatch", "Receiving", "QA Hold", "Returns", "Hazardous"]

export default function LocationMasterPage() {
  const [locations, setLocations] = useState(initialLocations)
  const [expandedNodes, setExpandedNodes] = useState<string[]>([])
  const [selectedNode, setSelectedNode] = useState<any>(null)
  const [navigationHistory, setNavigationHistory] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")

  // New state to track if we're viewing bins of a zone
  const [viewingBinsOf, setViewingBinsOf] = useState<string | null>(null)

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [newNodeLevel, setNewNodeLevel] = useState<"warehouse" | "zone" | "bin">("warehouse")
  const [newNodeParent, setNewNodeParent] = useState<any>(null)

  // Set first warehouse as selected by default
  useEffect(() => {
    if (locations.length > 0 && !selectedNode) {
      setSelectedNode(locations[0])
    }
  }, [locations, selectedNode])

  // Toggle node expansion
  const toggleNodeExpansion = (nodeId: string) => {
    setExpandedNodes((prev) => (prev.includes(nodeId) ? prev.filter((id) => id !== nodeId) : [...prev, nodeId]))
  }

  // Select a node and update navigation history
  const selectNode = (node: any, addToHistory = true) => {
    if (addToHistory && selectedNode) {
      setNavigationHistory((prev) => [...prev, selectedNode])
    }
    setSelectedNode(node)

    // Always clear viewingBinsOf when selecting a node
    // This ensures that selecting a zone doesn't automatically show its bins
    setViewingBinsOf(null)
  }

  // Navigate to bins of a zone
  const navigateToBins = (zone: any) => {
    selectNode(zone)
    setViewingBinsOf(zone.id)
  }

  // Navigate back to previous node
  const navigateBack = () => {
    if (navigationHistory.length > 0) {
      const previousNode = navigationHistory[navigationHistory.length - 1]
      setSelectedNode(previousNode)
      setNavigationHistory((prev) => prev.slice(0, -1))
      setViewingBinsOf(null)
    }
  }

  // Find parent node
  const findParentNode = (nodeId: string): any => {
    // For warehouse nodes, there is no parent
    if (!nodeId.includes("-")) return null

    // For zone nodes, parent is the warehouse
    if (nodeId.includes("-Z") && !nodeId.includes("-B")) {
      const warehouseId = nodeId.split("-Z")[0]
      return locations.find((wh) => wh.id === warehouseId)
    }

    // For bin nodes, parent is the zone
    if (nodeId.includes("-B")) {
      const zoneId = nodeId.split("-B")[0]
      for (const warehouse of locations) {
        for (const zone of warehouse.children) {
          if (zone.id === zoneId) {
            return zone
          }
        }
      }
    }

    return null
  }

  // Navigate to parent node
  const navigateToParent = () => {
    if (selectedNode) {
      const parentNode = findParentNode(selectedNode.id)
      if (parentNode) {
        selectNode(parentNode)
        setViewingBinsOf(null)
      }
    }
  }

  // Filter locations based on search term, status, and type
  const filterLocations = (nodes: any[], searchTerm: string, statusFilter: string, typeFilter: string): any[] => {
    return nodes
      .filter((node) => {
        // Check if this node matches the filters
        const matchesSearch =
          node.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          node.code.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesStatus = statusFilter === "all" || node.status.toLowerCase() === statusFilter.toLowerCase()
        const matchesType = typeFilter === "all" || node.type.toLowerCase() === typeFilter.toLowerCase()

        // If this node has children, recursively filter them
        let filteredChildren: any[] = []
        if (node.children && node.children.length > 0) {
          filteredChildren = filterLocations(node.children, searchTerm, statusFilter, typeFilter)
        }

        // Include this node if it matches the filters or has matching children
        return (matchesSearch && matchesStatus && matchesType) || filteredChildren.length > 0
      })
      .map((node) => {
        // If this node has children, include only the filtered children
        if (node.children && node.children.length > 0) {
          return {
            ...node,
            children: filterLocations(node.children, searchTerm, statusFilter, typeFilter),
          }
        }
        return node
      })
  }

  const filteredLocations = filterLocations(locations, searchTerm, statusFilter, typeFilter)

  // Render tree node
  const renderTreeNode = (node: any, level = 0) => {
    const isExpanded = expandedNodes.includes(node.id)
    const isSelected = selectedNode && selectedNode.id === node.id
    const hasChildren = node.children && node.children.length > 0

    let icon
    if (level === 0) icon = <Warehouse className="h-4 w-4" />
    else if (level === 1) icon = <Grid3X3 className="h-4 w-4" />
    else icon = <Archive className="h-4 w-4" />

    return (
      <div key={node.id}>
        <div
          className={`flex items-center py-1 px-2 rounded-md cursor-pointer ${
            isSelected ? "bg-primary/10 text-primary" : "hover:bg-muted"
          }`}
          style={{ paddingLeft: `${level * 12 + 8}px` }}
        >
          {/* Expand/Collapse button */}
          <div className="flex items-center">
            {hasChildren ? (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      className="mr-1 p-1 rounded-sm hover:bg-muted-foreground/20"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleNodeExpansion(node.id)
                      }}
                    >
                      {isExpanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    {isExpanded ? "Collapse" : "Expand"} {level === 0 ? "zones" : "bins"}
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            ) : (
              <div className="w-5" />
            )}
          </div>

          {/* Node content */}
          <div className="flex items-center gap-2 flex-1" onClick={() => selectNode(node)}>
            {icon}
            <span className="text-sm truncate">{node.name}</span>
          </div>

          {/* Status badges */}
          <div className="flex items-center gap-1">
            {node.isEmpty ? (
              <Badge variant="outline" className="text-xs">
                Empty
              </Badge>
            ) : (
              <Badge variant="secondary" className="text-xs">
                In Use
              </Badge>
            )}
            {node.status === "Inactive" && (
              <Badge variant="destructive" className="text-xs">
                Inactive
              </Badge>
            )}
          </div>

          {/* Dedicated column for folder icon - only for zones */}
          {level === 1 && hasChildren && (
            <div className="ml-2">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 p-0 ml-1"
                      onClick={(e) => {
                        e.stopPropagation()
                        navigateToBins(node)
                        if (!isExpanded) {
                          toggleNodeExpansion(node.id)
                        }
                      }}
                    >
                      <FolderOpen className="h-4 w-4 text-amber-500" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="right">View zone details and bins</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          )}
        </div>
        {isExpanded && hasChildren && <div>{node.children.map((child: any) => renderTreeNode(child, level + 1))}</div>}
      </div>
    )
  }

  // Handle add location
  const handleAddLocation = (level: "warehouse" | "zone" | "bin", parent?: any) => {
    setNewNodeLevel(level)
    setNewNodeParent(parent || null)
    setIsAddDialogOpen(true)
  }

  // Handle edit location
  const handleEditLocation = () => {
    if (selectedNode) {
      setIsEditDialogOpen(true)
    }
  }

  // Handle delete location
  const handleDeleteLocation = () => {
    if (selectedNode) {
      setIsDeleteDialogOpen(true)
    }
  }

  // Generate code based on prefix logic
  const generateCode = (level: "warehouse" | "zone" | "bin", parent?: any) => {
    if (level === "warehouse") {
      // Find the highest warehouse number and increment
      const highestCode = Math.max(...locations.map((wh) => Number.parseInt(wh.code.replace("WH", ""), 10) || 0))
      return `WH${String(highestCode + 1).padStart(3, "0")}`
    } else if (level === "zone" && parent) {
      // Find the highest zone number for this warehouse and increment
      const highestCode = Math.max(
        ...parent.children.map((zone: any) => Number.parseInt(zone.code.replace("Z", ""), 10) || 0),
        0,
      )
      return `Z${String(highestCode + 1).padStart(3, "0")}`
    } else if (level === "bin" && parent) {
      // Find the highest bin number for this zone and increment
      const highestCode = Math.max(
        ...parent.children.map((bin: any) => Number.parseInt(bin.code.replace("B", ""), 10) || 0),
        0,
      )
      return `B${String(highestCode + 1).padStart(3, "0")}`
    }
    return ""
  }

  // Save new location
  const saveNewLocation = () => {
    // In a real app, this would save to the database
    // For this demo, we'll just close the dialog and show a toast
    setIsAddDialogOpen(false)
    toast({
      title: "Location created",
      description: "The new location has been created successfully.",
    })
  }

  // Update location
  const updateLocation = () => {
    // In a real app, this would update the database
    // For this demo, we'll just close the dialog and show a toast
    setIsEditDialogOpen(false)
    toast({
      title: "Location updated",
      description: "The location has been updated successfully.",
    })
  }

  // Delete location
  const deleteLocation = () => {
    // In a real app, this would delete from the database
    // For this demo, we'll just close the dialog and show a toast
    setIsDeleteDialogOpen(false)
    toast({
      title: "Location deleted",
      description: "The location has been deleted successfully.",
    })
  }

  // Export location hierarchy
  const exportLocations = () => {
    // In a real app, this would generate an Excel file
    // For this demo, we'll just show a toast
    toast({
      title: "Export started",
      description: "The location hierarchy is being exported to Excel.",
    })
  }

  // Get breadcrumb path for current node
  const getBreadcrumbPath = () => {
    if (!selectedNode) return []

    if (!selectedNode.id.includes("-")) {
      return [{ id: selectedNode.id, name: selectedNode.name }]
    }

    if (selectedNode.id.includes("-Z") && !selectedNode.id.includes("-B")) {
      const warehouseId = selectedNode.id.split("-Z")[0]
      const warehouse = locations.find((wh) => wh.id === warehouseId)
      return [
        { id: warehouse?.id || "", name: warehouse?.name || "" },
        { id: selectedNode.id, name: selectedNode.name },
      ]
    }

    if (selectedNode.id.includes("-B")) {
      const parts = selectedNode.id.split("-B")
      const zoneId = parts[0]
      const warehouseId = zoneId.split("-Z")[0]

      const warehouse = locations.find((wh) => wh.id === warehouseId)
      let zone = null

      if (warehouse) {
        zone = warehouse.children.find((z: any) => z.id === zoneId)
      }

      return [
        { id: warehouse?.id || "", name: warehouse?.name || "" },
        { id: zone?.id || "", name: zone?.name || "" },
        { id: selectedNode.id, name: selectedNode.name },
      ]
    }

    return []
  }

  const breadcrumbs = getBreadcrumbPath()

  // Check if we should show bins based on the viewingBinsOf state
  const shouldShowBins = (node: any) => {
    return viewingBinsOf === node.id && node.children && node.children.length > 0
  }

  return (
    <div className="container mx-auto py-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Location Master</h1>
          <p className="text-muted-foreground">Manage warehouse hierarchy with zones and bins</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportLocations}>
            <Download className="mr-2 h-4 w-4" />
            Export Hierarchy
          </Button>
          <Button onClick={() => handleAddLocation("warehouse")}>
            <Plus className="mr-2 h-4 w-4" />
            Add Warehouse
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left panel - Tree view */}
        <Card className="md:col-span-1">
          <CardContent className="p-4">
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search locations..."
                  className="pl-8 w-full"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[130px] h-8 text-xs">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>

              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[130px] h-8 text-xs">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {locationTypes.map((type) => (
                    <SelectItem key={type} value={type.toLowerCase()}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Legend for icons */}
            <div className="mb-4 p-2 bg-muted/50 rounded-md">
              <p className="text-xs font-medium mb-1">Legend:</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-1">
                  <Warehouse className="h-3 w-3" />
                  <span className="text-xs">Warehouse</span>
                </div>
                <div className="flex items-center gap-1">
                  <Grid3X3 className="h-3 w-3" />
                  <span className="text-xs">Zone</span>
                </div>
                <div className="flex items-center gap-1">
                  <Archive className="h-3 w-3" />
                  <span className="text-xs">Bin/Rack</span>
                </div>
                <div className="flex items-center gap-1">
                  <FolderOpen className="h-3 w-3 text-amber-500" />
                  <span className="text-xs">View Bins</span>
                </div>
              </div>
            </div>

            <ScrollArea className="h-[calc(100vh-380px)]">
              {filteredLocations.length > 0 ? (
                filteredLocations.map((node) => renderTreeNode(node))
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <AlertCircle className="h-8 w-8 text-muted-foreground mb-2" />
                  <p className="text-muted-foreground">No locations found</p>
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Right panel - Selected node details */}
        <Card className="md:col-span-2">
          <CardContent className="p-6">
            {selectedNode ? (
              <div>
                {/* Breadcrumb navigation */}
                {breadcrumbs.length > 1 && (
                  <div className="flex items-center gap-1 mb-4 text-sm text-muted-foreground">
                    {breadcrumbs.map((crumb, index) => (
                      <div key={crumb.id} className="flex items-center">
                        {index > 0 && <ChevronRight className="h-3 w-3 mx-1" />}
                        <button
                          className={`hover:text-foreground ${
                            index === breadcrumbs.length - 1 ? "font-medium text-foreground" : ""
                          }`}
                          onClick={() => {
                            if (index < breadcrumbs.length - 1) {
                              // Find the node by ID
                              let targetNode = null

                              if (!crumb.id.includes("-")) {
                                // Warehouse level
                                targetNode = locations.find((wh) => wh.id === crumb.id)
                              } else if (crumb.id.includes("-Z") && !crumb.id.includes("-B")) {
                                // Zone level
                                const warehouseId = crumb.id.split("-Z")[0]
                                const warehouse = locations.find((wh) => wh.id === warehouseId)
                                if (warehouse) {
                                  targetNode = warehouse.children.find((z: any) => z.id === crumb.id)
                                }
                              }

                              if (targetNode) {
                                selectNode(targetNode)
                              }
                            }
                          }}
                        >
                          {crumb.name}
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-2">
                    {selectedNode.id.includes("-") && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={navigateToParent}
                        className="h-8 w-8"
                        title="Go back to parent"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </Button>
                    )}
                    <div>
                      <h2 className="text-2xl font-bold">{selectedNode.name}</h2>
                      <p className="text-muted-foreground">
                        {selectedNode.id.includes("-Z") && !selectedNode.id.includes("-B")
                          ? "Zone"
                          : selectedNode.id.includes("-B")
                            ? "Bin/Rack"
                            : "Warehouse"}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {!selectedNode.id.includes("-B") && (
                      <Button
                        onClick={() => handleAddLocation(selectedNode.id.includes("-Z") ? "bin" : "zone", selectedNode)}
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Add {selectedNode.id.includes("-Z") ? "Bin" : "Zone"}
                      </Button>
                    )}
                    <Button variant="outline" onClick={handleEditLocation}>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                    <Button variant="destructive" onClick={handleDeleteLocation}>
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-1">Location Code</h3>
                      <p className="text-lg font-medium">{selectedNode.code}</p>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-1">Location Type</h3>
                      <Badge className="text-xs">{selectedNode.type}</Badge>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-1">Status</h3>
                      <Badge variant={selectedNode.status === "Active" ? "default" : "destructive"} className="text-xs">
                        {selectedNode.status}
                      </Badge>
                    </div>

                    {selectedNode.id.includes("-") && (
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground mb-1">Parent Location</h3>
                        <p className="text-sm">
                          {selectedNode.id.includes("-B")
                            ? selectedNode.id.split("-B")[0].replace("-Z", " → Zone ")
                            : selectedNode.id.split("-Z")[0]}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-1">Capacity</h3>
                      <p className="text-lg font-medium">{selectedNode.capacity.toLocaleString()} sq ft</p>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-1">Utilization</h3>
                      <div className="flex items-center gap-2">
                        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full ${
                              selectedNode.utilizationPercentage > 90
                                ? "bg-destructive"
                                : selectedNode.utilizationPercentage > 70
                                  ? "bg-amber-500"
                                  : "bg-primary"
                            }`}
                            style={{ width: `${selectedNode.utilizationPercentage}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{selectedNode.utilizationPercentage}%</span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-1">Last Updated</h3>
                      <p className="text-sm">{selectedNode.lastUpdated}</p>
                    </div>

                    {selectedNode.hasBarcode !== undefined && (
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground mb-1">Barcode/QR</h3>
                        {selectedNode.hasBarcode ? (
                          <div className="flex items-center gap-2">
                            <QrCode className="h-4 w-4 text-primary" />
                            <span className="text-sm">Assigned</span>
                          </div>
                        ) : (
                          <span className="text-sm text-muted-foreground">Not assigned</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {selectedNode.lastActivity && (
                  <div className="mt-6 p-3 bg-muted rounded-md">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <h3 className="text-sm font-medium">Last Activity</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">{selectedNode.lastActivity}</p>
                  </div>
                )}

                {/* Show children only if:
                    1. For a warehouse: Always show its zones
                    2. For a zone: Only show its bins if viewingBinsOf matches the zone's ID
                    3. For a bin: Never show children (bins don't have children)
                */}
                {selectedNode.children &&
                  selectedNode.children.length > 0 &&
                  (!selectedNode.id.includes("-Z") || shouldShowBins(selectedNode)) && (
                    <div className="mt-6">
                      <h3 className="text-sm font-medium mb-3">
                        {selectedNode.id.includes("-Z") ? "Bins/Racks" : "Zones/Sections"}
                      </h3>
                      <div className="rounded-md border">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b bg-muted/50">
                              <th className="py-2 px-4 text-left text-xs font-medium">Code</th>
                              <th className="py-2 px-4 text-left text-xs font-medium">Name</th>
                              <th className="py-2 px-4 text-left text-xs font-medium">Type</th>
                              <th className="py-2 px-4 text-left text-xs font-medium">Status</th>
                              <th className="py-2 px-4 text-left text-xs font-medium">Utilization</th>
                              {!selectedNode.id.includes("-Z") && (
                                <th className="py-2 px-4 text-center text-xs font-medium">Details</th>
                              )}
                            </tr>
                          </thead>
                          <tbody>
                            {selectedNode.children.map((child: any) => (
                              <tr key={child.id} className="border-b hover:bg-muted/50">
                                <td className="py-2 px-4 text-xs">{child.code}</td>
                                <td className="py-2 px-4 text-xs font-medium">{child.name}</td>
                                <td className="py-2 px-4 text-xs">{child.type}</td>
                                <td className="py-2 px-4 text-xs">
                                  <Badge
                                    variant={child.status === "Active" ? "default" : "destructive"}
                                    className="text-xs"
                                  >
                                    {child.status}
                                  </Badge>
                                </td>
                                <td className="py-2 px-4 text-xs">
                                  <div className="flex items-center gap-2">
                                    <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                                      <div
                                        className={`h-full ${
                                          child.utilizationPercentage > 90
                                            ? "bg-destructive"
                                            : child.utilizationPercentage > 70
                                              ? "bg-amber-500"
                                              : "bg-primary"
                                        }`}
                                        style={{ width: `${child.utilizationPercentage}%` }}
                                      />
                                    </div>
                                    <span>{child.utilizationPercentage}%</span>
                                  </div>
                                </td>
                                {!selectedNode.id.includes("-Z") && (
                                  <td className="py-2 px-4 text-xs text-center" onClick={(e) => e.stopPropagation()}>
                                    {child.children && child.children.length > 0 ? (
                                      <TooltipProvider>
                                        <Tooltip>
                                          <TooltipTrigger asChild>
                                            <Button
                                              variant="ghost"
                                              size="icon"
                                              className="h-7 w-7"
                                              onClick={(e) => {
                                                e.stopPropagation()
                                                navigateToBins(child)
                                              }}
                                            >
                                              <FolderOpen className="h-4 w-4 text-amber-500" />
                                            </Button>
                                          </TooltipTrigger>
                                          <TooltipContent>View zone details and bins</TooltipContent>
                                        </Tooltip>
                                      </TooltipProvider>
                                    ) : (
                                      <TooltipProvider>
                                        <Tooltip>
                                          <TooltipTrigger asChild>
                                            <div className="flex justify-center">
                                              <Info className="h-4 w-4 text-muted-foreground" />
                                            </div>
                                          </TooltipTrigger>
                                          <TooltipContent>No bins in this zone</TooltipContent>
                                        </Tooltip>
                                      </TooltipProvider>
                                    )}
                                  </td>
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <MapPin className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium">No location selected</h3>
                <p className="text-muted-foreground mt-1">Select a location from the tree to view details</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Add Location Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>
              Add New {newNodeLevel === "warehouse" ? "Warehouse" : newNodeLevel === "zone" ? "Zone" : "Bin/Rack"}
            </DialogTitle>
            <DialogDescription>
              Enter the details for the new location. All fields marked with * are required.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {newNodeParent && (
              <div className="space-y-2">
                <Label>Parent Location</Label>
                <Input value={newNodeParent.name} disabled />
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="locationCode">Location Code*</Label>
                <Input id="locationCode" defaultValue={generateCode(newNodeLevel, newNodeParent)} readOnly />
                <p className="text-xs text-muted-foreground">Auto-generated based on hierarchy</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="locationType">Location Type*</Label>
                <Select
                  defaultValue={
                    newNodeLevel === "warehouse" ? "Warehouse" : newNodeLevel === "zone" ? "Storage" : "Storage"
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {locationTypes
                      .filter((type) => (newNodeLevel === "warehouse" ? type === "Warehouse" : true))
                      .map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="locationName">Location Name*</Label>
              <Input id="locationName" placeholder="Enter location name" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input id="description" placeholder="Enter description" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="capacity">Capacity (sq ft)*</Label>
                <Input id="capacity" type="number" placeholder="Capacity" />
              </div>
              <div className="flex items-center space-x-2 pt-6">
                <Switch id="active" defaultChecked />
                <Label htmlFor="active">Active Location</Label>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Switch id="assignBarcode" defaultChecked />
              <Label htmlFor="assignBarcode">Assign Barcode/QR Code</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={saveNewLocation}>Save Location</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Location Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Location</DialogTitle>
            <DialogDescription>
              Update the details for this location. All fields marked with * are required.
            </DialogDescription>
          </DialogHeader>
          {selectedNode && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editLocationCode">Location Code*</Label>
                  <Input id="editLocationCode" defaultValue={selectedNode.code} readOnly />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editLocationType">Location Type*</Label>
                  <Select defaultValue={selectedNode.type}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {locationTypes
                        .filter((type) => (!selectedNode.id.includes("-") ? type === "Warehouse" : true))
                        .map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="editLocationName">Location Name*</Label>
                <Input id="editLocationName" defaultValue={selectedNode.name} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="editDescription">Description</Label>
                <Input id="editDescription" placeholder="Enter description" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editCapacity">Capacity (sq ft)*</Label>
                  <Input id="editCapacity" type="number" defaultValue={selectedNode.capacity} />
                </div>
                <div className="flex items-center space-x-2 pt-6">
                  <Switch id="editActive" defaultChecked={selectedNode.status === "Active"} />
                  <Label htmlFor="editActive">Active Location</Label>
                </div>
              </div>

              {selectedNode.hasBarcode !== undefined && (
                <div className="flex items-center space-x-2">
                  <Switch id="editAssignBarcode" defaultChecked={selectedNode.hasBarcode} />
                  <Label htmlFor="editAssignBarcode">Assign Barcode/QR Code</Label>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={updateLocation}>Update Location</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Location Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this location? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          {selectedNode && (
            <div className="py-4">
              <p className="mb-2">
                <strong>Location:</strong> {selectedNode.name}
              </p>
              <p className="mb-2">
                <strong>Code:</strong> {selectedNode.code}
              </p>
              {!selectedNode.isEmpty && (
                <div className="mt-4 p-3 bg-destructive/10 rounded-md border border-destructive/20">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-destructive" />
                    <p className="text-sm font-medium text-destructive">Warning</p>
                  </div>
                  <p className="text-sm mt-1">
                    This location is not empty. Deleting it will also remove all inventory items stored here.
                  </p>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={deleteLocation}>
              Delete Location
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
