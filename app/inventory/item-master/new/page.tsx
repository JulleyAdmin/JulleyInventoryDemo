"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Info, Save, Send, ArrowLeft } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useToast } from "@/components/ui/use-toast"
import { StickyActionBar } from "@/components/ui/sticky-action-bar"

// Import tab components
import { GeneralInfoTab } from "@/components/item-master/general-info-tab"
import { SpecificationsTab } from "@/components/item-master/specifications-tab"
import { AttributesTab } from "@/components/item-master/attributes-tab"
import { MediaTab } from "@/components/item-master/media-tab"
import { ItemStatusBadge } from "@/components/item-master/item-status-badge"

export default function NewItemPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [status, setStatus] = useState<"Active" | "Inactive">("Inactive")
  const [activeTab, setActiveTab] = useState("general")

  const handleSaveDraft = () => {
    setStatus("Inactive")
    toast({
      title: "Item saved as inactive",
      description: "Your item has been saved as inactive.",
    })
    router.push("/inventory/item-master")
  }

  const handlePublish = () => {
    setStatus("Active")
    toast({
      title: "Item published",
      description: "Your item has been published and is now active.",
    })
    router.push("/inventory/item-master")
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Back button */}
      <Link
        href="/inventory/item-master"
        className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Item Master
      </Link>

      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight">Add New Item</h2>
          <p className="text-muted-foreground">Create a new item definition</p>
        </div>
        <div className="flex items-center gap-2">
          <ItemStatusBadge status={status} />
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Item Details</CardTitle>
              <CardDescription>Configure all aspects of your item</CardDescription>
            </div>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Info className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Complete all required fields before publishing</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="general" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-4 mb-8">
              <TabsTrigger value="general">General Info</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="attributes">Attributes</TabsTrigger>
              <TabsTrigger value="media">Media</TabsTrigger>
            </TabsList>
            <TabsContent value="general">
              <GeneralInfoTab />
            </TabsContent>
            <TabsContent value="specifications">
              <SpecificationsTab />
            </TabsContent>
            <TabsContent value="attributes">
              <AttributesTab />
            </TabsContent>
            <TabsContent value="media">
              <MediaTab />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <StickyActionBar className="flex justify-end gap-4 p-4 bg-background border-t">
        <Button variant="outline" onClick={() => router.push("/inventory/item-master")}>
          Cancel
        </Button>
        <Button variant="secondary" onClick={handleSaveDraft}>
          <Save className="mr-2 h-4 w-4" />
          Save as Inactive
        </Button>
        <Button onClick={handlePublish}>
          <Send className="mr-2 h-4 w-4" />
          Publish as Active
        </Button>
      </StickyActionBar>
    </div>
  )
}
