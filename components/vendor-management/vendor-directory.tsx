"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  UserX, 
  Ban,
  MoreHorizontal,
  Building,
  Phone,
  Mail,
  MapPin
} from "lucide-react"
import { mockVendors, vendorTypes, vendorStatuses, type Vendor } from "@/data/vendor-data"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Consistent date formatting function to prevent hydration mismatch
function formatDate(dateString: string): string {
  const date = new Date(dateString)
  const day = date.getDate().toString().padStart(2, '0')
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

export function VendorDirectory() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)

  // Filter vendors based on search and filters
  const filteredVendors = mockVendors.filter(vendor => {
    const matchesSearch = vendor.legalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.vendorCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.displayName.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = typeFilter === "all" || vendor.type === typeFilter
    const matchesStatus = statusFilter === "all" || vendor.status === statusFilter
    
    return matchesSearch && matchesType && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    const statusConfig = vendorStatuses.find(s => s.value === status)
    return (
      <Badge variant={status === 'ACTIVE' ? 'default' : status === 'BLACKLISTED' ? 'destructive' : 'secondary'}>
        {statusConfig?.label || status}
      </Badge>
    )
  }

  const getTypeBadge = (type: string) => {
    const typeConfig = vendorTypes.find(t => t.value === type)
    return (
      <Badge variant="outline">
        {typeConfig?.label || type}
      </Badge>
    )
  }

  const handleViewVendor = (vendor: Vendor) => {
    setSelectedVendor(vendor)
    setIsViewDialogOpen(true)
  }

  const handleStatusChange = (vendorId: string, newStatus: string) => {
    console.log(`Changing vendor ${vendorId} status to ${newStatus}`)
    // In real app, this would update the vendor status
  }

  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search vendors by name, code, or display name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex gap-2">
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {vendorTypes.map(type => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              {vendorStatuses.map(status => (
                <SelectItem key={status.value} value={status.value}>
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Results Summary */}
      <div className="text-sm text-muted-foreground">
        Showing {filteredVendors.length} of {mockVendors.length} vendors
      </div>

      {/* Vendors Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendor Code</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Approval Date</TableHead>
                <TableHead>Created By</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredVendors.map((vendor) => (
                <TableRow key={vendor.id}>
                  <TableCell className="font-medium">{vendor.vendorCode}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{vendor.displayName}</div>
                      <div className="text-sm text-muted-foreground">{vendor.legalName}</div>
                    </div>
                  </TableCell>
                  <TableCell>{getTypeBadge(vendor.type)}</TableCell>
                  <TableCell>{getStatusBadge(vendor.status)}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {vendor.contacts.find(c => c.isPrimary)?.name || 'N/A'}
                      <div className="text-xs text-muted-foreground">
                        {vendor.contacts.find(c => c.isPrimary)?.phone || ''}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {vendor.address.city}, {vendor.address.state}
                    </div>
                  </TableCell>
                  <TableCell>
                    {vendor.approvedDate ? formatDate(vendor.approvedDate) : 'N/A'}
                  </TableCell>
                  <TableCell>{vendor.createdBy}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewVendor(vendor)}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        {vendor.status === 'ACTIVE' && (
                          <DropdownMenuItem onClick={() => handleStatusChange(vendor.id, 'INACTIVE')}>
                            <UserX className="h-4 w-4 mr-2" />
                            Disable
                          </DropdownMenuItem>
                        )}
                        {vendor.status !== 'BLACKLISTED' && (
                          <DropdownMenuItem 
                            onClick={() => handleStatusChange(vendor.id, 'BLACKLISTED')}
                            className="text-destructive"
                          >
                            <Ban className="h-4 w-4 mr-2" />
                            Blacklist
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* View Vendor Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Vendor Details</DialogTitle>
          </DialogHeader>
          {selectedVendor && (
            <div className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Basic Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>Code:</strong> {selectedVendor.vendorCode}</div>
                    <div><strong>Legal Name:</strong> {selectedVendor.legalName}</div>
                    <div><strong>Display Name:</strong> {selectedVendor.displayName}</div>
                    <div><strong>Type:</strong> {getTypeBadge(selectedVendor.type)}</div>
                    <div><strong>Status:</strong> {getStatusBadge(selectedVendor.status)}</div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Tax Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>GSTIN:</strong> {selectedVendor.gstin}</div>
                    <div><strong>PAN:</strong> {selectedVendor.pan}</div>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h4 className="font-semibold mb-2">Contact Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedVendor.contacts.map((contact, index) => (
                    <Card key={index} className="p-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <strong>{contact.name}</strong>
                          {contact.isPrimary && <Badge variant="outline" className="text-xs">Primary</Badge>}
                        </div>
                        <div className="text-sm text-muted-foreground">{contact.designation}</div>
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="h-3 w-3" />
                          {contact.phone}
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Mail className="h-3 w-3" />
                          {contact.email}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Address */}
              <div>
                <h4 className="font-semibold mb-2">Address</h4>
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="h-4 w-4 mt-0.5" />
                  <div>
                    {selectedVendor.address.street}<br />
                    {selectedVendor.address.city}, {selectedVendor.address.state} {selectedVendor.address.pincode}<br />
                    {selectedVendor.address.country}
                  </div>
                </div>
              </div>

              {/* Performance Summary */}
              <div>
                <h4 className="font-semibold mb-2">Performance Summary</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {selectedVendor.performance.fulfillmentRate}%
                    </div>
                    <div className="text-xs text-muted-foreground">Fulfillment Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {selectedVendor.performance.averageLeadTime}
                    </div>
                    <div className="text-xs text-muted-foreground">Avg Lead Time (days)</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {selectedVendor.performance.qualityScore}/5
                    </div>
                    <div className="text-xs text-muted-foreground">Quality Score</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">
                      {selectedVendor.performance.totalOrders}
                    </div>
                    <div className="text-xs text-muted-foreground">Total Orders</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
} 