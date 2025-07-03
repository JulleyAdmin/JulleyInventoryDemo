"use client"

import { useState } from "react"
import { format } from "date-fns"
import {
  Info,
  Check,
  X,
  Cloud,
  Menu,
  Bell,
  Search,
  Settings,
  HelpCircle,
  ChevronRight,
  FileText,
  ShoppingCart,
  BarChart3,
  Users,
  Package,
  LogOut,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  Filter,
  Eye,
  MessageSquare,
  Clock,
  CheckCircle2,
  XCircle,
  ThumbsUp,
  ThumbsDown,
  MoreHorizontal,
  Volume2,
  Bot,
  FilePlus,
  FileCheck,
  Mic,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ThemeSelector } from "../create/theme-selector"
import { VoiceAssistant } from "../create/voice-assistant"
import { TourGuide } from "../create/tour-guide"
import { VoiceSummary } from "../create/voice-summary"
import { FeedbackModal } from "../create/feedback-modal"
import { toast } from "@/hooks/use-toast"
import { useTheme } from "../create/theme-provider"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import Link from "next/link"

// Sample PR data for the approval dashboard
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
      { id: 1, name: "Laptop - Dell XPS 15", quantity: 2, unitPrice: 1899.99, total: 3799.98 },
      { id: 2, name: 'Monitor - LG 27" 4K', quantity: 2, unitPrice: 349.99, total: 699.98 },
      { id: 3, name: "Docking Station", quantity: 2, unitPrice: 50.0, total: 100.0 },
    ],
    justification:
      "Equipment needed for two new developers starting next month. These are standard issue items per our onboarding policy.",
    approvalHistory: [
      {
        step: "Submission",
        status: "completed",
        user: "Alex Morgan",
        date: new Date(2024, 3, 15),
        comment: "Initial submission",
      },
      { step: "Department Manager", status: "current", user: "Jordan Lee", date: null, comment: null },
      { step: "Finance Review", status: "pending", user: null, date: null, comment: null },
      { step: "Procurement", status: "pending", user: null, date: null, comment: null },
    ],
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
      { id: 1, name: "Copy Paper (Case)", quantity: 10, unitPrice: 45.99, total: 459.9 },
      { id: 2, name: "Ink Cartridges", quantity: 15, unitPrice: 29.99, total: 449.85 },
      { id: 3, name: "Pens (Box)", quantity: 20, unitPrice: 12.5, total: 250.0 },
      { id: 4, name: "Notebooks", quantity: 30, unitPrice: 3.0, total: 90.0 },
    ],
    justification: "Quarterly office supply restock for all departments.",
    approvalHistory: [
      {
        step: "Submission",
        status: "completed",
        user: "Taylor Swift",
        date: new Date(2024, 3, 14),
        comment: "Quarterly restock",
      },
      { step: "Department Manager", status: "current", user: "Jordan Lee", date: null, comment: null },
      { step: "Finance Review", status: "pending", user: null, date: null, comment: null },
      { step: "Procurement", status: "pending", user: null, date: null, comment: null },
    ],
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
      { id: 1, name: "Promotional Brochures", quantity: 5000, unitPrice: 0.75, total: 3750.0 },
      { id: 2, name: "Trade Show Booth", quantity: 1, unitPrice: 5000.0, total: 5000.0 },
    ],
    justification: "Materials needed for upcoming industry trade show and Q2 marketing campaign.",
    approvalHistory: [
      {
        step: "Submission",
        status: "completed",
        user: "Jamie Rodriguez",
        date: new Date(2024, 3, 12),
        comment: "For Q2 campaign",
      },
      { step: "Department Manager", status: "current", user: "Jordan Lee", date: null, comment: null },
      { step: "Finance Review", status: "pending", user: null, date: null, comment: null },
      { step: "Procurement", status: "pending", user: null, date: null, comment: null },
    ],
  },
  {
    id: "PR-2024-0035",
    title: "Software Licenses",
    requester: "Chris Johnson",
    department: "Information Technology",
    date: new Date(2024, 3, 10),
    amount: 12000.0,
    status: "pending",
    priority: "medium",
    items: [
      { id: 1, name: "Adobe Creative Cloud (Annual)", quantity: 10, unitPrice: 599.88, total: 5998.8 },
      { id: 2, name: "Microsoft 365 Business (Annual)", quantity: 50, unitPrice: 120.0, total: 6000.0 },
    ],
    justification: "Annual renewal of software licenses for design team and company-wide Microsoft subscriptions.",
    approvalHistory: [
      {
        step: "Submission",
        status: "completed",
        user: "Chris Johnson",
        date: new Date(2024, 3, 10),
        comment: "Annual renewal",
      },
      { step: "Department Manager", status: "current", user: "Jordan Lee", date: null, comment: null },
      { step: "Finance Review", status: "pending", user: null, date: null, comment: null },
      { step: "Procurement", status: "pending", user: null, date: null, comment: null },
    ],
  },
  {
    id: "PR-2024-0032",
    title: "Conference Room Upgrade",
    requester: "Pat Wilson",
    department: "Facilities",
    date: new Date(2024, 3, 8),
    amount: 15750.0,
    status: "pending",
    priority: "low",
    items: [
      { id: 1, name: "Video Conferencing System", quantity: 1, unitPrice: 8500.0, total: 8500.0 },
      { id: 2, name: "Conference Table", quantity: 1, unitPrice: 4200.0, total: 4200.0 },
      { id: 3, name: "Office Chairs", quantity: 12, unitPrice: 250.0, total: 3000.0 },
      { id: 4, name: "Whiteboard", quantity: 1, unitPrice: 50.0, total: 50.0 },
    ],
    justification: "Upgrade for main conference room to support hybrid meetings and improve collaboration.",
    approvalHistory: [
      {
        step: "Submission",
        status: "completed",
        user: "Pat Wilson",
        date: new Date(2024, 3, 8),
        comment: "Main conference room upgrade",
      },
      { step: "Department Manager", status: "current", user: "Jordan Lee", date: null, comment: null },
      { step: "Finance Review", status: "pending", user: null, date: null, comment: null },
      { step: "Procurement", status: "pending", user: null, date: null, comment: null },
    ],
  },
]

export default function PRApprovalDashboard() {
  const [prs, setPrs] = useState(samplePRs)
  const [selectedPR, setSelectedPR] = useState<any>(null)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [voiceAssistantOpen, setVoiceAssistantOpen] = useState(false)
  const [tourOpen, setTourOpen] = useState(false)
  const [voiceSummaryOpen, setVoiceSummaryOpen] = useState(false)
  const [feedbackReportOpen, setFeedbackReportOpen] = useState(false)
  const [isTimelineOpen, setIsTimelineOpen] = useState(true)
  const [sortField, setSortField] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc")
  const [filterPriority, setFilterPriority] = useState<string | null>(null)
  const [filterDepartment, setFilterDepartment] = useState<string | null>(null)
  const [commentDialogOpen, setCommentDialogOpen] = useState(false)
  const [comment, setComment] = useState("")
  const [approvalAction, setApprovalAction] = useState<"approve" | "reject" | null>(null)
  const { theme } = useTheme()

  // Handle sorting
  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  // Apply sorting and filtering
  const filteredAndSortedPRs = [...prs]
    .filter((pr) => (filterPriority ? pr.priority === filterPriority : true))
    .filter((pr) => (filterDepartment ? pr.department === filterDepartment : true))
    .sort((a, b) => {
      if (!sortField) return 0

      let comparison = 0
      if (sortField === "date") {
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime()
      } else if (sortField === "amount") {
        comparison = a.amount - b.amount
      } else if (sortField === "id") {
        comparison = a.id.localeCompare(b.id)
      } else if (sortField === "requester") {
        comparison = a.requester.localeCompare(b.requester)
      } else if (sortField === "department") {
        comparison = a.department.localeCompare(b.department)
      } else if (sortField === "priority") {
        const priorityOrder = { high: 0, medium: 1, low: 2 }
        comparison =
          priorityOrder[a.priority as keyof typeof priorityOrder] -
          priorityOrder[b.priority as keyof typeof priorityOrder]
      }

      return sortDirection === "asc" ? comparison : -comparison
    })

  // Get unique departments for filtering
  const departments = Array.from(new Set(prs.map((pr) => pr.department)))

  // Handle PR approval or rejection
  const handleApprovalAction = (action: "approve" | "reject") => {
    setApprovalAction(action)
    setCommentDialogOpen(true)
  }

  // Submit approval or rejection with comment
  const submitApprovalAction = () => {
    if (!selectedPR || !approvalAction) return

    // Update the PR status
    const updatedPRs = prs.map((pr) => {
      if (pr.id === selectedPR.id) {
        // Find the current approval step
        const currentStepIndex = pr.approvalHistory.findIndex((step) => step.status === "current")
        if (currentStepIndex >= 0) {
          const updatedHistory = [...pr.approvalHistory]

          // Update the current step
          updatedHistory[currentStepIndex] = {
            ...updatedHistory[currentStepIndex],
            status: approvalAction === "approve" ? "approved" : "rejected",
            date: new Date(),
            comment: comment || (approvalAction === "approve" ? "Approved" : "Rejected"),
          }

          // If approved and there's a next step, make it current
          if (approvalAction === "approve" && currentStepIndex < updatedHistory.length - 1) {
            updatedHistory[currentStepIndex + 1] = {
              ...updatedHistory[currentStepIndex + 1],
              status: "current",
            }
          }

          return {
            ...pr,
            status:
              approvalAction === "approve"
                ? currentStepIndex < updatedHistory.length - 1
                  ? "pending"
                  : "approved"
                : "rejected",
            approvalHistory: updatedHistory,
          }
        }
      }
      return pr
    })

    setPrs(updatedPRs)
    setCommentDialogOpen(false)
    setComment("")

    // Show toast notification
    toast({
      title: approvalAction === "approve" ? "Purchase Requisition Approved" : "Purchase Requisition Rejected",
      description: `PR ${selectedPR.id} has been ${approvalAction === "approve" ? "approved" : "rejected"}.`,
    })

    // Close the drawer after a short delay
    setTimeout(() => {
      setIsDrawerOpen(false)
      setSelectedPR(null)
    }, 1000)
  }

  // Get priority badge
  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge className="bg-red-500">High</Badge>
      case "medium":
        return <Badge className="bg-yellow-500">Medium</Badge>
      case "low":
        return <Badge className="bg-green-500">Low</Badge>
      default:
        return <Badge className="bg-gray-500">Unknown</Badge>
    }
  }

  // Get status badge
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-500">Approved</Badge>
      case "rejected":
        return <Badge className="bg-red-500">Rejected</Badge>
      case "pending":
        return <Badge className="bg-yellow-500">Pending</Badge>
      default:
        return <Badge className="bg-gray-500">Unknown</Badge>
    }
  }

  return (
    <div className={`min-h-screen bg-gradient-to-b ${theme.bgGradient}`}>
      {/* Top Navigation Bar */}
      <header className={`w-full border-b ${theme.navBg} backdrop-blur-md sticky top-0 z-30`}>
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2 lg:gap-4">
            {/* Mobile Menu Trigger */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className={`h-5 w-5 ${theme.primaryText}`} />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className={theme.cardBg}>
                <div className="flex h-full flex-col">
                  <div className="flex items-center mb-8 mt-4">
                    <Cloud className={`h-6 w-6 mr-2 ${theme.primaryText}`} />
                    <h1 className={`text-xl font-bold ${theme.primaryText}`}>CloudERP</h1>
                  </div>

                  <nav className="flex-1 space-y-4">
                    {/* Workspace: Purchase Management */}
                    <div>
                      <div className="flex items-center px-2 py-1.5 mb-1">
                        <ShoppingCart className="h-4 w-4 mr-2 text-blue-500" />
                        <span className="text-sm font-medium text-blue-500">Purchase Management</span>
                      </div>

                      {/* Page Group: PR */}
                      <div className="pl-4 space-y-1 mb-2">
                        <div className="flex items-center px-2 py-1">
                          <FileText className="h-4 w-4 mr-2 text-gray-500" />
                          <span className="text-sm font-medium">PR</span>
                        </div>

                        {/* Pages */}
                        <div className="pl-4 space-y-1">
                          <Button variant="ghost" size="sm" className="w-full justify-start" asChild>
                            <Link href="/purchase-requisition/create">
                              <FilePlus className="h-4 w-4 mr-2" />
                              Create PR
                            </Link>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className={`w-full justify-start ${theme.secondaryButtonBg}`}
                            asChild
                          >
                            <Link href="/purchase-requisition/approve">
                              <FileCheck className="h-4 w-4 mr-2" />
                              Approve PR
                            </Link>
                          </Button>
                        </div>
                      </div>

                      {/* Page Group: PO */}
                      <div className="pl-4 space-y-1 mb-2">
                        <div className="flex items-center px-2 py-1">
                          <Package className="h-4 w-4 mr-2 text-gray-500" />
                          <span className="text-sm font-medium">PO</span>
                        </div>

                        {/* Pages */}
                        <div className="pl-4 space-y-1">
                          <Button variant="ghost" size="sm" className="w-full justify-start">
                            Create PO
                          </Button>
                          <Button variant="ghost" size="sm" className="w-full justify-start">
                            Manage PO
                          </Button>
                        </div>
                      </div>

                      {/* Page Group: Vendors */}
                      <div className="pl-4 space-y-1">
                        <div className="flex items-center px-2 py-1">
                          <Users className="h-4 w-4 mr-2 text-gray-500" />
                          <span className="text-sm font-medium">Vendors</span>
                        </div>
                      </div>
                    </div>

                    {/* Other Workspaces */}
                    <div>
                      <div className="flex items-center px-2 py-1.5 mb-1">
                        <BarChart3 className="h-4 w-4 mr-2 text-gray-500" />
                        <span className="text-sm font-medium">Reports</span>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center px-2 py-1.5 mb-1">
                        <Settings className="h-4 w-4 mr-2 text-gray-500" />
                        <span className="text-sm font-medium">Settings</span>
                      </div>
                    </div>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>

            {/* Logo */}
            <div className="flex items-center">
              <Cloud className={`h-6 w-6 mr-2 ${theme.primaryText}`} />
              <h1 className={`text-xl font-bold ${theme.primaryText} hidden md:block`}>CloudERP</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              <Button variant="ghost" className="text-sm">
                Dashboard
              </Button>
              <Button variant="ghost" className="text-sm">
                Documents
              </Button>
              <Button variant="ghost" className={`text-sm ${theme.accentBg} ${theme.accentText}`}>
                Procurement
              </Button>
              <Button variant="ghost" className="text-sm">
                Reports
              </Button>
              <Button variant="ghost" className="text-sm">
                Admin
              </Button>
            </nav>
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={() => setVoiceAssistantOpen(true)}>
                    <Mic className="h-5 w-5" />
                    <span className="sr-only">Voice Assistant</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Voice Assistant</TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={() => setVoiceSummaryOpen(true)}>
                    <Volume2 className="h-5 w-5" />
                    <span className="sr-only">Voice Summary</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Voice Summary</TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={() => setTourOpen(true)}>
                    <HelpCircle className="h-5 w-5" />
                    <span className="sr-only">Take a Tour</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Take a Tour</TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Bot className="h-5 w-5" />
                    <span className="sr-only">AI Assistant</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>AI Assistant</TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Search className={`h-5 w-5 ${theme.primaryText}`} />
              <span className="sr-only">Search</span>
            </Button>

            <Button variant="ghost" size="icon">
              <Bell className={`h-5 w-5 ${theme.primaryText}`} />
              <span className="sr-only">Notifications</span>
            </Button>

            <ThemeSelector />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <img
                    src="/placeholder.svg?height=32&width=32"
                    alt="User"
                    className="rounded-full w-8 h-8 object-cover"
                  />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className={theme.popoverBg}>
                <DropdownMenuLabel>Jordan Lee</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFeedbackReportOpen(true)}>
                  <MessageCircle className="mr-2 h-4 w-4" />
                  <span>Feedback</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <HelpCircle className="mr-2 h-4 w-4" />
                  <span>Help & Support</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation (Desktop) */}
        <aside className={`hidden lg:block w-64 border-r ${theme.navBg} min-h-[calc(100vh-4rem)] p-4`}>
          <nav className="space-y-4">
            {/* Workspace: Purchase Management */}
            <div>
              <div className={`flex items-center px-2 py-1.5 mb-1 rounded-md ${theme.accentBg}`}>
                <ShoppingCart className="h-4 w-4 mr-2 text-blue-600" />
                <span className="text-sm font-medium text-blue-600">Purchase Management</span>
              </div>

              {/* Page Group: PR */}
              <div className="pl-4 space-y-1 mb-2">
                <div className="flex items-center px-2 py-1">
                  <FileText className="h-4 w-4 mr-2 text-gray-500" />
                  <span className="text-sm font-medium">PR</span>
                </div>

                {/* Pages */}
                <div className="pl-4 space-y-1">
                  <Button variant="ghost" size="sm" className="w-full justify-start" asChild>
                    <Link href="/purchase-requisition/create">
                      <FilePlus className="h-4 w-4 mr-2" />
                      Create PR
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`w-full justify-start ${theme.secondaryButtonBg}`}
                    asChild
                  >
                    <Link href="/purchase-requisition/approve">
                      <FileCheck className="h-4 w-4 mr-2" />
                      Approve PR
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Page Group: PO */}
              <div className="pl-4 space-y-1 mb-2">
                <div className="flex items-center px-2 py-1">
                  <Package className="h-4 w-4 mr-2 text-gray-500" />
                  <span className="text-sm font-medium">PO</span>
                </div>

                {/* Pages */}
                <div className="pl-4 space-y-1">
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    Create PO
                  </Button>
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    Manage PO
                  </Button>
                </div>
              </div>

              {/* Page Group: Vendors */}
              <div className="pl-4 space-y-1">
                <div className="flex items-center px-2 py-1">
                  <Users className="h-4 w-4 mr-2 text-gray-500" />
                  <span className="text-sm font-medium">Vendors</span>
                </div>
              </div>
            </div>

            {/* Other Workspaces */}
            <div>
              <div className="flex items-center px-2 py-1.5 mb-1">
                <BarChart3 className="h-4 w-4 mr-2 text-gray-500" />
                <span className="text-sm font-medium">Reports</span>
              </div>
            </div>

            <div>
              <div className="flex items-center px-2 py-1.5 mb-1">
                <Settings className="h-4 w-4 mr-2 text-gray-500" />
                <span className="text-sm font-medium">Settings</span>
              </div>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="container mx-auto p-4 max-w-7xl">
            {/* Breadcrumbs */}
            <nav className="flex items-center text-sm mb-4">
              <Button variant="link" className={`p-0 ${theme.secondaryText}`}>
                Home
              </Button>
              <ChevronRight className={`h-4 w-4 mx-1 ${theme.secondaryText}`} />
              <Button variant="link" className={`p-0 ${theme.secondaryText}`}>
                Procurement
              </Button>
              <ChevronRight className={`h-4 w-4 mx-1 ${theme.secondaryText}`} />
              <Button variant="link" className={`p-0 ${theme.secondaryText}`}>
                Purchase Requisitions
              </Button>
              <ChevronRight className={`h-4 w-4 mx-1 ${theme.secondaryText}`} />
              <span className={theme.primaryText}>Approval Dashboard</span>
            </nav>

            {/* Page Header with Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className={`text-xl font-bold ${theme.primaryText}`}>PR Approval Dashboard</h2>
                <p className={`${theme.secondaryText}`}>Review and approve purchase requisitions</p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge
                  variant="outline"
                  className={`${theme.badgeBg} ${theme.badgeText} border-0 flex gap-1 items-center`}
                >
                  <Info className="h-3 w-3" />
                  <span>5 Pending Approvals</span>
                </Badge>
              </div>
            </div>

            {/* Filters and Actions */}
            <div className={`p-4 rounded-xl ${theme.cardBg} shadow-lg backdrop-blur-sm mb-6`}>
              <div className="flex flex-col md:flex-row gap-4 justify-between">
                <div className="flex flex-wrap gap-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Filter className="h-4 w-4" />
                        {filterPriority ? `Priority: ${filterPriority}` : "Filter by Priority"}
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => setFilterPriority(null)}>All Priorities</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setFilterPriority("high")}>High Priority</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setFilterPriority("medium")}>Medium Priority</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setFilterPriority("low")}>Low Priority</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Filter className="h-4 w-4" />
                        {filterDepartment ? `Dept: ${filterDepartment}` : "Filter by Department"}
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => setFilterDepartment(null)}>All Departments</DropdownMenuItem>
                      {departments.map((dept) => (
                        <DropdownMenuItem key={dept} onClick={() => setFilterDepartment(dept)}>
                          {dept}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="flex gap-2">
                  <Input
                    placeholder="Search requisitions..."
                    className={`w-full md:w-64 ${theme.inputBg} ${theme.inputText} border-0 focus-visible:ring-1 focus-visible:ring-offset-0 ${theme.inputRing}`}
                  />
                  <Button size="sm" className={theme.primaryButtonBg}>
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* PR Table */}
            <div className={`rounded-xl ${theme.cardBg} shadow-lg backdrop-blur-sm overflow-hidden`}>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[120px] cursor-pointer" onClick={() => handleSort("id")}>
                        <div className="flex items-center">
                          PR ID
                          {sortField === "id" &&
                            (sortDirection === "asc" ? (
                              <ChevronUp className="ml-1 h-4 w-4" />
                            ) : (
                              <ChevronDown className="ml-1 h-4 w-4" />
                            ))}
                        </div>
                      </TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleSort("requester")}>
                        <div className="flex items-center">
                          Requester
                          {sortField === "requester" &&
                            (sortDirection === "asc" ? (
                              <ChevronUp className="ml-1 h-4 w-4" />
                            ) : (
                              <ChevronDown className="ml-1 h-4 w-4" />
                            ))}
                        </div>
                      </TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleSort("department")}>
                        <div className="flex items-center">
                          Department
                          {sortField === "department" &&
                            (sortDirection === "asc" ? (
                              <ChevronUp className="ml-1 h-4 w-4" />
                            ) : (
                              <ChevronDown className="ml-1 h-4 w-4" />
                            ))}
                        </div>
                      </TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleSort("date")}>
                        <div className="flex items-center">
                          Date
                          {sortField === "date" &&
                            (sortDirection === "asc" ? (
                              <ChevronUp className="ml-1 h-4 w-4" />
                            ) : (
                              <ChevronDown className="ml-1 h-4 w-4" />
                            ))}
                        </div>
                      </TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleSort("amount")}>
                        <div className="flex items-center">
                          Amount
                          {sortField === "amount" &&
                            (sortDirection === "asc" ? (
                              <ChevronUp className="ml-1 h-4 w-4" />
                            ) : (
                              <ChevronDown className="ml-1 h-4 w-4" />
                            ))}
                        </div>
                      </TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleSort("priority")}>
                        <div className="flex items-center">
                          Priority
                          {sortField === "priority" &&
                            (sortDirection === "asc" ? (
                              <ChevronUp className="ml-1 h-4 w-4" />
                            ) : (
                              <ChevronDown className="ml-1 h-4 w-4" />
                            ))}
                        </div>
                      </TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAndSortedPRs.map((pr) => (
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
                        <TableCell>${pr.amount.toFixed(2)}</TableCell>
                        <TableCell>{getPriorityBadge(pr.priority)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={(e) => {
                                e.stopPropagation()
                                setSelectedPR(pr)
                                setIsDrawerOpen(true)
                              }}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setSelectedPR(pr)
                                    setApprovalAction("approve")
                                    setCommentDialogOpen(true)
                                  }}
                                >
                                  <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />
                                  <span>Approve</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setSelectedPR(pr)
                                    setApprovalAction("reject")
                                    setCommentDialogOpen(true)
                                  }}
                                >
                                  <XCircle className="mr-2 h-4 w-4 text-red-500" />
                                  <span>Reject</span>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                  <MessageSquare className="mr-2 h-4 w-4" />
                                  <span>Add Comment</span>
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* PR Preview Drawer */}
      <Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
        <SheetContent className={`${theme.cardBg} w-full max-w-3xl p-0 overflow-hidden`}>
          {selectedPR && (
            <div className="flex flex-col h-full">
              <SheetHeader className="p-6 border-b">
                <div className="flex items-center justify-between">
                  <SheetTitle className={theme.primaryText}>{selectedPR.title}</SheetTitle>
                  <div className="flex items-center gap-2">
                    {getPriorityBadge(selectedPR.priority)}
                    {getStatusBadge(selectedPR.status)}
                  </div>
                </div>
                <SheetDescription className={theme.secondaryText}>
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

                  <TabsContent value="details" className="p-6">
                    <div className="space-y-6">
                      <div>
                        <h3 className={`text-sm font-medium ${theme.secondaryText}`}>Department</h3>
                        <p className={theme.primaryText}>{selectedPR.department}</p>
                      </div>

                      <div>
                        <h3 className={`text-sm font-medium ${theme.secondaryText}`}>Reason Code</h3>
                        <p className={theme.primaryText}>{selectedPR.justification}</p>
                      </div>

                      <div>
                        <h3 className={`text-sm font-medium ${theme.secondaryText}`}>Total Amount</h3>
                        <p className={`text-lg font-bold ${theme.primaryText}`}>${selectedPR.amount.toFixed(2)}</p>
                      </div>

                      <Card className={theme.innerCardBg}>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">Requester Information</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center gap-4">
                            <Avatar>
                              <AvatarImage src="/placeholder.svg?height=40&width=40" />
                              <AvatarFallback>
                                {selectedPR.requester
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className={`font-medium ${theme.primaryText}`}>{selectedPR.requester}</p>
                              <p className={`text-sm ${theme.secondaryText}`}>{selectedPR.department}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="items" className="p-6">
                    <div className="space-y-4">
                      <h3 className={`font-medium ${theme.primaryText}`}>Line Items</h3>
                      <div className={`rounded-lg border overflow-hidden ${theme.innerCardBg}`}>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Item</TableHead>
                              <TableHead className="text-right">Quantity</TableHead>
                              <TableHead className="text-right">Unit Price</TableHead>
                              <TableHead className="text-right">Total</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {selectedPR.items.map((item) => (
                              <TableRow key={item.id}>
                                <TableCell>{item.name}</TableCell>
                                <TableCell className="text-right">{item.quantity}</TableCell>
                                <TableCell className="text-right">${item.unitPrice.toFixed(2)}</TableCell>
                                <TableCell className="text-right font-medium">${item.total.toFixed(2)}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>

                      <div className="flex flex-col gap-2 pt-4">
                        <div className="flex justify-between">
                          <span className={theme.secondaryText}>Subtotal</span>
                          <span className={theme.primaryText}>${selectedPR.amount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className={theme.secondaryText}>Estimated Tax (7%)</span>
                          <span className={theme.primaryText}>${(selectedPR.amount * 0.07).toFixed(2)}</span>
                        </div>
                        <Separator className="my-2" />
                        <div className="flex justify-between font-bold">
                          <span className={theme.primaryText}>Total</span>
                          <span className={`text-lg ${theme.primaryText}`}>
                            ${(selectedPR.amount * 1.07).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="history" className="p-6">
                    <div className="space-y-6">
                      <h3 className={`font-medium ${theme.primaryText}`}>Approval Timeline</h3>

                      <div className="space-y-4">
                        {selectedPR.approvalHistory.map((step, index) => (
                          <div key={index} className="flex gap-4">
                            <div className="flex flex-col items-center">
                              <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                  step.status === "completed" || step.status === "approved"
                                    ? "bg-green-500"
                                    : step.status === "current"
                                      ? "bg-blue-500"
                                      : step.status === "rejected"
                                        ? "bg-red-500"
                                        : "bg-gray-300"
                                }`}
                              >
                                {step.status === "completed" || step.status === "approved" ? (
                                  <Check className="h-4 w-4 text-white" />
                                ) : step.status === "rejected" ? (
                                  <X className="h-4 w-4 text-white" />
                                ) : step.status === "current" ? (
                                  <Clock className="h-4 w-4 text-white" />
                                ) : (
                                  <span className="text-white text-xs">{index + 1}</span>
                                )}
                              </div>
                              {index < selectedPR.approvalHistory.length - 1 && (
                                <div className="w-0.5 h-12 bg-gray-200"></div>
                              )}
                            </div>

                            <div className="flex-1 pb-6">
                              <h4 className={`font-medium ${theme.primaryText}`}>{step.step}</h4>
                              {step.user && (
                                <p className={`text-sm ${theme.secondaryText}`}>
                                  {step.user} {step.date && `• ${format(step.date, "MMM d, yyyy")}`}
                                </p>
                              )}
                              {step.comment && (
                                <p className={`mt-1 text-sm ${theme.secondaryText} bg-muted/30 p-2 rounded-md`}>
                                  "{step.comment}"
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              <SheetFooter className="p-6 border-t">
                <div className="flex justify-between w-full">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSelectedPR(null)
                      setIsDrawerOpen(false)
                    }}
                  >
                    Close
                  </Button>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="gap-2 border-red-500 text-red-500 hover:bg-red-50"
                      onClick={() => handleApprovalAction("reject")}
                    >
                      <ThumbsDown className="h-4 w-4" />
                      Reject
                    </Button>
                    <Button
                      className="gap-2 bg-green-600 hover:bg-green-700"
                      onClick={() => handleApprovalAction("approve")}
                    >
                      <ThumbsUp className="h-4 w-4" />
                      Approve
                    </Button>
                  </div>
                </div>
              </SheetFooter>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Comment Dialog */}
      <Dialog open={commentDialogOpen} onOpenChange={setCommentDialogOpen}>
        <DialogContent className={theme.cardBg}>
          <DialogHeader>
            <DialogTitle>
              {approvalAction === "approve" ? "Approve Purchase Requisition" : "Reject Purchase Requisition"}
            </DialogTitle>
            <DialogDescription>
              {approvalAction === "approve"
                ? "Add an optional comment to your approval."
                : "Please provide a reason for rejecting this purchase requisition."}
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            <Label htmlFor="comment" className={theme.labelText}>
              Comment {approvalAction === "reject" && <span className="text-red-500">*</span>}
            </Label>
            <Textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={
                approvalAction === "approve"
                  ? "Optional approval comment..."
                  : "Please explain why you're rejecting this requisition..."
              }
              className={`min-h-[100px] ${theme.inputBg} ${theme.inputText} mt-2 border-0 focus-visible:ring-1 ${theme.inputRing}`}
            />
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setCommentDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={submitApprovalAction}
              disabled={approvalAction === "reject" && !comment.trim()}
              className={
                approvalAction === "approve" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"
              }
            >
              {approvalAction === "approve" ? "Confirm Approval" : "Confirm Rejection"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Voice Assistant Modal */}
      {voiceAssistantOpen && <VoiceAssistant onClose={() => setVoiceAssistantOpen(false)} />}

      {/* Tour Guide */}
      {tourOpen && <TourGuide onClose={() => setTourOpen(false)} />}

      {/* Voice Summary Modal */}
      {voiceSummaryOpen && (
        <VoiceSummary
          onClose={() => setVoiceSummaryOpen(false)}
          prData={
            selectedPR
              ? {
                  id: selectedPR.id,
                  department: selectedPR.department,
                  requestor: selectedPR.requester,
                  date: selectedPR.date,
                  justification: selectedPR.justification,
                  lineItems: selectedPR.items,
                  total: selectedPR.amount,
                }
              : {
                  id: "PR-2024-0042",
                  department: "Information Technology",
                  requestor: "Alex Morgan",
                  date: new Date(2024, 3, 15),
                  justification: "Equipment needed for two new developers starting next month.",
                  lineItems: samplePRs[0].items,
                  total: 4599.97,
                }
          }
        />
      )}

      {/* Feedback Modal */}
      {feedbackReportOpen && <FeedbackModal onClose={() => setFeedbackReportOpen(false)} />}
    </div>
  )
}
