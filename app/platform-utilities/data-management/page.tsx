import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DataExport } from "@/components/data-management/data-export"
import { DataImport } from "@/components/data-management/data-import"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Data Management | Julley Online",
  description: "Import and export data for your inventory management system",
}

export default function DataManagementPage() {
  return (
    <div className="flex flex-col gap-4 p-4 md:p-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Data Management</h1>
        <p className="text-muted-foreground">
          Import and export data to integrate with other systems and create user journeys.
        </p>
      </div>

      <Tabs defaultValue="export" className="w-full">
        <TabsList>
          <TabsTrigger value="export">Export Data</TabsTrigger>
          <TabsTrigger value="import">Import Data</TabsTrigger>
        </TabsList>
        <TabsContent value="export" className="space-y-4 pt-4">
          <DataExport />
        </TabsContent>
        <TabsContent value="import" className="space-y-4 pt-4">
          <DataImport />
        </TabsContent>
      </Tabs>
    </div>
  )
}
