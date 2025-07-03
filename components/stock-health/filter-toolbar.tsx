"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Check, ChevronDown, Filter, Search, Warehouse, X } from "lucide-react"
import { cn } from "@/lib/utils"

// Sample data
const warehouses = [
  { value: "wh1", label: "Main Warehouse" },
  { value: "wh2", label: "Production Store" },
  { value: "wh3", label: "Distribution Center" },
  { value: "wh4", label: "Returns Warehouse" },
  { value: "wh5", label: "Quarantine Area" },
]

const categories = [
  { value: "raw", label: "Raw Materials" },
  { value: "fg", label: "Finished Goods" },
  { value: "pkg", label: "Packaging" },
  { value: "spare", label: "Spare Parts" },
  { value: "cons", label: "Consumables" },
]

const statuses = [
  { value: "active", label: "Active" },
  { value: "nearExpiry", label: "Near Expiry" },
  { value: "obsolete", label: "Obsolete" },
]

export interface FilterState {
  dateType: "grn" | "receipt"
  warehouses: string[]
  categories: string[]
  item: string
  showZeroStock: boolean
  showExpired: boolean
  batchNumber: string
  statuses: string[]
  customAgingRange: { min: number; max: number } | null
}

interface FilterToolbarProps {
  filters: FilterState
  onFilterChange: (filters: FilterState) => void
  onRefresh: () => void
}

export function FilterToolbar({ filters, onFilterChange, onRefresh }: FilterToolbarProps) {
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isExporting, setIsExporting] = useState(false)

  // Handle refresh button click
  const handleRefresh = () => {
    setIsRefreshing(true)
    onRefresh()
    // Simulate refresh delay
    setTimeout(() => {
      setIsRefreshing(false)
    }, 1000)
  }

  // Handle export button click
  const handleExport = (type: "excel" | "pdf") => {
    setIsExporting(true)
    // Simulate export delay
    setTimeout(() => {
      setIsExporting(false)
    }, 1000)
  }

  // Update filter state
  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    onFilterChange({
      ...filters,
      [key]: value,
    })
  }

  // Toggle warehouse selection
  const toggleWarehouse = (value: string) => {
    const current = filters.warehouses
    const updated = current.includes(value) ? current.filter((item) => item !== value) : [...current, value]
    updateFilter("warehouses", updated)
  }

  // Toggle category selection
  const toggleCategory = (value: string) => {
    const current = filters.categories
    const updated = current.includes(value) ? current.filter((item) => item !== value) : [...current, value]
    updateFilter("categories", updated)
  }

  // Toggle status selection
  const toggleStatus = (value: string) => {
    const current = filters.statuses
    const updated = current.includes(value) ? current.filter((item) => item !== value) : [...current, value]
    updateFilter("statuses", updated)
  }

  // Clear all filters
  const clearAllFilters = () => {
    onFilterChange({
      dateType: "grn",
      warehouses: [],
      categories: [],
      item: "",
      showZeroStock: false,
      showExpired: false,
      batchNumber: "",
      statuses: [],
      customAgingRange: null,
    })
  }

  // Remove a specific filter
  const removeFilter = (type: string, value?: string) => {
    switch (type) {
      case "warehouse":
        if (value) {
          updateFilter(
            "warehouses",
            filters.warehouses.filter((w) => w !== value),
          )
        }
        break
      case "category":
        if (value) {
          updateFilter(
            "categories",
            filters.categories.filter((c) => c !== value),
          )
        }
        break
      case "item":
        updateFilter("item", "")
        break
      case "zeroStock":
        updateFilter("showZeroStock", false)
        break
      case "expired":
        updateFilter("showExpired", false)
        break
      case "batch":
        updateFilter("batchNumber", "")
        break
      case "status":
        if (value) {
          updateFilter(
            "statuses",
            filters.statuses.filter((s) => s !== value),
          )
        }
        break
      case "agingRange":
        updateFilter("customAgingRange", null)
        break
      default:
        break
    }
  }

  // Count active filters
  const activeFilterCount =
    filters.warehouses.length +
    filters.categories.length +
    (filters.item ? 1 : 0) +
    (filters.showZeroStock ? 1 : 0) +
    (filters.showExpired ? 1 : 0) +
    (filters.batchNumber ? 1 : 0) +
    filters.statuses.length +
    (filters.customAgingRange ? 1 : 0)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        {/* Date Type Toggle */}
        <div className="flex items-center space-x-2 bg-muted/40 rounded-md px-3 py-1.5">
          <Button
            variant={filters.dateType === "grn" ? "default" : "ghost"}
            size="sm"
            className="h-7 text-xs"
            onClick={() => updateFilter("dateType", "grn")}
          >
            GRN Date
          </Button>
          <Button
            variant={filters.dateType === "receipt" ? "default" : "ghost"}
            size="sm"
            className="h-7 text-xs"
            onClick={() => updateFilter("dateType", "receipt")}
          >
            Receipt Date
          </Button>
        </div>

        {/* Warehouse Selector */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className="h-9 border-dashed">
              <Warehouse className="mr-2 h-4 w-4" />
              Warehouse
              {filters.warehouses.length > 0 && (
                <Badge variant="secondary" className="ml-2 rounded-sm px-1 font-normal">
                  {filters.warehouses.length}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[200px] p-0" align="start">
            <Command>
              <CommandInput placeholder="Search warehouses..." />
              <CommandList>
                <CommandEmpty>No warehouse found.</CommandEmpty>
                <CommandGroup>
                  {warehouses.map((warehouse) => {
                    const isSelected = filters.warehouses.includes(warehouse.value)
                    return (
                      <CommandItem
                        key={warehouse.value}
                        onSelect={() => toggleWarehouse(warehouse.value)}
                        className="flex items-center"
                      >
                        <div
                          className={cn(
                            "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                            isSelected ? "bg-primary text-primary-foreground" : "opacity-50",
                          )}
                        >
                          {isSelected && <Check className="h-3 w-3" />}
                        </div>
                        <span>{warehouse.label}</span>
                      </CommandItem>
                    )
                  })}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

        {/* Category Selector */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className="h-9 border-dashed">
              <Filter className="mr-2 h-4 w-4" />
              Category
              {filters.categories.length > 0 && (
                <Badge variant="secondary" className="ml-2 rounded-sm px-1 font-normal">
                  {filters.categories.length}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[200px] p-0" align="start">
            <Command>
              <CommandInput placeholder="Search categories..." />
              <CommandList>
                <CommandEmpty>No category found.</CommandEmpty>
                <CommandGroup>
                  {categories.map((category) => {
                    const isSelected = filters.categories.includes(category.value)
                    return (
                      <CommandItem
                        key={category.value}
                        onSelect={() => toggleCategory(category.value)}
                        className="flex items-center"
                      >
                        <div
                          className={cn(
                            "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                            isSelected ? "bg-primary text-primary-foreground" : "opacity-50",
                          )}
                        >
                          {isSelected && <Check className="h-3 w-3" />}
                        </div>
                        <span>{category.label}</span>
                      </CommandItem>
                    )
                  })}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

        {/* Item Search */}
        <div className="relative">
          <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Item Name / Code"
            value={filters.item}
            onChange={(e) => updateFilter("item", e.target.value)}
            className="h-9 w-[150px] sm:w-[180px] pl-8"
          />
          {filters.item && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-full px-2 text-muted-foreground"
              onClick={() => updateFilter("item", "")}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Toggle Filters */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2">
            <Switch
              id="zero-stock"
              checked={filters.showZeroStock}
              onCheckedChange={(checked) => updateFilter("showZeroStock", checked)}
            />
            <Label htmlFor="zero-stock" className="text-xs">
              Zero Stock
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              id="expired"
              checked={filters.showExpired}
              onCheckedChange={(checked) => updateFilter("showExpired", checked)}
            />
            <Label htmlFor="expired" className="text-xs">
              Expired
            </Label>
          </div>
        </div>

        {/* More Filters */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-9">
              More Filters
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuLabel>Additional Filters</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <div className="flex flex-col space-y-2 w-full">
                  <Label htmlFor="batch" className="text-xs">
                    Batch Number
                  </Label>
                  <Input
                    id="batch"
                    placeholder="Enter batch number"
                    value={filters.batchNumber}
                    onChange={(e) => updateFilter("batchNumber", e.target.value)}
                    className="h-8"
                  />
                </div>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <div className="flex flex-col space-y-2 w-full">
                  <Label className="text-xs">Status</Label>
                  <div className="space-y-2">
                    {statuses.map((status) => (
                      <div key={status.value} className="flex items-center space-x-2">
                        <div
                          className={cn(
                            "flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                            filters.statuses.includes(status.value)
                              ? "bg-primary text-primary-foreground"
                              : "opacity-50",
                          )}
                          onClick={() => toggleStatus(status.value)}
                        >
                          {filters.statuses.includes(status.value) && <Check className="h-3 w-3" />}
                        </div>
                        <span className="text-xs">{status.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <div className="flex flex-col space-y-2 w-full">
                  <Label className="text-xs">Custom Aging Range (days)</Label>
                  <div className="flex items-center space-x-2">
                    <Input
                      placeholder="Min"
                      type="number"
                      className="h-8 w-16"
                      value={filters.customAgingRange?.min || ""}
                      onChange={(e) =>
                        updateFilter("customAgingRange", {
                          min: Number.parseInt(e.target.value) || 0,
                          max: filters.customAgingRange?.max || 0,
                        })
                      }
                    />
                    <span>to</span>
                    <Input
                      placeholder="Max"
                      type="number"
                      className="h-8 w-16"
                      value={filters.customAgingRange?.max || ""}
                      onChange={(e) =>
                        updateFilter("customAgingRange", {
                          min: filters.customAgingRange?.min || 0,
                          max: Number.parseInt(e.target.value) || 0,
                        })
                      }
                    />
                  </div>
                </div>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="ml-auto">
          {activeFilterCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-xs text-muted-foreground"
              onClick={clearAllFilters}
            >
              Clear All
            </Button>
          )}
        </div>
      </div>

      {/* Active Filters */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-sm text-muted-foreground">Active Filters:</span>
          {filters.warehouses.map((warehouse) => {
            const label = warehouses.find((w) => w.value === warehouse)?.label || warehouse
            return (
              <Badge variant="secondary" key={warehouse} className="rounded-sm">
                Warehouse: {label}
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-1 h-auto p-0 text-muted-foreground"
                  onClick={() => removeFilter("warehouse", warehouse)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            )
          })}
          {filters.categories.map((category) => {
            const label = categories.find((c) => c.value === category)?.label || category
            return (
              <Badge variant="secondary" key={category} className="rounded-sm">
                Category: {label}
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-1 h-auto p-0 text-muted-foreground"
                  onClick={() => removeFilter("category", category)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            )
          })}
          {filters.item && (
            <Badge variant="secondary" className="rounded-sm">
              Item: {filters.item}
              <Button
                variant="ghost"
                size="sm"
                className="ml-1 h-auto p-0 text-muted-foreground"
                onClick={() => removeFilter("item")}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          )}
          {filters.showZeroStock && (
            <Badge variant="secondary" className="rounded-sm">
              Zero Stock
              <Button
                variant="ghost"
                size="sm"
                className="ml-1 h-auto p-0 text-muted-foreground"
                onClick={() => removeFilter("zeroStock")}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          )}
          {filters.showExpired && (
            <Badge variant="secondary" className="rounded-sm">
              Expired
              <Button
                variant="ghost"
                size="sm"
                className="ml-1 h-auto p-0 text-muted-foreground"
                onClick={() => removeFilter("expired")}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          )}
          {filters.batchNumber && (
            <Badge variant="secondary" className="rounded-sm">
              Batch: {filters.batchNumber}
              <Button
                variant="ghost"
                size="sm"
                className="ml-1 h-auto p-0 text-muted-foreground"
                onClick={() => removeFilter("batch")}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          )}
          {filters.statuses.map((status) => {
            const label = statuses.find((s) => s.value === status)?.label || status
            return (
              <Badge variant="secondary" key={status} className="rounded-sm">
                Status: {label}
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-1 h-auto p-0 text-muted-foreground"
                  onClick={() => removeFilter("status", status)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            )
          })}
          {filters.customAgingRange && (
            <Badge variant="secondary" className="rounded-sm">
              Age: {filters.customAgingRange.min}-{filters.customAgingRange.max} days
              <Button
                variant="ghost"
                size="sm"
                className="ml-1 h-auto p-0 text-muted-foreground"
                onClick={() => removeFilter("agingRange")}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-xs text-muted-foreground"
            onClick={clearAllFilters}
          >
            Clear All
          </Button>
        </div>
      )}
    </div>
  )
}
