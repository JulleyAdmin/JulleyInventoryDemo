"use client"

import { useState } from "react"
import { GlobalThresholdSection } from "./global-threshold-section"
import { ItemSpecificSection } from "./item-specific-section"

export function ThresholdSetupTab() {
  const [globalValues, setGlobalValues] = useState<
    | {
        minLevel: number
        maxLevel: number
        reorderPoint: number
        safetyStock: number
      }
    | undefined
  >(undefined)

  const handleApplyGlobalToAll = (values: {
    minLevel: number
    maxLevel: number
    reorderPoint: number
    safetyStock: number
  }) => {
    setGlobalValues(values)
  }

  const handleGlobalApplied = () => {
    // Reset the global values after they've been applied
    setGlobalValues(undefined)
  }

  return (
    <div className="space-y-8">
      {/* Global Threshold Setup Section */}
      <GlobalThresholdSection onApplyGlobalToAll={handleApplyGlobalToAll} />

      {/* Item-Specific Thresholds Section */}
      <ItemSpecificSection globalValues={globalValues} onGlobalApplied={handleGlobalApplied} />
    </div>
  )
}
