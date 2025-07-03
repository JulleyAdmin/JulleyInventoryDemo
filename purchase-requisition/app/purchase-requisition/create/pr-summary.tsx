"use client"

import { format } from "date-fns"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useTheme } from "./theme-provider"
import { Sparkles } from "lucide-react"

interface PrSummaryProps {
  department: string
  requestor: string
  date?: Date
  total: number
  itemCount: number
}

export function PrSummary({ department, requestor, date, total, itemCount }: PrSummaryProps) {
  const { theme } = useTheme()

  return (
    <div className={`p-6 rounded-xl ${theme.cardBg} shadow-lg backdrop-blur-sm h-full`}>
      <h3 className={`text-lg font-medium mb-4 ${theme.primaryText}`}>PR Summary</h3>

      <div className="space-y-4">
        <div>
          <Badge className={`${theme.badgeBg} ${theme.badgeText} hover:${theme.badgeBg} border-0`}>Draft</Badge>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between">
            <span className={`text-sm ${theme.secondaryText}`}>Department</span>
            <span className={`text-sm font-medium ${theme.primaryText}`}>{department}</span>
          </div>
          <div className="flex justify-between">
            <span className={`text-sm ${theme.secondaryText}`}>Requestor</span>
            <span className={`text-sm font-medium ${theme.primaryText}`}>{requestor}</span>
          </div>
          <div className="flex justify-between">
            <span className={`text-sm ${theme.secondaryText}`}>Required By</span>
            <span className={`text-sm font-medium ${theme.primaryText}`}>
              {date ? format(date, "MMM d, yyyy") : "Not specified"}
            </span>
          </div>
        </div>

        <Separator className={theme.timelineLine} />

        <div className="space-y-2">
          <div className="flex justify-between">
            <span className={`text-sm ${theme.secondaryText}`}>Items</span>
            <span className={`text-sm font-medium ${theme.primaryText}`}>{itemCount}</span>
          </div>
          <div className="flex justify-between">
            <span className={`text-sm ${theme.secondaryText}`}>Total Amount</span>
            <span className={`text-sm font-medium ${theme.primaryText}`}>${total.toFixed(2)}</span>
          </div>
        </div>

        <div className={`${theme.accentBg} p-4 rounded-lg`}>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className={`h-4 w-4 ${theme.accentText}`} />
            <h4 className={`text-sm font-medium ${theme.accentText}`}>AI Insights</h4>
          </div>
          <p className={`text-xs ${theme.accentText}`}>
            Similar requisitions typically take 3-5 days for approval. Consider adding vendor recommendations to
            expedite the process.
          </p>
        </div>
      </div>
    </div>
  )
}
