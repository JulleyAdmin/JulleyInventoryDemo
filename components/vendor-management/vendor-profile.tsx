"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  User, 
  Building, 
  CreditCard, 
  FileText, 
  TrendingUp, 
  Clock,
  CheckCircle,
  AlertCircle,
  Phone,
  Mail,
  MapPin
} from "lucide-react"
import { mockVendors, type Vendor } from "@/data/vendor-data"

// Consistent date formatting function to prevent hydration mismatch
function formatDate(dateString: string): string {
  const date = new Date(dateString)
  const day = date.getDate().toString().padStart(2, '0')
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

export function VendorProfile() {
  const [selectedVendorId, setSelectedVendorId] = useState(mockVendors[0]?.id || "")
  const selectedVendor = mockVendors.find(v => v.id === selectedVendorId)

  if (!selectedVendor) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Select a vendor to view profile</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Vendor Selector */}
      <div className="flex items-center gap-4">
        <label className="text-sm font-medium">Select Vendor:</label>
        <Select value={selectedVendorId} onValueChange={setSelectedVendorId}>
          <SelectTrigger className="w-[300px]">
            <SelectValue placeholder="Choose a vendor" />
          </SelectTrigger>
          <SelectContent>
            {mockVendors.map(vendor => (
              <SelectItem key={vendor.id} value={vendor.id}>
                {vendor.displayName} ({vendor.vendorCode})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Vendor Header */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{selectedVendor.displayName}</CardTitle>
              <CardDescription className="text-base mt-1">
                {selectedVendor.legalName} • {selectedVendor.vendorCode}
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Badge variant={selectedVendor.status === 'ACTIVE' ? 'default' : 'secondary'}>
                {selectedVendor.status}
              </Badge>
              <Badge variant="outline">
                {selectedVendor.type.replace('_', ' ')}
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Profile Tabs */}
      <Tabs defaultValue="general" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="general" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            General Info
          </TabsTrigger>
          <TabsTrigger value="financial" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            Tax/Bank Details
          </TabsTrigger>
          <TabsTrigger value="linked" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Linked Records
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Performance
          </TabsTrigger>
          <TabsTrigger value="history" className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Status History
          </TabsTrigger>
        </TabsList>

        {/* General Info Tab */}
        <TabsContent value="general" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Legal Name</label>
                  <p className="text-sm">{selectedVendor.legalName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Display Name</label>
                  <p className="text-sm">{selectedVendor.displayName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Vendor Code</label>
                  <p className="text-sm font-mono">{selectedVendor.vendorCode}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Type</label>
                  <p className="text-sm">{selectedVendor.type.replace('_', ' ')}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Created By</label>
                  <p className="text-sm">{selectedVendor.createdBy}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Created Date</label>
                  <p className="text-sm">{formatDate(selectedVendor.createdDate)}</p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedVendor.contacts.map((contact, index) => (
                  <div key={index} className="border rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-medium">{contact.name}</h4>
                      {contact.isPrimary && <Badge variant="outline" className="text-xs">Primary</Badge>}
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>{contact.designation}</p>
                      <div className="flex items-center gap-2">
                        <Phone className="h-3 w-3" />
                        {contact.phone}
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="h-3 w-3" />
                        {contact.email}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Address */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg">Address</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-1 text-muted-foreground" />
                  <div className="text-sm">
                    <p>{selectedVendor.address.street}</p>
                    <p>{selectedVendor.address.city}, {selectedVendor.address.state} {selectedVendor.address.pincode}</p>
                    <p>{selectedVendor.address.country}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Financial Tab */}
        <TabsContent value="financial" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Tax Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tax Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">GSTIN</label>
                  <p className="text-sm font-mono">{selectedVendor.gstin}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">PAN</label>
                  <p className="text-sm font-mono">{selectedVendor.pan}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Documents</label>
                  <div className="space-y-2">
                    {selectedVendor.documents.map(doc => (
                      <div key={doc.id} className="flex items-center gap-2 text-sm">
                        {doc.verified ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <AlertCircle className="h-4 w-4 text-yellow-500" />
                        )}
                        <span>{doc.type}</span>
                        <Badge variant={doc.verified ? "default" : "secondary"} className="text-xs">
                          {doc.verified ? "Verified" : "Pending"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Bank Details */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Bank Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Bank Name</label>
                  <p className="text-sm">{selectedVendor.bankDetails.bankName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Account Number</label>
                  <p className="text-sm font-mono">***********{selectedVendor.bankDetails.accountNumber.slice(-4)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">IFSC Code</label>
                  <p className="text-sm font-mono">{selectedVendor.bankDetails.ifscCode}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Account Type</label>
                  <p className="text-sm">{selectedVendor.bankDetails.accountType}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Branch</label>
                  <p className="text-sm">{selectedVendor.bankDetails.branchName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Account Holder</label>
                  <p className="text-sm">{selectedVendor.bankDetails.accountHolderName}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Linked Records Tab */}
        <TabsContent value="linked" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Purchase Orders */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Purchase Orders</CardTitle>
                <CardDescription>{selectedVendor.linkedPOs.length} orders</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {selectedVendor.linkedPOs.slice(0, 5).map(po => (
                    <div key={po} className="text-sm p-2 bg-muted rounded">
                      {po}
                    </div>
                  ))}
                  {selectedVendor.linkedPOs.length > 5 && (
                    <p className="text-xs text-muted-foreground">
                      +{selectedVendor.linkedPOs.length - 5} more...
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Invoices */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Invoices</CardTitle>
                <CardDescription>{selectedVendor.linkedInvoices.length} invoices</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {selectedVendor.linkedInvoices.slice(0, 5).map(invoice => (
                    <div key={invoice} className="text-sm p-2 bg-muted rounded">
                      {invoice}
                    </div>
                  ))}
                  {selectedVendor.linkedInvoices.length > 5 && (
                    <p className="text-xs text-muted-foreground">
                      +{selectedVendor.linkedInvoices.length - 5} more...
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* GRNs */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">GRNs</CardTitle>
                <CardDescription>{selectedVendor.linkedGRNs.length} receipts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {selectedVendor.linkedGRNs.slice(0, 5).map(grn => (
                    <div key={grn} className="text-sm p-2 bg-muted rounded">
                      {grn}
                    </div>
                  ))}
                  {selectedVendor.linkedGRNs.length > 5 && (
                    <p className="text-xs text-muted-foreground">
                      +{selectedVendor.linkedGRNs.length - 5} more...
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600">
                  {selectedVendor.performance.fulfillmentRate}%
                </div>
                <div className="text-sm text-muted-foreground">Fulfillment Rate</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {selectedVendor.performance.averageLeadTime}
                </div>
                <div className="text-sm text-muted-foreground">Avg Lead Time (days)</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {selectedVendor.performance.qualityScore}/5
                </div>
                <div className="text-sm text-muted-foreground">Quality Score</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {selectedVendor.performance.onTimeDelivery}%
                </div>
                <div className="text-sm text-muted-foreground">On-Time Delivery</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Order Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Total Orders</span>
                  <span className="font-medium">{selectedVendor.performance.totalOrders}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Total Value</span>
                  <span className="font-medium">₹{selectedVendor.performance.totalValue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Last Order</span>
                  <span className="font-medium">
                    {selectedVendor.performance.lastOrderDate ? 
                      formatDate(selectedVendor.performance.lastOrderDate) : 
                      'N/A'
                    }
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Classification</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Tier</span>
                  <Badge variant={selectedVendor.classification.tier === 'A' ? 'default' : 'secondary'}>
                    Tier {selectedVendor.classification.tier}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Category</span>
                  <Badge variant="outline">
                    {selectedVendor.classification.category.replace('_', ' ')}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <Badge variant="outline">
                    {selectedVendor.classification.status}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Score</span>
                  <span className="font-medium">{selectedVendor.classification.score}/100</span>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Tags</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedVendor.classification.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Status History Tab */}
        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Approval Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {selectedVendor.approvals.map((approval, index) => (
                  <div key={approval.id} className="flex items-start gap-4 pb-4 border-b last:border-b-0">
                    <div className="flex-shrink-0">
                      {approval.status === 'APPROVED' ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : approval.status === 'REJECTED' ? (
                        <AlertCircle className="h-5 w-5 text-red-500" />
                      ) : (
                        <Clock className="h-5 w-5 text-yellow-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium">{approval.stage}</h4>
                        <Badge variant={
                          approval.status === 'APPROVED' ? 'default' : 
                          approval.status === 'REJECTED' ? 'destructive' : 
                          'secondary'
                        }>
                          {approval.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">
                        By {approval.approver} • {new Date(approval.timestamp).toLocaleString()}
                      </p>
                      {approval.comments && (
                        <p className="text-sm">{approval.comments}</p>
                      )}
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