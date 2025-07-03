"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const warehouses = [
  { label: "All Warehouses", value: "all" },
  { label: "North Warehouse", value: "north" },
  { label: "South Warehouse", value: "south" },
  { label: "East Warehouse", value: "east" },
  { label: "West Warehouse", value: "west" },
]

interface WarehouseSelectorProps {
  currentWarehouse: string
}

export function WarehouseSelector({ currentWarehouse }: WarehouseSelectorProps) {
  const router = useRouter()
  const [open, setOpen] = useState(false)

  const currentWarehouseLabel =
    warehouses.find((warehouse) => warehouse.value === currentWarehouse)?.label || "All Warehouses"

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" role="combobox" aria-expanded={open} className="w-[180px] justify-between">
          {currentWarehouseLabel}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[180px] p-0">
        <Command>
          <CommandInput placeholder="Search warehouse..." />
          <CommandList>
            <CommandEmpty>No warehouse found.</CommandEmpty>
            <CommandGroup>
              {warehouses.map((warehouse) => (
                <CommandItem
                  key={warehouse.value}
                  value={warehouse.value}
                  onSelect={(value) => {
                    router.push(`/inventory?warehouse=${value}`)
                    setOpen(false)
                  }}
                >
                  <Check
                    className={cn("mr-2 h-4 w-4", currentWarehouse === warehouse.value ? "opacity-100" : "opacity-0")}
                  />
                  {warehouse.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
