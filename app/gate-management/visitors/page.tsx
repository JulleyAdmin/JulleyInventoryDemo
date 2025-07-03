"use client"

import React, { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { 
  UserCheck, 
  Plus, 
  Search, 
  Eye,
  Camera,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react"
import { sampleVisitorEntries, type VisitorEntry } from "@/data/gate-management-data"
import { useToast } from "@/hooks/use-toast"

export default function VisitorLogPage() {
  const { toast } = useToast()
  const [entries, setEntries] = useState<VisitorEntry[]>(sampleVisitorEntries)
  const [selectedEntry, setSelectedEntry] = useState<VisitorEntry | null>(null)
  const [isNewEntryOpen, setIsNewEntryOpen] = useState(false)
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const [newEntry, setNewEntry] = useState<Partial<VisitorEntry>>({
    visitorName: "",
    organization: "",
    contactNo: "",
    purpose: "",
    personToMeet: "",
    department: "",
    idProofType: "Aadhar",
    idProofNo: "",
    vehicleNo: "",
    vehicleType: "",
    guardName: "Current Guard",
    gateLocation: "Main Gate",
    status: "Inside",
    escortRequired: false,
    accessAreas: []
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Inside":
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Inside</Badge>
      case "Exited":
        return <Badge variant="secondary" className="bg-gray-100 text-gray-800">Exited</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const filteredEntries = entries.filter(entry => {
    const matchesStatus = filterStatus === "all" || entry.status === filterStatus
    const matchesSearch = 
      entry.visitorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.contactNo.includes(searchQuery) ||
      entry.personToMeet.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesSearch
  })

  const handleCreateEntry = () => {
    const entry: VisitorEntry = {
      id: `VIS-${new Date().getFullYear()}-${String(entries.length + 1).padStart(3, '0')}`,
      entryTime: new Date().toISOString(),
      ...newEntry as VisitorEntry
    }
    
    setEntries([entry, ...entries])
    setIsNewEntryOpen(false)
    
    toast({
      title: "Visitor Entry Created",
      description: `Visitor entry ${entry.id} has been created successfully.`,
    })
  }

  const handleVisitorExit = (entryId: string) => {
    setEntries(prev => prev.map(entry => 
      entry.id === entryId 
        ? { ...entry, status: "Exited", exitTime: new Date().toISOString() }
        : entry
    ))
    
    toast({
      title: "Visitor Exited",
      description: `Visitor ${entryId} has been marked as exited.`,
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Visitor Entry/Exit Log</h1>
          <p className="text-muted-foreground">
            Manage visitor entries with ID verification and access control
          </p>
        </div>
        <Dialog open={isNewEntryOpen} onOpenChange={setIsNewEntryOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Visitor Entry
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Visitor Entry</DialogTitle>
              <DialogDescription>
                Register a new visitor with ID verification and access permissions
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="visitorName">Visitor Name</Label>
                  <Input
                    id="visitorName"
                    value={newEntry.visitorName}
                    onChange={(e) => setNewEntry(prev => ({ ...prev, visitorName: e.target.value }))}
                    placeholder="Enter visitor name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="organization">Organization</Label>
                  <Input
                    id="organization"
                    value={newEntry.organization}
                    onChange={(e) => setNewEntry(prev => ({ ...prev, organization: e.target.value }))}
                    placeholder="Enter organization"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contactNo">Contact Number</Label>
                  <Input
                    id="contactNo"
                    value={newEntry.contactNo}
                    onChange={(e) => setNewEntry(prev => ({ ...prev, contactNo: e.target.value }))}
                    placeholder="+91-9876543214"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="purpose">Purpose of Visit</Label>
                  <Select value={newEntry.purpose} onValueChange={(value) => setNewEntry(prev => ({ ...prev, purpose: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select purpose" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Business Meeting">Business Meeting</SelectItem>
                      <SelectItem value="Maintenance">Maintenance</SelectItem>
                      <SelectItem value="Delivery">Delivery</SelectItem>
                      <SelectItem value="Interview">Interview</SelectItem>
                      <SelectItem value="Training">Training</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="personToMeet">Person to Meet</Label>
                  <Input
                    id="personToMeet"
                    value={newEntry.personToMeet}
                    onChange={(e) => setNewEntry(prev => ({ ...prev, personToMeet: e.target.value }))}
                    placeholder="Enter person to meet"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select value={newEntry.department} onValueChange={(value) => setNewEntry(prev => ({ ...prev, department: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sales">Sales</SelectItem>
                      <SelectItem value="Operations">Operations</SelectItem>
                      <SelectItem value="HR">HR</SelectItem>
                      <SelectItem value="IT">IT</SelectItem>
                      <SelectItem value="Finance">Finance</SelectItem>
                      <SelectItem value="Maintenance">Maintenance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="idProofType">ID Proof Type</Label>
                  <Select value={newEntry.idProofType} onValueChange={(value) => setNewEntry(prev => ({ ...prev, idProofType: value as any }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Aadhar">Aadhar Card</SelectItem>
                      <SelectItem value="PAN">PAN Card</SelectItem>
                      <SelectItem value="Driving License">Driving License</SelectItem>
                      <SelectItem value="Passport">Passport</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="idProofNo">ID Proof Number</Label>
                  <Input
                    id="idProofNo"
                    value={newEntry.idProofNo}
                    onChange={(e) => setNewEntry(prev => ({ ...prev, idProofNo: e.target.value }))}
                    placeholder="Enter ID proof number"
                  />
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="escortRequired"
                  checked={newEntry.escortRequired}
                  onCheckedChange={(checked) => 
                    setNewEntry(prev => ({ ...prev, escortRequired: checked as boolean }))
                  }
                />
                <Label htmlFor="escortRequired">Escort Required</Label>
              </div>
            </div>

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
            <CardTitle className="text-sm font-medium">Visitors Inside</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
            <p className="text-xs text-muted-foreground">Currently in premises</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Today's Entries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45</div>
            <p className="text-xs text-muted-foreground">+5 from yesterday</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Today's Exits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">38</div>
            <p className="text-xs text-muted-foreground">Completed visits</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Avg Visit Duration</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.5h</div>
            <p className="text-xs text-muted-foreground">Per visit</p>
          </CardContent>
        </Card>
      </div>

      {/* Visitor Entries Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Visitor Entries</CardTitle>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search visitors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Inside">Inside</SelectItem>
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
                <TableHead>Visitor ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Organization</TableHead>
                <TableHead>Purpose</TableHead>
                <TableHead>Person to Meet</TableHead>
                <TableHead>Entry Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEntries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell className="font-medium">{entry.id}</TableCell>
                  <TableCell>{entry.visitorName}</TableCell>
                  <TableCell>{entry.organization}</TableCell>
                  <TableCell>{entry.purpose}</TableCell>
                  <TableCell>{entry.personToMeet}</TableCell>
                  <TableCell>{new Date(entry.entryTime).toLocaleString()}</TableCell>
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
                      {entry.status === "Inside" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleVisitorExit(entry.id)}
                        >
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Visitor Details Dialog */}
      {selectedEntry && (
        <Dialog open={!!selectedEntry} onOpenChange={() => setSelectedEntry(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <UserCheck className="h-5 w-5" />
                Visitor Details - {selectedEntry.id}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="font-medium mb-2">Personal Information</h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Name:</span>
                      <span>{selectedEntry.visitorName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Organization:</span>
                      <span>{selectedEntry.organization}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Contact:</span>
                      <span>{selectedEntry.contactNo}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">ID Proof:</span>
                      <span>{selectedEntry.idProofType}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Visit Information</h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Purpose:</span>
                      <span>{selectedEntry.purpose}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Person to Meet:</span>
                      <span>{selectedEntry.personToMeet}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Department:</span>
                      <span>{selectedEntry.department}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <span>{getStatusBadge(selectedEntry.status)}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium mb-2">Access Areas</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedEntry.accessAreas.map((area, index) => (
                    <Badge key={index} variant="outline">{area}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
} 