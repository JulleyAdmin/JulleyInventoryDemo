"use client"
import { useRouter, useSearchParams } from "next/navigation"
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Printer,
  Truck,
  Warehouse,
  Package,
  ClipboardCheck,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useEffect, useState } from "react"

// Mock data for transfer details
const getTransferDetails = (id: string) => {
  return {
    id,
    date: "May 15, 2023",
    source: "Main Warehouse",
    sourceId: "WH001",
    destination: "Retail Store A",
    destinationId: "WH002",
    status: id.includes("0001")
      ? "Completed"
      : id.includes("0002")
        ? "In Transit"
        : id.includes("0003")
          ? "Pending Approval"
          : "Draft",
    createdBy: "John Doe",
    createdAt: "May 14, 2023 10:30 AM",
    approvedBy: id.includes("0001") || id.includes("0002") ? "Jane Smith" : null,
    approvedAt: id.includes("0001") || id.includes("0002") ? "May 14, 2023 02:15 PM" : null,
    receivedBy: id.includes("0001") ? "Mike Johnson" : null,
    receivedAt: id.includes("0001") ? "May 16, 2023 09:45 AM" : null,
    notes: "This transfer includes high-priority items for the upcoming promotion.",
    isReturnable: false,
    items: [
      {
        id: "1",
        sku: "LAP-DEL-001",
        name: "Laptop Dell XPS 13",
        quantity: 5,
        uom: "PCS",
        remarks: "Handle with care",
      },
      {
        id: "2",
        sku: "PHN-APP-002",
        name: "iPhone 13 Pro",
        quantity: 3,
        uom: "PCS",
        remarks: "",
      },
      {
        id: "3",
        sku: "TV-SAM-003",
        name: "Samsung 4K TV",
        quantity: 2,
        uom: "PCS",
        remarks: "Fragile items",
      },
      {
        id: "4",
        sku: "ACC-MOU-005",
        name: "Wireless Mouse",
        quantity: 10,
        uom: "PCS",
        remarks: "",
      },
    ],
    timeline: [
      {
        id: "1",
        status: "Created",
        date: "May 14, 2023 10:30 AM",
        user: "John Doe",
        description: "Transfer slip created",
        userRole: "Inventory Manager",
      },
      {
        id: "2",
        status: "Submitted",
        date: "May 14, 2023 11:45 AM",
        user: "John Doe",
        description: "Submitted for approval",
        userRole: "Inventory Manager",
      },
      {
        id: "3",
        status: "Approved",
        date: "May 14, 2023 02:15 PM",
        user: "Jane Smith",
        description: "Transfer approved",
        userRole: "Warehouse Supervisor",
      },
      {
        id: "4",
        status: "Dispatched",
        date: "May 15, 2023 09:30 AM",
        user: "Sarah Williams",
        description: "Items dispatched from Main Warehouse",
        userRole: "Logistics Coordinator",
      },
      ...(id.includes("0001")
        ? [
            {
              id: "5",
              status: "Received",
              date: "May 16, 2023 09:45 AM",
              user: "Mike Johnson",
              description: "Items received at Retail Store A",
              userRole: "Store Manager",
            },
          ]
        : []),
    ],
  }
}

export default function TransferDetailsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const id = searchParams.get("id")
  const [transfer, setTransfer] = useState<any>(null)

  useEffect(() => {
    if (id) {
      setTransfer(getTransferDetails(id))
    }
  }, [id])

  // Get status badge color
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
        return <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20">{status}</Badge>
      case "In Transit":
        return <Badge className="bg-blue-500/10 text-blue-500 hover:bg-blue-500/20">{status}</Badge>
      case "Pending Approval":
        return <Badge className="bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20">{status}</Badge>
      case "Draft":
        return <Badge className="bg-gray-500/10 text-gray-500 hover:bg-gray-500/20">{status}</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  if (!transfer) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Transfer Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The transfer you're looking for doesn't exist or was not specified.
          </p>
          <Button onClick={() => router.push("/inventory/stock-transfer")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Transfers
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with prominent transfer slip number */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={() => router.push("/inventory/stock-transfer")}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Transfer Details</h1>
              <p className="text-muted-foreground">View and manage stock transfer details</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {getStatusBadge(transfer.status)}
            <Button variant="outline" size="sm">
              <Printer className="mr-2 h-4 w-4" />
              Print
            </Button>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Prominent Transfer Slip Number */}
        <div className="bg-muted/30 border rounded-lg p-4 flex justify-between items-center">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Transfer Slip Number</p>
            <h2 className="text-2xl font-bold">{transfer.id}</h2>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-muted-foreground">Date</p>
            <p className="text-lg font-medium">{transfer.date}</p>
          </div>
        </div>
      </div>

      {/* Enhanced Timeline with clear status indicators */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Transfer Timeline
          </CardTitle>
          <CardDescription>Complete history of this transfer with status updates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {transfer.timeline.map((event, index) => (
              <div key={event.id} className="relative">
                {/* Connecting line */}
                {index < transfer.timeline.length - 1 && (
                  <div className="absolute top-8 bottom-0 left-4 w-0.5 bg-border h-[calc(100%-32px)]" />
                )}

                <div className="flex gap-4">
                  {/* Status icon */}
                  <div
                    className={`
                    flex h-8 w-8 shrink-0 items-center justify-center rounded-full border z-10
                    ${
                      index === transfer.timeline.length - 1
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-muted border-muted-foreground/20"
                    }
                  `}
                  >
                    {event.status === "Created" && <FileText className="h-4 w-4" />}
                    {event.status === "Submitted" && <ClipboardCheck className="h-4 w-4" />}
                    {event.status === "Approved" && <CheckCircle2 className="h-4 w-4" />}
                    {event.status === "Dispatched" && <Truck className="h-4 w-4" />}
                    {event.status === "Received" && <Warehouse className="h-4 w-4" />}
                  </div>

                  {/* Event details */}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">{event.status}</h4>
                        <p className="text-sm text-muted-foreground">{event.description}</p>
                      </div>
                      <Badge variant="outline" className="ml-auto">
                        {event.date}
                      </Badge>
                    </div>

                    {/* User information */}
                    <div className="flex items-center gap-2 bg-muted/50 p-2 rounded-md">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {event.user
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{event.user}</p>
                        <p className="text-xs text-muted-foreground">{event.userRole}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Transfer Summary Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Transfer Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Source Warehouse</p>
                <p className="font-medium">{transfer.source}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Destination Warehouse</p>
                <p className="font-medium">{transfer.destination}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Created By</p>
                <p className="font-medium">{transfer.createdBy}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Created At</p>
                <p className="font-medium">{transfer.createdAt}</p>
              </div>
              {transfer.approvedBy && (
                <>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Approved By</p>
                    <p className="font-medium">{transfer.approvedBy}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Approved At</p>
                    <p className="font-medium">{transfer.approvedAt}</p>
                  </div>
                </>
              )}
              {transfer.receivedBy && (
                <>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Received By</p>
                    <p className="font-medium">{transfer.receivedBy}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Received At</p>
                    <p className="font-medium">{transfer.receivedAt}</p>
                  </div>
                </>
              )}
            </div>

            <Separator />

            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Notes</p>
              <p>{transfer.notes || "No notes provided."}</p>
            </div>
          </CardContent>
        </Card>

        {/* Transfer Items Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              Transfer Items
            </CardTitle>
            <CardDescription>Items included in this transfer</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">SKU</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Product</th>
                    <th className="px-4 py-3 text-right text-sm font-medium text-muted-foreground">Quantity</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">UOM</th>
                  </tr>
                </thead>
                <tbody>
                  {transfer.items.map((item) => (
                    <tr key={item.id} className="border-b hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 text-sm">{item.sku}</td>
                      <td className="px-4 py-3">{item.name}</td>
                      <td className="px-4 py-3 text-right font-medium">{item.quantity}</td>
                      <td className="px-4 py-3 text-sm">{item.uom}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-muted/50">
                    <td colSpan={2} className="px-4 py-3 text-sm font-medium">
                      Total
                    </td>
                    <td className="px-4 py-3 text-right font-medium">
                      {transfer.items.reduce((sum, item) => sum + item.quantity, 0)}
                    </td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Item Remarks */}
            <div className="mt-4 space-y-2">
              <h4 className="text-sm font-medium">Item Remarks</h4>
              <div className="space-y-2">
                {transfer.items
                  .filter((item) => item.remarks)
                  .map((item) => (
                    <div key={`remark-${item.id}`} className="flex gap-2 text-sm">
                      <AlertCircle className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                      <div>
                        <span className="font-medium">{item.name}:</span> {item.remarks}
                      </div>
                    </div>
                  ))}
                {!transfer.items.some((item) => item.remarks) && (
                  <p className="text-sm text-muted-foreground">No remarks for any items</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-4">
        <Button variant="outline" onClick={() => router.push("/inventory/stock-transfer")}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Transfers
        </Button>
        {transfer.status === "Draft" && <Button>Edit Transfer</Button>}
        {transfer.status === "Pending Approval" && (
          <Button>
            <CheckCircle2 className="mr-2 h-4 w-4" />
            Approve Transfer
          </Button>
        )}
        {transfer.status === "In Transit" && (
          <Button>
            <Warehouse className="mr-2 h-4 w-4" />
            Mark as Received
          </Button>
        )}
      </div>
    </div>
  )
}
