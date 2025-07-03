import { Check, ChevronRight, Package, ClipboardCheck, Truck } from "lucide-react"
import { cn } from "@/lib/utils"

interface TransferTimelineProps {
  currentStep: "select" | "items" | "submit" | "acknowledge"
}

export function TransferTimeline({ currentStep }: TransferTimelineProps) {
  const steps = [
    {
      id: "select",
      name: "Select Warehouses",
      icon: Package,
      description: "Choose source and destination",
    },
    {
      id: "items",
      name: "Add Items",
      icon: ClipboardCheck,
      description: "Select items to transfer",
    },
    {
      id: "submit",
      name: "Review & Submit",
      icon: Truck,
      description: "Confirm transfer details",
    },
    {
      id: "acknowledge",
      name: "Confirmation",
      icon: Check,
      description: "Transfer submitted",
    },
  ]

  const getCurrentStepIndex = () => {
    return steps.findIndex((step) => step.id === currentStep)
  }

  return (
    <div className="space-y-6">
      <h3 className="font-medium text-sm text-muted-foreground">Transfer Progress</h3>
      <div className="space-y-2">
        {steps.map((step, index) => {
          const currentStepIndex = getCurrentStepIndex()
          const isActive = step.id === currentStep
          const isCompleted = index < currentStepIndex
          const isPending = index > currentStepIndex

          return (
            <div
              key={step.id}
              className={cn(
                "relative flex items-center gap-3 rounded-md border p-3 transition-colors",
                isActive && "bg-primary/5 border-primary/50",
                isCompleted && "bg-muted border-muted-foreground/20",
                isPending && "opacity-50",
              )}
            >
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border",
                  isActive && "bg-primary text-primary-foreground border-primary",
                  isCompleted && "bg-primary text-primary-foreground border-primary",
                  isPending && "bg-background border-muted-foreground/30",
                )}
              >
                {isCompleted ? <Check className="h-4 w-4" /> : <step.icon className="h-4 w-4" />}
              </div>
              <div className="flex-1 space-y-0.5">
                <div className="text-sm font-medium">{step.name}</div>
                <div className="text-xs text-muted-foreground">{step.description}</div>
              </div>
              {index < steps.length - 1 && (
                <ChevronRight className={cn("h-4 w-4 text-muted-foreground", isCompleted && "text-primary")} />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
