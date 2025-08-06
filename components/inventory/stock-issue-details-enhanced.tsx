"use client"
import { useState, useEffect } from "react"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { mockStockRequests, getRequestItems, mockUsers, mockProductDetails } from "@/data/stock-request-data"

interface IssueDetailsSectionProps {
  formData: any
  updateFormData: (field: string, value: any) => void
  validationErrors: string[]
}

export function IssueDetailsSectionEnhanced({ formData, updateFormData, validationErrors }: IssueDetailsSectionProps) {
  const [selectedRequest, setSelectedRequest] = useState<any>(null)

  const locations = [
    { id: "wh-1", name: "Main Warehouse" },
    { id: "wh-2", name: "North Distribution Center" },
    { id: "wh-3", name: "South Distribution Center" },
    { id: "store-1", name: "Retail Store - Downtown" },
    { id: "store-2", name: "Retail Store - Westside" },
  ]

  const departments = [
    { id: "prod", name: "Production" },
    { id: "sales", name: "Sales" },
    { id: "mkt", name: "Marketing" },
    { id: "rd", name: "R&D" },
    { id: "admin", name: "Administration" },
    { id: "it", name: "IT" },
    { id: "maint", name: "Maintenance" },
    { id: "qc", name: "Quality Control" },
    { id: "pack", name: "Packaging" },
  ]

  const hasError = (field: string) => {
    return validationErrors.some((error) => error.toLowerCase().includes(field.toLowerCase()))
  }

  // Get only approved stock requests
  const approvedRequests = mockStockRequests.filter(req => req.status === "Approved")

  const handleSelectRequest = (requestId: string) => {
    const request = mockStockRequests.find(r => r.request_id === requestId)
    if (request) {
      setSelectedRequest(request)
      updateFormData("requestSlipNumber", request.request_number)
      
      // Auto-fill location from request
      updateFormData("location", request.location_id)
      
      // Auto-fill department based on request
      const deptMapping: { [key: string]: string } = {
        "Production": "prod",
        "Maintenance": "maint",
        "Quality Control": "qc",
        "R&D": "rd",
        "Packaging": "pack",
        "IT Department": "it",
      }
      
      const mappedDept = deptMapping[request.requesting_department]
      if (mappedDept) {
        updateFormData("department", mappedDept)
      }

      // Auto-fill requestor info
      const requestor = mockUsers[request.requested_by]
      if (requestor) {
        updateFormData("requestedBy", requestor.name)
      }

      // Load items from the request
      const requestItems = getRequestItems(requestId)
      const items = requestItems.map((item, index) => {
        const product = mockProductDetails[item.product_id]
        const remainingToIssue = (item.quantity_approved || item.quantity_requested) - (item.quantity_issued || 0)
        
        // Generate proper product codes based on product_id
        const codeMapping: { [key: string]: string } = {
          "prod001": "STL-001",
          "prod002": "WLD-002", 
          "prod003": "BRG-003",
          "prod004": "VBT-004",
          "prod005": "CHM-005",
          "prod006": "ELC-006",
          "prod007": "BOX-007",
          "prod008": "BWR-008"
        }
        
        return {
          id: `item-${index}`,
          productId: item.product_id,
          name: product?.name || "Unknown Product",
          code: codeMapping[item.product_id] || item.product_id.toUpperCase(),
          requestQuantity: item.quantity_approved || item.quantity_requested, // New field for request quantity
          quantity: remainingToIssue, // Issued quantity (remaining to issue)
          unit: product?.unit || "PCS",
          batch: "",
          expiryDate: "",
          reason: item.notes || request.purpose || "As per approved request",
          currentStock: product?.currentStock || 0,
          remainingToIssue: remainingToIssue
        }
      }).filter(item => item.remainingToIssue > 0) // Only show items that still need to be issued

      updateFormData("items", items)
      updateFormData("notes", `Fulfilling approved request: ${request.request_number} - ${request.purpose}`)
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <div className="space-y-4">
          <div>
            <Label htmlFor="request-slip-number">Request Slip Number</Label>
            <Select 
              value={selectedRequest?.request_id || ""} 
              onValueChange={(value) => {
                handleSelectRequest(value)
              }}
            >
              <SelectTrigger id="request-slip-number" className="mt-1.5">
                <SelectValue placeholder="Select approved stock request" />
              </SelectTrigger>
              <SelectContent>
                {approvedRequests.map((request) => {
                  const items = getRequestItems(request.request_id)
                  const pendingItems = items.filter(item => 
                    (item.quantity_approved || 0) > (item.quantity_issued || 0)
                  ).length
                  return (
                    <SelectItem key={request.request_id} value={request.request_id}>
                      {request.request_number}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="location">
              Location <span className="text-destructive">*</span>
            </Label>
            <Select value={formData.location} onValueChange={(value) => updateFormData("location", value)} disabled={selectedRequest !== null}>
              <SelectTrigger id="location" className={`mt-1.5 ${hasError("location") ? "border-destructive" : ""}`}>
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((location) => (
                  <SelectItem key={location.id} value={location.id}>
                    {location.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {hasError("location") && <p className="text-xs text-destructive mt-1">Location is required</p>}
          </div>

          <div>
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              placeholder="Enter any additional notes or comments about this stock issue"
              className="mt-1.5 h-32"
              value={formData.notes}
              onChange={(e) => updateFormData("notes", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {selectedRequest && (
          <>
            <div>
              <Label htmlFor="requestedBy">Requested By</Label>
              <Input
                id="requestedBy"
                value={formData.requestedBy || ""}
                disabled
                className="mt-1.5 bg-muted"
              />
            </div>
            <div>
              <Label htmlFor="requestedDate">Requested Date</Label>
              <Input
                id="requestedDate"
                value={selectedRequest?.request_date || ""}
                disabled
                className="mt-1.5 bg-muted"
              />
            </div>
          </>
        )}
        <div>
          <Label htmlFor="collectorName">
            Collector Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="collectorName"
            placeholder="Enter name of staff collecting the inventory"
            className="mt-1.5"
            value={formData.collectorName || ""}
            onChange={(e) => updateFormData("collectorName", e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="department">
            Department <span className="text-destructive">*</span>
          </Label>
          <Select value={formData.department} onValueChange={(value) => updateFormData("department", value)} disabled={selectedRequest !== null}>
            <SelectTrigger id="department" className={`mt-1.5 ${hasError("department") ? "border-destructive" : ""}`}>
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent>
              {departments.map((dept) => (
                <SelectItem key={dept.id} value={dept.id}>
                  {dept.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {hasError("department") && <p className="text-xs text-destructive mt-1">Department is required</p>}
        </div>
      </div>
    </div>
  )
}