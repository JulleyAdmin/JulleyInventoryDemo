"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, FilePlus, FileCheck, BarChart3, Users, TrendingUp, Clock } from "lucide-react"

const purchaseMetrics = [
  {
    title: "Pending PRs",
    value: "12",
    change: "+2 from yesterday",
    icon: <Clock className="h-6 w-6" />,
    color: "text-orange-600",
  },
  {
    title: "Total PRs This Month",
    value: "45",
    change: "+15% from last month",
    icon: <FileCheck className="h-6 w-6" />,
    color: "text-blue-600",
  },
  {
    title: "Total Value",
    value: "₹2,45,000",
    change: "+8% from last month",
    icon: <TrendingUp className="h-6 w-6" />,
    color: "text-green-600",
  },
  {
    title: "Avg Approval Time",
    value: "2.5 days",
    change: "-0.5 days from last month",
    icon: <BarChart3 className="h-6 w-6" />,
    color: "text-purple-600",
  },
]

const quickActions = [
  {
    title: "Create Purchase Requisition",
    description: "Start a new purchase requisition for your department",
    href: "/purchase-management/create-pr",
    icon: <FilePlus className="h-6 w-6" />,
    color: "bg-blue-500 hover:bg-blue-600",
  },
  {
    title: "Approve Purchase Requisitions", 
    description: "Review and approve pending purchase requisitions",
    href: "/purchase-management/approve-pr",
    icon: <FileCheck className="h-6 w-6" />,
    color: "bg-green-500 hover:bg-green-600",
  },
]

const recentPRs = [
  {
    id: "PR-2024-0042",
    title: "IT Equipment for New Hires",
    requester: "Alex Morgan",
    amount: 4599.97,
    status: "pending",
    date: "2024-04-15",
  },
  {
    id: "PR-2024-0039", 
    title: "Office Supplies Restock",
    requester: "Taylor Swift",
    amount: 1250.75,
    status: "approved",
    date: "2024-04-14",
  },
  {
    id: "PR-2024-0037",
    title: "Marketing Campaign Materials",
    requester: "Jamie Rodriguez", 
    amount: 8750.0,
    status: "pending",
    date: "2024-04-12",
  },
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case "pending":
      return <Badge variant="secondary" className="bg-orange-100 text-orange-700">Pending</Badge>
    case "approved":
      return <Badge variant="secondary" className="bg-green-100 text-green-700">Approved</Badge>
    case "rejected":
      return <Badge variant="secondary" className="bg-red-100 text-red-700">Rejected</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

export default function PurchaseManagementDashboard() {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <ShoppingCart className="h-8 w-8 text-blue-600" />
          <h1 className="text-3xl font-bold tracking-tight">Purchase Management</h1>
        </div>
        <p className="text-muted-foreground">
          Manage purchase requisitions, approvals, and procurement workflows
        </p>
      </div>

      {/* Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {purchaseMetrics.map((metric) => (
          <Card key={metric.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <div className={metric.color}>{metric.icon}</div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground">{metric.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common purchase management tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {quickActions.map((action) => (
              <div key={action.title} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-md text-white ${action.color}`}>
                    {action.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold">{action.title}</h3>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                  </div>
                </div>
                <Button asChild>
                  <Link href={action.href}>Go</Link>
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent PRs */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Purchase Requisitions</CardTitle>
            <CardDescription>Latest PR activity and status updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPRs.map((pr) => (
                <div key={pr.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{pr.id}</span>
                      {getStatusBadge(pr.status)}
                    </div>
                    <h4 className="font-medium">{pr.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {pr.requester} • ₹{pr.amount.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">{pr.date}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t">
              <Button variant="outline" className="w-full" asChild>
                <Link href="/purchase-management/approve-pr">View All PRs</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 