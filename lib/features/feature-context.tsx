"use client"

import React, { createContext, useContext, useState, useEffect, useMemo } from "react"

interface FeatureContextType {
  enabledFeatures: string[]
  toggleFeature: (featureId: string, enabled: boolean) => void
  setEnabledFeatures: (features: string[]) => void
  isFeatureEnabled: (featureId: string) => boolean
}

const FeatureContext = createContext<FeatureContextType | undefined>(undefined)

const DEFAULT_ENABLED_FEATURES = [
  "coreInventory",
  "purchaseOrders",
  "goodsReceipt",
  "stockIssues",
  "stockTransfers",
  "inventoryCount",
  "inventoryClassification",
  "returnsManagement",
  "valuationReports",
  "userManagement",
  "notifications",
  "auditLogs",
  "invoiceManagement",
  "purchaseManagement",
  "gateManagement",
  "gateInwardEntry",
  "gateOutwardEntry",
  "visitorManagement",
  "gateAdmin",
  "vendorManagement"
] // All features enabled by default

export function FeatureProvider({ children }: { children: React.ReactNode }) {
  const [enabledFeatures, setEnabledFeaturesState] = useState<string[]>(() => {
    // Initialize from localStorage only once on mount
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("enabledFeatures")
      if (saved) {
        try {
          return JSON.parse(saved)
        } catch {
          return DEFAULT_ENABLED_FEATURES
        }
      }
    }
    return DEFAULT_ENABLED_FEATURES
  })

  // Save to localStorage when features change
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("enabledFeatures", JSON.stringify(enabledFeatures))
    }
  }, [enabledFeatures])

  const toggleFeature = (featureId: string, enabled: boolean) => {
    setEnabledFeaturesState((prev) => {
      if (enabled) {
        return prev.includes(featureId) ? prev : [...prev, featureId]
      } else {
        return prev.filter((id) => id !== featureId)
      }
    })
  }

  const setEnabledFeatures = (features: string[]) => {
    setEnabledFeaturesState(features)
  }

  const isFeatureEnabled = (featureId: string) => {
    return enabledFeatures.includes(featureId)
  }

  // Memoize context value to prevent unnecessary re-renders
  const value = useMemo(
    () => ({
      enabledFeatures,
      toggleFeature,
      setEnabledFeatures,
      isFeatureEnabled,
    }),
    [enabledFeatures]
  )

  return <FeatureContext.Provider value={value}>{children}</FeatureContext.Provider>
}

export function useFeatures() {
  const context = useContext(FeatureContext)
  if (context === undefined) {
    throw new Error("useFeatures must be used within a FeatureProvider")
  }
  return context
}

// Alias for backward compatibility
export const useFeatureFlag = useFeatures