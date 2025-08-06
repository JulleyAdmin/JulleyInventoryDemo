"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  MessageSquare, 
  Upload,
  Eye,
  User,
  Calendar
} from "lucide-react"
import { mockVendors, approvalStages, type Vendor, type VendorApproval } from "@/data/vendor-data"

// Consistent date formatting function to prevent hydration mismatch
function formatDate(dateString: string): string {
  const date = new Date(dateString)
  const day = date.getDate().toString().padStart(2, '0')
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

export function VendorApproval() {
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null)
  const [isApprovalDialogOpen, setIsApprovalDialogOpen] = useState(false)
  const [approvalComments, setApprovalComments] = useState("")

  // Get vendors that need approval
  const pendingVendors = mockVendors.filter(vendor => 
    vendor.status === 'UNDER_REVIEW' || vendor.status === 'DRAFT'
  )

  const getStageStatus = (vendor: Vendor, stageId: string) => {
    const approval = vendor.approvals.find(a => a.stage.toLowerCase() === stageId)
    if (!approval) return 'PENDING'
    return approval.status
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'REJECTED':
        return <XCircle className="h-4 w-4 text-red-500" />
      case 'PENDING':
        return <Clock className="h-4 w-4 text-yellow-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-400" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return <Badge variant="default">Approved</Badge>
      case 'REJECTED':
        return <Badge variant="destructive">Rejected</Badge>
      case 'PENDING':
        return <Badge variant="secondary">Pending</Badge>
      default:
        return <Badge variant="outline">Not Started</Badge>
    }
  }

  const handleApprove = (vendor: Vendor) => {
    console.log(`Approving vendor ${vendor.id} with comments: ${approvalComments}`)
    // In real app, this would update the vendor approval status
    setIsApprovalDialogOpen(false)
    setApprovalComments("")
  }

  const handleReject = (vendor: Vendor) => {
    console.log(`Rejecting vendor ${vendor.id} with comments: ${approvalComments}`)
    // In real app, this would update the vendor approval status
    setIsApprovalDialogOpen(false)
    setApprovalComments("")
  }

  const openApprovalDialog = (vendor: Vendor) => {
    setSelectedVendor(vendor)
    setIsApprovalDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingVendors.length}</div>
            <p className="text-xs text-muted-foreground">Requires action</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Procurement Stage</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {pendingVendors.filter(v => v.currentApprovalStage === 'Procurement').length}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting procurement</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Finance Stage</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {pendingVendors.filter(v => v.currentApprovalStage === 'Finance').length}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting finance</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Legal Stage</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {pendingVendors.filter(v => v.currentApprovalStage === 'Legal').length}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting legal</p>
          </CardContent>
        </Card>
      </div>

      {/* Pending Approvals Table */}
      <Card>
        <CardHeader>
          <CardTitle>Vendors Awaiting Approval</CardTitle>
          <CardDescription>
            Multi-stage approval workflow with detailed timeline tracking
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendor</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Current Stage</TableHead>
                <TableHead>Procurement</TableHead>
                <TableHead>Finance</TableHead>
                <TableHead>Legal</TableHead>
                <TableHead>Created Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingVendors.map((vendor) => (
                <TableRow key={vendor.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{vendor.displayName}</div>
                      <div className="text-sm text-muted-foreground">{vendor.vendorCode}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {vendor.type.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">
                      {vendor.currentApprovalStage || 'Procurement'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(getStageStatus(vendor, 'procurement'))}
                      {getStatusBadge(getStageStatus(vendor, 'procurement'))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(getStageStatus(vendor, 'finance'))}
                      {getStatusBadge(getStageStatus(vendor, 'finance'))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(getStageStatus(vendor, 'legal'))}
                      {getStatusBadge(getStageStatus(vendor, 'legal'))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      {formatDate(vendor.createdDate)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => openApprovalDialog(vendor)}
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        Review
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Approval History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Approval Activity</CardTitle>
          <CardDescription>
            Timeline of recent approval decisions across all vendors
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockVendors
              .flatMap(vendor => 
                vendor.approvals.map(approval => ({ ...approval, vendor }))
              )
              .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
              .slice(0, 10)
              .map((approval, index) => (
                <div key={`${approval.vendor.id}-${approval.id}`} className="flex items-start gap-4 pb-4 border-b last:border-b-0">
                  <div className="flex-shrink-0 mt-1">
                    {getStatusIcon(approval.status)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">{approval.vendor.displayName}</span>
                      <span className="text-sm text-muted-foreground">•</span>
                      <span className="text-sm">{approval.stage}</span>
                      {getStatusBadge(approval.status)}
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">
                      By {approval.approver} • {new Date(approval.timestamp).toLocaleString()}
                    </p>
                    {approval.comments && (
                      <p className="text-sm bg-muted p-2 rounded">{approval.comments}</p>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Approval Dialog */}
      <Dialog open={isApprovalDialogOpen} onOpenChange={setIsApprovalDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Review Vendor Approval</DialogTitle>
          </DialogHeader>
          {selectedVendor && (
            <div className="space-y-6">
              {/* Vendor Summary */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Vendor Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>Name:</strong> {selectedVendor.displayName}</div>
                    <div><strong>Code:</strong> {selectedVendor.vendorCode}</div>
                    <div><strong>Type:</strong> {selectedVendor.type.replace('_', ' ')}</div>
                    <div><strong>GSTIN:</strong> {selectedVendor.gstin}</div>
                    <div><strong>PAN:</strong> {selectedVendor.pan}</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Contact Information</h4>
                  <div className="space-y-2 text-sm">
                    {selectedVendor.contacts.find(c => c.isPrimary) && (
                      <>
                        <div><strong>Contact:</strong> {selectedVendor.contacts.find(c => c.isPrimary)?.name}</div>
                        <div><strong>Phone:</strong> {selectedVendor.contacts.find(c => c.isPrimary)?.phone}</div>
                        <div><strong>Email:</strong> {selectedVendor.contacts.find(c => c.isPrimary)?.email}</div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div>
                <h4 className="font-semibold mb-2">Documents</h4>
                <div className="grid grid-cols-2 gap-2">
                  {selectedVendor.documents.map(doc => (
                    <div key={doc.id} className="flex items-center gap-2 p-2 border rounded">
                      {doc.verified ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <AlertCircle className="h-4 w-4 text-yellow-500" />
                      )}
                      <span className="text-sm">{doc.type}</span>
                      <Badge variant={doc.verified ? "default" : "secondary"} className="text-xs">
                        {doc.verified ? "Verified" : "Pending"}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Approval Timeline */}
              <div>
                <h4 className="font-semibold mb-2">Approval Timeline</h4>
                <div className="space-y-3">
                  {approvalStages.map(stage => {
                    const approval = selectedVendor.approvals.find(a => a.stage.toLowerCase() === stage.id)
                    const status = approval?.status || 'PENDING'
                    
                    return (
                      <div key={stage.id} className="flex items-center gap-4 p-3 border rounded">
                        <div className="flex-shrink-0">
                          {getStatusIcon(status)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{stage.name}</span>
                            {getStatusBadge(status)}
                          </div>
                          {approval && (
                            <div className="text-sm text-muted-foreground mt-1">
                              By {approval.approver} • {new Date(approval.timestamp).toLocaleString()}
                              {approval.comments && (
                                <div className="mt-1 text-sm">{approval.comments}</div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Comments */}
              <div>
                <label className="text-sm font-medium mb-2 block">Comments</label>
                <Textarea
                  placeholder="Add your review comments..."
                  value={approvalComments}
                  onChange={(e) => setApprovalComments(e.target.value)}
                  rows={3}
                />
              </div>

              {/* Document Upload */}
              <div>
                <label className="text-sm font-medium mb-2 block">Supporting Documents (Optional)</label>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-4 text-center">
                  <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Drop files here or click to upload supporting documents
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsApprovalDialogOpen(false)}>
                  Cancel
                </Button>
                <Button 
                  variant="destructive" 
                  onClick={() => handleReject(selectedVendor)}
                  disabled={!approvalComments.trim()}
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  Reject
                </Button>
                <Button 
                  onClick={() => handleApprove(selectedVendor)}
                  disabled={!approvalComments.trim()}
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Approve
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
} 