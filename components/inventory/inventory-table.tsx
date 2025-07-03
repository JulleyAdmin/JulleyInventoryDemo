"use client"

import { useState } from "react"
import {
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { ArrowUpDown, MoreHorizontal } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useToast } from "@/components/ui/use-toast"
import type { InventoryItem } from "@/types/inventory"
import { EditableCell } from "./editable-cell"
import { FeatureGuard } from "@/lib/features/feature-guard"

interface InventoryTableProps {
  data: InventoryItem[]
}

export function InventoryTable({ data }: InventoryTableProps) {
  const { toast } = useToast()
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = useState({})
  const [tableData, setTableData] = useState<InventoryItem[]>(data)

  // Update table data when props data changes
  if (JSON.stringify(data) !== JSON.stringify(tableData)) {
    setTableData(data)
  }

  const getStockStatus = (quantity: number, reorderThreshold: number) => {
    if (quantity === 0) return "Out of Stock"
    if (quantity <= reorderThreshold) return "Low Stock"
    return "In Stock"
  }

  const getStockStatusColor = (status: string) => {
    switch (status) {
      case "In Stock":
        return "bg-green-500/10 text-green-500 hover:bg-green-500/20"
      case "Low Stock":
        return "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20"
      case "Out of Stock":
        return "bg-red-500/10 text-red-500 hover:bg-red-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 hover:bg-gray-500/20"
    }
  }

  const handleCellEdit = (rowIndex: number, columnId: string, value: any) => {
    setTableData((prev) => {
      const newData = [...prev]
      newData[rowIndex] = {
        ...newData[rowIndex],
        [columnId]: value,
      }

      // Show toast notification
      toast({
        title: "Inventory Updated",
        description: `Updated ${columnId} for ${newData[rowIndex].name} to ${value}`,
      })

      return newData
    })
  }

  const columns: ColumnDef<InventoryItem>[] = [
    {
      accessorKey: "sku",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="p-0 font-medium"
        >
          SKU
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => <div className="font-medium">{row.getValue("sku")}</div>,
    },
    {
      accessorKey: "name",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="p-0 font-medium"
        >
          Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => <div>{row.getValue("name")}</div>,
    },
    {
      accessorKey: "category",
      header: "Category",
      cell: ({ row }) => <div>{row.getValue("category")}</div>,
    },
    {
      accessorKey: "warehouse",
      header: "Warehouse",
      cell: ({ row }) => <div>{row.getValue("warehouse")}</div>,
    },
    {
      accessorKey: "quantity",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="p-0 font-medium"
        >
          Quantity
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row, table, column, cell }) => (
        <EditableCell
          value={row.getValue("quantity")}
          row={row}
          column={column}
          table={table}
          onValueChange={(value) => handleCellEdit(row.index, "quantity", Number.parseInt(value))}
        />
      ),
    },
    {
      accessorKey: "reorderThreshold",
      header: "Reorder Threshold",
      cell: ({ row, table, column }) => (
        <EditableCell
          value={row.getValue("reorderThreshold")}
          row={row}
          column={column}
          table={table}
          onValueChange={(value) => handleCellEdit(row.index, "reorderThreshold", Number.parseInt(value))}
        />
      ),
    },
    {
      accessorKey: "safetyStock",
      header: "Safety Stock",
      cell: ({ row, table, column }) => (
        <EditableCell
          value={row.getValue("safetyStock")}
          row={row}
          column={column}
          table={table}
          onValueChange={(value) => handleCellEdit(row.index, "safetyStock", Number.parseInt(value))}
        />
      ),
    },
    {
      id: "status",
      header: "Status",
      cell: ({ row }) => {
        const quantity = row.getValue("quantity") as number
        const reorderThreshold = row.getValue("reorderThreshold") as number
        const status = getStockStatus(quantity, reorderThreshold)
        const colorClass = getStockStatusColor(status)

        return (
          <Badge variant="outline" className={colorClass}>
            {status}
          </Badge>
        )
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const item = row.original

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => navigator.clipboard.writeText(item.sku)}>Copy SKU</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>View details</DropdownMenuItem>
              <DropdownMenuItem>Edit item</DropdownMenuItem>
              <FeatureGuard feature="coreInventory">
                <DropdownMenuItem>Adjust stock</DropdownMenuItem>
              </FeatureGuard>
              <FeatureGuard feature="stockTransfers">
                <DropdownMenuItem>Transfer stock</DropdownMenuItem>
              </FeatureGuard>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  const table = useReactTable({
    data: tableData,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  })

  return (
    <div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="px-4 py-3">
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="px-4 py-2">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 p-4">
        <div className="flex-1 text-sm text-muted-foreground">
          {table.getFilteredRowModel().rows.length} of {data.length} item(s)
        </div>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button variant="outline" size="sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
