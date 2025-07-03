"use client"

import { useState } from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const categories = [
  { label: "Electronics", value: "electronics" },
  { label: "Clothing", value: "clothing" },
  { label: "Food & Beverage", value: "food" },
  { label: "Home & Garden", value: "home" },
  { label: "Beauty & Personal Care", value: "beauty" },
]

const manufacturers = [
  { label: "TechCorp", value: "techcorp" },
  { label: "FashionCo", value: "fashionco" },
  { label: "FoodWorks", value: "foodworks" },
  { label: "HomeEssentials", value: "homeessentials" },
  { label: "BeautyBrands", value: "beautybrands" },
]

const specifications = [
  { label: "Waterproof", value: "waterproof" },
  { label: "Wireless", value: "wireless" },
  { label: "Rechargeable", value: "rechargeable" },
  { label: "Eco-friendly", value: "ecofriendly" },
  { label: "Organic", value: "organic" },
]

const itemTypes = [
  { label: "All Types", value: "all" },
  { label: "Finished Good", value: "finished-good" },
  { label: "Raw Material", value: "raw-material" },
  { label: "Semi-Finished", value: "semi-finished" },
  { label: "Consumable", value: "consumable" },
  { label: "Asset", value: "asset" },
]

export function ItemMasterFilters() {
  const [openCategory, setOpenCategory] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("")

  const [openManufacturer, setOpenManufacturer] = useState(false)
  const [selectedManufacturer, setSelectedManufacturer] = useState("")

  const [selectedSpecs, setSelectedSpecs] = useState<string[]>([])

  const [selectedItemType, setSelectedItemType] = useState("all")

  const [status, setStatus] = useState({
    active: true,
    inactive: false,
  })

  const toggleSpec = (value: string) => {
    setSelectedSpecs((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    )
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>Category</Label>
        <Popover open={openCategory} onOpenChange={setOpenCategory}>
          <PopoverTrigger asChild>
            <Button variant="outline" role="combobox" aria-expanded={openCategory} className="w-full justify-between">
              {selectedCategory
                ? categories.find((category) => category.value === selectedCategory)?.label
                : "Select category..."}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-full p-0">
            <Command>
              <CommandInput placeholder="Search category..." />
              <CommandList>
                <CommandEmpty>No category found.</CommandEmpty>
                <CommandGroup>
                  {categories.map((category) => (
                    <CommandItem
                      key={category.value}
                      value={category.value}
                      onSelect={(currentValue) => {
                        setSelectedCategory(currentValue === selectedCategory ? "" : currentValue)
                        setOpenCategory(false)
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          selectedCategory === category.value ? "opacity-100" : "opacity-0",
                        )}
                      />
                      {category.label}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>

      <div className="space-y-2">
        <Label>Item Type</Label>
        <Select value={selectedItemType} onValueChange={setSelectedItemType}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select item type" />
          </SelectTrigger>
          <SelectContent>
            {itemTypes.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Manufacturer</Label>
        <Popover open={openManufacturer} onOpenChange={setOpenManufacturer}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={openManufacturer}
              className="w-full justify-between"
            >
              {selectedManufacturer
                ? manufacturers.find((manufacturer) => manufacturer.value === selectedManufacturer)?.label
                : "Select manufacturer..."}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-full p-0">
            <Command>
              <CommandInput placeholder="Search manufacturer..." />
              <CommandList>
                <CommandEmpty>No manufacturer found.</CommandEmpty>
                <CommandGroup>
                  {manufacturers.map((manufacturer) => (
                    <CommandItem
                      key={manufacturer.value}
                      value={manufacturer.value}
                      onSelect={(currentValue) => {
                        setSelectedManufacturer(currentValue === selectedManufacturer ? "" : currentValue)
                        setOpenManufacturer(false)
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          selectedManufacturer === manufacturer.value ? "opacity-100" : "opacity-0",
                        )}
                      />
                      {manufacturer.label}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>

      <div className="space-y-2">
        <Label>Specifications</Label>
        <div className="space-y-2">
          {specifications.map((spec) => (
            <div key={spec.value} className="flex items-center space-x-2">
              <Checkbox
                id={`spec-${spec.value}`}
                checked={selectedSpecs.includes(spec.value)}
                onCheckedChange={() => toggleSpec(spec.value)}
              />
              <label
                htmlFor={`spec-${spec.value}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {spec.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Status</Label>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="active"
              checked={status.active}
              onCheckedChange={(checked) => setStatus({ ...status, active: checked as boolean })}
            />
            <label
              htmlFor="active"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Active
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="inactive"
              checked={status.inactive}
              onCheckedChange={(checked) => setStatus({ ...status, inactive: checked as boolean })}
            />
            <label
              htmlFor="inactive"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Inactive
            </label>
          </div>
        </div>
      </div>

      <Button className="w-full">Apply Filters</Button>
    </div>
  )
}
