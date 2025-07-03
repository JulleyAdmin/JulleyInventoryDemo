"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { exportAllDataToExcel } from "@/utils/data-export"
import { useToast } from "@/components/ui/use-toast"

export function DataExportButton() {
  const [isExporting, setIsExporting] = useState(false)
  const { toast } = useToast()

  const handleExport = async () => {
    try {
      setIsExporting(true)
      toast({
        title: "Export Started",
        description: "Preparing your data for export...",
      })

      await exportAllDataToExcel()

      toast({
        title: "Export Complete",
        description: "Your data has been exported successfully.",
        variant: "success",
      })
    } catch (error) {
      console.error("Export error:", error)
      toast({
        title: "Export Failed",
        description: "There was an error exporting your data. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <Button onClick={handleExport} disabled={isExporting} variant="outline" className="flex items-center gap-2">
      <Download className="h-4 w-4" />
      {isExporting ? "Exporting..." : "Export All Data"}
    </Button>
  )
}
