"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, HelpCircle, Plus, QrCode, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export function BarcodeTab() {
  const [expandedAdditional, setExpandedAdditional] = useState(false)
  const [barcodes, setBarcodes] = useState([{ id: 1, type: "ean13", value: "", isDefault: true }])

  const addBarcode = () => {
    setBarcodes([...barcodes, { id: Date.now(), type: "", value: "", isDefault: false }])
  }

  const removeBarcode = (id: number) => {
    setBarcodes(barcodes.filter((barcode) => barcode.id !== id))
  }

  const setDefaultBarcode = (id: number) => {
    setBarcodes(
      barcodes.map((barcode) => ({
        ...barcode,
        isDefault: barcode.id === id,
      })),
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="barcode-type">Primary Barcode Type</Label>
            <Select defaultValue="ean13">
              <SelectTrigger id="barcode-type">
                <SelectValue placeholder="Select barcode type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ean13">EAN-13</SelectItem>
                <SelectItem value="ean8">EAN-8</SelectItem>
                <SelectItem value="upc">UPC</SelectItem>
                <SelectItem value="isbn">ISBN</SelectItem>
                <SelectItem value="code128">Code 128</SelectItem>
                <SelectItem value="qr">QR Code</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="barcode-value">Barcode Value</Label>
            <Input id="barcode-value" placeholder="Enter barcode value" />
          </div>

          <div className="flex items-center space-x-2">
            <Switch id="auto-generate" />
            <Label htmlFor="auto-generate">Auto-generate Barcode</Label>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <HelpCircle className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>System will generate a unique barcode automatically</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center p-6 border rounded-md">
          <div className="bg-white p-4 border rounded-md shadow-sm">
            <QrCode className="h-32 w-32 mx-auto text-primary" />
            <p className="text-center mt-2 text-sm text-muted-foreground">Barcode Preview</p>
          </div>
          <Button variant="outline" className="mt-4">
            Generate & Print
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="py-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Additional Barcodes</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setExpandedAdditional(!expandedAdditional)}>
              {expandedAdditional ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        {expandedAdditional && (
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Add multiple barcodes for different packaging levels or sales channels
              </p>

              {barcodes.map((barcode, index) => (
                <div key={barcode.id} className="flex items-center gap-2">
                  <div className="flex-1">
                    <Select
                      value={barcode.type}
                      onValueChange={(value) => {
                        const newBarcodes = [...barcodes]
                        newBarcodes[index].type = value
                        setBarcodes(newBarcodes)
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Barcode Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ean13">EAN-13</SelectItem>
                        <SelectItem value="ean8">EAN-8</SelectItem>
                        <SelectItem value="upc">UPC</SelectItem>
                        <SelectItem value="isbn">ISBN</SelectItem>
                        <SelectItem value="code128">Code 128</SelectItem>
                        <SelectItem value="qr">QR Code</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex-1">
                    <Input
                      placeholder="Barcode Value"
                      value={barcode.value}
                      onChange={(e) => {
                        const newBarcodes = [...barcodes]
                        newBarcodes[index].value = e.target.value
                        setBarcodes(newBarcodes)
                      }}
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center space-x-2">
                      <Switch
                        id={`default-${barcode.id}`}
                        checked={barcode.isDefault}
                        onCheckedChange={() => setDefaultBarcode(barcode.id)}
                      />
                      <Label htmlFor={`default-${barcode.id}`} className="text-sm">
                        Default
                      </Label>
                    </div>

                    {barcodes.length > 1 && (
                      <Button variant="ghost" size="icon" onClick={() => removeBarcode(barcode.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}

              <Button variant="outline" size="sm" className="mt-2" onClick={addBarcode}>
                <Plus className="h-4 w-4 mr-2" />
                Add Barcode
              </Button>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}
