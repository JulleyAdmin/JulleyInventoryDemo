"use client"

import { useState } from "react"
import { X, ArrowRight, ArrowLeft, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "./theme-provider"

interface TourGuideProps {
  onClose: () => void
}

export function TourGuide({ onClose }: TourGuideProps) {
  const { theme } = useTheme()
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    {
      title: "Welcome to Purchase Requisition",
      description:
        "This screen allows you to create a new purchase requisition. Let's walk through the key sections and actions you can take.",
      position: { top: "50%", left: "50%", transform: "translate(-50%, -50%)" },
    },
    {
      title: "Approval Process",
      description:
        "This section shows the approval workflow for your purchase requisition. You can see all the steps your request will go through after submission.",
      position: { top: "25%", left: "30%", transform: "translate(-50%, -50%)" },
    },
    {
      title: "PR Summary",
      description:
        "This widget provides a quick overview of your purchase requisition, including department, requestor, required date, and total amount.",
      position: { top: "25%", right: "20%", transform: "translate(0, -50%)" },
    },
    {
      title: "Requisition Details",
      description:
        "This section contains the basic information about your purchase requisition. You can request additional fields if needed.",
      position: { top: "40%", left: "50%", transform: "translate(-50%, -50%)" },
    },
    {
      title: "Required Information",
      description:
        "Fields marked with a red asterisk (*) are mandatory and must be filled before submission. The Cost Center and Requester fields are auto-filled based on your profile.",
      position: { top: "45%", left: "50%", transform: "translate(-50%, -50%)" },
    },
    {
      title: "Line Items",
      description:
        "Add one or more items to your purchase requisition. You can search for items, specify quantities, and see calculated totals. At least one item is required.",
      position: { top: "60%", left: "50%", transform: "translate(-50%, -50%)" },
    },
    {
      title: "Request More Fields",
      description:
        "If you need additional fields that aren't currently available, click the 'Request More Fields' button in any section.",
      position: { top: "40%", right: "25%", transform: "translate(0, 0)" },
    },
    {
      title: "Calculations",
      description:
        "The system automatically calculates subtotal, tax (7%), and total amount based on your line items. Hover over the info icons for more details on calculations.",
      position: { top: "75%", left: "50%", transform: "translate(-50%, -50%)" },
    },
    {
      title: "Actions",
      description:
        "Use the action bar at the bottom to save your draft or submit the requisition for approval. You can also cancel to discard changes.",
      position: { bottom: "10%", left: "50%", transform: "translate(-50%, 0)" },
    },
    {
      title: "Voice Assistant",
      description:
        "Click the sparkles icon in the top navigation to activate the voice assistant. You can use voice commands to create requisitions, add items, and more.",
      position: { top: "10%", right: "15%", transform: "translate(0, 0)" },
    },
    {
      title: "Voice Summary",
      description: "Use the Voice Summary button to hear a spoken summary of your purchase requisition details.",
      position: { top: "20%", right: "30%", transform: "translate(0, 0)" },
    },
    {
      title: "Report Issues or Request Features",
      description:
        "Click on your profile picture and select 'Report Issue / Request Feature' to provide feedback or report bugs.",
      position: { top: "10%", right: "10%", transform: "translate(0, 0)" },
    },
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onClose()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center">
      {/* Tooltip */}
      <div
        className={`absolute ${theme.cardBg} p-6 rounded-xl shadow-lg max-w-md`}
        style={{
          ...steps[currentStep].position,
          zIndex: 60,
        }}
      >
        <div className="flex items-center gap-2 mb-2">
          <HelpCircle className={`h-5 w-5 ${theme.accentText}`} />
          <h3 className={`text-lg font-semibold ${theme.primaryText}`}>{steps[currentStep].title}</h3>
        </div>
        <p className={theme.secondaryText}>{steps[currentStep].description}</p>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-1">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full ${index === currentStep ? theme.accentBg : "bg-gray-300"}`}
              ></div>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className={`${theme.secondaryButtonBg} border-0`}
            >
              <ArrowLeft className="h-4 w-4 mr-1" /> Previous
            </Button>
            <Button size="sm" onClick={handleNext} className={theme.primaryButtonBg}>
              {currentStep === steps.length - 1 ? "Finish" : "Next"}{" "}
              {currentStep < steps.length - 1 && <ArrowRight className="h-4 w-4 ml-1" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Close button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 right-4 rounded-full bg-black/20 hover:bg-black/30 text-white z-60"
        onClick={onClose}
      >
        <X className="h-5 w-5" />
      </Button>
    </div>
  )
}
