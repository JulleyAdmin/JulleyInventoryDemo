"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Download,
  Search,
  ArrowUpDown,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  X,
  FileText,
  Printer,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { jsPDF } from "jspdf"

// Mock data for the classification insights
const classificationSummary = {
  totalItems: 1248,
  classACounts: 264,
  classBCounts: 388,
  classCCounts: 596,
  classAValue: 1250000,
  classBValue: 450000,
  classCValue: 175000,
  totalValue: 1875000,
}

// Mock data for optimization opportunities
const optimizationOpportunities = [
  {
    id: 1,
    type: "Excess Stock",
    itemCount: 37,
    potentialSavings: 125000,
    priority: "High",
    impact: "Cost Reduction",
  },
  {
    id: 2,
    type: "Stock Rebalancing",
    itemCount: 24,
    potentialSavings: 85000,
    priority: "Medium",
    impact: "Service Level",
  },
  {
    id: 3,
    type: "Obsolete Inventory",
    itemCount: 18,
    potentialSavings: 62000,
    priority: "High",
    impact: "Working Capital",
  },
  {
    id: 4,
    type: "Supplier Consolidation",
    itemCount: 12,
    potentialSavings: 43000,
    priority: "Low",
    impact: "Operational Efficiency",
  },
  {
    id: 5,
    type: "Order Frequency",
    itemCount: 29,
    potentialSavings: 37000,
    priority: "Medium",
    impact: "Cost Reduction",
  },
]

// Mock data for actionable insights
const actionableInsights = [
  {
    id: 1,
    category: "Class A",
    insight: "15 items approaching reorder point",
    recommendation: "Review safety stock levels and consider increasing for critical items",
    impact: "High",
    status: "Urgent",
  },
  {
    id: 2,
    category: "Class B",
    insight: "32 items with excess inventory",
    recommendation: "Optimize order quantities to reduce holding costs",
    impact: "Medium",
    status: "Action Required",
  },
  {
    id: 3,
    category: "Class C",
    insight: "78 items with low turnover",
    recommendation: "Consider bulk ordering to reduce ordering costs",
    impact: "Low",
    status: "Review",
  },
  {
    id: 4,
    category: "Class A",
    insight: "8 items with stockout risk",
    recommendation: "Expedite pending orders and review lead times",
    impact: "High",
    status: "Urgent",
  },
  {
    id: 5,
    category: "Class B",
    insight: "24 items with inconsistent demand",
    recommendation: "Implement forecasting review for these items",
    impact: "Medium",
    status: "Action Required",
  },
]

// Mock data for items that could change classification
const classificationChanges = [
  {
    id: "ITM001",
    name: "Aluminum Sheet 3mm",
    currentClass: "B",
    suggestedClass: "A",
    reason: "Increased demand (45% growth)",
    value: 12500,
    transactions: 45,
  },
  {
    id: "ITM002",
    name: "Steel Rod 10mm",
    currentClass: "A",
    suggestedClass: "B",
    reason: "Decreased usage (28% decline)",
    value: 8200,
    transactions: 28,
  },
  {
    id: "ITM003",
    name: "Copper Wire 2mm",
    currentClass: "C",
    suggestedClass: "B",
    reason: "Increased strategic importance",
    value: 5600,
    transactions: 32,
  },
  {
    id: "ITM004",
    name: "Plastic Resin Type A",
    currentClass: "B",
    suggestedClass: "C",
    reason: "Alternative material available",
    value: 3200,
    transactions: 12,
  },
  {
    id: "ITM005",
    name: "Rubber Gasket 5cm",
    currentClass: "C",
    suggestedClass: "B",
    reason: "Critical component for new product",
    value: 4800,
    transactions: 36,
  },
]

export function InventoryClassificationInsights() {
  const [activeTab, setActiveTab] = useState("summary")
  const [searchQuery, setSearchQuery] = useState("")
  const [filterBy, setFilterBy] = useState("all")
  const [selectedOpportunity, setSelectedOpportunity] = useState(null)
  const [opportunityDetailsOpen, setOpportunityDetailsOpen] = useState(false)
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false)
  const [actionPlan, setActionPlan] = useState(null)
  const [isExportingPdf, setIsExportingPdf] = useState(false)
  const [exportSuccess, setExportSuccess] = useState(false)

  // Filter items based on search query and filter selection
  const filteredChanges = classificationChanges.filter((item) => {
    const matchesSearch =
      item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase())

    if (filterBy === "all") return matchesSearch
    if (filterBy === "upgrade")
      return (
        matchesSearch &&
        ((item.currentClass === "B" && item.suggestedClass === "A") ||
          (item.currentClass === "C" && item.suggestedClass === "B") ||
          (item.currentClass === "C" && item.suggestedClass === "A"))
      )
    if (filterBy === "downgrade")
      return (
        matchesSearch &&
        ((item.currentClass === "A" && item.suggestedClass === "B") ||
          (item.currentClass === "B" && item.suggestedClass === "C") ||
          (item.currentClass === "A" && item.suggestedClass === "C"))
      )

    return matchesSearch
  })

  const filteredInsights = actionableInsights.filter((item) =>
    filterBy === "all" ? true : item.category.includes(filterBy.toUpperCase()),
  )

  const getClassBadge = (classValue: string) => {
    switch (classValue) {
      case "A":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">A</Badge>
      case "B":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">B</Badge>
      case "C":
        return <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">C</Badge>
      default:
        return <Badge variant="outline">N/A</Badge>
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Urgent":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Urgent</Badge>
      case "Action Required":
        return <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">Action Required</Badge>
      case "Review":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Review</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "High":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">High</Badge>
      case "Medium":
        return <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">Medium</Badge>
      case "Low":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Low</Badge>
      default:
        return <Badge variant="outline">{priority}</Badge>
    }
  }

  const openOpportunityDetails = (opportunity) => {
    setSelectedOpportunity(opportunity)
    setOpportunityDetailsOpen(true)
    setExportSuccess(false)
  }

  const handleGenerateActionPlan = () => {
    if (actionPlan) {
      return // Plan already generated
    }

    setIsGeneratingPlan(true)

    // Simulate API call with timeout
    setTimeout(() => {
      const generatedPlan = {
        id: `AP-${Math.floor(Math.random() * 10000)}`,
        title: `${selectedOpportunity.type} Optimization Plan`,
        createdAt: new Date().toISOString(),
        steps: [
          {
            step: 1,
            title: "Analyze Current Inventory",
            description: "Review current inventory levels and identify specific items for optimization.",
            assignedTo: "Inventory Analyst",
            dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
            status: "Not Started",
          },
          {
            step: 2,
            title: "Develop Implementation Strategy",
            description: `Create detailed implementation plan for ${selectedOpportunity.type.toLowerCase()} optimization.`,
            assignedTo: "Inventory Manager",
            dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
            status: "Not Started",
          },
          {
            step: 3,
            title: "Execute Optimization Actions",
            description: `Implement the required changes to optimize ${selectedOpportunity.itemCount} affected items.`,
            assignedTo: "Warehouse Team",
            dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
            status: "Not Started",
          },
          {
            step: 4,
            title: "Measure Results",
            description: "Track and measure the impact of optimization actions on inventory performance.",
            assignedTo: "Inventory Analyst",
            dueDate: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
            status: "Not Started",
          },
          {
            step: 5,
            title: "Review and Adjust",
            description: "Review results and make necessary adjustments to optimization strategy.",
            assignedTo: "Inventory Manager",
            dueDate: new Date(Date.now() + 42 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
            status: "Not Started",
          },
        ],
        expectedSavings: selectedOpportunity.potentialSavings,
        riskLevel:
          selectedOpportunity.priority === "High"
            ? "Low"
            : selectedOpportunity.priority === "Medium"
              ? "Medium"
              : "High",
        approvalRequired: selectedOpportunity.potentialSavings > 50000,
        rootCause: getRootCauseByType(selectedOpportunity.type),
        impact: getImpactByType(selectedOpportunity.type),
        recommendations: getRecommendationsByType(selectedOpportunity.type),
      }

      setActionPlan(generatedPlan)
      setIsGeneratingPlan(false)
    }, 2000) // 2 second delay to simulate processing
  }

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
      doc.text(`Opportunity: ${selectedOpportunity.type}`, 15, 32)

      // Add opportunity summary section
      doc.setFillColor(240, 240, 240)
      doc.rect(15, 37, 180, 30, "F")
      doc.setFontSize(12)
      doc.setTextColor(0, 0, 0)
      doc.text("Optimization Opportunity Summary", 20, 45)

      doc.setFontSize(10)
      doc.text(`Opportunity Type: ${selectedOpportunity.type}`, 20, 52)
      doc.text(`Items Affected: ${selectedOpportunity.itemCount}`, 80, 52)
      doc.text(`Priority: ${selectedOpportunity.priority}`, 140, 52)
      doc.text(`Potential Savings: $${selectedOpportunity.potentialSavings.toLocaleString()}`, 20, 58)
      doc.text(`Impact Area: ${selectedOpportunity.impact}`, 80, 58)
      doc.text(`Risk Level: ${actionPlan.riskLevel}`, 140, 58)
      doc.text(`Timeline: ${actionPlan.timeline}`, 20, 64)

      // Add expected outcome section
      doc.setFillColor(230, 247, 230)
      doc.rect(15, 72, 180, 20, "F")
      doc.setFontSize(12)
      doc.setTextColor(0, 100, 0)
      doc.text("Expected Outcome", 20, 80)
      doc.setFontSize(10)
      doc.setTextColor(0, 0, 0)
      const outcomeLines = doc.splitTextToSize(
        actionPlan.expectedSavings
          ? `Expected savings of $${actionPlan.expectedSavings.toLocaleString()} through ${selectedOpportunity.type.toLowerCase()} optimization.`
          : "Significant improvement in inventory efficiency and cost reduction.",
        170,
      )
      doc.text(outcomeLines, 20, 87)

      // Add root cause section
      let currentY = 100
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
      doc.text("Implementation Action Steps", 15, 20)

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
      doc.save(`${actionPlan.id}_${selectedOpportunity.type.replace(/\s+/g, "_")}_Optimization_Plan.pdf`)

      // Update UI state
      setIsExportingPdf(false)
      setExportSuccess(true)

      // Reset success message after 3 seconds
      setTimeout(() => {
        setExportSuccess(false)
      }, 3000)
    } catch (error) {
      console.error("Error generating PDF:", error)
      setIsExportingPdf(false)
      // You might want to show an error toast here
    }
  }

  // Helper functions to generate detailed content for the PDF export
  const getRootCauseByType = (type) => {
    switch (type) {
      case "Excess Stock":
        return "Overestimation of demand, safety stock levels set too high, or inconsistent demand forecasting methods."
      case "Stock Rebalancing":
        return "Imbalanced inventory distribution across warehouses, not aligned with regional demand patterns."
      case "Obsolete Inventory":
        return "Product lifecycle changes, market shifts, or inadequate inventory turnover monitoring."
      case "Supplier Consolidation":
        return "Fragmented purchasing practices, lack of strategic sourcing, or historical vendor relationships."
      case "Order Frequency":
        return "Suboptimal ordering patterns, inconsistent reorder points, or lack of order cycle analysis."
      default:
        return "Multiple factors contributing to inventory inefficiency."
    }
  }

  const getImpactByType = (type) => {
    switch (type) {
      case "Excess Stock":
        return "Increased carrying costs, tied-up working capital, storage space constraints, and risk of obsolescence."
      case "Stock Rebalancing":
        return "Stockouts in high-demand locations, excess inventory in low-demand locations, and increased transportation costs."
      case "Obsolete Inventory":
        return "Tied-up capital in non-productive assets, storage costs for non-moving items, and financial write-offs."
      case "Supplier Consolidation":
        return "Higher per-unit costs, increased administrative overhead, and missed volume discount opportunities."
      case "Order Frequency":
        return "Excessive ordering costs, suboptimal inventory levels, and operational inefficiencies."
      default:
        return "Reduced profitability, operational inefficiencies, and suboptimal service levels."
    }
  }

  const getRecommendationsByType = (type) => {
    switch (type) {
      case "Excess Stock":
        return [
          "Implement improved demand forecasting methodologies",
          "Adjust safety stock levels based on item criticality and lead time",
          "Establish regular inventory review cycles",
          "Consider liquidation strategies for long-term excess",
          "Develop cross-selling opportunities for slow-moving items",
        ]
      case "Stock Rebalancing":
        return [
          "Analyze regional demand patterns and adjust inventory distribution",
          "Implement inter-warehouse transfer protocols",
          "Develop regional stocking strategies based on demand profiles",
          "Establish regular rebalancing reviews",
          "Consider hub-and-spoke distribution model",
        ]
      case "Obsolete Inventory":
        return [
          "Implement regular obsolescence reviews",
          "Develop liquidation strategies for identified items",
          "Establish product lifecycle management processes",
          "Consider bundling slow-moving items with fast-moving products",
          "Review purchasing policies to prevent future obsolescence",
        ]
      case "Supplier Consolidation":
        return [
          "Conduct strategic sourcing analysis",
          "Negotiate volume-based discounts with preferred suppliers",
          "Standardize procurement processes",
          "Develop supplier performance metrics",
          "Implement vendor-managed inventory where appropriate",
        ]
      case "Order Frequency":
        return [
          "Analyze optimal order frequencies by item category",
          "Implement economic order quantity (EOQ) calculations",
          "Consolidate orders to reduce processing costs",
          "Review and adjust reorder points",
          "Consider automated replenishment systems",
        ]
      default:
        return [
          "Conduct comprehensive inventory optimization analysis",
          "Implement data-driven inventory management strategies",
          "Establish regular review cycles",
          "Develop performance metrics for inventory management",
          "Provide training on inventory optimization techniques",
        ]
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Inventory Classification Analysis</CardTitle>
              <CardDescription>ABC analysis and actionable insights for inventory optimization</CardDescription>
            </div>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="summary">Classification Summary</TabsTrigger>
              <TabsTrigger value="insights">Actionable Insights</TabsTrigger>
              <TabsTrigger value="changes">Suggested Reclassifications</TabsTrigger>
            </TabsList>

            <TabsContent value="summary" className="pt-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Class A Items</CardTitle>
                    <CardDescription>High-value items (80% of value)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div className="text-2xl font-bold">{classificationSummary.classACounts}</div>
                      <div className="text-sm text-muted-foreground">
                        {((classificationSummary.classACounts / classificationSummary.totalItems) * 100).toFixed(1)}% of
                        items
                      </div>
                    </div>
                    <div className="mt-2">
                      <div className="text-sm text-muted-foreground mb-1">Value Distribution</div>
                      <div className="flex items-center gap-2">
                        <Progress
                          value={(classificationSummary.classAValue / classificationSummary.totalValue) * 100}
                          className="h-2"
                        />
                        <span className="text-sm font-medium">
                          {((classificationSummary.classAValue / classificationSummary.totalValue) * 100).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 text-sm">
                      <div className="flex justify-between">
                        <span>Total Value:</span>
                        <span className="font-medium">${classificationSummary.classAValue.toLocaleString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Class B Items</CardTitle>
                    <CardDescription>Medium-value items (15% of value)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div className="text-2xl font-bold">{classificationSummary.classBCounts}</div>
                      <div className="text-sm text-muted-foreground">
                        {((classificationSummary.classBCounts / classificationSummary.totalItems) * 100).toFixed(1)}% of
                        items
                      </div>
                    </div>
                    <div className="mt-2">
                      <div className="text-sm text-muted-foreground mb-1">Value Distribution</div>
                      <div className="flex items-center gap-2">
                        <Progress
                          value={(classificationSummary.classBValue / classificationSummary.totalValue) * 100}
                          className="h-2"
                        />
                        <span className="text-sm font-medium">
                          {((classificationSummary.classBValue / classificationSummary.totalValue) * 100).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 text-sm">
                      <div className="flex justify-between">
                        <span>Total Value:</span>
                        <span className="font-medium">${classificationSummary.classBValue.toLocaleString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Class C Items</CardTitle>
                    <CardDescription>Low-value items (5% of value)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div className="text-2xl font-bold">{classificationSummary.classCCounts}</div>
                      <div className="text-sm text-muted-foreground">
                        {((classificationSummary.classCCounts / classificationSummary.totalItems) * 100).toFixed(1)}% of
                        items
                      </div>
                    </div>
                    <div className="mt-2">
                      <div className="text-sm text-muted-foreground mb-1">Value Distribution</div>
                      <div className="flex items-center gap-2">
                        <Progress
                          value={(classificationSummary.classCValue / classificationSummary.totalValue) * 100}
                          className="h-2"
                        />
                        <span className="text-sm font-medium">
                          {((classificationSummary.classCValue / classificationSummary.totalValue) * 100).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 text-sm">
                      <div className="flex justify-between">
                        <span>Total Value:</span>
                        <span className="font-medium">${classificationSummary.classCValue.toLocaleString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="mt-6">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Optimization Opportunities</CardTitle>
                  <CardDescription>Potential savings and efficiency improvements</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Opportunity Type</TableHead>
                          <TableHead>Items Affected</TableHead>
                          <TableHead>Potential Savings</TableHead>
                          <TableHead>Priority</TableHead>
                          <TableHead>Impact Area</TableHead>
                          <TableHead></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {optimizationOpportunities.map((opportunity) => (
                          <TableRow key={opportunity.id}>
                            <TableCell className="font-medium">{opportunity.type}</TableCell>
                            <TableCell>{opportunity.itemCount}</TableCell>
                            <TableCell>${opportunity.potentialSavings.toLocaleString()}</TableCell>
                            <TableCell>{getPriorityBadge(opportunity.priority)}</TableCell>
                            <TableCell>{opportunity.impact}</TableCell>
                            <TableCell>
                              <Button variant="outline" size="sm" onClick={() => openOpportunityDetails(opportunity)}>
                                View Details
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  <div className="mt-6 p-4 bg-muted rounded-md">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="h-5 w-5 text-amber-500" />
                      <h3 className="text-lg font-medium">Total Optimization Potential</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Implementing these recommendations could result in significant savings and operational
                      improvements.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                      <div className="bg-background p-3 rounded-md">
                        <div className="text-sm text-muted-foreground">Total Potential Savings</div>
                        <div className="text-xl font-bold">
                          $
                          {optimizationOpportunities
                            .reduce((sum, item) => sum + item.potentialSavings, 0)
                            .toLocaleString()}
                        </div>
                      </div>
                      <div className="bg-background p-3 rounded-md">
                        <div className="text-sm text-muted-foreground">Items to Optimize</div>
                        <div className="text-xl font-bold">
                          {optimizationOpportunities.reduce((sum, item) => sum + item.itemCount, 0)}
                        </div>
                      </div>
                      <div className="bg-background p-3 rounded-md">
                        <div className="text-sm text-muted-foreground">High Priority Actions</div>
                        <div className="text-xl font-bold">
                          {optimizationOpportunities.filter((item) => item.priority === "High").length}
                        </div>
                      </div>
                      <div className="bg-background p-3 rounded-md">
                        <div className="text-sm text-muted-foreground">Potential Value Impact</div>
                        <div className="text-xl font-bold">
                          {(
                            (optimizationOpportunities.reduce((sum, item) => sum + item.potentialSavings, 0) /
                              classificationSummary.totalValue) *
                            100
                          ).toFixed(1)}
                          %
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="insights" className="pt-4">
              <div className="flex items-center justify-between mb-4">
                <div className="relative w-full max-w-sm">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search insights..."
                    className="pl-8 w-full"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select value={filterBy} onValueChange={setFilterBy}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by class" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Classes</SelectItem>
                    <SelectItem value="a">Class A</SelectItem>
                    <SelectItem value="b">Class B</SelectItem>
                    <SelectItem value="c">Class C</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Category</TableHead>
                        <TableHead>Insight</TableHead>
                        <TableHead>Recommendation</TableHead>
                        <TableHead>Impact</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredInsights.map((insight) => (
                        <TableRow key={insight.id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {insight.category === "Class A" ? (
                                <Badge className="bg-blue-100 text-blue-800">A</Badge>
                              ) : insight.category === "Class B" ? (
                                <Badge className="bg-green-100 text-green-800">B</Badge>
                              ) : (
                                <Badge className="bg-amber-100 text-amber-800">C</Badge>
                              )}
                              {insight.category}
                            </div>
                          </TableCell>
                          <TableCell>{insight.insight}</TableCell>
                          <TableCell>{insight.recommendation}</TableCell>
                          <TableCell>
                            {insight.impact === "High" ? (
                              <div className="flex items-center">
                                <TrendingUp className="h-4 w-4 text-red-500 mr-1" />
                                High
                              </div>
                            ) : insight.impact === "Medium" ? (
                              <div className="flex items-center">
                                <BarChart3 className="h-4 w-4 text-amber-500 mr-1" />
                                Medium
                              </div>
                            ) : (
                              <div className="flex items-center">
                                <TrendingDown className="h-4 w-4 text-green-500 mr-1" />
                                Low
                              </div>
                            )}
                          </TableCell>
                          <TableCell>{getStatusBadge(insight.status)}</TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm">
                              Take Action
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="changes" className="pt-4">
              <div className="flex items-center justify-between mb-4">
                <div className="relative w-full max-w-sm">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search items..."
                    className="pl-8 w-full"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select value={filterBy} onValueChange={setFilterBy}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by change" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Changes</SelectItem>
                    <SelectItem value="upgrade">Upgrades</SelectItem>
                    <SelectItem value="downgrade">Downgrades</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[100px]">Item ID</TableHead>
                        <TableHead>Item Name</TableHead>
                        <TableHead className="text-center">Current Class</TableHead>
                        <TableHead className="text-center">Suggested Class</TableHead>
                        <TableHead>Reason for Change</TableHead>
                        <TableHead className="text-right">
                          <div className="flex items-center justify-end">
                            Value ($)
                            <ArrowUpDown className="ml-2 h-4 w-4" />
                          </div>
                        </TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredChanges.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="font-medium">{item.id}</TableCell>
                          <TableCell>{item.name}</TableCell>
                          <TableCell className="text-center">{getClassBadge(item.currentClass)}</TableCell>
                          <TableCell className="text-center">{getClassBadge(item.suggestedClass)}</TableCell>
                          <TableCell>{item.reason}</TableCell>
                          <TableCell className="text-right">${item.value.toLocaleString()}</TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm">
                              Review
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
                <CardFooter className="flex justify-between border-t pt-4">
                  <div className="text-sm text-muted-foreground">
                    Showing {filteredChanges.length} of {classificationChanges.length} suggested changes
                  </div>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export to CSV
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Opportunity Details Dialog */}
      {selectedOpportunity && opportunityDetailsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={() => setOpportunityDetailsOpen(false)}
        >
          <div className="fixed inset-0 bg-black/80" aria-hidden="true" />
          <div
            className="relative bg-background rounded-lg shadow-lg max-w-3xl w-full p-6 overflow-auto max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              onClick={() => {
                setOpportunityDetailsOpen(false)
                setActionPlan(null)
                setIsGeneratingPlan(false)
                setExportSuccess(false)
              }}
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </button>
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold">{selectedOpportunity.type}</h2>
                <p className="text-muted-foreground">Optimization opportunity details</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <dl className="space-y-2">
                      <div className="flex justify-between">
                        <dt className="font-medium">Items Affected:</dt>
                        <dd>{selectedOpportunity.itemCount}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="font-medium">Potential Savings:</dt>
                        <dd>${selectedOpportunity.potentialSavings.toLocaleString()}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="font-medium">Priority:</dt>
                        <dd className="flex items-center">{getPriorityBadge(selectedOpportunity.priority)}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="font-medium">Impact Area:</dt>
                        <dd>{selectedOpportunity.impact}</dd>
                      </div>
                    </dl>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Implementation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm">
                        {selectedOpportunity.type === "Excess Stock" &&
                          "Reduce inventory levels for items with excess stock to free up working capital and storage space."}
                        {selectedOpportunity.type === "Stock Rebalancing" &&
                          "Redistribute inventory across warehouses to better match regional demand patterns."}
                        {selectedOpportunity.type === "Obsolete Inventory" &&
                          "Identify and liquidate slow-moving or obsolete inventory to reduce holding costs."}
                        {selectedOpportunity.type === "Supplier Consolidation" &&
                          "Consolidate purchases with fewer suppliers to improve buying power and reduce ordering costs."}
                        {selectedOpportunity.type === "Order Frequency" &&
                          "Optimize order frequency to balance ordering costs with inventory holding costs."}
                      </p>
                      <div className="pt-2">
                        <h4 className="text-sm font-medium mb-1">Estimated Implementation Time:</h4>
                        <Badge variant="outline" className="bg-blue-100 text-blue-800">
                          {selectedOpportunity.priority === "High"
                            ? "1-2 weeks"
                            : selectedOpportunity.priority === "Medium"
                              ? "2-4 weeks"
                              : "4-6 weeks"}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Affected Items</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Item ID</TableHead>
                        <TableHead>Item Name</TableHead>
                        <TableHead>Current Value</TableHead>
                        <TableHead>Potential Savings</TableHead>
                        <TableHead>Action Required</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {/* Generate 5 mock items based on the opportunity type */}
                      {Array.from({ length: 5 }).map((_, index) => {
                        const mockSavings = Math.round(
                          (selectedOpportunity.potentialSavings / selectedOpportunity.itemCount) *
                            (0.5 + Math.random()),
                        )
                        return (
                          <TableRow key={index}>
                            <TableCell className="font-medium">ITM-{1000 + index}</TableCell>
                            <TableCell>
                              {
                                ["Aluminum Sheet", "Steel Rod", "Copper Wire", "Plastic Resin", "Rubber Gasket"][
                                  index % 5
                                ]
                              }{" "}
                              Type {index + 1}
                            </TableCell>
                            <TableCell>${(mockSavings * 3).toLocaleString()}</TableCell>
                            <TableCell>${mockSavings.toLocaleString()}</TableCell>
                            <TableCell>
                              {selectedOpportunity.type === "Excess Stock" && "Reduce stock level"}
                              {selectedOpportunity.type === "Stock Rebalancing" && "Transfer to Warehouse B"}
                              {selectedOpportunity.type === "Obsolete Inventory" && "Consider liquidation"}
                              {selectedOpportunity.type === "Supplier Consolidation" && "Switch to Supplier A"}
                              {selectedOpportunity.type === "Order Frequency" && "Adjust order schedule"}
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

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
                          <Badge className="bg-green-100 text-green-800">PDF Downloaded</Badge>
                        ) : (
                          <Button variant="outline" size="sm" onClick={handleExportToPdf} disabled={isExportingPdf}>
                            {isExportingPdf ? (
                              <>
                                <span className="animate-spin mr-2">⏳</span>
                                Exporting...
                              </>
                            ) : (
                              <>
                                <FileText className="h-4 w-4 mr-2" />
                                Export to PDF
                              </>
                            )}
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <Printer className="h-4 w-4 mr-2" />
                          Print
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-muted p-3 rounded-md">
                          <div className="text-sm text-muted-foreground">Expected Savings</div>
                          <div className="text-lg font-bold">${actionPlan.expectedSavings.toLocaleString()}</div>
                        </div>
                        <div className="bg-muted p-3 rounded-md">
                          <div className="text-sm text-muted-foreground">Risk Level</div>
                          <div className="text-lg font-bold flex items-center">
                            {actionPlan.riskLevel === "Low" ? (
                              <Badge className="bg-green-100 text-green-800">Low</Badge>
                            ) : actionPlan.riskLevel === "Medium" ? (
                              <Badge className="bg-amber-100 text-amber-800">Medium</Badge>
                            ) : (
                              <Badge className="bg-red-100 text-red-800">High</Badge>
                            )}
                          </div>
                        </div>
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
                    setOpportunityDetailsOpen(false)
                    setActionPlan(null)
                    setIsGeneratingPlan(false)
                    setExportSuccess(false)
                  }}
                >
                  Close
                </Button>
                {!actionPlan && (
                  <Button onClick={handleGenerateActionPlan} disabled={isGeneratingPlan}>
                    {isGeneratingPlan ? (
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
  )
}
