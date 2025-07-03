"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface ApprovalSectionProps {
  formData: any
  updateFormData: (field: string, value: any) => void
  validationErrors: string[]
}

export function ApprovalSection({ formData, updateFormData, validationErrors }: ApprovalSectionProps) {
  const hasError = (field: string) => {
    return validationErrors.some((error) => error.toLowerCase().includes(field.toLowerCase()))
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <h3 className="font-medium mb-3">Requested By</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="requested-by">
              Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="requested-by"
              placeholder="Enter name"
              className={`mt-1.5 ${hasError("requestor") ? "border-destructive" : ""}`}
              value={formData.requestedBy}
              onChange={(e) => updateFormData("requestedBy", e.target.value)}
            />
            {hasError("requestor") && <p className="text-xs text-destructive mt-1">Requestor name is required</p>}
          </div>
          <div>
            <Label htmlFor="requested-date">Date</Label>
            <Input
              id="requested-date"
              type="date"
              className="mt-1.5"
              value={formData.requestedDate}
              onChange={(e) => updateFormData("requestedDate", e.target.value)}
              readOnly
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-medium mb-3">Approved By</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="approved-by">Name</Label>
            <Input
              id="approved-by"
              placeholder="Enter name"
              className="mt-1.5"
              value={formData.approvedBy}
              onChange={(e) => updateFormData("approvedBy", e.target.value)}
            />
            <p className="text-xs text-muted-foreground mt-1">Optional - can be filled later</p>
          </div>
          <div>
            <Label htmlFor="approved-date">Date</Label>
            <Input
              id="approved-date"
              type="date"
              className="mt-1.5"
              value={formData.approvedDate}
              onChange={(e) => updateFormData("approvedDate", e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
