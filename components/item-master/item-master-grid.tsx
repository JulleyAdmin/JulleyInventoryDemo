"use client"

import { useState } from "react"
import Link from "next/link"
import { Edit, Eye, MoreHorizontal, Package, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/components/ui/use-toast"
import { mockItems } from "@/data/item-master-data"

interface ItemMasterGridProps {
  activeTab: string
}

export function ItemMasterGrid({ activeTab }: ItemMasterGridProps) {
  const { toast } = useToast()
  const [items, setItems] = useState(mockItems)

  // Filter items based on active tab
  const filteredItems = items.filter((item) => {
    if (activeTab === "all") return true
    if (activeTab === "active") return item.status === "Active"
    if (activeTab === "inactive") return item.status === "Inactive"
    return true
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {filteredItems.length === 0 ? (
        <div className="col-span-full h-24 flex items-center justify-center text-muted-foreground">No items found.</div>
      ) : (
        filteredItems.map((item) => (
          <Card key={item.id}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <Badge variant={item.status === "Active" ? "success" : "secondary"}>{item.status}</Badge>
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
              </div>
              <CardTitle className="text-lg flex items-center gap-2">
                <Package className="h-5 w-5 text-muted-foreground" />
                {item.name}
              </CardTitle>
              <div className="text-sm text-muted-foreground">SKU: {item.sku}</div>
            </CardHeader>
            <CardContent className="pb-2">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <div className="font-medium">Category</div>
                  <div>{item.category}</div>
                </div>
                <div>
                  <div className="font-medium">Manufacturer</div>
                  <div>{item.manufacturer}</div>
                </div>
              </div>
              <div className="mt-2">
                <div className="font-medium text-sm">Specifications</div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {item.specifications.map((spec, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {spec}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between pt-2">
              <div className="flex items-center gap-2">
                <Switch
                  checked={item.status === "Active"}
                  onCheckedChange={() => handleToggleStatus(item.id)}
                  aria-label={`Toggle ${item.name} status`}
                />
                <span className="text-sm">{item.status}</span>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href={`/inventory/item-master/${item.id}`}>View Details</Link>
              </Button>
            </CardFooter>
          </Card>
        ))
      )}
    </div>
  )
}
