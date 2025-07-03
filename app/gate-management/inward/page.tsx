"use client"

import React, { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { 
  Truck, 
  Plus, 
  Search, 
  Filter, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  Eye,
  Camera,
  Scan,
  Shield,
  Bot,
  Link as LinkIcon,
  Upload,
  Download,
  Printer
} from "lucide-react"
import { sampleGateInwardEntries, type GateInwardEntry } from "@/data/gate-management-data"
import { useToast } from "@/hooks/use-toast"

export default function MaterialInwardRegisterPage() {
  const { toast } = useToast()
  const [entries, setEntries] = useState<GateInwardEntry[]>(sampleGateInwardEntries)
  const [selectedEntry, setSelectedEntry] = useState<GateInwardEntry | null>(null)
  const [isNewEntryOpen, setIsNewEntryOpen] = useState(false)
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const [newEntry, setNewEntry] = useState<Partial<GateInwardEntry>>({
    vehicleNo: "",
    driverName: "",
    driverContact: "",
    transporterName: "",
    linkedPO: "",
    documentType: "PO",
    documents: [],
    materialList: [],
    securityChecks: {
      sealVerified: false,
      physicalCountDone: false,
      documentsVerified: false,
      remarksMatch: false
    },
    status: "Pending",
    guardName: "Current Guard",
    gateLocation: "Main Gate",
    purpose: "Material Delivery",
    vehicleType: "Medium Truck"
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pending":
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Pending</Badge>
      case "Verified":
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800">Verified</Badge>
      case "Discrepancy":
        return <Badge variant="destructive">Discrepancy</Badge>
      case "Approved":
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Approved</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const filteredEntries = entries.filter(entry => {
    const matchesStatus = filterStatus === "all" || entry.status === filterStatus
    const matchesSearch = 
      entry.vehicleNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.driverName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.transporterName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (entry.linkedPO && entry.linkedPO.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesStatus && matchesSearch
  })

  const handleCreateEntry = () => {
    const entry: GateInwardEntry = {
      id: `GIN-${new Date().getFullYear()}-${String(entries.length + 1).padStart(3, '0')}`,
      gateInTime: new Date().toISOString(),
      ...newEntry as GateInwardEntry
    }
    
    setEntries([entry, ...entries])
    setIsNewEntryOpen(false)
    setNewEntry({
      vehicleNo: "",
      driverName: "",
      driverContact: "",
      transporterName: "",
      linkedPO: "",
      documentType: "PO",
      documents: [],
      materialList: [],
      securityChecks: {
        sealVerified: false,
        physicalCountDone: false,
        documentsVerified: false,
        remarksMatch: false
      },
      status: "Pending",
      guardName: "Current Guard",
      gateLocation: "Main Gate",
      purpose: "Material Delivery",
      vehicleType: "Medium Truck"
    })
    
    toast({
      title: "Entry Created",
      description: `Gate inward entry ${entry.id} has been created successfully.`,
    })
  }

  const handleOCRScan = () => {
    toast({
      title: "OCR Scan Initiated",
      description: "Document scanning in progress...",
    })
    setTimeout(() => {
      setNewEntry(prev => ({
        ...prev,
        linkedPO: "PO-2024-AUTO-001",
        transporterName: "Auto-detected Logistics",
        taraAI: {
          ocrConfidence: 92,
          poMatch: true,
          riskLevel: "Low",
          anomalies: []
        }
      }))
      toast({
        title: "OCR Complete",
        description: "Document details auto-filled with 92% confidence.",
      })
    }, 2000)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Material Inward Register</h1>
          <p className="text-muted-foreground">
            Manage inbound material entries with PO/GRN linking and security verification
          </p>
        </div>
        <Dialog open={isNewEntryOpen} onOpenChange={setIsNewEntryOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Inward Entry
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Inward Entry</DialogTitle>
              <DialogDescription>
                Register a new material inward entry with security verification
              </DialogDescription>
            </DialogHeader>

            <Tabs defaultValue="basic" className="space-y-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="basic">Basic Info</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
                <TabsTrigger value="ai">Tara AI</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="vehicleNo">Vehicle Number</Label>
                    <Input
                      id="vehicleNo"
                      value={newEntry.vehicleNo}
                      onChange={(e) => setNewEntry(prev => ({ ...prev, vehicleNo: e.target.value }))}
                      placeholder="MH-12-AB-1234"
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
                      placeholder="+91-9876543210"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="transporterName">Transporter Name</Label>
                    <Input
                      id="transporterName"
                      value={newEntry.transporterName}
                      onChange={(e) => setNewEntry(prev => ({ ...prev, transporterName: e.target.value }))}
                      placeholder="Enter transporter name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="linkedPO">Linked PO</Label>
                    <div className="flex gap-2">
                      <Input
                        id="linkedPO"
                        value={newEntry.linkedPO}
                        onChange={(e) => setNewEntry(prev => ({ ...prev, linkedPO: e.target.value }))}
                        placeholder="PO-2024-001"
                      />
                      <Button variant="outline" size="sm">
                        <LinkIcon className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="security" className="space-y-4">
                <h3 className="text-lg font-medium">Security Verification</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="sealVerified"
                      checked={newEntry.securityChecks?.sealVerified}
                      onCheckedChange={(checked) => 
                        setNewEntry(prev => ({
                          ...prev,
                          securityChecks: {
                            ...prev.securityChecks!,
                            sealVerified: checked as boolean
                          }
                        }))
                      }
                    />
                    <Label htmlFor="sealVerified">Seal Verified</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="physicalCount"
                      checked={newEntry.securityChecks?.physicalCountDone}
                      onCheckedChange={(checked) => 
                        setNewEntry(prev => ({
                          ...prev,
                          securityChecks: {
                            ...prev.securityChecks!,
                            physicalCountDone: checked as boolean
                          }
                        }))
                      }
                    />
                    <Label htmlFor="physicalCount">Physical Count Done</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="documentsVerified"
                      checked={newEntry.securityChecks?.documentsVerified}
                      onCheckedChange={(checked) => 
                        setNewEntry(prev => ({
                          ...prev,
                          securityChecks: {
                            ...prev.securityChecks!,
                            documentsVerified: checked as boolean
                          }
                        }))
                      }
                    />
                    <Label htmlFor="documentsVerified">Documents Verified</Label>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="ai" className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium flex items-center gap-2">
                    <Bot className="h-5 w-5" />
                    Tara AI Assistant
                  </h3>
                  <Button onClick={handleOCRScan} variant="outline">
                    <Scan className="h-4 w-4 mr-2" />
                    OCR Scan Documents
                  </Button>
                </div>
                
                {newEntry.taraAI && (
                  <Alert>
                    <Bot className="h-4 w-4" />
                    <AlertDescription>
                      OCR Confidence: {newEntry.taraAI.ocrConfidence}% | 
                      PO Match: {newEntry.taraAI.poMatch ? "✓" : "✗"} | 
                      Risk Level: {newEntry.taraAI.riskLevel}
                    </AlertDescription>
                  </Alert>
                )}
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
            <CardTitle className="text-sm font-medium">Today's Entries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 from yesterday</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Pending Verification</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Discrepancies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">Needs resolution</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Avg Processing Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15m</div>
            <p className="text-xs text-muted-foreground">Per entry</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Inward Entries</CardTitle>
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
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Verified">Verified</SelectItem>
                  <SelectItem value="Discrepancy">Discrepancy</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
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
                <TableHead>Vehicle No</TableHead>
                <TableHead>Driver</TableHead>
                <TableHead>Transporter</TableHead>
                <TableHead>Linked PO</TableHead>
                <TableHead>Gate In Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEntries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell className="font-medium">{entry.id}</TableCell>
                  <TableCell>{entry.vehicleNo}</TableCell>
                  <TableCell>{entry.driverName}</TableCell>
                  <TableCell>{entry.transporterName}</TableCell>
                  <TableCell>
                    {entry.linkedPO && (
                      <Badge variant="outline">{entry.linkedPO}</Badge>
                    )}
                  </TableCell>
                  <TableCell>{new Date(entry.gateInTime).toLocaleString()}</TableCell>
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
                <Truck className="h-5 w-5" />
                Inward Entry Details - {selectedEntry.id}
              </DialogTitle>
            </DialogHeader>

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
                    <span className="text-muted-foreground">Transporter:</span>
                    <span>{selectedEntry.transporterName}</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="font-medium">Security Checks</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    {selectedEntry.securityChecks.sealVerified ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                    )}
                    <span className="text-sm">Seal Verified</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {selectedEntry.securityChecks.physicalCountDone ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                    )}
                    <span className="text-sm">Physical Count Done</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {selectedEntry.securityChecks.documentsVerified ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                    )}
                    <span className="text-sm">Documents Verified</span>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
} 