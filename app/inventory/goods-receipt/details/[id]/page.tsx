"use client"

import { RouteGuard } from "@/lib/features/route-guard"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Download, FileText, Package, Calendar, User, Building, MapPin, CreditCard, AlertCircle } from "lucide-react"
import Link from "next/link"
import { grnData, vendorData, purchaseOrderData } from "@/data/grn-data"
import { format } from "date-fns"

export default function GRDetailsPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState("overview")
  const [grn, setGrn] = useState<any>(null)
  const [vendor, setVendor] = useState<any>(null)
  const [purchaseOrder, setPurchaseOrder] = useState<any>(null)

  useEffect(() => {
    // Find the GRN by ID
    const foundGrn = grnData.find(g => g.id === params.id || g.grnNumber === params.id)
    if (foundGrn) {
      setGrn(foundGrn)
      
      // Find the vendor
      const foundVendor = vendorData.find(v => v.id === foundGrn.vendor)
      setVendor(foundVendor)
      
      // Find the purchase order
      const foundPO = purchaseOrderData.find(po => po.poNumber === foundGrn.poReference)
      setPurchaseOrder(foundPO)
    }
  }, [params.id])

  if (!grn) {
    return (
      <RouteGuard
        feature="goodsReceipt"
        fallbackMessage="Goods Receipt Notes feature is not available with your current subscription. Please enable it in Feature Management to access this functionality."
      >
        <div className="container mx-auto p-6">
          <Card>
            <CardHeader>
              <CardTitle>GRN Not Found</CardTitle>
              <CardDescription>The requested goods receipt note could not be found.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/inventory/goods-receipt/list">
                <Button variant="outline">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to List
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </RouteGuard>
    )
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      "Approved": "default",
      "Pending": "secondary",
      "Rejected": "destructive"
    }
    return <Badge variant={variants[status] || "outline"}>{status}</Badge>
  }

  const formatCurrency = (amount: number, currency: string = "INR") => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2
    }).format(amount)
  }

  return (
    <RouteGuard
      feature="goodsReceipt"
      fallbackMessage="Goods Receipt Notes feature is not available with your current subscription. Please enable it in Feature Management to access this functionality."
    >
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Link href="/inventory/goods-receipt/list">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
              <h1 className="text-2xl font-semibold">Goods Receipt Details</h1>
            </div>
            <p className="text-sm text-muted-foreground">View and manage goods receipt information</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button variant="outline">
              <FileText className="mr-2 h-4 w-4" />
              Print
            </Button>
          </div>
        </div>

        {/* GRN Header Info */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{grn.grnNumber}</CardTitle>
                <CardDescription>Receipt Date: {format(new Date(grn.receiptDate), "dd MMM yyyy")}</CardDescription>
              </div>
              {getStatusBadge(grn.status)}
            </div>
          </CardHeader>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="items">Items ({grn.items.length})</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              {/* GRN Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">GRN Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">GRN Number</p>
                      <p className="font-medium">{grn.grnNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">PO Reference</p>
                      <p className="font-medium">{grn.poReference || "N/A"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Invoice Number</p>
                      <p className="font-medium">{grn.invoiceNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Invoice Date</p>
                      <p className="font-medium">{format(new Date(grn.invoiceDate), "dd MMM yyyy")}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Delivery Note</p>
                      <p className="font-medium">{grn.deliveryNoteNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Warehouse</p>
                      <p className="font-medium">{grn.warehouseName}</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Received by: {grn.receivedBy}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Inspected by: {grn.inspectedBy}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Vendor Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Vendor Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {vendor && (
                    <>
                      <div className="space-y-2">
                        <div>
                          <p className="text-sm text-muted-foreground">Vendor Name</p>
                          <p className="font-medium">{vendor.name}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Contact Person</p>
                          <p className="font-medium">{vendor.contactPerson}</p>
                        </div>
                      </div>
                      <Separator />
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{vendor.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{vendor.phone}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                          <span className="text-sm">
                            {vendor.address}, {vendor.city}, {vendor.state} - {vendor.pincode}
                          </span>
                        </div>
                        {vendor.gstNumber && (
                          <div className="flex items-center gap-2">
                            <CreditCard className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">GST: {vendor.gstNumber}</span>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Financial Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Financial Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Sub Total</p>
                    <p className="text-2xl font-semibold">{formatCurrency(grn.totalAmount)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Tax</p>
                    <p className="text-2xl font-semibold">{formatCurrency(grn.totalTax)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Grand Total</p>
                    <p className="text-2xl font-semibold">{formatCurrency(grn.grandTotal)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Remarks */}
            {grn.remarks && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Remarks</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{grn.remarks}</p>
                </CardContent>
              </Card>
            )}

            {/* Attachments */}
            {grn.attachments && grn.attachments.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Attachments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {grn.attachments.map((attachment: any) => (
                      <div key={attachment.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium text-sm">{attachment.fileName}</p>
                            <p className="text-xs text-muted-foreground">
                              {attachment.fileSize} • Uploaded by {attachment.uploadedBy} on {format(new Date(attachment.uploadDate), "dd MMM yyyy")}
                            </p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="items">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Received Items</CardTitle>
                <CardDescription>Details of all items received in this goods receipt</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item Code</TableHead>
                      <TableHead>Item Name</TableHead>
                      <TableHead>Batch</TableHead>
                      <TableHead className="text-center">PO Qty</TableHead>
                      <TableHead className="text-center">Received</TableHead>
                      <TableHead className="text-center">Accepted</TableHead>
                      <TableHead className="text-center">Rejected</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {grn.items.map((item: any) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.itemCode}</TableCell>
                        <TableCell>{item.itemName}</TableCell>
                        <TableCell>{item.batchNumber}</TableCell>
                        <TableCell className="text-center">{item.poQuantity}</TableCell>
                        <TableCell className="text-center">{item.receivedQuantity}</TableCell>
                        <TableCell className="text-center">{item.acceptedQuantity}</TableCell>
                        <TableCell className="text-center">
                          {item.rejectedQuantity > 0 ? (
                            <span className="text-red-600 font-medium">{item.rejectedQuantity}</span>
                          ) : (
                            item.rejectedQuantity
                          )}
                        </TableCell>
                        <TableCell>{item.locationCode}</TableCell>
                        <TableCell className="text-right">{formatCurrency(item.total)}</TableCell>
                        <TableCell>
                          {item.rejectedQuantity > 0 ? (
                            <div className="flex items-center gap-1">
                              <AlertCircle className="h-4 w-4 text-yellow-600" />
                              <span className="text-sm">Partial</span>
                            </div>
                          ) : (
                            <Badge variant="outline" className="text-green-600">OK</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                
                {/* Item Remarks */}
                <div className="mt-6 space-y-3">
                  {grn.items.filter((item: any) => item.remarks).map((item: any) => (
                    <div key={item.id} className="p-3 bg-muted/50 rounded-lg">
                      <p className="font-medium text-sm">{item.itemCode} - {item.itemName}</p>
                      <p className="text-sm text-muted-foreground mt-1">{item.remarks}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Activity History</CardTitle>
                <CardDescription>Timeline of all activities for this goods receipt</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Mock history data - in real app this would come from API */}
                  <div className="flex gap-4">
                    <div className="relative">
                      <div className="h-3 w-3 bg-green-600 rounded-full"></div>
                      <div className="absolute top-3 left-1.5 w-0.5 h-full bg-muted"></div>
                    </div>
                    <div className="flex-1 pb-8">
                      <p className="font-medium">GRN Approved</p>
                      <p className="text-sm text-muted-foreground">
                        Approved by {grn.inspectedBy} • {format(new Date(grn.receiptDate), "dd MMM yyyy, HH:mm")}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="relative">
                      <div className="h-3 w-3 bg-blue-600 rounded-full"></div>
                      <div className="absolute top-3 left-1.5 w-0.5 h-full bg-muted"></div>
                    </div>
                    <div className="flex-1 pb-8">
                      <p className="font-medium">Quality Inspection Completed</p>
                      <p className="text-sm text-muted-foreground">
                        Inspected by {grn.inspectedBy} • {format(new Date(grn.receiptDate), "dd MMM yyyy, HH:mm")}
                      </p>
                      {grn.items.some((item: any) => item.rejectedQuantity > 0) && (
                        <p className="text-sm text-yellow-600 mt-1">
                          Some items marked for rejection during inspection
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="relative">
                      <div className="h-3 w-3 bg-blue-600 rounded-full"></div>
                      <div className="absolute top-3 left-1.5 w-0.5 h-full bg-muted"></div>
                    </div>
                    <div className="flex-1 pb-8">
                      <p className="font-medium">Items Received at Warehouse</p>
                      <p className="text-sm text-muted-foreground">
                        Received by {grn.receivedBy} at {grn.warehouseName} • {format(new Date(grn.receiptDate), "dd MMM yyyy, HH:mm")}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="relative">
                      <div className="h-3 w-3 bg-gray-400 rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">GRN Created</p>
                      <p className="text-sm text-muted-foreground">
                        System generated • {format(new Date(grn.receiptDate), "dd MMM yyyy, HH:mm")}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </RouteGuard>
  )
}