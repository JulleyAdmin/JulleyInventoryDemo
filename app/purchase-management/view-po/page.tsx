"use client"

import { useState } from "react"
import { format } from "date-fns"
import {
  Eye,
  Printer,
  X,
  FileText,
  Package,
  Search,
  Filter,
  Download,
  Calendar,
  Building2,
  AlertTriangle,
  CheckCircle,
  Clock,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/components/ui/use-toast"

// Sample PO data
const samplePOs = [
  {
    id: "PO-20241215-001",
    vendor: "Tech Solutions Pvt Ltd",
    vendorGSTIN: "29ABCDE1234F1Z5",
    poDate: new Date(2024, 11, 15),
    deliveryDate: new Date(2024, 11, 30),
    totalValue: 45999.75,
    status: "issued",
    linkedPR: "PR-2024-0042",
    grnLinked: false,
    items: [
      { name: "Laptop - Dell XPS 15", quantity: 2, rate: 1899.99, total: 3799.98 },
      { name: 'Monitor - LG 27" 4K', quantity: 2, rate: 349.99, total: 699.98 },
    ],
    deliveryLocation: "Bangalore Office, 123 Tech Park, Electronic City",
    paymentTerms: "Net 30 Days",
    validity: "60 Days",
    handlingCharges: 500,
    otherCharges: 250,
    taraInsights: {
      deliveryETA: "Dec 28, 2024",
      riskLevel: "low",
      vendorRating: 4.5,
      priceVariance: "+2.5%"
    }
  },
  {
    id: "PO-20241214-002",
    vendor: "Office Supplies Co.",
    vendorGSTIN: "27FGHIJ5678K2L6",
    poDate: new Date(2024, 11, 14),
    deliveryDate: new Date(2024, 11, 25),
    totalValue: 12750.50,
    status: "acknowledged",
    linkedPR: "PR-2024-0039",
    grnLinked: true,
    items: [
      { name: "Copy Paper (Case)", quantity: 10, rate: 45.99, total: 459.9 },
      { name: "Ink Cartridges", quantity: 15, rate: 29.99, total: 449.85 },
    ],
    deliveryLocation: "Mumbai Office, 456 Business Center, Andheri",
    paymentTerms: "Net 45 Days",
    validity: "30 Days",
    handlingCharges: 200,
    otherCharges: 100,
    taraInsights: {
      deliveryETA: "Dec 23, 2024",
      riskLevel: "medium",
      vendorRating: 4.2,
      priceVariance: "-1.2%"
    }
  },
  {
    id: "PO-20241213-003",
    vendor: "Industrial Equipment Ltd",
    vendorGSTIN: "36MNOPQ9012R3M7",
    poDate: new Date(2024, 11, 13),
    deliveryDate: new Date(2025, 0, 10),
    totalValue: 89500.00,
    status: "draft",
    linkedPR: null,
    grnLinked: false,
    items: [
      { name: "Manufacturing Equipment", quantity: 1, rate: 75000.00, total: 75000.00 },
      { name: "Installation Services", quantity: 1, rate: 10000.00, total: 10000.00 },
    ],
    deliveryLocation: "Factory, Hyderabad Industrial Area",
    paymentTerms: "50% Advance, 50% on Delivery",
    validity: "90 Days",
    handlingCharges: 1000,
    otherCharges: 500,
    taraInsights: {
      deliveryETA: "Jan 8, 2025",
      riskLevel: "high",
      vendorRating: 4.0,
      priceVariance: "+5.8%"
    }
  },
  {
    id: "PO-20241212-004",
    vendor: "Stationery World",
    vendorGSTIN: "19STUVW3456X4N8",
    poDate: new Date(2024, 11, 12),
    deliveryDate: new Date(2024, 11, 20),
    totalValue: 5680.25,
    status: "cancelled",
    linkedPR: "PR-2024-0038",
    grnLinked: false,
    items: [
      { name: "Office Chairs", quantity: 5, rate: 800.00, total: 4000.00 },
      { name: "Desk Organizers", quantity: 10, rate: 150.00, total: 1500.00 },
    ],
    deliveryLocation: "Delhi Office, Corporate Tower, Connaught Place",
    paymentTerms: "Net 30 Days",
    validity: "30 Days",
    handlingCharges: 150,
    otherCharges: 75,
    taraInsights: {
      deliveryETA: "N/A",
      riskLevel: "low",
      vendorRating: 3.8,
      priceVariance: "0%"
    }
  }
]

const statusConfig = {
  draft: { label: "Draft", color: "bg-muted text-muted-foreground", icon: FileText },
  issued: { label: "Issued", color: "bg-blue-500/10 text-blue-500 dark:bg-blue-500/20 dark:text-blue-400", icon: CheckCircle },
  acknowledged: { label: "Acknowledged", color: "bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400", icon: CheckCircle },
  cancelled: { label: "Cancelled", color: "bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400", icon: X },
}

const riskConfig = {
  low: { color: "text-green-600 dark:text-green-400", bg: "bg-green-500/10 dark:bg-green-500/20" },
  medium: { color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-500/10 dark:bg-yellow-500/20" },
  high: { color: "text-red-600 dark:text-red-400", bg: "bg-red-500/10 dark:bg-red-500/20" },
}

export default function ViewPurchaseOrders() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedVendor, setSelectedVendor] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({})
  const [selectedPO, setSelectedPO] = useState<any>(null)
  const [showFilters, setShowFilters] = useState(false)
  const { toast } = useToast()

  // Get unique vendors for filter
  const vendors = Array.from(new Set(samplePOs.map(po => po.vendor)))

  // Filter POs based on search and filters
  const filteredPOs = samplePOs.filter((po) => {
    const matchesSearch = 
      po.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      po.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      po.linkedPR?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesVendor = selectedVendor === "all" || po.vendor === selectedVendor
    const matchesStatus = selectedStatus === "all" || po.status === selectedStatus
    
    const matchesDateRange = 
      (!dateRange.from || po.poDate >= dateRange.from) &&
      (!dateRange.to || po.poDate <= dateRange.to)

    return matchesSearch && matchesVendor && matchesStatus && matchesDateRange
  })

  // Handle actions
  const handlePrint = (po: any) => {
    toast({
      title: "Generating PDF",
      description: `PO ${po.id} is being prepared for printing.`,
    })
  }

  const handleCancel = (po: any) => {
    toast({
      title: "PO Cancelled",
      description: `Purchase order ${po.id} has been cancelled.`,
      variant: "destructive",
    })
  }

  const handleConvertToGRN = (po: any) => {
    toast({
      title: "Converting to GRN",
      description: `Creating GRN from PO ${po.id}`,
    })
  }

  const StatusBadge = ({ status }: { status: string }) => {
    const config = statusConfig[status as keyof typeof statusConfig]
    const Icon = config.icon
    
    return (
      <Badge variant="secondary" className={cn("gap-1", config.color)}>
        <Icon className="h-3 w-3" />
        {config.label}
      </Badge>
    )
  }

  const RiskIndicator = ({ level }: { level: string }) => {
    const config = riskConfig[level as keyof typeof riskConfig]
    
    return (
      <div className={cn("inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium", config.bg, config.color)}>
        <AlertTriangle className="h-3 w-3" />
        {level.toUpperCase()}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6 max-w-7xl">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Purchase Orders</h1>
              <p className="text-muted-foreground mt-1">Track and manage all purchase orders</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Tara AI Insights
              </Badge>
              <Button className="gap-2">
                <FileText className="h-4 w-4" />
                Create PO
              </Button>
            </div>
          </div>

          {/* Filters */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative flex-1 min-w-[300px]">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Search by PO No, Vendor, or PR..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="gap-2"
                >
                  <Filter className="h-4 w-4" />
                  Filters
                </Button>
              </div>
              
              {showFilters && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t">
                  <div className="space-y-2">
                    <Label>Vendor</Label>
                    <Select value={selectedVendor} onValueChange={setSelectedVendor}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Vendors</SelectItem>
                        {vendors.map((vendor) => (
                          <SelectItem key={vendor} value={vendor}>
                            {vendor}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Status</Label>
                    <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="draft">Draft</SelectItem>
                        <SelectItem value="issued">Issued</SelectItem>
                        <SelectItem value="acknowledged">Acknowledged</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>From Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !dateRange.from && "text-muted-foreground"
                          )}
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          {dateRange.from ? format(dateRange.from, "PPP") : "Pick date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <CalendarComponent
                          mode="single"
                          selected={dateRange.from}
                          onSelect={(date) => setDateRange({ ...dateRange, from: date })}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>To Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !dateRange.to && "text-muted-foreground"
                          )}
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          {dateRange.to ? format(dateRange.to, "PPP") : "Pick date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <CalendarComponent
                          mode="single"
                          selected={dateRange.to}
                          onSelect={(date) => setDateRange({ ...dateRange, to: date })}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              )}
            </CardHeader>
          </Card>

          {/* PO Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Purchase Orders ({filteredPOs.length})</CardTitle>
                  <CardDescription>
                    Showing {filteredPOs.length} of {samplePOs.length} purchase orders
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>PO No</TableHead>
                      <TableHead>Vendor</TableHead>
                      <TableHead>PO Date</TableHead>
                      <TableHead>Delivery Date</TableHead>
                      <TableHead>Total Value</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Linked PR</TableHead>
                      <TableHead>GRN</TableHead>
                      <TableHead>Tara AI</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPOs.map((po) => (
                      <TableRow 
                        key={po.id} 
                        className="cursor-pointer hover:bg-muted/50"
                        onClick={() => setSelectedPO(po)}
                      >
                        <TableCell className="font-mono font-medium">{po.id}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{po.vendor}</div>
                            <div className="text-sm text-muted-foreground">{po.vendorGSTIN}</div>
                          </div>
                        </TableCell>
                        <TableCell>{format(po.poDate, "MMM d, yyyy")}</TableCell>
                        <TableCell>{format(po.deliveryDate, "MMM d, yyyy")}</TableCell>
                        <TableCell className="font-medium">₹{po.totalValue.toLocaleString()}</TableCell>
                        <TableCell>
                          <StatusBadge status={po.status} />
                        </TableCell>
                        <TableCell>
                          {po.linkedPR ? (
                            <Badge variant="outline" className="gap-1">
                              <FileText className="h-3 w-3" />
                              {po.linkedPR}
                            </Badge>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {po.grnLinked ? (
                            <Badge variant="secondary" className="gap-1">
                              <Package className="h-3 w-3" />
                              Linked
                            </Badge>
                          ) : (
                            <span className="text-muted-foreground">Pending</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <RiskIndicator level={po.taraInsights.riskLevel} />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Sheet>
                              <SheetTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setSelectedPO(po)
                                  }}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </SheetTrigger>
                              <SheetContent className="w-[600px] sm:w-[800px]">
                                <SheetHeader>
                                  <SheetTitle className="flex items-center gap-2">
                                    <FileText className="h-5 w-5" />
                                    {po.id}
                                  </SheetTitle>
                                  <SheetDescription>
                                    Purchase order details and Tara AI insights
                                  </SheetDescription>
                                </SheetHeader>
                                
                                <div className="mt-6">
                                  <Tabs defaultValue="details" className="w-full">
                                    <TabsList className="grid w-full grid-cols-3">
                                      <TabsTrigger value="details">Details</TabsTrigger>
                                      <TabsTrigger value="items">Line Items</TabsTrigger>
                                      <TabsTrigger value="insights">Tara AI</TabsTrigger>
                                    </TabsList>
                                    
                                    <TabsContent value="details" className="space-y-6 mt-6">
                                      <div className="grid grid-cols-2 gap-4">
                                        <div>
                                          <Label className="text-sm font-medium text-gray-500">Vendor</Label>
                                          <p className="mt-1 font-medium">{po.vendor}</p>
                                          <p className="text-sm text-gray-500">{po.vendorGSTIN}</p>
                                        </div>
                                        <div>
                                          <Label className="text-sm font-medium text-gray-500">Status</Label>
                                          <div className="mt-1">
                                            <StatusBadge status={po.status} />
                                          </div>
                                        </div>
                                        <div>
                                          <Label className="text-sm font-medium text-gray-500">PO Date</Label>
                                          <p className="mt-1">{format(po.poDate, "PPP")}</p>
                                        </div>
                                        <div>
                                          <Label className="text-sm font-medium text-gray-500">Delivery Date</Label>
                                          <p className="mt-1">{format(po.deliveryDate, "PPP")}</p>
                                        </div>
                                        <div>
                                          <Label className="text-sm font-medium text-muted-foreground">Payment Terms</Label>
                                          <p className="mt-1">{po.paymentTerms}</p>
                                        </div>
                                        <div>
                                          <Label className="text-sm font-medium text-gray-500">Validity</Label>
                                          <p className="mt-1">{po.validity}</p>
                                        </div>
                                      </div>
                                      
                                      <div>
                                        <Label className="text-sm font-medium text-muted-foreground">Delivery Location</Label>
                                        <p className="mt-1">{po.deliveryLocation}</p>
                                      </div>
                                      
                                      <div className="bg-muted/50 p-4 rounded-lg">
                                        <div className="grid grid-cols-2 gap-4 text-sm">
                                          <div className="flex justify-between">
                                            <span>Subtotal:</span>
                                            <span>₹{(po.totalValue - po.handlingCharges - po.otherCharges).toLocaleString()}</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span>Handling Charges:</span>
                                            <span>₹{po.handlingCharges.toLocaleString()}</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span>Other Charges:</span>
                                            <span>₹{po.otherCharges.toLocaleString()}</span>
                                          </div>
                                          <div className="flex justify-between font-bold">
                                            <span>Total:</span>
                                            <span>₹{po.totalValue.toLocaleString()}</span>
                                          </div>
                                        </div>
                                      </div>
                                    </TabsContent>
                                    
                                    <TabsContent value="items" className="space-y-4 mt-6">
                                      <Table>
                                        <TableHeader>
                                          <TableRow>
                                            <TableHead>Item</TableHead>
                                            <TableHead>Quantity</TableHead>
                                            <TableHead>Rate</TableHead>
                                            <TableHead>Total</TableHead>
                                          </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                          {po.items.map((item: any, index: number) => (
                                            <TableRow key={index}>
                                              <TableCell className="font-medium">{item.name}</TableCell>
                                              <TableCell>{item.quantity}</TableCell>
                                              <TableCell>₹{item.rate.toLocaleString()}</TableCell>
                                              <TableCell>₹{item.total.toLocaleString()}</TableCell>
                                            </TableRow>
                                          ))}
                                        </TableBody>
                                      </Table>
                                    </TabsContent>
                                    
                                    <TabsContent value="insights" className="space-y-6 mt-6">
                                      <div className="space-y-4">
                                        <div className="flex items-center gap-2">
                                          <Sparkles className="h-5 w-5 text-blue-500 dark:text-blue-400" />
                                          <h3 className="font-medium">Tara AI Insights</h3>
                                        </div>
                                        
                                        <div className="grid grid-cols-2 gap-4">
                                          <div className="p-4 bg-blue-500/10 dark:bg-blue-500/20 rounded-lg">
                                            <div className="flex items-center gap-2 mb-2">
                                              <Clock className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                              <span className="font-medium text-blue-900 dark:text-blue-100">Delivery ETA</span>
                                            </div>
                                            <p className="text-blue-800 dark:text-blue-200">{po.taraInsights.deliveryETA}</p>
                                          </div>
                                          
                                          <div className="p-4 bg-green-500/10 dark:bg-green-500/20 rounded-lg">
                                            <div className="flex items-center gap-2 mb-2">
                                              <Building2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                                              <span className="font-medium text-green-900 dark:text-green-100">Vendor Rating</span>
                                            </div>
                                            <p className="text-green-800 dark:text-green-200">{po.taraInsights.vendorRating}/5.0</p>
                                          </div>
                                          
                                          <div className="p-4 bg-yellow-500/10 dark:bg-yellow-500/20 rounded-lg">
                                            <div className="flex items-center gap-2 mb-2">
                                              <AlertTriangle className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                                              <span className="font-medium text-yellow-900 dark:text-yellow-100">Risk Level</span>
                                            </div>
                                            <p className="text-yellow-800 dark:text-yellow-200 capitalize">{po.taraInsights.riskLevel}</p>
                                          </div>
                                          
                                          <div className="p-4 bg-purple-500/10 dark:bg-purple-500/20 rounded-lg">
                                            <div className="flex items-center gap-2 mb-2">
                                              <FileText className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                                              <span className="font-medium text-purple-900 dark:text-purple-100">Price Variance</span>
                                            </div>
                                            <p className="text-purple-800 dark:text-purple-200">{po.taraInsights.priceVariance}</p>
                                          </div>
                                        </div>
                                        
                                        <div className="p-4 bg-muted/50 rounded-lg">
                                          <h4 className="font-medium mb-2">Recommendations</h4>
                                          <ul className="text-sm text-muted-foreground space-y-1">
                                            <li>• Consider splitting large orders for better delivery reliability</li>
                                            <li>• Vendor has 95% on-time delivery rate in last 6 months</li>
                                            <li>• Price is within 5% of market average</li>
                                          </ul>
                                        </div>
                                      </div>
                                    </TabsContent>
                                  </Tabs>
                                  
                                  {po.status !== "cancelled" && (
                                    <div className="flex justify-between items-center pt-6 border-t">
                                      <div className="flex gap-2">
                                        {po.status === "acknowledged" && !po.grnLinked && (
                                          <Button 
                                            size="sm" 
                                            className="gap-2"
                                            onClick={() => handleConvertToGRN(po)}
                                          >
                                            <Package className="h-4 w-4" />
                                            Convert to GRN
                                          </Button>
                                        )}
                                      </div>
                                      <div className="flex gap-2">
                                        <Button 
                                          variant="outline" 
                                          size="sm" 
                                          className="gap-2"
                                          onClick={() => handlePrint(po)}
                                        >
                                          <Printer className="h-4 w-4" />
                                          Print
                                        </Button>
                                        {po.status === "draft" && (
                                          <Button 
                                            variant="destructive" 
                                            size="sm" 
                                            className="gap-2"
                                            onClick={() => handleCancel(po)}
                                          >
                                            <X className="h-4 w-4" />
                                            Cancel
                                          </Button>
                                        )}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </SheetContent>
                            </Sheet>
                            
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={(e) => {
                                e.stopPropagation()
                                handlePrint(po)
                              }}
                            >
                              <Printer className="h-4 w-4" />
                            </Button>
                            
                            {po.status === "draft" && (
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleCancel(po)
                                }}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            )}
                            
                            {po.status === "acknowledged" && !po.grnLinked && (
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleConvertToGRN(po)
                                }}
                              >
                                <Package className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
} 