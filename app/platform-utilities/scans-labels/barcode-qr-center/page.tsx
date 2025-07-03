"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Slider } from "@/components/ui/slider"
import { useToast } from "@/components/ui/use-toast"
import {
  QrCode,
  Barcode,
  Download,
  Printer,
  Copy,
  Settings,
  Package,
  MapPin,
  ClipboardList,
  CheckCircle2,
  XCircle,
  Clock,
  User,
  Filter,
  RotateCcw,
  Save,
  Plus,
  Trash2,
  Edit,
  Eye,
  ChevronRight,
  ChevronDown,
  Search,
  ArrowLeft,
  History,
  Scan,
  LayoutTemplateIcon as Template,
  CheckSquare,
  FileSpreadsheet,
  FileIcon as FilePdf,
  LayoutGrid,
  Pencil,
  MoreHorizontal,
  AlignLeft,
  AlignCenter,
  AlignRight,
} from "lucide-react"
import Link from "next/link"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export default function BarcodeQRCenterPage() {
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("generator")

  // Generator tab state
  const [objectType, setObjectType] = useState("item")
  const [itemCode, setItemCode] = useState("ITM-1001")
  const [itemName, setItemName] = useState("Wireless Headphones")
  const [locationId, setLocationId] = useState("LOC-A12-B03")
  const [batchNo, setBatchNo] = useState("BAT-2023-05-001")
  const [codeFormat, setCodeFormat] = useState("code128")
  const [labelSize, setLabelSize] = useState("medium")
  const [includeFields, setIncludeFields] = useState({
    name: true,
    description: true,
    date: true,
    price: false,
    category: false,
  })
  const [labelQty, setLabelQty] = useState(1)

  // Preview customization state
  const [showCustomization, setShowCustomization] = useState(false)
  const [textPosition, setTextPosition] = useState("below")
  const [textAlignment, setTextAlignment] = useState("center")
  const [barcodeWidth, setBarcodeWidth] = useState(3)
  const [barcodeHeight, setBarcodeHeight] = useState(80)
  const [textSize, setTextSize] = useState(12)
  const [barcodeColor, setBarcodeColor] = useState("#000000")
  const [backgroundColor, setBackgroundColor] = useState("#FFFFFF")

  // Print Queue tab state
  const [selectedLabels, setSelectedLabels] = useState<string[]>([])
  const [printerSelected, setPrinterSelected] = useState("zebra-zt410")

  // Add this with the other state declarations
  const [selectedScanRecord, setSelectedScanRecord] = useState<any>(null)

  // Scanner Settings tab state
  const [deviceId, setDeviceId] = useState("SCANNER-001")
  const [scanPrefix, setScanPrefix] = useState("")
  const [scanSuffix, setScanSuffix] = useState("\r")
  const [offlineSync, setOfflineSync] = useState(true)
  const [retryCount, setRetryCount] = useState(3)
  const [retryDelay, setRetryDelay] = useState(5)

  // Label Templates tab state
  const [templates, setTemplates] = useState([
    { id: "1", name: "Standard Item", type: "code128", default: true },
    { id: "2", name: "Location Tag", type: "qr", default: false },
    { id: "3", name: "Shipping Label", type: "datamatrix", default: false },
  ])
  const [selectedTemplate, setSelectedTemplate] = useState("1")

  // Sample data for tables
  const printQueue = [
    {
      id: "1",
      type: "Item",
      code: "ITM-1001",
      name: "Wireless Headphones",
      format: "code128",
      qty: 2,
      status: "pending",
    },
    { id: "2", type: "Location", code: "LOC-A12-B03", name: "Shelf A12-B03", format: "qr", qty: 1, status: "printed" },
    {
      id: "3",
      type: "Batch",
      code: "BAT-2023-05-001",
      name: "May Production",
      format: "datamatrix",
      qty: 5,
      status: "pending",
    },
    { id: "4", type: "Item", code: "ITM-2002", name: "Bluetooth Speaker", format: "code128", qty: 3, status: "error" },
    { id: "5", type: "Item", code: "ITM-3003", name: "USB-C Cable", format: "code128", qty: 10, status: "pending" },
  ]

  const scanHistory = [
    {
      id: "1",
      barcode: "ITM-1001",
      object: "Wireless Headphones",
      action: "Receive",
      timestamp: "2023-05-15 09:30:22",
      user: "John Doe",
    },
    {
      id: "2",
      barcode: "LOC-A12-B03",
      object: "Shelf A12-B03",
      action: "Count",
      timestamp: "2023-05-15 10:15:45",
      user: "Jane Smith",
    },
    {
      id: "3",
      barcode: "BAT-2023-05-001",
      object: "May Production",
      action: "Pick",
      timestamp: "2023-05-15 11:22:18",
      user: "John Doe",
    },
    {
      id: "4",
      barcode: "ITM-2002",
      object: "Bluetooth Speaker",
      action: "Transfer",
      timestamp: "2023-05-15 13:05:37",
      user: "Mike Johnson",
    },
    {
      id: "5",
      barcode: "ITM-3003",
      object: "USB-C Cable",
      action: "Return",
      timestamp: "2023-05-15 14:45:12",
      user: "Jane Smith",
    },
  ]

  // Add these state variables with the other state declarations
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(5)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [viewingItem, setViewingItem] = useState<any>(null)

  // Handle generate label
  const handleGenerateLabel = () => {
    toast({
      title: "Label Generated",
      description: `${labelQty} label(s) added to print queue.`,
    })
  }

  // Handle bulk print
  const handleBulkPrint = () => {
    toast({
      title: "Printing Labels",
      description: `Sending ${selectedLabels.length} label(s) to ${printerSelected}.`,
    })
  }

  // Handle save scanner settings
  const handleSaveSettings = () => {
    toast({
      title: "Settings Saved",
      description: "Scanner settings have been updated successfully.",
    })
  }

  // Handle template actions
  const handleSetDefaultTemplate = (id: string) => {
    setTemplates(
      templates.map((template) => ({
        ...template,
        default: template.id === id,
      })),
    )

    toast({
      title: "Default Template Updated",
      description: `Template set as default.`,
    })
  }

  // Helper function to map our code format to bwip-js barcode type
  const getBarcodeType = (format: string): string => {
    switch (format) {
      case "code128":
        return "code128"
      case "ean13":
        return "ean13"
      case "ean8":
        return "ean8"
      case "code39":
        return "code39"
      case "code93":
        return "code93"
      case "upc":
        return "upca"
      case "upce":
        return "upce"
      case "itf":
        return "itf14"
      case "pdf417":
        return "pdf417"
      case "aztec":
        return "azteccode"
      default:
        return "code128"
    }
  }

  // Get current content based on object type
  const getCurrentContent = (): string => {
    return objectType === "item" ? itemCode : objectType === "location" ? locationId : batchNo
  }

  // Add this function before the return statement
  const handleViewItem = (item: any) => {
    setViewingItem(item)
    setDialogOpen(true)
  }

  // Add this function before the return statement
  const totalPages = Math.ceil(scanHistory.length / itemsPerPage)
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = scanHistory.slice(indexOfFirstItem, indexOfLastItem)

  // Add these functions before the return statement
  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1))
  }

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
  }

  return (
    <div className="flex flex-col gap-4 p-4 md:p-8">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" asChild>
          <Link href="/platform-utilities/scans-labels">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Scans & Labels
          </Link>
        </Button>
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Barcode & QR Code Center</h1>
        <p className="text-muted-foreground">
          Generate, customize, and manage barcodes and QR codes for your inventory and business needs.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mt-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="generator" className="flex items-center gap-1">
            <Barcode className="h-4 w-4" />
            <span className="hidden sm:inline">Generator</span>
          </TabsTrigger>
          <TabsTrigger value="print-queue" className="flex items-center gap-1">
            <Printer className="h-4 w-4" />
            <span className="hidden sm:inline">Print Queue</span>
          </TabsTrigger>
          <TabsTrigger value="scan-history" className="flex items-center gap-1">
            <History className="h-4 w-4" />
            <span className="hidden sm:inline">History</span>
          </TabsTrigger>
          <TabsTrigger value="scanner-settings" className="flex items-center gap-1">
            <Settings className="h-4 w-4" />
            <span className="hidden sm:inline">Settings</span>
          </TabsTrigger>
          <TabsTrigger value="label-templates" className="flex items-center gap-1">
            <Template className="h-4 w-4" />
            <span className="hidden sm:inline">Templates</span>
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Barcode / QR Generator */}
        <TabsContent value="generator" className="space-y-4 mt-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Label Generator</CardTitle>
                <CardDescription>Create barcodes and QR codes for inventory objects</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="object-type">Select Object Type</Label>
                  <Select value={objectType} onValueChange={setObjectType}>
                    <SelectTrigger id="object-type">
                      <SelectValue placeholder="Select object type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="item">
                        <div className="flex items-center gap-2">
                          <Package className="h-4 w-4" />
                          <span>Item</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="location">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span>Location</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="batch">
                        <div className="flex items-center gap-2">
                          <ClipboardList className="h-4 w-4" />
                          <span>Batch</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {objectType === "item" && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="item-code">Item Code</Label>
                      <div className="flex gap-2">
                        <Input
                          id="item-code"
                          value={itemCode}
                          onChange={(e) => setItemCode(e.target.value)}
                          placeholder="Enter item code"
                        />
                        <Button variant="outline" size="icon">
                          <Search className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="item-name">Item Name</Label>
                      <Input
                        id="item-name"
                        value={itemName}
                        onChange={(e) => setItemName(e.target.value)}
                        placeholder="Enter item name"
                      />
                    </div>
                  </div>
                )}

                {objectType === "location" && (
                  <div className="space-y-2">
                    <Label htmlFor="location-id">Location ID</Label>
                    <div className="flex gap-2">
                      <Input
                        id="location-id"
                        value={locationId}
                        onChange={(e) => setLocationId(e.target.value)}
                        placeholder="Enter location ID"
                      />
                      <Button variant="outline" size="icon">
                        <Search className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}

                {objectType === "batch" && (
                  <div className="space-y-2">
                    <Label htmlFor="batch-no">Batch Number</Label>
                    <div className="flex gap-2">
                      <Input
                        id="batch-no"
                        value={batchNo}
                        onChange={(e) => setBatchNo(e.target.value)}
                        placeholder="Enter batch number"
                      />
                      <Button variant="outline" size="icon">
                        <Search className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}

                <Separator />

                <div className="space-y-2">
                  <Label htmlFor="code-format">Code Format</Label>
                  <Select value={codeFormat} onValueChange={setCodeFormat}>
                    <SelectTrigger id="code-format">
                      <SelectValue placeholder="Select code format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="code128">Code 128</SelectItem>
                      <SelectItem value="qr">QR Code</SelectItem>
                      <SelectItem value="datamatrix">Data Matrix</SelectItem>
                      <SelectItem value="ean13">EAN-13</SelectItem>
                      <SelectItem value="ean8">EAN-8</SelectItem>
                      <SelectItem value="code39">Code 39</SelectItem>
                      <SelectItem value="code93">Code 93</SelectItem>
                      <SelectItem value="upc">UPC-A</SelectItem>
                      <SelectItem value="upce">UPC-E</SelectItem>
                      <SelectItem value="itf">ITF/ITF-14</SelectItem>
                      <SelectItem value="pdf417">PDF417</SelectItem>
                      <SelectItem value="aztec">Aztec Code</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="label-size">Label Size</Label>
                  <Select value={labelSize} onValueChange={setLabelSize}>
                    <SelectTrigger id="label-size">
                      <SelectValue placeholder="Select label size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small (1" x 1")</SelectItem>
                      <SelectItem value="medium">Medium (2" x 1")</SelectItem>
                      <SelectItem value="large">Large (3" x 2")</SelectItem>
                      <SelectItem value="custom">Custom Size</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Include Fields</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="include-name"
                        checked={includeFields.name}
                        onCheckedChange={(checked) => setIncludeFields({ ...includeFields, name: checked === true })}
                      />
                      <Label htmlFor="include-name">Name</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="include-description"
                        checked={includeFields.description}
                        onCheckedChange={(checked) =>
                          setIncludeFields({ ...includeFields, description: checked === true })
                        }
                      />
                      <Label htmlFor="include-description">Description</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="include-date"
                        checked={includeFields.date}
                        onCheckedChange={(checked) => setIncludeFields({ ...includeFields, date: checked === true })}
                      />
                      <Label htmlFor="include-date">Date</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="include-price"
                        checked={includeFields.price}
                        onCheckedChange={(checked) => setIncludeFields({ ...includeFields, price: checked === true })}
                      />
                      <Label htmlFor="include-price">Price</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="include-category"
                        checked={includeFields.category}
                        onCheckedChange={(checked) =>
                          setIncludeFields({ ...includeFields, category: checked === true })
                        }
                      />
                      <Label htmlFor="include-category">Category</Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="label-qty">Quantity</Label>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" onClick={() => setLabelQty(Math.max(1, labelQty - 1))}>
                      -
                    </Button>
                    <Input
                      id="label-qty"
                      type="number"
                      min="1"
                      value={labelQty}
                      onChange={(e) => setLabelQty(Number.parseInt(e.target.value) || 1)}
                      className="text-center"
                    />
                    <Button variant="outline" size="icon" onClick={() => setLabelQty(labelQty + 1)}>
                      +
                    </Button>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={handleGenerateLabel} className="w-full">
                  <Printer className="mr-2 h-4 w-4" />
                  Generate Label
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div>
                  <CardTitle>Label Preview</CardTitle>
                  <CardDescription>Live preview of your label design</CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowCustomization(!showCustomization)}
                  className="flex items-center gap-1"
                >
                  <Settings className="h-4 w-4" />
                  <span>Customize</span>
                  {showCustomization ? (
                    <ChevronDown className="h-4 w-4 ml-1" />
                  ) : (
                    <ChevronRight className="h-4 w-4 ml-1" />
                  )}
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {showCustomization && (
                  <div className="border rounded-md p-4 mb-4 space-y-4">
                    <h3 className="text-sm font-medium mb-2">Barcode Customization</h3>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="text-position">Text Position</Label>
                        <Select value={textPosition} onValueChange={setTextPosition}>
                          <SelectTrigger id="text-position" className="w-[180px]">
                            <SelectValue placeholder="Text position" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">No Text</SelectItem>
                            <SelectItem value="above">Above Barcode</SelectItem>
                            <SelectItem value="below">Below Barcode</SelectItem>
                            <SelectItem value="both">Above & Below</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="text-alignment">Text Alignment</Label>
                        <div className="flex border rounded-md overflow-hidden">
                          <Button
                            type="button"
                            variant={textAlignment === "left" ? "default" : "ghost"}
                            size="sm"
                            className="rounded-none px-3"
                            onClick={() => setTextAlignment("left")}
                          >
                            <AlignLeft className="h-4 w-4" />
                          </Button>
                          <Button
                            type="button"
                            variant={textAlignment === "center" ? "default" : "ghost"}
                            size="sm"
                            className="rounded-none px-3"
                            onClick={() => setTextAlignment("center")}
                          >
                            <AlignCenter className="h-4 w-4" />
                          </Button>
                          <Button
                            type="button"
                            variant={textAlignment === "right" ? "default" : "ghost"}
                            size="sm"
                            className="rounded-none px-3"
                            onClick={() => setTextAlignment("right")}
                          >
                            <AlignRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="barcode-width">Bar Width ({barcodeWidth})</Label>
                        <Slider
                          id="barcode-width"
                          min={1}
                          max={5}
                          step={0.5}
                          value={[barcodeWidth]}
                          onValueChange={(value) => setBarcodeWidth(value[0])}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="barcode-height">Height ({barcodeHeight}px)</Label>
                        <Slider
                          id="barcode-height"
                          min={40}
                          max={150}
                          step={10}
                          value={[barcodeHeight]}
                          onValueChange={(value) => setBarcodeHeight(value[0])}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="text-size">Text Size ({textSize}px)</Label>
                      <Slider
                        id="text-size"
                        min={8}
                        max={24}
                        step={1}
                        value={[textSize]}
                        onValueChange={(value) => setTextSize(value[0])}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="barcode-color">Barcode Color</Label>
                        <div className="flex">
                          <Input
                            id="barcode-color"
                            type="color"
                            value={barcodeColor}
                            onChange={(e) => setBarcodeColor(e.target.value)}
                            className="w-12 h-8 p-0 mr-2"
                          />
                          <Input
                            value={barcodeColor}
                            onChange={(e) => setBarcodeColor(e.target.value)}
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="background-color">Background Color</Label>
                        <div className="flex">
                          <Input
                            id="background-color"
                            type="color"
                            value={backgroundColor}
                            onChange={(e) => setBackgroundColor(e.target.value)}
                            className="w-12 h-8 p-0 mr-2"
                          />
                          <Input
                            value={backgroundColor}
                            onChange={(e) => setBackgroundColor(e.target.value)}
                            className="flex-1"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setBarcodeWidth(3)
                          setBarcodeHeight(80)
                          setTextSize(12)
                          setTextPosition("below")
                          setTextAlignment("center")
                          setBarcodeColor("#000000")
                          setBackgroundColor("#FFFFFF")
                        }}
                      >
                        <RotateCcw className="mr-2 h-4 w-4" />
                        Reset
                      </Button>
                    </div>
                  </div>
                )}

                <div className="border rounded-md p-4 w-full max-w-xs mx-auto">
                  {/* Code image */}
                  <div className="w-full flex justify-center">
                    {codeFormat === "qr" ? (
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(
                          getCurrentContent(),
                        )}&bgcolor=${encodeURIComponent(backgroundColor.replace("#", ""))}&color=${encodeURIComponent(
                          barcodeColor.replace("#", ""),
                        )}`}
                        alt="QR Code Preview"
                        className="h-32 w-32"
                        style={{ backgroundColor }}
                      />
                    ) : codeFormat === "datamatrix" ? (
                      <div className="flex flex-col items-center gap-2">
                        <img
                          src="/datamatrix_generic.png"
                          alt="Data Matrix Preview"
                          className="h-24 w-24"
                          style={{
                            filter:
                              barcodeColor !== "#000000" ? `opacity(0.9) drop-shadow(0 0 0 ${barcodeColor})` : "none",
                            backgroundColor,
                          }}
                        />
                        {textPosition !== "none" && (
                          <p
                            className="text-xs font-mono mt-1"
                            style={{
                              fontSize: `${textSize}px`,
                              textAlign: textAlignment as any,
                              width: "100%",
                            }}
                          >
                            {getCurrentContent()}
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <img
                          src={`https://bwipjs-api.metafloor.com/?bcid=${getBarcodeType(codeFormat)}&text=${encodeURIComponent(
                            getCurrentContent(),
                          )}&scale=${barcodeWidth}&height=${barcodeHeight / 10}&includetext=false&textxalign=${textAlignment}`}
                          alt="Barcode Preview"
                          className="max-w-full"
                          style={{
                            filter:
                              barcodeColor !== "#000000" ? `opacity(0.9) drop-shadow(0 0 0 ${barcodeColor})` : "none",
                            backgroundColor,
                            height: `${barcodeHeight}px`,
                          }}
                          onError={(e) => {
                            // Fallback to static image if API fails
                            const target = e.target as HTMLImageElement
                            target.src = `/barcode-${codeFormat}.png`
                          }}
                        />
                        {textPosition !== "none" && (
                          <p
                            className="text-xs font-mono mt-1"
                            style={{
                              fontSize: `${textSize}px`,
                              textAlign: textAlignment as any,
                              width: "100%",
                            }}
                          >
                            {getCurrentContent()}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Label content */}
                  <div className="text-center w-full space-y-1">
                    <p className="font-bold text-sm">
                      {objectType === "item" ? itemCode : objectType === "location" ? locationId : batchNo}
                    </p>

                    {includeFields.name && (
                      <p className="text-sm">
                        {objectType === "item"
                          ? itemName
                          : objectType === "location"
                            ? "Shelf A12-B03"
                            : "May Production"}
                      </p>
                    )}

                    {includeFields.description && (
                      <p className="text-xs text-muted-foreground">
                        {objectType === "item"
                          ? "Wireless noise-cancelling headphones"
                          : objectType === "location"
                            ? "Warehouse A, Aisle 12, Bay 3"
                            : "Production Batch - May 2023"}
                      </p>
                    )}

                    {includeFields.date && <p className="text-xs">{new Date().toLocaleDateString()}</p>}

                    {includeFields.price && objectType === "item" && <p className="text-xs font-semibold">$129.99</p>}

                    {includeFields.category && objectType === "item" && (
                      <p className="text-xs">
                        <Badge variant="outline" className="text-xs">
                          Electronics
                        </Badge>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex justify-center gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="mr-2 h-4 w-4" />
                    Full Preview
                  </Button>
                  <Button variant="outline" size="sm">
                    <Template className="mr-2 h-4 w-4" />
                    Save as Template
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab 2: Label Print Queue */}
        <TabsContent value="print-queue" className="space-y-4 mt-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div>
                <CardTitle>Label Print Queue</CardTitle>
                <CardDescription>Manage and print your generated labels</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Select value={printerSelected} onValueChange={setPrinterSelected}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select printer" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="zebra-zt410">Zebra ZT410</SelectItem>
                    <SelectItem value="zebra-zt411">Zebra ZT411</SelectItem>
                    <SelectItem value="tsc-te200">TSC TE200</SelectItem>
                    <SelectItem value="tsc-te300">TSC TE300</SelectItem>
                    <SelectItem value="brother-ql800">Brother QL-800</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleBulkPrint} disabled={selectedLabels.length === 0}>
                    <Printer className="mr-2 h-4 w-4" />
                    Print Selected ({selectedLabels.length})
                  </Button>
                  <Button variant="outline" size="sm" disabled={selectedLabels.length === 0}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Input placeholder="Search labels..." className="w-[200px]" />
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="border rounded-md">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[40px]">
                        <Checkbox
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedLabels(printQueue.map((item) => item.id))
                            } else {
                              setSelectedLabels([])
                            }
                          }}
                        />
                      </TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Code</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Format</TableHead>
                      <TableHead className="text-center">Preview</TableHead>
                      <TableHead className="text-center">Qty</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {printQueue.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <Checkbox
                            checked={selectedLabels.includes(item.id)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedLabels([...selectedLabels, item.id])
                              } else {
                                setSelectedLabels(selectedLabels.filter((id) => id !== item.id))
                              }
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {item.type === "Item" ? (
                              <Package className="h-4 w-4 text-muted-foreground" />
                            ) : item.type === "Location" ? (
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <ClipboardList className="h-4 w-4 text-muted-foreground" />
                            )}
                            <span>{item.type}</span>
                          </div>
                        </TableCell>
                        <TableCell className="font-mono text-xs">{item.code}</TableCell>
                        <TableCell>{item.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {item.format === "code128" ? (
                              <Barcode className="mr-1 h-3 w-3" />
                            ) : item.format === "qr" ? (
                              <QrCode className="mr-1 h-3 w-3" />
                            ) : (
                              <LayoutGrid className="mr-1 h-3 w-3" />
                            )}
                            {item.format}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                        <TableCell className="text-center">{item.qty}</TableCell>
                        <TableCell>
                          {item.status === "pending" ? (
                            <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                              <Clock className="mr-1 h-3 w-3" />
                              Pending
                            </Badge>
                          ) : item.status === "printed" ? (
                            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                              <CheckCircle2 className="mr-1 h-3 w-3" />
                              Printed
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                              <XCircle className="mr-1 h-3 w-3" />
                              Error
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button variant="ghost" size="icon">
                              <Printer className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="text-sm text-muted-foreground">Showing 5 of 5 labels</div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  Previous
                </Button>
                <Button variant="outline" size="sm" disabled>
                  Next
                </Button>
              </div>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* Tab 4: Scan History */}
        <TabsContent value="scan-history" className="space-y-4 mt-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div>
                <CardTitle>Scan History</CardTitle>
                <CardDescription>View and analyze past scan activities</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <FilePdf className="mr-2 h-4 w-4" />
                  Export PDF
                </Button>
                <Button variant="outline" size="sm">
                  <FileSpreadsheet className="mr-2 h-4 w-4" />
                  Export Excel
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4 mb-4">
                <div className="flex-1 min-w-[200px]">
                  <Label htmlFor="date-filter" className="mb-2 block">
                    Date Range
                  </Label>
                  <Select
                    value="today"
                    onValueChange={(value) => {
                      // Handle date filter change
                    }}
                  >
                    <SelectTrigger id="date-filter">
                      <SelectValue placeholder="Select date range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="yesterday">Yesterday</SelectItem>
                      <SelectItem value="week">Last 7 Days</SelectItem>
                      <SelectItem value="month">Last 30 Days</SelectItem>
                      <SelectItem value="custom">Custom Range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex-1 min-w-[200px]">
                  <Label htmlFor="action-filter" className="mb-2 block">
                    Action Type
                  </Label>
                  <Select
                    value="all"
                    onValueChange={(value) => {
                      // Handle action filter change
                    }}
                  >
                    <SelectTrigger id="action-filter">
                      <SelectValue placeholder="Select action type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Actions</SelectItem>
                      <SelectItem value="receive">Receive</SelectItem>
                      <SelectItem value="pick">Pick</SelectItem>
                      <SelectItem value="count">Count</SelectItem>
                      <SelectItem value="transfer">Transfer</SelectItem>
                      <SelectItem value="return">Return</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex-1 min-w-[200px]">
                  <Label htmlFor="object-filter" className="mb-2 block">
                    Object Type
                  </Label>
                  <Select
                    value="all"
                    onValueChange={(value) => {
                      // Handle object filter change
                    }}
                  >
                    <SelectTrigger id="object-filter">
                      <SelectValue placeholder="Select object type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Objects</SelectItem>
                      <SelectItem value="item">Items</SelectItem>
                      <SelectItem value="location">Locations</SelectItem>
                      <SelectItem value="batch">Batches</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex-1 min-w-[200px]">
                  <Label htmlFor="scan-search" className="mb-2 block">
                    Search
                  </Label>
                  <div className="flex gap-2">
                    <Input id="scan-search" placeholder="Search barcode or object" />
                    <Button variant="outline" size="icon">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="border rounded-md">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Barcode</TableHead>
                      <TableHead>Object</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead className="text-right">Details</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {currentItems.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-mono text-xs">{item.barcode}</TableCell>
                        <TableCell>{item.object}</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={
                              item.action === "Receive"
                                ? "bg-green-50 text-green-700 border-green-200"
                                : item.action === "Pick"
                                  ? "bg-blue-50 text-blue-700 border-blue-200"
                                  : item.action === "Count"
                                    ? "bg-purple-50 text-purple-700 border-purple-200"
                                    : item.action === "Transfer"
                                      ? "bg-orange-50 text-orange-700 border-orange-200"
                                      : "bg-red-50 text-red-700 border-red-200"
                            }
                          >
                            {item.action}
                          </Badge>
                        </TableCell>
                        <TableCell>{item.timestamp}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span>{item.user}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" onClick={() => handleViewItem(item)}>
                            <Eye className="mr-2 h-4 w-4" />
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="text-sm text-muted-foreground">
                Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, scanHistory.length)} of {scanHistory.length}{" "}
                records
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={handlePreviousPage} disabled={currentPage === 1}>
                  Previous
                </Button>
                <Button variant="outline" size="sm" onClick={handleNextPage} disabled={currentPage === totalPages}>
                  Next
                </Button>
              </div>
            </CardFooter>
            {/* Add this at the end of the CardContent, after the table */}
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogContent className="sm:max-w-md">
                {viewingItem && (
                  <>
                    <DialogHeader>
                      <DialogTitle>Scan Details</DialogTitle>
                      <DialogDescription>Detailed information about this scan record.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Barcode</p>
                          <p className="font-mono">{viewingItem.barcode}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Object</p>
                          <p>{viewingItem.object}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Action</p>
                          <Badge
                            variant="outline"
                            className={
                              viewingItem.action === "Receive"
                                ? "bg-green-50 text-green-700 border-green-200"
                                : viewingItem.action === "Pick"
                                  ? "bg-blue-50 text-blue-700 border-blue-200"
                                  : viewingItem.action === "Count"
                                    ? "bg-purple-50 text-purple-700 border-purple-200"
                                    : viewingItem.action === "Transfer"
                                      ? "bg-orange-50 text-orange-700 border-orange-200"
                                      : "bg-red-50 text-red-700 border-red-200"
                            }
                          >
                            {viewingItem.action}
                          </Badge>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Timestamp</p>
                          <p>{viewingItem.timestamp}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">User</p>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span>{viewingItem.user}</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Location</p>
                          <p>Warehouse A</p>
                        </div>
                      </div>

                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">Scan Image</p>
                        <div className="border rounded-md p-4 flex justify-center">
                          {viewingItem.barcode.startsWith("ITM") ? (
                            <img
                              src={`https://bwipjs-api.metafloor.com/?bcid=code128&text=${encodeURIComponent(
                                viewingItem.barcode,
                              )}&scale=3&height=10&includetext=true&textxalign=center`}
                              alt="Barcode"
                              className="h-16"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement
                                target.src = "/barcode-code128.png"
                              }}
                            />
                          ) : viewingItem.barcode.startsWith("LOC") ? (
                            <img
                              src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(
                                viewingItem.barcode,
                              )}`}
                              alt="QR Code"
                              className="h-24 w-24"
                            />
                          ) : (
                            <img src="/datamatrix_generic.png" alt="Data Matrix" className="h-24 w-24" />
                          )}
                        </div>
                      </div>

                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">Additional Information</p>
                        <div className="text-sm border rounded-md p-3 bg-muted/50">
                          <p>
                            Transaction ID:{" "}
                            {`TRX-${Math.floor(Math.random() * 10000)
                              .toString()
                              .padStart(4, "0")}`}
                          </p>
                          <p>Device: {viewingItem.user === "John Doe" ? "Scanner-001" : "Scanner-002"}</p>
                          <p>Status: Completed</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </DialogContent>
            </Dialog>
          </Card>
        </TabsContent>

        {/* Tab 5: Scanner Settings */}
        <TabsContent value="scanner-settings" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Scanner Settings</CardTitle>
              <CardDescription>Configure your barcode scanner devices and behavior</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="device-id">Scanner Device ID</Label>
                  <Input
                    id="device-id"
                    value={deviceId}
                    onChange={(e) => setDeviceId(e.target.value)}
                    placeholder="Enter device ID"
                  />
                  <p className="text-xs text-muted-foreground">Unique identifier for this scanner device</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="scanner-model">Scanner Model</Label>
                  <Select
                    value="zebra-ds3608"
                    onValueChange={(value) => {
                      // Handle scanner model change
                    }}
                  >
                    <SelectTrigger id="scanner-model">
                      <SelectValue placeholder="Select scanner model" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="zebra-ds3608">Zebra DS3608</SelectItem>
                      <SelectItem value="honeywell-1950g">Honeywell Voyager 1950g</SelectItem>
                      <SelectItem value="datalogic-pd9530">Datalogic PowerScan PD9530</SelectItem>
                      <SelectItem value="symbol-ls2208">Symbol LS2208</SelectItem>
                      <SelectItem value="custom">Custom / Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <h3 className="text-sm font-medium">Scanner Configuration</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="scan-prefix">Scan Prefix</Label>
                    <Input
                      id="scan-prefix"
                      value={scanPrefix}
                      onChange={(e) => setScanPrefix(e.target.value)}
                      placeholder="Enter prefix (if any)"
                    />
                    <p className="text-xs text-muted-foreground">Characters sent before the barcode data</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="scan-suffix">Scan Suffix</Label>
                    <Input
                      id="scan-suffix"
                      value={scanSuffix}
                      onChange={(e) => setScanSuffix(e.target.value)}
                      placeholder="Enter suffix (if any)"
                    />
                    <p className="text-xs text-muted-foreground">
                      Characters sent after the barcode data (e.g., \r for carriage return)
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-sm font-medium">Sync & Connectivity</h3>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="offline-sync">Offline Sync</Label>
                    <p className="text-xs text-muted-foreground">
                      Store scans locally when offline and sync when connection is restored
                    </p>
                  </div>
                  <Switch id="offline-sync" checked={offlineSync} onCheckedChange={setOfflineSync} />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="retry-count">Retry Count</Label>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="icon" onClick={() => setRetryCount(Math.max(0, retryCount - 1))}>
                        -
                      </Button>
                      <Input
                        id="retry-count"
                        type="number"
                        min="0"
                        value={retryCount}
                        onChange={(e) => setRetryCount(Number.parseInt(e.target.value) || 0)}
                        className="text-center"
                      />
                      <Button variant="outline" size="icon" onClick={() => setRetryCount(retryCount + 1)}>
                        +
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">Number of retry attempts for failed scans</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="retry-delay">Retry Delay (seconds)</Label>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="icon" onClick={() => setRetryDelay(Math.max(1, retryDelay - 1))}>
                        -
                      </Button>
                      <Input
                        id="retry-delay"
                        type="number"
                        min="1"
                        value={retryDelay}
                        onChange={(e) => setRetryDelay(Number.parseInt(e.target.value) || 1)}
                        className="text-center"
                      />
                      <Button variant="outline" size="icon" onClick={() => setRetryDelay(retryDelay + 1)}>
                        +
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">Delay between retry attempts in seconds</p>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline">
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset to Defaults
              </Button>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    toast({
                      title: "Test Scan Successful",
                      description: "Scanner configuration is working correctly.",
                    })
                  }}
                >
                  <Scan className="mr-2 h-4 w-4" />
                  Test Scan
                </Button>
                <Button onClick={handleSaveSettings}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Settings
                </Button>
              </div>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* Tab 6: Label Templates */}
        <TabsContent value="label-templates" className="space-y-4 mt-4">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Label Templates</CardTitle>
                  <CardDescription>Create and manage reusable label templates</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="border-t">
                    <ScrollArea className="h-[400px]">
                      {templates.map((template) => (
                        <div
                          key={template.id}
                          className={`flex items-center justify-between p-3 border-b cursor-pointer hover:bg-muted/50 ${
                            selectedTemplate === template.id ? "bg-muted" : ""
                          }`}
                          onClick={() => setSelectedTemplate(template.id)}
                        >
                          <div className="flex items-center gap-3">
                            {template.type === "code128" ? (
                              <Barcode className="h-4 w-4 text-muted-foreground" />
                            ) : template.type === "qr" ? (
                              <QrCode className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <LayoutGrid className="h-4 w-4 text-muted-foreground" />
                            )}
                            <div>
                              <p className="text-sm font-medium">{template.name}</p>
                              <p className="text-xs text-muted-foreground">{template.type}</p>
                            </div>
                          </div>
                          {template.default && (
                            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                              Default
                            </Badge>
                          )}
                        </div>
                      ))}
                    </ScrollArea>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    New Template
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Import
                  </Button>
                </CardFooter>
              </Card>
            </div>

            <div className="md:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Template Editor</CardTitle>
                  <CardDescription>Customize your selected template</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="template-name">Template Name</Label>
                      <Input
                        id="template-name"
                        value={templates.find((t) => t.id === selectedTemplate)?.name || ""}
                        onChange={(e) => {
                          setTemplates(
                            templates.map((t) => (t.id === selectedTemplate ? { ...t, name: e.target.value } : t)),
                          )
                        }}
                        placeholder="Enter template name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="template-type">Code Type</Label>
                      <Select
                        value={templates.find((t) => t.id === selectedTemplate)?.type || "code128"}
                        onValueChange={(value) => {
                          setTemplates(templates.map((t) => (t.id === selectedTemplate ? { ...t, type: value } : t)))
                        }}
                      >
                        <SelectTrigger id="template-type">
                          <SelectValue placeholder="Select code type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="code128">Code 128</SelectItem>
                          <SelectItem value="qr">QR Code</SelectItem>
                          <SelectItem value="datamatrix">Data Matrix</SelectItem>
                          <SelectItem value="ean13">EAN-13</SelectItem>
                          <SelectItem value="code39">Code 39</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Fields to Include</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="include-code"
                          checked={true}
                          disabled={true} // Code is required
                        />
                        <Label htmlFor="include-code">Code (Required)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="include-name-template"
                          checked={true}
                          onCheckedChange={(checked) => {
                            // Handle checkbox change
                          }}
                        />
                        <Label htmlFor="include-name-template">Name</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="include-description-template"
                          checked={true}
                          onCheckedChange={(checked) => {
                            // Handle checkbox change
                          }}
                        />
                        <Label htmlFor="include-description-template">Description</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="include-date-template"
                          checked={true}
                          onCheckedChange={(checked) => {
                            // Handle checkbox change
                          }}
                        />
                        <Label htmlFor="include-date-template">Date</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="include-price-template"
                          checked={false}
                          onCheckedChange={(checked) => {
                            // Handle checkbox change
                          }}
                        />
                        <Label htmlFor="include-price-template">Price</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="include-category-template"
                          checked={false}
                          onCheckedChange={(checked) => {
                            // Handle checkbox change
                          }}
                        />
                        <Label htmlFor="include-category-template">Category</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="include-warehouse"
                          checked={false}
                          onCheckedChange={(checked) => {
                            // Handle checkbox change
                          }}
                        />
                        <Label htmlFor="include-warehouse">Warehouse</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="include-company-logo"
                          checked={true}
                          onCheckedChange={(checked) => {
                            // Handle checkbox change
                          }}
                        />
                        <Label htmlFor="include-company-logo">Company Logo</Label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="template-assignment">Assign to Item Groups</Label>
                    <Select
                      value="electronics"
                      onValueChange={(value) => {
                        // Handle template assignment change
                        toast({
                          title: "Template Assignment Updated",
                          description: `Template assigned to ${value} group.`,
                        })
                      }}
                    >
                      <SelectTrigger id="template-assignment">
                        <SelectValue placeholder="Select item groups" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Items</SelectItem>
                        <SelectItem value="electronics">Electronics</SelectItem>
                        <SelectItem value="clothing">Clothing</SelectItem>
                        <SelectItem value="food">Food & Beverages</SelectItem>
                        <SelectItem value="office">Office Supplies</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="border rounded-md p-4">
                    <div className="flex items-center justify-center">
                      <div className="border rounded-md p-4 w-full max-w-xs">
                        <div className="flex flex-col items-center space-y-4">
                          {/* Template preview */}
                          <div className="text-center w-full">
                            <p className="text-xs text-muted-foreground">Julley Online</p>
                          </div>

                          <div className="w-full flex justify-center">
                            {templates.find((t) => t.id === selectedTemplate)?.type === "qr" ? (
                              <img
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=ITEM-1001`}
                                alt="QR Code Preview"
                                className="h-32 w-32"
                              />
                            ) : templates.find((t) => t.id === selectedTemplate)?.type === "datamatrix" ? (
                              <img src={`/datamatrix_generic.png`} alt="Data Matrix Preview" className="h-24 w-24" />
                            ) : (
                              <img
                                src={`/barcode-code128.png`}
                                alt="Barcode Preview"
                                className="h-20 w-full max-w-[200px]"
                              />
                            )}
                          </div>

                          <div className="text-center w-full space-y-1">
                            <p className="font-bold text-sm">ITEM-1001</p>

                            <p className="text-sm">Product Name</p>

                            <p className="text-xs text-muted-foreground">Product description goes here</p>

                            <p className="text-xs">{new Date().toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit Design
                    </Button>
                    <Button variant="outline" size="sm">
                      <Copy className="mr-2 h-4 w-4" />
                      Clone
                    </Button>
                    <Button variant="outline" size="sm" variant="destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleSetDefaultTemplate(selectedTemplate)}
                      disabled={templates.find((t) => t.id === selectedTemplate)?.default}
                    >
                      <CheckSquare className="mr-2 h-4 w-4" />
                      Set as Default
                    </Button>
                    <Button size="sm">
                      <Save className="mr-2 h-4 w-4" />
                      Save Template
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
