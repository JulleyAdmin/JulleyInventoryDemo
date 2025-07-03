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
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { 
  Settings, 
  Plus, 
  Edit, 
  Trash2,
  Users,
  Truck,
  MapPin,
  Clock,
  Shield
} from "lucide-react"
import { 
  sampleVehicleTypes, 
  sampleVisitPurposes, 
  sampleGuards, 
  sampleGateLocations,
  type VehicleType,
  type VisitPurpose,
  type Guard,
  type GateLocation
} from "@/data/gate-management-data"
import { useToast } from "@/hooks/use-toast"

export default function GateAdminConfigPage() {
  const { toast } = useToast()
  const [vehicleTypes, setVehicleTypes] = useState<VehicleType[]>(sampleVehicleTypes)
  const [visitPurposes, setVisitPurposes] = useState<VisitPurpose[]>(sampleVisitPurposes)
  const [guards, setGuards] = useState<Guard[]>(sampleGuards)
  const [gateLocations, setGateLocations] = useState<GateLocation[]>(sampleGateLocations)
  
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("vehicles")
  const [editingItem, setEditingItem] = useState<any>(null)

  const [newVehicleType, setNewVehicleType] = useState<Partial<VehicleType>>({
    name: "",
    category: "Medium",
    maxCapacity: 0,
    requiresSpecialPermit: false,
    parkingArea: ""
  })

  const [newVisitPurpose, setNewVisitPurpose] = useState<Partial<VisitPurpose>>({
    name: "",
    category: "Business",
    approvalRequired: false,
    maxDuration: 8,
    allowedAreas: []
  })

  const [newGuard, setNewGuard] = useState<Partial<Guard>>({
    name: "",
    contactNo: "",
    shift: "Morning",
    gateLocation: "",
    permissions: []
  })

  const [newGateLocation, setNewGateLocation] = useState<Partial<GateLocation>>({
    name: "",
    type: "Main Gate",
    operatingHours: { start: "06:00", end: "22:00" },
    guards: [],
    facilities: []
  })

  const handleAddVehicleType = () => {
    const vehicleType: VehicleType = {
      id: `VT-${String(vehicleTypes.length + 1).padStart(3, '0')}`,
      ...newVehicleType as VehicleType
    }
    setVehicleTypes([...vehicleTypes, vehicleType])
    setIsAddDialogOpen(false)
    setNewVehicleType({
      name: "",
      category: "Medium",
      maxCapacity: 0,
      requiresSpecialPermit: false,
      parkingArea: ""
    })
    toast({
      title: "Vehicle Type Added",
      description: `${vehicleType.name} has been added successfully.`,
    })
  }

  const handleAddVisitPurpose = () => {
    const visitPurpose: VisitPurpose = {
      id: `VP-${String(visitPurposes.length + 1).padStart(3, '0')}`,
      ...newVisitPurpose as VisitPurpose
    }
    setVisitPurposes([...visitPurposes, visitPurpose])
    setIsAddDialogOpen(false)
    setNewVisitPurpose({
      name: "",
      category: "Business",
      approvalRequired: false,
      maxDuration: 8,
      allowedAreas: []
    })
    toast({
      title: "Visit Purpose Added",
      description: `${visitPurpose.name} has been added successfully.`,
    })
  }

  const handleAddGuard = () => {
    const guard: Guard = {
      id: `GRD-${String(guards.length + 1).padStart(3, '0')}`,
      ...newGuard as Guard
    }
    setGuards([...guards, guard])
    setIsAddDialogOpen(false)
    setNewGuard({
      name: "",
      contactNo: "",
      shift: "Morning",
      gateLocation: "",
      permissions: []
    })
    toast({
      title: "Guard Added",
      description: `${guard.name} has been added successfully.`,
    })
  }

  const handleAddGateLocation = () => {
    const gateLocation: GateLocation = {
      id: `GL-${String(gateLocations.length + 1).padStart(3, '0')}`,
      ...newGateLocation as GateLocation
    }
    setGateLocations([...gateLocations, gateLocation])
    setIsAddDialogOpen(false)
    setNewGateLocation({
      name: "",
      type: "Main Gate",
      operatingHours: { start: "06:00", end: "22:00" },
      guards: [],
      facilities: []
    })
    toast({
      title: "Gate Location Added",
      description: `${gateLocation.name} has been added successfully.`,
    })
  }

  const getCategoryBadge = (category: string) => {
    const colors = {
      "Heavy": "bg-red-100 text-red-800",
      "Medium": "bg-blue-100 text-blue-800",
      "Light": "bg-green-100 text-green-800",
      "Two Wheeler": "bg-gray-100 text-gray-800",
      "Business": "bg-blue-100 text-blue-800",
      "Maintenance": "bg-orange-100 text-orange-800",
      "Delivery": "bg-green-100 text-green-800",
      "Official": "bg-purple-100 text-purple-800",
      "Personal": "bg-gray-100 text-gray-800"
    }
    return <Badge variant="outline" className={colors[category as keyof typeof colors]}>{category}</Badge>
  }

  const getShiftBadge = (shift: string) => {
    const colors = {
      "Morning": "bg-yellow-100 text-yellow-800",
      "Afternoon": "bg-orange-100 text-orange-800",
      "Night": "bg-blue-100 text-blue-800"
    }
    return <Badge variant="outline" className={colors[shift as keyof typeof colors]}>{shift}</Badge>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Gate Administration</h1>
          <p className="text-muted-foreground">
            Configure vehicle types, visit purposes, guards, and gate locations
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="vehicles" className="flex items-center gap-2">
            <Truck className="h-4 w-4" />
            Vehicle Types
          </TabsTrigger>
          <TabsTrigger value="purposes" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Visit Purposes
          </TabsTrigger>
          <TabsTrigger value="guards" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Guards
          </TabsTrigger>
          <TabsTrigger value="locations" className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Gate Locations
          </TabsTrigger>
        </TabsList>

        <TabsContent value="vehicles" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Vehicle Types</CardTitle>
                <Dialog open={isAddDialogOpen && activeTab === "vehicles"} onOpenChange={setIsAddDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Vehicle Type
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Vehicle Type</DialogTitle>
                      <DialogDescription>
                        Configure a new vehicle type with capacity and permit requirements
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="vehicleName">Vehicle Type Name</Label>
                        <Input
                          id="vehicleName"
                          value={newVehicleType.name}
                          onChange={(e) => setNewVehicleType(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="e.g., Heavy Truck"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Select value={newVehicleType.category} onValueChange={(value) => setNewVehicleType(prev => ({ ...prev, category: value as any }))}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Heavy">Heavy</SelectItem>
                            <SelectItem value="Medium">Medium</SelectItem>
                            <SelectItem value="Light">Light</SelectItem>
                            <SelectItem value="Two Wheeler">Two Wheeler</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="maxCapacity">Max Capacity (kg)</Label>
                        <Input
                          id="maxCapacity"
                          type="number"
                          value={newVehicleType.maxCapacity}
                          onChange={(e) => setNewVehicleType(prev => ({ ...prev, maxCapacity: parseInt(e.target.value) }))}
                          placeholder="25000"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="parkingArea">Parking Area</Label>
                        <Input
                          id="parkingArea"
                          value={newVehicleType.parkingArea}
                          onChange={(e) => setNewVehicleType(prev => ({ ...prev, parkingArea: e.target.value }))}
                          placeholder="Heavy Vehicle Zone"
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="requiresSpecialPermit"
                          checked={newVehicleType.requiresSpecialPermit}
                          onCheckedChange={(checked) => setNewVehicleType(prev => ({ ...prev, requiresSpecialPermit: checked as boolean }))}
                        />
                        <Label htmlFor="requiresSpecialPermit">Requires Special Permit</Label>
                      </div>
                    </div>
                    <div className="flex justify-end space-x-2 pt-4">
                      <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleAddVehicleType}>
                        Add Vehicle Type
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Max Capacity</TableHead>
                    <TableHead>Parking Area</TableHead>
                    <TableHead>Special Permit</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {vehicleTypes.map((vehicle) => (
                    <TableRow key={vehicle.id}>
                      <TableCell className="font-medium">{vehicle.name}</TableCell>
                      <TableCell>{getCategoryBadge(vehicle.category)}</TableCell>
                      <TableCell>{vehicle.maxCapacity?.toLocaleString()} kg</TableCell>
                      <TableCell>{vehicle.parkingArea}</TableCell>
                      <TableCell>
                        {vehicle.requiresSpecialPermit ? (
                          <Badge variant="secondary" className="bg-red-100 text-red-800">Required</Badge>
                        ) : (
                          <Badge variant="outline">Not Required</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="purposes" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Visit Purposes</CardTitle>
                <Dialog open={isAddDialogOpen && activeTab === "purposes"} onOpenChange={setIsAddDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Visit Purpose
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Visit Purpose</DialogTitle>
                      <DialogDescription>
                        Configure a new visit purpose with approval requirements and access areas
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="purposeName">Purpose Name</Label>
                        <Input
                          id="purposeName"
                          value={newVisitPurpose.name}
                          onChange={(e) => setNewVisitPurpose(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="e.g., Business Meeting"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="purposeCategory">Category</Label>
                        <Select value={newVisitPurpose.category} onValueChange={(value) => setNewVisitPurpose(prev => ({ ...prev, category: value as any }))}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Business">Business</SelectItem>
                            <SelectItem value="Maintenance">Maintenance</SelectItem>
                            <SelectItem value="Delivery">Delivery</SelectItem>
                            <SelectItem value="Official">Official</SelectItem>
                            <SelectItem value="Personal">Personal</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="maxDuration">Max Duration (hours)</Label>
                        <Input
                          id="maxDuration"
                          type="number"
                          value={newVisitPurpose.maxDuration}
                          onChange={(e) => setNewVisitPurpose(prev => ({ ...prev, maxDuration: parseInt(e.target.value) }))}
                          placeholder="8"
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="approvalRequired"
                          checked={newVisitPurpose.approvalRequired}
                          onCheckedChange={(checked) => setNewVisitPurpose(prev => ({ ...prev, approvalRequired: checked as boolean }))}
                        />
                        <Label htmlFor="approvalRequired">Approval Required</Label>
                      </div>
                    </div>
                    <div className="flex justify-end space-x-2 pt-4">
                      <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleAddVisitPurpose}>
                        Add Visit Purpose
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Max Duration</TableHead>
                    <TableHead>Approval Required</TableHead>
                    <TableHead>Allowed Areas</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visitPurposes.map((purpose) => (
                    <TableRow key={purpose.id}>
                      <TableCell className="font-medium">{purpose.name}</TableCell>
                      <TableCell>{getCategoryBadge(purpose.category)}</TableCell>
                      <TableCell>{purpose.maxDuration}h</TableCell>
                      <TableCell>
                        {purpose.approvalRequired ? (
                          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Required</Badge>
                        ) : (
                          <Badge variant="outline">Not Required</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {purpose.allowedAreas.slice(0, 2).map((area, index) => (
                            <Badge key={index} variant="outline" className="text-xs">{area}</Badge>
                          ))}
                          {purpose.allowedAreas.length > 2 && (
                            <Badge variant="outline" className="text-xs">+{purpose.allowedAreas.length - 2}</Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="guards" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Security Guards</CardTitle>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Guard
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Shift</TableHead>
                    <TableHead>Gate Location</TableHead>
                    <TableHead>Permissions</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {guards.map((guard) => (
                    <TableRow key={guard.id}>
                      <TableCell className="font-medium">{guard.name}</TableCell>
                      <TableCell>{guard.contactNo}</TableCell>
                      <TableCell>{getShiftBadge(guard.shift)}</TableCell>
                      <TableCell>{guard.gateLocation}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {guard.permissions.slice(0, 2).map((permission, index) => (
                            <Badge key={index} variant="outline" className="text-xs">{permission}</Badge>
                          ))}
                          {guard.permissions.length > 2 && (
                            <Badge variant="outline" className="text-xs">+{guard.permissions.length - 2}</Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="locations" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Gate Locations</CardTitle>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Location
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Operating Hours</TableHead>
                    <TableHead>Guards</TableHead>
                    <TableHead>Facilities</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {gateLocations.map((location) => (
                    <TableRow key={location.id}>
                      <TableCell className="font-medium">{location.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{location.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {location.operatingHours.start} - {location.operatingHours.end}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{location.guards.length} guards</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {location.facilities.slice(0, 2).map((facility, index) => (
                            <Badge key={index} variant="outline" className="text-xs">{facility}</Badge>
                          ))}
                          {location.facilities.length > 2 && (
                            <Badge variant="outline" className="text-xs">+{location.facilities.length - 2}</Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
} 