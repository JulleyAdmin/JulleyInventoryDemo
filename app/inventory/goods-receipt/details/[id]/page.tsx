"use client"

import { RouteGuard } from "@/lib/features/route-guard"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"

export default function GRDetailsPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <RouteGuard
      feature="goodsReceipt"
      fallbackMessage="Goods Receipt Notes feature is not available with your current subscription. Please enable it in Feature Management to access this functionality."
    >
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="items">Items</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <div>Overview Content</div>
        </TabsContent>
        <TabsContent value="items">
          <div>Items Content</div>
        </TabsContent>
        <TabsContent value="history">
          <div>History Content</div>
        </TabsContent>
      </Tabs>
    </RouteGuard>
  )
}
