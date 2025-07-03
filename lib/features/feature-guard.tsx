"use client"

import type React from "react"

import { useFeatureFlag } from "./feature-context"

interface FeatureGuardProps {
  feature: string
  children: React.ReactNode
  fallback?: React.ReactNode
}

export function FeatureGuard({ feature, children, fallback = null }: FeatureGuardProps) {
  const isEnabled = useFeatureFlag(feature)

  if (!isEnabled) {
    return <>{fallback}</>
  }

  return <>{children}</>
}
