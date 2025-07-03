"use client"

import { useState } from "react"
import { Download, FileText, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DataTable } from "@/components/ui/data-table"
import { useToast } from "@/components/ui/use-toast"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface CountHistoryViewProps {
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

// Mock data for count history
const mockCountHistory = [
  {
    id: "count1",
    countId: "CC-2025-001",
    date: "2025-05-12",
    location: "Rack A - Zone 1",
    countedBy: "John Doe",
    totalItems: 5,
    totalDiscrepancies: 1,
    status: "completed",
    items: [
      {
        id: "item1",
        code: "RM-1001",
        name: "Aluminum Sheet 2mm",
        systemQty: 250,
        countedQty: 245,
        uom: "Sheets",
        variance: -5,
        notes: "",
        reconciled: true,
        reconciledBy: "David Brown",
        reconciledDate: "2025-05-12",
      },
      {
        id: "item2",
        code: "RM-1002",
        name: "Steel Rod 10mm",
        systemQty: 500,
        countedQty: 500,
        uom: "Pieces",
        variance: 0,
        notes: "",
        reconciled: true,
        reconciledBy: "David Brown",
        reconciledDate: "2025-05-12",
      },
    ],
  },
  {
    id: "count2",
    countId: "CC-2025-002",
    date: "2025-05-11",
    location: "Rack B - Zone 3",
    countedBy: "Jane Smith",
    totalItems: 3,
    totalDiscrepancies: 1,
    status: "completed",
    items: [
      {
        id: "item3",
        code: "FG-2001",
        name: "Finished Widget Type A",
        systemQty: 100,
        countedQty: 95,
        uom: "Units",
        variance: -5,
        notes: "5 units damaged, removed from inventory",
        reconciled: true,
        reconciledBy: "David Brown",
        reconciledDate: "2025-05-11",
      },
    ],
  },
  {
    id: "count3",
    countId: "CC-2025-003",
    date: "2025-05-10",
    location: "Rack C - Zone 2",
    countedBy: "Mike Johnson",
    totalItems: 2,
    totalDiscrepancies: 1,
    status: "completed",
    items: [
      {
        id: "item5",
        code: "PK-3001",
        name: "Cardboard Box Small",
        systemQty: 1000,
        countedQty: 950,
        uom: "Pieces",
        variance: -50,
        notes: "Some boxes damaged by water",
        reconciled: true,
        reconciledBy: "Sarah Williams",
        reconciledDate: "2025-05-10",
      },
    ],
  },
]

export function CountHistoryView({ filters }: CountHistoryViewProps) {
  const { toast } = useToast()
  const [selectedCount, setSelectedCount] = useState<any>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  const handleDownloadReport = (countId: string) => {
    toast({
      title: "Download started",
      description: `Report for ${countId} is being downloaded.`,
      duration: 3000,
    })
  }

  const handleViewDetails = (count: any) => {
    setSelectedCount(count)
    setIsDetailOpen(true)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completed</Badge>
      case "in-progress":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">In Progress</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getVarianceBadge = (variance: number) => {
    if (variance === 0) return <Badge variant="outline">No Variance</Badge>
    if (variance > 0) return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">+{variance}</Badge>
    return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">{variance}</Badge>
  }

  const columns = [
    {
      accessorKey: "countId",
      header: "Count ID",
      cell: ({ row }: any) => <div className="font-medium">{row.original.countId}</div>,
    },
    {
      accessorKey: "date",
      header: "Date",
      cell: ({ row }: any) => <div>{new Date(row.original.date).toLocaleDateString()}</div>,
    },
    {
      accessorKey: "location",
      header: "Location",
    },
    {
      accessorKey: "countedBy",
      header: "Counted By",
    },
    {
      accessorKey: "totalItems",
      header: "Total Items",
    },
    {
      accessorKey: "totalDiscrepancies",
      header: "Discrepancies",
      cell: ({ row }: any) => (
        <div className="font-medium">
          {row.original.totalDiscrepancies > 0 ? (
            <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
              {row.original.totalDiscrepancies}
            </Badge>
          ) : (
            <Badge variant="outline">0</Badge>
          )}
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => getStatusBadge(row.original.status),
    },
    {
      id: "actions",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => handleDownloadReport(row.original.countId)}>
            <Download className="h-4 w-4" />
            <span className="sr-only">Download</span>
          </Button>
          <Button variant="ghost" size="icon" onClick={() => handleViewDetails(row.original)}>
            <FileText className="h-4 w-4" />
            <span className="sr-only">View Details</span>
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-4">
      <DataTable columns={columns} data={mockCountHistory} searchColumn="countId" />

      <Sheet open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
          <SheetHeader className="mb-4">
            <SheetTitle>Count Details</SheetTitle>
            <SheetDescription>
              {selectedCount?.countId} - {new Date(selectedCount?.date).toLocaleDateString()}
            </SheetDescription>
          </SheetHeader>

          <ScrollArea className="h-[calc(100vh-180px)]">
            <div className="space-y-6 pr-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground">Location</div>
                  <div className="font-medium">{selectedCount?.location}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground">Counted By</div>
                  <div className="font-medium">{selectedCount?.countedBy}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground">Status</div>
                  <div>{getStatusBadge(selectedCount?.status)}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground">Total Items</div>
                  <div className="font-medium">{selectedCount?.totalItems}</div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-medium mb-4">Items</h3>

                <Tabs defaultValue="all">
                  <TabsList className="mb-4">
                    <TabsTrigger value="all">All Items</TabsTrigger>
                    <TabsTrigger value="discrepancies">Discrepancies Only</TabsTrigger>
                  </TabsList>

                  <TabsContent value="all">
                    <div className="space-y-4">
                      {selectedCount?.items.map((item: any) => (
                        <div key={item.id} className="border rounded-md p-4">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <div className="font-medium">{item.code}</div>
                              <div className="text-sm text-muted-foreground">{item.name}</div>
                            </div>
                            {getVarianceBadge(item.variance)}
                          </div>

                          <div className="grid grid-cols-2 gap-4 mt-4">
                            <div className="space-y-1">
                              <div className="text-sm text-muted-foreground">System Qty</div>
                              <div className="font-medium">
                                {item.systemQty} {item.uom}
                              </div>
                            </div>
                            <div className="space-y-1">
                              <div className="text-sm text-muted-foreground">Counted Qty</div>
                              <div className="font-medium">
                                {item.countedQty} {item.uom}
                              </div>
                            </div>
                          </div>

                          {item.notes && (
                            <div className="mt-4">
                              <div className="text-sm text-muted-foreground">Notes</div>
                              <div className="text-sm mt-1 p-2 bg-muted rounded-md">{item.notes}</div>
                            </div>
                          )}

                          {item.reconciled && (
                            <div className="mt-4 pt-4 border-t">
                              <div className="flex items-center">
                                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                                <div className="text-sm">
                                  Reconciled by {item.reconciledBy} on{" "}
                                  {new Date(item.reconciledDate).toLocaleDateString()}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="discrepancies">
                    <div className="space-y-4">
                      {selectedCount?.items
                        .filter((item: any) => item.variance !== 0)
                        .map((item: any) => (
                          <div key={item.id} className="border rounded-md p-4">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <div className="font-medium">{item.code}</div>
                                <div className="text-sm text-muted-foreground">{item.name}</div>
                              </div>
                              {getVarianceBadge(item.variance)}
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-4">
                              <div className="space-y-1">
                                <div className="text-sm text-muted-foreground">System Qty</div>
                                <div className="font-medium">
                                  {item.systemQty} {item.uom}
                                </div>
                              </div>
                              <div className="space-y-1">
                                <div className="text-sm text-muted-foreground">Counted Qty</div>
                                <div className="font-medium">
                                  {item.countedQty} {item.uom}
                                </div>
                              </div>
                            </div>

                            {item.notes && (
                              <div className="mt-4">
                                <div className="text-sm text-muted-foreground">Notes</div>
                                <div className="text-sm mt-1 p-2 bg-muted rounded-md">{item.notes}</div>
                              </div>
                            )}

                            {item.reconciled && (
                              <div className="mt-4 pt-4 border-t">
                                <div className="flex items-center">
                                  <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                                  <div className="text-sm">
                                    Reconciled by {item.reconciledBy} on{" "}
                                    {new Date(item.reconciledDate).toLocaleDateString()}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}

                      {selectedCount?.items.filter((item: any) => item.variance !== 0).length === 0 && (
                        <div className="text-center py-8 text-muted-foreground">
                          No discrepancies found in this count.
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              <div className="border-t pt-4">
                <Button className="w-full" onClick={() => handleDownloadReport(selectedCount?.countId)}>
                  <Download className="h-4 w-4 mr-2" />
                  Download Report
                </Button>
              </div>
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>
    </div>
  )
}
