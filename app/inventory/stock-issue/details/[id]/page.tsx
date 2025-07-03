"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Download, FileText, Printer } from "lucide-react"
import Link from "next/link"

// Add import for centralized data
import { stockIssueData } from "@/data/stock-issue-data"

export default function StockIssueDetailsPage() {
  const params = useParams()
  const { id } = params
  const [activeTab, setActiveTab] = useState("items")

  // Replace mockIssue with data from stockIssueData
  const foundIssue = stockIssueData.find((issue) => issue.issueNumber === id)

  // Mock data for a single stock issue
  const mockIssue = {
    id: "ISS-0001",
    date: "2023-05-15",
    department: "Production",
    location: "Main Warehouse",
    requestSlipNumber: "REQ-2023-0042",
    notes: "Materials needed for production line A",
    requestedBy: "John Doe",
    requestedDate: "2023-05-14",
    approvedBy: "Jane Smith",
    approvedDate: "2023-05-15",
    status: "Completed",
    items: [
      {
        sku: "ITM001",
        name: "Raw Material A",
        category: "Raw Materials",
        uom: "KG",
        quantity: 10,
        availableQuantity: 50,
        reason: "production",
        returnable: true,
      },
      {
        sku: "ITM002",
        name: "Component B",
        category: "Components",
        uom: "EA",
        quantity: 20,
        availableQuantity: 100,
        reason: "production",
        returnable: false,
      },
      {
        sku: "ITM003",
        name: "Tool C",
        category: "Tools",
        uom: "EA",
        quantity: 5,
        availableQuantity: 15,
        reason: "consumption",
        returnable: true,
      },
    ],
    attachments: [
      { name: "request_form.pdf", size: "245 KB", type: "application/pdf", date: "2023-05-14" },
      { name: "approval_document.docx", size: "132 KB", type: "application/docx", date: "2023-05-15" },
    ],
    timeline: [
      { date: "2023-05-14 09:30", event: "Request Created", user: "John Doe" },
      { date: "2023-05-14 14:15", event: "Request Submitted", user: "John Doe" },
      { date: "2023-05-15 08:45", event: "Request Approved", user: "Jane Smith" },
      { date: "2023-05-15 10:30", event: "Items Issued", user: "Mike Johnson" },
    ],
  }

  // In a real application, you would fetch the data based on the ID
  const issue = foundIssue || mockIssue

  const getReasonText = (reason: string) => {
    const reasons: Record<string, string> = {
      consumption: "Consumption",
      damage: "Damage/Loss",
      expired: "Expired",
      production: "Production",
      sample: "Sample",
      other: "Other",
    }
    return reasons[reason] || reason
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800"
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" asChild>
            <Link href="/inventory/stock-issue">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Stock Issue Details</h1>
            <p className="text-muted-foreground">Slip Number: {id}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Printer className="h-4 w-4" />
            Print
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Slip Information</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-1 text-sm">
              <dt className="font-medium">Slip Number:</dt>
              <dd>{issue.issueNumber || issue.id}</dd>
              <dt className="font-medium">Issue Date:</dt>
              <dd>{new Date(issue.issueDate || issue.date).toLocaleDateString()}</dd>
              <dt className="font-medium">Status:</dt>
              <dd>
                <Badge variant="outline" className={getStatusColor(issue.status)}>
                  {issue.status}
                </Badge>
              </dd>
              <dt className="font-medium">Request Slip:</dt>
              <dd>{issue.requestSlipNumber}</dd>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Location Details</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-1 text-sm">
              <dt className="font-medium">Department:</dt>
              <dd>{issue.department}</dd>
              <dt className="font-medium">Location:</dt>
              <dd>{issue.location}</dd>
              <dt className="font-medium">Total Items:</dt>
              <dd>{issue.items.length}</dd>
              <dt className="font-medium">Notes:</dt>
              <dd>{issue.notes}</dd>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Approval Information</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-1 text-sm">
              <dt className="font-medium">Requested By:</dt>
              <dd>{issue.requestedBy}</dd>
              <dt className="font-medium">Request Date:</dt>
              <dd>{new Date(issue.requestedDate).toLocaleDateString()}</dd>
              <dt className="font-medium">Approved By:</dt>
              <dd>{issue.approvedBy}</dd>
              <dt className="font-medium">Approval Date:</dt>
              <dd>{new Date(issue.approvedDate).toLocaleDateString()}</dd>
            </dl>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 md:w-auto md:inline-flex">
          <TabsTrigger value="items">Items</TabsTrigger>
          <TabsTrigger value="attachments">Attachments</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="items" className="border rounded-md p-4 mt-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">SKU</TableHead>
                <TableHead>Item Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="w-[80px]">UOM</TableHead>
                <TableHead className="w-[100px]">Quantity</TableHead>
                <TableHead className="w-[150px]">Reason</TableHead>
                <TableHead className="w-[100px]">Returnable</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {issue.items.map((item) => (
                <TableRow key={item.sku}>
                  <TableCell className="font-mono">{item.sku}</TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>{item.uom}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>{getReasonText(item.reason)}</TableCell>
                  <TableCell>{item.returnable ? "Yes" : "No"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="attachments" className="border rounded-md p-4 mt-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>File Name</TableHead>
                <TableHead className="w-[100px]">Size</TableHead>
                <TableHead className="w-[150px]">Date Added</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {issue.attachments.map((file) => (
                <TableRow key={file.name}>
                  <TableCell className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    {file.name}
                  </TableCell>
                  <TableCell>{file.size}</TableCell>
                  <TableCell>{file.date}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" className="h-8 px-2">
                      Download
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="timeline" className="border rounded-md p-4 mt-4">
          <div className="space-y-4">
            {issue.timeline.map((event, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  {index < issue.timeline.length - 1 && <div className="w-0.5 h-12 bg-border" />}
                </div>
                <div>
                  <p className="font-medium">{event.event}</p>
                  <p className="text-sm text-muted-foreground">
                    {event.date} by {event.user}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
