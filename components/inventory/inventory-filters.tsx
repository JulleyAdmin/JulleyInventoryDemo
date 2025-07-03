"use client"

import { Badge } from "@/components/ui/badge"

import { useState } from "react"
import { Check, Filter } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"

const categories = [
  { label: "Electronics", value: "electronics" },
  { label: "Clothing", value: "clothing" },
  { label: "Food", value: "food" },
  { label: "Furniture", value: "furniture" },
  { label: "Toys", value: "toys" },
]

const statuses = [
  { label: "In Stock", value: "in-stock" },
  { label: "Low Stock", value: "low-stock" },
  { label: "Out of Stock", value: "out-of-stock" },
]

export function InventoryFilters() {
  const [categoryOpen, setCategoryOpen] = useState(false)
  const [statusOpen, setStatusOpen] = useState(false)
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([])

  return (
    <div className="flex items-center gap-2">
      <Popover open={categoryOpen} onOpenChange={setCategoryOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm" className="h-9 border-dashed">
            <Filter className="mr-2 h-4 w-4" />
            Category
            {selectedCategories.length > 0 && (
              <>
                <Separator orientation="vertical" className="mx-2 h-4" />
                <Badge variant="secondary" className="rounded-sm px-1 font-normal">
                  {selectedCategories.length}
                </Badge>
              </>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0" align="start">
          <Command>
            <CommandInput placeholder="Search categories..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup>
                {categories.map((category) => {
                  const isSelected = selectedCategories.includes(category.value)
                  return (
                    <CommandItem
                      key={category.value}
                      onSelect={() => {
                        if (isSelected) {
                          setSelectedCategories(selectedCategories.filter((value) => value !== category.value))
                        } else {
                          setSelectedCategories([...selectedCategories, category.value])
                        }
                      }}
                    >
                      <div
                        className={`mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary ${
                          isSelected ? "bg-primary text-primary-foreground" : "opacity-50"
                        }`}
                      >
                        {isSelected && <Check className="h-4 w-4" />}
                      </div>
                      <span>{category.label}</span>
                    </CommandItem>
                  )
                })}
              </CommandGroup>
              {selectedCategories.length > 0 && (
                <>
                  <CommandSeparator />
                  <CommandGroup>
                    <CommandItem onSelect={() => setSelectedCategories([])} className="justify-center text-center">
                      Clear filters
                    </CommandItem>
                  </CommandGroup>
                </>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      <Popover open={statusOpen} onOpenChange={setStatusOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm" className="h-9 border-dashed">
            <Filter className="mr-2 h-4 w-4" />
            Status
            {selectedStatuses.length > 0 && (
              <>
                <Separator orientation="vertical" className="mx-2 h-4" />
                <Badge variant="secondary" className="rounded-sm px-1 font-normal">
                  {selectedStatuses.length}
                </Badge>
              </>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0" align="start">
          <Command>
            <CommandList>
              <CommandGroup>
                {statuses.map((status) => {
                  const isSelected = selectedStatuses.includes(status.value)
                  return (
                    <CommandItem
                      key={status.value}
                      onSelect={() => {
                        if (isSelected) {
                          setSelectedStatuses(selectedStatuses.filter((value) => value !== status.value))
                        } else {
                          setSelectedStatuses([...selectedStatuses, status.value])
                        }
                      }}
                    >
                      <div
                        className={`mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary ${
                          isSelected ? "bg-primary text-primary-foreground" : "opacity-50"
                        }`}
                      >
                        {isSelected && <Check className="h-4 w-4" />}
                      </div>
                      <span>{status.label}</span>
                    </CommandItem>
                  )
                })}
              </CommandGroup>
              {selectedStatuses.length > 0 && (
                <>
                  <CommandSeparator />
                  <CommandGroup>
                    <CommandItem onSelect={() => setSelectedStatuses([])} className="justify-center text-center">
                      Clear filters
                    </CommandItem>
                  </CommandGroup>
                </>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  )
}
