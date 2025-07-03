"use client"

import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { 
  ArrowLeft, 
  Download, 
  Edit, 
  FileText, 
  IndianRupee, 
  MoreVertical, 
  Printer,
  Truck,
  Calendar,
  Building2,
  MapPin,
  Phone,
  Mail,
  Package,
  Check,
  Clock,
  X,
  AlertCircle
} from "lucide-react"
import Link from "next/link"
import { mockInvoices, mockVendors } from "@/data/invoice-data"
import { format } from "date-fns"

export default function InvoiceDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const invoiceId = params.id as string
  
  const invoice = mockInvoices.find(inv => inv.invoice_id === invoiceId)
  const vendor = invoice ? mockVendors.find(v => v.vendor_id === invoice.vendor_id) : null
  
  if (!invoice) {
    return (
      <div className="container mx-auto p-6">
        <Card>
          <CardContent className="p-6">
            <p className="text-center text-muted-foreground">Invoice not found</p>
            <div className="text-center mt-4">
              <Link href="/inventory/invoice-management/list">
                <Button variant="outline">Back to List</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "destructive", label: string }> = {
      Draft: { variant: "secondary", label: "Draft" },
      Finalized: { variant: "default", label: "Finalized" },
      Cancelled: { variant: "destructive", label: "Cancelled" }
    }
    const config = variants[status] || { variant: "default", label: status }
    return <Badge variant={config.variant}>{config.label}</Badge>
  }

  const getPaymentStatusBadge = (status: string) => {
    const config: Record<string, { icon: React.ReactNode, className: string }> = {
      Paid: { icon: <Check className="h-3 w-3" />, className: "bg-green-100 text-green-800" },
      Pending: { icon: <Clock className="h-3 w-3" />, className: "bg-yellow-100 text-yellow-800" },
      Partial: { icon: <AlertCircle className="h-3 w-3" />, className: "bg-orange-100 text-orange-800" },
      Overdue: { icon: <X className="h-3 w-3" />, className: "bg-red-100 text-red-800" }
    }
    const { icon, className } = config[status] || { icon: null, className: "" }
    return (
      <Badge variant="outline" className={className}>
        {icon}
        <span className="ml-1">{status}</span>
      </Badge>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{invoice.invoice_number}</h1>
            <p className="text-muted-foreground">Invoice Details</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon">
            <Printer className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon">
            <Download className="h-4 w-4" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Link href={`/inventory/invoice-management/edit/${invoice.invoice_id}`}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Invoice
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>Duplicate Invoice</DropdownMenuItem>
              <DropdownMenuItem>Send by Email</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">Cancel Invoice</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Invoice Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Invoice Date</p>
                  <p className="font-medium">{format(new Date(invoice.invoice_date), "dd MMM yyyy")}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Due Date</p>
                  <p className="font-medium">{format(new Date(invoice.due_date), "dd MMM yyyy")}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Payment Terms</p>
                  <p className="font-medium">{invoice.payment_terms}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Place of Supply</p>
                  <p className="font-medium">{invoice.place_of_supply}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  {getStatusBadge(invoice.status)}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Payment Status</p>
                  {getPaymentStatusBadge(invoice.payment_status)}
                </div>
              </div>

              {(invoice.po_reference || invoice.grn_reference) && (
                <>
                  <Separator />
                  <div className="grid grid-cols-2 gap-4">
                    {invoice.po_reference && (
                      <div>
                        <p className="text-sm text-muted-foreground">PO Reference</p>
                        <Link href={`/inventory/purchase-orders/details/${invoice.po_reference}`} className="text-blue-600 hover:underline font-medium">
                          {invoice.po_reference}
                        </Link>
                      </div>
                    )}
                    {invoice.grn_reference && (
                      <div>
                        <p className="text-sm text-muted-foreground">GRN Reference</p>
                        <Link href={`/inventory/goods-receipt/details/${invoice.grn_reference}`} className="text-blue-600 hover:underline font-medium">
                          {invoice.grn_reference}
                        </Link>
                      </div>
                    )}
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Line Items</CardTitle>
              <CardDescription>Products and services in this invoice</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>HSN/SAC</TableHead>
                    <TableHead className="text-right">Qty</TableHead>
                    <TableHead className="text-right">Rate</TableHead>
                    <TableHead className="text-right">Discount</TableHead>
                    <TableHead className="text-right">Taxable</TableHead>
                    <TableHead className="text-right">GST</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoice.items.map((item) => (
                    <TableRow key={item.invoice_item_id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{item.product_name}</p>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </TableCell>
                      <TableCell>{item.hsn_code}</TableCell>
                      <TableCell className="text-right">{item.quantity} {item.unit}</TableCell>
                      <TableCell className="text-right">₹{item.unit_price.toFixed(2)}</TableCell>
                      <TableCell className="text-right">
                        {item.discount_percent > 0 && (
                          <span>{item.discount_percent}%</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">₹{item.taxable_amount.toFixed(2)}</TableCell>
                      <TableCell className="text-right">
                        <div className="text-sm">
                          {item.cgst_rate > 0 && (
                            <div>CGST {item.cgst_rate}%: ₹{item.cgst_amount.toFixed(2)}</div>
                          )}
                          {item.sgst_rate > 0 && (
                            <div>SGST {item.sgst_rate}%: ₹{item.sgst_amount.toFixed(2)}</div>
                          )}
                          {item.igst_rate > 0 && (
                            <div>IGST {item.igst_rate}%: ₹{item.igst_amount.toFixed(2)}</div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-medium">₹{item.total_amount.toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{invoice.subtotal_amount.toFixed(2)}</span>
                </div>
                {invoice.discount_amount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span>Discount</span>
                    <span className="text-red-600">- ₹{invoice.discount_amount.toFixed(2)}</span>
                  </div>
                )}
                {invoice.handling_charges > 0 && (
                  <div className="flex justify-between text-sm">
                    <span>Handling Charges</span>
                    <span>+ ₹{invoice.handling_charges.toFixed(2)}</span>
                  </div>
                )}
                {invoice.other_charges > 0 && (
                  <div className="flex justify-between text-sm">
                    <span>Other Charges</span>
                    <span>+ ₹{invoice.other_charges.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Total Tax ({invoice.gst_type})</span>
                  <span>₹{invoice.tax_amount.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Grand Total</span>
                  <span>₹{invoice.total_amount.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Vendor Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="font-medium">{vendor?.name}</p>
                {vendor?.gst_number && (
                  <p className="text-sm text-muted-foreground">GST: {vendor.gst_number}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {(invoice.transporter_name || invoice.vehicle_number || invoice.delivery_mode) && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Transportation Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {invoice.transporter_name && (
                  <div>
                    <p className="text-sm text-muted-foreground">Transporter</p>
                    <p className="font-medium">{invoice.transporter_name}</p>
                  </div>
                )}
                {invoice.vehicle_number && (
                  <div>
                    <p className="text-sm text-muted-foreground">Vehicle Number</p>
                    <p className="font-medium">{invoice.vehicle_number}</p>
                  </div>
                )}
                {invoice.delivery_mode && (
                  <div>
                    <p className="text-sm text-muted-foreground">Delivery Mode</p>
                    <p className="font-medium">{invoice.delivery_mode}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {invoice.attachments.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Attachments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {invoice.attachments.map((attachment) => (
                    <div key={attachment.attachment_id} className="flex items-center justify-between p-2 border rounded">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        <div>
                          <p className="text-sm font-medium">{attachment.file_name}</p>
                          <p className="text-xs text-muted-foreground">{attachment.file_size}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Created</span>
                  <span>{format(new Date(invoice.created_at), "dd MMM yyyy, HH:mm")}</span>
                </div>
                {invoice.updated_at !== invoice.created_at && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last Updated</span>
                    <span>{format(new Date(invoice.updated_at), "dd MMM yyyy, HH:mm")}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}