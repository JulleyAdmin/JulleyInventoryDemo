"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Printer, CheckCircle, XCircle, Clock, Package, User, Calendar, FileText } from "lucide-react"
import { mockStockRequests, getRequestItems, getRequestApprovals, mockUsers, mockProductDetails } from "@/data/stock-request-data"
import { RouteGuard } from "@/lib/features/route-guard"
import { format } from "date-fns"
import { mockItems } from "@/data/item-master-data"

function StockRequestDetailsContent({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [approvalComment, setApprovalComment] = useState("")
  const [activeTab, setActiveTab] = useState("info")

  // Find the request
  const request = mockStockRequests.find(r => r.request_id === params.id)
  const requestItems = getRequestItems(params.id)
  const approvalHistory = getRequestApprovals(params.id)

  if (!request) {
    return <div className="p-8">Request not found</div>
  }

  const getStatusBadgeVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case "Draft":
        return "secondary"
      case "Submitted":
        return "default"
      case "Approved":
        return "outline"
      case "Issued":
        return "default"
      case "Closed":
        return "secondary"
      case "Rejected":
        return "destructive"
      default:
        return "default"
    }
  }

  const getPriorityBadgeVariant = (priority: string): "default" | "secondary" | "destructive" => {
    switch (priority) {
      case "High":
        return "destructive"
      case "Medium":
        return "default"
      case "Low":
        return "secondary"
      default:
        return "default"
    }
  }

  const getItemStatusBadgeVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case "Pending":
        return "secondary"
      case "Approved":
        return "outline"
      case "Partially Issued":
        return "default"
      case "Fully Issued":
        return "default"
      case "Rejected":
        return "destructive"
      default:
        return "default"
    }
  }

  const handleApprove = () => {
    // In real app, submit approval to backend
    alert(`Request approved with comment: ${approvalComment}`)
    router.push("/inventory/stock-request")
  }

  const handleReject = () => {
    if (!approvalComment) {
      alert("Please provide a reason for rejection")
      return
    }
    // In real app, submit rejection to backend
    alert(`Request rejected with reason: ${approvalComment}`)
    router.push("/inventory/stock-request")
  }

  const getProductDetails = (productId: string) => {
    const product = mockItems.find(p => p.id === productId)
    return product ? { name: product.name, code: product.sku } : { name: "Unknown Product", code: "N/A" }
  }

  // Calculate totals
  const totalRequested = requestItems.reduce((sum, item) => sum + item.quantity_requested, 0)
  const totalApproved = requestItems.reduce((sum, item) => sum + (item.quantity_approved || 0), 0)
  const totalIssued = requestItems.reduce((sum, item) => sum + (item.quantity_issued || 0), 0)

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => router.push("/inventory/stock-request")}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold">{request.request_number}</h1>
            <p className="text-muted-foreground">Stock Request Details</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Printer className="mr-2 h-4 w-4" /> Print
          </Button>
          {request.status === "Submitted" && (
            <>
              <Button variant="outline" onClick={handleReject}>
                <XCircle className="mr-2 h-4 w-4" /> Reject
              </Button>
              <Button onClick={handleApprove}>
                <CheckCircle className="mr-2 h-4 w-4" /> Approve
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Status Badge */}
      <div className="mb-6">
        <Badge variant={getStatusBadgeVariant(request.status)} className="text-lg px-4 py-1">
          {request.status}
        </Badge>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="info">Request Info</TabsTrigger>
          <TabsTrigger value="items">Line Items ({requestItems.length})</TabsTrigger>
          <TabsTrigger value="history">Approval & Issue History</TabsTrigger>
        </TabsList>

        <TabsContent value="info">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Request Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label className="text-sm text-muted-foreground">Requested By</Label>
                        <p className="font-medium">{mockUsers[request.requested_by]?.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label className="text-sm text-muted-foreground">Department</Label>
                        <p className="font-medium">{request.requesting_department}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label className="text-sm text-muted-foreground">Request Date</Label>
                        <p className="font-medium">{format(new Date(request.request_date), "dd MMM yyyy")}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label className="text-sm text-muted-foreground">Required By</Label>
                        <p className="font-medium">{format(new Date(request.required_by_date), "dd MMM yyyy")}</p>
                      </div>
                    </div>
                    {request.approved_by && (
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <Label className="text-sm text-muted-foreground">Approved By</Label>
                          <p className="font-medium">{mockUsers[request.approved_by]?.name}</p>
                        </div>
                      </div>
                    )}
                    {request.approval_date && (
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <Label className="text-sm text-muted-foreground">Approval Date</Label>
                          <p className="font-medium">{format(new Date(request.approval_date), "dd MMM yyyy")}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="mt-6">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <Label className="text-sm text-muted-foreground">Purpose / Notes</Label>
                  </div>
                  <p className="text-sm bg-muted p-3 rounded-md">{request.purpose}</p>
                </div>
              </CardContent>
            </Card>

            {/* Summary Card */}
            <Card>
              <CardHeader>
                <CardTitle>Request Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold">{totalRequested}</p>
                    <p className="text-sm text-muted-foreground">Total Requested</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-green-600">{totalApproved}</p>
                    <p className="text-sm text-muted-foreground">Total Approved</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-blue-600">{totalIssued}</p>
                    <p className="text-sm text-muted-foreground">Total Issued</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Approval Section for Submitted Requests */}
            {request.status === "Submitted" && (
              <Card>
                <CardHeader>
                  <CardTitle>Approval Action</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label>Comments</Label>
                      <Textarea
                        placeholder="Enter approval comments or rejection reason..."
                        value={approvalComment}
                        onChange={(e) => setApprovalComment(e.target.value)}
                        rows={4}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="items">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Requested</TableHead>
                    <TableHead>Approved</TableHead>
                    <TableHead>Issued</TableHead>
                    <TableHead>Balance</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requestItems.map((item) => {
                    const product = getProductDetails(item.product_id)
                    const balance = (item.quantity_approved || 0) - (item.quantity_issued || 0)
                    
                    return (
                      <TableRow key={item.request_item_id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{product.name}</p>
                            <p className="text-sm text-muted-foreground">{product.code}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getPriorityBadgeVariant(item.priority)}>
                            {item.priority}
                          </Badge>
                        </TableCell>
                        <TableCell>{item.quantity_requested}</TableCell>
                        <TableCell>
                          {item.quantity_approved !== null ? (
                            <span className="text-green-600">{item.quantity_approved}</span>
                          ) : (
                            "-"
                          )}
                        </TableCell>
                        <TableCell>
                          {item.quantity_issued !== null ? (
                            <span className="text-blue-600">{item.quantity_issued}</span>
                          ) : (
                            "-"
                          )}
                        </TableCell>
                        <TableCell>
                          {item.quantity_approved !== null ? (
                            <span className={balance > 0 ? "text-orange-600" : ""}>
                              {balance}
                            </span>
                          ) : (
                            "-"
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge variant={getItemStatusBadgeVariant(item.status)}>
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-xs">
                          <p className="text-sm text-muted-foreground truncate">
                            {item.notes || "-"}
                          </p>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Approval & Issue History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Request Created */}
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <FileText className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="w-0.5 h-16 bg-gray-200 mt-2"></div>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Request Created</p>
                    <p className="text-sm text-muted-foreground">
                      {mockUsers[request.requested_by]?.name} • {format(new Date(request.created_at), "dd MMM yyyy HH:mm")}
                    </p>
                  </div>
                </div>

                {/* Approval History */}
                {approvalHistory.map((approval, index) => (
                  <div key={approval.approval_id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        approval.action === "Approved" ? "bg-green-100" : "bg-red-100"
                      }`}>
                        {approval.action === "Approved" ? (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-600" />
                        )}
                      </div>
                      {index < approvalHistory.length - 1 && (
                        <div className="w-0.5 h-16 bg-gray-200 mt-2"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">Request {approval.action}</p>
                      <p className="text-sm text-muted-foreground">
                        {mockUsers[approval.approver_id]?.name} • {format(new Date(approval.action_date), "dd MMM yyyy HH:mm")}
                      </p>
                      {approval.comments && (
                        <p className="text-sm mt-1 bg-muted p-2 rounded">
                          {approval.comments}
                        </p>
                      )}
                    </div>
                  </div>
                ))}

                {/* Issue History (if any) */}
                {request.status === "Issued" && (
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Package className="h-4 w-4 text-blue-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">Items Issued</p>
                      <p className="text-sm text-muted-foreground">
                        Stores Team • {format(new Date(request.updated_at), "dd MMM yyyy HH:mm")}
                      </p>
                      <p className="text-sm mt-1">
                        {totalIssued} items issued through Stock Issue process
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default function StockRequestDetailsPage({ params }: { params: { id: string } }) {
  return (
    <RouteGuard feature="stockIssues">
      <StockRequestDetailsContent params={params} />
    </RouteGuard>
  )
}