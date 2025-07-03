"use client"

import { RouteGuard } from "@/lib/features/route-guard"

export default function InvoiceManagementLayout({ children }: { children: React.ReactNode }) {
  return <RouteGuard feature="invoiceManagement">{children}</RouteGuard>
}