"use client"

import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

export default function StockIssueConfirmationPage() {
  const searchParams = useSearchParams()
  const issueId = searchParams.get("id") || "Unknown"

  return (
    <div className="container mx-auto py-12">
      <div className="max-w-md mx-auto text-center">
        <div className="flex justify-center mb-4">
          <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
            <CheckCircle2 className="h-10 w-10 text-primary" />
          </div>
        </div>

        <h1 className="text-2xl font-bold mb-2">Stock Issue Submitted</h1>
        <p className="text-muted-foreground mb-6">Your stock issue has been submitted successfully.</p>

        <div className="bg-muted p-4 rounded-md mb-6">
          <p className="text-sm font-medium">Issue Number</p>
          <p className="text-xl font-bold">{issueId}</p>
        </div>

        <div className="flex flex-col space-y-2">
          <Button asChild>
            <Link href="/inventory/stock-issue">Create Another Issue</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/inventory">Return to Inventory</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
