"use client"

import React, { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { 
  LogOut, 
  Plus, 
  Search, 
  Eye,
  FileText,
  CheckCircle,
  Clock,
  AlertTriangle,
  Printer,
  Download
} from "lucide-react"
import { sampleGateOutwardEntries, type GateOutwardEntry } from "@/data/gate-management-data"
import { useToast } from "@/hooks/use-toast"

export default function MaterialOutwardRegisterPage() {
  const { toast } = useToast()
  const [entries, setEntries] = useState<GateOutwardEntry[]>(sampleGateOutwardEntries)
  const [selectedEntry, setSelectedEntry] = useState<GateOutwardEntry | null>(null)
  const [isNewEntryOpen, setIsNewEntryOpen] = useState(false)
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const [newEntry, setNewEntry] = useState<Partial<GateOutwardEntry>>({
    vehicleNo: "",
    driverName: "",
    driverContact: "",
    purpose: "Return",
    gatePassNo: "",
    linkedReturnOrder: "",
    materialList: [],
    approvals: [],
    status: "Draft",
    guardName: "Current Guard",
    gateLocation: "Service Gate",
    vehicleType: "Light Truck"
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Draft":
        return <Badge variant="secondary" className="bg-gray-100 text-gray-800">Draft</Badge>
      case "Pending Approval":
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Pending Approval</Badge>
      case "Approved":
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Approved</Badge>
      case "Exited":
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800">Exited</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getPurposeBadge = (purpose: string) => {
    const colors = {
      "Return": "bg-orange-100 text-orange-800",
      "Scrap": "bg-red-100 text-red-800",
      "Asset Movement": "bg-blue-100 text-blue-800",
      "Delivery": "bg-green-100 text-green-800",
      "Other": "bg-gray-100 text-gray-800"
    }
    return <Badge variant="outline" className={colors[purpose as keyof typeof colors] || colors.Other}>{purpose}</Badge>
  }

  const filteredEntries = entries.filter(entry => {
    const matchesStatus = filterStatus === "all" || entry.status === filterStatus
    const matchesSearch = 
      entry.vehicleNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.driverName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.gatePassNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (entry.linkedReturnOrder && entry.linkedReturnOrder.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesStatus && matchesSearch
  })

  const handleCreateEntry = () => {
    const entry: GateOutwardEntry = {
      id: `GOUT-${new Date().getFullYear()}-${String(entries.length + 1).padStart(3, '0')}`,
      gateOutTime: new Date().toISOString(),
      gatePassNo: `GP-${new Date().getFullYear()}-${String(entries.length + 1).padStart(3, '0')}`,
      ...newEntry as GateOutwardEntry
    }
    
    setEntries([entry, ...entries])
    setIsNewEntryOpen(false)
    
    toast({
      title: "Entry Created",
      description: `Gate outward entry ${entry.id} has been created successfully.`,
    })
  }

  const handleApproval = (entryId: string, approved: boolean) => {
    setEntries(prev => prev.map(entry => 
      entry.id === entryId 
        ? { 
            ...entry, 
            status: approved ? "Approved" : "Draft",
            approvals: approved ? [{
              securityApproval: true,
              departmentApproval: true,
              approvedBy: "Current User",
              approvalTime: new Date().toISOString(),
              remarks: approved ? "Approved for exit" : "Approval rejected"
            }] : []
          }
        : entry
    ))
    
    toast({
      title: approved ? "Entry Approved" : "Approval Rejected",
      description: `Gate outward entry ${entryId} has been ${approved ? 'approved' : 'rejected'}.`,
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Material Outward Register</h1>
          <p className="text-muted-foreground">
            Manage outbound material entries with gate passes and approval workflows
          </p>
        </div>
        <Dialog open={isNewEntryOpen} onOpenChange={setIsNewEntryOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Outward Entry
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Outward Entry</DialogTitle>
              <DialogDescription>
                Register a new material outward entry with gate pass generation
              </DialogDescription>
            </DialogHeader>

            <Tabs defaultValue="basic" className="space-y-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="basic">Basic Info</TabsTrigger>
                <TabsTrigger value="materials">Materials</TabsTrigger>
                <TabsTrigger value="approvals">Approvals</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="vehicleNo">Vehicle Number</Label>
                    <Input
                      id="vehicleNo"
                      value={newEntry.vehicleNo}
                      onChange={(e) => setNewEntry(prev => ({ ...prev, vehicleNo: e.target.value }))}
                      placeholder="MH-14-EF-9876"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vehicleType">Vehicle Type</Label>
                    <Select value={newEntry.vehicleType} onValueChange={(value) => setNewEntry(prev => ({ ...prev, vehicleType: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Heavy Truck">Heavy Truck</SelectItem>
                        <SelectItem value="Medium Truck">Medium Truck</SelectItem>
                        <SelectItem value="Light Truck">Light Truck</SelectItem>
                        <SelectItem value="Tempo">Tempo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="driverName">Driver Name</Label>
                    <Input
                      id="driverName"
                      value={newEntry.driverName}
                      onChange={(e) => setNewEntry(prev => ({ ...prev, driverName: e.target.value }))}
                      placeholder="Enter driver name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="driverContact">Driver Contact</Label>
                    <Input
                      id="driverContact"
                      value={newEntry.driverContact}
                      onChange={(e) => setNewEntry(prev => ({ ...prev, driverContact: e.target.value }))}
                      placeholder="+91-9876543212"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="purpose">Purpose</Label>
                    <Select value={newEntry.purpose} onValueChange={(value) => setNewEntry(prev => ({ ...prev, purpose: value as any }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Return">Return</SelectItem>
                        <SelectItem value="Scrap">Scrap</SelectItem>
                        <SelectItem value="Asset Movement">Asset Movement</SelectItem>
                        <SelectItem value="Delivery">Delivery</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="linkedReturnOrder">Linked Return Order</Label>
                    <Input
                      id="linkedReturnOrder"
                      value={newEntry.linkedReturnOrder}
                      onChange={(e) => setNewEntry(prev => ({ ...prev, linkedReturnOrder: e.target.value }))}
                      placeholder="RET-2024-001"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="materials" className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium">Material List</h3>
                  <Button variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Material
                  </Button>
                </div>
                <div className="border rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">No materials added yet. Click "Add Material" to start.</p>
                </div>
              </TabsContent>

              <TabsContent value="approvals" className="space-y-4">
                <h3 className="text-lg font-medium">Approval Requirements</h3>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Security Approval</h4>
                        <p className="text-sm text-muted-foreground">Required for all outward movements</p>
                      </div>
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Pending</Badge>
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Department Approval</h4>
                        <p className="text-sm text-muted-foreground">Required for returns and asset movements</p>
                      </div>
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Pending</Badge>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setIsNewEntryOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateEntry}>
                Create Entry
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Today's Exits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">+1 from yesterday</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">Requires approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Returns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">Material returns</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Gate Passes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Generated today</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Outward Entries</CardTitle>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search entries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Pending Approval">Pending Approval</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
                  <SelectItem value="Exited">Exited</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Entry ID</TableHead>
                <TableHead>Gate Pass No</TableHead>
                <TableHead>Vehicle No</TableHead>
                <TableHead>Driver</TableHead>
                <TableHead>Purpose</TableHead>
                <TableHead>Gate Out Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEntries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell className="font-medium">{entry.id}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{entry.gatePassNo}</Badge>
                  </TableCell>
                  <TableCell>{entry.vehicleNo}</TableCell>
                  <TableCell>{entry.driverName}</TableCell>
                  <TableCell>{getPurposeBadge(entry.purpose)}</TableCell>
                  <TableCell>{new Date(entry.gateOutTime).toLocaleString()}</TableCell>
                  <TableCell>{getStatusBadge(entry.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedEntry(entry)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      {entry.status === "Draft" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleApproval(entry.id, true)}
                        >
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      )}
                      <Button variant="ghost" size="sm">
                        <Printer className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Entry Details Dialog */}
      {selectedEntry && (
        <Dialog open={!!selectedEntry} onOpenChange={() => setSelectedEntry(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <LogOut className="h-5 w-5" />
                Outward Entry Details - {selectedEntry.id}
              </DialogTitle>
            </DialogHeader>

            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="materials">Materials</TabsTrigger>
                <TabsTrigger value="approvals">Approvals</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-medium">Vehicle Information</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Vehicle No:</span>
                        <span className="font-medium">{selectedEntry.vehicleNo}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Driver:</span>
                        <span>{selectedEntry.driverName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Contact:</span>
                        <span>{selectedEntry.driverContact}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Vehicle Type:</span>
                        <span>{selectedEntry.vehicleType}</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-medium">Exit Information</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Gate Pass No:</span>
                        <span className="font-medium">{selectedEntry.gatePassNo}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Purpose:</span>
                        <span>{getPurposeBadge(selectedEntry.purpose)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Gate Out Time:</span>
                        <span>{new Date(selectedEntry.gateOutTime).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Status:</span>
                        <span>{getStatusBadge(selectedEntry.status)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="materials" className="space-y-4">
                <h3 className="font-medium">Material List</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item Code</TableHead>
                      <TableHead>Item Name</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Unit</TableHead>
                      <TableHead>Value</TableHead>
                      <TableHead>Destination</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedEntry.materialList.map((material, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{material.itemCode}</TableCell>
                        <TableCell>{material.itemName}</TableCell>
                        <TableCell>{material.quantity}</TableCell>
                        <TableCell>{material.unit}</TableCell>
                        <TableCell>₹{material.value.toLocaleString()}</TableCell>
                        <TableCell>{material.destination || "-"}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              <TabsContent value="approvals" className="space-y-4">
                <h3 className="font-medium">Approval History</h3>
                <div className="space-y-3">
                  {selectedEntry.approvals.map((approval, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="font-medium">Approved by {approval.approvedBy}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {new Date(approval.approvalTime).toLocaleString()}
                        </span>
                      </div>
                      {approval.remarks && (
                        <p className="text-sm text-muted-foreground">{approval.remarks}</p>
                      )}
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
} 