import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Scan, Printer, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Scans & Labels | Platform Utilities",
  description: "Barcode, QR code, and label management tools",
}

export default function ScansLabelsPage() {
  return (
    <div className="flex flex-col gap-4 p-4 md:p-8">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" asChild>
          <Link href="/platform-utilities">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Platform Utilities
          </Link>
        </Button>
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Scans & Labels</h1>
        <p className="text-muted-foreground">
          Generate and manage barcodes, QR codes, and custom labels for your inventory and business needs.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-4">
        <Link href="/platform-utilities/scans-labels/barcode-qr-center" className="cursor-pointer">
          <Card className="h-full transition-all hover:shadow-md">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium">Barcode & QR Code Center</CardTitle>
              <Scan className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <CardDescription>
                Generate, manage, and print barcodes and QR codes for inventory items and more.
              </CardDescription>
            </CardContent>
          </Card>
        </Link>
        <Card className="h-full transition-all hover:shadow-md">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium">Label Designer</CardTitle>
            <Printer className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <CardDescription>
              Design and create custom labels for products, shelves, and other inventory items.
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Related Resources</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Barcode Standards</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Learn about different barcode standards and when to use each type for your inventory management.
              </p>
              <Button variant="link" className="p-0 h-auto mt-2">
                View Documentation
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Label Printing Guide</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Best practices for printing labels, recommended printers, and troubleshooting common issues.
              </p>
              <Button variant="link" className="p-0 h-auto mt-2">
                View Guide
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
