"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import {
  ArrowUpDown,
  Download,
  Search,
  SlidersHorizontal,
  Calendar,
  List,
  LayoutGrid,
  Truck,
  ShoppingBag,
  ExternalLink,
  Info,
  FileText,
  Settings,
  ArrowRightLeft,
  Package,
  MoreHorizontal,
  BarChart3,
  Check,
  X,
  RotateCcw,
  PackageCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import {
  inventoryData,
  productData,
  warehouseData,
  categoryData,
  getProductName,
  getProductSku,
  getCategoryName,
  getUomShortName,
  getWarehouseName,
  getLocationCode,
  getProductType,
  getItemTypes,
} from "@/data/inventory-model-data"
import { InventoryKanban } from "@/components/inventory/inventory-kanban"
import { InventoryClassificationInsights } from "@/components/inventory/inventory-classification-insights"
import React from "react"
import { useFeatureFlag } from "@/lib/features/feature-context"
import { getStockStatus, getPolicySettings } from "@/lib/inventory/stock-calculations"

// Create a component for the in-transit inventory details
function IntransitDetails({ item }) {
  // Calculate total intransit quantity
  const totalIntransit = item.quantity_intransit

  // Distribute the total intransit quantity across transfers
  const firstTransferQty = Math.floor(totalIntransit * 0.6)
  const secondTransferQty = totalIntransit - firstTransferQty // Ensure the sum matches total

  // Mock data for in-transit inventory
  const intransitItems = [
    {
      id: 1,
      fromWarehouse: "Main Warehouse",
      toWarehouse: "East Warehouse",
      quantity: firstTransferQty,
      estimatedArrival: "2023-06-15",
      status: "In Transit",
      transferId: "TR-" + Math.floor(Math.random() * 10000),
    },
    {
      id: 2,
      fromWarehouse: "Main Warehouse",
      toWarehouse: "West Warehouse",
      quantity: secondTransferQty,
      estimatedArrival: "2023-06-17",
      status: "Dispatched",
      transferId: "TR-" + Math.floor(Math.random() * 10000),
    },
  ]

  // Calculate sum of all transfer quantities to verify
  const sumOfTransfers = intransitItems.reduce((sum, transfer) => sum + transfer.quantity, 0)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">In-transit Inventory</h3>
        <Badge variant="outline" className="bg-blue-500/10 text-blue-500">
          Total: {item.quantity_intransit} (Shown: {sumOfTransfers})
        </Badge>
      </div>

      {intransitItems.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transfer ID</TableHead>
              <TableHead>From</TableHead>
              <TableHead>To</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Est. Arrival</TableHead>
              <TableHead>Status</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {intransitItems.map((transfer) => (
              <TableRow key={transfer.id}>
                <TableCell>{transfer.transferId}</TableCell>
                <TableCell>{transfer.fromWarehouse}</TableCell>
                <TableCell>{transfer.toWarehouse}</TableCell>
                <TableCell>{transfer.quantity}</TableCell>
                <TableCell>{new Date(transfer.estimatedArrival).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="bg-blue-500/10 text-blue-500">
                    {transfer.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <ExternalLink className="h-4 w-4" />
                    <span className="sr-only">View Transfer</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className="flex h-24 items-center justify-center rounded-md border border-dashed">
          <p className="text-sm text-muted-foreground">No in-transit inventory</p>
        </div>
      )}
    </div>
  )
}

// Create a component for the allocated inventory details
function AllocatedDetails({ item }) {
  // Calculate total allocated quantity
  const totalAllocated = item.quantity_allocated

  // Distribute the total allocated quantity across orders
  const firstOrderQty = Math.floor(totalAllocated * 0.4)
  const secondOrderQty = Math.floor(totalAllocated * 0.35)
  const thirdOrderQty = totalAllocated - firstOrderQty - secondOrderQty // Ensure the sum matches total

  // Mock data for allocated inventory - including some with zero quantity to demonstrate filtering
  const allAllocatedItems = [
    {
      id: 1,
      orderNumber: "ORD-" + Math.floor(Math.random() * 10000),
      customer: "Acme Corporation",
      quantity: firstOrderQty,
      requestDate: "2023-06-10",
      status: "Pending",
    },
    {
      id: 2,
      orderNumber: "ORD-" + Math.floor(Math.random() * 10000),
      customer: "XYZ Industries",
      quantity: secondOrderQty,
      requestDate: "2023-06-12",
      status: "Processing",
    },
    {
      id: 3,
      orderNumber: "ORD-" + Math.floor(Math.random() * 10000),
      customer: "Global Enterprises",
      quantity: thirdOrderQty,
      requestDate: "2023-06-14",
      status: "Ready for Pickup",
    },
    {
      id: 4,
      orderNumber: "ORD-" + Math.floor(Math.random() * 10000),
      customer: "Tech Solutions Inc.",
      quantity: 0, // Zero quantity order that should be filtered out
      requestDate: "2023-06-15",
      status: "Pending",
    },
    {
      id: 5,
      orderNumber: "ORD-" + Math.floor(Math.random() * 10000),
      customer: "Digital Systems Ltd.",
      quantity: 0, // Zero quantity order that should be filtered out
      requestDate: "2023-06-16",
      status: "Processing",
    },
  ]

  // Filter out orders with zero quantity
  const allocatedItems = allAllocatedItems.filter((order) => order.quantity > 0)

  // Calculate sum of all order quantities to verify
  const sumOfOrders = allocatedItems.reduce((sum, order) => sum + order.quantity, 0)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">Allocated Inventory</h3>
        <Badge variant="outline" className="bg-orange-500/10 text-orange-500">
          Total: {item.quantity_allocated} (Shown: {sumOfOrders})
        </Badge>
      </div>

      {allocatedItems.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order Number</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Request Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allocatedItems.map((order) => (
              <TableRow key={order.id}>
                <TableCell>{order.orderNumber}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>{order.quantity}</TableCell>
                <TableCell>{new Date(order.requestDate).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="bg-orange-500/10 text-orange-500">
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <ExternalLink className="h-4 w-4" />
                    <span className="sr-only">View Order</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className="flex h-24 items-center justify-center rounded-md border border-dashed">
          <p className="text-sm text-muted-foreground">No allocated orders</p>
        </div>
      )}
    </div>
  )
}

// Create a component for the channel inventory details
function ChannelDetails({ item }) {
  // Calculate total channel inventory
  const totalChannel = item.channel_inventory

  // Distribute the total channel inventory across channels
  const amazonQty = Math.floor(totalChannel * 0.4)
  const shopifyQty = Math.floor(totalChannel * 0.35)
  const ebayQty = totalChannel - amazonQty - shopifyQty // Ensure the sum matches total

  // Mock data for channel inventory - including some with zero quantity to demonstrate filtering
  const allChannelItems = [
    {
      id: 1,
      channel: "Amazon",
      quantity: amazonQty,
      lastUpdated: "2023-06-10",
      status: "Active",
    },
    {
      id: 2,
      channel: "Shopify",
      quantity: shopifyQty,
      lastUpdated: "2023-06-11",
      status: "Active",
    },
    {
      id: 3,
      channel: "eBay",
      quantity: ebayQty,
      lastUpdated: "2023-06-09",
      status: "Active",
    },
    {
      id: 4,
      channel: "Walmart",
      quantity: 0, // Zero quantity channel that should be filtered out
      lastUpdated: "2023-06-12",
      status: "Inactive",
    },
  ]

  // Filter out channels with zero quantity
  const channelItems = allChannelItems.filter((channel) => channel.quantity > 0)

  // Calculate sum of all channel quantities to verify
  const sumOfChannels = channelItems.reduce((sum, channel) => sum + channel.quantity, 0)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">Channel Inventory</h3>
        <Badge variant="outline" className="bg-purple-500/10 text-purple-500">
          Total: {item.channel_inventory} (Shown: {sumOfChannels})
        </Badge>
      </div>

      {channelItems.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Channel</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead>Status</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {channelItems.map((channel) => (
              <TableRow key={channel.id}>
                <TableCell>{channel.channel}</TableCell>
                <TableCell>{channel.quantity}</TableCell>
                <TableCell>{new Date(channel.lastUpdated).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="bg-green-500/10 text-green-500">
                    {channel.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <ExternalLink className="h-4 w-4" />
                    <span className="sr-only">View Channel</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className="flex h-24 items-center justify-center rounded-md border border-dashed">
          <p className="text-sm text-muted-foreground">No channel inventory</p>
        </div>
      )}
    </div>
  )
}

// Create a component for the specifications tab
function SpecificationsTab({ item }) {
  const product = productData.find((p) => p.product_id === item.product_id)

  // Mock specifications data
  const specifications = [
    { name: "Weight", value: "1.5 kg" },
    { name: "Dimensions", value: "30 x 20 x 10 cm" },
    { name: "Material", value: "Aluminum" },
    { name: "Color", value: "Silver" },
    { name: "Warranty", value: "1 year" },
  ]

  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Specification</TableHead>
              <TableHead>Value</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {specifications.map((spec, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{spec.name}</TableCell>
                <TableCell>{spec.value}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

// Create a component for the attachments tab
function AttachmentsTab({ item }) {
  // Mock attachments data
  const attachments = [
    { name: "Product Manual.pdf", type: "PDF", size: "2.4 MB", date: "2023-01-15" },
    { name: "Assembly Instructions.pdf", type: "PDF", size: "1.8 MB", date: "2023-01-15" },
    { name: "Product Image.jpg", type: "Image", size: "3.2 MB", date: "2023-01-10" },
    { name: "Safety Data Sheet.pdf", type: "PDF", size: "1.2 MB", date: "2023-01-05" },
  ]

  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>File Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Date Added</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {attachments.map((file, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium flex items-center">
                  <FileText className="h-4 w-4 mr-2" />
                  {file.name}
                </TableCell>
                <TableCell>{file.type}</TableCell>
                <TableCell>{file.size}</TableCell>
                <TableCell>{file.date}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Download className="h-4 w-4" />
                    <span className="sr-only">Download</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

// Create a component for the product details dialog content
function ProductDetailsContent({ item }) {
  const product = productData.find((p) => p.product_id === item.product_id)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">{getProductName(item.product_id)}</h2>
        <p className="text-muted-foreground">SKU: {getProductSku(item.product_id)}</p>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="specs">Specifications</TabsTrigger>
          <TabsTrigger value="attachments">Attachments</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Product</h3>
              <p className="text-lg font-medium">{getProductName(item.product_id)}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">SKU</h3>
              <p className="text-lg font-medium">{getProductSku(item.product_id)}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Item Type</h3>
              <p className="text-lg font-medium">{getProductType(item.product_id)}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Category</h3>
              <p className="text-lg font-medium">{getCategoryName(product?.category_id || "")}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Description</h3>
              <p className="text-sm">
                {product?.description || "High-quality product designed for durability and performance."}
              </p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="specs" className="pt-4">
          <SpecificationsTab item={item} />
        </TabsContent>

        <TabsContent value="attachments" className="pt-4">
          <AttachmentsTab item={item} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Create a component for returned details
function ReturnedDetails({ item }) {
  // Mock returned items data linked to return reference numbers
  const returnedItems = [
    {
      return_id: "RTN-2024-001",
      return_date: "2024-01-15",
      return_reason: "Defective",
      quantity: 25,
      returned_by: "Rajesh Kumar",
      department: "Quality Control",
      status: "Processed"
    },
    {
      return_id: "RTN-2024-002", 
      return_date: "2024-01-10",
      return_reason: "Excess Stock",
      quantity: 15,
      returned_by: "Priya Sharma",
      department: "Warehouse",
      status: "Pending"
    }
  ]

  // Calculate total returned quantity
  const totalReturned = returnedItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">Returned Inventory</h3>
        <Badge variant="outline" className="bg-red-500/10 text-red-500">
          Total: {totalReturned}
        </Badge>
      </div>

      {returnedItems.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Return ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Reason</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Returned By</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Status</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {returnedItems.map((returnItem) => (
              <TableRow key={returnItem.return_id}>
                <TableCell className="font-medium">{returnItem.return_id}</TableCell>
                <TableCell>{returnItem.return_date}</TableCell>
                <TableCell>{returnItem.return_reason}</TableCell>
                <TableCell>{returnItem.quantity.toLocaleString()}</TableCell>
                <TableCell>{returnItem.returned_by}</TableCell>
                <TableCell>{returnItem.department}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={returnItem.status === "Processed" ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"}>
                    {returnItem.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <ExternalLink className="h-4 w-4" />
                    <span className="sr-only">View Return</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className="flex h-24 items-center justify-center rounded-md border border-dashed">
          <p className="text-sm text-muted-foreground">No returned inventory</p>
        </div>
      )}
    </div>
  )
}

// Create a component for received details
function ReceivedDetails({ item }) {
  // Mock received items data linked to GRN numbers
  const receivedItems = [
    {
      grn_id: "GRN-2024-001",
      grn_date: "2024-01-20",
      po_number: "PO-2024-001",
      vendor: "TechCorp Industries",
      quantity: 100,
      received_by: "Amit Verma",
      quality_check: "Passed",
      status: "Completed"
    },
    {
      grn_id: "GRN-2024-002",
      grn_date: "2024-01-18",
      po_number: "PO-2024-002", 
      vendor: "ElectroSupply Co.",
      quantity: 50,
      received_by: "Suresh Patel",
      quality_check: "Pending",
      status: "In Progress"
    }
  ]

  // Calculate total received quantity
  const totalReceived = receivedItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">Received Inventory</h3>
        <Badge variant="outline" className="bg-green-500/10 text-green-500">
          Total: {totalReceived}
        </Badge>
      </div>

      {receivedItems.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>GRN ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>PO Number</TableHead>
              <TableHead>Vendor</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Received By</TableHead>
              <TableHead>Quality Check</TableHead>
              <TableHead>Status</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {receivedItems.map((grn) => (
              <TableRow key={grn.grn_id}>
                <TableCell className="font-medium">{grn.grn_id}</TableCell>
                <TableCell>{grn.grn_date}</TableCell>
                <TableCell>{grn.po_number}</TableCell>
                <TableCell>{grn.vendor}</TableCell>
                <TableCell>{grn.quantity.toLocaleString()}</TableCell>
                <TableCell>{grn.received_by}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={grn.quality_check === "Passed" ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"}>
                    {grn.quality_check}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={grn.status === "Completed" ? "bg-green-500/10 text-green-500" : "bg-blue-500/10 text-blue-500"}>
                    {grn.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <ExternalLink className="h-4 w-4" />
                    <span className="sr-only">View GRN</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className="flex h-24 items-center justify-center rounded-md border border-dashed">
          <p className="text-sm text-muted-foreground">No received inventory</p>
        </div>
      )}
    </div>
  )
}

// Create a component for the inventory details dialog content
function InventoryDetailsContent({ item }) {
  const product = productData.find((p) => p.product_id === item.product_id)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">{getProductName(item.product_id)}</h2>
        <p className="text-muted-foreground">SKU: {getProductSku(item.product_id)}</p>
      </div>

      <Tabs defaultValue="onhand">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="onhand">On Hand</TabsTrigger>
          <TabsTrigger value="allocated">Allocated</TabsTrigger>
          <TabsTrigger value="intransit">In-transit</TabsTrigger>
          <TabsTrigger value="channel">Channel</TabsTrigger>
        </TabsList>

        <TabsContent value="onhand" className="space-y-4 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">On Hand Quantity</h3>
              <p className="text-2xl font-bold">{item.quantity_on_hand}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Available</h3>
              <p className="text-2xl font-bold">{item.quantity_on_hand - item.quantity_allocated}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">UOM</h3>
              <p className="text-lg font-medium">{getUomShortName(product?.uom_id || "")}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Reorder Point</h3>
              <p className="text-lg font-medium">{product?.reorder_point || 0}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Warehouse</h3>
              <p className="text-lg font-medium">{getWarehouseName(item.warehouse_id)}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Location</h3>
              <p className="text-lg font-medium">{getLocationCode(item.location_id)}</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="allocated" className="pt-4">
          <AllocatedDetails item={item} />
        </TabsContent>

        <TabsContent value="intransit" className="pt-4">
          <IntransitDetails item={item} />
        </TabsContent>

        <TabsContent value="channel" className="pt-4">
          <ChannelDetails item={item} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default function OverallStockPage() {
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedWarehouse, setSelectedWarehouse] = useState<string>("all")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [selectedItemType, setSelectedItemType] = useState<string>("all")
  const [date, setDate] = useState<Date | undefined>(undefined)
  const itemsPerPage = 15
  const [view, setView] = useState<"table" | "kanban">("table")
  const [activeTab, setActiveTab] = useState<"inventory" | "classification">("inventory")
  const [editingRemarks, setEditingRemarks] = useState<{ [key: string]: string }>({})
  const [editingId, setEditingId] = useState<string | null>(null)

  const isClassificationEnabled = useFeatureFlag("inventoryClassification")

  // Apply URL parameters on component mount
  useEffect(() => {
    const statusParam = searchParams.get("status")
    const categoryParam = searchParams.get("category")
    const warehouseParam = searchParams.get("warehouse")

    if (statusParam) {
      setSelectedStatus(statusParam)
    }
    if (categoryParam) {
      setSelectedCategory(categoryParam)
    }
    if (warehouseParam) {
      setSelectedWarehouse(warehouseParam)
    }
  }, [searchParams])

  React.useEffect(() => {
    if (!isClassificationEnabled && activeTab === "classification") {
      setActiveTab("inventory")
    }
  }, [isClassificationEnabled, activeTab])

  // State for managing dialogs
  const [selectedItem, setSelectedItem] = useState(null)
  const [intransitDialogOpen, setIntransitDialogOpen] = useState(false)
  const [channelDialogOpen, setChannelDialogOpen] = useState(false)
  const [allocatedDialogOpen, setAllocatedDialogOpen] = useState(false)
  const [productDetailsDialogOpen, setProductDetailsDialogOpen] = useState(false)
  const [inventoryDetailsDialogOpen, setInventoryDetailsDialogOpen] = useState(false)
  const [adjustStockDialogOpen, setAdjustStockDialogOpen] = useState(false)
  const [transferStockDialogOpen, setTransferStockDialogOpen] = useState(false)
  const [returnedDialogOpen, setReturnedDialogOpen] = useState(false)
  const [receivedDialogOpen, setReceivedDialogOpen] = useState(false)

  // Add effect to handle keyboard events for dialogs
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Close active dialog on Escape key
      if (e.key === "Escape") {
        if (adjustStockDialogOpen) setAdjustStockDialogOpen(false)
        else if (transferStockDialogOpen) setTransferStockDialogOpen(false)
        else if (allocatedDialogOpen) setAllocatedDialogOpen(false)
        else if (intransitDialogOpen) setIntransitDialogOpen(false)
        else if (channelDialogOpen) setChannelDialogOpen(false)
        else if (productDetailsDialogOpen) setProductDetailsDialogOpen(false)
        else if (inventoryDetailsDialogOpen) setInventoryDetailsDialogOpen(false)
        else if (returnedDialogOpen) setReturnedDialogOpen(false)
        else if (receivedDialogOpen) setReceivedDialogOpen(false)
      }
    }

    // Add event listener for keyboard events
    document.addEventListener("keydown", handleKeyDown)

    // Prevent body scrolling when a dialog is open
    if (
      adjustStockDialogOpen ||
      transferStockDialogOpen ||
      allocatedDialogOpen ||
      intransitDialogOpen ||
      channelDialogOpen ||
      productDetailsDialogOpen ||
      inventoryDetailsDialogOpen ||
      returnedDialogOpen ||
      receivedDialogOpen
    ) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
      // Clear selected item when all dialogs are closed
      if (
        selectedItem &&
        !adjustStockDialogOpen &&
        !transferStockDialogOpen &&
        !allocatedDialogOpen &&
        !intransitDialogOpen &&
        !channelDialogOpen &&
        !productDetailsDialogOpen &&
        !inventoryDetailsDialogOpen &&
        !returnedDialogOpen &&
        !receivedDialogOpen
      ) {
        setSelectedItem(null)
      }
    }

    // Clean up event listener and body style on unmount
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
    }
  }, [
    adjustStockDialogOpen,
    transferStockDialogOpen,
    allocatedDialogOpen,
    intransitDialogOpen,
    channelDialogOpen,
    productDetailsDialogOpen,
    inventoryDetailsDialogOpen,
    returnedDialogOpen,
    receivedDialogOpen,
    selectedItem,
  ])

  const policySettings = getPolicySettings()

  // Filter data based on search query, warehouse, category, status, and item type
  const filteredData = inventoryData.filter((item) => {
    const product = productData.find((p) => p.product_id === item.product_id)
    if (!product) return false

    const matchesSearch = searchQuery
      ? product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        getCategoryName(product.category_id).toLowerCase().includes(searchQuery.toLowerCase())
      : true

    const matchesWarehouse = selectedWarehouse === "all" ? true : item.warehouse_id === selectedWarehouse

    const matchesCategory = selectedCategory === "all" ? true : product.category_id === selectedCategory

    const status = getStockStatus(item, policySettings)
    const matchesStatus = selectedStatus === "all" ? true : status.toLowerCase().replace(" ", "-") === selectedStatus

    const matchesItemType = selectedItemType === "all" ? true : product.item_type === selectedItemType
    return matchesSearch && matchesWarehouse && matchesCategory && matchesStatus && matchesItemType
  })

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage)
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const getStockStatusColor = (status: string) => {
    switch (status) {
      case "In Stock":
        return "bg-green-500/10 text-green-500 hover:bg-green-500/20"
      case "Low Stock":
        return "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20"
      case "Out of Stock":
        return "bg-red-500/10 text-red-500 hover:bg-red-500/20"
      case "Excess Stock":
        return "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 hover:bg-gray-500/20"
    }
  }

  // Calculate summary statistics
  const totalQuantity = filteredData.reduce((sum, item) => sum + item.quantity_on_hand, 0)
  const totalAllocated = filteredData.reduce((sum, item) => sum + item.quantity_allocated, 0)
  const totalAvailable = totalQuantity - totalAllocated
  const totalIntransit = filteredData.reduce((sum, item) => sum + item.quantity_intransit, 0)
  const totalChannel = filteredData.reduce((sum, item) => sum + item.channel_inventory, 0)

  // Function to open intransit dialog
  const openIntransitDialog = (item) => {
    setSelectedItem(item)
    setIntransitDialogOpen(true)
  }

  // Function to open channel dialog
  const openChannelDialog = (item) => {
    setSelectedItem(item)
    setChannelDialogOpen(true)
  }

  // Function to open allocated dialog
  const openAllocatedDialog = (item) => {
    setSelectedItem(item)
    setAllocatedDialogOpen(true)
  }

  // Function to open product details dialog
  const openProductDetailsDialog = (item) => {
    setSelectedItem(item)
    setProductDetailsDialogOpen(true)
  }

  // Function to open inventory details dialog
  const openInventoryDetailsDialog = (item) => {
    setSelectedItem(item)
    setInventoryDetailsDialogOpen(true)
  }

  // Function to open returned dialog
  const openReturnedDialog = (item) => {
    setSelectedItem(item)
    setReturnedDialogOpen(true)
  }

  // Function to open received dialog
  const openReceivedDialog = (item) => {
    setSelectedItem(item)
    setReceivedDialogOpen(true)
  }

  // Function to handle adjust stock
  const handleAdjustStock = (item) => {
    setSelectedItem(item)
    setAdjustStockDialogOpen(true)
  }

  // Function to handle transfer stock
  const handleTransferStock = (item) => {
    setSelectedItem(item)
    setTransferStockDialogOpen(true)
  }

  // Function to handle remarks editing
  const handleEditRemarks = (inventoryId: string, currentRemarks: string) => {
    setEditingId(inventoryId)
    setEditingRemarks({ ...editingRemarks, [inventoryId]: currentRemarks || "" })
  }

  // Function to save remarks
  const handleSaveRemarks = (inventoryId: string) => {
    // In a real application, you would save this to the backend
    // For now, we'll just update the local state
    const newRemarks = editingRemarks[inventoryId]
    
    // Find and update the item in inventoryData
    const itemIndex = inventoryData.findIndex(item => item.inventory_id === inventoryId)
    if (itemIndex !== -1) {
      inventoryData[itemIndex].remarks = newRemarks
    }
    
    setEditingId(null)
    // Optionally show a success message
  }

  // Function to cancel remarks editing
  const handleCancelRemarks = () => {
    setEditingId(null)
    setEditingRemarks({})
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">Overall Stock Report</h1>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
        <p className="text-muted-foreground">
          Comprehensive view of all inventory items across all categories and locations.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Quantity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalQuantity.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Units on hand</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Allocated</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAllocated.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Units allocated</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Available</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAvailable.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Units available</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Intransit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalIntransit.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Units in transit</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Channel</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalChannel.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Units in channel</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={(value) => setActiveTab(value as "inventory" | "classification")}
        className="w-full"
      >
        <TabsList className="w-full flex justify-start border-b mb-4 pb-0">
          <TabsTrigger
            value="inventory"
            className="flex items-center gap-2 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
          >
            <Package className="h-4 w-4" />
            Inventory Stock
          </TabsTrigger>
          {isClassificationEnabled && (
            <TabsTrigger
              value="classification"
              className="flex items-center gap-2 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
            >
              <BarChart3 className="h-4 w-4" />
              Inventory Classification
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="inventory" className="mt-0">
          {/* Filters */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5 mb-6">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by SKU, name, or category..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <Select value={selectedWarehouse} onValueChange={setSelectedWarehouse}>
              <SelectTrigger>
                <SelectValue placeholder="Select Warehouse" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Warehouses</SelectItem>
                {warehouseData.map((warehouse) => (
                  <SelectItem key={warehouse.warehouse_id} value={warehouse.warehouse_id}>
                    {warehouse.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categoryData.map((category) => (
                  <SelectItem key={category.category_id} value={category.category_id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Select Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="in-stock">In Stock</SelectItem>
                <SelectItem value="low-stock">Low Stock</SelectItem>
                <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                <SelectItem value="excess-stock">Excess Stock</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedItemType} onValueChange={setSelectedItemType}>
              <SelectTrigger>
                <SelectValue placeholder="Select Item Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Item Types</SelectItem>
                {getItemTypes().map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn("w-[240px] justify-start text-left font-normal", !date && "text-muted-foreground")}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : "Filter by last count date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent mode="single" selected={date} onSelect={setDate} initialFocus />
              </PopoverContent>
            </Popover>

            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                setSelectedWarehouse("all")
                setSelectedCategory("all")
                setSelectedStatus("all")
                setSelectedItemType("all")
                setDate(undefined)
              }}
            >
              Reset Filters
            </Button>

            <Button variant="outline" className="ml-auto">
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              Customize Columns
            </Button>
            <div className="flex items-center rounded-lg border bg-card p-1 shadow-sm ml-2" style={{ position: 'relative', zIndex: 20 }}>
              <Button
                variant={view === "table" ? "default" : "ghost"}
                size="sm"
                onClick={() => setView("table")}
                className="h-8 gap-1"
                style={{ pointerEvents: 'auto' }}
              >
                <List className="h-4 w-4" />
                <span>Table</span>
              </Button>
              <Button
                variant={view === "kanban" ? "default" : "ghost"}
                size="sm"
                onClick={() => setView("kanban")}
                className="h-8 gap-1"
                style={{ pointerEvents: 'auto' }}
              >
                <LayoutGrid className="h-4 w-4" />
                <span>Kanban</span>
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader className="p-4">
              <CardTitle>Inventory Stock</CardTitle>
              <p className="text-sm text-muted-foreground">
                Showing {view === "table" ? paginatedData.length : filteredData.length} of {filteredData.length} items
                {selectedStatus !== "all" && (
                  <span className="ml-2 text-primary">
                    • Filtered by: {selectedStatus.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                  </span>
                )}
              </p>
            </CardHeader>
            <CardContent className="p-0">
              {view === "table" ? (
                <>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="px-4 py-3">
                            <Button variant="ghost" className="p-0 font-medium">
                              SKU
                              <ArrowUpDown className="ml-2 h-4 w-4" />
                            </Button>
                          </TableHead>
                          <TableHead className="px-4 py-3">
                            <Button variant="ghost" className="p-0 font-medium">
                              Product Name
                              <ArrowUpDown className="ml-2 h-4 w-4" />
                            </Button>
                          </TableHead>
                          <TableHead className="px-4 py-3">Item Type</TableHead>
                          <TableHead className="px-4 py-3">Category</TableHead>
                          <TableHead className="px-4 py-3">UOM</TableHead>
                          <TableHead className="px-4 py-3">Warehouse</TableHead>
                          <TableHead className="px-4 py-3">Location</TableHead>
                          <TableHead className="px-4 py-3">
                            <Button variant="ghost" className="p-0 font-medium">
                              On Hand
                              <ArrowUpDown className="ml-2 h-4 w-4" />
                            </Button>
                          </TableHead>
                          <TableHead className="px-4 py-3">Allocated</TableHead>
                          <TableHead className="px-4 py-3">Available</TableHead>
                          <TableHead className="px-4 py-3">Intransit</TableHead>
                          <TableHead className="px-4 py-3">Channel</TableHead>
                          <TableHead className="px-4 py-3">Returned</TableHead>
                          <TableHead className="px-4 py-3">Received</TableHead>
                          <TableHead className="px-4 py-3">Remarks</TableHead>
                          <TableHead className="px-4 py-3">Reorder Point</TableHead>
                          <TableHead className="px-4 py-3">Status</TableHead>
                          <TableHead className="px-4 py-3">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {paginatedData.map((item) => {
                          const product = productData.find((p) => p.product_id === item.product_id)
                          if (!product) return null

                          const status = getStockStatus(item, policySettings)
                          const available = item.quantity_on_hand - item.quantity_allocated

                          return (
                            <TableRow key={item.inventory_id}>
                              <TableCell className="px-4 py-2 font-medium">{getProductSku(item.product_id)}</TableCell>
                              <TableCell className="px-4 py-2">
                                <div className="flex items-center">
                                  <span className="mr-2">{getProductName(item.product_id)}</span>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-6 w-6 p-0"
                                    onClick={() => openProductDetailsDialog(item)}
                                  >
                                    <Info className="h-4 w-4" />
                                    <span className="sr-only">View Product Details</span>
                                  </Button>
                                </div>
                              </TableCell>
                              <TableCell className="px-4 py-2">{getProductType(item.product_id)}</TableCell>
                              <TableCell className="px-4 py-2">{getCategoryName(product.category_id)}</TableCell>
                              <TableCell className="px-4 py-2">{getUomShortName(product.uom_id)}</TableCell>
                              <TableCell className="px-4 py-2">{getWarehouseName(item.warehouse_id)}</TableCell>
                              <TableCell className="px-4 py-2">{getLocationCode(item.location_id)}</TableCell>
                              <TableCell className="px-4 py-2">{item.quantity_on_hand.toLocaleString()}</TableCell>
                              <TableCell className="px-4 py-2">
                                <div className="flex items-center">
                                  <span>{item.quantity_allocated.toLocaleString()}</span>
                                  {item.quantity_allocated > 0 && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="ml-2 h-6 w-6 p-0"
                                      onClick={() => openAllocatedDialog(item)}
                                    >
                                      <Package className="h-4 w-4 text-orange-500" />
                                      <span className="sr-only">View Allocated Details</span>
                                    </Button>
                                  )}
                                </div>
                              </TableCell>
                              <TableCell className="px-4 py-2">{available.toLocaleString()}</TableCell>
                              <TableCell className="px-4 py-2">
                                <div className="flex items-center">
                                  <span>{item.quantity_intransit.toLocaleString()}</span>
                                  {item.quantity_intransit > 0 && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="ml-2 h-6 w-6 p-0"
                                      onClick={() => openIntransitDialog(item)}
                                    >
                                      <Truck className="h-4 w-4 text-blue-500" />
                                      <span className="sr-only">View Intransit Details</span>
                                    </Button>
                                  )}
                                </div>
                              </TableCell>
                              <TableCell className="px-4 py-2">
                                <div className="flex items-center">
                                  <span>{item.channel_inventory.toLocaleString()}</span>
                                  {item.channel_inventory > 0 && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="ml-2 h-6 w-6 p-0"
                                      onClick={() => openChannelDialog(item)}
                                    >
                                      <ShoppingBag className="h-4 w-4 text-purple-500" />
                                      <span className="sr-only">View Channel Details</span>
                                    </Button>
                                  )}
                                </div>
                              </TableCell>
                              <TableCell className="px-4 py-2">
                                <div className="flex items-center">
                                  <span>{item.quantity_returned?.toLocaleString() || 0}</span>
                                  {(item.quantity_returned || 0) > 0 && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="ml-2 h-6 w-6 p-0"
                                      onClick={() => openReturnedDialog(item)}
                                    >
                                      <RotateCcw className="h-4 w-4 text-red-500" />
                                      <span className="sr-only">View Returned Details</span>
                                    </Button>
                                  )}
                                </div>
                              </TableCell>
                              <TableCell className="px-4 py-2">
                                <div className="flex items-center">
                                  <span>{item.quantity_received?.toLocaleString() || 0}</span>
                                  {(item.quantity_received || 0) > 0 && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="ml-2 h-6 w-6 p-0"
                                      onClick={() => openReceivedDialog(item)}
                                    >
                                      <PackageCheck className="h-4 w-4 text-green-500" />
                                      <span className="sr-only">View Received Details</span>
                                    </Button>
                                  )}
                                </div>
                              </TableCell>
                              <TableCell className="px-4 py-2">
                                {editingId === item.inventory_id ? (
                                  <div className="flex items-center gap-1">
                                    <Input
                                      value={editingRemarks[item.inventory_id] || ""}
                                      onChange={(e) => setEditingRemarks({ ...editingRemarks, [item.inventory_id]: e.target.value })}
                                      onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                          handleSaveRemarks(item.inventory_id)
                                        } else if (e.key === "Escape") {
                                          handleCancelRemarks()
                                        }
                                      }}
                                      className="h-8 text-sm"
                                      placeholder="Add remarks..."
                                      autoFocus
                                    />
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="h-8 w-8 p-0"
                                      onClick={() => handleSaveRemarks(item.inventory_id)}
                                    >
                                      <Check className="h-4 w-4 text-green-600" />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="h-8 w-8 p-0"
                                      onClick={handleCancelRemarks}
                                    >
                                      <X className="h-4 w-4 text-red-600" />
                                    </Button>
                                  </div>
                                ) : (
                                  <div
                                    className="cursor-pointer hover:bg-muted/50 rounded px-2 py-1"
                                    onClick={() => handleEditRemarks(item.inventory_id, item.remarks || "")}
                                    title={item.remarks || "Click to add remarks"}
                                  >
                                    {item.remarks ? (
                                      <span className="truncate max-w-32 block">{item.remarks}</span>
                                    ) : (
                                      <span className="text-muted-foreground">Click to add</span>
                                    )}
                                  </div>
                                )}
                              </TableCell>
                              <TableCell className="px-4 py-2">{product.reorder_point.toLocaleString()}</TableCell>
                              <TableCell className="px-4 py-2">
                                <Badge variant="outline" className={getStockStatusColor(status)}>
                                  {status}
                                </Badge>
                              </TableCell>
                              <TableCell className="px-4 py-2">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                      <MoreHorizontal className="h-4 w-4" />
                                      <span className="sr-only">Open menu</span>
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                    <DropdownMenuItem onClick={() => handleAdjustStock(item)}>
                                      <Settings className="mr-2 h-4 w-4" />
                                      Adjust Stock
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleTransferStock(item)}>
                                      <ArrowRightLeft className="mr-2 h-4 w-4" />
                                      Transfer Stock
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </TableCell>
                            </TableRow>
                          )
                        })}
                      </TableBody>
                    </Table>
                  </div>
                  <div className="flex items-center justify-end space-x-2 p-4">
                    <div className="flex-1 text-sm text-muted-foreground">
                      Page {currentPage} of {totalPages || 1}
                    </div>
                    <div className="space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                      >
                        Previous
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages || totalPages === 0}
                      >
                        Next
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="p-4">
                  <InventoryKanban
                    filteredData={filteredData}
                    onViewProductDetails={openProductDetailsDialog}
                    onViewInventoryDetails={openInventoryDetailsDialog}
                    onAdjustStock={handleAdjustStock}
                    onTransferStock={handleTransferStock}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {isClassificationEnabled && (
          <TabsContent value="classification" className="mt-0">
            <InventoryClassificationInsights />
          </TabsContent>
        )}
      </Tabs>

      {/* Dialog Components */}
      
      {/* Intransit Dialog */}
      {intransitDialogOpen && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="max-w-4xl w-full mx-4 bg-background rounded-lg shadow-lg max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-lg font-semibold">In-transit Inventory Details</h2>
                <p className="text-sm text-muted-foreground mt-1">Details of in-transit inventory for {getProductName(selectedItem.product_id)}</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIntransitDialogOpen(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="p-6 overflow-y-auto">
              <IntransitDetails item={selectedItem} />
            </div>
          </div>
        </div>
      )}

      {/* Allocated Dialog */}
      {allocatedDialogOpen && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="max-w-4xl w-full mx-4 bg-background rounded-lg shadow-lg max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-lg font-semibold">Allocated Inventory Details</h2>
                <p className="text-sm text-muted-foreground mt-1">Details of allocated inventory for {getProductName(selectedItem.product_id)}</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setAllocatedDialogOpen(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="p-6 overflow-y-auto">
              <AllocatedDetails item={selectedItem} />
            </div>
          </div>
        </div>
      )}

      {/* Channel Dialog */}
      {channelDialogOpen && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="max-w-4xl w-full mx-4 bg-background rounded-lg shadow-lg max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-lg font-semibold">Channel Inventory Details</h2>
                <p className="text-sm text-muted-foreground mt-1">Details of channel inventory for {getProductName(selectedItem.product_id)}</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setChannelDialogOpen(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="p-6 overflow-y-auto">
              <ChannelDetails item={selectedItem} />
            </div>
          </div>
        </div>
      )}

      {/* Product Details Dialog */}
      {productDetailsDialogOpen && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="max-w-4xl w-full mx-4 bg-background rounded-lg shadow-lg max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-semibold">Product Details</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setProductDetailsDialogOpen(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="p-6 overflow-y-auto">
              <ProductDetailsContent item={selectedItem} />
            </div>
          </div>
        </div>
      )}

      {/* Inventory Details Dialog */}
      {inventoryDetailsDialogOpen && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="max-w-4xl w-full mx-4 bg-background rounded-lg shadow-lg max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-semibold">Inventory Details</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setInventoryDetailsDialogOpen(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="p-6 overflow-y-auto">
              <InventoryDetailsContent item={selectedItem} />
            </div>
          </div>
        </div>
      )}

      {/* Adjust Stock Dialog */}
      {adjustStockDialogOpen && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="max-w-md w-full mx-4 bg-background rounded-lg shadow-lg">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-semibold">Adjust Stock</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setAdjustStockDialogOpen(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Product</label>
                  <p className="text-sm text-muted-foreground">{getProductName(selectedItem.product_id)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Current Stock</label>
                  <p className="text-sm text-muted-foreground">{selectedItem.quantity_on_hand.toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Adjustment Type</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select adjustment type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="increase">Increase Stock</SelectItem>
                      <SelectItem value="decrease">Decrease Stock</SelectItem>
                      <SelectItem value="set">Set Stock Level</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Quantity</label>
                  <Input type="number" placeholder="Enter quantity" />
                </div>
                <div>
                  <label className="text-sm font-medium">Reason</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select reason" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="damaged">Damaged</SelectItem>
                      <SelectItem value="expired">Expired</SelectItem>
                      <SelectItem value="found">Found</SelectItem>
                      <SelectItem value="correction">Correction</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button onClick={() => setAdjustStockDialogOpen(false)} className="flex-1">
                    Save Adjustment
                  </Button>
                  <Button variant="outline" onClick={() => setAdjustStockDialogOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Transfer Stock Dialog */}
      {transferStockDialogOpen && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="max-w-md w-full mx-4 bg-background rounded-lg shadow-lg">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-semibold">Transfer Stock</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setTransferStockDialogOpen(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Product</label>
                  <p className="text-sm text-muted-foreground">{getProductName(selectedItem.product_id)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">From Warehouse</label>
                  <p className="text-sm text-muted-foreground">{getWarehouseName(selectedItem.warehouse_id)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">To Warehouse</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select destination warehouse" />
                    </SelectTrigger>
                    <SelectContent>
                      {warehouseData
                        .filter(w => w.warehouse_id !== selectedItem.warehouse_id)
                        .map((warehouse) => (
                          <SelectItem key={warehouse.warehouse_id} value={warehouse.warehouse_id}>
                            {warehouse.name}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Quantity to Transfer</label>
                  <Input 
                    type="number" 
                    placeholder="Enter quantity" 
                    max={selectedItem.quantity_on_hand - selectedItem.quantity_allocated}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Available: {(selectedItem.quantity_on_hand - selectedItem.quantity_allocated).toLocaleString()}
                  </p>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button onClick={() => setTransferStockDialogOpen(false)} className="flex-1">
                    Create Transfer
                  </Button>
                  <Button variant="outline" onClick={() => setTransferStockDialogOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Returned Dialog */}
      {returnedDialogOpen && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="max-w-4xl w-full mx-4 bg-background rounded-lg shadow-lg max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-lg font-semibold">Returned Inventory Details</h2>
                <p className="text-sm text-muted-foreground mt-1">Details of returned inventory for {getProductName(selectedItem.product_id)}</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setReturnedDialogOpen(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="p-6 overflow-y-auto">
              <ReturnedDetails item={selectedItem} />
            </div>
          </div>
        </div>
      )}

      {/* Received Dialog */}
      {receivedDialogOpen && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="max-w-4xl w-full mx-4 bg-background rounded-lg shadow-lg max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-lg font-semibold">Received Inventory Details</h2>
                <p className="text-sm text-muted-foreground mt-1">Details of received inventory for {getProductName(selectedItem.product_id)}</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setReceivedDialogOpen(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="p-6 overflow-y-auto">
              <ReceivedDetails item={selectedItem} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
