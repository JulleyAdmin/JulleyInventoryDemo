"use client"

import { useState } from "react"
import { Clock, AlertCircle, CheckCircle, ChevronDown, FileText } from "lucide-react"
import { KanbanBoard } from "@/components/ui/kanban-board"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/ui/use-toast"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"

interface DiscrepancyViewProps {
  filters: {
    warehouse: string
    location: string
    binZone: string
    itemCategory: string
    dateRange: string
    status: string
    onlyMyTasks: boolean
  }
}

// Mock data for discrepancies
const mockDiscrepancies = {
  "discrepancy-found": [
    {
      id: "disc1",
      itemCode: "RM-1001",
      itemName: "Aluminum Sheet 2mm",
      location: "Rack A - Zone 1",
      systemQty: 250,
      countedQty: 245,
      uom: "Sheets",
      variance: -5,
      varianceSeverity: "low",
      reason: "",
      notes: "",
      timeline: [{ date: "2025-05-12T10:30:00", action: "Discrepancy found during cycle count", user: "John Doe" }],
    },
    {
      id: "disc2",
      itemCode: "FG-2001",
      itemName: "Finished Widget Type A",
      location: "Rack B - Zone 3",
      systemQty: 100,
      countedQty: 95,
      uom: "Units",
      variance: -5,
      varianceSeverity: "medium",
      reason: "",
      notes: "5 units damaged, removed from inventory",
      timeline: [{ date: "2025-05-12T11:15:00", action: "Discrepancy found during cycle count", user: "Jane Smith" }],
    },
  ],
  "under-review": [
    {
      id: "disc3",
      itemCode: "PK-3001",
      itemName: "Cardboard Box Small",
      location: "Rack C - Zone 2",
      systemQty: 1000,
      countedQty: 950,
      uom: "Pieces",
      variance: -50,
      varianceSeverity: "high",
      reason: "Damaged",
      notes: "Some boxes damaged by water",
      timeline: [
        { date: "2025-05-11T09:45:00", action: "Discrepancy found during cycle count", user: "Mike Johnson" },
        { date: "2025-05-11T14:20:00", action: "Moved to review", user: "Mike Johnson" },
      ],
    },
  ],
  resolved: [
    {
      id: "disc4",
      itemCode: "RM-1003",
      itemName: "Copper Wire 1mm",
      location: "Rack D - Zone 1",
      systemQty: 300,
      countedQty: 290,
      uom: "Meters",
      variance: -10,
      varianceSeverity: "low",
      reason: "Misplaced",
      notes: "Found in adjacent bin",
      resolution: "Inventory adjusted, items relocated to correct bin",
      timeline: [
        { date: "2025-05-10T10:30:00", action: "Discrepancy found during cycle count", user: "Sarah Williams" },
        { date: "2025-05-10T13:45:00", action: "Moved to review", user: "Sarah Williams" },
        { date: "2025-05-10T16:20:00", action: "Resolved - Inventory adjusted", user: "David Brown" },
      ],
    },
  ],
}

export function DiscrepancyView({ filters }: DiscrepancyViewProps) {
  const { toast } = useToast()
  const [discrepancies, setDiscrepancies] = useState(mockDiscrepancies)
  const [selectedDiscrepancy, setSelectedDiscrepancy] = useState<any>(null)
  const [isTimelineOpen, setIsTimelineOpen] = useState(false)

  const handleDragEnd = (result: any) => {
    const { source, destination, draggableId } = result

    // Dropped outside the list
    if (!destination) return

    // No movement
    if (source.droppableId === destination.droppableId && source.index === destination.index) return

    // Find the item
    const sourceColumn = discrepancies[source.droppableId as keyof typeof discrepancies]
    const item = sourceColumn.find((i) => i.id === draggableId)

    if (!item) return

    // Create a new timeline entry
    const newTimelineEntry = {
      date: new Date().toISOString(),
      action: `Moved from ${getColumnName(source.droppableId)} to ${getColumnName(destination.droppableId)}`,
      user: "Current User",
    }

    // Create updated item with new timeline
    const updatedItem = {
      ...item,
      timeline: [...item.timeline, newTimelineEntry],
    }

    // Remove from source
    const newSourceColumn = sourceColumn.filter((i) => i.id !== draggableId)

    // Add to destination
    const destinationColumn = discrepancies[destination.droppableId as keyof typeof discrepancies]
    const newDestinationColumn = [...destinationColumn]
    newDestinationColumn.splice(destination.index, 0, updatedItem)

    // Update state
    setDiscrepancies({
      ...discrepancies,
      [source.droppableId]: newSourceColumn,
      [destination.droppableId]: newDestinationColumn,
    })

    toast({
      title: "Item moved",
      description: `Item moved to ${getColumnName(destination.droppableId)}`,
      duration: 3000,
    })
  }

  const getColumnName = (columnId: string) => {
    switch (columnId) {
      case "discrepancy-found":
        return "Discrepancy Found"
      case "under-review":
        return "Under Review"
      case "resolved":
        return "Resolved"
      default:
        return columnId
    }
  }

  const getVarianceBadge = (variance: number, severity: string) => {
    if (variance === 0) return <Badge variant="outline">No Variance</Badge>

    if (severity === "high") {
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">High: {variance}</Badge>
    } else if (severity === "medium") {
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Medium: {variance}</Badge>
    } else {
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Low: {variance}</Badge>
    }
  }

  const handleReasonChange = (itemId: string, columnId: string, reason: string) => {
    setDiscrepancies((prev) => ({
      ...prev,
      [columnId]: prev[columnId as keyof typeof prev].map((item) => (item.id === itemId ? { ...item, reason } : item)),
    }))
  }

  const handleNotesChange = (itemId: string, columnId: string, notes: string) => {
    setDiscrepancies((prev) => ({
      ...prev,
      [columnId]: prev[columnId as keyof typeof prev].map((item) => (item.id === itemId ? { ...item, notes } : item)),
    }))
  }

  const handleViewTimeline = (item: any) => {
    setSelectedDiscrepancy(item)
    setIsTimelineOpen(true)
  }

  const renderDiscrepancyCard = (item: any, columnId: string) => {
    return (
      <div className="space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <div className="font-medium">{item.itemCode}</div>
            <div className="text-sm text-muted-foreground">{item.itemName}</div>
            <div className="text-xs text-muted-foreground mt-1">{item.location}</div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleViewTimeline(item)}>
                <FileText className="h-4 w-4 mr-2" />
                View Timeline
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex justify-between text-sm">
          <div>
            System:{" "}
            <span className="font-medium">
              {item.systemQty} {item.uom}
            </span>
          </div>
          <div>
            Counted:{" "}
            <span className="font-medium">
              {item.countedQty} {item.uom}
            </span>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <div>{getVarianceBadge(item.variance, item.varianceSeverity)}</div>
        </div>

        {columnId !== "resolved" && (
          <>
            <div className="space-y-2">
              <div className="text-xs font-medium">Reason</div>
              <Select value={item.reason} onValueChange={(value) => handleReasonChange(item.id, columnId, value)}>
                <SelectTrigger className="h-8">
                  <SelectValue placeholder="Select reason" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="missing">Missing</SelectItem>
                  <SelectItem value="misplaced">Misplaced</SelectItem>
                  <SelectItem value="uom-error">UOM Error</SelectItem>
                  <SelectItem value="damaged">Damaged</SelectItem>
                  <SelectItem value="theft">Theft</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium">Notes</div>
              <Textarea
                value={item.notes}
                onChange={(e) => handleNotesChange(item.id, columnId, e.target.value)}
                className="min-h-[60px]"
                placeholder="Add notes..."
              />
            </div>

            {columnId === "discrepancy-found" && (
              <Button size="sm" className="w-full">
                Move to Review
              </Button>
            )}

            {columnId === "under-review" && (
              <Button size="sm" className="w-full">
                Resolve
              </Button>
            )}
          </>
        )}

        {columnId === "resolved" && item.resolution && (
          <div className="space-y-2">
            <div className="text-xs font-medium">Resolution</div>
            <div className="text-sm p-2 bg-muted rounded-md">{item.resolution}</div>
          </div>
        )}
      </div>
    )
  }

  const columns = [
    {
      id: "discrepancy-found",
      title: "Discrepancy Found",
      icon: <AlertCircle className="h-4 w-4 mr-2 text-yellow-500" />,
      items: discrepancies["discrepancy-found"].map((item) => ({
        id: item.id,
        content: renderDiscrepancyCard(item, "discrepancy-found"),
      })),
    },
    {
      id: "under-review",
      title: "Under Review",
      icon: <Clock className="h-4 w-4 mr-2 text-blue-500" />,
      items: discrepancies["under-review"].map((item) => ({
        id: item.id,
        content: renderDiscrepancyCard(item, "under-review"),
      })),
    },
    {
      id: "resolved",
      title: "Resolved",
      icon: <CheckCircle className="h-4 w-4 mr-2 text-green-500" />,
      items: discrepancies["resolved"].map((item) => ({
        id: item.id,
        content: renderDiscrepancyCard(item, "resolved"),
      })),
    },
  ]

  return (
    <div className="space-y-4">
      <div className="bg-muted/30 p-4 rounded-lg mb-4">
        <h2 className="text-lg font-medium mb-2">Discrepancy Resolution</h2>
        <p className="text-sm text-muted-foreground">
          Review and resolve inventory count discrepancies. Drag items between columns to change their status, or use
          the buttons to move them to the next stage.
        </p>
      </div>

      <KanbanBoard columns={columns} onDragEnd={handleDragEnd} />

      <Dialog open={isTimelineOpen} onOpenChange={setIsTimelineOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Item Timeline</DialogTitle>
            <DialogDescription>
              {selectedDiscrepancy?.itemCode} - {selectedDiscrepancy?.itemName}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 my-4">
            {selectedDiscrepancy?.timeline.map((event: any, index: number) => (
              <div key={index} className="flex gap-4">
                <div className="w-1 bg-border relative">
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-primary"></div>
                </div>
                <div className="flex-1 pb-4">
                  <div className="text-sm font-medium">{event.action}</div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(event.date).toLocaleString()} by {event.user}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <DialogFooter>
            <Button onClick={() => setIsTimelineOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
