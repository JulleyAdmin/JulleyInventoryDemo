"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Save } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/components/ui/use-toast"
import { mockItems } from "@/data/item-master-data"

export default function EditItemPage({ params }: { params: { id: string } }) {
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

  const handleInputChange = (field: string, value: any) => {
    setItem({ ...item, [field]: value })
  }

  const handleSave = () => {
    // In a real app, this would be an API call
    toast({
      title: "Item updated",
      description: "The item has been updated successfully.",
    })
    router.push(`/inventory/item-master/${params.id}`)
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" asChild>
              <Link href={`/inventory/item-master/${params.id}`}>
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <h2 className="text-3xl font-bold tracking-tight">Edit: {item.name}</h2>
          </div>
          <p className="text-muted-foreground">SKU: {item.sku}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" asChild>
            <Link href={`/inventory/item-master/${params.id}`}>Cancel</Link>
          </Button>
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save Changes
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
              <CardDescription>Edit basic details about this item</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="sku">SKU</Label>
                  <Input id="sku" value={item.sku} onChange={(e) => handleInputChange("sku", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" value={item.name} onChange={(e) => handleInputChange("name", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={item.category} onValueChange={(value) => handleInputChange("category", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Electronics">Electronics</SelectItem>
                      <SelectItem value="Clothing">Clothing</SelectItem>
                      <SelectItem value="Food & Beverage">Food & Beverage</SelectItem>
                      <SelectItem value="Home & Garden">Home & Garden</SelectItem>
                      <SelectItem value="Beauty & Personal Care">Beauty & Personal Care</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manufacturer">Manufacturer</Label>
                  <Input
                    id="manufacturer"
                    value={item.manufacturer}
                    onChange={(e) => handleInputChange("manufacturer", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Active</Label>
                  <div className="flex items-center gap-2">
                    <Switch
                      id="status"
                      checked={item.status === "Active"}
                      onCheckedChange={(checked) => handleInputChange("status", checked ? "Active" : "Inactive")}
                    />
                    <span>{item.status}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="specifications" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Specifications</CardTitle>
              <CardDescription>Edit technical details and features</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {item.specifications.map((spec: string, index: number) => (
                  <div key={index} className="flex items-center gap-2">
                    <Input
                      value={spec}
                      onChange={(e) => {
                        const newSpecs = [...item.specifications]
                        newSpecs[index] = e.target.value
                        handleInputChange("specifications", newSpecs)
                      }}
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => {
                        const newSpecs = item.specifications.filter((_: any, i: number) => i !== index)
                        handleInputChange("specifications", newSpecs)
                      }}
                    >
                      ×
                    </Button>
                  </div>
                ))}
                <Button
                  variant="outline"
                  onClick={() => {
                    handleInputChange("specifications", [...item.specifications, ""])
                  }}
                >
                  Add Specification
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="media" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Media</CardTitle>
              <CardDescription>Upload images and documents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-40 border-2 border-dashed rounded-md">
                <div className="text-center">
                  <Button variant="outline">Upload Media</Button>
                  <p className="mt-2 text-sm text-muted-foreground">Drag and drop files here or click to browse</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
