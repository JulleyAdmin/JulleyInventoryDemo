"use client"

import { useState } from "react"
import { Save, Send, ChevronDown, Edit2, Trash2, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { StickyActionBar } from "@/components/ui/sticky-action-bar"
import { useToast } from "@/components/ui/use-toast"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible"

interface CycleCountViewProps {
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

// Mock data for cycle count items
const mockLocations = [
  {
    id: "loc1",
    name: "Rack A - Zone 1",
    items: [
      {
        id: "item1",
        code: "RM-1001",
        name: "Aluminum Sheet 2mm",
        systemQty: 250,
        countedQty: 245,
        uom: "Sheets",
        comments: "",
        countedBy: "John Doe",
      },
      {
        id: "item2",
        code: "RM-1002",
        name: "Steel Rod 10mm",
        systemQty: 500,
        countedQty: 498,
        uom: "Pieces",
        comments: "",
        countedBy: "John Doe",
      },
    ],
  },
  {
    id: "loc2",
    name: "Rack B - Zone 3",
    items: [
      {
        id: "item3",
        code: "FG-2001",
        name: "Finished Widget Type A",
        systemQty: 100,
        countedQty: 95,
        uom: "Units",
        comments: "5 units damaged, removed from inventory",
        countedBy: "Jane Smith",
      },
      {
        id: "item4",
        code: "FG-2002",
        name: "Finished Widget Type B",
        systemQty: 150,
        countedQty: 150,
        uom: "Units",
        comments: "",
        countedBy: "Jane Smith",
      },
    ],
  },
  {
    id: "loc3",
    name: "Rack C - Zone 2",
    items: [
      {
        id: "item5",
        code: "PK-3001",
        name: "Cardboard Box Small",
        systemQty: 1000,
        countedQty: 950,
        uom: "Pieces",
        comments: "Some boxes damaged by water",
        countedBy: "Mike Johnson",
      },
    ],
  },
]

export function CycleCountView({ filters }: CycleCountViewProps) {
  const { toast } = useToast()
  const [locations, setLocations] = useState(mockLocations)
  const [expandedLocations, setExpandedLocations] = useState<string[]>([locations[0].id])

  const handleCountChange = (locationId: string, itemId: string, value: number) => {
    setLocations((prevLocations) =>
      prevLocations.map((location) =>
        location.id === locationId
          ? {
              ...location,
              items: location.items.map((item) => (item.id === itemId ? { ...item, countedQty: value } : item)),
            }
          : location,
      ),
    )
  }

  const handleCommentChange = (locationId: string, itemId: string, value: string) => {
    setLocations((prevLocations) =>
      prevLocations.map((location) =>
        location.id === locationId
          ? {
              ...location,
              items: location.items.map((item) => (item.id === itemId ? { ...item, comments: value } : item)),
            }
          : location,
      ),
    )
  }

  const calculateVariance = (systemQty: number, countedQty: number) => {
    return countedQty - systemQty
  }

  const getVarianceBadge = (variance: number) => {
    if (variance === 0) return <Badge variant="outline">No Variance</Badge>
    if (variance > 0) return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">+{variance}</Badge>
    return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">{variance}</Badge>
  }

  const handleSaveDraft = () => {
    toast({
      title: "Draft saved",
      description: "Your count has been saved as a draft.",
      duration: 3000,
    })
  }

  const handleSubmitCount = () => {
    toast({
      title: "Count submitted",
      description: "Your count has been submitted successfully.",
      duration: 3000,
    })
  }

  const toggleLocationExpand = (locationId: string) => {
    setExpandedLocations((prev) =>
      prev.includes(locationId) ? prev.filter((id) => id !== locationId) : [...prev, locationId],
    )
  }

  // Filter locations based on filters
  const filteredLocations = locations

  return (
    <div className="space-y-6">
      {/* Instructions Card */}
      <Card className="bg-muted/30 border-muted">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Cycle Count Instructions</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Count all items in the assigned locations. Enter the actual counted quantity and add comments for any
            discrepancies. Save as draft to continue later or submit when complete.
          </p>
        </CardContent>
      </Card>

      {filteredLocations.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto h-12 w-12 text-muted-foreground mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium">No counts scheduled</h3>
          <p className="text-muted-foreground mt-2">There are no cycle counts scheduled with the current filters.</p>
          <Button className="mt-4">
            <Plus className="h-4 w-4 mr-2" />
            Schedule New Count
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredLocations.map((location) => (
            <Card key={location.id} className="overflow-hidden">
              <Collapsible
                open={expandedLocations.includes(location.id)}
                onOpenChange={() => toggleLocationExpand(location.id)}
              >
                <div
                  className="flex items-center justify-between p-4 border-b cursor-pointer"
                  onClick={() => toggleLocationExpand(location.id)}
                >
                  <div className="flex items-center">
                    <h3 className="font-medium">{location.name}</h3>
                    <Badge variant="outline" className="ml-2">
                      {location.items.length} items
                    </Badge>
                  </div>
                  <Button variant="ghost" size="sm">
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        expandedLocations.includes(location.id) ? "rotate-180" : ""
                      }`}
                    />
                  </Button>
                </div>

                <CollapsibleContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b bg-muted/50">
                          <th className="text-left py-3 px-4 font-medium">Item Code</th>
                          <th className="text-left py-3 px-4 font-medium">Item Name</th>
                          <th className="text-left py-3 px-4 font-medium">System Qty</th>
                          <th className="text-left py-3 px-4 font-medium">Counted Qty</th>
                          <th className="text-left py-3 px-4 font-medium">UOM</th>
                          <th className="text-left py-3 px-4 font-medium">Variance</th>
                          <th className="text-left py-3 px-4 font-medium">Comments</th>
                          <th className="text-left py-3 px-4 font-medium">Counted By</th>
                          <th className="text-left py-3 px-4 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {location.items.map((item) => {
                          const variance = calculateVariance(item.systemQty, item.countedQty)

                          return (
                            <tr key={item.id} className="border-b hover:bg-muted/20">
                              <td className="py-3 px-4">{item.code}</td>
                              <td className="py-3 px-4">{item.name}</td>
                              <td className="py-3 px-4">{item.systemQty}</td>
                              <td className="py-3 px-4">
                                <Input
                                  type="number"
                                  value={item.countedQty}
                                  onChange={(e) =>
                                    handleCountChange(location.id, item.id, Number.parseInt(e.target.value))
                                  }
                                  className="w-24 h-9"
                                />
                              </td>
                              <td className="py-3 px-4">{item.uom}</td>
                              <td className="py-3 px-4">{getVarianceBadge(variance)}</td>
                              <td className="py-3 px-4">
                                <Textarea
                                  value={item.comments}
                                  onChange={(e) => handleCommentChange(location.id, item.id, e.target.value)}
                                  className="w-48 h-9 min-h-0 py-2"
                                  placeholder="Add comments..."
                                />
                              </td>
                              <td className="py-3 px-4">{item.countedBy}</td>
                              <td className="py-3 px-4">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                      <ChevronDown className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem>
                                      <Edit2 className="h-4 w-4 mr-2" />
                                      Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                      <Trash2 className="h-4 w-4 mr-2" />
                                      Remove
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          ))}
        </div>
      )}

      <StickyActionBar className="flex justify-end gap-2 p-4 border-t bg-background">
        <Button variant="outline" onClick={handleSaveDraft}>
          <Save className="h-4 w-4 mr-2" />
          Save as Draft
        </Button>
        <Button onClick={handleSubmitCount}>
          <Send className="h-4 w-4 mr-2" />
          Submit Count
        </Button>
      </StickyActionBar>
    </div>
  )
}
