import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Settings - JulleyOnline",
  description: "Manage your inventory system settings and features",
}

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <div className="space-y-6">{children}</div>
}
