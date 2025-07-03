"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { FileText, Plus, Search } from "lucide-react"
import Link from "next/link"

export default function InvoiceManagementPage() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Invoice Management</h1>
          <p className="text-muted-foreground">Manage vendor invoices with PO/GRN linking and GST calculations</p>
        </div>
        <div className="flex gap-2">
          <Link href="/inventory/invoice-management/create">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Invoice
            </Button>
          </Link>
        </div>
      </div>

            <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-6">
          <Link href="/inventory/invoice-management/list" className="space-y-2">
            <FileText className="h-8 w-8 text-primary" />
            <h3 className="font-semibold text-lg">View Invoices</h3>
            <p className="text-sm text-muted-foreground">Browse and manage all vendor invoices</p>
          </Link>
        </Card>

        <Card className="p-6">
          <Link href="/inventory/invoice-management/create" className="space-y-2">
            <Plus className="h-8 w-8 text-primary" />
            <h3 className="font-semibold text-lg">Create Invoice</h3>
            <p className="text-sm text-muted-foreground">Add new vendor invoices with auto-linking and upload support</p>
          </Link>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Invoices</h2>
        <div className="text-center py-8 text-muted-foreground">
          <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>No recent invoices found</p>
          <Link href="/inventory/invoice-management/create">
            <Button variant="link" className="mt-2">
              Create your first invoice
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}