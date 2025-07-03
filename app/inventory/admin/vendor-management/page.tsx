"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Users, UserCheck, ClipboardList, Tags } from "lucide-react"
import Link from "next/link"
import { VendorDirectory } from "@/components/vendor-management/vendor-directory"
import { VendorProfile } from "@/components/vendor-management/vendor-profile"
import { VendorApproval } from "@/components/vendor-management/vendor-approval"
import { VendorClassification } from "@/components/vendor-management/vendor-classification"

export default function VendorManagementPage() {
  const [activeTab, setActiveTab] = useState("directory")

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Vendor Management</h1>
          <p className="text-muted-foreground">
            Centralized vendor onboarding, approval workflows, and performance tracking
          </p>
        </div>
        <Link href="/inventory/admin/vendor-management/new">
          <Button size="lg">
            <Plus className="h-4 w-4 mr-2" />
            New Vendor
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Vendors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">247</div>
            <p className="text-xs text-muted-foreground">+12 from last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Vendors</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">198</div>
            <p className="text-xs text-muted-foreground">80.2% of total</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">Requires action</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tier A Vendors</CardTitle>
            <Tags className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45</div>
            <p className="text-xs text-muted-foreground">Premium partners</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="directory" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Directory
          </TabsTrigger>
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <UserCheck className="h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="approval" className="flex items-center gap-2">
            <ClipboardList className="h-4 w-4" />
            Approval
          </TabsTrigger>
          <TabsTrigger value="classification" className="flex items-center gap-2">
            <Tags className="h-4 w-4" />
            Classification
          </TabsTrigger>
        </TabsList>

        <TabsContent value="directory" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Vendor Directory</CardTitle>
              <CardDescription>
                Search, filter, and manage all vendors in your system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <VendorDirectory />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profile" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Vendor Profiles</CardTitle>
              <CardDescription>
                Detailed vendor information, performance metrics, and integration data
              </CardDescription>
            </CardHeader>
            <CardContent>
              <VendorProfile />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="approval" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Approval Workflow</CardTitle>
              <CardDescription>
                Multi-stage vendor approval process with timeline tracking
              </CardDescription>
            </CardHeader>
            <CardContent>
              <VendorApproval />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="classification" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Vendor Classification</CardTitle>
              <CardDescription>
                Categorize and tier vendors based on performance and business impact
              </CardDescription>
            </CardHeader>
            <CardContent>
              <VendorClassification />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
} 