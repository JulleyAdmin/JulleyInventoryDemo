"use client"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

interface IssueDetailsSectionProps {
  formData: any
  updateFormData: (field: string, value: any) => void
  validationErrors: string[]
}

export function IssueDetailsSection({ formData, updateFormData, validationErrors }: IssueDetailsSectionProps) {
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
  ]

  const hasError = (field: string) => {
    return validationErrors.some((error) => error.toLowerCase().includes(field.toLowerCase()))
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <div className="space-y-4">
          <div>
            <Label htmlFor="request-slip-number">Request Slip Number</Label>
            <Input
              id="request-slip-number"
              placeholder="Enter request slip number"
              className="mt-1.5"
              value={formData.requestSlipNumber || ""}
              onChange={(e) => updateFormData("requestSlipNumber", e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="location">
              Location <span className="text-destructive">*</span>
            </Label>
            <Select value={formData.location} onValueChange={(value) => updateFormData("location", value)}>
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
            <Label htmlFor="department">
              Department <span className="text-destructive">*</span>
            </Label>
            <Select value={formData.department} onValueChange={(value) => updateFormData("department", value)}>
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
  )
}
