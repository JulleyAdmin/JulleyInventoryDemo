"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  AlertCircle,
  Calendar,
  Clock,
  Download,
  FileText,
  Filter,
  History,
  IndianRupee,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Save,
  Search,
  Settings,
  Trash2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/ui/use-toast"
import { format } from "date-fns"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

// Add the import for RouteGuard at the top of the file
import { RouteGuard } from "@/lib/features/route-guard"

// Mock data for valuation settings
const globalValuationSettings = {
  defaultMethod: "FIFO",
  allowItemOverrides: true,
  effectiveDate: "2023-01-01",
  lastUpdated: "2023-12-15",
  updatedBy: "Admin User",
  fiscalYearStart: "April",
  autoRecalculation: true,
  recalculationFrequency: "Monthly",
}

// Mock data for valuation method parameters
const valuationMethodParameters = {
  FIFO: {
    description: "First In, First Out - Items purchased first are sold first",
    costFlowAssumption: "Physical flow of goods",
    inflationImpact: "Lower profits during inflation",
    taxImplications: "Higher tax liability during inflation",
    applicableStandards: "IFRS, GAAP",
  },
  LIFO: {
    description: "Last In, First Out - Items purchased last are sold first",
    costFlowAssumption: "Opposite of physical flow",
    inflationImpact: "Higher profits during inflation",
    taxImplications: "Lower tax liability during inflation",
    applicableStandards: "US GAAP (not allowed under IFRS)",
  },
  Average: {
    description: "Weighted average of all units available for sale",
    costFlowAssumption: "Average of all inventory",
    inflationImpact: "Moderate impact on profits",
    taxImplications: "Moderate tax implications",
    applicableStandards: "IFRS, GAAP",
  },
  Standard: {
    description: "Predetermined cost assigned to inventory items",
    costFlowAssumption: "Based on expected costs",
    inflationImpact: "Requires regular updates during inflation",
    taxImplications: "Variances must be accounted for tax purposes",
    applicableStandards: "IFRS, GAAP with variance analysis",
  },
}

// Mock data for item-specific valuation overrides
const itemValuationOverrides = [
  {
    id: "ITEM-001",
    name: "Wireless Headphones",
    category: "Electronics",
    defaultMethod: "FIFO",
    overrideMethod: "Average",
    effectiveDate: "2023-10-15",
    reason: "High price fluctuation",
    approvedBy: "Finance Manager",
    status: "Active",
  },
  {
    id: "ITEM-002",
    name: "USB-C Cable",
    category: "Accessories",
    defaultMethod: "FIFO",
    overrideMethod: "FIFO",
    effectiveDate: null,
    reason: null,
    approvedBy: null,
    status: "Default",
  },
  {
    id: "ITEM-003",
    name: "Wireless Mouse",
    category: "Electronics",
    defaultMethod: "FIFO",
    overrideMethod: "Standard",
    effectiveDate: "2023-11-01",
    reason: "Stable manufacturing cost",
    approvedBy: "Finance Director",
    status: "Active",
  },
  {
    id: "ITEM-004",
    name: "Laptop Stand",
    category: "Accessories",
    defaultMethod: "FIFO",
    overrideMethod: "FIFO",
    effectiveDate: null,
    reason: null,
    approvedBy: null,
    status: "Default",
  },
  {
    id: "ITEM-005",
    name: "Bluetooth Speaker",
    category: "Electronics",
    defaultMethod: "FIFO",
    overrideMethod: "Average",
    effectiveDate: "2023-09-01",
    reason: "Seasonal price variations",
    approvedBy: "Finance Manager",
    status: "Active",
  },
  {
    id: "ITEM-006",
    name: "HDMI Cable",
    category: "Accessories",
    defaultMethod: "FIFO",
    overrideMethod: "FIFO",
    effectiveDate: null,
    reason: null,
    approvedBy: null,
    status: "Default",
  },
  {
    id: "ITEM-007",
    name: "Wireless Keyboard",
    category: "Electronics",
    defaultMethod: "FIFO",
    overrideMethod: "Standard",
    effectiveDate: "2023-10-01",
    reason: "Predictable cost structure",
    approvedBy: "Finance Director",
    status: "Active",
  },
]

// Mock data for audit trail
const auditTrailData = [
  {
    id: "AT001",
    date: "2023-12-15",
    time: "14:30:22",
    user: "Admin User",
    action: "Updated global valuation method",
    details: "Changed from Average to FIFO",
    itemId: null,
  },
  {
    id: "AT002",
    date: "2023-11-01",
    time: "10:15:45",
    user: "Finance Director",
    action: "Added item override",
    details: "Set Wireless Mouse to Standard Cost",
    itemId: "ITEM-003",
  },
  {
    id: "AT003",
    date: "2023-10-15",
    time: "09:22:18",
    user: "Finance Manager",
    action: "Added item override",
    details: "Set Wireless Headphones to Average Cost",
    itemId: "ITEM-001",
  },
  {
    id: "AT004",
    date: "2023-10-01",
    time: "11:05:33",
    user: "Finance Director",
    action: "Added item override",
    details: "Set Wireless Keyboard to Standard Cost",
    itemId: "ITEM-007",
  },
  {
    id: "AT005",
    date: "2023-09-01",
    time: "15:47:29",
    user: "Finance Manager",
    action: "Added item override",
    details: "Set Bluetooth Speaker to Average Cost",
    itemId: "ITEM-005",
  },
  {
    id: "AT006",
    date: "2023-01-01",
    time: "08:00:00",
    user: "System Admin",
    action: "Initialized valuation settings",
    details: "Set global method to FIFO",
    itemId: null,
  },
]

// Wrap the entire component content with RouteGuard
export default function ValuationSettingsPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [settings, setSettings] = useState(globalValuationSettings)
  const [overrides, setOverrides] = useState(itemValuationOverrides)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState("settings")
  const [showAddOverrideDialog, setShowAddOverrideDialog] = useState(false)
  const [newOverride, setNewOverride] = useState({
    id: "",
    name: "",
    category: "",
    overrideMethod: "FIFO",
    effectiveDate: new Date(),
    reason: "",
  })
  const [effectiveDateOpen, setEffectiveDateOpen] = useState(false)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [confirmAction, setConfirmAction] = useState<{
    title: string
    description: string
    action: () => void
  } | null>(null)

  // Filter overrides based on search query
  const filteredOverrides = overrides.filter(
    (item) =>
      item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // Handle global settings change
  const handleSettingChange = (key: string, value: any) => {
    setSettings({
      ...settings,
      [key]: value,
    })
  }

  // Handle save settings
  const handleSaveSettings = () => {
    toast({
      title: "Settings saved",
      description: "Valuation settings have been updated successfully.",
    })
  }

  // Handle item selection
  const handleSelectItem = (itemId: string) => {
    setSelectedItems((prev) => (prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]))
  }

  // Handle select all items
  const handleSelectAllItems = () => {
    setSelectedItems(selectedItems.length === filteredOverrides.length ? [] : filteredOverrides.map((item) => item.id))
  }

  // Handle add override
  const handleAddOverride = () => {
    // In a real app, this would validate and send to an API
    const newItem = {
      id: newOverride.id,
      name: newOverride.name,
      category: newOverride.category,
      defaultMethod: settings.defaultMethod,
      overrideMethod: newOverride.overrideMethod,
      effectiveDate: format(newOverride.effectiveDate, "yyyy-MM-dd"),
      reason: newOverride.reason,
      approvedBy: "Current User", // In a real app, this would be the logged-in user
      status: "Active",
    }

    setOverrides([newItem, ...overrides])
    setShowAddOverrideDialog(false)
    setNewOverride({
      id: "",
      name: "",
      category: "",
      overrideMethod: "FIFO",
      effectiveDate: new Date(),
      reason: "",
    })

    toast({
      title: "Override added",
      description: `Valuation method override for ${newItem.name} has been added.`,
    })
  }

  // Handle remove override
  const handleRemoveOverride = (itemId: string) => {
    setConfirmAction({
      title: "Remove Override",
      description:
        "Are you sure you want to remove this valuation method override? This item will revert to using the global default method.",
      action: () => {
        setOverrides(
          overrides.map((item) =>
            item.id === itemId
              ? {
                  ...item,
                  overrideMethod: settings.defaultMethod,
                  effectiveDate: null,
                  reason: null,
                  approvedBy: null,
                  status: "Default",
                }
              : item,
          ),
        )
        setShowConfirmDialog(false)
        toast({
          title: "Override removed",
          description: "Valuation method override has been removed.",
        })
      },
    })
    setShowConfirmDialog(true)
  }

  // Handle bulk remove overrides
  const handleBulkRemoveOverrides = () => {
    if (selectedItems.length === 0) return

    setConfirmAction({
      title: "Remove Multiple Overrides",
      description: `Are you sure you want to remove valuation method overrides for ${selectedItems.length} selected items? They will revert to using the global default method.`,
      action: () => {
        setOverrides(
          overrides.map((item) =>
            selectedItems.includes(item.id)
              ? {
                  ...item,
                  overrideMethod: settings.defaultMethod,
                  effectiveDate: null,
                  reason: null,
                  approvedBy: null,
                  status: "Default",
                }
              : item,
          ),
        )
        setSelectedItems([])
        setShowConfirmDialog(false)
        toast({
          title: "Overrides removed",
          description: `Valuation method overrides for ${selectedItems.length} items have been removed.`,
        })
      },
    })
    setShowConfirmDialog(true)
  }

  // Handle export
  const handleExport = () => {
    toast({
      title: "Export started",
      description: "Your export is being prepared and will download shortly.",
    })
  }

  return (
    <RouteGuard
      feature="valuationReports"
      fallbackMessage="Valuation Reports feature is not enabled in your subscription."
    >
      <div className="space-y-6 p-6">
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Valuation Settings</h1>
          <p className="text-muted-foreground">Configure how inventory items are valued across your organization</p>
        </div>

        <Tabs defaultValue="settings" value={activeTab} onValueChange={setActiveTab}>
          <div className="flex items-center justify-between">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="settings" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                <span>Global Settings</span>
              </TabsTrigger>
              <TabsTrigger value="overrides" className="flex items-center gap-2">
                <IndianRupee className="h-4 w-4" />
                <span>Item Overrides</span>
              </TabsTrigger>
              <TabsTrigger value="audit" className="flex items-center gap-2">
                <History className="h-4 w-4" />
                <span>Audit Trail</span>
              </TabsTrigger>
            </TabsList>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={() => router.push("/inventory/valuation")}>
                View Valuation
              </Button>
              <Button variant="outline" size="icon" onClick={() => window.location.reload()}>
                <RefreshCw className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Global Settings Tab */}
          <TabsContent value="settings" className="mt-6 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Global Valuation Method</CardTitle>
                <CardDescription>Set the default valuation method for all inventory items</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="default-method">Default Valuation Method</Label>
                    <Select
                      value={settings.defaultMethod}
                      onValueChange={(value) => handleSettingChange("defaultMethod", value)}
                    >
                      <SelectTrigger id="default-method">
                        <SelectValue placeholder="Select method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="FIFO">FIFO (First In, First Out)</SelectItem>
                        <SelectItem value="LIFO">LIFO (Last In, First Out)</SelectItem>
                        <SelectItem value="Average">Weighted Average</SelectItem>
                        <SelectItem value="Standard">Standard Cost</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="effective-date">Effective Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          id="effective-date"
                          variant="outline"
                          className="w-full justify-start text-left font-normal"
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          {settings.effectiveDate}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <CalendarComponent
                          mode="single"
                          selected={new Date(settings.effectiveDate)}
                          onSelect={(date) =>
                            handleSettingChange(
                              "effectiveDate",
                              date ? format(date, "yyyy-MM-dd") : settings.effectiveDate,
                            )
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fiscal-year">Fiscal Year Start</Label>
                    <Select
                      value={settings.fiscalYearStart}
                      onValueChange={(value) => handleSettingChange("fiscalYearStart", value)}
                    >
                      <SelectTrigger id="fiscal-year">
                        <SelectValue placeholder="Select month" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="January">January</SelectItem>
                        <SelectItem value="February">February</SelectItem>
                        <SelectItem value="March">March</SelectItem>
                        <SelectItem value="April">April</SelectItem>
                        <SelectItem value="May">May</SelectItem>
                        <SelectItem value="June">June</SelectItem>
                        <SelectItem value="July">July</SelectItem>
                        <SelectItem value="August">August</SelectItem>
                        <SelectItem value="September">September</SelectItem>
                        <SelectItem value="October">October</SelectItem>
                        <SelectItem value="November">November</SelectItem>
                        <SelectItem value="December">December</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="recalculation">Recalculation Frequency</Label>
                    <Select
                      value={settings.recalculationFrequency}
                      onValueChange={(value) => handleSettingChange("recalculationFrequency", value)}
                    >
                      <SelectTrigger id="recalculation">
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Daily">Daily</SelectItem>
                        <SelectItem value="Weekly">Weekly</SelectItem>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Quarterly">Quarterly</SelectItem>
                        <SelectItem value="Manual">Manual Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="allow-overrides"
                      checked={settings.allowItemOverrides}
                      onCheckedChange={(checked) => handleSettingChange("allowItemOverrides", checked)}
                    />
                    <Label htmlFor="allow-overrides">Allow item-specific valuation method overrides</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      id="auto-recalculation"
                      checked={settings.autoRecalculation}
                      onCheckedChange={(checked) => handleSettingChange("autoRecalculation", checked)}
                    />
                    <Label htmlFor="auto-recalculation">Enable automatic recalculation of inventory values</Label>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between border-t p-4">
                <div className="text-sm text-muted-foreground">
                  Last updated: {settings.lastUpdated} by {settings.updatedBy}
                </div>
                <Button onClick={handleSaveSettings}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Settings
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Valuation Method Details</CardTitle>
                <CardDescription>Information about each valuation method and its implications</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="FIFO">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="FIFO">FIFO</TabsTrigger>
                    <TabsTrigger value="LIFO">LIFO</TabsTrigger>
                    <TabsTrigger value="Average">Average</TabsTrigger>
                    <TabsTrigger value="Standard">Standard</TabsTrigger>
                  </TabsList>
                  {Object.entries(valuationMethodParameters).map(([method, params]) => (
                    <TabsContent key={method} value={method} className="space-y-4 pt-4">
                      <div>
                        <h3 className="font-medium">Description</h3>
                        <p className="text-sm text-muted-foreground">{params.description}</p>
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <h3 className="font-medium">Cost Flow Assumption</h3>
                          <p className="text-sm text-muted-foreground">{params.costFlowAssumption}</p>
                        </div>
                        <div>
                          <h3 className="font-medium">Inflation Impact</h3>
                          <p className="text-sm text-muted-foreground">{params.inflationImpact}</p>
                        </div>
                        <div>
                          <h3 className="font-medium">Tax Implications</h3>
                          <p className="text-sm text-muted-foreground">{params.taxImplications}</p>
                        </div>
                        <div>
                          <h3 className="font-medium">Applicable Standards</h3>
                          <p className="text-sm text-muted-foreground">{params.applicableStandards}</p>
                        </div>
                      </div>
                      {method === "LIFO" && (
                        <div className="rounded-md bg-yellow-50 p-4 dark:bg-yellow-950">
                          <div className="flex items-start">
                            <AlertCircle className="mr-2 h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                            <div>
                              <h4 className="font-medium text-yellow-800 dark:text-yellow-300">Compliance Notice</h4>
                              <p className="text-sm text-yellow-700 dark:text-yellow-400">
                                LIFO is not permitted under International Financial Reporting Standards (IFRS). It is
                                only allowed under US GAAP. Ensure your accounting standards allow for LIFO before
                                selecting this method.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </TabsContent>
                  ))}
                </Tabs>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Item Overrides Tab */}
          <TabsContent value="overrides" className="mt-6 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col space-y-2 md:flex-row md:items-center md:justify-between md:space-y-0">
                  <div>
                    <CardTitle>Item-Specific Valuation Method Overrides</CardTitle>
                    <CardDescription>
                      Configure valuation methods for specific inventory items that differ from the global default
                    </CardDescription>
                  </div>
                  <Button onClick={() => setShowAddOverrideDialog(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Override
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
                  <div className="flex items-center space-x-2">
                    <div className="relative w-full md:w-64">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search items..."
                        className="w-full pl-8"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="mr-2 h-4 w-4" />
                      Filter
                    </Button>
                  </div>

                  <div className="flex items-center space-x-2">
                    {selectedItems.length > 0 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleBulkRemoveOverrides}
                        className="text-red-500 hover:text-red-600"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Remove Selected
                      </Button>
                    )}
                    <Button variant="outline" size="sm" onClick={handleExport}>
                      <Download className="mr-2 h-4 w-4" />
                      Export
                    </Button>
                  </div>
                </div>

                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-12">
                          <Checkbox
                            checked={selectedItems.length > 0 && selectedItems.length === filteredOverrides.length}
                            onCheckedChange={handleSelectAllItems}
                            aria-label="Select all"
                          />
                        </TableHead>
                        <TableHead className="w-[100px]">Item Code</TableHead>
                        <TableHead>Item Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Default Method</TableHead>
                        <TableHead>Override Method</TableHead>
                        <TableHead>Effective Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredOverrides.length > 0 ? (
                        filteredOverrides.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell>
                              <Checkbox
                                checked={selectedItems.includes(item.id)}
                                onCheckedChange={() => handleSelectItem(item.id)}
                                aria-label={`Select ${item.name}`}
                              />
                            </TableCell>
                            <TableCell className="font-mono">{item.id}</TableCell>
                            <TableCell className="font-medium">{item.name}</TableCell>
                            <TableCell>{item.category}</TableCell>
                            <TableCell>{item.defaultMethod}</TableCell>
                            <TableCell>
                              <Badge variant={item.overrideMethod !== item.defaultMethod ? "default" : "outline"}>
                                {item.overrideMethod}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {item.effectiveDate || <span className="text-muted-foreground">—</span>}
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={item.status === "Active" ? "default" : "secondary"}
                                className={
                                  item.status === "Active"
                                    ? "bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900 dark:text-green-300 dark:hover:bg-green-900"
                                    : ""
                                }
                              >
                                {item.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                    <MoreHorizontal className="h-4 w-4" />
                                    <span className="sr-only">Actions</span>
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                  <DropdownMenuItem
                                    onClick={() => {
                                      // View item details
                                      router.push(`/inventory/item-master/${item.id}`)
                                    }}
                                  >
                                    View item details
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => {
                                      // Edit override
                                      toast({
                                        title: "Edit Override",
                                        description: "This functionality is not implemented in the demo.",
                                      })
                                    }}
                                  >
                                    Edit override
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem
                                    className="text-red-600"
                                    onClick={() => handleRemoveOverride(item.id)}
                                  >
                                    Remove override
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={9} className="h-24 text-center">
                            No overrides found.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between border-t p-4">
                <div className="text-sm text-muted-foreground">
                  Showing {filteredOverrides.length} of {overrides.length} items
                </div>
                <div className="text-sm text-muted-foreground">
                  Global default method: <Badge variant="outline">{settings.defaultMethod}</Badge>
                </div>
              </CardFooter>
            </Card>
          </TabsContent>

          {/* Audit Trail Tab */}
          <TabsContent value="audit" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Valuation Settings Audit Trail</CardTitle>
                <CardDescription>History of changes to valuation methods and settings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date & Time</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead>Action</TableHead>
                        <TableHead>Details</TableHead>
                        <TableHead>Item</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {auditTrailData.map((entry) => (
                        <TableRow key={entry.id}>
                          <TableCell>
                            <div className="flex items-center">
                              <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                              <span>{entry.date}</span>
                              <Clock className="ml-4 mr-2 h-4 w-4 text-muted-foreground" />
                              <span>{entry.time}</span>
                            </div>
                          </TableCell>
                          <TableCell>{entry.user}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{entry.action}</Badge>
                          </TableCell>
                          <TableCell>{entry.details}</TableCell>
                          <TableCell>
                            {entry.itemId ? (
                              <Button
                                variant="link"
                                className="p-0"
                                onClick={() => router.push(`/inventory/item-master/${entry.itemId}`)}
                              >
                                {entry.itemId}
                              </Button>
                            ) : (
                              <span className="text-muted-foreground">—</span>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between border-t p-4">
                <div className="text-sm text-muted-foreground">Showing {auditTrailData.length} audit entries</div>
                <Button variant="outline" size="sm" onClick={handleExport}>
                  <FileText className="mr-2 h-4 w-4" />
                  Export Audit Log
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Override Dialog */}
        <Dialog open={showAddOverrideDialog} onOpenChange={setShowAddOverrideDialog}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add Valuation Method Override</DialogTitle>
              <DialogDescription>Set a specific valuation method for an individual inventory item</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="item-id">Item Code</Label>
                <Input
                  id="item-id"
                  placeholder="Enter item code"
                  value={newOverride.id}
                  onChange={(e) => setNewOverride({ ...newOverride, id: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="item-name">Item Name</Label>
                <Input
                  id="item-name"
                  placeholder="Enter item name"
                  value={newOverride.name}
                  onChange={(e) => setNewOverride({ ...newOverride, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="item-category">Category</Label>
                <Select
                  value={newOverride.category}
                  onValueChange={(value) => setNewOverride({ ...newOverride, category: value })}
                >
                  <SelectTrigger id="item-category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Electronics">Electronics</SelectItem>
                    <SelectItem value="Accessories">Accessories</SelectItem>
                    <SelectItem value="Clothing">Clothing</SelectItem>
                    <SelectItem value="Food & Beverage">Food & Beverage</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="override-method">Valuation Method</Label>
                <Select
                  value={newOverride.overrideMethod}
                  onValueChange={(value) => setNewOverride({ ...newOverride, overrideMethod: value })}
                >
                  <SelectTrigger id="override-method">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="FIFO">FIFO (First In, First Out)</SelectItem>
                    <SelectItem value="LIFO">LIFO (Last In, First Out)</SelectItem>
                    <SelectItem value="Average">Weighted Average</SelectItem>
                    <SelectItem value="Standard">Standard Cost</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="effective-date">Effective Date</Label>
                <Popover open={effectiveDateOpen} onOpenChange={setEffectiveDateOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      id="effective-date"
                      variant="outline"
                      className="w-full justify-start text-left font-normal"
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      {newOverride.effectiveDate ? format(newOverride.effectiveDate, "PPP") : "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <CalendarComponent
                      mode="single"
                      selected={newOverride.effectiveDate}
                      onSelect={(date) => {
                        setNewOverride({ ...newOverride, effectiveDate: date || new Date() })
                        setEffectiveDateOpen(false)
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reason">Reason for Override</Label>
                <Textarea
                  id="reason"
                  placeholder="Enter reason for using a different valuation method"
                  value={newOverride.reason}
                  onChange={(e) => setNewOverride({ ...newOverride, reason: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowAddOverrideDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddOverride}>Add Override</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Confirmation Dialog */}
        <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{confirmAction?.title}</DialogTitle>
              <DialogDescription>{confirmAction?.description}</DialogDescription>
            </DialogHeader>
            <DialogFooter className="mt-4">
              <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  confirmAction?.action()
                }}
              >
                Confirm
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </RouteGuard>
  )
}
