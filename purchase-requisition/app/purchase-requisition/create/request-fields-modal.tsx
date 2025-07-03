"use client"

import { useState } from "react"
import { X, Plus, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "./theme-provider"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { toast } from "@/hooks/use-toast"

interface RequestFieldsModalProps {
  onClose: () => void
  section: string
}

export function RequestFieldsModal({ onClose, section }: RequestFieldsModalProps) {
  const { theme } = useTheme()
  const [fieldName, setFieldName] = useState("")
  const [fieldDescription, setFieldDescription] = useState("")
  const [fieldType, setFieldType] = useState("text")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = () => {
    if (!fieldName.trim()) {
      toast({
        title: "Field name required",
        description: "Please enter a name for the requested field.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      toast({
        title: "Field request submitted",
        description: "Your request for a new field has been submitted for review.",
      })
      onClose()
    }, 1000)
  }

  const sectionTitle = section === "header" ? "Requisition Details" : "Line Items"

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className={`relative w-full max-w-md rounded-2xl ${theme.cardBg} shadow-xl p-6`}>
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-4 rounded-full opacity-70 hover:opacity-100"
          onClick={onClose}
        >
          <X className="h-5 w-5" />
        </Button>

        <div className="flex items-center gap-3 mb-6">
          <div className={`p-2 rounded-full ${theme.accentBg}`}>
            <Plus className={`h-6 w-6 ${theme.accentText}`} />
          </div>
          <h2 className={`text-xl font-semibold ${theme.primaryText}`}>Request Additional Field</h2>
        </div>

        <p className={`mb-4 ${theme.secondaryText}`}>
          Request a new field to be added to the {sectionTitle} section. Your request will be reviewed by the system
          administrators.
        </p>

        <div className="space-y-4">
          <div>
            <Label htmlFor="field-name" className={theme.labelText}>
              Field Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="field-name"
              placeholder="e.g., Vendor ID, Project Code"
              value={fieldName}
              onChange={(e) => setFieldName(e.target.value)}
              className={`${theme.inputBg} ${theme.inputText} mt-1 border-0 focus-visible:ring-1 focus-visible:ring-offset-0 ${theme.inputRing}`}
            />
          </div>

          <div>
            <Label htmlFor="field-description" className={theme.labelText}>
              Description <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="field-description"
              placeholder="Explain why this field is needed and how it should be used"
              value={fieldDescription}
              onChange={(e) => setFieldDescription(e.target.value)}
              className={`min-h-[100px] ${theme.inputBg} ${theme.inputText} mt-1 border-0 focus-visible:ring-1 focus-visible:ring-offset-0 ${theme.inputRing}`}
            />
          </div>

          <div>
            <Label className={theme.labelText}>
              Field Type <span className="text-red-500">*</span>
            </Label>
            <RadioGroup value={fieldType} onValueChange={setFieldType} className="mt-2">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="text" id="text" />
                <Label htmlFor="text">Text</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="number" id="number" />
                <Label htmlFor="number">Number</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="date" id="date" />
                <Label htmlFor="date">Date</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="dropdown" id="dropdown" />
                <Label htmlFor="dropdown">Dropdown</Label>
              </div>
            </RadioGroup>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <Button
            variant="outline"
            onClick={onClose}
            className={`${theme.secondaryButtonBg} ${theme.secondaryButtonText} border-0`}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`${theme.primaryButtonBg} hover:${theme.primaryButtonBgHover}`}
          >
            <Check className="mr-2 h-4 w-4" />
            {isSubmitting ? "Submitting..." : "Submit Request"}
          </Button>
        </div>
      </div>
    </div>
  )
}
