"use client"

import { useState } from "react"
import { format } from "date-fns"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  FileCheck, 
  Eye, 
  Check, 
  X, 
  Clock, 
  Filter,
  Search,
  ChevronDown,
  ThumbsUp,
  ThumbsDown 
} from "lucide-react"

const samplePRs = [
  {
    id: "PR-2024-0042",
    title: "IT Equipment for New Hires",
    requester: "Alex Morgan",
    department: "Information Technology",
    date: new Date(2024, 3, 15),
    amount: 4599.97,
    status: "pending",
    priority: "high",
    items: [
      { name: "Laptop - Dell XPS 15", quantity: 2, unitPrice: 1899.99, total: 3799.98 },
      { name: 'Monitor - LG 27" 4K', quantity: 2, unitPrice: 349.99, total: 699.98 },
    ],
    justification: "Equipment needed for two new developers starting next month.",
    approvalHistory: [
      {
        step: "Submission",
        status: "completed",
        user: "Alex Morgan",
        date: new Date(2024, 3, 15),
        comment: "Initial submission for new hire equipment"
      },
      {
        step: "Department Manager", 
        status: "current",
        user: "Jordan Lee",
        date: null,
        comment: null
      },
      {
        step: "Finance Review",
        status: "pending", 
        user: null,
        date: null,
        comment: null
      },
      {
        step: "Procurement",
        status: "pending",
        user: null, 
        date: null,
        comment: null
      }
    ]
  },
  {
    id: "PR-2024-0039",
    title: "Office Supplies Restock",
    requester: "Taylor Swift",
    department: "Administration",
    date: new Date(2024, 3, 14),
    amount: 1250.75,
    status: "pending",
    priority: "medium",
    items: [
      { name: "Copy Paper (Case)", quantity: 10, unitPrice: 45.99, total: 459.9 },
      { name: "Ink Cartridges", quantity: 15, unitPrice: 29.99, total: 449.85 },
    ],
    justification: "Quarterly office supply restock for all departments.",
    approvalHistory: [
      {
        step: "Submission",
        status: "completed",
        user: "Taylor Swift", 
        date: new Date(2024, 3, 14),
        comment: "Quarterly restock request"
      },
      {
        step: "Department Manager",
        status: "current",
        user: "Jordan Lee",
        date: null,
        comment: null
      },
      {
        step: "Finance Review", 
        status: "pending",
        user: null,
        date: null,
        comment: null
      },
      {
        step: "Procurement",
        status: "pending",
        user: null,
        date: null, 
        comment: null
      }
    ]
  },
  {
    id: "PR-2024-0037",
    title: "Marketing Campaign Materials",
    requester: "Jamie Rodriguez",
    department: "Marketing",
    date: new Date(2024, 3, 12),
    amount: 8750.0,
    status: "pending",
    priority: "high",
    items: [
      { name: "Promotional Brochures", quantity: 5000, unitPrice: 0.75, total: 3750.0 },
      { name: "Trade Show Booth", quantity: 1, unitPrice: 5000.0, total: 5000.0 },
    ],
    justification: "Materials needed for upcoming industry trade show.",
    approvalHistory: [
      {
        step: "Submission",
        status: "completed",
        user: "Jamie Rodriguez",
        date: new Date(2024, 3, 12), 
        comment: "Urgent - Trade show in 6 weeks"
      },
      {
        step: "Department Manager",
        status: "current", 
        user: "Jordan Lee",
        date: null,
        comment: null
      },
      {
        step: "Finance Review",
        status: "pending",
        user: null,
        date: null,
        comment: null
      },
      {
        step: "Procurement", 
        status: "pending",
        user: null,
        date: null,
        comment: null
      }
    ]
  }
]

export default function ApprovePurchaseRequisition() {
  const [selectedPR, setSelectedPR] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [approvalComment, setApprovalComment] = useState("")
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [approvalAction, setApprovalAction] = useState<"approve" | "reject" | null>(null)

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">High</Badge>
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">Medium</Badge>
      case "low":
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Low</Badge>
      default:
        return <Badge variant="outline">{priority}</Badge>
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">Pending</Badge>
      case "approved":
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Approved</Badge>
      case "rejected":
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Rejected</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const handleApproval = (action: "approve" | "reject") => {
    setApprovalAction(action)
    // Here you would submit the approval/rejection
    console.log(`${action} PR with comment:`, approvalComment)
    setApprovalComment("")
    setIsDrawerOpen(false)
    setSelectedPR(null)
  }

  // Filter PRs based on search and filters
  const filteredPRs = samplePRs.filter(pr => {
    const matchesSearch = pr.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pr.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pr.requester.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === "all" || pr.status === statusFilter
    const matchesPriority = priorityFilter === "all" || pr.priority === priorityFilter
    const matchesDepartment = departmentFilter === "all" || pr.department === departmentFilter
    
    return matchesSearch && matchesStatus && matchesPriority && matchesDepartment
  })

  // Get unique departments for filter dropdown
  const departments = [...new Set(samplePRs.map(pr => pr.department))]

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Approve Purchase Requisitions</h1>
        <p className="text-muted-foreground">
          Review and approve pending purchase requisitions from your team
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search PRs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Priority</Label>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Department</Label>
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Departments" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {departments.map(dept => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* PR List */}
      <Card>
        <CardHeader>
          <CardTitle>Pending Purchase Requisitions ({filteredPRs.length})</CardTitle>
          <CardDescription>Click on a PR or the eye icon to view details</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>PR ID</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Requester</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPRs.map((pr) => (
                <TableRow 
                  key={pr.id} 
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => {
                    setSelectedPR(pr)
                    setIsDrawerOpen(true)
                  }}
                >
                  <TableCell className="font-medium">{pr.id}</TableCell>
                  <TableCell>{pr.title}</TableCell>
                  <TableCell>{pr.requester}</TableCell>
                  <TableCell>{pr.department}</TableCell>
                  <TableCell>{format(pr.date, "MMM d, yyyy")}</TableCell>
                  <TableCell>₹{pr.amount.toLocaleString()}</TableCell>
                  <TableCell>{getPriorityBadge(pr.priority)}</TableCell>
                  <TableCell>{getStatusBadge(pr.status)}</TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedPR(pr)
                        setIsDrawerOpen(true)
                      }}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* PR Details Sheet (Right Panel) */}
      <Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
        <SheetContent className="w-full max-w-3xl p-0 overflow-hidden">
          {selectedPR && (
            <div className="flex flex-col h-full">
              <SheetHeader className="p-6 border-b">
                <div className="flex items-center justify-between">
                  <SheetTitle>{selectedPR.title}</SheetTitle>
                  <div className="flex items-center gap-2">
                    {getPriorityBadge(selectedPR.priority)}
                    {getStatusBadge(selectedPR.status)}
                  </div>
                </div>
                <SheetDescription>
                  {selectedPR.id} • Requested by {selectedPR.requester} • {format(selectedPR.date, "MMM d, yyyy")}
                </SheetDescription>
              </SheetHeader>

              <div className="flex-1 overflow-auto">
                <Tabs defaultValue="details" className="w-full">
                  <div className="px-6 pt-4">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="details">Details</TabsTrigger>
                      <TabsTrigger value="items">Line Items</TabsTrigger>
                      <TabsTrigger value="history">Approval History</TabsTrigger>
                    </TabsList>
                  </div>

                  <TabsContent value="details" className="p-6 space-y-6">
                    <div>
                      <h3 className="text-sm font-medium text-gray-500">Department</h3>
                      <p className="text-base">{selectedPR.department}</p>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-500">Business Justification</h3>
                      <p className="text-base">{selectedPR.justification}</p>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-500">Total Amount</h3>
                      <p className="text-lg font-bold">₹{selectedPR.amount.toLocaleString()}</p>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-sm font-medium text-gray-500">Approval Actions</h3>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="comment">Comments (Optional)</Label>
                          <Textarea
                            id="comment"
                            placeholder="Add your comments..."
                            value={approvalComment}
                            onChange={(e) => setApprovalComment(e.target.value)}
                            rows={3}
                          />
                        </div>
                        <div className="flex gap-4">
                          <Button 
                            className="flex-1 bg-green-600 hover:bg-green-700"
                            onClick={() => handleApproval("approve")}
                          >
                            <ThumbsUp className="h-4 w-4 mr-2" />
                            Approve
                          </Button>
                          <Button 
                            variant="outline" 
                            className="flex-1 border-red-600 text-red-600 hover:bg-red-50"
                            onClick={() => handleApproval("reject")}
                          >
                            <ThumbsDown className="h-4 w-4 mr-2" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="items" className="p-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Line Items</h3>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Item</TableHead>
                            <TableHead>Quantity</TableHead>
                            <TableHead>Unit Price</TableHead>
                            <TableHead>Total</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {selectedPR.items.map((item: any, index: number) => (
                            <TableRow key={index}>
                              <TableCell>{item.name}</TableCell>
                              <TableCell>{item.quantity}</TableCell>
                              <TableCell>₹{item.unitPrice.toLocaleString()}</TableCell>
                              <TableCell>₹{item.total.toLocaleString()}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                      <div className="flex justify-end mt-4 p-4 bg-gray-50 rounded">
                        <div className="text-lg font-bold">
                          Total: ₹{selectedPR.amount.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="history" className="p-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium">Approval History</h3>
                      <div className="space-y-6">
                        {selectedPR.approvalHistory?.map((step: any, index: number) => (
                          <div key={index} className="flex gap-4">
                            <div className="flex flex-col items-center">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                step.status === 'completed' 
                                  ? 'bg-green-500' 
                                  : step.status === 'current'
                                  ? 'bg-blue-500'
                                  : 'bg-gray-300'
                              }`}>
                                {step.status === 'completed' ? (
                                  <span className="text-white text-xs">✓</span>
                                ) : step.status === 'current' ? (
                                  <Clock className="h-4 w-4 text-white" />
                                ) : (
                                  <span className="text-gray-600 text-xs">{index + 1}</span>
                                )}
                              </div>
                              {index < selectedPR.approvalHistory.length - 1 && (
                                <div className="w-0.5 h-8 bg-gray-200 mt-2"></div>
                              )}
                            </div>
                            <div className="flex-1 pb-8">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className={`font-medium ${
                                  step.status === 'completed' || step.status === 'current'
                                    ? 'text-gray-900'
                                    : 'text-gray-500'
                                }`}>
                                  {step.step}
                                </h4>
                                {step.status === 'current' && (
                                  <Badge className="bg-blue-100 text-blue-700">Current</Badge>
                                )}
                                {step.status === 'completed' && (
                                  <Badge className="bg-green-100 text-green-700">Completed</Badge>
                                )}
                              </div>
                              {step.user && (
                                <p className="text-sm text-gray-600 mb-1">{step.user}</p>
                              )}
                              {step.date && (
                                <p className="text-xs text-gray-500 mb-2">
                                  {format(step.date, "MMM d, yyyy 'at' h:mm a")}
                                </p>
                              )}
                              {step.comment && (
                                <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded border-l-2 border-gray-300">
                                  {step.comment}
                                </p>
                              )}
                              {step.status === 'current' && !step.user && (
                                <p className="text-sm text-gray-500 italic">Awaiting approval</p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
} 