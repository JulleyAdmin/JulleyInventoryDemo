"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Cell,
} from "recharts"
import { ArrowRight, DollarSign, Timer } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

// Sample data for aging buckets
const agingBucketData = [
  { name: "0-30d", value: 450000, count: 120 },
  { name: "31-60d", value: 320000, count: 85 },
  { name: "61-90d", value: 180000, count: 45 },
  { name: "91-180d", value: 120000, count: 30 },
  { name: "181-365d", value: 80000, count: 15 },
  { name: ">365d", value: 50000, count: 10 },
]

// Sample data for oldest SKUs
const oldestSkus = [
  { code: "SP001", name: "Bearing 6201", days: 412, value: 12000 },
  { code: "RM002", name: "Steel Rod", days: 385, value: 8500 },
  { code: "PK001", name: "Cardboard Box", days: 310, value: 6200 },
  { code: "FG001", name: "Electric Motor", days: 290, value: 15000 },
  { code: "CN001", name: "Lubricant Oil", days: 275, value: 4800 },
]

interface VisualSummaryProps {
  totalValue: number
  itemsOver90Days: number
}

export default function VisualSummary({ totalValue, itemsOver90Days }: VisualSummaryProps) {
  // Calculate colors based on age
  const getBarColor = (index: number) => {
    if (index <= 1) return "#4ade80" // Green for newer items
    if (index <= 2) return "#facc15" // Yellow for medium age
    if (index <= 3) return "#fb923c" // Orange for older items
    return "#f87171" // Red for oldest items
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="md:col-span-2">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">Inventory Value by Age</CardTitle>
          <CardDescription>Distribution of inventory value across aging buckets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={agingBucketData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" fontSize={12} />
                <YAxis tickFormatter={(value) => `₹${value / 1000}k`} fontSize={12} />
                <RechartsTooltip
                  formatter={(value: number) => [`₹${value.toLocaleString()}`, "Value"]}
                  labelFormatter={(label) => `Age: ${label}`}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {agingBucketData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getBarColor(index)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">Inventory Summary</CardTitle>
          <CardDescription>Key metrics at a glance</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <DollarSign className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Value</p>
              <p className="text-2xl font-bold">₹{totalValue.toLocaleString()}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500/10">
              <Timer className="h-6 w-6 text-orange-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Items {`>`} 90 Days</p>
              <p className="text-2xl font-bold">{itemsOver90Days}</p>
            </div>
          </div>

          <Button variant="outline" className="w-full" size="sm">
            View detailed metrics
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>

      <Card className="md:col-span-3">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">Top 5 Oldest SKUs</CardTitle>
          <CardDescription>Items with longest days in inventory</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item Code</TableHead>
                <TableHead>Item Name</TableHead>
                <TableHead className="text-right">Days in Stock</TableHead>
                <TableHead className="text-right">Value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {oldestSkus.map((item, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{item.code}</TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell className="text-right">{item.days}</TableCell>
                  <TableCell className="text-right">₹{item.value.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
