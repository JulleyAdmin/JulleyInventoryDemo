"use client"
import { Check, Clock, AlertCircle, X } from "lucide-react"
import { useTheme } from "../create/theme-provider"

interface ApprovalStep {
  step: string
  status: "completed" | "current" | "pending" | "approved" | "rejected"
  user: string | null
  date: Date | null
  comment: string | null
}

interface ApprovalWorkflowProps {
  steps: ApprovalStep[]
}

export function ApprovalWorkflow({ steps }: ApprovalWorkflowProps) {
  const { theme } = useTheme()

  return (
    <div className="w-full overflow-hidden">
      <div className="flex flex-col md:flex-row gap-6 md:items-start">
        {steps.map((step, index) => (
          <div key={index} className="flex-1 relative">
            <div className="flex items-center mb-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step.status === "completed" || step.status === "approved"
                    ? theme.timelineActiveDot
                    : step.status === "current"
                      ? "bg-blue-500"
                      : step.status === "rejected"
                        ? "bg-red-500"
                        : theme.timelineInactiveDot
                }`}
              >
                {step.status === "completed" || step.status === "approved" ? (
                  <Check className="h-4 w-4 text-white" />
                ) : step.status === "current" ? (
                  <Clock className="h-4 w-4 text-white" />
                ) : step.status === "rejected" ? (
                  <X className="h-4 w-4 text-white" />
                ) : (
                  <span className="text-white text-xs">{index + 1}</span>
                )}
              </div>
              {index < steps.length - 1 && (
                <div className={`h-1 flex-grow ${theme.timelineLine} ml-2 hidden md:block`}></div>
              )}
            </div>
            <div className="ml-10 md:ml-0">
              <h4
                className={`text-sm font-medium ${
                  step.status === "completed" || step.status === "approved" || step.status === "current"
                    ? theme.timelineActiveText
                    : theme.timelineInactiveText
                }`}
              >
                {step.step}
              </h4>
              {step.user && <p className={`text-xs ${theme.secondaryText} mt-1`}>{step.user}</p>}
              {step.status === "current" && (
                <div className={`mt-1 flex items-center text-xs text-blue-500`}>
                  <Clock className="mr-1 h-3 w-3" />
                  <span>Awaiting approval</span>
                </div>
              )}
              {step.status === "rejected" && (
                <div className={`mt-1 flex items-center text-xs text-red-500`}>
                  <AlertCircle className="mr-1 h-3 w-3" />
                  <span>Rejected</span>
                </div>
              )}
              {step.comment && <p className={`mt-1 text-xs italic ${theme.secondaryText}`}>"{step.comment}"</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
