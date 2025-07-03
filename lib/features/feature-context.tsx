"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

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
  const [enabledFeatures, setEnabledFeaturesState] = useState<string[]>(DEFAULT_ENABLED_FEATURES)

  // Load from localStorage on mount
  useEffect(() => {
    // For now, always use all features enabled
    setEnabledFeaturesState(DEFAULT_ENABLED_FEATURES)
    localStorage.setItem("enabledFeatures", JSON.stringify(DEFAULT_ENABLED_FEATURES))
  }, [])

  // Save to localStorage when features change
  useEffect(() => {
    localStorage.setItem("enabledFeatures", JSON.stringify(enabledFeatures))
  }, [enabledFeatures])

  const toggleFeature = (featureId: string, enabled: boolean) => {
    setEnabledFeaturesState((prev) => {
      if (enabled) {
        return [...prev, featureId]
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

  return (
    <FeatureContext.Provider
      value={{
        enabledFeatures,
        toggleFeature,
        setEnabledFeatures,
        isFeatureEnabled,
      }}
    >
      {children}
    </FeatureContext.Provider>
  )
}

export function useFeatures() {
  const context = useContext(FeatureContext)
  if (context === undefined) {
    throw new Error("useFeatures must be used within a FeatureProvider")
  }
  return context
}

export function useFeatureFlag(featureId: string) {
  const { isFeatureEnabled } = useFeatures()
  return isFeatureEnabled(featureId)
}
