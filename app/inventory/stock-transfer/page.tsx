"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowUpDown, Download, FileText, Filter, Grid3x3, List, Plus, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { RouteGuard } from "@/lib/features/route-guard"

// Mock data for transfers
const transfers = [
  {
    id: "TRF/2305/0001",
    date: "May 15, 2023",
    source: "Main Warehouse",
    sourceId: "WH001",
    destination: "Retail Store A",
    destinationId: "WH002",
    items: 20,
    status: "Completed",
    createdBy: "John Doe",
  },
  {
    id: "TRF/2305/0002",
    date: "May 16, 2023",
    source: "Main Warehouse",
    sourceId: "WH001",
    destination: "Retail Store B",
    destinationId: "WH003",
    items: 15,
    status: "In Transit",
    createdBy: "Jane Smith",
  },
  {
    id: "TRF/2305/0003",
    date: "May 17, 2023",
    source: "Retail Store A",
    sourceId: "WH002",
    destination: "Main Warehouse",
    sourceId: "WH001",
    items: 5,
    status: "Pending Approval",
    createdBy: "Mike Johnson",
  },
  {
    id: "TRF/2305/0004",
    date: "May 18, 2023",
    source: "Main Warehouse",
    sourceId: "WH001",
    destination: "Retail Store C",
    destinationId: "WH004",
    items: 8,
    status: "Draft",
    createdBy: "Sarah Williams",
  },
  {
    id: "TRF/2305/0005",
    date: "May 19, 2023",
    source: "Retail Store B",
    sourceId: "WH003",
    destination: "Retail Store A",
    destinationId: "WH002",
    items: 3,
    status: "Pending Approval",
    createdBy: "David Brown",
  },
  {
    id: "TRF/2305/0006",
    date: "May 20, 2023",
    source: "Main Warehouse",
    sourceId: "WH001",
    destination: "Retail Store D",
    destinationId: "WH005",
    items: 12,
    status: "In Transit",
    createdBy: "Emily Davis",
  },
]

export default function StockTransferPage() {
  const router = useRouter()
  const [viewMode, setViewMode] = useState<"card" | "table">("card")
  const [searchQuery, setSearchQuery] = useState("")

  // Filter transfers based on search query
  const filteredTransfers = transfers.filter(
    (transfer) =>
      transfer.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transfer.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transfer.destination.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // Get status badge color
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
        return <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20">{status}</Badge>
      case "In Transit":
        return <Badge className="bg-blue-500/10 text-blue-500 hover:bg-blue-500/20">{status}</Badge>
      case "Pending Approval":
        return <Badge className="bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20">{status}</Badge>
      case "Draft":
        return <Badge className="bg-gray-500/10 text-gray-500 hover:bg-gray-500/20">{status}</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  return (
    <RouteGuard
      feature="stockTransfers"
      fallbackMessage="Stock Transfers feature is not available with your current subscription. Please enable it in Feature Management to access this functionality."
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Stock Transfer</h1>
            <p className="text-muted-foreground">Manage stock transfers between warehouses</p>
          </div>
          <Button onClick={() => router.push("/inventory/stock-transfer/initiate/")}>
            <Plus className="mr-2 h-4 w-4" />
            Initiate Transfer
          </Button>
        </div>

        <Tabs defaultValue="all">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="all">All Transfers</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="draft">Drafts</TabsTrigger>
              <TabsTrigger value="transit">In Transit</TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search transfers..."
                  className="w-[200px] pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <ToggleGroup
                type="single"
                value={viewMode}
                onValueChange={(value) => value && setViewMode(value as "card" | "table")}
              >
                <ToggleGroupItem value="card" aria-label="Card View">
                  <Grid3x3 className="h-4 w-4" />
                </ToggleGroupItem>
                <ToggleGroupItem value="table" aria-label="Table View">
                  <List className="h-4 w-4" />
                </ToggleGroupItem>
              </ToggleGroup>

              <Button variant="outline" size="icon">
                <Download className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <TabsContent value="all" className="mt-4">
            {viewMode === "card" ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredTransfers.map((transfer) => (
                  <Card key={transfer.id}>
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-base">{transfer.id}</CardTitle>
                          <CardDescription>{transfer.date}</CardDescription>
                        </div>
                        {getStatusBadge(transfer.status)}
                      </div>
                    </CardHeader>
                    <CardContent className="pb-2">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">From</p>
                          <p className="text-sm">{transfer.source}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">To</p>
                          <p className="text-sm">{transfer.destination}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Items</p>
                          <p className="text-sm">{transfer.items}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Created By</p>
                          <p className="text-sm">{transfer.createdBy}</p>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => router.push(`/inventory/stock-transfer/details?id=${transfer.id}`)}
                      >
                        <FileText className="mr-2 h-4 w-4" />
                        View Details
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="rounded-md border">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                        <div className="flex items-center gap-1">
                          Transfer ID
                          <ArrowUpDown className="h-3 w-3" />
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                        <div className="flex items-center gap-1">
                          Date
                          <ArrowUpDown className="h-3 w-3" />
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">From</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">To</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-muted-foreground">Items</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Created By</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTransfers.map((transfer) => (
                      <tr key={transfer.id} className="border-b hover:bg-muted/50 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium">{transfer.id}</td>
                        <td className="px-4 py-3 text-sm">{transfer.date}</td>
                        <td className="px-4 py-3 text-sm">{transfer.source}</td>
                        <td className="px-4 py-3 text-sm">{transfer.destination}</td>
                        <td className="px-4 py-3 text-sm text-center">{transfer.items}</td>
                        <td className="px-4 py-3">{getStatusBadge(transfer.status)}</td>
                        <td className="px-4 py-3 text-sm">{transfer.createdBy}</td>
                        <td className="px-4 py-3 text-center">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => router.push(`/inventory/stock-transfer/details?id=${transfer.id}`)}
                          >
                            <FileText className="h-4 w-4" />
                            <span className="sr-only">View Details</span>
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>

          <TabsContent value="pending" className="mt-4">
            {viewMode === "card" ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredTransfers
                  .filter((transfer) => transfer.status === "Pending Approval")
                  .map((transfer) => (
                    <Card key={transfer.id}>
                      <CardHeader className="pb-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-base">{transfer.id}</CardTitle>
                            <CardDescription>{transfer.date}</CardDescription>
                          </div>
                          {getStatusBadge(transfer.status)}
                        </div>
                      </CardHeader>
                      <CardContent className="pb-2">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">From</p>
                            <p className="text-sm">{transfer.source}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">To</p>
                            <p className="text-sm">{transfer.destination}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Items</p>
                            <p className="text-sm">{transfer.items}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Created By</p>
                            <p className="text-sm">{transfer.createdBy}</p>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full"
                          onClick={() => router.push(`/inventory/stock-transfer/details?id=${transfer.id}`)}
                        >
                          <FileText className="mr-2 h-4 w-4" />
                          View Details
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
              </div>
            ) : (
              <div className="rounded-md border">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                        <div className="flex items-center gap-1">
                          Transfer ID
                          <ArrowUpDown className="h-3 w-3" />
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                        <div className="flex items-center gap-1">
                          Date
                          <ArrowUpDown className="h-3 w-3" />
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">From</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">To</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-muted-foreground">Items</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Created By</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTransfers
                      .filter((transfer) => transfer.status === "Pending Approval")
                      .map((transfer) => (
                        <tr key={transfer.id} className="border-b hover:bg-muted/50 transition-colors">
                          <td className="px-4 py-3 text-sm font-medium">{transfer.id}</td>
                          <td className="px-4 py-3 text-sm">{transfer.date}</td>
                          <td className="px-4 py-3 text-sm">{transfer.source}</td>
                          <td className="px-4 py-3 text-sm">{transfer.destination}</td>
                          <td className="px-4 py-3 text-sm text-center">{transfer.items}</td>
                          <td className="px-4 py-3">{getStatusBadge(transfer.status)}</td>
                          <td className="px-4 py-3 text-sm">{transfer.createdBy}</td>
                          <td className="px-4 py-3 text-center">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => router.push(`/inventory/stock-transfer/details?id=${transfer.id}`)}
                            >
                              <FileText className="h-4 w-4" />
                              <span className="sr-only">View Details</span>
                            </Button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>

          <TabsContent value="completed" className="mt-4">
            {viewMode === "card" ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredTransfers
                  .filter((transfer) => transfer.status === "Completed")
                  .map((transfer) => (
                    <Card key={transfer.id}>
                      <CardHeader className="pb-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-base">{transfer.id}</CardTitle>
                            <CardDescription>{transfer.date}</CardDescription>
                          </div>
                          {getStatusBadge(transfer.status)}
                        </div>
                      </CardHeader>
                      <CardContent className="pb-2">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">From</p>
                            <p className="text-sm">{transfer.source}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">To</p>
                            <p className="text-sm">{transfer.destination}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Items</p>
                            <p className="text-sm">{transfer.items}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Created By</p>
                            <p className="text-sm">{transfer.createdBy}</p>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full"
                          onClick={() => router.push(`/inventory/stock-transfer/details?id=${transfer.id}`)}
                        >
                          <FileText className="mr-2 h-4 w-4" />
                          View Details
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
              </div>
            ) : (
              <div className="rounded-md border">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                        <div className="flex items-center gap-1">
                          Transfer ID
                          <ArrowUpDown className="h-3 w-3" />
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                        <div className="flex items-center gap-1">
                          Date
                          <ArrowUpDown className="h-3 w-3" />
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">From</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">To</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-muted-foreground">Items</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Created By</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTransfers
                      .filter((transfer) => transfer.status === "Completed")
                      .map((transfer) => (
                        <tr key={transfer.id} className="border-b hover:bg-muted/50 transition-colors">
                          <td className="px-4 py-3 text-sm font-medium">{transfer.id}</td>
                          <td className="px-4 py-3 text-sm">{transfer.date}</td>
                          <td className="px-4 py-3 text-sm">{transfer.source}</td>
                          <td className="px-4 py-3 text-sm">{transfer.destination}</td>
                          <td className="px-4 py-3 text-sm text-center">{transfer.items}</td>
                          <td className="px-4 py-3">{getStatusBadge(transfer.status)}</td>
                          <td className="px-4 py-3 text-sm">{transfer.createdBy}</td>
                          <td className="px-4 py-3 text-center">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => router.push(`/inventory/stock-transfer/details?id=${transfer.id}`)}
                            >
                              <FileText className="h-4 w-4" />
                              <span className="sr-only">View Details</span>
                            </Button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>

          <TabsContent value="draft" className="mt-4">
            {viewMode === "card" ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredTransfers
                  .filter((transfer) => transfer.status === "Draft")
                  .map((transfer) => (
                    <Card key={transfer.id}>
                      <CardHeader className="pb-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-base">{transfer.id}</CardTitle>
                            <CardDescription>{transfer.date}</CardDescription>
                          </div>
                          {getStatusBadge(transfer.status)}
                        </div>
                      </CardHeader>
                      <CardContent className="pb-2">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">From</p>
                            <p className="text-sm">{transfer.source}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">To</p>
                            <p className="text-sm">{transfer.destination}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Items</p>
                            <p className="text-sm">{transfer.items}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Created By</p>
                            <p className="text-sm">{transfer.createdBy}</p>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full"
                          onClick={() => router.push(`/inventory/stock-transfer/details?id=${transfer.id}`)}
                        >
                          <FileText className="mr-2 h-4 w-4" />
                          View Details
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
              </div>
            ) : (
              <div className="rounded-md border">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                        <div className="flex items-center gap-1">
                          Transfer ID
                          <ArrowUpDown className="h-3 w-3" />
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                        <div className="flex items-center gap-1">
                          Date
                          <ArrowUpDown className="h-3 w-3" />
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">From</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">To</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-muted-foreground">Items</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Created By</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTransfers
                      .filter((transfer) => transfer.status === "Draft")
                      .map((transfer) => (
                        <tr key={transfer.id} className="border-b hover:bg-muted/50 transition-colors">
                          <td className="px-4 py-3 text-sm font-medium">{transfer.id}</td>
                          <td className="px-4 py-3 text-sm">{transfer.date}</td>
                          <td className="px-4 py-3 text-sm">{transfer.source}</td>
                          <td className="px-4 py-3 text-sm">{transfer.destination}</td>
                          <td className="px-4 py-3 text-sm text-center">{transfer.items}</td>
                          <td className="px-4 py-3">{getStatusBadge(transfer.status)}</td>
                          <td className="px-4 py-3 text-sm">{transfer.createdBy}</td>
                          <td className="px-4 py-3 text-center">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => router.push(`/inventory/stock-transfer/details?id=${transfer.id}`)}
                            >
                              <FileText className="h-4 w-4" />
                              <span className="sr-only">View Details</span>
                            </Button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>

          <TabsContent value="transit" className="mt-4">
            {viewMode === "card" ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredTransfers
                  .filter((transfer) => transfer.status === "In Transit")
                  .map((transfer) => (
                    <Card key={transfer.id}>
                      <CardHeader className="pb-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-base">{transfer.id}</CardTitle>
                            <CardDescription>{transfer.date}</CardDescription>
                          </div>
                          {getStatusBadge(transfer.status)}
                        </div>
                      </CardHeader>
                      <CardContent className="pb-2">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">From</p>
                            <p className="text-sm">{transfer.source}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">To</p>
                            <p className="text-sm">{transfer.destination}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Items</p>
                            <p className="text-sm">{transfer.items}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Created By</p>
                            <p className="text-sm">{transfer.createdBy}</p>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full"
                          onClick={() => router.push(`/inventory/stock-transfer/details?id=${transfer.id}`)}
                        >
                          <FileText className="mr-2 h-4 w-4" />
                          View Details
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
              </div>
            ) : (
              <div className="rounded-md border">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                        <div className="flex items-center gap-1">
                          Transfer ID
                          <ArrowUpDown className="h-3 w-3" />
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                        <div className="flex items-center gap-1">
                          Date
                          <ArrowUpDown className="h-3 w-3" />
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">From</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">To</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-muted-foreground">Items</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Created By</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTransfers
                      .filter((transfer) => transfer.status === "In Transit")
                      .map((transfer) => (
                        <tr key={transfer.id} className="border-b hover:bg-muted/50 transition-colors">
                          <td className="px-4 py-3 text-sm font-medium">{transfer.id}</td>
                          <td className="px-4 py-3 text-sm">{transfer.date}</td>
                          <td className="px-4 py-3 text-sm">{transfer.source}</td>
                          <td className="px-4 py-3 text-sm">{transfer.destination}</td>
                          <td className="px-4 py-3 text-sm text-center">{transfer.items}</td>
                          <td className="px-4 py-3">{getStatusBadge(transfer.status)}</td>
                          <td className="px-4 py-3 text-sm">{transfer.createdBy}</td>
                          <td className="px-4 py-3 text-center">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => router.push(`/inventory/stock-transfer/details?id=${transfer.id}`)}
                            >
                              <FileText className="h-4 w-4" />
                              <span className="sr-only">View Details</span>
                            </Button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </RouteGuard>
  )
}
