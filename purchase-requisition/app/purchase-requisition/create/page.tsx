"use client"

import { useState, useEffect } from "react"
import { format } from "date-fns"
import {
  CalendarIcon,
  Info,
  Save,
  Send,
  X,
  Bell,
  Search,
  HelpCircle,
  ChevronRight,
  Paperclip,
  XCircle,
  Bot,
  Mic,
  FileText,
  ShoppingCart,
  BarChart3,
  Users,
  Package,
  FilePlus,
  FileCheck,
  Cloud,
  Menu,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { LineItemTable } from "./line-item-table"
import { ApprovalTimeline } from "./approval-timeline"
import { ThemeSelector } from "./theme-selector"
import { VoiceAssistant } from "./voice-assistant"
import { TourGuide } from "./tour-guide"
import { VoiceSummary } from "./voice-summary"
import { FeedbackModal } from "./feedback-modal"
import { toast } from "@/hooks/use-toast"
import { useTheme } from "./theme-provider"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useNavigation } from "@/components/navigation-context"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LogOut, MessageCircle, Settings } from "lucide-react"
import Link from "next/link"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function CreatePurchaseRequisition() {
  const [date, setDate] = useState<Date>()
  const [justification, setJustification] = useState("")
  const [lineItems, setLineItems] = useState([
    { id: 1, item: null, description: "", quantity: 1, unitPrice: 0, total: 0 },
  ])
  const [subtotal, setSubtotal] = useState(0)
  const [tax, setTax] = useState(0)
  const [total, setTotal] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [voiceAssistantOpen, setVoiceAssistantOpen] = useState(false)
  const [tourOpen, setTourOpen] = useState(false)
  const [voiceSummaryOpen, setVoiceSummaryOpen] = useState(false)
  const [feedbackReportOpen, setFeedbackReportOpen] = useState(false)
  const [isTimelineOpen, setIsTimelineOpen] = useState(true)
  const { theme } = useTheme()
  const [attachments, setAttachments] = useState<File[]>([])
  const { setCommandPaletteOpen } = useNavigation()

  // Set up keyboard shortcut for command palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setCommandPaletteOpen(true)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [setCommandPaletteOpen])

  // Calculate totals whenever line items change
  useEffect(() => {
    const newSubtotal = lineItems.reduce((sum, item) => sum + item.total, 0)
    const newTax = newSubtotal * 0.07 // 7% tax rate example

    setSubtotal(newSubtotal)
    setTax(newTax)
    setTotal(newSubtotal + newTax)
  }, [lineItems])

  const handleSaveDraft = () => {
    setIsSaving(true)

    // Simulate API call
    setTimeout(() => {
      setIsSaving(false)
      toast({
        title: "Draft saved",
        description: "Your purchase requisition draft has been saved.",
      })
    }, 1000)
  }

  const handleSubmit = () => {
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      toast({
        title: "Requisition submitted",
        description: "Your purchase requisition has been submitted for approval.",
      })
    }, 1500)
  }

  return (
    <div className={`min-h-screen bg-gradient-to-b ${theme.bgGradient} flex`}>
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
                <Button variant="ghost" size="sm" className={`w-full justify-start ${theme.secondaryButtonBg}`} asChild>
                  <Link href="/purchase-requisition/create">
                    <FilePlus className="h-4 w-4 mr-2" />
                    Create PR
                  </Link>
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start" asChild>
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

      <div className="flex-1 flex flex-col">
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
                            <Button
                              variant="ghost"
                              size="sm"
                              className={`w-full justify-start ${theme.secondaryButtonBg}`}
                              asChild
                            >
                              <Link href="/purchase-requisition/create">
                                <FilePlus className="h-4 w-4 mr-2" />
                                Create PR
                              </Link>
                            </Button>
                            <Button variant="ghost" size="sm" className="w-full justify-start" asChild>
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

              {/* Breadcrumbs */}
              <nav className="hidden md:flex items-center text-sm">
                <Button variant="link" className={`p-0 ${theme.secondaryText}`}>
                  Home
                </Button>
                <ChevronRight className={`h-4 w-4 mx-1 ${theme.secondaryText}`} />
                <Button variant="link" className={`p-0 ${theme.secondaryText}`}>
                  Purchase Management
                </Button>
                <ChevronRight className={`h-4 w-4 mx-1 ${theme.secondaryText}`} />
                <Button variant="link" className={`p-0 ${theme.secondaryText}`}>
                  PR
                </Button>
                <ChevronRight className={`h-4 w-4 mx-1 ${theme.secondaryText}`} />
                <span className={theme.primaryText}>Create</span>
              </nav>
            </div>

            {/* Right side actions */}
            <div className="flex items-center gap-2">
              {/* Search icon */}
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={() => setCommandPaletteOpen(true)}>
                      <Search className="h-5 w-5" />
                      <span className="sr-only">Search</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Search (⌘K)</TooltipContent>
                </Tooltip>
              </TooltipProvider>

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

              <Button variant="ghost" size="icon">
                <Bell className={`h-5 w-5 ${theme.primaryText}`} />
                <span className="sr-only">Notifications</span>
              </Button>

              <ThemeSelector />

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User" />
                      <AvatarFallback>AM</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className={theme.popoverBg}>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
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

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="container mx-auto p-4 max-w-7xl">
            {/* Page Header with Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className={`text-xl font-bold ${theme.primaryText}`}>Create Purchase Requisition</h2>
                <p className={`${theme.secondaryText}`}>PR-2024-0042 (Draft)</p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge
                  variant="outline"
                  className={`${theme.badgeBg} ${theme.badgeText} border-0 flex gap-1 items-center`}
                >
                  <Info className="h-3 w-3" />
                  <span>AI Assistant Available</span>
                </Badge>
              </div>
            </div>

            {/* Top Widgets - Collapsible Approval Process & PR Summary */}
            {/* Approval Process */}
            <div className="mb-6">
              <div className={`${theme.cardBg} rounded-xl shadow-lg backdrop-blur-sm`}>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className={`text-lg font-medium ${theme.primaryText}`}>Approval Process</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={theme.secondaryText}
                      onClick={() => setIsTimelineOpen(!isTimelineOpen)}
                    >
                      {isTimelineOpen ? (
                        <>
                          <ChevronRight className="h-4 w-4 mr-1 rotate-90" />
                          <span className="text-xs">Collapse</span>
                        </>
                      ) : (
                        <>
                          <ChevronRight className="h-4 w-4 mr-1" />
                          <span className="text-xs">Expand</span>
                        </>
                      )}
                    </Button>
                  </div>

                  {isTimelineOpen ? (
                    <ApprovalTimeline />
                  ) : (
                    <div className="mt-2 text-sm text-gray-500 flex items-center overflow-x-auto pb-2">
                      <div className="flex items-center mr-4">
                        <div className={`w-4 h-4 rounded-full bg-blue-500 mr-2 flex items-center justify-center`}>
                          <span className="text-white text-[10px]">1</span>
                        </div>
                        <span>Requestor</span>
                      </div>
                      <ChevronRight className="h-3 w-3 mx-1 opacity-50" />
                      <div className="flex items-center mr-4">
                        <div className={`w-4 h-4 rounded-full bg-gray-400 mr-2 flex items-center justify-center`}>
                          <span className="text-white text-[10px]">2</span>
                        </div>
                        <span>Dept. Manager</span>
                      </div>
                      <ChevronRight className="h-3 w-3 mx-1 opacity-50" />
                      <div className="flex items-center mr-4">
                        <div className={`w-4 h-4 rounded-full bg-gray-400 mr-2 flex items-center justify-center`}>
                          <span className="text-white text-[10px]">3</span>
                        </div>
                        <span>Finance</span>
                      </div>
                      <ChevronRight className="h-3 w-3 mx-1 opacity-50" />
                      <div className="flex items-center">
                        <div className={`w-4 h-4 rounded-full bg-gray-400 mr-2 flex items-center justify-center`}>
                          <span className="text-white text-[10px]">4</span>
                        </div>
                        <span>Procurement</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Main Form */}
            <div className={`p-6 rounded-xl ${theme.cardBg} shadow-lg backdrop-blur-sm mb-6`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-lg font-medium ${theme.primaryText}`}>Requisition Details</h3>
              </div>

              <div className={`p-6 rounded-xl ${theme.innerCardBg} shadow-sm mb-6`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <div className="flex items-center mb-1">
                      <Label htmlFor="department" className={theme.labelText}>
                        Cost Center <span className="text-red-500">*</span>
                      </Label>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-4 w-4 ml-1 p-0">
                              <Info className={`h-3 w-3 ${theme.secondaryText}`} />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Your cost center is automatically assigned based on your user profile</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <Input
                      id="department"
                      value="Information Technology"
                      readOnly
                      className={`${theme.inputBg} ${theme.inputText} mt-1 border-0 focus-visible:ring-1 focus-visible:ring-offset-0 ${theme.inputRing}`}
                    />
                  </div>
                  <div>
                    <div className="flex items-center mb-1">
                      <Label htmlFor="requestor" className={theme.labelText}>
                        Requester <span className="text-red-500">*</span>
                      </Label>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-4 w-4 ml-1 p-0">
                              <Info className={`h-3 w-3 ${theme.secondaryText}`} />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Your name is automatically assigned based on your login credentials</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <Input
                      id="requestor"
                      value="Alex Morgan"
                      readOnly
                      className={`${theme.inputBg} ${theme.inputText} mt-1 border-0 focus-visible:ring-1 focus-visible:ring-offset-0 ${theme.inputRing}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center mb-1">
                      <Label htmlFor="justification" className={`block ${theme.labelText}`}>
                        Reason Code <span className="text-red-500">*</span>
                      </Label>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-4 w-4 ml-1 p-0">
                              <Info className={`h-3 w-3 ${theme.secondaryText}`} />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Explain why this purchase is necessary for your department</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <Textarea
                      id="justification"
                      placeholder="Explain why this purchase is necessary..."
                      className={`min-h-[120px] transition-all ${theme.inputBg} ${theme.inputText} border-0 focus-visible:ring-1 ${theme.inputRing}`}
                      value={justification}
                      onChange={(e) => setJustification(e.target.value)}
                    />
                  </div>
                  <div>
                    <div className="flex items-center mb-1">
                      <Label htmlFor="required-by" className={`block ${theme.labelText}`}>
                        Delivery Date <span className="text-red-500">*</span>
                      </Label>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-4 w-4 ml-1 p-0">
                              <Info className={`h-3 w-3 ${theme.secondaryText}`} />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Select the date by which you need these items</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            `w-full justify-start text-left font-normal ${theme.inputBg} border-0 ${theme.inputRing}`,
                            !date && theme.secondaryText,
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date ? format(date, "PPP") : "Select a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className={`w-auto p-0 ${theme.popoverBg}`}>
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          initialFocus
                          className={theme.calendarStyles}
                        />
                      </PopoverContent>
                    </Popover>
                    <p className={`text-xs ${theme.secondaryText} mt-2`}>
                      Please allow at least 5 business days for processing
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <div className="flex items-center mb-1">
                      <Label htmlFor="attachments" className={`block ${theme.labelText}`}>
                        Attachments
                      </Label>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-4 w-4 ml-1 p-0">
                              <Info className={`h-3 w-3 ${theme.secondaryText}`} />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Attach supporting documents (optional). Max 5MB per file.</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>

                    <div className={`border border-dashed rounded-md p-4 ${theme.inputBg} mt-1`}>
                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="file-upload"
                          className={`flex flex-col items-center justify-center cursor-pointer py-3 px-4 rounded-md ${theme.secondaryButtonBg} hover:${theme.secondaryButtonBgHover} transition-colors`}
                        >
                          <Paperclip className="h-4 w-4 mb-1" />
                          <span className="text-sm font-medium">Click to upload files</span>
                          <span className="text-xs opacity-70 mt-1">PDF, DOC, XLS, JPG, PNG (Max 5MB)</span>
                          <input
                            id="file-upload"
                            type="file"
                            multiple
                            className="sr-only"
                            onChange={(e) => {
                              if (e.target.files) {
                                setAttachments((prev) => [...prev, ...Array.from(e.target.files || [])])
                              }
                            }}
                          />
                        </label>

                        {attachments.length > 0 && (
                          <div className="mt-3 space-y-2">
                            <p className="text-xs font-medium">Attached files:</p>
                            <ul className="space-y-2">
                              {attachments.map((file, index) => (
                                <li
                                  key={index}
                                  className={`flex items-center justify-between text-sm p-2 rounded-md ${theme.inputBg} border`}
                                >
                                  <div className="flex items-center">
                                    <Paperclip className="h-3 w-3 mr-2 opacity-70" />
                                    <span className="truncate max-w-[200px]">{file.name}</span>
                                    <span className="ml-2 text-xs opacity-70">
                                      ({(file.size / 1024).toFixed(1)} KB)
                                    </span>
                                  </div>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-6 w-6 p-0"
                                    onClick={() => setAttachments((prev) => prev.filter((_, i) => i !== index))}
                                  >
                                    <XCircle className="h-4 w-4" />
                                    <span className="sr-only">Remove {file.name}</span>
                                  </Button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <LineItemTable lineItems={lineItems} setLineItems={setLineItems} />

              <div className={`mt-6 p-6 rounded-xl ${theme.innerCardBg} shadow-sm`}>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between">
                    <span className={theme.secondaryText}>Subtotal</span>
                    <span className={theme.primaryText}>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <span className={theme.secondaryText}>Estimated Tax (7%)</span>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-4 w-4 ml-1 p-0">
                              <Info className={`h-3 w-3 ${theme.secondaryText}`} />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>
                              Tax is calculated as 7% of the subtotal. This is an estimate and may vary based on final
                              vendor selection and location.
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <span className={theme.primaryText}>${tax.toFixed(2)}</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex justify-between font-bold">
                    <span className={theme.primaryText}>Total</span>
                    <span className={`text-lg ${theme.primaryText}`}>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Floating action bar */}
        <div
          className={`sticky bottom-0 left-0 right-0 ${theme.actionBarBg} backdrop-blur-md border-t shadow-lg p-4 z-10`}
        >
          <div className="container mx-auto max-w-7xl flex justify-between items-center">
            <Button
              variant="ghost"
              className={`gap-2 ${theme.secondaryButtonText} hover:${theme.secondaryButtonBgHover}`}
            >
              <X className="h-4 w-4" />
              Cancel
            </Button>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className={`gap-2 ${theme.secondaryButtonBg} ${theme.secondaryButtonText} border-0 hover:${theme.secondaryButtonBgHover}`}
                onClick={handleSaveDraft}
                disabled={isSaving}
              >
                <Save className="h-4 w-4" />
                {isSaving ? "Saving..." : "Save Draft"}
              </Button>
              <Button
                className={`gap-2 ${theme.primaryButtonBg} hover:${theme.primaryButtonBgHover}`}
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                <Send className="h-4 w-4" />
                {isSubmitting ? "Submitting..." : "Submit for Approval"}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Voice Assistant Modal */}
      {voiceAssistantOpen && <VoiceAssistant onClose={() => setVoiceAssistantOpen(false)} />}

      {/* Tour Guide */}
      {tourOpen && <TourGuide onClose={() => setTourOpen(false)} />}

      {/* Voice Summary Modal */}
      {voiceSummaryOpen && (
        <VoiceSummary
          onClose={() => setVoiceSummaryOpen(false)}
          prData={{
            id: "PR-2024-0042",
            department: "Information Technology",
            requestor: "Alex Morgan",
            date: date,
            justification: justification,
            lineItems: lineItems,
            total: total,
          }}
        />
      )}

      {/* Feedback/Bug Report Modal */}
      {feedbackReportOpen && <FeedbackModal onClose={() => setFeedbackReportOpen(false)} />}
    </div>
  )
}
