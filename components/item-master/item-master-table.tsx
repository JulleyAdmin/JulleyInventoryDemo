"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpDown, Edit, Eye, MoreHorizontal, Package, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/components/ui/use-toast"
import { mockItems } from "@/data/item-master-data"

interface ItemMasterTableProps {
  activeTab: string
}

export function ItemMasterTable({ activeTab }: ItemMasterTableProps) {
  const { toast } = useToast()
  const [items, setItems] = useState(mockItems)
  const [sortColumn, setSortColumn] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")

  // Filter items based on active tab
  const filteredItems = items.filter((item) => {
    if (activeTab === "all") return true
    if (activeTab === "active") return item.status === "Active"
    if (activeTab === "inactive") return item.status === "Inactive"
    return true
  })

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortColumn(column)
      setSortDirection("asc")
    }
  }

  const sortedItems = [...filteredItems].sort((a, b) => {
    if (!sortColumn) return 0

    const aValue = a[sortColumn as keyof typeof a]
    const bValue = b[sortColumn as keyof typeof b]

    if (typeof aValue === "string" && typeof bValue === "string") {
      return sortDirection === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue)
    }

    if (typeof aValue === "number" && typeof bValue === "number") {
      return sortDirection === "asc" ? aValue - bValue : bValue - aValue
    }

    return 0
  })

  const handleDelete = (id: string) => {
    setItems(items.filter((item) => item.id !== id))
    toast({
      title: "Item deleted",
      description: "The item has been deleted successfully.",
    })
  }

  const handleToggleStatus = (id: string) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          const newStatus = item.status === "Active" ? "Inactive" : "Active"
          toast({
            title: `Item ${newStatus.toLowerCase()}`,
            description: `The item has been set to ${newStatus.toLowerCase()}.`,
          })
          return { ...item, status: newStatus }
        }
        return item
      }),
    )
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[80px]">SKU</TableHead>
            <TableHead>
              <div className="flex items-center cursor-pointer" onClick={() => handleSort("name")}>
                Name
                {sortColumn === "name" && <ArrowUpDown className="ml-2 h-4 w-4" />}
              </div>
            </TableHead>
            <TableHead>Category</TableHead>
            <TableHead>
              <div className="flex items-center cursor-pointer" onClick={() => handleSort("itemType")}>
                Item Type
                {sortColumn === "itemType" && <ArrowUpDown className="ml-2 h-4 w-4" />}
              </div>
            </TableHead>
            <TableHead>Manufacturer</TableHead>
            <TableHead>Specifications</TableHead>
            <TableHead>
              <div className="flex items-center cursor-pointer" onClick={() => handleSort("status")}>
                Active
                {sortColumn === "status" && <ArrowUpDown className="ml-2 h-4 w-4" />}
              </div>
            </TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedItems.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="h-24 text-center">
                No items found.
              </TableCell>
            </TableRow>
          ) : (
            sortedItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.sku}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-muted-foreground" />
                    {item.name}
                  </div>
                </TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell>{item.itemType}</TableCell>
                <TableCell>{item.manufacturer}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {item.specifications.map((spec, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {spec}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  <Switch
                    checked={item.status === "Active"}
                    onCheckedChange={() => handleToggleStatus(item.id)}
                    aria-label={`Toggle ${item.name} status`}
                  />
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem asChild>
                        <Link href={`/inventory/item-master/${item.id}`}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/inventory/item-master/${item.id}/edit`}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleDelete(item.id)}>
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
