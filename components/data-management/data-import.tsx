"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useToast } from "@/components/ui/use-toast"
import { Upload, FileSpreadsheet, FileText, Database, ArrowRight } from "lucide-react"
import { Progress } from "@/components/ui/progress"

export function DataImport() {
  const [isImporting, setIsImporting] = useState(false)
  const [importMode, setImportMode] = useState<"append" | "replace" | "update">("append")
  const [importProgress, setImportProgress] = useState(0)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const { toast } = useToast()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0])
    }
  }

  const handleImport = async () => {
    if (!selectedFile) {
      toast({
        title: "No File Selected",
        description: "Please select a file to import.",
        variant: "destructive",
      })
      return
    }

    try {
      setIsImporting(true)
      setImportProgress(0)

      // Simulate import progress
      const interval = setInterval(() => {
        setImportProgress((prev) => {
          const newProgress = prev + 10
          if (newProgress >= 100) {
            clearInterval(interval)
            return 100
          }
          return newProgress
        })
      }, 500)

      // Simulate import completion
      setTimeout(() => {
        clearInterval(interval)
        setImportProgress(100)

        toast({
          title: "Import Complete",
          description: "Your data has been imported successfully.",
        })

        setIsImporting(false)
        setSelectedFile(null)

        // Reset file input
        const fileInput = document.getElementById("file-upload") as HTMLInputElement
        if (fileInput) fileInput.value = ""
      }, 5000)
    } catch (error) {
      console.error("Import error:", error)
      toast({
        title: "Import Failed",
        description: "There was an error importing your data. Please try again.",
        variant: "destructive",
      })
      setIsImporting(false)
    }
  }

  const downloadTemplate = (format: "excel" | "csv" | "json") => {
    toast({
      title: "Template Downloaded",
      description: `The ${format.toUpperCase()} template has been downloaded.`,
    })
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Import Data</CardTitle>
          <CardDescription>Upload data to import into your inventory management system</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="import-mode">Import Mode</Label>
            <RadioGroup
              id="import-mode"
              value={importMode}
              onValueChange={(value) => setImportMode(value as "append" | "replace" | "update")}
              className="flex flex-col space-y-1"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="append" id="append" />
                <Label htmlFor="append" className="font-normal">
                  Append — Add new records without modifying existing data
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="replace" id="replace" />
                <Label htmlFor="replace" className="font-normal">
                  Replace — Delete existing data and replace with imported data
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="update" id="update" />
                <Label htmlFor="update" className="font-normal">
                  Update — Update existing records and add new ones
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="file-upload">Upload File</Label>
            <div className="border-2 border-dashed rounded-md p-6 text-center">
              <input
                id="file-upload"
                type="file"
                accept=".xlsx,.xls,.csv,.json"
                onChange={handleFileChange}
                className="hidden"
                disabled={isImporting}
              />
              <label htmlFor="file-upload" className="flex flex-col items-center justify-center cursor-pointer">
                <Upload className="h-10 w-10 text-muted-foreground mb-2" />
                <span className="text-sm font-medium">
                  {selectedFile ? selectedFile.name : "Drag and drop or click to upload"}
                </span>
                <span className="text-xs text-muted-foreground mt-1">Supports Excel, CSV, and JSON formats</span>
              </label>
            </div>
          </div>

          {isImporting && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Importing data...</span>
                <span>{importProgress}%</span>
              </div>
              <Progress value={importProgress} />
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button onClick={handleImport} disabled={isImporting || !selectedFile} className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            {isImporting ? "Importing..." : "Import Data"}
          </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Import Options</CardTitle>
          <CardDescription>Templates and import information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-medium mb-2">Download Templates</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Use these templates to ensure your data is formatted correctly:
            </p>
            <div className="flex flex-col space-y-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => downloadTemplate("excel")}
                className="flex items-center justify-start gap-2"
              >
                <FileSpreadsheet className="h-4 w-4" />
                Excel Template
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => downloadTemplate("csv")}
                className="flex items-center justify-start gap-2"
              >
                <FileText className="h-4 w-4" />
                CSV Template
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => downloadTemplate("json")}
                className="flex items-center justify-start gap-2"
              >
                <Database className="h-4 w-4" />
                JSON Template
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-2">Import Modes</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex items-start gap-2">
                <span className="font-medium">Append:</span> Adds new records without changing existing data.
              </li>
              <li className="flex items-start gap-2">
                <span className="font-medium">Replace:</span> Removes all existing data and imports new data.
              </li>
              <li className="flex items-start gap-2">
                <span className="font-medium">Update:</span> Updates existing records and adds new ones.
              </li>
            </ul>
          </div>

          <div className="rounded-md bg-muted p-3">
            <h3 className="font-medium mb-2 flex items-center">
              <ArrowRight className="h-4 w-4 mr-1" />
              Quick Tip
            </h3>
            <p className="text-sm text-muted-foreground">
              For large imports, use the Excel format with the "Update" mode to maintain data integrity.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
