"use client"

import { useState } from "react"
import Link from "next/link"
import { Filter, Grid3X3, List, Plus, Search, SlidersHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ItemMasterTable } from "@/components/item-master/item-master-table"
import { ItemMasterGrid } from "@/components/item-master/item-master-grid"
import { ItemMasterFilters } from "@/components/item-master/item-master-filters"
import { ItemMasterGrouping } from "@/components/item-master/item-master-grouping"

export default function ItemMasterPage() {
  const [view, setView] = useState<"table" | "grid">("table")
  const [showFilters, setShowFilters] = useState(false)
  const [showGrouping, setShowGrouping] = useState(false)
  const [activeTab, setActiveTab] = useState("all")

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight">Item Master</h2>
          <p className="text-muted-foreground">Manage your item definitions and specifications</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => setShowFilters(!showFilters)}>
            <Filter className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => setShowGrouping(!showGrouping)}>
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => setView(view === "table" ? "grid" : "table")}>
            {view === "table" ? <Grid3X3 className="h-4 w-4" /> : <List className="h-4 w-4" />}
          </Button>
          <Button asChild>
            <Link href="/inventory/item-master/new">
              <Plus className="mr-2 h-4 w-4" />
              Add New Item
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {showFilters && (
          <div className="md:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Filters</CardTitle>
                <CardDescription>Filter items by attributes</CardDescription>
              </CardHeader>
              <CardContent>
                <ItemMasterFilters />
              </CardContent>
            </Card>
          </div>
        )}

        <div className={`${showFilters ? "md:col-span-3" : "md:col-span-4"}`}>
          {showGrouping && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Grouping</CardTitle>
                <CardDescription>Group items by attributes</CardDescription>
              </CardHeader>
              <CardContent>
                <ItemMasterGrouping />
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <CardTitle>Items</CardTitle>
                  <CardDescription>Manage your item definitions</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative w-full md:w-64">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input type="search" placeholder="Search items..." className="w-full pl-8" />
                  </div>
                  <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="hidden md:block">
                    <TabsList>
                      <TabsTrigger value="all">All</TabsTrigger>
                      <TabsTrigger value="active">Active</TabsTrigger>
                      <TabsTrigger value="inactive">Inactive</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {view === "table" ? <ItemMasterTable activeTab={activeTab} /> : <ItemMasterGrid activeTab={activeTab} />}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
