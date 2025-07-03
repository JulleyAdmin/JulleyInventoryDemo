"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  Info,
  History,
  Check,
  X,
  Copy,
  Code,
  Calculator,
  Trash2,
  ChevronDown,
  ChevronUp,
  AlertCircle,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface ClassificationFormulaTabProps {
  onFormulaChange: () => void
}

// Define formula variables that users can select from
const formulaVariables = [
  {
    id: "Annual_Consumption",
    label: "Annual Consumption",
    description: "Total quantity consumed in a year",
    tabs: ["value", "volume", "margin"],
  },
  { id: "Unit_Cost", label: "Unit Cost", description: "Cost per unit of the item", tabs: ["value", "margin"] },
  {
    id: "Total_Inventory_Value",
    label: "Total Inventory Value",
    description: "Sum of all inventory value",
    tabs: ["value"],
  },
  { id: "Margin", label: "Margin", description: "Profit margin percentage", tabs: ["margin"] },
  { id: "Turnover_Rate", label: "Turnover Rate", description: "How quickly inventory is sold", tabs: ["frequency"] },
  { id: "Lead_Time", label: "Lead Time", description: "Time to replenish inventory", tabs: ["value", "volume"] },
  { id: "Stock_on_Hand", label: "Stock on Hand", description: "Current quantity in stock", tabs: ["volume"] },
  {
    id: "Annual_Quantity_Consumed",
    label: "Annual Quantity Consumed",
    description: "Total quantity consumed in a year",
    tabs: ["volume"],
  },
  { id: "Total_Quantity", label: "Total Quantity", description: "Sum of all quantities", tabs: ["volume"] },
  {
    id: "Number_of_Transactions",
    label: "Number of Transactions",
    description: "Count of transactions for an item",
    tabs: ["frequency"],
  },
  {
    id: "Total_Transactions",
    label: "Total Transactions",
    description: "Sum of all transactions",
    tabs: ["frequency"],
  },
  { id: "Selling_Price", label: "Selling Price", description: "Price at which item is sold", tabs: ["margin"] },
  { id: "Value_Percentage", label: "Value Percentage", description: "Percentage of total value", tabs: ["value"] },
  {
    id: "Frequency_Percentage",
    label: "Frequency Percentage",
    description: "Percentage of total transactions",
    tabs: ["frequency"],
  },
  { id: "Volume_Percentage", label: "Volume Percentage", description: "Percentage of total volume", tabs: ["volume"] },
  { id: "Unit_Volume", label: "Unit Volume", description: "Physical volume of one unit", tabs: ["volume"] },
  {
    id: "Total_Storage_Capacity",
    label: "Total Storage Capacity",
    description: "Total available storage space",
    tabs: ["volume"],
  },
]

// Define formula operators
const formulaOperators = [
  { id: "×", label: "×", description: "Multiply" },
  { id: "÷", label: "÷", description: "Divide" },
  { id: "+", label: "+", description: "Add" },
  { id: "-", label: "-", description: "Subtract" },
  { id: "(", label: "(", description: "Open Parenthesis" },
  { id: ")", label: ")", description: "Close Parenthesis" },
]

// Formula templates
const formulaTemplates = [
  {
    id: "value_based",
    name: "Standard ABC Value Formula",
    description: "Classifies items based on their annual consumption value",
    formula: "(Annual_Consumption × Unit_Cost) ÷ Total_Inventory_Value",
    tab: "value",
  },
  {
    id: "weighted_value",
    name: "Weighted Value-Frequency Formula",
    description: "Combines value and frequency metrics with different weights",
    formula: "(0.7 × Value_Percentage) + (0.3 × Frequency_Percentage)",
    tab: "value",
  },
  {
    id: "margin_based",
    name: "Margin-Weighted Formula",
    description: "Classifies items based on their profit margin contribution",
    formula: "((Selling_Price - Unit_Cost) ÷ Selling_Price) × Annual_Consumption",
    tab: "margin",
  },
  {
    id: "volume_based",
    name: "Standard Volume Formula",
    description: "Classifies items based on their physical quantity",
    formula: "Annual_Quantity_Consumed ÷ Total_Quantity",
    tab: "volume",
  },
  {
    id: "weighted_volume",
    name: "Weighted Volume Formula",
    description: "Combines volume and storage metrics with different weights",
    formula: "(0.6 × Volume_Percentage) + (0.4 × (Stock_on_Hand × Unit_Volume) ÷ Total_Storage_Capacity)",
    tab: "volume",
  },
  {
    id: "frequency_based",
    name: "Standard Frequency Formula",
    description: "Classifies items based on transaction frequency",
    formula: "Number_of_Transactions ÷ Total_Transactions",
    tab: "frequency",
  },
]

interface FormulaElement {
  type: "variable" | "operator" | "number"
  value: string
  display: string
}

// Formula history for each tab
const initialFormulaHistory = {
  value: [
    {
      version: "v1.2",
      date: "2023-05-15",
      formula: "(Annual_Consumption × Unit_Cost) ÷ Total_Inventory_Value",
      author: "John Smith",
    },
    {
      version: "v1.1",
      date: "2023-03-10",
      formula: "(Monthly_Consumption × 12 × Unit_Cost) ÷ Total_Inventory_Value",
      author: "Jane Doe",
    },
    {
      version: "v1.0",
      date: "2023-01-22",
      formula: "(Quarterly_Consumption × 4 × Unit_Cost) ÷ Total_Inventory_Value",
      author: "John Smith",
    },
  ],
  volume: [
    {
      version: "v1.1",
      date: "2023-04-20",
      formula: "Annual_Quantity_Consumed ÷ Total_Quantity",
      author: "Sarah Johnson",
    },
    {
      version: "v1.0",
      date: "2023-02-15",
      formula: "(Monthly_Quantity × 12) ÷ Total_Quantity",
      author: "Mike Brown",
    },
  ],
  frequency: [
    {
      version: "v1.0",
      date: "2023-03-05",
      formula: "Number_of_Transactions ÷ Total_Transactions",
      author: "David Wilson",
    },
  ],
  margin: [
    {
      version: "v1.1",
      date: "2023-05-10",
      formula: "((Selling_Price - Unit_Cost) ÷ Selling_Price) × Annual_Consumption",
      author: "Emily Davis",
    },
    {
      version: "v1.0",
      date: "2023-02-28",
      formula: "(Margin × Annual_Consumption) ÷ Total_Margin",
      author: "Robert Taylor",
    },
  ],
}

export function ClassificationFormulaTab({ onFormulaChange }: ClassificationFormulaTabProps) {
  const [valueFormula, setValueFormula] = useState("(Annual_Consumption × Unit_Cost) ÷ Total_Inventory_Value")
  const [volumeFormula, setVolumeFormula] = useState("Annual_Quantity_Consumed ÷ Total_Quantity")
  const [frequencyFormula, setFrequencyFormula] = useState("Number_of_Transactions ÷ Total_Transactions")
  const [marginFormula, setMarginFormula] = useState(
    "((Selling_Price - Unit_Cost) ÷ Selling_Price) × Annual_Consumption",
  )
  const [activeFormulaTab, setActiveFormulaTab] = useState("value")
  const [isValidFormula, setIsValidFormula] = useState(true)
  const [validationMessage, setValidationMessage] = useState("")
  const [isVisualBuilder, setIsVisualBuilder] = useState(false)
  const [formulaElements, setFormulaElements] = useState<FormulaElement[]>([
    { type: "variable", value: "Annual_Consumption", display: "Annual Consumption" },
    { type: "operator", value: "×", display: "×" },
    { type: "variable", value: "Unit_Cost", display: "Unit Cost" },
    { type: "operator", value: "÷", display: "÷" },
    { type: "variable", value: "Total_Inventory_Value", display: "Total Inventory Value" },
  ])
  const [isTemplatesExpanded, setIsTemplatesExpanded] = useState(false)
  const [templateError, setTemplateError] = useState<string | null>(null)
  const [isHistoryDialogOpen, setIsHistoryDialogOpen] = useState(false)
  const [formulaHistory, setFormulaHistory] = useState(initialFormulaHistory)

  const handleFormulaChange = (value: string) => {
    switch (activeFormulaTab) {
      case "value":
        setValueFormula(value)
        break
      case "volume":
        setVolumeFormula(value)
        break
      case "frequency":
        setFrequencyFormula(value)
        break
      case "margin":
        setMarginFormula(value)
        break
    }

    // Reset validation state when formula changes
    setIsValidFormula(true)
    setValidationMessage("")
    onFormulaChange()
  }

  const handleValidateFormula = () => {
    const formula = getActiveFormula()

    // Basic validation logic
    let isValid = true
    let message = "Formula is valid."

    // Check for empty formula
    if (!formula.trim()) {
      isValid = false
      message = "Formula cannot be empty."
    }

    // Check for balanced parentheses
    let parenthesesCount = 0
    for (const char of formula) {
      if (char === "(") parenthesesCount++
      if (char === ")") parenthesesCount--
      if (parenthesesCount < 0) {
        isValid = false
        message = "Unbalanced parentheses. Check your formula."
        break
      }
    }

    if (parenthesesCount !== 0) {
      isValid = false
      message = "Unbalanced parentheses. Check your formula."
    }

    // Check for consecutive operators
    if (/[×÷+-][×÷+-]/.test(formula.replace(/\s+/g, ""))) {
      isValid = false
      message = "Consecutive operators detected. Check your formula."
    }

    // Check for valid variables
    const validVariables = formulaVariables.filter((v) => v.tabs.includes(activeFormulaTab)).map((v) => v.id)

    const usedVariables = formula.match(/[A-Za-z_]+/g) || []
    const invalidVariables = usedVariables.filter((v) => !validVariables.includes(v))

    if (invalidVariables.length > 0) {
      isValid = false
      message = `Invalid variables detected: ${invalidVariables.join(", ")}`
    }

    setIsValidFormula(isValid)
    setValidationMessage(message)

    // Show toast or alert with validation result
    if (isValid) {
      // In a real app, you might want to show a success toast
      console.log("Formula is valid")
    } else {
      // In a real app, you might want to show an error toast
      console.log("Formula validation failed:", message)
    }
  }

  const getActiveFormula = () => {
    switch (activeFormulaTab) {
      case "value":
        return valueFormula
      case "volume":
        return volumeFormula
      case "frequency":
        return frequencyFormula
      case "margin":
        return marginFormula
      default:
        return ""
    }
  }

  const addFormulaElement = (element: FormulaElement) => {
    const newElements = [...formulaElements, element]
    setFormulaElements(newElements)
    updateFormulaFromElements(newElements)
  }

  const removeFormulaElement = (index: number) => {
    const newElements = [...formulaElements]
    newElements.splice(index, 1)
    setFormulaElements(newElements)
    updateFormulaFromElements(newElements)
  }

  const updateFormulaFromElements = (elements: FormulaElement[]) => {
    const formula = elements.map((el) => el.value).join(" ")
    handleFormulaChange(formula)
  }

  const applyTemplate = (template: string, templateTab: string) => {
    if (templateTab !== activeFormulaTab) {
      setTemplateError(
        `This template can only be applied to the ${templateTab.charAt(0).toUpperCase() + templateTab.slice(1)} tab.`,
      )
      setTimeout(() => setTemplateError(null), 3000)
      return
    }

    handleFormulaChange(template)
    // Parse the template to create formula elements
    const elements: FormulaElement[] = []

    // This is a simplified parser - in a real app, you'd want a more robust solution
    const tokens = template.split(/(×|÷|\+|-|$$|$$|\s+)/).filter((token) => token.trim())

    tokens.forEach((token) => {
      if (token === "(" || token === ")") {
        elements.push({ type: "operator", value: token, display: token })
      } else if (["×", "÷", "+", "-"].includes(token)) {
        elements.push({ type: "operator", value: token, display: token })
      } else if (!isNaN(Number(token))) {
        elements.push({ type: "number", value: token, display: token })
      } else {
        // Find the matching variable display
        const variable = formulaVariables.find((v) => v.id === token)
        if (variable) {
          elements.push({ type: "variable", value: token, display: variable.label })
        } else {
          elements.push({ type: "variable", value: token, display: token.replace(/_/g, " ") })
        }
      }
    })

    setFormulaElements(elements)
  }

  const getFilteredVariables = () => {
    return formulaVariables.filter((variable) => variable.tabs.includes(activeFormulaTab))
  }

  const getFilteredTemplates = () => {
    return formulaTemplates.filter((template) => template.tab === activeFormulaTab)
  }

  const getCurrentTabHistory = () => {
    return formulaHistory[activeFormulaTab as keyof typeof formulaHistory] || []
  }

  const restoreHistoricalFormula = (formula: string) => {
    handleFormulaChange(formula)
    applyTemplate(formula, activeFormulaTab)
    setIsHistoryDialogOpen(false)
  }

  const addToHistory = (formula: string) => {
    const now = new Date()
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`

    const newVersion = {
      version: `v${getCurrentTabHistory().length + 1}.0`,
      date: dateStr,
      formula: formula,
      author: "Current User", // In a real app, this would be the actual user
    }

    const newHistory = {
      ...formulaHistory,
      [activeFormulaTab]: [newVersion, ...getCurrentTabHistory()],
    }

    setFormulaHistory(newHistory)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Formula Editor</CardTitle>
              <CardDescription>Define how each classification metric is calculated</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2">
                <Button
                  variant={!isVisualBuilder ? "default" : "outline"}
                  size="sm"
                  onClick={() => setIsVisualBuilder(false)}
                >
                  <Code className="h-4 w-4 mr-2" />
                  Text Mode
                </Button>
                <Button
                  variant={isVisualBuilder ? "default" : "outline"}
                  size="sm"
                  onClick={() => setIsVisualBuilder(true)}
                >
                  <Calculator className="h-4 w-4 mr-2" />
                  Visual Builder
                </Button>
              </div>

              <div
                className={`px-3 py-1 rounded-md flex items-center gap-1 ${isValidFormula ? "bg-green-100 text-green-800 border border-green-200" : "bg-red-100 text-red-800 border border-red-200"}`}
              >
                {isValidFormula ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                <span className="text-sm font-medium">{isValidFormula ? "Valid Formula" : "Invalid Formula"}</span>
              </div>

              <Button variant="outline" size="sm" onClick={() => setIsHistoryDialogOpen(true)}>
                <History className="h-4 w-4 mr-2" />
                History
              </Button>

              <Dialog open={isHistoryDialogOpen} onOpenChange={setIsHistoryDialogOpen}>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Formula Version History</DialogTitle>
                    <DialogDescription>View and restore previous versions of classification formulas</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    {getCurrentTabHistory().length > 0 ? (
                      getCurrentTabHistory().map((version, index) => (
                        <Card key={index}>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <Badge>{version.version}</Badge>
                                <span className="text-sm text-muted-foreground">{version.date}</span>
                              </div>
                              <span className="text-sm">By: {version.author}</span>
                            </div>
                            <div className="bg-muted p-3 rounded-md font-mono text-sm">{version.formula}</div>
                            <div className="flex justify-end mt-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => restoreHistoricalFormula(version.formula)}
                              >
                                <Copy className="h-3 w-3 mr-1" />
                                Restore
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))
                    ) : (
                      <div className="text-center py-4 text-muted-foreground">
                        No history available for this formula type.
                      </div>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {templateError && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{templateError}</AlertDescription>
            </Alert>
          )}

          {validationMessage && !isValidFormula && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{validationMessage}</AlertDescription>
            </Alert>
          )}

          {validationMessage && isValidFormula && (
            <Alert className="mb-4 bg-green-50 text-green-800 border-green-200">
              <Check className="h-4 w-4" />
              <AlertDescription>{validationMessage}</AlertDescription>
            </Alert>
          )}

          <Tabs
            value={activeFormulaTab}
            onValueChange={(value) => {
              setActiveFormulaTab(value)
              // Update formula elements based on the active tab
              switch (value) {
                case "value":
                  // Parse valueFormula to elements
                  setFormulaElements([
                    { type: "variable", value: "Annual_Consumption", display: "Annual Consumption" },
                    { type: "operator", value: "×", display: "×" },
                    { type: "variable", value: "Unit_Cost", display: "Unit Cost" },
                    { type: "operator", value: "÷", display: "÷" },
                    { type: "variable", value: "Total_Inventory_Value", display: "Total Inventory Value" },
                  ])
                  break
                case "volume":
                  setFormulaElements([
                    { type: "variable", value: "Annual_Quantity_Consumed", display: "Annual Quantity Consumed" },
                    { type: "operator", value: "÷", display: "÷" },
                    { type: "variable", value: "Total_Quantity", display: "Total Quantity" },
                  ])
                  break
                case "frequency":
                  setFormulaElements([
                    { type: "variable", value: "Number_of_Transactions", display: "Number of Transactions" },
                    { type: "operator", value: "÷", display: "÷" },
                    { type: "variable", value: "Total_Transactions", display: "Total Transactions" },
                  ])
                  break
                case "margin":
                  setFormulaElements([
                    { type: "operator", value: "(", display: "(" },
                    { type: "operator", value: "(", display: "(" },
                    { type: "variable", value: "Selling_Price", display: "Selling Price" },
                    { type: "operator", value: "-", display: "-" },
                    { type: "variable", value: "Unit_Cost", display: "Unit Cost" },
                    { type: "operator", value: ")", display: ")" },
                    { type: "operator", value: "÷", display: "÷" },
                    { type: "variable", value: "Selling_Price", display: "Selling Price" },
                    { type: "operator", value: ")", display: ")" },
                    { type: "operator", value: "×", display: "×" },
                    { type: "variable", value: "Annual_Consumption", display: "Annual Consumption" },
                  ])
                  break
              }

              // Reset validation state when changing tabs
              setIsValidFormula(true)
              setValidationMessage("")
            }}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="value">Value</TabsTrigger>
              <TabsTrigger value="volume">Volume</TabsTrigger>
              <TabsTrigger value="frequency">Frequency</TabsTrigger>
              <TabsTrigger value="margin">Margin</TabsTrigger>
            </TabsList>

            {isVisualBuilder ? (
              <div className="mt-4 space-y-4">
                {/* Visual Formula Builder */}
                <div className="p-3 bg-muted rounded-md min-h-[60px] flex flex-wrap items-center gap-2">
                  {formulaElements.length > 0 ? (
                    formulaElements.map((element, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className={`
                          flex items-center gap-1 px-2 py-1 
                          ${element.type === "variable" ? "bg-blue-50 text-blue-700 border-blue-200" : ""} 
                          ${element.type === "operator" ? "bg-amber-50 text-amber-700 border-amber-200" : ""}
                          ${element.type === "number" ? "bg-green-50 text-green-700 border-green-200" : ""}
                        `}
                      >
                        <span>{element.display}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-4 w-4 rounded-full hover:bg-muted-foreground/20"
                          onClick={() => removeFormulaElement(index)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </Badge>
                    ))
                  ) : (
                    <span className="text-muted-foreground">Your formula will appear here</span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Variables */}
                  <div>
                    <Label className="mb-2 block">Variables</Label>
                    <div className="space-y-2">
                      {getFilteredVariables().map((variable) => (
                        <TooltipProvider key={variable.id}>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                className="w-full justify-start text-left font-normal"
                                onClick={() =>
                                  addFormulaElement({
                                    type: "variable",
                                    value: variable.id,
                                    display: variable.label,
                                  })
                                }
                              >
                                {variable.label}
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent side="right">
                              <p>{variable.description}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    {/* Operators */}
                    <div>
                      <Label className="mb-2 block">Operators</Label>
                      <div className="grid grid-cols-3 gap-2">
                        {formulaOperators.map((operator) => (
                          <TooltipProvider key={operator.id}>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() =>
                                    addFormulaElement({
                                      type: "operator",
                                      value: operator.id,
                                      display: operator.label,
                                    })
                                  }
                                >
                                  {operator.label}
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent side="right">
                                <p>{operator.description}</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        ))}
                      </div>
                    </div>

                    {/* Numbers */}
                    <div>
                      <Label className="mb-2 block">Numbers</Label>
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          placeholder="Enter a number"
                          className="w-full"
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              const input = e.currentTarget as HTMLInputElement
                              if (input.value) {
                                addFormulaElement({
                                  type: "number",
                                  value: input.value,
                                  display: input.value,
                                })
                                input.value = ""
                              }
                            }
                          }}
                        />
                        <Button
                          variant="outline"
                          onClick={() => {
                            const input = document.querySelector('input[type="number"]') as HTMLInputElement
                            if (input && input.value) {
                              addFormulaElement({
                                type: "number",
                                value: input.value,
                                display: input.value,
                              })
                              input.value = ""
                            }
                          }}
                        >
                          Add
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2 border-t">
                  <div className="text-sm text-muted-foreground">
                    <span className="font-medium">Formula Preview:</span> {getActiveFormula()}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => addToHistory(getActiveFormula())}>
                      Save Version
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleValidateFormula}>
                      <Check className="h-4 w-4 mr-2" />
                      Validate Formula
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <TabsContent value={activeFormulaTab} className="space-y-4">
                <div className="mt-4">
                  <Textarea
                    value={getActiveFormula()}
                    onChange={(e) => handleFormulaChange(e.target.value)}
                    className="font-mono h-24"
                  />
                </div>
                <div className="flex justify-between">
                  <div className="flex items-center">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info className="h-4 w-4 text-muted-foreground mr-2" />
                        </TooltipTrigger>
                        <TooltipContent className="max-w-sm">
                          <p>
                            Use mathematical operators: ×, ÷, +, -, ()
                            <br />
                            Available variables:{" "}
                            {getFilteredVariables()
                              .map((v) => v.id)
                              .join(", ")}
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    <span className="text-sm text-muted-foreground">
                      Formula determines what percentage of total inventory {activeFormulaTab} each item represents
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => addToHistory(getActiveFormula())}>
                      Save Version
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleValidateFormula}>
                      Validate Formula
                    </Button>
                  </div>
                </div>
              </TabsContent>
            )}
          </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle>Formula Examples & Templates</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsTemplatesExpanded(!isTemplatesExpanded)}
              className="h-8 w-8 p-0"
            >
              {isTemplatesExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>

        {isTemplatesExpanded && (
          <CardContent>
            <div className="space-y-4">
              {getFilteredTemplates().map((template) => (
                <Card key={template.id} className="border border-muted">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{template.name}</CardTitle>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <div className="bg-muted p-3 rounded-md font-mono text-sm">{template.formula}</div>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => {
                        applyTemplate(template.formula, template.tab)
                        setIsVisualBuilder(true)
                      }}
                    >
                      Apply Template
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}
