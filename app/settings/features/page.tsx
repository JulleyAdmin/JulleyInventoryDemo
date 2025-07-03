"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/components/ui/use-toast"
import { useFeatures } from "@/lib/features/feature-context"
import {
  FEATURES,
  calculateTotalPrice,
  validateDependencies,
  getDependentFeatures,
  getAllDependencies,
} from "@/lib/features/feature-config"
import {
  Package,
  ShoppingCart,
  Truck,
  FileOutput,
  ArrowRightLeft,
  Undo2,
  TrendingUp,
  Users,
  Bell,
  FileText,
  AlertTriangle,
  Receipt,
  Calendar,
  Building,
  FileCheck,
  Download,
  Calculator,
  BarChart3,
  Info,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  SkipBack,
  SkipForward,
  Filter,
} from "lucide-react"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

const iconMap = {
  Package,
  ShoppingCart,
  Truck,
  FileOutput,
  ArrowRightLeft,
  Undo2,
  TrendingUp,
  Users,
  Bell,
  FileText,
  Calculator,
  BarChart3,
}

const FEATURE_DETAILS: Record<string, FeatureDetail> = {
  coreInventory: {
    capabilities: [
      "Real-time stock level tracking",
      "Item master management with detailed specifications",
      "Multi-location inventory visibility",
      "Stock alerts and notifications",
      "Barcode and QR code support",
    ],
    benefits: [
      "Prevent stockouts and overstock situations",
      "Centralized item information management",
      "Improved inventory accuracy",
      "Automated reorder point alerts",
    ],
    demoPath: "/inventory/item-master",
    videoUrl: "/videos/core-inventory-demo.mp4",
    videoDuration: "8:30",
    videoDescription:
      "Complete walkthrough of inventory management features including item master setup, stock tracking, and multi-location management.",
  },
  purchaseOrders: {
    capabilities: [
      "Create and manage purchase orders",
      "Supplier management and communication",
      "PO approval workflows",
      "Order tracking and status updates",
      "Integration with goods receipt",
    ],
    benefits: [
      "Streamlined procurement process",
      "Better supplier relationship management",
      "Improved purchase visibility",
      "Automated order processing",
    ],
    demoPath: "/inventory/transfers",
    videoUrl: "/videos/purchase-orders-demo.mp4",
    videoDuration: "6:45",
    videoDescription: "Learn how to create, manage, and track purchase orders from creation to receipt.",
  },
  goodsReceipt: {
    capabilities: [
      "Record incoming inventory receipts",
      "Quality inspection workflows",
      "Batch and serial number tracking",
      "Discrepancy management",
      "Integration with purchase orders",
    ],
    benefits: [
      "Accurate inventory updates",
      "Quality control processes",
      "Complete traceability",
      "Reduced receiving errors",
    ],
    demoPath: "/inventory/goods-receipt",
    videoUrl: "/videos/goods-receipt-demo.mp4",
    videoDuration: "7:15",
    videoDescription: "Step-by-step guide to receiving goods, quality inspection, and inventory updates.",
  },
  stockIssues: {
    capabilities: [
      "Issue stock for production or sales",
      "Multi-level approval workflows",
      "Batch allocation and tracking",
      "Return processing",
      "Cost center allocation",
    ],
    benefits: [
      "Controlled stock distribution",
      "Accurate cost tracking",
      "Improved accountability",
      "Streamlined issue process",
    ],
    demoPath: "/inventory/stock-issue",
    videoUrl: "/videos/stock-issues-demo.mp4",
    videoDuration: "9:20",
    videoDescription: "Comprehensive guide to stock issuance, approval workflows, and tracking.",
  },
  stockTransfers: {
    capabilities: [
      "Transfer stock between locations",
      "Real-time transfer tracking",
      "Approval workflows",
      "Transit inventory management",
      "Transfer history and reporting",
    ],
    benefits: [
      "Optimized stock distribution",
      "Reduced transfer errors",
      "Better location management",
      "Improved stock visibility",
    ],
    demoPath: "/inventory/stock-transfer",
    videoUrl: "/videos/stock-transfers-demo.mp4",
    videoDuration: "8:45",
    videoDescription: "Learn how to transfer inventory between locations with full tracking and approval workflows.",
  },
  inventoryCount: {
    capabilities: [
      "Cycle counting and physical inventory",
      "Discrepancy identification and resolution",
      "Count scheduling and planning",
      "Mobile counting support",
      "Adjustment processing",
    ],
    benefits: [
      "Improved inventory accuracy",
      "Reduced counting time",
      "Better stock control",
      "Automated variance analysis",
    ],
    demoPath: "/inventory/count",
    videoUrl: "/videos/inventory-count-demo.mp4",
    videoDuration: "10:30",
    videoDescription: "Complete guide to cycle counting, physical inventory, and discrepancy resolution.",
  },
  inventoryClassification: {
    capabilities: [
      "ABC analysis and classification",
      "Custom classification rules",
      "Automated categorization",
      "Performance analytics",
      "Classification reporting",
    ],
    benefits: [
      "Optimized inventory management",
      "Better resource allocation",
      "Improved decision making",
      "Strategic inventory planning",
    ],
    demoPath: "/inventory/inventory-classification",
    videoUrl: "/videos/inventory-classification-demo.mp4",
    videoDuration: "7:50",
    videoDescription: "Learn ABC analysis, custom classification rules, and strategic inventory planning.",
  },
  returnsManagement: {
    capabilities: [
      "Process customer and supplier returns",
      "Return authorization workflows",
      "Quality inspection for returns",
      "Refund and credit processing",
      "Return analytics and reporting",
    ],
    benefits: [
      "Streamlined return process",
      "Better customer satisfaction",
      "Reduced return processing time",
      "Improved return visibility",
    ],
    demoPath: "/inventory/returns-management",
    videoUrl: "/videos/returns-management-demo.mp4",
    videoDuration: "6:30",
    videoDescription: "Handle customer and supplier returns efficiently with quality inspection and processing.",
  },
  valuationReports: {
    capabilities: [
      "Real-time inventory valuation",
      "Multiple valuation methods (FIFO, LIFO, Weighted Average)",
      "Stock aging analysis",
      "Financial reporting integration",
      "Custom valuation reports",
    ],
    benefits: [
      "Accurate financial reporting",
      "Better inventory insights",
      "Compliance with accounting standards",
      "Strategic decision support",
    ],
    demoPath: "/inventory/stock-health",
    videoUrl: "/videos/valuation-reports-demo.mp4",
    videoDuration: "9:15",
    videoDescription: "Comprehensive guide to inventory valuation, aging analysis, and financial reporting.",
  },
  userManagement: {
    capabilities: [
      "User account management",
      "Role-based access control",
      "Permission management",
      "User activity tracking",
      "Single sign-on integration",
    ],
    benefits: [
      "Enhanced security",
      "Controlled access to features",
      "Better user accountability",
      "Simplified user administration",
    ],
    demoPath: "/settings/features",
    videoUrl: "/videos/user-management-demo.mp4",
    videoDuration: "5:45",
    videoDescription: "Learn user management, role-based access control, and security features.",
  },
  notifications: {
    capabilities: [
      "Real-time system notifications",
      "Email and SMS alerts",
      "Custom notification rules",
      "Escalation workflows",
      "Notification history",
    ],
    benefits: [
      "Timely alerts and updates",
      "Proactive issue management",
      "Improved response times",
      "Better communication",
    ],
    videoUrl: "/videos/notifications-demo.mp4",
    videoDuration: "4:20",
    videoDescription: "Set up notifications, alerts, and escalation workflows for proactive management.",
  },
  auditLogs: {
    capabilities: [
      "Complete activity logging",
      "User action tracking",
      "Data change history",
      "Compliance reporting",
      "Security audit trails",
    ],
    benefits: [
      "Enhanced security monitoring",
      "Compliance with regulations",
      "Better accountability",
      "Forensic analysis capabilities",
    ],
    videoUrl: "/videos/audit-logs-demo.mp4",
    videoDuration: "6:10",
    videoDescription: "Comprehensive audit logging, compliance reporting, and security monitoring.",
  },
  purchaseManagement: {
    capabilities: [
      "Purchase requisition creation",
      "Multi-level approval workflows",
      "Purchase order generation",
      "Vendor management integration",
      "Budget tracking and controls",
    ],
    benefits: [
      "Streamlined procurement process",
      "Better budget control",
      "Improved vendor relationships",
      "Audit trail compliance",
    ],
    demoPath: "/purchase-management/create-pr",
    videoUrl: "/videos/purchase-management-demo.mp4",
    videoDuration: "8:30",
    videoDescription: "Complete guide to purchase requisitions, approvals, and purchase order management.",
  },
  gateManagement: {
    capabilities: [
      "Material inward/outward tracking",
      "Visitor entry/exit management",
      "Security verification workflows",
      "Gate pass generation",
      "Real-time dashboard and alerts",
    ],
    benefits: [
      "Enhanced security control",
      "Complete audit trail",
      "Automated gate operations",
      "Improved compliance",
    ],
    demoPath: "/gate-management/dashboard",
    videoUrl: "/videos/gate-management-demo.mp4",
    videoDuration: "7:45",
    videoDescription: "Comprehensive gate management with security checks, visitor tracking, and material movements.",
  },
  gateInwardEntry: {
    capabilities: [
      "PO/GRN linked material entries",
      "OCR document scanning",
      "Security verification checks",
      "Real-time discrepancy alerts",
      "Tara AI risk assessment",
    ],
    benefits: [
      "Faster material processing",
      "Reduced manual errors",
      "Better security compliance",
      "Automated documentation",
    ],
    demoPath: "/gate-management/inward",
    videoUrl: "/videos/gate-inward-demo.mp4",
    videoDuration: "6:20",
    videoDescription: "Material inward processing with AI-powered document verification and security checks.",
  },
  gateOutwardEntry: {
    capabilities: [
      "Gate pass generation",
      "Multi-level approval workflows",
      "Return order linking",
      "Material tracking",
      "Exit verification",
    ],
    benefits: [
      "Controlled material exits",
      "Proper authorization trails",
      "Reduced material losses",
      "Compliance assurance",
    ],
    demoPath: "/gate-management/outward",
    videoUrl: "/videos/gate-outward-demo.mp4",
    videoDuration: "5:15",
    videoDescription: "Outward material management with gate passes and approval workflows.",
  },
  visitorManagement: {
    capabilities: [
      "Visitor registration",
      "ID verification",
      "Access area control",
      "Entry/exit tracking",
      "OTP verification",
    ],
    benefits: [
      "Enhanced premises security",
      "Visitor accountability",
      "Access control",
      "Emergency evacuation support",
    ],
    demoPath: "/gate-management/visitors",
    videoUrl: "/videos/visitor-management-demo.mp4",
    videoDuration: "4:50",
    videoDescription: "Complete visitor management with ID verification and access control.",
  },
  gateAdmin: {
    capabilities: [
      "Vehicle type configuration",
      "Visit purpose management",
      "Guard assignment",
      "Gate location setup",
      "Permission management",
    ],
    benefits: [
      "Customizable gate operations",
      "Role-based access control",
      "Operational flexibility",
      "System configuration control",
    ],
    demoPath: "/gate-management/admin",
    videoUrl: "/videos/gate-admin-demo.mp4",
    videoDuration: "5:30",
    videoDescription: "Administrative configuration for gate management system setup and maintenance.",
  },
}

interface DependencyDialogState {
  isOpen: boolean
  featureId: string
  missingDependencies: string[]
  action: "enable" | "disable"
}

interface FeatureDetailsDialogState {
  isOpen: boolean
  featureId: string
}

interface FeatureDetail {
  capabilities: string[]
  benefits: string[]
  videoUrl?: string
  videoDuration?: string
  videoDescription?: string
  demoPath?: string
}

interface TaxCalculation {
  subtotal: number
  cgst: number
  sgst: number
  igst: number
  total: number
}

interface VideoPlayerState {
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  isMuted: boolean
  isFullscreen: boolean
}

export default function FeatureManagementPage() {
  const { enabledFeatures, toggleFeature, setEnabledFeatures } = useFeatures()
  const { toast } = useToast()
  const [dependencyDialog, setDependencyDialog] = useState<DependencyDialogState>({
    isOpen: false,
    featureId: "",
    missingDependencies: [],
    action: "enable",
  })
  const [selectAll, setSelectAll] = useState(false)
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [featureDetailsDialog, setFeatureDetailsDialog] = useState<FeatureDetailsDialogState>({
    isOpen: false,
    featureId: "",
  })
  const [videoDemoDialog, setVideoDemoDialog] = useState<{
    isOpen: boolean
    featureId: string
  }>({
    isOpen: false,
    featureId: "",
  })
  const [videoPlayerState, setVideoPlayerState] = useState<VideoPlayerState>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 1,
    isMuted: false,
    isFullscreen: false,
  })

  const videoRef = useRef<HTMLVideoElement>(null)

  const subtotal = calculateTotalPrice(enabledFeatures)

  // Indian GST calculation for SaaS (18% GST)
  const calculateTax = (amount: number, isInterstate = false): TaxCalculation => {
    const gstRate = 0.18 // 18% GST for SaaS services in India

    if (isInterstate) {
      // Interstate transaction - IGST applies
      const igst = amount * gstRate
      return {
        subtotal: amount,
        cgst: 0,
        sgst: 0,
        igst: igst,
        total: amount + igst,
      }
    } else {
      // Intrastate transaction - CGST + SGST applies
      const cgst = amount * (gstRate / 2) // 9% CGST
      const sgst = amount * (gstRate / 2) // 9% SGST
      return {
        subtotal: amount,
        cgst: cgst,
        sgst: sgst,
        igst: 0,
        total: amount + cgst + sgst,
      }
    }
  }

  const taxCalculation = calculateTax(subtotal, false) // Assuming intrastate for demo

  const handleFeatureToggle = (featureId: string, enabled: boolean) => {
    if (enabled) {
      const validation = validateDependencies(featureId, enabledFeatures)
      if (!validation.isValid) {
        setDependencyDialog({
          isOpen: true,
          featureId,
          missingDependencies: validation.missingDependencies,
          action: "enable",
        })
        return
      }
    } else {
      const dependentFeatures = getDependentFeatures(featureId)
      const enabledDependents = dependentFeatures.filter((dep) => enabledFeatures.includes(dep))

      if (enabledDependents.length > 0) {
        setDependencyDialog({
          isOpen: true,
          featureId,
          missingDependencies: enabledDependents,
          action: "disable",
        })
        return
      }
    }

    toggleFeature(featureId, enabled)
    toast({
      title: enabled ? "Feature Enabled" : "Feature Disabled",
      description: `${FEATURES[featureId].name} has been ${enabled ? "enabled" : "disabled"}.`,
    })
  }

  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked)
    if (checked) {
      // Enable all features
      const allFeatureIds = Object.keys(FEATURES)
      setEnabledFeatures(allFeatureIds)
      toast({
        title: "All Features Enabled",
        description: "All available features have been enabled.",
      })
    } else {
      // Keep only core features that can't be disabled
      const coreFeatures = ["coreInventory", "userManagement"]
      setEnabledFeatures(coreFeatures)
      toast({
        title: "Features Reset",
        description: "All optional features have been disabled.",
      })
    }
  }

  const handleDependencyConfirm = () => {
    const { featureId, missingDependencies, action } = dependencyDialog

    if (action === "enable") {
      const allDependencies = getAllDependencies(featureId)
      const newEnabledFeatures = [...new Set([...enabledFeatures, ...allDependencies, featureId])]
      setEnabledFeatures(newEnabledFeatures)

      toast({
        title: "Features Enabled",
        description: `${FEATURES[featureId].name} and its dependencies have been enabled.`,
      })
    } else {
      const featuresToDisable = [featureId, ...missingDependencies]
      const newEnabledFeatures = enabledFeatures.filter((f) => !featuresToDisable.includes(f))
      setEnabledFeatures(newEnabledFeatures)

      toast({
        title: "Features Disabled",
        description: `${FEATURES[featureId].name} and dependent features have been disabled.`,
      })
    }

    setDependencyDialog({ isOpen: false, featureId: "", missingDependencies: [], action: "enable" })
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "core":
        return "bg-blue-500/10 text-blue-500"
      case "operations":
        return "bg-green-500/10 text-green-500"
      case "reports":
        return "bg-purple-500/10 text-purple-500"
      case "admin":
        return "bg-orange-500/10 text-orange-500"
      case "system":
        return "bg-gray-500/10 text-gray-500"
      default:
        return "bg-gray-500/10 text-gray-500"
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    }).format(amount)
  }

  const generateInvoiceData = () => {
    const currentDate = new Date()
    const nextBillingDate = new Date(currentDate)
    nextBillingDate.setMonth(nextBillingDate.getMonth() + 1)

    return {
      invoiceNumber: `INV-${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(currentDate.getDate()).padStart(2, "0")}-001`,
      billingPeriod: `${currentDate.toLocaleDateString("en-IN")} - ${nextBillingDate.toLocaleDateString("en-IN")}`,
      dueDate: nextBillingDate.toLocaleDateString("en-IN"),
      gstNumber: "29ABCDE1234F1Z5", // Sample GST number
    }
  }

  const invoiceData = generateInvoiceData()

  const handleFeatureDetails = (featureId: string) => {
    setFeatureDetailsDialog({
      isOpen: true,
      featureId,
    })
  }

  const openVideoDemo = (featureId: string) => {
    setFeatureDetailsDialog({ isOpen: false, featureId: "" })
    setVideoDemoDialog({ isOpen: true, featureId })
    // Reset video player state
    setVideoPlayerState({
      isPlaying: false,
      currentTime: 0,
      duration: 0,
      volume: 1,
      isMuted: false,
      isFullscreen: false,
    })
  }

  // Filter features based on category
  const filteredFeatures = Object.values(FEATURES).filter((feature) => {
    if (categoryFilter === "all") return true
    return feature.category === categoryFilter
  })

  // Get unique categories for filter dropdown
  const categories = [...new Set(Object.values(FEATURES).map((feature) => feature.category))]

  // Video player controls
  const togglePlayPause = async () => {
    if (videoRef.current && videoDemoDialog.isOpen) {
      try {
        if (videoPlayerState.isPlaying) {
          videoRef.current.pause()
          setVideoPlayerState((prev) => ({ ...prev, isPlaying: false }))
        } else {
          await videoRef.current.play()
          setVideoPlayerState((prev) => ({ ...prev, isPlaying: true }))
        }
      } catch (error) {
        console.log("Video play interrupted:", error)
        setVideoPlayerState((prev) => ({ ...prev, isPlaying: false }))
      }
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current && videoDemoDialog.isOpen) {
      setVideoPlayerState((prev) => ({
        ...prev,
        currentTime: videoRef.current!.currentTime,
        duration: videoRef.current!.duration || 0,
      }))
    }
  }

  const handleSeek = (value: number[]) => {
    if (videoRef.current && videoDemoDialog.isOpen) {
      videoRef.current.currentTime = value[0]
      setVideoPlayerState((prev) => ({ ...prev, currentTime: value[0] }))
    }
  }

  const handleVolumeChange = (value: number[]) => {
    if (videoRef.current && videoDemoDialog.isOpen) {
      videoRef.current.volume = value[0]
      setVideoPlayerState((prev) => ({ ...prev, volume: value[0], isMuted: value[0] === 0 }))
    }
  }

  const toggleMute = () => {
    if (videoRef.current && videoDemoDialog.isOpen) {
      const newMuted = !videoPlayerState.isMuted
      videoRef.current.muted = newMuted
      setVideoPlayerState((prev) => ({ ...prev, isMuted: newMuted }))
    }
  }

  const skipTime = (seconds: number) => {
    if (videoRef.current && videoDemoDialog.isOpen) {
      const newTime = Math.max(0, Math.min(videoRef.current.currentTime + seconds, videoRef.current.duration || 0))
      videoRef.current.currentTime = newTime
    }
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  // Sync select all state
  useEffect(() => {
    const allFeatureIds = Object.keys(FEATURES)
    const allEnabled = allFeatureIds.every((id) => enabledFeatures.includes(id))
    setSelectAll(allEnabled)
  }, [enabledFeatures])

  // Add this useEffect after the existing useEffect
  useEffect(() => {
    return () => {
      // Cleanup video when component unmounts
      if (videoRef.current) {
        videoRef.current.pause()
        videoRef.current.currentTime = 0
      }
    }
  }, [])

  // Add effect to handle dialog state changes
  useEffect(() => {
    if (!videoDemoDialog.isOpen && videoRef.current) {
      videoRef.current.pause()
      setVideoPlayerState((prev) => ({ ...prev, isPlaying: false }))
    }
  }, [videoDemoDialog.isOpen])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Feature Management</h1>
        <p className="text-muted-foreground">Manage your subscription features and view billing details</p>
      </div>

      <Tabs defaultValue="features" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="features" className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            Feature Management
          </TabsTrigger>
          <TabsTrigger value="subscription" className="flex items-center gap-2">
            <Receipt className="h-4 w-4" />
            Subscription Summary
          </TabsTrigger>
        </TabsList>

        <TabsContent value="features" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Enabled Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{enabledFeatures.length}</div>
                <p className="text-xs text-muted-foreground">of {Object.keys(FEATURES).length} total features</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Monthly Subtotal</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(subtotal)}</div>
                <p className="text-xs text-muted-foreground">Before taxes</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Total with GST</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(taxCalculation.total)}</div>
                <p className="text-xs text-muted-foreground">Including 18% GST</p>
              </CardContent>
            </Card>
          </div>

          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Some features have dependencies. Disabling a feature may also disable dependent features.
            </AlertDescription>
          </Alert>

          {/* Feature Management Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Feature Management</CardTitle>
                  <CardDescription>Manage your subscription features</CardDescription>
                </div>
                <div className="flex items-center gap-4">
                  {/* Category Filter */}
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-muted-foreground" />
                    <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Filter by category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category.charAt(0).toUpperCase() + category.slice(1)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Select All */}
                  <div className="flex items-center space-x-2">
                    <Switch 
                      id="select-all" 
                      checked={selectAll} 
                      onCheckedChange={handleSelectAll}
                      className="data-[state=checked]:bg-primary data-[state=unchecked]:bg-input"
                    />
                    <Label 
                      htmlFor="select-all" 
                      className="font-medium cursor-pointer select-none"
                      onClick={() => handleSelectAll(!selectAll)}
                    >
                      Select All
                    </Label>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="text-left p-4 font-medium">Feature</th>
                      <th className="text-left p-4 font-medium">Category</th>
                      <th className="text-left p-4 font-medium">Description</th>
                      <th className="text-left p-4 font-medium">Dependencies</th>
                      <th className="text-center p-4 font-medium">Price</th>
                      <th className="text-center p-4 font-medium">Details</th>
                      <th className="text-center p-4 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredFeatures.map((feature) => {
                      const IconComponent = iconMap[feature.icon as keyof typeof iconMap]
                      const isEnabled = enabledFeatures.includes(feature.id)
                      const hasUnmetDependencies = !validateDependencies(feature.id, enabledFeatures).isValid

                      return (
                        <tr
                          key={feature.id}
                          className={`border-b hover:bg-muted/20 transition-colors ${isEnabled ? "bg-primary/5" : ""}`}
                        >
                          {/* Feature Name */}
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              {IconComponent && <IconComponent className="h-5 w-5 text-muted-foreground" />}
                              <div className="font-medium">{feature.name}</div>
                            </div>
                          </td>

                          {/* Category */}
                          <td className="p-4">
                            <Badge variant="outline" className={getCategoryColor(feature.category)}>
                              {feature.category}
                            </Badge>
                          </td>

                          {/* Description */}
                          <td className="p-4">
                            <div className="text-sm text-muted-foreground max-w-xs">{feature.description}</div>
                          </td>

                          {/* Dependencies */}
                          <td className="p-4">
                            {feature.dependencies.length > 0 ? (
                              <div className="space-y-1">
                                {feature.dependencies.map((depId) => (
                                  <Badge key={depId} variant="secondary" className="text-xs mr-1 mb-1">
                                    {FEATURES[depId]?.name}
                                  </Badge>
                                ))}
                              </div>
                            ) : (
                              <span className="text-xs text-muted-foreground">None</span>
                            )}
                          </td>

                          {/* Price */}
                          <td className="p-4 text-center">
                            <div className="font-medium">₹{feature.price.toLocaleString("en-IN")}/month</div>
                          </td>

                          {/* Details */}
                          <td className="p-4 text-center">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() => handleFeatureDetails(feature.id)}
                            >
                              <Info className="h-4 w-4" />
                            </Button>
                          </td>

                          {/* Toggle */}
                          <td className="p-4 text-center">
                            <Switch
                              checked={isEnabled}
                              onCheckedChange={(checked) => handleFeatureToggle(feature.id, checked)}
                              disabled={!isEnabled && hasUnmetDependencies && feature.dependencies.length > 0}
                            />
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="subscription" className="space-y-6">
          {/* Company & Billing Info */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-5 w-5" />
                  Billing Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Company Name</p>
                  <p className="font-medium">Your Company Pvt. Ltd.</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">GST Number</p>
                  <p className="font-medium">{invoiceData.gstNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Billing Address</p>
                  <p className="font-medium">
                    123 Business Park, Tech City
                    <br />
                    Bangalore, Karnataka 560001
                    <br />
                    India
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Billing Cycle
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Current Period</p>
                  <p className="font-medium">{invoiceData.billingPeriod}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Next Billing Date</p>
                  <p className="font-medium">{invoiceData.dueDate}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Payment Method</p>
                  <p className="font-medium">Auto-debit (Bank Account)</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Subscription Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileCheck className="h-5 w-5" />
                Current Subscription Details
              </CardTitle>
              <CardDescription>
                Invoice #{invoiceData.invoiceNumber} • Due: {invoiceData.dueDate}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Feature Line Items */}
                <div className="space-y-3">
                  <h4 className="font-medium">Enabled Features</h4>
                  {enabledFeatures.map((featureId) => {
                    const feature = FEATURES[featureId]
                    if (!feature) return null

                    return (
                      <div key={featureId} className="flex justify-between items-center py-2 border-b border-muted">
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className={getCategoryColor(feature.category)}>
                            {feature.category}
                          </Badge>
                          <div>
                            <p className="font-medium">{feature.name}</p>
                            <p className="text-sm text-muted-foreground">Monthly subscription</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{formatCurrency(feature.price)}</p>
                          <p className="text-sm text-muted-foreground">per month</p>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <Separator />

                {/* Tax Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Subtotal</span>
                    <span className="font-medium">{formatCurrency(taxCalculation.subtotal)}</span>
                  </div>

                  {taxCalculation.cgst > 0 && (
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">CGST (9%)</span>
                      <span>{formatCurrency(taxCalculation.cgst)}</span>
                    </div>
                  )}

                  {taxCalculation.sgst > 0 && (
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">SGST (9%)</span>
                      <span>{formatCurrency(taxCalculation.sgst)}</span>
                    </div>
                  )}

                  {taxCalculation.igst > 0 && (
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">IGST (18%)</span>
                      <span>{formatCurrency(taxCalculation.igst)}</span>
                    </div>
                  )}

                  <Separator />

                  <div className="flex justify-between items-center text-lg font-semibold">
                    <span>Total Amount</span>
                    <span>{formatCurrency(taxCalculation.total)}</span>
                  </div>
                </div>

                {/* Tax Compliance Note */}
                <Alert>
                  <FileText className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Tax Compliance:</strong> GST @ 18% is applicable on SaaS services as per Indian tax laws.
                    For intrastate transactions: CGST (9%) + SGST (9%). For interstate: IGST (18%).
                  </AlertDescription>
                </Alert>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button variant="outline" className="flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Download Invoice
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    View Payment History
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Annual Savings Card */}
          <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-800">
                <TrendingUp className="h-5 w-5" />
                Annual Subscription Savings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span>Current Monthly Cost</span>
                  <span className="font-medium">{formatCurrency(taxCalculation.total)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Annual Cost (12 months)</span>
                  <span className="font-medium">{formatCurrency(taxCalculation.total * 12)}</span>
                </div>
                <div className="flex justify-between items-center text-green-700">
                  <span className="font-medium">Annual Plan (10% discount)</span>
                  <span className="font-semibold">{formatCurrency(taxCalculation.total * 12 * 0.9)}</span>
                </div>
                <div className="flex justify-between items-center text-green-800 font-semibold">
                  <span>You Save</span>
                  <span>{formatCurrency(taxCalculation.total * 12 * 0.1)}</span>
                </div>
                <Button className="w-full mt-4 bg-green-600 hover:bg-green-700">Switch to Annual Plan</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dependency Dialog */}
      <Dialog
        open={dependencyDialog.isOpen}
        onOpenChange={(open) => setDependencyDialog((prev) => ({ ...prev, isOpen: open }))}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {dependencyDialog.action === "enable" ? "Enable Dependencies" : "Disable Dependent Features"}
            </DialogTitle>
            <DialogDescription>
              {dependencyDialog.action === "enable"
                ? `To enable ${FEATURES[dependencyDialog.featureId]?.name}, the following dependencies must also be enabled:`
                : `Disabling ${FEATURES[dependencyDialog.featureId]?.name} will also disable the following dependent features:`}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2">
            {dependencyDialog.missingDependencies.map((depId) => (
              <div key={depId} className="flex items-center gap-2 p-2 bg-muted rounded">
                <span className="font-medium">{FEATURES[depId]?.name}</span>
                <Badge variant="outline">{formatCurrency(FEATURES[depId]?.price || 0)}/month</Badge>
              </div>
            ))}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDependencyDialog((prev) => ({ ...prev, isOpen: false }))}>
              Cancel
            </Button>
            <Button onClick={handleDependencyConfirm}>
              {dependencyDialog.action === "enable" ? "Enable All" : "Disable All"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Feature Details Dialog */}
      <Dialog
        open={featureDetailsDialog.isOpen}
        onOpenChange={(open) => setFeatureDetailsDialog((prev) => ({ ...prev, isOpen: open }))}
      >
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="flex items-center gap-2">
                {(() => {
                  const feature = FEATURES[featureDetailsDialog.featureId]
                  const IconComponent = feature ? iconMap[feature.icon as keyof typeof iconMap] : null
                  return (
                    <>
                      {IconComponent && <IconComponent className="h-5 w-5" />}
                      {feature?.name}
                    </>
                  )
                })()}
              </DialogTitle>
            </div>
            <DialogDescription>{FEATURES[featureDetailsDialog.featureId]?.description}</DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {(() => {
              const details = FEATURE_DETAILS[featureDetailsDialog.featureId]
              if (!details) return null

              return (
                <>
                  {/* Demo Button */}
                  {details.videoUrl && (
                    <div className="flex justify-center">
                      <Button
                        onClick={() => openVideoDemo(featureDetailsDialog.featureId)}
                        className="flex items-center gap-2"
                        size="lg"
                      >
                        <Play className="h-4 w-4" />
                        Watch Video Demo ({details.videoDuration})
                      </Button>
                    </div>
                  )}

                  {/* Capabilities */}
                  <div>
                    <h4 className="font-semibold mb-3 text-lg">Key Capabilities</h4>
                    <ul className="space-y-2">
                      {details.capabilities.map((capability, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                          <span className="text-sm">{capability}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h4 className="font-semibold mb-3 text-lg">Business Benefits</h4>
                    <ul className="space-y-2">
                      {details.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-sm">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pricing Info */}
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">Monthly Subscription</h4>
                        <p className="text-sm text-muted-foreground">Includes all features and updates</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">
                          {formatCurrency(FEATURES[featureDetailsDialog.featureId]?.price || 0)}
                        </div>
                        <div className="text-sm text-muted-foreground">per month</div>
                      </div>
                    </div>
                  </div>

                  {/* Dependencies */}
                  {(() => {
                    const feature = FEATURES[featureDetailsDialog.featureId]
                    if (!feature || feature.dependencies.length === 0) return null

                    return (
                      <div>
                        <h4 className="font-semibold mb-3 text-lg">Dependencies</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          This feature requires the following features to be enabled:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {feature.dependencies.map((depId) => (
                            <Badge key={depId} variant="outline">
                              {FEATURES[depId]?.name}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )
                  })()}
                </>
              )
            })()}
          </div>
        </DialogContent>
      </Dialog>

      {/* Video Demo Dialog */}
      <Dialog
        open={videoDemoDialog.isOpen}
        onOpenChange={(open) => {
          if (!open) {
            // Pause video and reset state before closing
            if (videoRef.current) {
              videoRef.current.pause()
              videoRef.current.currentTime = 0
            }
            setVideoPlayerState({
              isPlaying: false,
              currentTime: 0,
              duration: 0,
              volume: 1,
              isMuted: false,
              isFullscreen: false,
            })
          }
          setVideoDemoDialog((prev) => ({ ...prev, isOpen: open }))
        }}
      >
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {(() => {
                const feature = FEATURES[videoDemoDialog.featureId]
                const IconComponent = feature ? iconMap[feature.icon as keyof typeof iconMap] : null
                return (
                  <>
                    {IconComponent && <IconComponent className="h-5 w-5" />}
                    {feature?.name} - Video Demo
                  </>
                )
              })()}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {(() => {
              const details = FEATURE_DETAILS[videoDemoDialog.featureId]
              if (!details) return null

              return (
                <>
                  {/* Video Player */}
                  <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                    <video
                      ref={videoRef}
                      className="w-full h-full"
                      onTimeUpdate={handleTimeUpdate}
                      onLoadedMetadata={handleTimeUpdate}
                      onEnded={() => setVideoPlayerState((prev) => ({ ...prev, isPlaying: false }))}
                      onError={(e) => {
                        console.log("Video error:", e)
                        setVideoPlayerState((prev) => ({ ...prev, isPlaying: false }))
                      }}
                      onAbort={() => {
                        setVideoPlayerState((prev) => ({ ...prev, isPlaying: false }))
                      }}
                      preload="metadata"
                    >
                      <source src={details.videoUrl} type="video/mp4" />
                      <track
                        kind="captions"
                        src={`${details.videoUrl?.replace(".mp4", ".vtt")}`}
                        srcLang="en"
                        label="English"
                        default
                      />
                      Your browser does not support the video tag.
                    </video>

                    {/* Video Controls Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <div className="space-y-3">
                        {/* Progress Bar */}
                        <Slider
                          value={[videoPlayerState.currentTime]}
                          max={videoPlayerState.duration || 100}
                          step={1}
                          onValueChange={handleSeek}
                          className="w-full"
                        />

                        {/* Controls */}
                        <div className="flex items-center justify-between text-white">
                          <div className="flex items-center gap-3">
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-white hover:text-white hover:bg-white/20 p-2"
                              onClick={togglePlayPause}
                            >
                              {videoPlayerState.isPlaying ? (
                                <Pause className="h-5 w-5" />
                              ) : (
                                <Play className="h-5 w-5" />
                              )}
                            </Button>

                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-white hover:text-white hover:bg-white/20 p-2"
                              onClick={() => skipTime(-10)}
                            >
                              <SkipBack className="h-4 w-4" />
                            </Button>

                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-white hover:text-white hover:bg-white/20 p-2"
                              onClick={() => skipTime(10)}
                            >
                              <SkipForward className="h-4 w-4" />
                            </Button>

                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-white hover:text-white hover:bg-white/20 p-2"
                                onClick={toggleMute}
                              >
                                {videoPlayerState.isMuted ? (
                                  <VolumeX className="h-4 w-4" />
                                ) : (
                                  <Volume2 className="h-4 w-4" />
                                )}
                              </Button>
                              <Slider
                                value={[videoPlayerState.isMuted ? 0 : videoPlayerState.volume]}
                                max={1}
                                step={0.1}
                                onValueChange={handleVolumeChange}
                                className="w-20"
                              />
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-sm">
                              {formatTime(videoPlayerState.currentTime)} / {formatTime(videoPlayerState.duration)}
                            </span>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-white hover:text-white hover:bg-white/20 p-2"
                              onClick={() => {
                                if (videoRef.current) {
                                  if (document.fullscreenElement) {
                                    document.exitFullscreen()
                                  } else {
                                    videoRef.current.requestFullscreen()
                                  }
                                }
                              }}
                            >
                              <Maximize className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Video Information */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-3">About this demo:</h4>
                      <div className="space-y-3">
                        <p className="text-sm text-muted-foreground">{details.videoDescription}</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div className="space-y-2">
                            <h5 className="font-medium">What you'll learn:</h5>
                            <ul className="space-y-1 text-muted-foreground">
                              <li>• Complete feature walkthrough</li>
                              <li>• Real-world use cases</li>
                              <li>• Best practices and tips</li>
                              <li>• Common workflow scenarios</li>
                            </ul>
                          </div>
                          <div className="space-y-2">
                            <h5 className="font-medium">Demo highlights:</h5>
                            <ul className="space-y-1 text-muted-foreground">
                              <li>• Step-by-step guidance</li>
                              <li>• Professional narration</li>
                              <li>• Live system demonstration</li>
                              <li>• Practical examples</li>
                            </ul>
                          </div>
                        </div>

                        <div className="bg-amber-50 p-3 rounded-lg border border-amber-200">
                          <div className="flex items-start gap-2">
                            <div className="w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-white text-xs">💡</span>
                            </div>
                            <div>
                              <h5 className="font-medium text-amber-900 mb-1">Pro Tip</h5>
                              <p className="text-sm text-amber-800">
                                Follow along with the demo using the "Try Live Demo" button to practice in real-time.
                                The video includes timestamps for easy navigation to specific topics.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-sm">🎤</span>
                        </div>
                        <div>
                          <h5 className="font-medium text-blue-900 mb-1">Professional Female Voiceover</h5>
                          <p className="text-sm text-blue-700">
                            This demo features clear, step-by-step narration with practical examples and best practices
                            for using this feature effectively in your business workflow. Closed captions are available
                            for accessibility.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        onClick={() => {
                          if (details.demoPath) {
                            window.open(details.demoPath, "_blank")
                          }
                        }}
                        variant="outline"
                        className="flex items-center gap-2"
                      >
                        <Package className="h-4 w-4" />
                        Try Live Demo
                      </Button>
                      <Button
                        onClick={() => {
                          setVideoDemoDialog({ isOpen: false, featureId: "" })
                          setFeatureDetailsDialog({ isOpen: true, featureId: videoDemoDialog.featureId })
                        }}
                        variant="outline"
                      >
                        Back to Details
                      </Button>
                    </div>
                  </div>
                </>
              )
            })()}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
