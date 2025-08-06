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
  const [enabledFeatures, setEnabledFeaturesState] = useState<string[]>(DEFAULT_ENABLED_FEATURES)
  const [isLoaded, setIsLoaded] = useState(false)

  // Async initialization to prevent blocking
  useEffect(() => {
    const initializeFeatures = async () => {
      if (typeof window !== "undefined") {
        try {
          const saved = localStorage.getItem("enabledFeatures")
          if (saved) {
            const parsed = JSON.parse(saved)
            setEnabledFeaturesState(parsed)
          }
        } catch (error) {
          console.warn("Failed to parse feature settings:", error)
        }
      }
      setIsLoaded(true)
    }

    initializeFeatures()
  }, [])

  // Debounced save to localStorage to prevent excessive writes
  useEffect(() => {
    if (!isLoaded) return

    const timeoutId = setTimeout(() => {
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("enabledFeatures", JSON.stringify(enabledFeatures))
        } catch (error) {
          console.warn("Failed to save feature settings:", error)
        }
      }
    }, 100)

    return () => clearTimeout(timeoutId)
  }, [enabledFeatures, isLoaded])

  // Create feature set for O(1) lookups
  const featureSet = useMemo(() => new Set(enabledFeatures), [enabledFeatures])

  // Memoize individual functions to prevent recreation
  const stableToggleFeature = React.useCallback((featureId: string, enabled: boolean) => {
    setEnabledFeaturesState((prev) => {
      if (enabled) {
        return prev.includes(featureId) ? prev : [...prev, featureId]
      } else {
        return prev.filter((id) => id !== featureId)
      }
    })
  }, [])

  const stableSetEnabledFeatures = React.useCallback((features: string[]) => {
    setEnabledFeaturesState(features)
  }, [])

  const stableIsFeatureEnabled = React.useCallback((featureId: string) => {
    return featureSet.has(featureId)
  }, [featureSet])

  // Memoize context value to prevent unnecessary re-renders
  const value = useMemo(
    () => ({
      enabledFeatures,
      toggleFeature: stableToggleFeature,
      setEnabledFeatures: stableSetEnabledFeatures,
      isFeatureEnabled: stableIsFeatureEnabled,
    }),
    [enabledFeatures, stableToggleFeature, stableSetEnabledFeatures, stableIsFeatureEnabled]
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