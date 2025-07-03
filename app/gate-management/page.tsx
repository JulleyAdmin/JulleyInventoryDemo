"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function GateManagementPage() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to the dashboard as the default page
    router.replace("/gate-management/dashboard")
  }, [router])

  return null
} 