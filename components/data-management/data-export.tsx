"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/use-toast"
import { Download, FileSpreadsheet, FileText, Database, ArrowRight } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { exportSelectedDataToExcel, exportDataToCSV, exportDataToJSON } from "@/utils/data-export"

export function DataExport() {
  const [isExporting, setIsExporting] = useState(false)
  const [exportFormat, setExportFormat] = useState<"excel" | "csv" | "json">("excel")
  const { toast } = useToast()

  const [selectedDataSets, setSelectedDataSets] = useState({
    itemMaster: true,
    inventory: true,
    warehouses: true,
    warehouseLocations: true,
    grList: true,
    grn: true,
    grnItems: true,
    stockIssueList: true,
    stockIssue: true,
    stockIssueItems: true,
    departmentSummary: true,
    stockTransfer: true,
    stockTransferItems: true,
    vendors: true,
    purchaseOrders: true,
    mrn: true,
    issueTransactions: true,
    returnTransactions: true,
  })

  const handleExport = async () => {
    try {
      setIsExporting(true)
      toast({
        title: "Export Started",
        description: "Preparing your data for export...",
      })

      // Use the appropriate export function based on format
      if (exportFormat === "excel") {
        await exportSelectedDataToExcel(selectedDataSets)
      } else if (exportFormat === "csv") {
        await exportDataToCSV(selectedDataSets)
      } else if (exportFormat === "json") {
        await exportDataToJSON(selectedDataSets)
      }

      toast({
        title: "Export Complete",
        description: "Your data has been exported successfully.",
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

  const toggleAllDataSets = (checked: boolean) => {
    const newState = Object.keys(selectedDataSets).reduce(
      (acc, key) => {
        acc[key as keyof typeof selectedDataSets] = checked
        return acc
      },
      {} as typeof selectedDataSets,
    )

    setSelectedDataSets(newState)
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Export Data</CardTitle>
          <CardDescription>Select the data you want to export from your inventory management system</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <Checkbox
              id="select-all"
              checked={Object.values(selectedDataSets).every((v) => v)}
              onCheckedChange={(checked) => toggleAllDataSets(!!checked)}
            />
            <Label htmlFor="select-all" className="font-medium">
              Select All Data Sets
            </Label>
          </div>

          <Accordion type="multiple" className="w-full">
            <AccordionItem value="item-data">
              <AccordionTrigger>Item & Inventory Data</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="item-master"
                      checked={selectedDataSets.itemMaster}
                      onCheckedChange={(checked) => setSelectedDataSets({ ...selectedDataSets, itemMaster: !!checked })}
                    />
                    <Label htmlFor="item-master">Item Master</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="inventory"
                      checked={selectedDataSets.inventory}
                      onCheckedChange={(checked) => setSelectedDataSets({ ...selectedDataSets, inventory: !!checked })}
                    />
                    <Label htmlFor="inventory">Current Inventory</Label>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="warehouse-data">
              <AccordionTrigger>Warehouse Data</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="warehouses"
                      checked={selectedDataSets.warehouses}
                      onCheckedChange={(checked) => setSelectedDataSets({ ...selectedDataSets, warehouses: !!checked })}
                    />
                    <Label htmlFor="warehouses">Warehouses</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="warehouse-locations"
                      checked={selectedDataSets.warehouseLocations}
                      onCheckedChange={(checked) =>
                        setSelectedDataSets({ ...selectedDataSets, warehouseLocations: !!checked })
                      }
                    />
                    <Label htmlFor="warehouse-locations">Warehouse Locations</Label>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="goods-receipt-data">
              <AccordionTrigger>Goods Receipt Data</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="gr-list"
                      checked={selectedDataSets.grList}
                      onCheckedChange={(checked) => setSelectedDataSets({ ...selectedDataSets, grList: !!checked })}
                    />
                    <Label htmlFor="gr-list">GR List</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="grn"
                      checked={selectedDataSets.grn}
                      onCheckedChange={(checked) => setSelectedDataSets({ ...selectedDataSets, grn: !!checked })}
                    />
                    <Label htmlFor="grn">Goods Receipt Notes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="grn-items"
                      checked={selectedDataSets.grnItems}
                      onCheckedChange={(checked) => setSelectedDataSets({ ...selectedDataSets, grnItems: !!checked })}
                    />
                    <Label htmlFor="grn-items">GRN Items</Label>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="stock-issue-data">
              <AccordionTrigger>Stock Issue Data</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="stock-issue-list"
                      checked={selectedDataSets.stockIssueList}
                      onCheckedChange={(checked) =>
                        setSelectedDataSets({ ...selectedDataSets, stockIssueList: !!checked })
                      }
                    />
                    <Label htmlFor="stock-issue-list">Stock Issue List</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="stock-issue"
                      checked={selectedDataSets.stockIssue}
                      onCheckedChange={(checked) => setSelectedDataSets({ ...selectedDataSets, stockIssue: !!checked })}
                    />
                    <Label htmlFor="stock-issue">Stock Issues</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="stock-issue-items"
                      checked={selectedDataSets.stockIssueItems}
                      onCheckedChange={(checked) =>
                        setSelectedDataSets({ ...selectedDataSets, stockIssueItems: !!checked })
                      }
                    />
                    <Label htmlFor="stock-issue-items">Stock Issue Items</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="department-summary"
                      checked={selectedDataSets.departmentSummary}
                      onCheckedChange={(checked) =>
                        setSelectedDataSets({ ...selectedDataSets, departmentSummary: !!checked })
                      }
                    />
                    <Label htmlFor="department-summary">Department Summary</Label>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="stock-transfer-data">
              <AccordionTrigger>Stock Transfer Data</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="stock-transfer"
                      checked={selectedDataSets.stockTransfer}
                      onCheckedChange={(checked) =>
                        setSelectedDataSets({ ...selectedDataSets, stockTransfer: !!checked })
                      }
                    />
                    <Label htmlFor="stock-transfer">Stock Transfers</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="stock-transfer-items"
                      checked={selectedDataSets.stockTransferItems}
                      onCheckedChange={(checked) =>
                        setSelectedDataSets({ ...selectedDataSets, stockTransferItems: !!checked })
                      }
                    />
                    <Label htmlFor="stock-transfer-items">Stock Transfer Items</Label>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="vendor-data">
              <AccordionTrigger>Vendor & Purchase Data</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="vendors"
                      checked={selectedDataSets.vendors}
                      onCheckedChange={(checked) => setSelectedDataSets({ ...selectedDataSets, vendors: !!checked })}
                    />
                    <Label htmlFor="vendors">Vendors</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="purchase-orders"
                      checked={selectedDataSets.purchaseOrders}
                      onCheckedChange={(checked) =>
                        setSelectedDataSets({ ...selectedDataSets, purchaseOrders: !!checked })
                      }
                    />
                    <Label htmlFor="purchase-orders">Purchase Orders</Label>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="other-data">
              <AccordionTrigger>Other Transactions</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="mrn"
                      checked={selectedDataSets.mrn}
                      onCheckedChange={(checked) => setSelectedDataSets({ ...selectedDataSets, mrn: !!checked })}
                    />
                    <Label htmlFor="mrn">Material Receipt Notes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="issue-transactions"
                      checked={selectedDataSets.issueTransactions}
                      onCheckedChange={(checked) =>
                        setSelectedDataSets({ ...selectedDataSets, issueTransactions: !!checked })
                      }
                    />
                    <Label htmlFor="issue-transactions">Issue Transactions</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="return-transactions"
                      checked={selectedDataSets.returnTransactions}
                      onCheckedChange={(checked) =>
                        setSelectedDataSets({ ...selectedDataSets, returnTransactions: !!checked })
                      }
                    />
                    <Label htmlFor="return-transactions">Return Transactions</Label>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
        <CardFooter className="flex justify-between">
          <div className="flex items-center space-x-2">
            <Label>Export Format:</Label>
            <div className="flex space-x-1">
              <Button
                variant={exportFormat === "excel" ? "default" : "outline"}
                size="sm"
                onClick={() => setExportFormat("excel")}
                className="flex items-center gap-1"
              >
                <FileSpreadsheet className="h-4 w-4" />
                Excel
              </Button>
              <Button
                variant={exportFormat === "csv" ? "default" : "outline"}
                size="sm"
                onClick={() => setExportFormat("csv")}
                className="flex items-center gap-1"
              >
                <FileText className="h-4 w-4" />
                CSV
              </Button>
              <Button
                variant={exportFormat === "json" ? "default" : "outline"}
                size="sm"
                onClick={() => setExportFormat("json")}
                className="flex items-center gap-1"
              >
                <Database className="h-4 w-4" />
                JSON
              </Button>
            </div>
          </div>
          <Button
            onClick={handleExport}
            disabled={isExporting || !Object.values(selectedDataSets).some((v) => v)}
            className="flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            {isExporting ? "Exporting..." : "Export Data"}
          </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Export Options</CardTitle>
          <CardDescription>Additional export settings and information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-medium mb-2">Data Format</h3>
            <p className="text-sm text-muted-foreground">Choose the format that best suits your needs:</p>
            <ul className="text-sm text-muted-foreground mt-2 space-y-2">
              <li className="flex items-start gap-2">
                <FileSpreadsheet className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>
                  <strong>Excel:</strong> Best for data analysis and manipulation
                </span>
              </li>
              <li className="flex items-start gap-2">
                <FileText className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>
                  <strong>CSV:</strong> Compatible with most spreadsheet applications
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Database className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>
                  <strong>JSON:</strong> Ideal for developers and system integration
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium mb-2">Data Relationships</h3>
            <p className="text-sm text-muted-foreground">
              All exported data maintains proper relationships through ID fields, allowing you to create end-to-end user
              journeys.
            </p>
          </div>

          <div className="rounded-md bg-muted p-3">
            <h3 className="font-medium mb-2 flex items-center">
              <ArrowRight className="h-4 w-4 mr-1" />
              Quick Tip
            </h3>
            <p className="text-sm text-muted-foreground">
              For complete user journeys, export all related data sets. For example, if exporting GRNs, also export GRN
              Items.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
