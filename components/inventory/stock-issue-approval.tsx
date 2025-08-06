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
    <div className="max-w-md">
      <div>
        <h3 className="font-medium mb-3">Approved By</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="approved-by">
              Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="approved-by"
              placeholder="Enter name"
              className={`mt-1.5 ${hasError("approved") ? "border-destructive" : ""}`}
              value={formData.approvedBy}
              onChange={(e) => updateFormData("approvedBy", e.target.value)}
            />
            {hasError("approved") && <p className="text-xs text-destructive mt-1">Approved by name is required</p>}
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
