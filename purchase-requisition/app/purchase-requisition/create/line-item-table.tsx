"use client"

import type React from "react"

import { useState } from "react"
import { Plus, Search, Trash2, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { useTheme } from "./theme-provider"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

// Sample product catalog
const productCatalog = [
  { id: 1, name: "Laptop - Dell XPS 15", price: 1899.99 },
  { id: 2, name: 'Monitor - LG 27" 4K', price: 349.99 },
  { id: 3, name: "Keyboard - Logitech MX Keys", price: 119.99 },
  { id: 4, name: "Mouse - Logitech MX Master", price: 99.99 },
  { id: 5, name: "Docking Station - CalDigit TS4", price: 399.99 },
  { id: 6, name: "Headphones - Sony WH-1000XM5", price: 349.99 },
  { id: 7, name: "Office Chair - Herman Miller Aeron", price: 1395.0 },
  { id: 8, name: "Desk - Standing Desk Converter", price: 299.99 },
  { id: 9, name: "Webcam - Logitech Brio", price: 199.99 },
  { id: 10, name: "Software License - Adobe Creative Cloud (Annual)", price: 599.88 },
]

interface LineItem {
  id: number
  item: any
  description: string
  quantity: number
  unitPrice: number
  total: number
}

interface LineItemTableProps {
  lineItems: LineItem[]
  setLineItems: React.Dispatch<React.SetStateAction<LineItem[]>>
}

export function LineItemTable({ lineItems, setLineItems }: LineItemTableProps) {
  const [openPopover, setOpenPopover] = useState<number | null>(null)
  const { theme } = useTheme()

  const addLineItem = () => {
    const newId = lineItems.length > 0 ? Math.max(...lineItems.map((item) => item.id)) + 1 : 1
    setLineItems([...lineItems, { id: newId, item: null, description: "", quantity: 1, unitPrice: 0, total: 0 }])
  }

  const removeLineItem = (id: number) => {
    if (lineItems.length > 1) {
      setLineItems(lineItems.filter((item) => item.id !== id))
    }
  }

  const updateLineItem = (id: number, field: string, value: any) => {
    setLineItems(
      lineItems.map((item) => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: value }

          // If we're updating the item, also update the unit price and description
          if (field === "item" && value) {
            updatedItem.unitPrice = value.price
            updatedItem.description = value.name
          }

          // Recalculate total whenever quantity or unitPrice changes
          if (field === "quantity" || field === "unitPrice" || field === "item") {
            updatedItem.total = updatedItem.quantity * updatedItem.unitPrice
          }

          return updatedItem
        }
        return item
      }),
    )
  }

  return (
    <div className={`p-6 rounded-xl ${theme.innerCardBg} shadow-sm`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <h3 className={`text-lg font-medium ${theme.primaryText}`}>Line Items</h3>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-6 w-6 ml-1 p-0">
                  <Info className={`h-4 w-4 ${theme.secondaryText}`} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Add one or more items to your purchase requisition. At least one item is required.</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <Button
          variant="outline"
          size="sm"
          className={`${theme.accentText} border-0 ${theme.accentBg} hover:${theme.accentBgHover}`}
          onClick={addLineItem}
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Line Item
        </Button>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className={theme.secondaryText}>
              <TableHead className="w-[250px]">
                Item <span className="text-red-500">*</span>
              </TableHead>
              <TableHead className="w-[300px]">Description</TableHead>
              <TableHead className="w-[100px] text-right">
                Quantity <span className="text-red-500">*</span>
              </TableHead>
              <TableHead className="w-[150px] text-right">
                Unit Price <span className="text-red-500">*</span>
              </TableHead>
              <TableHead className="w-[150px] text-right">Total</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {lineItems.map((item) => (
              <TableRow key={item.id} className={`group border-b border-${theme.timelineLine}`}>
                <TableCell>
                  <Popover
                    open={openPopover === item.id}
                    onOpenChange={(open) => setOpenPopover(open ? item.id : null)}
                  >
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={`w-full justify-between ${theme.inputBg} border-0 ${theme.inputRing}`}
                        role="combobox"
                      >
                        {item.item
                          ? item.item.name.substring(0, 20) + (item.item.name.length > 20 ? "..." : "")
                          : "Select an item"}
                        <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className={`w-[400px] p-0 ${theme.popoverBg}`} align="start">
                      <Command>
                        <CommandInput placeholder="Search items..." className="h-9" />
                        <CommandList>
                          <CommandEmpty>No items found.</CommandEmpty>
                          <CommandGroup className="max-h-[300px] overflow-auto">
                            {productCatalog.map((product) => (
                              <CommandItem
                                key={product.id}
                                value={product.name}
                                onSelect={() => {
                                  updateLineItem(item.id, "item", product)
                                  setOpenPopover(null)
                                }}
                              >
                                <div className="flex flex-col">
                                  <span>{product.name}</span>
                                  <span className={`text-sm ${theme.secondaryText}`}>${product.price.toFixed(2)}</span>
                                </div>
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                </TableCell>
                <TableCell>
                  <Input
                    value={item.description}
                    onChange={(e) => updateLineItem(item.id, "description", e.target.value)}
                    placeholder="Item description"
                    className={`${theme.inputBg} ${theme.inputText} border-0 focus-visible:ring-1 focus-visible:ring-offset-0 ${theme.inputRing}`}
                  />
                </TableCell>
                <TableCell className="text-right">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateLineItem(item.id, "quantity", Number.parseInt(e.target.value) || 0)}
                          className={`w-20 ml-auto text-right ${theme.inputBg} ${theme.inputText} border-0 focus-visible:ring-1 focus-visible:ring-offset-0 ${theme.inputRing}`}
                        />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Enter the quantity needed (minimum 1)</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end">
                    <span className={`mr-2 ${theme.primaryText}`}>$</span>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Input
                            type="number"
                            min="0"
                            step="0.01"
                            value={item.unitPrice}
                            onChange={(e) =>
                              updateLineItem(item.id, "unitPrice", Number.parseFloat(e.target.value) || 0)
                            }
                            className={`w-24 text-right ${theme.inputBg} ${theme.inputText} border-0 focus-visible:ring-1 focus-visible:ring-offset-0 ${theme.inputRing}`}
                          />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Enter the price per unit</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </TableCell>
                <TableCell className={`text-right font-medium ${theme.primaryText}`}>
                  ${item.total.toFixed(2)}
                </TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeLineItem(item.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    disabled={lineItems.length <= 1}
                  >
                    <Trash2 className={`h-4 w-4 ${theme.secondaryText}`} />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
