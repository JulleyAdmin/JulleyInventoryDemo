"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Download, Edit, Printer, Truck, Building, CheckCircle, XCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BreadcrumbNavigation } from "@/components/layout/breadcrumb-navigation"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

// Mock data for returns
const mockReturns = [
  {
    id: "RTN-V-230515-001",
    date: "2023-05-15",
    source: "Vendor",
    sourceName: "ABC Enterprises",
    reference: "GRN-2023-0542",
    items: [
      {
        id: "ITM001",
        code: "RAW-1001",
        name: "Aluminum Sheet 2mm",
        batch: "B2023-05",
        uom: "Sheet",
        qtySupplied: 100,
        qtyReturning: 10,
        unitRate: 450,
        amount: 4500,
        remarks: "Damaged edges",
      },
      {
        id: "ITM003",
        code: "RAW-1003",
        name: "Copper Wire 1.5mm",
        uom: "Roll",
        batch: "B2023-07",
        qtySupplied: 50,
        qtyReturning: 5,
        unitRate: 850,
        amount: 4250,
        remarks: "Wrong specification",
      },
    ],
    totalItems: 2,
    totalValue: 8750.0,
    status: "Pending",
    reason: "Damaged in transit",
    remarks: "Items received with visible damage to packaging",
    timeline: [
      { date: "2023-05-15 09:30", action: "Return Created", user: "John Doe" },
      { date: "2023-05-15 10:15", action: "Submitted for Approval", user: "John Doe" },
    ],
  },
  {
    id: "RTN-D-230514-002",
    date: "2023-05-14",
    source: "Department",
    sourceName: "Production",
    reference: "DEP-2023-0128",
    referenceIssueSlipNumber: "ISS-2023-0425",
    returnedBy: "Rajesh Kumar",
    receivedBy: "Priya Sharma",
    items: [
      {
        id: "DEPT001",
        code: "RAW-1001",
        name: "Aluminum Sheet 2mm",
        uom: "Sheet",
        qtyIssued: 50,
        qtyReturning: 20,
        returnBasis: "Excess",
        remarks: "Project requirements changed",
      },
      {
        id: "DEPT003",
        code: "RAW-1003",
        name: "Copper Wire 1.5mm",
        uom: "Roll",
        qtyIssued: 25,
        qtyReturning: 10,
        returnBasis: "Unused",
        remarks: "Not needed for current production",
      },
    ],
    totalItems: 2,
    totalValue: 12800.0,
    status: "Approved",
    reason: "Quality issues",
    remarks: "Items not meeting quality standards for current production run",
    timeline: [
      { date: "2023-05-14 11:20", action: "Return Created", user: "Jane Smith" },
      { date: "2023-05-14 13:45", action: "Submitted for Approval", user: "Jane Smith" },
      { date: "2023-05-15 09:10", action: "Approved", user: "Mike Johnson" },
    ],
  },
]

// Status badge component
function StatusBadge({ status }: { status: string }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Draft":
        return "bg-gray-100 text-gray-800 hover:bg-gray-200"
      case "Pending":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
      case "Approved":
        return "bg-blue-100 text-blue-800 hover:bg-blue-200"
      case "Completed":
        return "bg-green-100 text-green-800 hover:bg-green-200"
      case "Rejected":
        return "bg-red-100 text-red-800 hover:bg-red-200"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200"
    }
  }

  return (
    <Badge className={`${getStatusColor(status)} font-medium`} variant="outline">
      {status}
    </Badge>
  )
}

export default function ReturnDetailsPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { id } = params
  const [activeTab, setActiveTab] = useState("details")

  // Find the return with the matching ID
  const returnData = mockReturns.find((item) => item.id === id)

  if (!returnData) {
    return (
      <div className="flex h-[50vh] w-full items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Return Not Found</h2>
          <p className="mt-2 text-muted-foreground">The return with ID {id} could not be found.</p>
          <Button className="mt-4" onClick={() => router.push("/inventory/returns-management")}>
            Back to Returns List
          </Button>
        </div>
      </div>
    )
  }

  const isVendorReturn = returnData.source === "Vendor"

  return (
    <div className="space-y-4 p-6">
      {/* Breadcrumb Navigation */}
      <BreadcrumbNavigation
        items={[
          { title: "Inventory", href: "/inventory" },
          { title: "Returns Management", href: "/inventory/returns-management" },
          { title: `Return ${id}`, href: `/inventory/returns-management/details/${id}` },
        ]}
      />

      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="mr-2"
            onClick={() => router.push("/inventory/returns-management")}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold tracking-tight">Return Details</h1>
          <StatusBadge status={returnData.status} />
        </div>
        <TooltipProvider>
          <div className="flex flex-wrap gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="sm">
                  <Printer className="mr-2 h-4 w-4" />
                  Print
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Print return document</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Download as PDF</p>
              </TooltipContent>
            </Tooltip>

            {returnData.status === "Pending" && (
              <>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Edit return details</p>
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="default" size="sm">
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Approve
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Approve this return</p>
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="destructive" size="sm">
                      <XCircle className="mr-2 h-4 w-4" />
                      Reject
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Reject this return</p>
                  </TooltipContent>
                </Tooltip>
              </>
            )}
          </div>
        </TooltipProvider>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="details" value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="items">Items</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>

        {/* Details Tab */}
        <TabsContent value="details" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Return Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Return ID</p>
                  <p className="font-medium">{returnData.id}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Return Date</p>
                  <p className="font-medium">{returnData.date}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Return Type</p>
                  <div className="flex items-center">
                    {isVendorReturn ? (
                      <>
                        <Truck className="mr-2 h-4 w-4 text-blue-500" />
                        <span>Return to Vendor</span>
                      </>
                    ) : (
                      <>
                        <Building className="mr-2 h-4 w-4 text-green-500" />
                        <span>Return from Department</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    {isVendorReturn ? "Vendor" : "Department"}
                  </p>
                  <p className="font-medium">{returnData.sourceName}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Reference</p>
                  <p className="font-medium">{returnData.reference}</p>
                </div>

                {!isVendorReturn && returnData.referenceIssueSlipNumber && (
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Reference Issue Slip Number</p>
                    <p className="font-medium">{returnData.referenceIssueSlipNumber}</p>
                  </div>
                )}

                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Status</p>
                  <StatusBadge status={returnData.status} />
                </div>

                {!isVendorReturn && returnData.returnedBy && (
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Returned By</p>
                    <p className="font-medium">{returnData.returnedBy}</p>
                  </div>
                )}

                {!isVendorReturn && returnData.receivedBy && (
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Received By</p>
                    <p className="font-medium">{returnData.receivedBy}</p>
                  </div>
                )}

                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Return Reason</p>
                  <p className="font-medium">{returnData.reason}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Total Items</p>
                  <p className="font-medium">{returnData.totalItems}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Total Value</p>
                  <p className="font-medium">₹{returnData.totalValue.toLocaleString()}</p>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Remarks</p>
                <p>{returnData.remarks}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Items Tab */}
        <TabsContent value="items" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Return Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item Code & Name</TableHead>
                      {isVendorReturn && <TableHead>Batch / Serial</TableHead>}
                      <TableHead>UOM</TableHead>
                      <TableHead className="text-center">{isVendorReturn ? "Qty Supplied" : "Qty Issued"}</TableHead>
                      <TableHead className="text-center">Qty Returning</TableHead>
                      {isVendorReturn ? (
                        <>
                          <TableHead className="text-right">Unit Rate (₹)</TableHead>
                          <TableHead className="text-right">Amount (₹)</TableHead>
                        </>
                      ) : (
                        <TableHead>Return Basis</TableHead>
                      )}
                      <TableHead>Remarks</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isVendorReturn
                      ? returnData.items.map((item: any) => (
                          <TableRow key={item.id}>
                            <TableCell>
                              <div className="font-medium">{item.code}</div>
                              <div className="text-xs text-muted-foreground">{item.name}</div>
                            </TableCell>
                            <TableCell>{item.batch}</TableCell>
                            <TableCell>{item.uom}</TableCell>
                            <TableCell className="text-center">{item.qtySupplied}</TableCell>
                            <TableCell className="text-center">{item.qtyReturning}</TableCell>
                            <TableCell className="text-right">{item.unitRate.toLocaleString()}</TableCell>
                            <TableCell className="text-right">{item.amount.toLocaleString()}</TableCell>
                            <TableCell>{item.remarks}</TableCell>
                          </TableRow>
                        ))
                      : returnData.items.map((item: any) => (
                          <TableRow key={item.id}>
                            <TableCell>
                              <div className="font-medium">{item.code}</div>
                              <div className="text-xs text-muted-foreground">{item.name}</div>
                            </TableCell>
                            <TableCell>{item.uom}</TableCell>
                            <TableCell className="text-center">{item.qtyIssued}</TableCell>
                            <TableCell className="text-center">{item.qtyReturning}</TableCell>
                            <TableCell>{item.returnBasis}</TableCell>
                            <TableCell>{item.remarks}</TableCell>
                          </TableRow>
                        ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t bg-muted/50 px-6 py-4">
              <div className="flex items-center gap-4">
                <div>
                  <span className="text-sm font-medium">Total Items:</span>
                  <span className="ml-2 text-lg font-bold">{returnData.totalItems}</span>
                </div>
                {isVendorReturn && (
                  <div>
                    <span className="text-sm font-medium">Total Value:</span>
                    <span className="ml-2 text-lg font-bold">₹{returnData.totalValue.toLocaleString()}</span>
                  </div>
                )}
              </div>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* Timeline Tab */}
        <TabsContent value="timeline" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Return Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {returnData.timeline.map((event, index) => (
                  <div key={index} className="flex">
                    <div className="mr-4 flex flex-col items-center">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                        <Clock className="h-5 w-5 text-blue-700" />
                      </div>
                      {index < returnData.timeline.length - 1 && <div className="h-full w-0.5 bg-blue-100"></div>}
                    </div>
                    <div className="pb-6">
                      <div className="text-sm font-medium">{event.action}</div>
                      <div className="text-xs text-muted-foreground">{event.date}</div>
                      <div className="mt-1 text-sm">By: {event.user}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
