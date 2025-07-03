"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Edit, Package } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/components/ui/use-toast"
import { mockItems } from "@/data/item-master-data"

export default function ItemDetailsPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { toast } = useToast()
  const [item, setItem] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("details")

  useEffect(() => {
    // In a real app, this would be an API call
    const foundItem = mockItems.find((i) => i.id === params.id)
    if (foundItem) {
      setItem(foundItem)
    }
    setLoading(false)
  }, [params.id])

  if (loading) {
    return <div className="container mx-auto py-6">Loading...</div>
  }

  if (!item) {
    return (
      <div className="container mx-auto py-6">
        <h2 className="text-2xl font-bold">Item not found</h2>
        <p className="mt-2">The requested item could not be found.</p>
        <Button className="mt-4" asChild>
          <Link href="/inventory/item-master">Back to Item Master</Link>
        </Button>
      </div>
    )
  }

  const handleToggleStatus = () => {
    const newStatus = item.status === "Active" ? "Inactive" : "Active"
    setItem({ ...item, status: newStatus })
    toast({
      title: `Item ${newStatus.toLowerCase()}`,
      description: `The item has been set to ${newStatus.toLowerCase()}.`,
    })
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" asChild>
              <Link href="/inventory/item-master">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <h2 className="text-3xl font-bold tracking-tight">{item.name}</h2>
          </div>
          <p className="text-muted-foreground">SKU: {item.sku}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Switch checked={item.status === "Active"} onCheckedChange={handleToggleStatus} />
            <span>{item.status}</span>
          </div>
          <Button asChild>
            <Link href={`/inventory/item-master/${item.id}/edit`}>
              <Edit className="mr-2 h-4 w-4" />
              Edit Item
            </Link>
          </Button>
        </div>
      </div>

      <Tabs defaultValue="details" value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="specifications">Specifications</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
        </TabsList>
        <TabsContent value="details" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>General Information</CardTitle>
              <CardDescription>Basic details about this item</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">SKU</h3>
                  <p className="text-lg">{item.sku}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Name</h3>
                  <p className="text-lg">{item.name}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Category</h3>
                  <p className="text-lg">{item.category}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Manufacturer</h3>
                  <p className="text-lg">{item.manufacturer}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Status</h3>
                  <Badge variant={item.status === "Active" ? "success" : "secondary"}>{item.status}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="specifications" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Specifications</CardTitle>
              <CardDescription>Technical details and features</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4">
                {item.specifications.map((spec: string, index: number) => (
                  <div key={index} className="flex items-center gap-2">
                    <Badge variant="outline">{spec}</Badge>
                  </div>
                ))}
                {item.specifications.length === 0 && (
                  <p className="text-muted-foreground">No specifications available</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="media" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Media</CardTitle>
              <CardDescription>Images and documents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-40 border-2 border-dashed rounded-md">
                <div className="text-center">
                  <Package className="mx-auto h-12 w-12 text-muted-foreground" />
                  <p className="mt-2 text-sm text-muted-foreground">No media available</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
