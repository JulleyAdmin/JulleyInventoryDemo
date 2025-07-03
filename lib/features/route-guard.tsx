"use client"

import type React from "react"

import { useFeatures } from "./feature-context"
import type { FeatureKey } from "./feature-config"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { ShieldX } from "lucide-react"
import Link from "next/link"

interface RouteGuardProps {
  feature: FeatureKey
  children: React.ReactNode
  fallbackMessage?: string
  redirectTo?: string
}

export function RouteGuard({
  feature,
  children,
  fallbackMessage = "This feature is not available with your current subscription.",
  redirectTo = "/inventory",
}: RouteGuardProps) {
  const { isFeatureEnabled } = useFeatures()

  if (!isFeatureEnabled(feature)) {
    return (
      <div className="container mx-auto py-12 px-4">
        <div className="max-w-md mx-auto">
          <Alert className="border-orange-200 bg-orange-50">
            <ShieldX className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-800">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Feature Not Available</h3>
                  <p className="text-sm">{fallbackMessage}</p>
                </div>
                <div className="flex gap-2">
                  <Button asChild variant="outline" size="sm">
                    <Link href={redirectTo}>Go Back</Link>
                  </Button>
                  <Button asChild size="sm">
                    <Link href="/settings/features">Manage Features</Link>
                  </Button>
                </div>
              </div>
            </AlertDescription>
          </Alert>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
