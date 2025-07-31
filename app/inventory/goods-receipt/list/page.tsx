"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Download, Eye, FileText, MoreHorizontal, Printer, Search, Plus } from "lucide-react"
import Link from "next/link"
import { RouteGuard } from "@/lib/features/route-guard"

// Replace the local mockGRs with import from centralized data
import { grnData, vendorData } from "@/data/grn-data"
import { format } from "date-fns"

// Remove the local mockGRs definition and use the imported one

export default function GRListPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")

  // Backup navigation handler
  const handleNewGRClick = () => {
    console.log('[GR List] Navigating to new GR entry')
    router.push('/inventory/goods-receipt')
  }

  // Transform grnData to match the expected format
  const transformedGRs = grnData.map(grn => {
    const vendor = vendorData.find(v => v.id === grn.vendor)
    return {
      id: grn.id,
      date: format(new Date(grn.receiptDate), "yyyy-MM-dd"),
      vendor: vendor?.name || grn.vendor,
      poNumber: grn.poReference,
      items: grn.items.length,
      amount: grn.grandTotal,
      status: grn.status,
      documentType: grn.poReference ? "PO-Based" : "Direct"
    }
  })

  // Filter GRs based on search query
  const filteredGRs = transformedGRs.filter(
    (gr) =>
      gr.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gr.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (gr.poNumber && gr.poNumber.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  return (
    <RouteGuard
      feature="goodsReceipt"
      fallbackMessage="Goods Receipt Notes feature is not available with your current subscription. Please enable it in Feature Management to access this functionality."
    >
      <div className="container mx-auto py-6 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Goods Receipt List</h1>
            <p className="text-muted-foreground">View and manage all goods receipt notes</p>
          </div>
          <Button 
            asChild 
            className="action-button" 
            data-button-action="new-gr"
            onClick={handleNewGRClick}
          >
            <Link href="/inventory/goods-receipt" prefetch={false}>
              <Plus className="h-4 w-4 mr-2" />
              New GR Entry
            </Link>
          </Button>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex justify-between items-center">
              <CardTitle>All Goods Receipts</CardTitle>
              <div className="flex items-center gap-2">
                <div className="relative w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search GRs..."
                    className="pl-8"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>GR Number</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Vendor</TableHead>
                  <TableHead>PO Number</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredGRs.length > 0 ? (
                  filteredGRs.map((gr) => (
                    <TableRow key={gr.id}>
                      <TableCell className="font-medium">{gr.id}</TableCell>
                      <TableCell>{gr.date}</TableCell>
                      <TableCell>{gr.vendor}</TableCell>
                      <TableCell>{gr.poNumber || "-"}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{gr.documentType}</Badge>
                      </TableCell>
                      <TableCell>{gr.items}</TableCell>
                      <TableCell>₹{gr.amount.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-100">
                          {gr.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link href={`/inventory/goods-receipt/details/${gr.id}`}>
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Printer className="h-4 w-4 mr-2" />
                              Print GRN
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="h-4 w-4 mr-2" />
                              Download PDF
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="h-4 w-4 mr-2" />
                              View Documents
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-6 text-muted-foreground">
                      No goods receipts found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </RouteGuard>
  )
}
