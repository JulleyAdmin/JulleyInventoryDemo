"use client"

import { Clock, Check, ChevronRight } from "lucide-react"

interface TimelineStep {
  number: number
  title: string
  description: string
  isActive: boolean
  isCompleted: boolean
}

interface SimpleTimelineProps {
  steps: TimelineStep[]
}

export function SimpleTimeline({ steps }: SimpleTimelineProps) {
  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row gap-6 md:items-start">
        {steps.map((step, index) => (
          <div key={step.number} className="flex-1 relative">
            <div className="flex items-center mb-2">
              <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step.isCompleted 
                    ? 'bg-blue-500' 
                    : step.isActive 
                    ? 'bg-blue-500' 
                    : 'bg-gray-400 dark:bg-gray-600'
                }`}
              >
                {step.isCompleted ? (
                  <span className="text-white text-xs">✓</span>
                ) : (
                  <span className="text-white text-xs">{step.number}</span>
                )}
              </div>
              {index < steps.length - 1 && (
                <div className="h-1 flex-grow bg-gray-200 dark:bg-gray-700 ml-2 hidden md:block"></div>
              )}
            </div>
            <div className="ml-10 md:ml-0">
              <h4 className={`text-sm font-medium ${
                step.isActive || step.isCompleted 
                  ? 'text-blue-600' 
                  : 'text-gray-600 dark:text-gray-400'
              }`}>
                {step.title}
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{step.description}</p>
              {step.isActive && (
                <div className="mt-1 flex items-center text-xs text-blue-600">
                  <span className="mr-1">⏱</span>
                  <span>In progress</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function PurchaseApprovalTimeline() {
  const steps: TimelineStep[] = [
    {
      number: 1,
      title: "Requestor",
      description: "Create and submit purchase requisition",
      isActive: true,
      isCompleted: false
    },
    {
      number: 2,
      title: "Department Manager", 
      description: "First level approval",
      isActive: false,
      isCompleted: false
    },
    {
      number: 3,
      title: "Finance Review",
      description: "Budget verification and coding", 
      isActive: false,
      isCompleted: false
    },
    {
      number: 4,
      title: "Procurement",
      description: "Final approval and purchase order creation",
      isActive: false,
      isCompleted: false
    }
  ]

  return <SimpleTimeline steps={steps} />
}

export function SimpleApprovalTimeline() {
  return (
    <div className="w-full overflow-hidden">
      <div className="flex flex-col md:flex-row gap-6 md:items-start">
        {/* Step 1 - Current */}
        <div className="flex-1 relative">
          <div className="flex items-center mb-2">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
              <Check className="h-4 w-4 text-white" />
            </div>
            <div className="h-1 flex-grow bg-gray-200 dark:bg-gray-700 ml-2 hidden md:block"></div>
          </div>
          <div className="ml-10 md:ml-0">
            <h4 className="text-sm font-medium text-blue-600">Requestor</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Create and submit purchase requisition</p>
            <div className="mt-1 flex items-center text-xs text-blue-600">
              <Clock className="mr-1 h-3 w-3" />
              <span>In progress</span>
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex-1 relative">
          <div className="flex items-center mb-2">
            <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
              <span className="text-white text-xs">2</span>
            </div>
            <div className="h-1 flex-grow bg-gray-200 dark:bg-gray-700 ml-2 hidden md:block"></div>
          </div>
          <div className="ml-10 md:ml-0">
            <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Department Manager</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">First level approval</p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex-1 relative">
          <div className="flex items-center mb-2">
            <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
              <span className="text-white text-xs">3</span>
            </div>
            <div className="h-1 flex-grow bg-gray-200 dark:bg-gray-700 ml-2 hidden md:block"></div>
          </div>
          <div className="ml-10 md:ml-0">
            <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Finance Review</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Budget verification and coding</p>
          </div>
        </div>

        {/* Step 4 */}
        <div className="flex-1 relative">
          <div className="flex items-center mb-2">
            <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
              <span className="text-white text-xs">4</span>
            </div>
          </div>
          <div className="ml-10 md:ml-0">
            <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Procurement</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Final approval and purchase order creation</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Collapsible Approval Process component
export function CollapsibleApprovalProcess({ 
  isTimelineOpen, 
  setIsTimelineOpen 
}: { 
  isTimelineOpen: boolean
  setIsTimelineOpen: (open: boolean) => void 
}) {
  return (
    <div className="mb-6">
      <div className="bg-card rounded-xl shadow-lg backdrop-blur-sm border">
        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-medium">Approval Process</h3>
            <button
              onClick={() => setIsTimelineOpen(!isTimelineOpen)}
              className="flex items-center text-muted-foreground hover:text-foreground text-sm"
            >
              {isTimelineOpen ? (
                <>
                  <ChevronRight className="h-4 w-4 mr-1 rotate-90 transition-transform" />
                  <span className="text-xs">Collapse</span>
                </>
              ) : (
                <>
                  <ChevronRight className="h-4 w-4 mr-1 transition-transform" />
                  <span className="text-xs">Expand</span>
                </>
              )}
            </button>
          </div>

          {isTimelineOpen ? (
            <SimpleApprovalTimeline />
          ) : (
            <div className="mt-2 text-sm text-muted-foreground flex items-center overflow-x-auto pb-2">
              <div className="flex items-center mr-4">
                <div className="w-4 h-4 rounded-full bg-blue-500 mr-2 flex items-center justify-center">
                  <span className="text-white text-[10px]">1</span>
                </div>
                <span>Requestor</span>
              </div>
              <ChevronRight className="h-3 w-3 mx-1 opacity-50" />
              <div className="flex items-center mr-4">
                <div className="w-4 h-4 rounded-full bg-gray-400 dark:bg-gray-600 mr-2 flex items-center justify-center">
                  <span className="text-white text-[10px]">2</span>
                </div>
                <span>Dept. Manager</span>
              </div>
              <ChevronRight className="h-3 w-3 mx-1 opacity-50" />
              <div className="flex items-center mr-4">
                <div className="w-4 h-4 rounded-full bg-gray-400 dark:bg-gray-600 mr-2 flex items-center justify-center">
                  <span className="text-white text-[10px]">3</span>
                </div>
                <span>Finance</span>
              </div>
              <ChevronRight className="h-3 w-3 mx-1 opacity-50" />
              <div className="flex items-center">
                <div className="w-4 h-4 rounded-full bg-gray-400 dark:bg-gray-600 mr-2 flex items-center justify-center">
                  <span className="text-white text-[10px]">4</span>
                </div>
                <span>Procurement</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
} 