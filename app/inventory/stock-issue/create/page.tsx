"use client"

import { useState } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { StickyActionBar } from "@/components/ui/sticky-action-bar"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { StockIssueItemsTable } from "@/components/inventory/stock-issue-items-table"
import { IssueDetailsSectionEnhanced } from "@/components/inventory/stock-issue-details-enhanced"
import { ApprovalSection } from "@/components/inventory/stock-issue-approval"
import { useRouter } from "next/navigation"
import { AlertCircle, ArrowLeft, Calendar } from "lucide-react"
import { AttachmentsSection } from "@/components/inventory/stock-issue-attachments"

export default function CreateStockIssuePage() {
  const { toast } = useToast()
  const router = useRouter()
  const [validationErrors, setValidationErrors] = useState<string[]>([])

  const [formData, setFormData] = useState({
    issueNumber: `ISS-${Math.floor(Math.random() * 10000)
      .toString()
      .padStart(4, "0")}`,
    issueDate: new Date().toISOString().split("T")[0],
    location: "",
    department: "",
    requestSlipNumber: "",
    notes: "",
    items: [],
    requestedBy: "",
    requestedDate: new Date().toISOString().split("T")[0],
    approvedBy: "",
    approvedDate: "",
    attachments: [],
  })

  const updateFormData = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const validateForm = () => {
    const errors = []

    if (formData.items.length === 0) {
      errors.push("At least one item must be added")
    }

    if (!formData.location) {
      errors.push("Location is required")
    }

    if (!formData.department) {
      errors.push("Department is required")
    }

    if (!formData.approvedBy) {
      errors.push("Approved by name is required")
    }

    // Check if any items are missing reasons
    const itemsWithoutReasons = formData.items.filter((item: any) => !item.reason)
    if (itemsWithoutReasons.length > 0) {
      errors.push(`${itemsWithoutReasons.length} item(s) are missing reasons`)
    }

    setValidationErrors(errors)
    return errors.length === 0
  }

  const handleSubmit = () => {
    if (validateForm()) {
      toast({
        title: "Stock Issue Submitted",
        description: `Issue #${formData.issueNumber} has been submitted successfully.`,
      })

      // Navigate to confirmation page
      router.push(`/inventory/stock-issue/confirmation?id=${formData.issueNumber}`)
    } else {
      toast({
        title: "Validation Error",
        description: "Please fix the errors before submitting.",
        variant: "destructive",
      })
    }
  }

  const handleSaveDraft = () => {
    toast({
      title: "Draft Saved",
      description: `Issue #${formData.issueNumber} has been saved as draft.`,
    })
  }

  const handleReset = () => {
    setFormData({
      issueNumber: `ISS-${Math.floor(Math.random() * 10000)
        .toString()
        .padStart(4, "0")}`,
      issueDate: new Date().toISOString().split("T")[0],
      location: "",
      department: "",
      requestSlipNumber: "",
      notes: "",
      items: [],
      requestedBy: "",
      requestedDate: new Date().toISOString().split("T")[0],
      approvedBy: "",
      approvedDate: "",
      attachments: [],
    })
    setValidationErrors([])

    toast({
      title: "Form Reset",
      description: "All fields have been cleared.",
    })
  }

  // Format date for display (DD/MM/YYYY)
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date
      .toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
      .replace(/\//g, "/")
  }

  const handleAddItem = () => {
    const newItem = {
      id: `item-${Date.now()}`,
      itemCode: "",
      itemName: "",
      quantity: 1,
      unit: "EA",
      rate: 0,
      returnable: false,
      reason: "",
      notes: "",
      isNew: true, // Flag to indicate this is a new row that needs dropdown
      autoOpen: true, // Flag to auto-open the dropdown
    }
    updateFormData("items", [...formData.items, newItem])
  }

  return (
    <div className="container mx-auto py-6 space-y-8 pb-24">
      {/* Header with Slip Number and Issue Date at top right - matching GR Entry style */}
      <div className="flex justify-between items-center">
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-1">
            <Button variant="ghost" size="sm" className="gap-1" onClick={() => router.push("/inventory/stock-issue")}>
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Stock Issue</h1>
          <p className="text-muted-foreground">
            Create a manual stock issue to record items being removed from inventory
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-full bg-background border px-4 py-2 text-sm font-medium text-foreground">{formData.issueNumber}</div>

          <div className="rounded-full bg-background border px-4 py-2 text-sm font-medium flex items-center gap-2 text-foreground">
            <Calendar className="h-4 w-4" />
            <input
              type="date"
              value={formData.issueDate}
              onChange={(e) => updateFormData("issueDate", e.target.value)}
              className="border-none p-0 w-[110px] focus:outline-none focus:ring-0 bg-transparent text-foreground"
            />
          </div>
        </div>
      </div>

      {validationErrors.length > 0 && (
        <div className="bg-destructive/10 border border-destructive rounded-md p-4">
          <div className="flex items-start gap-2">
            <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
            <div>
              <h3 className="font-medium text-destructive">Please fix the following errors:</h3>
              <ul className="list-disc list-inside mt-1.5 text-sm text-destructive space-y-1">
                {validationErrors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <Accordion type="single" collapsible defaultValue="issue-details" className="w-full">
        <AccordionItem value="issue-details" className="border rounded-md">
          <AccordionTrigger className="px-4 py-2 hover:no-underline">
            <span className="text-lg font-medium">Issue Details</span>
          </AccordionTrigger>
          <AccordionContent className="px-4 py-4 pt-2">
            <IssueDetailsSectionEnhanced
              formData={formData}
              updateFormData={updateFormData}
              validationErrors={validationErrors}
            />
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <div className="border rounded-md">
        <div className="px-4 py-3 bg-muted/40 border-b flex justify-between items-center">
          <h3 className="text-lg font-medium">Items</h3>
          <Button size="sm" onClick={handleAddItem}>
            Add Items
          </Button>
        </div>
        <div className="p-4">
          <StockIssueItemsTable
            items={formData.items}
            updateItems={(items) => updateFormData("items", items)}
            showAddButton={false} // Hide any add button at the bottom
            department={formData.department}
          />
        </div>
      </div>

      <Accordion type="single" collapsible defaultValue="attachments" className="w-full">
        <AccordionItem value="attachments" className="border rounded-md">
          <AccordionTrigger className="px-4 py-2 hover:no-underline">
            <span className="text-lg font-medium">Attachments</span>
          </AccordionTrigger>
          <AccordionContent className="px-4 py-4 pt-2">
            <AttachmentsSection formData={formData} updateFormData={updateFormData} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Accordion type="single" collapsible defaultValue="approval" className="w-full">
        <AccordionItem value="approval" className="border rounded-md">
          <AccordionTrigger className="px-4 py-2 hover:no-underline">
            <span className="text-lg font-medium">Approval</span>
          </AccordionTrigger>
          <AccordionContent className="px-4 py-4 pt-2">
            <ApprovalSection formData={formData} updateFormData={updateFormData} validationErrors={validationErrors} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <StickyActionBar>
        <div className="flex items-center justify-between w-full">
          <div>
            <Button variant="outline" onClick={handleReset}>
              Reset
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleSaveDraft}>
              Save as Draft
            </Button>
            <Button onClick={handleSubmit}>Submit Stock Issue</Button>
          </div>
        </div>
      </StickyActionBar>
    </div>
  )
}
