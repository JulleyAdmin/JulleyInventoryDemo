"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { BreadcrumbNavigation } from "@/components/layout/breadcrumb-navigation"
import { FilterToolbar, type FilterState } from "@/components/stock-health/filter-toolbar"
import VisualSummary from "@/components/stock-health/visual-summary"
import { StockHealthTable, stockItems } from "@/components/stock-health/stock-health-table"
import { useToast } from "@/components/ui/use-toast"
import { Download, RefreshCw } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
} from "recharts"
import { LinkIcon, Link2Icon, X, ChevronLeft, ChevronRight, Filter, AlertTriangle, FileText } from "lucide-react"
import { cn } from "@/lib/utils"
import { jsPDF } from "jspdf"
import "jspdf-autotable"
import { utils, writeFile } from "xlsx"
import { RouteGuard } from "@/lib/features/route-guard"

export default function StockHealthPage() {
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("overview")
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [filters, setFilters] = useState<FilterState>({
    dateType: "grn",
    warehouses: [],
    categories: [],
    item: "",
    showZeroStock: false,
    showExpired: false,
    batchNumber: "",
    statuses: [],
    customAgingRange: null,
  })

  // State for multiple category and warehouse selections
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedWarehouses, setSelectedWarehouses] = useState<string[]>([])

  // Pagination state for Turnover Analysis
  const [movementPage, setMovementPage] = useState(0)
  const movementItemsPerPage = 5

  // Pagination state for Batch Quality Tracking
  const [batchPage, setBatchPage] = useState(0)
  const batchItemsPerPage = 5

  // Sample extended data for items with category and location
  const extendedStockItems = stockItems.map((item) => ({
    ...item,
    category: ["Raw Materials", "Finished Goods", "Packaging", "Spare Parts", "Consumables"][
      Math.floor(Math.random() * 5)
    ],
    categoryId: ["raw", "fg", "pkg", "spare", "cons"][Math.floor(Math.random() * 5)],
    location: ["Main Warehouse", "Production Store", "Distribution Center", "Returns Warehouse", "Quarantine Area"][
      Math.floor(Math.random() * 5)
    ],
    warehouseId: ["wh1", "wh2", "wh3", "wh4", "wh5"][Math.floor(Math.random() * 5)],
  }))

  // Handle category selection (toggle)
  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategories((prev) => {
      if (prev.includes(categoryId)) {
        return prev.filter((id) => id !== categoryId)
      } else {
        return [...prev, categoryId]
      }
    })
  }

  // Handle warehouse selection (toggle)
  const handleWarehouseSelect = (warehouseId: string) => {
    setSelectedWarehouses((prev) => {
      if (prev.includes(warehouseId)) {
        return prev.filter((id) => id !== warehouseId)
      } else {
        return [...prev, warehouseId]
      }
    })
  }

  // Toggle all categories
  const toggleAllCategories = () => {
    if (selectedCategories.length > 0) {
      setSelectedCategories([])
    } else {
      setSelectedCategories(["raw", "fg", "pkg", "spare", "cons"])
    }
  }

  // Toggle all warehouses
  const toggleAllWarehouses = () => {
    if (selectedWarehouses.length > 0) {
      setSelectedWarehouses([])
    } else {
      setSelectedWarehouses(["wh1", "wh2", "wh3", "wh4", "wh5"])
    }
  }

  // Get category name from ID
  const getCategoryName = (categoryId: string) => {
    const categories = {
      raw: "Raw Materials",
      fg: "Finished Goods",
      pkg: "Packaging",
      spare: "Spare Parts",
      cons: "Consumables",
    }
    return categories[categoryId as keyof typeof categories] || categoryId
  }

  // Get warehouse name from ID
  const getWarehouseName = (warehouseId: string) => {
    const warehouses = {
      wh1: "Main Warehouse",
      wh2: "Production Store",
      wh3: "Distribution Center",
      wh4: "Returns Warehouse",
      wh5: "Quarantine Area",
    }
    return warehouses[warehouseId as keyof typeof warehouses] || warehouseId
  }

  // Get filtered items based on selected categories and warehouses
  const getFilteredItems = () => {
    return extendedStockItems.filter((item) => {
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(item.categoryId)
      const matchesWarehouse = selectedWarehouses.length === 0 || selectedWarehouses.includes(item.warehouseId)
      return matchesCategory && matchesWarehouse
    })
  }

  // Calculate total inventory value
  const totalValue = stockItems.reduce((sum, item) => sum + item.totalValue, 0)

  // Calculate items over 90 days
  const itemsOver90Days = stockItems.filter((item) => item.daysInStock > 90).length

  // Handle refresh
  const handleRefresh = () => {
    setIsRefreshing(true)

    // Simulate refresh delay
    setTimeout(() => {
      setIsRefreshing(false)
      toast({
        title: "Data Refreshed",
        description: "Stock health data has been updated.",
      })
    }, 1000)
  }

  // Handle export
  const handleExport = (format: string) => {
    if (format === 'excel') {
      // Export to Excel
      const ws = utils.json_to_sheet(stockItems)
      const wb = utils.book_new()
      utils.book_append_sheet(wb, ws, "Stock Health")
      writeFile(wb, "stock-health-report.xlsx")
      toast({
        title: "Export Successful",
        description: "Stock health data exported to Excel.",
      })
    } else if (format === 'csv') {
      // Export to CSV
      const ws = utils.json_to_sheet(stockItems)
      const csv = utils.sheet_to_csv(ws)
      const blob = new Blob([csv], { type: 'text/csv' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'stock-health-report.csv'
      a.click()
      URL.revokeObjectURL(url)
      toast({
        title: "Export Successful",
        description: "Stock health data exported to CSV.",
      })
    } else if (format === 'pdf') {
      // Export to PDF
      const doc = new jsPDF()
      doc.setFontSize(16)
      doc.text("Stock Health Report", 14, 15)
      doc.setFontSize(10)
      doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 25)
      
      // Add summary
      const criticalCount = stockItems.filter(item => item.riskLevel === 'Critical').length
      const highCount = stockItems.filter(item => item.riskLevel === 'High').length
      doc.text(`Critical Items: ${criticalCount}, High Risk Items: ${highCount}`, 14, 35)
      
      // Add table
      const tableData = stockItems.map(item => [
        item.itemCode,
        item.itemName,
        item.currentStock.toString(),
        item.reorderPoint.toString(),
        item.healthStatus,
        item.riskLevel
      ])
      
      doc.autoTable({
        head: [['Item Code', 'Item Name', 'Stock', 'Reorder', 'Status', 'Risk']],
        body: tableData,
        startY: 45,
        theme: 'grid',
        styles: { fontSize: 8 },
        headStyles: { fillColor: [251, 146, 60] }
      })
      
      doc.save('stock-health-report.pdf')
      toast({
        title: "Export Successful",
        description: "Stock health data exported to PDF.",
      })
    }
  }

  // Calculate aging brackets
  const getAgingBrackets = () => {
    const brackets = [
      { name: "0-30 days", count: 0, value: 0 },
      { name: "31-60 days", count: 0, value: 0 },
      { name: "61-90 days", count: 0, value: 0 },
      { name: "91-180 days", count: 0, value: 0 },
      { name: "181-365 days", count: 0, value: 0 },
      { name: "> 365 days", count: 0, value: 0 },
    ]

    stockItems.forEach((item) => {
      if (item.qtyOnHand <= 0) return

      const days = item.daysInStock
      const value = item.totalValue

      if (days <= 30) {
        brackets[0].count++
        brackets[0].value += value
      } else if (days <= 60) {
        brackets[1].count++
        brackets[1].value += value
      } else if (days <= 90) {
        brackets[2].count++
        brackets[2].value += value
      } else if (days <= 180) {
        brackets[3].count++
        brackets[3].value += value
      } else if (days <= 365) {
        brackets[4].count++
        brackets[4].value += value
      } else {
        brackets[5].count++
        brackets[5].value += value
      }
    })

    return brackets
  }

  // Sample data for turnover analysis
  const movementData = extendedStockItems.map((item) => ({
    ...item,
    turnoverRate: (Math.random() * 10).toFixed(1),
    lastMovement: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
  }))

  // Sample data for batch quality tracking
  const batchData = [
    {
      batch: "B-2023-042",
      itemCode: "SP001",
      item: "Bearing 6201-ZZ",
      received: "2023-04-05",
      expiry: "2025-04-05",
      score: 95,
      status: "Excellent",
    },
    {
      batch: "B-2023-041",
      itemCode: "SP002",
      item: "Hex Bolt M8x25",
      item: "Hex Bolt M8x25",
      received: "2023-04-03",
      expiry: "N/A",
      score: 72,
      status: "Fair",
    },
    {
      batch: "B-2023-040",
      itemCode: "RM001",
      item: "Rubber Gasket",
      received: "2023-04-01",
      expiry: "2024-04-01",
      score: 85,
      status: "Good",
    },
    {
      batch: "B-2023-039",
      itemCode: "CN001",
      item: "Hydraulic Oil",
      received: "2023-03-28",
      expiry: "2024-09-28",
      score: 60,
      status: "Poor",
    },
    {
      batch: "B-2023-038",
      itemCode: "FG001",
      item: "Circuit Board",
      received: "2023-03-25",
      expiry: "N/A",
      score: 90,
      status: "Excellent",
    },
    {
      batch: "B-2023-037",
      itemCode: "RM002",
      item: "Aluminum Sheet",
      received: "2023-03-20",
      expiry: "2024-03-20",
      score: 88,
      status: "Good",
    },
    {
      batch: "B-2023-036",
      itemCode: "PK001",
      item: "Cardboard Box",
      received: "2023-03-15",
      expiry: "2024-03-15",
      score: 92,
      status: "Excellent",
    },
    {
      batch: "B-2023-035",
      itemCode: "SP003",
      item: "O-Ring Set",
      received: "2023-03-10",
      expiry: "2025-03-10",
      score: 78,
      status: "Fair",
    },
    {
      batch: "B-2023-034",
      itemCode: "CN002",
      item: "Lubricant",
      received: "2023-03-05",
      expiry: "2024-03-05",
      score: 65,
      status: "Poor",
    },
    {
      batch: "B-2023-033",
      itemCode: "FG002",
      item: "Control Panel",
      received: "2023-03-01",
      expiry: "N/A",
      score: 93,
      status: "Excellent",
    },
  ]

  // Get paginated movement data
  const getPaginatedMovementData = () => {
    const startIndex = movementPage * movementItemsPerPage
    return movementData.slice(startIndex, startIndex + movementItemsPerPage)
  }

  // Get paginated batch data
  const getPaginatedBatchData = () => {
    const startIndex = batchPage * batchItemsPerPage
    return batchData.slice(startIndex, startIndex + batchItemsPerPage)
  }

  const agingBrackets = getAgingBrackets()
  const totalAgingValue = agingBrackets.reduce((sum, bracket) => sum + bracket.value, 0)

  const [selectedRiskItem, setSelectedRiskItem] = useState(null)
  const [actionPlanDetailsOpen, setActionPlanDetailsOpen] = useState(false)
  const [isGeneratingActionPlan, setIsGeneratingActionPlan] = useState(false)
  const [actionPlan, setActionPlan] = useState(null)
  const [isExportingPdf, setIsExportingPdf] = useState(false)
  const [isExportingWord, setIsExportingWord] = useState(false)
  const [exportSuccess, setExportSuccess] = useState(false)

  // Open action plan details for at-risk items
  const openActionPlanDetails = (item) => {
    setSelectedRiskItem(item)
    setActionPlanDetailsOpen(true)
    setExportSuccess(false)
    setActionPlan(null)
  }

  // Generate action plan based on risk type
  const handleGenerateActionPlan = () => {
    if (actionPlan) return // Plan already generated

    setIsGeneratingActionPlan(true)

    // Simulate API call with timeout
    setTimeout(() => {
      const generatedPlan = {
        id: `AP-${Math.floor(Math.random() * 10000)}`,
        title: `${selectedRiskItem.type} Risk Mitigation Plan`,
        createdAt: new Date().toISOString(),
        riskType: selectedRiskItem.type,
        affectedItems: selectedRiskItem.items || 1,
        steps: generateActionSteps(selectedRiskItem.type),
        expectedOutcome: getExpectedOutcome(selectedRiskItem.type),
        riskLevel: selectedRiskItem.status === "At Risk" ? "High" : "Medium",
        approvalRequired: selectedRiskItem.value > 100000,
        rootCause: getRootCauseByRiskType(selectedRiskItem.type),
        impact: getImpactByRiskType(selectedRiskItem.type),
        recommendations: getRecommendationsByRiskType(selectedRiskItem.type),
        timeline: getTimelineByRiskType(selectedRiskItem.type),
      }

      setActionPlan(generatedPlan)
      setIsGeneratingActionPlan(false)
    }, 2000)
  }

  // Generate action steps based on risk type
  const generateActionSteps = (riskType) => {
    const baseSteps = {
      "Aging Inventory": [
        {
          step: 1,
          title: "Analyze Aging Inventory",
          description: "Review all items with aging concerns and categorize by urgency.",
          assignedTo: "Inventory Analyst",
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          status: "Not Started",
        },
        {
          step: 2,
          title: "Develop Liquidation Strategy",
          description: "Create strategy for moving slow-aging inventory through promotions or alternative channels.",
          assignedTo: "Sales Manager",
          dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          status: "Not Started",
        },
        {
          step: 3,
          title: "Implement Inventory Rotation",
          description: "Establish FIFO procedures and improve inventory rotation practices.",
          assignedTo: "Warehouse Team",
          dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          status: "Not Started",
        },
        {
          step: 4,
          title: "Review Procurement Policies",
          description: "Adjust ordering quantities and frequencies to prevent future aging issues.",
          assignedTo: "Procurement Manager",
          dueDate: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          status: "Not Started",
        },
      ],
      "Low Turnover": [
        {
          step: 1,
          title: "Identify Root Causes",
          description: "Analyze why certain items have low turnover rates.",
          assignedTo: "Inventory Analyst",
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          status: "Not Started",
        },
        {
          step: 2,
          title: "Market Analysis",
          description: "Research market demand and competitive landscape for slow-moving items.",
          assignedTo: "Market Research Team",
          dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          status: "Not Started",
        },
        {
          step: 3,
          title: "Optimize Inventory Levels",
          description: "Adjust safety stock and reorder points for low-turnover items.",
          assignedTo: "Inventory Manager",
          dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          status: "Not Started",
        },
      ],
      "Warehouse Utilization": [
        {
          step: 1,
          title: "Space Utilization Analysis",
          description: "Conduct detailed analysis of warehouse space utilization and bottlenecks.",
          assignedTo: "Warehouse Manager",
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          status: "Not Started",
        },
        {
          step: 2,
          title: "Optimize Layout",
          description: "Redesign warehouse layout for improved efficiency and space utilization.",
          assignedTo: "Operations Team",
          dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          status: "Not Started",
        },
        {
          step: 3,
          title: "Implement Changes",
          description: "Execute layout changes and train staff on new procedures.",
          assignedTo: "Warehouse Team",
          dueDate: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
          status: "Not Started",
        },
      ],
    }

    return baseSteps[riskType] || baseSteps["Aging Inventory"]
  }

  // Helper functions for action plan generation
  const getExpectedOutcome = (riskType) => {
    switch (riskType) {
      case "Aging Inventory":
        return "Reduce aging inventory by 60% within 90 days and improve inventory turnover rate"
      case "Low Turnover":
        return "Increase turnover rate by 40% and optimize inventory investment"
      case "Warehouse Utilization":
        return "Improve warehouse utilization by 25% and reduce operational costs"
      default:
        return "Improve overall inventory health and operational efficiency"
    }
  }

  const getRootCauseByRiskType = (riskType) => {
    switch (riskType) {
      case "Aging Inventory":
        return "Overestimation of demand, inadequate inventory rotation procedures, and lack of regular aging analysis."
      case "Low Turnover":
        return "Market demand changes, seasonal variations, or procurement policies not aligned with actual consumption patterns."
      case "Warehouse Utilization":
        return "Inefficient layout design, poor space allocation, or inadequate warehouse management practices."
      default:
        return "Multiple operational and strategic factors affecting inventory performance."
    }
  }

  const getImpactByRiskType = (riskType) => {
    switch (riskType) {
      case "Aging Inventory":
        return "Increased carrying costs, risk of obsolescence, tied-up working capital, and potential write-offs."
      case "Low Turnover":
        return "Excess inventory investment, increased storage costs, and reduced cash flow efficiency."
      case "Warehouse Utilization":
        return "Increased operational costs, reduced efficiency, and potential capacity constraints."
      default:
        return "Reduced profitability, operational inefficiencies, and suboptimal resource utilization."
    }
  }

  const getRecommendationsByRiskType = (riskType) => {
    switch (riskType) {
      case "Aging Inventory":
        return [
          "Implement automated aging reports and alerts",
          "Establish clear inventory rotation procedures (FIFO/FEFO)",
          "Develop liquidation strategies for slow-moving items",
          "Review and adjust safety stock levels",
          "Create promotional strategies for aging inventory",
        ]
      case "Low Turnover":
        return [
          "Conduct demand forecasting analysis",
          "Optimize reorder points and quantities",
          "Consider alternative suppliers or products",
          "Implement ABC analysis for better categorization",
          "Develop market-driven procurement strategies",
        ]
      case "Warehouse Utilization":
        return [
          "Optimize warehouse layout and storage systems",
          "Implement efficient picking and storage procedures",
          "Consider automation for high-volume areas",
          "Improve inventory placement strategies",
          "Regular space utilization monitoring and optimization",
        ]
      default:
        return [
          "Conduct comprehensive inventory health assessment",
          "Implement data-driven inventory management practices",
          "Establish regular monitoring and review processes",
          "Develop performance metrics and KPIs",
          "Provide training on best practices",
        ]
    }
  }

  const getTimelineByRiskType = (riskType) => {
    switch (riskType) {
      case "Aging Inventory":
        return "4-6 weeks"
      case "Low Turnover":
        return "6-8 weeks"
      case "Warehouse Utilization":
        return "8-12 weeks"
      default:
        return "4-8 weeks"
    }
  }

  // Generate and download PDF
  const handleExportToPdf = () => {
    if (!actionPlan) return

    setIsExportingPdf(true)

    try {
      // Create new PDF document
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      })

      // Add header
      doc.setFontSize(20)
      doc.setTextColor(0, 0, 0)
      doc.text(actionPlan.title, 15, 20)

      // Add metadata
      doc.setFontSize(10)
      doc.setTextColor(100, 100, 100)
      doc.text(`Plan ID: ${actionPlan.id} | Created: ${new Date(actionPlan.createdAt).toLocaleDateString()}`, 15, 27)
      doc.text(`For: ${selectedRiskItem.name}`, 15, 32)

      // Add risk assessment section
      doc.setFillColor(240, 240, 240)
      doc.rect(15, 37, 180, 25, "F")
      doc.setFontSize(12)
      doc.setTextColor(0, 0, 0)
      doc.text("Risk Assessment", 20, 45)

      doc.setFontSize(10)
      doc.text(`Risk Type: ${actionPlan.riskType}`, 20, 52)
      doc.text(`Affected Items: ${actionPlan.affectedItems}`, 80, 52)
      doc.text(`Risk Level: ${actionPlan.riskLevel}`, 140, 52)
      doc.text(`Current Value: ₹${selectedRiskItem.value?.toLocaleString()}`, 20, 58)
      doc.text(`Timeline: ${actionPlan.timeline}`, 80, 58)

      // Add expected outcome section
      doc.setFillColor(230, 247, 230)
      doc.rect(15, 67, 180, 20, "F")
      doc.setFontSize(12)
      doc.setTextColor(0, 100, 0)
      doc.text("Expected Outcome", 20, 75)
      doc.setFontSize(10)
      doc.setTextColor(0, 0, 0)
      const outcomeLines = doc.splitTextToSize(actionPlan.expectedOutcome, 170)
      doc.text(outcomeLines, 20, 82)

      // Add root cause section
      let currentY = 95
      doc.setFontSize(12)
      doc.setTextColor(0, 0, 0)
      doc.text("Root Cause Analysis", 15, currentY)
      doc.setFontSize(10)
      const rootCauseLines = doc.splitTextToSize(actionPlan.rootCause, 170)
      currentY += 7
      doc.text(rootCauseLines, 15, currentY)
      currentY += rootCauseLines.length * 5 + 10

      // Add business impact section
      doc.setFontSize(12)
      doc.text("Business Impact", 15, currentY)
      doc.setFontSize(10)
      const impactLines = doc.splitTextToSize(actionPlan.impact, 170)
      currentY += 7
      doc.text(impactLines, 15, currentY)
      currentY += impactLines.length * 5 + 10

      // Add recommendations section
      doc.setFontSize(12)
      doc.text("Recommendations", 15, currentY)
      doc.setFontSize(10)
      currentY += 7
      actionPlan.recommendations.forEach((rec) => {
        const recLines = doc.splitTextToSize(`• ${rec}`, 170)
        doc.text(recLines, 15, currentY)
        currentY += recLines.length * 5 + 2
      })

      // Add new page for action steps
      doc.addPage()
      doc.setFontSize(14)
      doc.text("Action Plan Steps", 15, 20)

      // Create table manually for action steps
      const tableStartY = 30
      const rowHeight = 15
      const colWidths = [15, 50, 40, 30, 25, 25] // Column widths
      const colPositions = [15, 30, 80, 120, 150, 175] // X positions for each column

      // Table headers
      doc.setFillColor(66, 139, 202)
      doc.rect(15, tableStartY, 180, rowHeight, "F")
      doc.setTextColor(255, 255, 255)
      doc.setFontSize(10)
      doc.text("Step", colPositions[0] + 2, tableStartY + 10)
      doc.text("Task", colPositions[1] + 2, tableStartY + 10)
      doc.text("Assigned To", colPositions[2] + 2, tableStartY + 10)
      doc.text("Due Date", colPositions[3] + 2, tableStartY + 10)
      doc.text("Status", colPositions[4] + 2, tableStartY + 10)

      // Table rows
      doc.setTextColor(0, 0, 0)
      doc.setFontSize(9)
      let rowY = tableStartY + rowHeight

      actionPlan.steps.forEach((step, index) => {
        // Alternate row colors
        if (index % 2 === 0) {
          doc.setFillColor(249, 249, 249)
          doc.rect(15, rowY, 180, rowHeight * 2, "F")
        }

        // Draw cell borders
        doc.setDrawColor(221, 221, 221)
        for (let i = 0; i < colPositions.length; i++) {
          const width = i < colPositions.length - 1 ? colPositions[i + 1] - colPositions[i] : 195 - colPositions[i]
          doc.rect(colPositions[i], rowY, width, rowHeight * 2)
        }

        // Add text content
        doc.text(step.step.toString(), colPositions[0] + 2, rowY + 8)

        // Split long text for task title and description
        const taskTitle = doc.splitTextToSize(step.title, colWidths[1] - 4)
        const taskDesc = doc.splitTextToSize(step.description, colWidths[1] - 4)
        doc.text(taskTitle, colPositions[1] + 2, rowY + 6)
        doc.setFontSize(8)
        doc.text(taskDesc, colPositions[1] + 2, rowY + 12)
        doc.setFontSize(9)

        doc.text(step.assignedTo, colPositions[2] + 2, rowY + 8)
        doc.text(step.dueDate, colPositions[3] + 2, rowY + 8)
        doc.text(step.status, colPositions[4] + 2, rowY + 8)

        rowY += rowHeight * 2
      })

      // Add approval note if required
      if (actionPlan.approvalRequired) {
        const noteY = rowY + 10
        doc.setFillColor(255, 240, 230)
        doc.rect(15, noteY, 180, 15, "F")
        doc.setFontSize(10)
        doc.setTextColor(200, 100, 0)
        doc.text("Note: This action plan requires management approval before implementation.", 20, noteY + 8)
      }

      // Add footer with date
      const pageCount = doc.getNumberOfPages()
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i)
        doc.setFontSize(8)
        doc.setTextColor(150, 150, 150)
        doc.text(
          `Generated on ${new Date().toLocaleDateString()} | Page ${i} of ${pageCount}`,
          15,
          doc.internal.pageSize.height - 10,
        )
      }

      // Save the PDF
      doc.save(`${actionPlan.id}_${actionPlan.riskType.replace(/\s+/g, "_")}_Action_Plan.pdf`)

      // Update UI state
      setIsExportingPdf(false)
      setExportSuccess(true)
      toast({
        title: "PDF Export Complete",
        description: "Action plan has been exported to PDF successfully.",
      })
      setTimeout(() => setExportSuccess(false), 3000)
    } catch (error) {
      console.error("Error generating PDF:", error)
      setIsExportingPdf(false)
      toast({
        title: "Export Failed",
        description: "There was an error generating the PDF. Please try again.",
        variant: "destructive",
      })
    }
  }

  // Export to Word (DOCX)
  const handleExportToWord = () => {
    if (!actionPlan) return

    setIsExportingWord(true)

    try {
      // Create HTML content for Word document
      const htmlContent = `
        <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word'>
        <head>
          <meta charset="utf-8">
          <title>${actionPlan.title}</title>
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; margin: 20px; }
            h1 { color: #333; font-size: 24px; margin-bottom: 5px; }
            h2 { color: #444; font-size: 18px; margin-top: 20px; margin-bottom: 10px; }
            h3 { color: #555; font-size: 16px; margin-top: 15px; margin-bottom: 5px; }
            .meta { color: #777; font-size: 12px; margin-bottom: 20px; }
            .risk-assessment { background-color: #f5f5f5; padding: 15px; margin-bottom: 20px; border-radius: 5px; }
            .expected-outcome { background-color: #e6f7e6; padding: 15px; margin-bottom: 20px; border-radius: 5px; color: #006600; }
            .section { margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; margin-top: 10px; }
            th { background-color: #4285f4; color: white; text-align: left; padding: 8px; }
            td { border: 1px solid #ddd; padding: 8px; }
            tr:nth-child(even) { background-color: #f9f9f9; }
            .approval-note { background-color: #fff4e5; padding: 10px; border-left: 4px solid #ff9800; margin-top: 20px; }
            ul { margin-top: 5px; }
            li { margin-bottom: 5px; }
          </style>
        </head>
        <body>
          <h1>${actionPlan.title}</h1>
          <div class="meta">
            Plan ID: ${actionPlan.id} | Created: ${new Date(actionPlan.createdAt).toLocaleDateString()}<br>
            For: ${selectedRiskItem.name}
          </div>
          
          <div class="risk-assessment">
            <h2>Risk Assessment</h2>
            <table>
              <tr>
                <td><strong>Risk Type:</strong> ${actionPlan.riskType}</td>
                <td><strong>Affected Items:</strong> ${actionPlan.affectedItems}</td>
              </tr>
              <tr>
                <td><strong>Risk Level:</strong> ${actionPlan.riskLevel}</td>
                <td><strong>Current Value:</strong> ₹${selectedRiskItem.value?.toLocaleString()}</td>
              </tr>
              <tr>
                <td><strong>Timeline:</strong> ${actionPlan.timeline}</td>
                <td><strong>Approval Required:</strong> ${actionPlan.approvalRequired ? "Yes" : "No"}</td>
              </tr>
            </table>
          </div>
          
          <div class="expected-outcome">
            <h2>Expected Outcome</h2>
            <p>${actionPlan.expectedOutcome}</p>
          </div>
          
          <div class="section">
            <h2>Root Cause Analysis</h2>
            <p>${actionPlan.rootCause}</p>
          </div>
          
          <div class="section">
            <h2>Business Impact</h2>
            <p>${actionPlan.impact}</p>
          </div>
          
          <div class="section">
            <h2>Recommendations</h2>
            <ul>
              ${actionPlan.recommendations.map((rec) => `<li>${rec}</li>`).join("")}
            </ul>
          </div>
          
          <div class="section">
            <h2>Action Plan Steps</h2>
            <table>
              <tr>
                <th>Step</th>
                <th>Task</th>
                <th>Description</th>
                <th>Assigned To</th>
                <th>Due Date</th>
                <th>Status</th>
              </tr>
              ${actionPlan.steps
                .map(
                  (step) => `
                <tr>
                  <td>${step.step}</td>
                  <td>${step.title}</td>
                  <td>${step.description}</td>
                  <td>${step.assignedTo}</td>
                  <td>${step.dueDate}</td>
                  <td>${step.status}</td>
                </tr>
              `,
                )
                .join("")}
            </table>
          </div>
          
          ${
            actionPlan.approvalRequired
              ? `<div class="approval-note">
                <strong>Note:</strong> This action plan requires management approval before implementation.
              </div>`
              : ""
          }
          
          <div style="margin-top: 30px; font-size: 11px; color: #999;">
            Generated on ${new Date().toLocaleDateString()} by Inventory Management System
          </div>
        </body>
        </html>
      `

      // Convert HTML to Blob
      const blob = new Blob([htmlContent], { type: "application/msword" })

      // Create download link
      const link = document.createElement("a")
      link.href = URL.createObjectURL(blob)
      link.download = `${actionPlan.id}_${actionPlan.riskType.replace(/\s+/g, "_")}_Action_Plan.doc`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(link.href)

      // Update UI state
      setIsExportingWord(false)
      setExportSuccess(true)
      toast({
        title: "Word Export Complete",
        description: "Action plan has been exported to Word document successfully.",
      })
      setTimeout(() => setExportSuccess(false), 3000)
    } catch (error) {
      console.error("Error generating Word document:", error)
      setIsExportingWord(false)
      toast({
        title: "Export Failed",
        description: "There was an error generating the Word document. Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <RouteGuard
      feature="valuationReports"
      fallbackMessage="Valuation Reports feature is not available with your current subscription. Please enable it in Feature Management to access this functionality."
    >
      <div className="space-y-6">
        <BreadcrumbNavigation
          items={[
            { title: "Inventory", href: "/inventory" },
            { title: "Stock Health", href: "/inventory/stock-health" },
          ]}
        />

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Stock Health</h1>
            <p className="text-muted-foreground">Monitor and optimize your inventory health metrics</p>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
              <RefreshCw className={`mr-2 h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => handleExport("excel")}>Export as Excel</DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleExport("pdf")}>Export as PDF</DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleExport("csv")}>Export as CSV</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="aging">Aging Analysis</TabsTrigger>
            <TabsTrigger value="movement">Turnover Analysis</TabsTrigger>
            <TabsTrigger value="quality">Quality & Expiry</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <Card>
              <CardContent className="pt-6">
                <FilterToolbar filters={filters} onFilterChange={setFilters} onRefresh={handleRefresh} />
              </CardContent>
            </Card>

            <VisualSummary totalValue={totalValue} itemsOver90Days={itemsOver90Days} />

            <Card>
              <CardContent className="pt-6">
                <StockHealthTable data={stockItems} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="aging" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Inventory Aging Analysis</CardTitle>
                <CardDescription>Distribution of inventory by age</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {agingBrackets.map((bracket, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-3 h-3 rounded-full ${
                              i <= 2
                                ? "bg-green-500"
                                : i <= 3
                                  ? "bg-yellow-500"
                                  : i <= 4
                                    ? "bg-orange-500"
                                    : "bg-red-500"
                            }`}
                          />
                          <span className="font-medium">{bracket.name}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm">{bracket.count} items</span>
                          <span className="text-sm font-medium">₹{bracket.value.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="h-2 w-full rounded-full bg-muted">
                        <div
                          className={`h-full rounded-full ${
                            i <= 2 ? "bg-green-500" : i <= 3 ? "bg-yellow-500" : i <= 4 ? "bg-orange-500" : "bg-red-500"
                          }`}
                          style={{
                            width: `${totalAgingValue > 0 ? Math.round((bracket.value / totalAgingValue) * 100) : 0}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2 mb-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div>
                    <CardTitle>Aging by Category</CardTitle>
                    <CardDescription>Average age of inventory by category</CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "rounded-full",
                      selectedCategories.length > 0 ? "text-primary bg-primary/10" : "text-muted-foreground",
                    )}
                    onClick={toggleAllCategories}
                    title={selectedCategories.length > 0 ? "Clear all categories" : "Select all categories"}
                  >
                    {selectedCategories.length > 0 ? (
                      <LinkIcon className="h-4 w-4" />
                    ) : (
                      <Link2Icon className="h-4 w-4" />
                    )}
                  </Button>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Category</TableHead>
                        <TableHead>Avg Age (Days)</TableHead>
                        <TableHead>Value</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Action</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        {
                          id: "raw",
                          category: "Raw Materials",
                          avgAge: 45,
                          value: 125000,
                          status: "Healthy",
                          type: "Category",
                        },
                        {
                          id: "fg",
                          category: "Finished Goods",
                          avgAge: 62,
                          value: 230000,
                          status: "Fair",
                          type: "Category",
                        },
                        {
                          id: "pkg",
                          category: "Packaging",
                          avgAge: 38,
                          value: 45000,
                          status: "Healthy",
                          type: "Category",
                        },
                        {
                          id: "spare",
                          category: "Spare Parts",
                          avgAge: 120,
                          value: 85000,
                          status: "At Risk",
                          type: "Aging Inventory",
                        },
                        {
                          id: "cons",
                          category: "Consumables",
                          avgAge: 75,
                          value: 35000,
                          status: "Fair",
                          type: "Category",
                        },
                      ].map((category, i) => (
                        <TableRow
                          key={i}
                          className={cn(
                            "cursor-pointer hover:bg-muted/50",
                            selectedCategories.includes(category.id) ? "bg-primary/5" : "",
                          )}
                          onClick={() => handleCategorySelect(category.id)}
                        >
                          <TableCell className="font-medium">{category.category}</TableCell>
                          <TableCell>{category.avgAge}</TableCell>
                          <TableCell>₹{category.value.toLocaleString()}</TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className={
                                category.status === "Healthy"
                                  ? "bg-green-500/10 text-green-500"
                                  : category.status === "Fair"
                                    ? "bg-yellow-500/10 text-yellow-500"
                                    : "bg-red-500/10 text-red-500"
                              }
                            >
                              {category.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {category.status === "At Risk" && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  openActionPlanDetails({
                                    ...category,
                                    name: category.category,
                                    items: Math.floor(Math.random() * 20) + 5,
                                  })
                                }}
                                className="h-8 w-8 p-0"
                                title="Generate Action Plan"
                              >
                                <FileText className="h-4 w-4" />
                              </Button>
                            )}
                          </TableCell>
                          <TableCell>
                            {selectedCategories.includes(category.id) && <LinkIcon className="h-4 w-4 text-primary" />}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div>
                    <CardTitle>Aging by Warehouse</CardTitle>
                    <CardDescription>Average age of inventory by warehouse</CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "rounded-full",
                      selectedWarehouses.length > 0 ? "text-primary bg-primary/10" : "text-muted-foreground",
                    )}
                    onClick={toggleAllWarehouses}
                    title={selectedWarehouses.length > 0 ? "Clear all warehouses" : "Select all warehouses"}
                  >
                    {selectedWarehouses.length > 0 ? (
                      <LinkIcon className="h-4 w-4" />
                    ) : (
                      <Link2Icon className="h-4 w-4" />
                    )}
                  </Button>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Warehouse</TableHead>
                        <TableHead>Avg Age (Days)</TableHead>
                        <TableHead>Value</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Action</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        {
                          id: "wh1",
                          warehouse: "Main Warehouse",
                          avgAge: 58,
                          value: 320000,
                          status: "Fair",
                          type: "Warehouse Utilization",
                        },
                        {
                          id: "wh2",
                          warehouse: "Production Store",
                          avgAge: 32,
                          value: 85000,
                          status: "Healthy",
                          type: "Warehouse",
                        },
                        {
                          id: "wh3",
                          warehouse: "Distribution Center",
                          avgAge: 45,
                          value: 175000,
                          status: "Healthy",
                          type: "Warehouse",
                        },
                        {
                          id: "wh4",
                          warehouse: "Returns Warehouse",
                          avgAge: 110,
                          value: 45000,
                          status: "At Risk",
                          type: "Aging Inventory",
                        },
                        {
                          id: "wh5",
                          warehouse: "Quarantine Area",
                          avgAge: 15,
                          value: 25000,
                          status: "Healthy",
                          type: "Warehouse",
                        },
                      ].map((warehouse, i) => (
                        <TableRow
                          key={i}
                          className={cn(
                            "cursor-pointer hover:bg-muted/50",
                            selectedWarehouses.includes(warehouse.id) ? "bg-primary/5" : "",
                          )}
                          onClick={() => handleWarehouseSelect(warehouse.id)}
                        >
                          <TableCell className="font-medium">{warehouse.warehouse}</TableCell>
                          <TableCell>{warehouse.avgAge}</TableCell>
                          <TableCell>₹{warehouse.value.toLocaleString()}</TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className={
                                warehouse.status === "Healthy"
                                  ? "bg-green-500/10 text-green-500"
                                  : warehouse.status === "Fair"
                                    ? "bg-yellow-500/10 text-yellow-500"
                                    : "bg-red-500/10 text-red-500"
                              }
                            >
                              {warehouse.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {warehouse.status === "At Risk" && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  openActionPlanDetails({
                                    ...warehouse,
                                    name: warehouse.warehouse,
                                    items: Math.floor(Math.random() * 15) + 3,
                                  })
                                }}
                                className="h-8 w-8 p-0"
                                title="Generate Action Plan"
                              >
                                <FileText className="h-4 w-4" />
                              </Button>
                            )}
                          </TableCell>
                          <TableCell>
                            {selectedWarehouses.includes(warehouse.id) && <LinkIcon className="h-4 w-4 text-primary" />}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            {(selectedCategories.length > 0 || selectedWarehouses.length > 0) && (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div>
                    <div className="flex items-center">
                      <CardTitle>Aging by Item</CardTitle>
                    </div>
                    <CardDescription>Age of inventory by specific items</CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    {selectedCategories.length > 0 && (
                      <div className="flex items-center">
                        <Badge variant="outline" className="bg-primary/5 text-primary mr-1">
                          <Filter className="h-3 w-3 mr-1" />
                          Categories: {selectedCategories.length}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => setSelectedCategories([])}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    )}
                    {selectedWarehouses.length > 0 && (
                      <div className="flex items-center">
                        <Badge variant="outline" className="bg-primary/5 text-primary mr-1">
                          <Filter className="h-3 w-3 mr-1" />
                          Warehouses: {selectedWarehouses.length}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => setSelectedWarehouses([])}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSelectedCategories([])
                        setSelectedWarehouses([])
                      }}
                      className="text-xs"
                    >
                      Clear all
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {selectedCategories.map((categoryId) => (
                        <Badge key={categoryId} variant="secondary" className="flex items-center gap-1">
                          Category: {getCategoryName(categoryId)}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-4 w-4 p-0 ml-1"
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedCategories((prev) => prev.filter((id) => id !== categoryId))
                            }}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </Badge>
                      ))}
                      {selectedWarehouses.map((warehouseId) => (
                        <Badge key={warehouseId} variant="secondary" className="flex items-center gap-1">
                          Warehouse: {getWarehouseName(warehouseId)}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-4 w-4 p-0 ml-1"
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedWarehouses((prev) => prev.filter((id) => id !== warehouseId))
                            }}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Item Code</TableHead>
                        <TableHead>Item Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Age (Days)</TableHead>
                        <TableHead>Value</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {getFilteredItems().map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="font-medium">{item.itemCode}</TableCell>
                          <TableCell>{item.itemName}</TableCell>
                          <TableCell>{item.category}</TableCell>
                          <TableCell>{item.location}</TableCell>
                          <TableCell>{item.daysInStock}</TableCell>
                          <TableCell>₹{item.totalValue.toLocaleString()}</TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className={
                                item.daysInStock < 30
                                  ? "bg-green-500/10 text-green-500"
                                  : item.daysInStock < 90
                                    ? "bg-yellow-500/10 text-yellow-500"
                                    : "bg-red-500/10 text-red-500"
                              }
                            >
                              {item.daysInStock < 30 ? "Healthy" : item.daysInStock < 90 ? "Fair" : "At Risk"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {getFilteredItems().length > 10 && (
                    <Button variant="outline" className="w-full mt-4">
                      View all items
                    </Button>
                  )}
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="movement" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Turnover Analysis</CardTitle>
                  <CardDescription>Inventory turnover by category</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {[
                      { category: "Raw Materials", turnover: 4.2, target: 5.0 },
                      { category: "Finished Goods", turnover: 6.8, target: 6.0 },
                      { category: "Packaging", turnover: 7.5, target: 8.0 },
                      { category: "Spare Parts", turnover: 1.2, target: 3.0 },
                      { category: "Consumables", turnover: 9.3, target: 10.0 },
                    ].map((item, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{item.category}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{item.turnover.toFixed(1)}x</span>
                            <span className="text-xs text-muted-foreground">Target: {item.target.toFixed(1)}x</span>
                          </div>
                        </div>
                        <div className="h-2 w-full rounded-full bg-muted">
                          <div
                            className={`h-full rounded-full ${
                              item.turnover >= item.target
                                ? "bg-green-500"
                                : item.turnover >= item.target * 0.8
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                            }`}
                            style={{ width: `${Math.min((item.turnover / item.target) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Movement Trends</CardTitle>
                  <CardDescription>Inventory movement over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="text-2xl font-bold">5.4x</div>
                        <div className="text-sm text-muted-foreground">Average Turnover Rate</div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-2xl font-bold">67.5 days</div>
                        <div className="text-sm text-muted-foreground">Average Days in Stock</div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-2xl font-bold">82%</div>
                        <div className="text-sm text-muted-foreground">Stock Utilization</div>
                      </div>
                    </div>

                    <div className="h-[200px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                          data={[
                            { month: "Jan", turnover: 4.2, target: 5.0 },
                            { month: "Feb", turnover: 4.5, target: 5.0 },
                            { month: "Mar", turnover: 5.1, target: 5.0 },
                            { month: "Apr", turnover: 5.3, target: 5.0 },
                            { month: "May", turnover: 5.7, target: 5.0 },
                            { month: "Jun", turnover: 6.2, target: 5.0 },
                          ]}
                          margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <RechartsTooltip />
                          <Legend />
                          <Line type="monotone" dataKey="turnover" stroke="#3b82f6" strokeWidth={2} />
                          <Line
                            type="monotone"
                            dataKey="target"
                            stroke="#f97316"
                            strokeWidth={2}
                            strokeDasharray="5 5"
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Turnover Analysis</CardTitle>
                <CardDescription>Detailed turnover analysis by item</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Turnover Rate</TableHead>
                      <TableHead>Days in Stock</TableHead>
                      <TableHead>Last Movement</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getPaginatedMovementData().map((item, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium">{item.itemName}</TableCell>
                        <TableCell>{item.category}</TableCell>
                        <TableCell>{item.turnoverRate}</TableCell>
                        <TableCell>{item.daysInStock}</TableCell>
                        <TableCell>{item.lastMovement}</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={
                              item.daysInStock < 30
                                ? "bg-green-500/10 text-green-500"
                                : item.daysInStock < 90
                                  ? "bg-yellow-500/10 text-yellow-500"
                                  : "bg-red-500/10 text-red-500"
                            }
                          >
                            {item.daysInStock < 30 ? "Fast Moving" : item.daysInStock < 90 ? "Normal" : "Slow Moving"}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setMovementPage((prev) => Math.max(0, prev - 1))}
                  disabled={movementPage === 0}
                >
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>
                <div className="text-sm text-muted-foreground">
                  Page {movementPage + 1} of {Math.ceil(movementData.length / movementItemsPerPage)}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setMovementPage((prev) =>
                      Math.min(Math.ceil(movementData.length / movementItemsPerPage) - 1, prev + 1),
                    )
                  }
                  disabled={movementPage >= Math.ceil(movementData.length / movementItemsPerPage) - 1}
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="quality" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Expiry Analysis</CardTitle>
                  <CardDescription>Items by expiry timeframe</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { label: "Expired", count: 12, total: 100, color: "bg-red-500" },
                      { label: "Expiring in 30 days", count: 18, total: 100, color: "bg-orange-500" },
                      { label: "Expiring in 90 days", count: 25, total: 100, color: "bg-yellow-500" },
                      { label: "Expiring in 180 days", count: 15, total: 100, color: "bg-green-500" },
                      { label: "No expiry concerns", count: 30, total: 100, color: "bg-blue-500" },
                    ].map((item, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{item.label}</span>
                          <span className="text-sm text-muted-foreground">
                            {item.count} items ({Math.round((item.count / item.total) * 100)}%)
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-muted">
                          <div
                            className={`h-full rounded-full ${item.color}`}
                            style={{
                              width: `${Math.round((item.count / item.total) * 100)}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quality Issues</CardTitle>
                  <CardDescription>Items with reported quality problems</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        item: "Bearing 6201-ZZ",
                        issue: "Rust formation",
                        reported: "2023-04-02",
                        status: "Under Investigation",
                        quantity: 15,
                      },
                      {
                        item: "Hex Bolt M8x25",
                        issue: "Incorrect threading",
                        reported: "2023-04-01",
                        status: "Quarantined",
                        quantity: 200,
                      },
                      {
                        item: "Rubber Gasket",
                        issue: "Size variation",
                        reported: "2023-03-28",
                        status: "Supplier Notified",
                        quantity: 50,
                      },
                      {
                        item: "Hydraulic Oil",
                        issue: "Contamination",
                        reported: "2023-03-25",
                        status: "Rejected",
                        quantity: 5,
                      },
                      {
                        item: "Circuit Board",
                        issue: "Component failure",
                        reported: "2023-03-20",
                        status: "Resolved",
                        quantity: 10,
                      },
                    ].map((issue, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-lg border">
                        <div className="space-y-1">
                          <p className="text-sm font-medium">{issue.item}</p>
                          <p className="text-xs text-muted-foreground">{issue.issue}</p>
                          <p className="text-xs text-muted-foreground">Reported: {issue.reported}</p>
                        </div>
                        <div className="text-right">
                          <Badge
                            variant="outline"
                            className={
                              issue.status === "Resolved"
                                ? "bg-green-500/10 text-green-500"
                                : issue.status === "Rejected"
                                  ? "bg-red-500/10 text-red-500"
                                  : "bg-yellow-500/10 text-yellow-500"
                            }
                          >
                            {issue.status}
                          </Badge>
                          <p className="text-xs text-muted-foreground mt-1">{issue.quantity} units affected</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Batch Quality Tracking</CardTitle>
                <CardDescription>Quality metrics by batch</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Batch Number</TableHead>
                      <TableHead>Item Code</TableHead>
                      <TableHead>Item</TableHead>
                      <TableHead>Received Date</TableHead>
                      <TableHead>Expiry Date</TableHead>
                      <TableHead>Quality Score</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getPaginatedBatchData().map((batch, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium">{batch.batch}</TableCell>
                        <TableCell>{batch.itemCode}</TableCell>
                        <TableCell>{batch.item}</TableCell>
                        <TableCell>{batch.received}</TableCell>
                        <TableCell>{batch.expiry}</TableCell>
                        <TableCell>{batch.score}/100</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={
                              batch.status === "Excellent"
                                ? "bg-green-500/10 text-green-500"
                                : batch.status === "Good"
                                  ? "bg-blue-500/10 text-blue-500"
                                  : batch.status === "Fair"
                                    ? "bg-yellow-500/10 text-yellow-500"
                                    : "bg-red-500/10 text-red-500"
                            }
                          >
                            {batch.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setBatchPage((prev) => Math.max(0, prev - 1))}
                  disabled={batchPage === 0}
                >
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>
                <div className="text-sm text-muted-foreground">
                  Page {batchPage + 1} of {Math.ceil(batchData.length / batchItemsPerPage)}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setBatchPage((prev) => Math.min(Math.ceil(batchData.length / batchItemsPerPage) - 1, prev + 1))
                  }
                  disabled={batchPage >= Math.ceil(batchData.length / batchItemsPerPage) - 1}
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
        {/* Action Plan Details Dialog */}
        {selectedRiskItem && actionPlanDetailsOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center"
            onClick={() => setActionPlanDetailsOpen(false)}
          >
            <div className="fixed inset-0 bg-black/80" aria-hidden="true" />
            <div
              className="relative bg-background rounded-lg shadow-lg max-w-4xl w-full p-6 overflow-auto max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
            >
              <button
                className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                onClick={() => {
                  setActionPlanDetailsOpen(false)
                  setActionPlan(null)
                  setIsGeneratingActionPlan(false)
                  setExportSuccess(false)
                }}
              >
                <X className="h-4 w-4" />
                <span className="sr-only">Close</span>
              </button>

              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold">Risk Mitigation Plan</h2>
                  <p className="text-muted-foreground">
                    Action plan for {selectedRiskItem.name} - {selectedRiskItem.type} Risk
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  <Card className="border-l-4 border-l-orange-500">
                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-orange-100 rounded-lg">
                          <AlertTriangle className="h-5 w-5 text-orange-600" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">Risk Assessment</CardTitle>
                          <CardDescription>Current risk analysis and impact evaluation</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-2xl font-bold text-gray-900">{selectedRiskItem.type}</div>
                          <div className="text-sm text-gray-600 mt-1">Risk Type</div>
                        </div>
                        <div className="text-center p-4 bg-blue-50 rounded-lg">
                          <div className="text-2xl font-bold text-blue-900">{selectedRiskItem.items || 1}</div>
                          <div className="text-sm text-blue-600 mt-1">Affected Items</div>
                        </div>
                        <div className="text-center p-4 bg-green-50 rounded-lg">
                          <div className="text-2xl font-bold text-green-900">
                            ₹{selectedRiskItem.value?.toLocaleString()}
                          </div>
                          <div className="text-sm text-green-600 mt-1">Current Value</div>
                        </div>
                        <div className="text-center p-4 bg-red-50 rounded-lg">
                          <div className="flex items-center justify-center">
                            <Badge
                              variant="outline"
                              className={`text-lg px-3 py-1 ${
                                selectedRiskItem.status === "At Risk"
                                  ? "bg-red-100 text-red-800 border-red-300"
                                  : "bg-yellow-100 text-yellow-800 border-yellow-300"
                              }`}
                            >
                              {selectedRiskItem.status === "At Risk" ? "High" : "Medium"}
                            </Badge>
                          </div>
                          <div className="text-sm text-red-600 mt-1">Risk Level</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {actionPlan && (
                  <Card>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-center">
                        <div>
                          <CardTitle className="text-base">Action Plan: {actionPlan.title}</CardTitle>
                          <CardDescription>
                            Plan ID: {actionPlan.id} | Created: {new Date(actionPlan.createdAt).toLocaleDateString()}
                          </CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          {exportSuccess ? (
                            <Badge className="bg-green-100 text-green-800">Export Complete</Badge>
                          ) : (
                            <>
                              <Button variant="outline" size="sm" onClick={handleExportToPdf} disabled={isExportingPdf}>
                                {isExportingPdf ? (
                                  <>
                                    <span className="animate-spin mr-2">⏳</span>
                                    Exporting...
                                  </>
                                ) : (
                                  <>
                                    <FileText className="h-4 w-4 mr-2" />
                                    Export PDF
                                  </>
                                )}
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={handleExportToWord}
                                disabled={isExportingWord}
                              >
                                {isExportingWord ? (
                                  <>
                                    <span className="animate-spin mr-2">⏳</span>
                                    Exporting...
                                  </>
                                ) : (
                                  <>
                                    <FileText className="h-4 w-4 mr-2" />
                                    Export Word
                                  </>
                                )}
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <Card className="border-l-4 border-l-green-500">
                            <CardContent className="p-4">
                              <div className="flex items-start gap-3">
                                <div className="p-2 bg-green-100 rounded-lg">
                                  <svg
                                    className="h-5 w-5 text-green-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                  </svg>
                                </div>
                                <div className="flex-1">
                                  <h4 className="font-semibold text-green-900 mb-2">Expected Outcome</h4>
                                  <p className="text-sm text-green-700 leading-relaxed">{actionPlan.expectedOutcome}</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="border-l-4 border-l-blue-500">
                            <CardContent className="p-4">
                              <div className="flex items-start gap-3">
                                <div className="p-2 bg-blue-100 rounded-lg">
                                  <svg
                                    className="h-5 w-5 text-blue-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                  </svg>
                                </div>
                                <div className="flex-1">
                                  <h4 className="font-semibold text-blue-900 mb-2">Implementation Timeline</h4>
                                  <div className="flex items-center gap-2">
                                    <Badge
                                      variant="outline"
                                      className="bg-blue-50 text-blue-700 border-blue-300 text-base px-3 py-1"
                                    >
                                      {actionPlan.timeline}
                                    </Badge>
                                  </div>
                                  <p className="text-xs text-blue-600 mt-1">Estimated completion time</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="border-l-4 border-l-orange-500">
                            <CardContent className="p-4">
                              <div className="flex items-start gap-3">
                                <div className="p-2 bg-orange-100 rounded-lg">
                                  <AlertTriangle className="h-5 w-5 text-orange-600" />
                                </div>
                                <div className="flex-1">
                                  <h4 className="font-semibold text-orange-900 mb-2">Risk Priority</h4>
                                  <div className="flex items-center gap-2">
                                    <Badge
                                      variant="outline"
                                      className={`text-base px-3 py-1 ${
                                        actionPlan.riskLevel === "High"
                                          ? "bg-red-50 text-red-700 border-red-300"
                                          : "bg-yellow-50 text-yellow-700 border-yellow-300"
                                      }`}
                                    >
                                      {actionPlan.riskLevel} Priority
                                    </Badge>
                                  </div>
                                  <p className="text-xs text-orange-600 mt-1">
                                    {actionPlan.riskLevel === "High"
                                      ? "Immediate attention required"
                                      : "Monitor and address"}
                                  </p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <h3 className="text-sm font-medium mb-2">Root Cause Analysis</h3>
                            <p className="text-sm bg-muted p-3 rounded-md">{actionPlan.rootCause}</p>
                          </div>

                          <div>
                            <h3 className="text-sm font-medium mb-2">Business Impact</h3>
                            <p className="text-sm bg-muted p-3 rounded-md">{actionPlan.impact}</p>
                          </div>

                          <div>
                            <h3 className="text-sm font-medium mb-2">Recommendations</h3>
                            <ul className="text-sm bg-muted p-3 rounded-md space-y-1">
                              {actionPlan.recommendations.map((rec, index) => (
                                <li key={index} className="flex items-start">
                                  <span className="mr-2">•</span>
                                  <span>{rec}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="rounded-md border">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Step</TableHead>
                                <TableHead>Task</TableHead>
                                <TableHead>Assigned To</TableHead>
                                <TableHead>Due Date</TableHead>
                                <TableHead>Status</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {actionPlan.steps.map((step) => (
                                <TableRow key={step.step}>
                                  <TableCell>{step.step}</TableCell>
                                  <TableCell>
                                    <div className="font-medium">{step.title}</div>
                                    <div className="text-sm text-muted-foreground">{step.description}</div>
                                  </TableCell>
                                  <TableCell>{step.assignedTo}</TableCell>
                                  <TableCell>{step.dueDate}</TableCell>
                                  <TableCell>
                                    <Badge variant="outline">{step.status}</Badge>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>

                        {actionPlan.approvalRequired && (
                          <div className="bg-amber-50 border border-amber-200 text-amber-800 p-3 rounded-md flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4" />
                            <span>This action plan requires management approval before implementation.</span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )}

                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setActionPlanDetailsOpen(false)
                      setActionPlan(null)
                      setIsGeneratingActionPlan(false)
                      setExportSuccess(false)
                    }}
                  >
                    Close
                  </Button>
                  {!actionPlan && (
                    <Button onClick={handleGenerateActionPlan} disabled={isGeneratingActionPlan}>
                      {isGeneratingActionPlan ? (
                        <>
                          <span className="animate-spin mr-2">⏳</span>
                          Generating...
                        </>
                      ) : (
                        "Generate Action Plan"
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </RouteGuard>
  )
}
