"use client"

import { useTheme } from "./theme-provider"
import { Clock, Check } from "lucide-react"

export function ApprovalTimeline() {
  const { theme } = useTheme()

  return (
    <div className="w-full overflow-hidden">
      <div className="flex flex-col md:flex-row gap-6 md:items-start">
        {/* Step 1 */}
        <div className="flex-1 relative">
          <div className="flex items-center mb-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${theme.timelineActiveDot}`}>
              <Check className="h-4 w-4 text-white" />
            </div>
            <div className={`h-1 flex-grow ${theme.timelineLine} ml-2 hidden md:block`}></div>
          </div>
          <div className="ml-10 md:ml-0">
            <h4 className={`text-sm font-medium ${theme.timelineActiveText}`}>Requestor</h4>
            <p className={`text-xs ${theme.secondaryText} mt-1`}>Create and submit purchase requisition</p>
            <div className={`mt-1 flex items-center text-xs ${theme.accentText}`}>
              <Clock className="mr-1 h-3 w-3" />
              <span>In progress</span>
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex-1 relative">
          <div className="flex items-center mb-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${theme.timelineInactiveDot}`}>
              <span className="text-white text-xs">2</span>
            </div>
            <div className={`h-1 flex-grow ${theme.timelineLine} ml-2 hidden md:block`}></div>
          </div>
          <div className="ml-10 md:ml-0">
            <h4 className={`text-sm font-medium ${theme.timelineInactiveText}`}>Department Manager</h4>
            <p className={`text-xs ${theme.secondaryText} mt-1`}>First level approval</p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex-1 relative">
          <div className="flex items-center mb-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${theme.timelineInactiveDot}`}>
              <span className="text-white text-xs">3</span>
            </div>
            <div className={`h-1 flex-grow ${theme.timelineLine} ml-2 hidden md:block`}></div>
          </div>
          <div className="ml-10 md:ml-0">
            <h4 className={`text-sm font-medium ${theme.timelineInactiveText}`}>Finance Review</h4>
            <p className={`text-xs ${theme.secondaryText} mt-1`}>Budget verification and coding</p>
          </div>
        </div>

        {/* Step 4 */}
        <div className="flex-1 relative">
          <div className="flex items-center mb-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${theme.timelineInactiveDot}`}>
              <span className="text-white text-xs">4</span>
            </div>
          </div>
          <div className="ml-10 md:ml-0">
            <h4 className={`text-sm font-medium ${theme.timelineInactiveText}`}>Procurement</h4>
            <p className={`text-xs ${theme.secondaryText} mt-1`}>Final approval and purchase order creation</p>
          </div>
        </div>
      </div>
    </div>
  )
}
