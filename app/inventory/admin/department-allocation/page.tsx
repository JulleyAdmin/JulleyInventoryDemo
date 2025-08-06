"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useToast } from "@/components/ui/use-toast"
import { Plus, Download, Search, Edit, Trash2, AlertTriangle, TrendingUp, Users, Package, Check, X } from "lucide-react"
import { 
  mockDepartmentAllocations, 
  departments, 
  availableItems, 
  getAllocationsByDepartment,
  getAllocationsByStatus,
  getHighConsumptionAllocations,
  isDuplicateAllocation,
  type DepartmentAllocation 
} from "@/data/department-allocation-data"

export default function DepartmentAllocationPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [itemFilter, setItemFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [editingRowId, setEditingRowId] = useState<string | null>(null)
  const [editFormData, setEditFormData] = useState<Partial<DepartmentAllocation>>({})
  const [allocations, setAllocations] = useState(mockDepartmentAllocations)
  const { toast } = useToast()

  // Filter allocations based on search and filters
  const filteredAllocations = allocations.filter(allocation => {
    const matchesSearch = allocation.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         allocation.product_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         allocation.department.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = !departmentFilter || departmentFilter === "all" || allocation.department === departmentFilter
    const matchesItem = !itemFilter || itemFilter === "all" || allocation.product_id === itemFilter
    const matchesStatus = !statusFilter || statusFilter === "all" || allocation.status === statusFilter
    
    return matchesSearch && matchesDepartment && matchesItem && matchesStatus
  })

  // Calculate statistics
  const stats = {
    totalAllocations: allocations.length,
    exceededAllocations: allocations.filter(a => a.status === "Exceeded").length,
    highConsumption: getHighConsumptionAllocations().length,
    activeDepartments: new Set(allocations.filter(a => a.status === "Active").map(a => a.department)).size
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      "Active": "default",
      "Inactive": "secondary", 
      "Suspended": "destructive",
      "Exceeded": "destructive"
    } as const
    return <Badge variant={variants[status as keyof typeof variants] || "default"}>{status}</Badge>
  }

  const getConsumptionIndicator = (consumed: number, allocated: number) => {
    const percentage = (consumed / allocated) * 100
    if (percentage >= 100) {
      return <Badge variant="destructive" className="text-xs">Exceeded</Badge>
    } else if (percentage >= 90) {
      return <Badge variant="destructive" className="text-xs bg-orange-100 text-orange-800 hover:bg-orange-200">High</Badge>
    } else if (percentage >= 75) {
      return <Badge variant="secondary" className="text-xs bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Medium</Badge>
    }
    return <Badge variant="outline" className="text-xs">Normal</Badge>
  }

  const handleExport = (format: "csv" | "excel") => {
    toast({
      title: "Export Started",
      description: `Exporting department allocations as ${format.toUpperCase()}...`,
    })
  }

  const handleDeleteAllocation = (id: string) => {
    setAllocations(prev => prev.filter(a => a.allocation_id !== id))
    toast({
      title: "Allocation Deleted",
      description: "Department allocation has been successfully deleted.",
    })
  }

  const handleStartEdit = (allocation: DepartmentAllocation) => {
    setEditingRowId(allocation.allocation_id)
    setEditFormData({
      department: allocation.department,
      product_id: allocation.product_id,
      monthly_allocation: allocation.monthly_allocation,
      status: allocation.status,
      notes: allocation.notes
    })
  }

  const handleCancelEdit = () => {
    setEditingRowId(null)
    setEditFormData({})
  }

  const handleSaveEdit = () => {
    if (!editingRowId) return

    // Validate form data
    if (!editFormData.department || !editFormData.product_id || !editFormData.monthly_allocation || editFormData.monthly_allocation <= 0) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields with valid values.",
        variant: "destructive"
      })
      return
    }

    // Check for duplicates (excluding current allocation)
    if (isDuplicateAllocation(editFormData.department, editFormData.product_id, "2024-01", editingRowId)) {
      toast({
        title: "Duplicate Error",
        description: "This department-item combination already exists.",
        variant: "destructive"
      })
      return
    }

    // Update allocation
    setAllocations(prev => prev.map(allocation => {
      if (allocation.allocation_id === editingRowId) {
        const selectedItem = availableItems.find(item => item.id === editFormData.product_id)
        return {
          ...allocation,
          department: editFormData.department!,
          product_id: editFormData.product_id!,
          product_name: selectedItem?.name || allocation.product_name,
          product_code: selectedItem?.code || allocation.product_code,
          uom: selectedItem?.uom || allocation.uom,
          monthly_allocation: editFormData.monthly_allocation!,
          status: editFormData.status as DepartmentAllocation["status"],
          notes: editFormData.notes || null,
          updated_at: new Date().toISOString()
        }
      }
      return allocation
    }))

    toast({
      title: "Allocation Updated",
      description: "Department allocation has been successfully updated.",
    })

    handleCancelEdit()
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Department-wise Item Allocation</h1>
          <p className="text-muted-foreground">
            Manage monthly inventory limits and track consumption across departments
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => handleExport("csv")}>
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleExport("excel")}>
            <Download className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
          <Button onClick={() => {
            toast({
              title: "Add New Allocation",
              description: "Add allocation feature will be available soon.",
            })
          }}>
            <Plus className="h-4 w-4 mr-2" />
            Add Allocation
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Allocations</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalAllocations}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Exceeded Allocations</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{stats.exceededAllocations}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Consumption</CardTitle>
            <TrendingUp className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-500">{stats.highConsumption}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Departments</CardTitle>
            <Users className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-500">{stats.activeDepartments}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>Filter allocations by department, item, or status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-5">
            <div className="space-y-2">
              <Label htmlFor="search">Search</Label>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search items, codes, departments..."
                  className="pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="department">Department</Label>
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger id="department">
                  <SelectValue placeholder="All Departments" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {departments.map((dept) => (
                    <SelectItem key={dept.id} value={dept.id}>
                      {dept.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="item">Item</Label>
              <Select value={itemFilter} onValueChange={setItemFilter}>
                <SelectTrigger id="item">
                  <SelectValue placeholder="All Items" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Items</SelectItem>
                  {availableItems.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.code} - {item.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger id="status">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                  <SelectItem value="Suspended">Suspended</SelectItem>
                  <SelectItem value="Exceeded">Exceeded</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm("")
                  setDepartmentFilter("all")
                  setItemFilter("all")
                  setStatusFilter("all")
                }}
                className="w-full"
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Allocation Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Department Allocations</CardTitle>
              <CardDescription>
                Showing {filteredAllocations.length} of {allocations.length} allocations
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Department</TableHead>
                  <TableHead>Item</TableHead>
                  <TableHead>UOM</TableHead>
                  <TableHead className="text-right">Monthly Allocation</TableHead>
                  <TableHead className="text-right">Consumed</TableHead>
                  <TableHead>Usage</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAllocations.map((allocation) => {
                  const consumptionPercentage = Math.round((allocation.consumed_quantity / allocation.monthly_allocation) * 100)
                  const isEditing = editingRowId === allocation.allocation_id
                  
                  return (
                    <TableRow key={allocation.allocation_id} className={isEditing ? "bg-muted/50" : ""}>
                      {/* Department */}
                      <TableCell className="font-medium">
                        {isEditing ? (
                          <Select 
                            value={editFormData.department} 
                            onValueChange={(value) => setEditFormData(prev => ({ ...prev, department: value }))}
                          >
                            <SelectTrigger className="h-8 w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {departments.map((dept) => (
                                <SelectItem key={dept.id} value={dept.id}>
                                  {dept.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : (
                          allocation.department
                        )}
                      </TableCell>
                      
                      {/* Item */}
                      <TableCell>
                        {isEditing ? (
                          <Select 
                            value={editFormData.product_id} 
                            onValueChange={(value) => setEditFormData(prev => ({ ...prev, product_id: value }))}
                          >
                            <SelectTrigger className="h-8 w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {availableItems.map((item) => (
                                <SelectItem key={item.id} value={item.id}>
                                  {item.code} - {item.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : (
                          <div>
                            <div className="font-medium">{allocation.product_code}</div>
                            <div className="text-sm text-muted-foreground">{allocation.product_name}</div>
                          </div>
                        )}
                      </TableCell>
                      
                      {/* UOM */}
                      <TableCell>{allocation.uom}</TableCell>
                      
                      {/* Monthly Allocation */}
                      <TableCell className="text-right">
                        {isEditing ? (
                          <Input
                            type="number"
                            value={editFormData.monthly_allocation || ""}
                            onChange={(e) => setEditFormData(prev => ({ ...prev, monthly_allocation: parseInt(e.target.value) || 0 }))}
                            className="h-8 w-24 text-right"
                          />
                        ) : (
                          allocation.monthly_allocation.toLocaleString()
                        )}
                      </TableCell>
                      
                      {/* Consumed (not editable) */}
                      <TableCell className="text-right">{allocation.consumed_quantity.toLocaleString()}</TableCell>
                      
                      {/* Usage */}
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{consumptionPercentage}%</span>
                          {getConsumptionIndicator(allocation.consumed_quantity, allocation.monthly_allocation)}
                        </div>
                      </TableCell>
                      
                      {/* Status */}
                      <TableCell>
                        {isEditing ? (
                          <Select 
                            value={editFormData.status} 
                            onValueChange={(value) => setEditFormData(prev => ({ ...prev, status: value as DepartmentAllocation["status"] }))}
                          >
                            <SelectTrigger className="h-8 w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Active">Active</SelectItem>
                              <SelectItem value="Inactive">Inactive</SelectItem>
                              <SelectItem value="Suspended">Suspended</SelectItem>
                            </SelectContent>
                          </Select>
                        ) : (
                          getStatusBadge(allocation.status)
                        )}
                      </TableCell>
                      
                      {/* Actions */}
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          {isEditing ? (
                            <>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={handleSaveEdit}
                                className="text-green-600 hover:text-green-700"
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={handleCancelEdit}
                                className="text-gray-600 hover:text-gray-700"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </>
                          ) : (
                            <>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleStartEdit(allocation)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDeleteAllocation(allocation.allocation_id)}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}