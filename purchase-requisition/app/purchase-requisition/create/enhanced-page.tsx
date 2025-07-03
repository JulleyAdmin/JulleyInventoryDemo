"use client"

import { useState, useEffect } from "react"
import { format } from "date-fns"
import {
  CalendarIcon,
  Info,
  Save,
  Send,
  X,
  Cloud,
  Sparkles,
  Menu,
  Bell,
  User,
  Home,
  FileText,
  Settings,
  HelpCircle,
  ChevronRight,
  Volume2,
  LayoutDashboard,
  Package,
  Users,
  ShoppingCart,
  FileBarChart,
  LogOut,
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
import { PrSummary } from "./pr-summary"
import { ThemeSelector } from "./theme-selector"
import { VoiceAssistant } from "./voice-assistant"
import { KnowYourScreen } from "./know-your-screen"
import { VoiceSummary } from "./voice-summary"
import { toast } from "@/hooks/use-toast"
import { useTheme } from "./theme-provider"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function EnhancedPurchaseRequisition() {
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
  const [knowYourScreenOpen, setKnowYourScreenOpen] = useState(false)
  const [voiceSummaryOpen, setVoiceSummaryOpen] = useState(false)
  const { theme } = useTheme()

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

  // Navigation items for sidebar
  const navItems = [
    { icon: <LayoutDashboard className="h-5 w-5" />, label: "Dashboard", active: false },
    { icon: <ShoppingCart className="h-5 w-5" />, label: "Purchase Requisitions", active: true },
    { icon: <Package className="h-5 w-5" />, label: "Purchase Orders", active: false },
    { icon: <Users className="h-5 w-5" />, label: "Vendors", active: false },
    { icon: <FileBarChart className="h-5 w-5" />, label: "Reports", active: false },
    { icon: <Settings className="h-5 w-5" />, label: "Settings", active: false },
  ]

  return (
    <div className={`min-h-screen bg-gradient-to-b ${theme.bgGradient}`}>
      {/* Top Navigation Bar */}
      <header className={`sticky top-0 z-30 w-full ${theme.cardBg} shadow-sm backdrop-blur-md`}>
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className={theme.cardBg}>
                  <div className="flex items-center mb-8">
                    <Cloud className={`h-6 w-6 mr-2 ${theme.primaryText}`} />
                    <h1 className={`text-2xl font-bold ${theme.primaryText}`}>CloudERP</h1>
                  </div>
                  <nav className="flex flex-col gap-1">
                    {navItems.map((item, index) => (
                      <Button
                        key={index}
                        variant={item.active ? "secondary" : "ghost"}
                        className={`justify-start ${item.active ? theme.accentBg : ""}`}
                      >
                        {item.icon}
                        <span className="ml-2">{item.label}</span>
                      </Button>
                    ))}
                  </nav>
                </SheetContent>
              </Sheet>
              
              <div className="hidden md:flex items-center">
                <Cloud className={`h-6 w-6 mr-2 ${theme.primaryText}`} />
                <h1 className={`text-2xl font-bold ${theme.primaryText}`}>CloudERP</h1>
              </div>
              
              {/* Breadcrumbs */}
              <div className="hidden md:flex items-center ml-8">
                <Button variant="ghost" size="sm" className={theme.secondaryText}>
                  <Home className="h-4 w-4 mr-1" />
                  Home
                </Button>
                <ChevronRight className={`h-4 w-4 mx-1 ${theme.secondaryText}`} />
                <Button variant="ghost" size="sm" className={theme.secondaryText}>
                  <ShoppingCart className="h-4 w-4 mr-1" />
                  Purchase Requisitions
                </Button>
                <ChevronRight className={`h-4 w-4 mx-1 ${theme.secondaryText}`} />
                <Button variant="ghost" size="sm" className={theme.primaryText}>
                  <FileText className="h-4 w-4 mr-1" />
                  Create
                </Button>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className={`rounded-full ${theme.accentBg} ${theme.accentText} hover:${theme.accentBgHover}`}
                onClick={() => setVoiceSummaryOpen(true)}
              >
                <Volume2 className="h-5 w-5" />
                <span className="sr-only">Voice Summary</span>
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className={`rounded-full ${theme.accentBg} ${theme.accentText} hover:${theme.accentBgHover}`}
                onClick={() => setKnowYourScreenOpen(true)}
              >
                <HelpCircle className="h-5 w-5" />
                <span className="sr-only">Know Your Screen</span>
              </Button>
              
              <ThemeSelector />
              
              <Button
                variant="ghost"
                size="icon"
                className={`rounded-full ${theme.accentBg} ${theme.accentText} hover:${theme.accentBgHover}`}
                onClick={() => setVoiceAssistantOpen(true)}
              >
                <Sparkles className="h-5 w-5" />
                <span className="sr-only">Voice Assistant</span>
              </Button>
              
              <Button variant="ghost" size="icon" className="indicator">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
                <span className="sr-only">Notifications</span>
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <User className="h-5 w-5" />
                    <span className="sr-only">User menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className={theme.popoverBg}>
                  <DropdownMenuLabel>Alex Morgan</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <LogOut className="h-4 w-4 mr-2" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation (desktop only) */}
        <aside className="hidden md:block w-64 fixed h-[calc(100vh-4rem)] pt-6 px-3 overflow-y-auto">
          <nav className="flex flex-col gap-1">
            {navItems.map((item, index) => (
              <Button
                key={index}
                variant={item.active ? "secondary" : "ghost"}
                className={`justify-start ${item.active ? theme.accentBg : ""}`}
              >
                {item.icon}
                <span className="ml-2">{item.label}</span>
              </Button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 md:ml-64">
          <div className="container mx-auto p-4 max-w-7xl">
            <div className="flex flex-col gap-6">
              {/* Summary Widgets at Top */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className={`p-6 rounded-xl ${theme.cardBg} shadow-lg backdrop-blur-sm lg:col-span-2`}>
                  <h3 className={`text-lg font-medium mb-4 ${theme.primaryText}`}>Approval Process</h3>
                  <ApprovalTimeline />
                </div>

                <div className="lg:col-span-1">
                  <PrSummary
                    department="Information Technology"
                    requestor="Alex Morgan"
                    date={date}
                    total={total}
                    itemCount={lineItems.length}
                  />
                </div>
              </div>

              {/* Main Form */}
              <div className={`p-6 rounded-xl ${theme.cardBg} shadow-lg backdrop-blur-sm`}>
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className={`text-xl font-bold ${theme.primaryText}`}>Create Purchase Requisition</h2>
                    <p className={`${theme.secondaryText}`}>PR-2024-0042 (Draft)</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className={`${theme.badgeBg} ${theme.badgeText} border-0 flex gap-1 items-center`}
                    >
                      <Info className="h-3 w-3" />
                      <span>AI Assistant Available</span>
                    </Badge>
                  </div>
                </div>

                <div className={`p-6 rounded-xl ${theme.innerCardBg} shadow-sm mb-6`}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <div className="flex items-center">
                        <Label htmlFor="department" className={theme.labelText}>
                          Department <span className="text-red-500">*</span>
                        </Label>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-4 w-4 ml-1">
                                <Info className="h-3 w-3" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent className={`${theme.popoverBg} p-2`}>
                              <p>Department requesting the purchase. Auto-filled from your profile.</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      <Input
                        id="department"
                        value="Information Technology"
                        readOnly
                        className={`${theme.inputBg} ${theme.inputText} mt-2 border-0 focus-visible:ring-1 focus-visible:ring-offset-0 ${theme.inputRing}`}
                      />
                    </div>
                    <div>
                      <div className="flex items-center">
                        <Label htmlFor="requestor" className={theme.labelText}>
                          Requestor <span className="text-red-500">*</span>
                        </Label>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-4 w-4 ml-1">
                                <Info className="h-3 w-3" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent className={`${theme.popoverBg} p-2`}>
                              <p>Person requesting the purchase. Auto-filled from your profile.</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      <Input
                        id="requestor"
                        value="Alex Morgan"
                        readOnly
                        className={`${theme.inputBg} ${theme.inputText} mt-2 border-0 focus-visible:ring-1 focus-visible:ring-offset-0 ${theme.inputRing}`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <div className="flex items-center mb-2">
                        <Label htmlFor="justification" className={theme.labelText}>
                          Justification <span className="text-red-500">*</span>
                        </Label>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-4 w-4 ml-1">
                                <Info className="h-3 w-3" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent className={`${theme.popoverBg} p-2`}>
                              <p>Explain why this purchase is necessary. Required for approval.</p>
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
                      <div className="flex items-center mb-2">
                        <Label htmlFor="required-by" className={theme.labelText}>
                          Required By <span className="text-red-500">*</span>
                        </Label>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-4 w-4 ml-1">
                                <Info className="h-3 w-3" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent className={`${theme.popoverBg} p-2`}>
                              <p>Date by which items are needed. Allow at least 5 business days for processing.</p>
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
                </div>

                <LineItemTable lineItems={lineItems} setLineItems={setLineItems} />

                <div className={`mt-6 p-6 rounded-xl ${theme.innerCardBg} shadow-sm`}>
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <span className={theme.secondaryText}>Subtotal</span>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-4 w-4 ml-1">
                                <Info className="h-3 w-3" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent className={`${theme.popoverBg} p-2`}>
                              <p>Sum of all line items (quantity × unit price)</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      <span className={theme.primaryText}>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <span className={theme.secondaryText}>Estimated Tax (7%)</span>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-4 w-4 ml-1">
                                <Info className="h-3 w-3" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent className={`${theme.popoverBg} p-2 max-w-xs`}>
                              <p>Standard tax rate of 7% applied to subtotal. Actual tax may vary based on final vendor selection and tax exemption status.</p>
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
          </div>
        </main>
      </div>

      {/* Floating action bar */}
      <div
        className={`fixed bottom-0 left-0 right-0 ${theme.actionBarBg} backdrop-blur-md border-t shadow-lg p-4 z-10`}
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

      {/* Voice Assistant Modal */}
      {voiceAssistantOpen && <VoiceAssistant onClose={() => setVoiceAssistantOpen(false)} />}

      {/* Know Your Screen Guide */}
      {knowYourScreenOpen && <KnowYourScreen onClose={() => setKnowYourScreenOpen(false)} />}

      {/* Voice Summary Modal */}
      {voiceSummaryOpen && (
        <VoiceSummary 
          onClose={() => setVoiceSummaryOpen(false)}\
