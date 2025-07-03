import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Grid, Scan, FileText, Printer, Settings, Users } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Platform Utilities | Julley Online",
  description: "Platform utilities and tools for Julley Online",
}

export default function PlatformUtilitiesPage() {
  return (
    <div className="flex flex-col gap-4 p-4 md:p-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Platform Utilities</h1>
        <p className="text-muted-foreground">
          Access and manage various platform utilities and tools to enhance your workflow.
        </p>
      </div>

      <Tabs defaultValue="tools" className="w-full">
        <TabsList>
          <TabsTrigger value="tools">Available Tools</TabsTrigger>
          <TabsTrigger value="recent">Recently Used</TabsTrigger>
          <TabsTrigger value="favorites">Favorites</TabsTrigger>
        </TabsList>
        <TabsContent value="tools" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
            <Card className="h-full transition-all hover:shadow-md">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-medium">Document Templates</CardTitle>
                <FileText className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Create and manage templates for invoices, receipts, and other business documents.
                </CardDescription>
              </CardContent>
            </Card>
            <Card className="h-full transition-all hover:shadow-md">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-medium">User Management</CardTitle>
                <Users className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Manage user accounts, permissions, and access controls for your organization.
                </CardDescription>
              </CardContent>
            </Card>
            <Card className="h-full transition-all hover:shadow-md">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-medium">System Configuration</CardTitle>
                <Settings className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Configure system settings, preferences, and integration options for your platform.
                </CardDescription>
              </CardContent>
            </Card>
            <Link href="/platform-utilities/data-management" className="cursor-pointer">
              <Card className="h-full transition-all hover:shadow-md">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-lg font-medium">Data Import/Export</CardTitle>
                  <Grid className="h-5 w-5 text-primary" />
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Import and export data in various formats to integrate with other systems.
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          </div>
        </TabsContent>
        <TabsContent value="recent">
          <div className="rounded-md border p-8 text-center">
            <p className="text-muted-foreground">No recently used tools found.</p>
          </div>
        </TabsContent>
        <TabsContent value="favorites">
          <div className="rounded-md border p-8 text-center">
            <p className="text-muted-foreground">No favorite tools found. Mark tools as favorites to see them here.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
