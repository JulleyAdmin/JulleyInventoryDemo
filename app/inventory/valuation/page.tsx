"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  BarChart3,
  ChevronDown,
  Clock,
  FileText,
  Grid3X3,
  HelpCircle,
  LayoutGrid,
  ListFilter,
  PieChart,
  Settings,
  Table2,
  ArrowUpDownIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from "lucide-react"
import { differenceInDays, parseISO } from "date-fns"
import { toast } from "@/components/ui/use-toast"
import React from "react"
import { useRouter } from "next/navigation"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { RouteGuard } from "@/lib/features/route-guard"
// Sample inventory data
const inventoryData = [
  {
    id: "INV001",
    itemCode: "ITEM-001",
    description: "Wireless Headphones",
    warehouse: "Main Warehouse",
    quantity: 150,
    value: 6898.5,
  },
  {
    id: "INV002",
    itemCode: "ITEM-002",
    description: "USB-C Cable",
    warehouse: "Main Warehouse",
    quantity: 500,
    value: 2995.0,
  },
  {
    id: "INV003",
    itemCode: "ITEM-003",
    description: "Wireless Mouse",
    warehouse: "Distribution Center",
    quantity: 200,
    value: 4500.0,
  },
  {
    id: "INV004",
    itemCode: "ITEM-004",
    description: "Laptop Stand",
    warehouse: "Distribution Center",
    quantity: 75,
    value: 2681.25,
  },
  {
    id: "INV005",
    itemCode: "ITEM-005",
    description: "Bluetooth Speaker",
    warehouse: "Main Warehouse",
    quantity: 100,
    value: 6500.0,
  },
]

// Sample data for inventory valuation
const inventoryValuationData = [
  {
    id: "INV001",
    itemCode: "ITEM-001",
    itemName: "Wireless Headphones",
    category: "Electronics",
    warehouse: "Main Warehouse",
    quantity: 150,
    uom: "EA",
    unitCostFIFO: 45.99,
    unitCostLIFO: 48.5,
    unitCostAvg: 47.25,
    unitCostStandard: 46.5,
    totalValueFIFO: 6898.5,
    totalValueLIFO: 7275.0,
    totalValueAvg: 7087.5,
    totalValueStandard: 6975.0,
    lastUpdated: "2023-11-15",
  },
  {
    id: "INV002",
    itemCode: "ITEM-002",
    itemName: "USB-C Cable",
    category: "Accessories",
    warehouse: "Main Warehouse",
    quantity: 500,
    uom: "EA",
    unitCostFIFO: 5.99,
    unitCostLIFO: 6.25,
    unitCostAvg: 6.1,
    unitCostStandard: 6.0,
    totalValueFIFO: 2995.0,
    totalValueLIFO: 3125.0,
    totalValueAvg: 3050.0,
    totalValueStandard: 3000.0,
    lastUpdated: "2023-11-14",
  },
  {
    id: "INV003",
    itemCode: "ITEM-003",
    itemName: "Wireless Mouse",
    category: "Electronics",
    warehouse: "Distribution Center",
    quantity: 200,
    uom: "EA",
    unitCostFIFO: 22.5,
    unitCostLIFO: 24.0,
    unitCostAvg: 23.25,
    unitCostStandard: 23.0,
    totalValueFIFO: 4500.0,
    totalValueLIFO: 4800.0,
    totalValueAvg: 4650.0,
    totalValueStandard: 4600.0,
    lastUpdated: "2023-11-13",
  },
  {
    id: "INV004",
    itemCode: "ITEM-004",
    itemName: "Laptop Stand",
    category: "Accessories",
    warehouse: "Distribution Center",
    quantity: 75,
    uom: "EA",
    unitCostFIFO: 35.75,
    unitCostLIFO: 37.5,
    unitCostAvg: 36.6,
    unitCostStandard: 36.0,
    totalValueFIFO: 2681.25,
    totalValueLIFO: 2812.5,
    totalValueAvg: 2745.0,
    totalValueStandard: 2700.0,
    lastUpdated: "2023-11-12",
  },
  {
    id: "INV005",
    itemCode: "ITEM-005",
    itemName: "Bluetooth Speaker",
    category: "Electronics",
    warehouse: "Main Warehouse",
    quantity: 100,
    uom: "EA",
    unitCostFIFO: 65.0,
    unitCostLIFO: 68.0,
    unitCostAvg: 66.5,
    unitCostStandard: 67.0,
    totalValueFIFO: 6500.0,
    totalValueLIFO: 6800.0,
    totalValueAvg: 6650.0,
    totalValueStandard: 6700.0,
    lastUpdated: "2023-11-11",
  },
  {
    id: "INV006",
    itemCode: "ITEM-006",
    itemName: "HDMI Cable",
    category: "Accessories",
    warehouse: "Distribution Center",
    quantity: 300,
    uom: "EA",
    unitCostFIFO: 8.25,
    unitCostLIFO: 8.75,
    unitCostAvg: 8.5,
    unitCostStandard: 8.5,
    totalValueFIFO: 2475.0,
    totalValueLIFO: 2625.0,
    totalValueAvg: 2550.0,
    totalValueStandard: 2550.0,
    lastUpdated: "2023-11-10",
  },
  {
    id: "INV007",
    itemCode: "ITEM-007",
    itemName: "Wireless Keyboard",
    category: "Electronics",
    warehouse: "Main Warehouse",
    quantity: 120,
    uom: "EA",
    unitCostFIFO: 55.5,
    unitCostLIFO: 58.0,
    unitCostAvg: 56.75,
    unitCostStandard: 57.0,
    totalValueFIFO: 6660.0,
    totalValueLIFO: 6960.0,
    totalValueAvg: 6810.0,
    totalValueStandard: 6840.0,
    lastUpdated: "2023-11-09",
  },
  {
    id: "INV008",
    itemCode: "ITEM-008",
    itemName: "Laptop Bag",
    category: "Accessories",
    warehouse: "Distribution Center",
    quantity: 50,
    uom: "EA",
    unitCostFIFO: 45.0,
    unitCostLIFO: 47.5,
    unitCostAvg: 46.25,
    unitCostStandard: 46.0,
    totalValueFIFO: 2250.0,
    totalValueLIFO: 2375.0,
    totalValueAvg: 2312.5,
    totalValueStandard: 2300.0,
    lastUpdated: "2023-11-08",
  },
]

// Detailed cost layer data with enhanced information
const costLayerData = [
  {
    layerId: "CL001",
    itemId: "ITEM-001",
    itemName: "Wireless Headphones",
    warehouseId: "WH001",
    warehouseName: "Main Warehouse",
    locationId: "LOC-A1-01",
    locationName: "Shelf A1-01",
    receivedDate: "2023-10-01",
    unitCost: 42.99,
    quantity: 50,
    remainingQuantity: 40,
    consumedQuantity: 10,
    uom: "EA",
    sourceDocType: "GRN",
    sourceDocId: "GRN-1001",
    batchNumber: "BT-2023-001",
    serialNumbers: ["SN10001", "SN10002", "SN10003"],
    expiryDate: "2025-10-01",
    status: "Active",
    creationSource: "Purchase",
    costingMethod: "FIFO",
    standardCost: 43.5,
    varianceAmount: -0.51,
    consumptionHistory: [
      {
        date: "2023-10-15",
        quantity: 5,
        documentType: "Sales Order",
        documentId: "SO-5001",
        costAtConsumption: 42.99,
      },
      {
        date: "2023-10-20",
        quantity: 5,
        documentType: "Transfer",
        documentId: "TR-2001",
        costAtConsumption: 42.99,
      },
    ],
  },
  {
    layerId: "CL002",
    itemId: "ITEM-001",
    itemName: "Wireless Headphones",
    warehouseId: "WH001",
    warehouseName: "Main Warehouse",
    locationId: "LOC-A1-02",
    locationName: "Shelf A1-02",
    receivedDate: "2023-11-05",
    unitCost: 47.49,
    quantity: 100,
    remainingQuantity: 100,
    consumedQuantity: 0,
    uom: "EA",
    sourceDocType: "GRN",
    sourceDocId: "GRN-1045",
    batchNumber: "BT-2023-045",
    serialNumbers: ["SN10050", "SN10051", "SN10052"],
    expiryDate: "2025-11-05",
    status: "Active",
    creationSource: "Purchase",
    costingMethod: "FIFO",
    standardCost: 43.5,
    varianceAmount: 3.99,
    consumptionHistory: [],
  },
  {
    layerId: "CL003",
    itemId: "ITEM-002",
    itemName: "USB-C Cable",
    warehouseId: "WH001",
    warehouseName: "Main Warehouse",
    locationId: "LOC-B2-03",
    locationName: "Shelf B2-03",
    receivedDate: "2023-09-15",
    unitCost: 5.75,
    quantity: 200,
    remainingQuantity: 150,
    consumedQuantity: 50,
    uom: "EA",
    sourceDocType: "GRN",
    sourceDocId: "GRN-1002",
    batchNumber: "BT-2023-002",
    serialNumbers: [],
    expiryDate: "2026-09-15",
    status: "Active",
    creationSource: "Purchase",
    costingMethod: "FIFO",
    standardCost: 6.0,
    varianceAmount: -0.25,
    consumptionHistory: [
      {
        date: "2023-09-25",
        quantity: 30,
        documentType: "Sales Order",
        documentId: "SO-5010",
        costAtConsumption: 5.75,
      },
      {
        date: "2023-10-05",
        quantity: 20,
        documentType: "Issue",
        documentId: "ISS-3001",
        costAtConsumption: 5.75,
      },
    ],
  },
  {
    layerId: "CL004",
    itemId: "ITEM-002",
    itemName: "USB-C Cable",
    warehouseId: "WH001",
    warehouseName: "Main Warehouse",
    locationId: "LOC-B2-04",
    locationName: "Shelf B2-04",
    receivedDate: "2023-10-20",
    unitCost: 6.15,
    quantity: 300,
    remainingQuantity: 300,
    consumedQuantity: 0,
    uom: "EA",
    sourceDocType: "GRN",
    sourceDocId: "GRN-1030",
    batchNumber: "BT-2023-030",
    serialNumbers: [],
    expiryDate: "2026-10-20",
    status: "Active",
    creationSource: "Purchase",
    costingMethod: "FIFO",
    standardCost: 6.0,
    varianceAmount: 0.15,
    consumptionHistory: [],
  },
  {
    layerId: "CL005",
    itemId: "ITEM-003",
    itemName: "Wireless Mouse",
    warehouseId: "WH002",
    warehouseName: "Distribution Center",
    locationId: "LOC-C3-01",
    locationName: "Shelf C3-01",
    receivedDate: "2023-09-10",
    unitCost: 21.0,
    quantity: 75,
    remainingQuantity: 50,
    consumedQuantity: 25,
    uom: "EA",
    sourceDocType: "GRN",
    sourceDocId: "GRN-1010",
    batchNumber: "BT-2023-010",
    serialNumbers: [],
    expiryDate: "2025-09-10",
    status: "Active",
    creationSource: "Purchase",
    costingMethod: "FIFO",
    standardCost: 23.0,
    varianceAmount: -2.0,
    consumptionHistory: [
      {
        date: "2023-09-20",
        quantity: 15,
        documentType: "Sales Order",
        documentId: "SO-5020",
        costAtConsumption: 21.0,
      },
      {
        date: "2023-10-10",
        quantity: 10,
        documentType: "Transfer",
        documentId: "TR-2010",
        costAtConsumption: 21.0,
      },
    ],
  },
  {
    layerId: "CL006",
    itemId: "ITEM-003",
    itemName: "Wireless Mouse",
    warehouseId: "WH002",
    warehouseName: "Distribution Center",
    locationId: "LOC-C3-02",
    locationName: "Shelf C3-02",
    receivedDate: "2023-10-25",
    unitCost: 23.25,
    quantity: 125,
    remainingQuantity: 125,
    consumedQuantity: 0,
    uom: "EA",
    sourceDocType: "GRN",
    sourceDocId: "GRN-1050",
    batchNumber: "BT-2023-050",
    serialNumbers: [],
    expiryDate: "2025-10-25",
    status: "Active",
    creationSource: "Purchase",
    costingMethod: "FIFO",
    standardCost: 23.0,
    varianceAmount: 0.25,
    consumptionHistory: [],
  },
  {
    layerId: "CL007",
    itemId: "ITEM-004",
    itemName: "Laptop Stand",
    warehouseId: "WH002",
    warehouseName: "Distribution Center",
    locationId: "LOC-D4-01",
    locationName: "Shelf D4-01",
    receivedDate: "2023-09-05",
    unitCost: 34.0,
    quantity: 30,
    remainingQuantity: 20,
    consumedQuantity: 10,
    uom: "EA",
    sourceDocType: "GRN",
    sourceDocId: "GRN-1015",
    batchNumber: "BT-2023-015",
    serialNumbers: [],
    expiryDate: "2026-09-05",
    status: "Active",
    creationSource: "Purchase",
    costingMethod: "FIFO",
    standardCost: 36.0,
    varianceAmount: -2.0,
    consumptionHistory: [
      {
        date: "2023-09-15",
        quantity: 10,
        documentType: "Sales Order",
        documentId: "SO-5030",
        costAtConsumption: 34.0,
      },
    ],
  },
  {
    layerId: "CL008",
    itemId: "ITEM-004",
    itemName: "Laptop Stand",
    warehouseId: "WH002",
    warehouseName: "Distribution Center",
    locationId: "LOC-D4-02",
    locationName: "Shelf D4-02",
    receivedDate: "2023-10-15",
    unitCost: 36.85,
    quantity: 45,
    remainingQuantity: 45,
    consumedQuantity: 0,
    uom: "EA",
    sourceDocType: "GRN",
    sourceDocId: "GRN-1055",
    batchNumber: "BT-2023-055",
    serialNumbers: [],
    expiryDate: "2026-10-15",
    status: "Active",
    creationSource: "Purchase",
    costingMethod: "FIFO",
    standardCost: 36.0,
    varianceAmount: 0.85,
    consumptionHistory: [],
  },
  {
    layerId: "CL009",
    itemId: "ITEM-005",
    itemName: "Bluetooth Speaker",
    warehouseId: "WH001",
    warehouseName: "Main Warehouse",
    locationId: "LOC-E5-01",
    locationName: "Shelf E5-01",
    receivedDate: "2023-09-20",
    unitCost: 62.0,
    quantity: 40,
    remainingQuantity: 25,
    consumedQuantity: 15,
    uom: "EA",
    sourceDocType: "GRN",
    sourceDocId: "GRN-1020",
    batchNumber: "BT-2023-020",
    serialNumbers: [],
    expiryDate: "2025-09-20",
    status: "Active",
    creationSource: "Purchase",
    costingMethod: "FIFO",
    standardCost: 67.0,
    varianceAmount: -5.0,
    consumptionHistory: [
      {
        date: "2023-10-01",
        quantity: 10,
        documentType: "Sales Order",
        documentId: "SO-5040",
        costAtConsumption: 62.0,
      },
      {
        date: "2023-10-10",
        quantity: 5,
        documentType: "Issue",
        documentId: "ISS-3010",
        costAtConsumption: 62.0,
      },
    ],
  },
  {
    layerId: "CL010",
    itemId: "ITEM-005",
    itemName: "Bluetooth Speaker",
    warehouseId: "WH001",
    warehouseName: "Main Warehouse",
    locationId: "LOC-E5-02",
    locationName: "Shelf E5-02",
    receivedDate: "2023-10-30",
    unitCost: 67.0,
    quantity: 60,
    remainingQuantity: 60,
    consumedQuantity: 0,
    uom: "EA",
    sourceDocType: "GRN",
    sourceDocId: "GRN-1060",
    batchNumber: "BT-2023-060",
    serialNumbers: [],
    expiryDate: "2025-10-30",
    status: "Active",
    creationSource: "Purchase",
    costingMethod: "FIFO",
    standardCost: 67.0,
    varianceAmount: 0.0,
    consumptionHistory: [],
  },
  {
    layerId: "CL011",
    itemId: "ITEM-006",
    itemName: "HDMI Cable",
    warehouseId: "WH002",
    warehouseName: "Distribution Center",
    locationId: "LOC-F6-01",
    locationName: "Shelf F6-01",
    receivedDate: "2023-09-25",
    unitCost: 8.0,
    quantity: 150,
    remainingQuantity: 100,
    consumedQuantity: 50,
    uom: "EA",
    sourceDocType: "GRN",
    sourceDocId: "GRN-1025",
    batchNumber: "BT-2023-025",
    serialNumbers: [],
    expiryDate: "2026-09-25",
    status: "Active",
    creationSource: "Purchase",
    costingMethod: "FIFO",
    standardCost: 8.5,
    varianceAmount: -0.5,
    consumptionHistory: [
      {
        date: "2023-10-05",
        quantity: 30,
        documentType: "Sales Order",
        documentId: "SO-5050",
        costAtConsumption: 8.0,
      },
      {
        date: "2023-10-15",
        quantity: 20,
        documentType: "Issue",
        documentId: "ISS-3020",
        costAtConsumption: 8.0,
      },
    ],
  },
  {
    layerId: "CL012",
    itemId: "ITEM-006",
    itemName: "HDMI Cable",
    warehouseId: "WH002",
    warehouseName: "Distribution Center",
    locationId: "LOC-F6-02",
    locationName: "Shelf F6-02",
    receivedDate: "2023-10-10",
    unitCost: 8.5,
    quantity: 150,
    remainingQuantity: 150,
    consumedQuantity: 0,
    uom: "EA",
    sourceDocType: "GRN",
    sourceDocId: "GRN-1065",
    batchNumber: "BT-2023-065",
    serialNumbers: [],
    expiryDate: "2026-10-10",
    status: "Active",
    creationSource: "Purchase",
    costingMethod: "FIFO",
    standardCost: 8.5,
    varianceAmount: 0.0,
    consumptionHistory: [],
  },
  {
    layerId: "CL013",
    itemId: "ITEM-007",
    itemName: "Wireless Keyboard",
    warehouseId: "WH001",
    warehouseName: "Main Warehouse",
    locationId: "LOC-G7-01",
    locationName: "Shelf G7-01",
    receivedDate: "2023-09-30",
    unitCost: 53.0,
    quantity: 50,
    remainingQuantity: 30,
    consumedQuantity: 20,
    uom: "EA",
    sourceDocType: "GRN",
    sourceDocId: "GRN-1030",
    batchNumber: "BT-2023-030",
    serialNumbers: [],
    expiryDate: "2025-09-30",
    status: "Active",
    creationSource: "Purchase",
    costingMethod: "FIFO",
    standardCost: 57.0,
    varianceAmount: -4.0,
    consumptionHistory: [
      {
        date: "2023-10-10",
        quantity: 20,
        documentType: "Sales Order",
        documentId: "SO-5060",
        costAtConsumption: 53.0,
      },
    ],
  },
  {
    layerId: "CL014",
    itemId: "ITEM-007",
    itemName: "Wireless Keyboard",
    warehouseId: "WH001",
    warehouseName: "Main Warehouse",
    locationId: "LOC-G7-02",
    locationName: "Shelf G7-02",
    receivedDate: "2023-10-05",
    unitCost: 57.25,
    quantity: 70,
    remainingQuantity: 70,
    consumedQuantity: 0,
    uom: "EA",
    sourceDocType: "GRN",
    sourceDocId: "GRN-1070",
    batchNumber: "BT-2023-070",
    serialNumbers: [],
    expiryDate: "2025-10-05",
    status: "Active",
    creationSource: "Purchase",
    costingMethod: "FIFO",
    standardCost: 57.0,
    varianceAmount: 0.25,
    consumptionHistory: [],
  },
  {
    layerId: "CL015",
    itemId: "ITEM-008",
    itemName: "Laptop Bag",
    warehouseId: "WH002",
    warehouseName: "Distribution Center",
    locationId: "LOC-H8-01",
    locationName: "Shelf H8-01",
    receivedDate: "2023-09-12",
    unitCost: 42.5,
    quantity: 20,
    remainingQuantity: 15,
    consumedQuantity: 5,
    uom: "EA",
    sourceDocType: "GRN",
    sourceDocId: "GRN-1035",
    batchNumber: "BT-2023-035",
    serialNumbers: [],
    expiryDate: "2026-09-12",
    status: "Active",
    creationSource: "Purchase",
    costingMethod: "FIFO",
    standardCost: 46.0,
    varianceAmount: -3.5,
    consumptionHistory: [
      {
        date: "2023-09-25",
        quantity: 5,
        documentType: "Sales Order",
        documentId: "SO-5070",
        costAtConsumption: 42.5,
      },
    ],
  },
  {
    layerId: "CL016",
    itemId: "ITEM-008",
    itemName: "Laptop Bag",
    warehouseId: "WH002",
    warehouseName: "Distribution Center",
    locationId: "LOC-H8-02",
    locationName: "Shelf H8-02",
    receivedDate: "2023-10-18",
    unitCost: 46.75,
    quantity: 30,
    remainingQuantity: 30,
    consumedQuantity: 0,
    uom: "EA",
    sourceDocType: "GRN",
    sourceDocId: "GRN-1075",
    batchNumber: "BT-2023-075",
    serialNumbers: [],
    expiryDate: "2026-10-18",
    status: "Active",
    creationSource: "Purchase",
    costingMethod: "FIFO",
    standardCost: 46.0,
    varianceAmount: 0.75,
    consumptionHistory: [],
  },
  // Additional layers from different sources
  {
    layerId: "CL017",
    itemId: "ITEM-001",
    itemName: "Wireless Headphones",
    warehouseId: "WH001",
    warehouseName: "Main Warehouse",
    locationId: "LOC-A1-03",
    locationName: "Shelf A1-03",
    receivedDate: "2023-10-10",
    unitCost: 44.5,
    quantity: 10,
    remainingQuantity: 10,
    consumedQuantity: 0,
    uom: "EA",
    sourceDocType: "Production",
    sourceDocId: "PROD-2001",
    batchNumber: "BT-2023-101",
    serialNumbers: ["SN10101", "SN10102"],
    expiryDate: "2025-10-10",
    status: "Active",
    creationSource: "Production",
    costingMethod: "FIFO",
    standardCost: 43.5,
    varianceAmount: 1.0,
    consumptionHistory: [],
  },
  {
    layerId: "CL018",
    itemId: "ITEM-003",
    itemName: "Wireless Mouse",
    warehouseId: "WH001",
    warehouseName: "Main Warehouse",
    locationId: "LOC-C3-03",
    locationName: "Shelf C3-03",
    receivedDate: "2023-10-15",
    unitCost: 22.75,
    quantity: 25,
    remainingQuantity: 25,
    consumedQuantity: 0,
    uom: "EA",
    sourceDocType: "Return",
    sourceDocId: "RET-3001",
    batchNumber: "BT-2023-201",
    serialNumbers: [],
    expiryDate: "2025-10-15",
    status: "Active",
    creationSource: "Return",
    costingMethod: "FIFO",
    standardCost: 23.0,
    varianceAmount: -0.25,
    consumptionHistory: [],
  },
  {
    layerId: "CL019",
    itemId: "ITEM-005",
    itemName: "Bluetooth Speaker",
    warehouseId: "WH002",
    warehouseName: "Distribution Center",
    locationId: "LOC-E5-03",
    locationName: "Shelf E5-03",
    receivedDate: "2023-09-25",
    unitCost: 65.5,
    quantity: 15,
    remainingQuantity: 15,
    consumedQuantity: 0,
    uom: "EA",
    sourceDocType: "Transfer",
    sourceDocId: "TR-4001",
    batchNumber: "BT-2023-301",
    serialNumbers: [],
    expiryDate: "2025-09-25",
    status: "Active",
    creationSource: "Transfer",
    costingMethod: "FIFO",
    standardCost: 67.0,
    varianceAmount: -1.5,
    consumptionHistory: [],
  },
]

// Add this after the other sample data arrays
// Sample data for inventory model
const inventoryModelData = [
  {
    itemCode: "ITEM-001",
    date: "2023-10-15",
    document: "GRN-1001",
    quantity: 50,
    unitCost: 42.99,
    remainingQuantity: 35,
  },
  {
    itemCode: "ITEM-001",
    date: "2023-11-05",
    document: "GRN-1045",
    quantity: 100,
    unitCost: 47.49,
    remainingQuantity: 100,
  },
  {
    itemCode: "ITEM-002",
    date: "2023-09-15",
    document: "GRN-1002",
    quantity: 200,
    unitCost: 5.75,
    remainingQuantity: 150,
  },
  {
    itemCode: "ITEM-002",
    date: "2023-10-20",
    document: "GRN-1030",
    quantity: 300,
    unitCost: 6.15,
    remainingQuantity: 300,
  },
  {
    itemCode: "ITEM-003",
    date: "2023-09-10",
    document: "GRN-1010",
    quantity: 75,
    unitCost: 21.0,
    remainingQuantity: 50,
  },
]

// Warehouse options
const warehouseOptions = ["All Warehouses", "Main Warehouse", "Distribution Center"]

// Item group options
const itemGroupOptions = ["All Categories", "Electronics", "Accessories"]

// Costing method options
const costingMethodOptions = ["FIFO", "LIFO", "Average", "Standard"]

// Location options
const locationOptions = [
  "All Locations",
  "Shelf A1-01",
  "Shelf A1-02",
  "Shelf A1-03",
  "Shelf B2-03",
  "Shelf B2-04",
  "Shelf C3-01",
  "Shelf C3-02",
  "Shelf C3-03",
  "Shelf D4-01",
  "Shelf D4-02",
  "Shelf E5-01",
  "Shelf E5-02",
  "Shelf E5-03",
  "Shelf F6-01",
  "Shelf F6-02",
  "Shelf G7-01",
  "Shelf G7-02",
  "Shelf H8-01",
  "Shelf H8-02",
]

// Source document types
const sourceDocTypes = ["All Types", "GRN", "Production", "Return", "Transfer", "Purchase Order", "Stock Adjustment"]

// Creation source options
const creationSourceOptions = ["All Sources", "Purchase", "Production", "Return", "Transfer"]

export default function InventoryValuationPage() {
  // Current Valuation View Options
  const [currentValuationView, setCurrentValuationView] = useState<"table" | "chart">("table")

  // Cost Layers View Options
  const [costLayersView, setCostLayersView] = useState<"table" | "timeline" | "heatmap" | "treemap">("table")

  // Revaluation View Options
  const [revaluationView, setRevaluationView] = useState<"table" | "batch" | "impact">("table")

  // Costing Method State
  const [costingMethod, setCostingMethod] = useState("FIFO")

  // Dialog States
  const [showHelpDialog, setShowHelpDialog] = useState(false)
  const [showSettingsDialog, setShowSettingsDialog] = useState(false)
  const router = useRouter()
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedWarehouse, setSelectedWarehouse] = useState("All Warehouses")
  const [selectedItemGroup, setSelectedItemGroup] = useState("All Categories")
  const [selectedCostingMethod, setSelectedCostingMethod] = useState("FIFO")
  const [valueRange, setValueRange] = useState([0, 10000])
  const [dateRange, setDateRange] = useState({ from: undefined, to: undefined })
  const [activeTab, setActiveTab] = useState("current-valuation")
  const [revaluationDialogOpen, setRevaluationDialogOpen] = useState(false)
  const [selectedItemForRevaluation, setSelectedItemForRevaluation] = useState<any>(null)
  const [newUnitCost, setNewUnitCost] = useState("")
  const [revaluationReason, setRevaluationReason] = useState("market-adjustment")
  const [revaluationRemarks, setRevaluationRemarks] = useState("")
  const [revaluationDate, setRevaluationDate] = useState<Date | undefined>(new Date())

  // Cost layer specific filters
  const [selectedLocation, setSelectedLocation] = useState("All Locations")
  const [selectedSourceDocType, setSelectedSourceDocType] = useState("All Types")
  const [selectedCreationSource, setSelectedCreationSource] = useState("All Sources")
  const [showOnlyActive, setShowOnlyActive] = useState(true)
  const [showOnlyNonZero, setShowOnlyNonZero] = useState(true)
  const [sortField, setSortField] = useState("receivedDate")
  const [sortDirection, setSortDirection] = useState("desc")
  const [showExpiringOnly, setShowExpiringOnly] = useState(false)
  const [expiryDaysThreshold, setExpiryDaysThreshold] = useState(90)

  // Drilldown state
  const [selectedItemForDrilldown, setSelectedItemForDrilldown] = useState<string | null>(null)
  const [drilldownDialogOpen, setDrilldownDialogOpen] = useState(false)

  // Consumption detail dialog
  const [consumptionDialogOpen, setConsumptionDialogOpen] = useState(false)
  const [selectedLayerForConsumption, setSelectedLayerForConsumption] = useState<any>(null)

  // Add after the other state declarations
  const [infoDialogOpen, setInfoDialogOpen] = useState(false)
  const [selectedLayerForInfo, setSelectedLayerForInfo] = useState<any>(null)
  const [activeInfoTab, setActiveInfoTab] = useState("cost-history")

  const [groupByField, setGroupByField] = useState<string | null>("none")
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({})
  const [costHistoryPopupOpen, setCostHistoryPopupOpen] = useState(false)
  const [costHistoryPopupPosition, setCostHistoryPopupPosition] = useState({ x: 0, y: 0 })
  const [selectedLayerForHistory, setSelectedLayerForHistory] = useState<any>(null)

  // Add after other state declarations:
  const [selectedAdjustmentMethod, setSelectedAdjustmentMethod] = useState<"percentage" | "fixed" | "market">("fixed")

  // Add after other state declarations:
  const [selectedItems, setSelectedItems] = useState<Record<string, boolean>>({
    INV001: true,
    INV002: true,
    INV003: true,
    INV004: false,
    INV005: false,
  })

  // Add after other state declarations:
  const [revaluationItemDialogOpen, setRevaluationItemDialogOpen] = useState(false)
  const [currentRevaluationItem, setCurrentRevaluationItem] = useState<any>(null)

  // Add a function to toggle group expansion
  // Add this function with the other handler functions:
  const toggleGroupExpansion = (groupKey: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupKey]: !prev[groupKey],
    }))
  }

  // Add a function to handle cost history popup
  // Add this function with the other handler functions:
  const handleCostHistoryPopup = (e: React.MouseEvent, layer: any) => {
    e.preventDefault()
    e.stopPropagation()
    const rect = e.currentTarget.getBoundingClientRect()
    setCostHistoryPopupPosition({
      x: rect.left + window.scrollX,
      y: rect.bottom + window.scrollY,
    })
    setSelectedLayerForHistory(layer)
    setCostHistoryPopupOpen(true)
  }

  // Add a function to close the cost history popup when clicking outside
  // Add this useEffect after the other state declarations:
  React.useEffect(() => {
    const handleClickOutside = () => {
      setCostHistoryPopupOpen(false)
    }

    if (costHistoryPopupOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [costHistoryPopupOpen])

  // Add this with other handler functions:
  const handleItemSelection = (itemId: string) => {
    setSelectedItems((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }))
  }

  // Add this with other handler functions:
  const handleApplyToSelected = () => {
    const selectedCount = Object.values(selectedItems).filter(Boolean).length
    toast({
      title: "Revaluation Applied",
      description: `Revaluation has been applied to ${selectedCount} selected items.`,
    })
  }

  // Add this with other handler functions:
  const handleAdjustmentMethodChange = (method: "percentage" | "fixed" | "market") => {
    setSelectedAdjustmentMethod(method)
  }

  // Add this with other handler functions:
  const openRevaluationDialog = (item: any) => {
    setCurrentRevaluationItem(item)
    setRevaluationItemDialogOpen(true)
  }

  // Filter data based on selected filters
  const filteredData = inventoryValuationData.filter((item) => {
    // Search query filter
    if (
      searchQuery &&
      !item.itemName.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !item.itemCode.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false
    }

    // Warehouse filter
    if (selectedWarehouse !== "All Warehouses" && item.warehouse !== selectedWarehouse) {
      return false
    }

    // Category filter
    if (selectedItemGroup !== "All Categories" && item.category !== selectedItemGroup) {
      return false
    }

    // Value range filter
    const totalValue =
      selectedCostingMethod === "FIFO"
        ? item.totalValueFIFO
        : selectedCostingMethod === "LIFO"
          ? item.totalValueLIFO
          : selectedCostingMethod === "Average"
            ? item.totalValueAvg
            : item.totalValueStandard

    if (totalValue < valueRange[0] || totalValue > valueRange[1]) {
      return false
    }

    // Date range filter
    if (dateRange.from && dateRange.to) {
      const itemDate = new Date(item.lastUpdated)
      if (itemDate < dateRange.from || itemDate > itemDate.to) {
        return false
      }
    }

    return true
  })

  // Filter cost layer data
  const filteredCostLayers = costLayerData.filter((layer) => {
    // Search query filter
    if (
      searchQuery &&
      !layer.itemName.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !layer.itemId.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !layer.layerId.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false
    }

    // Warehouse filter
    if (selectedWarehouse !== "All Warehouses" && layer.warehouseName !== selectedWarehouse) {
      return false
    }

    // Location filter
    if (selectedLocation !== "All Locations" && layer.locationName !== selectedLocation) {
      return false
    }

    // Source document type filter
    if (selectedSourceDocType !== "All Types" && layer.sourceDocType !== selectedSourceDocType) {
      return false
    }

    // Creation source filter
    if (selectedCreationSource !== "All Sources" && layer.creationSource !== selectedCreationSource) {
      return false
    }

    // Active status filter
    if (showOnlyActive && layer.status !== "Active") {
      return false
    }

    // Non-zero remaining quantity filter
    if (showOnlyNonZero && layer.remainingQuantity <= 0) {
      return false
    }

    // Expiry filter
    if (showExpiringOnly) {
      const expiryDate = new Date(layer.expiryDate)
      const today = new Date()
      const daysUntilExpiry = differenceInDays(expiryDate, today)
      if (daysUntilExpiry > expiryDaysThreshold) {
        return false
      }
    }

    // Date range filter
    if (dateRange.from && dateRange.to) {
      const layerDate = new Date(layer.receivedDate)
      if (layerDate < dateRange.from || layerDate > layerDate.to) {
        return false
      }
    }

    // Item drilldown filter
    if (selectedItemForDrilldown && layer.itemId !== selectedItemForDrilldown) {
      return false
    }

    return true
  })

  // Sort cost layers
  const sortedCostLayers = [...filteredCostLayers].sort((a, b) => {
    let comparison = 0

    if (sortField === "layerId") {
      comparison = a.layerId.localeCompare(b.layerId)
    } else if (sortField === "itemId") {
      comparison = a.itemId.localeCompare(b.itemId)
    } else if (sortField === "receivedDate") {
      comparison = new Date(a.receivedDate).getTime() - new Date(b.receivedDate).getTime()
    } else if (sortField === "unitCost") {
      comparison = a.unitCost - b.unitCost
    } else if (sortField === "quantity") {
      comparison = a.quantity - b.quantity
    } else if (sortField === "remainingQuantity") {
      comparison = a.remainingQuantity - b.remainingQuantity
    } else if (sortField === "expiryDate") {
      comparison = new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime()
    }

    return sortDirection === "asc" ? comparison : -comparison
  })

  // Calculate summary statistics based on selected costing method
  const totalInventoryValue = filteredData.reduce((sum, item) => {
    if (selectedCostingMethod === "FIFO") return sum + item.totalValueFIFO
    if (selectedCostingMethod === "LIFO") return sum + item.totalValueLIFO
    if (selectedCostingMethod === "Average") return sum + item.totalValueAvg
    return sum + item.totalValueStandard
  }, 0)

  const totalItems = filteredData.length

  const averageUnitCost =
    totalItems > 0
      ? filteredData.reduce((sum, item) => {
          if (selectedCostingMethod === "FIFO") return sum + item.unitCostFIFO
          if (selectedCostingMethod === "LIFO") return sum + item.unitCostLIFO
          if (selectedCostingMethod === "Average") return sum + item.unitCostAvg
          return sum + item.unitCostStandard
        }, 0) / totalItems
      : 0

  // Reset filters
  const resetFilters = () => {
    setSearchQuery("")
    setSelectedWarehouse("All Warehouses")
    setSelectedItemGroup("All Categories")
    setSelectedLocation("All Locations")
    setSelectedSourceDocType("All Types")
    setSelectedCreationSource("All Sources")
    setValueRange([0, 10000])
    setDateRange({ from: undefined, to: undefined })
    setShowOnlyActive(true)
    setShowOnlyNonZero(true)
    setShowExpiringOnly(false)
    setExpiryDaysThreshold(90)
  }

  // Handle revaluation
  const handleRevaluation = () => {
    toast({
      title: "Revaluation Submitted",
      description: `Revaluation for ${selectedItemForRevaluation?.itemName} has been submitted for approval.`,
    })
    setRevaluationDialogOpen(false)
    setSelectedItemForRevaluation(null)
    setNewUnitCost("")
    setRevaluationReason("market-adjustment")
    setRevaluationRemarks("")
  }

  // Handle export
  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Your export is being prepared and will download shortly.",
    })
  }

  // Handle sort
  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  // Render sort icon
  const renderSortIcon = (field: string) => {
    if (sortField !== field) {
      return <ArrowUpDownIcon className="ml-1 h-4 w-4" />
    }
    return sortDirection === "asc" ? (
      <ChevronUpIcon className="ml-1 h-4 w-4" />
    ) : (
      <ChevronDownIcon className="ml-1 h-4 w-4" />
    )
  }

  // Handle item drilldown
  const handleItemDrilldown = (itemId: string) => {
    setSelectedItemForDrilldown(itemId)
    setDrilldownDialogOpen(true)
  }

  // Handle consumption detail view
  const handleConsumptionDetail = (layer: any) => {
    setSelectedLayerForConsumption(layer)
    setConsumptionDialogOpen(true)
  }

  // Get days until expiry
  const getDaysUntilExpiry = (expiryDate: string) => {
    const expiry = parseISO(expiryDate)
    const today = new Date()
    return differenceInDays(expiry, today)
  }

  // Get expiry status
  const getExpiryStatus = (expiryDate: string) => {
    const daysUntilExpiry = getDaysUntilExpiry(expiryDate)

    if (daysUntilExpiry <= 0) {
      return { status: "Expired", variant: "destructive" }
    } else if (daysUntilExpiry <= 30) {
      return { status: "Critical", variant: "destructive" }
    } else if (daysUntilExpiry <= 90) {
      return { status: "Warning", variant: "warning" }
    } else {
      return { status: "Good", variant: "success" }
    }
  }

  return (
    <RouteGuard
      feature="valuationReports"
      fallbackMessage="Valuation Reports feature is not available with your current subscription. Please enable it in Feature Management to access this functionality."
    >
      <div className="container mx-auto p-4 space-y-4">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">Inventory Valuation</h1>
            <p className="text-muted-foreground mt-1">
              Track and manage inventory value using different costing methods
            </p>
          </div>
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                  <span>Method: {costingMethod}</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setCostingMethod("FIFO")}>FIFO</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCostingMethod("LIFO")}>LIFO</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCostingMethod("Weighted Average")}>
                  Weighted Average
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCostingMethod("Standard Cost")}>Standard Cost</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCostingMethod("Moving Average")}>Moving Average</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="outline" size="icon" onClick={() => setShowHelpDialog(true)}>
              <HelpCircle className="h-4 w-4" />
            </Button>

            <Button variant="outline" size="icon" onClick={() => setShowSettingsDialog(true)}>
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Inventory Value</CardTitle>
              <CardDescription>Based on {costingMethod}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$1,284,329.45</div>
              <p className="text-xs text-muted-foreground">+2.5% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Average Item Value</CardTitle>
              <CardDescription>Across all warehouses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$128.43</div>
              <p className="text-xs text-muted-foreground">-0.8% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Valuation Accuracy</CardTitle>
              <CardDescription>Based on recent counts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">98.7%</div>
              <p className="text-xs text-muted-foreground">+0.5% from last count</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="current" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="current">Current Valuation</TabsTrigger>
            <TabsTrigger value="layers">Cost Layers</TabsTrigger>
            <TabsTrigger value="revaluation">Revaluation</TabsTrigger>
          </TabsList>

          <TabsContent value="current" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Current Valuation</h2>
              <div className="flex items-center gap-2">
                <Button
                  variant={currentValuationView === "table" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentValuationView("table")}
                >
                  <Table2 className="h-4 w-4 mr-2" />
                  Table
                </Button>
                <Button
                  variant={currentValuationView === "chart" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentValuationView("chart")}
                >
                  <PieChart className="h-4 w-4 mr-2" />
                  Chart
                </Button>
              </div>
            </div>

            {currentValuationView === "table" ? (
              <Card>
                <CardContent className="p-0">
                  <div className="rounded-md border">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b bg-muted/50">
                          <th className="py-3 px-4 text-left">Item Code</th>
                          <th className="py-3 px-4 text-left">Description</th>
                          <th className="py-3 px-4 text-left">Warehouse</th>
                          <th className="py-3 px-4 text-right">Quantity</th>
                          <th className="py-3 px-4 text-right">Unit Cost</th>
                          <th className="py-3 px-4 text-right">Total Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        {inventoryData &&
                          inventoryData.slice(0, 5).map((item) => {
                            // Add null checks and default values
                            const quantity = item.quantity || 0
                            const value = item.value || 0
                            const unitCost = quantity > 0 ? value / quantity : 0

                            return (
                              <tr key={item.id} className="border-b">
                                <td className="py-3 px-4">{item.itemCode || "N/A"}</td>
                                <td className="py-3 px-4">{item.description || "N/A"}</td>
                                <td className="py-3 px-4">{item.warehouse || "N/A"}</td>
                                <td className="py-3 px-4 text-right">{quantity}</td>
                                <td className="py-3 px-4 text-right">${unitCost.toFixed(2)}</td>
                                <td className="py-3 px-4 text-right">${value.toFixed(2)}</td>
                              </tr>
                            )
                          })}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-8">
                    <h3 className="text-lg font-medium">Inventory Value by Category</h3>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                            <span>Electronics</span>
                          </div>
                          <span className="font-medium">$25,058.50</span>
                        </div>
                        <Progress value={68} className="h-2 bg-gray-100" />
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            <span>Accessories</span>
                          </div>
                          <span className="font-medium">$11,401.25</span>
                        </div>
                        <Progress value={32} className="h-2 bg-gray-100" />
                      </div>
                    </div>

                    <Separator />

                    <h3 className="text-lg font-medium">Inventory Value by Warehouse</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col items-center justify-center p-4 border rounded-lg">
                        <div className="w-24 h-24 rounded-full border-8 border-blue-500 flex items-center justify-center mb-2">
                          <span className="text-xl font-bold">65%</span>
                        </div>
                        <span className="text-sm font-medium">Main Warehouse</span>
                        <span className="text-sm text-muted-foreground">$23,058.50</span>
                      </div>
                      <div className="flex flex-col items-center justify-center p-4 border rounded-lg">
                        <div className="w-24 h-24 rounded-full border-8 border-green-500 flex items-center justify-center mb-2">
                          <span className="text-xl font-bold">35%</span>
                        </div>
                        <span className="text-sm font-medium">Distribution Center</span>
                        <span className="text-sm text-muted-foreground">$13,401.25</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="layers" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Cost Layers</h2>
              <div className="flex items-center gap-2">
                <Button
                  variant={costLayersView === "table" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCostLayersView("table")}
                >
                  <Table2 className="h-4 w-4 mr-2" />
                  Table
                </Button>
                <Button
                  variant={costLayersView === "timeline" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCostLayersView("timeline")}
                >
                  <Clock className="h-4 w-4 mr-2" />
                  Timeline
                </Button>
                <Button
                  variant={costLayersView === "heatmap" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCostLayersView("heatmap")}
                >
                  <Grid3X3 className="h-4 w-4 mr-2" />
                  Heatmap
                </Button>
                <Button
                  variant={costLayersView === "treemap" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCostLayersView("treemap")}
                >
                  <LayoutGrid className="h-4 w-4 mr-2" />
                  Treemap
                </Button>
              </div>
            </div>

            {costLayersView === "table" && (
              <Card>
                <CardContent className="p-0">
                  <div className="rounded-md border">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b bg-muted/50">
                          <th className="py-3 px-4 text-left">Item Code</th>
                          <th className="py-3 px-4 text-left">Layer Date</th>
                          <th className="py-3 px-4 text-left">Document</th>
                          <th className="py-3 px-4 text-right">Quantity</th>
                          <th className="py-3 px-4 text-right">Unit Cost</th>
                          <th className="py-3 px-4 text-right">Total Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        {inventoryModelData.slice(0, 5).map((item, index) => (
                          <tr key={index} className="border-b">
                            <td className="py-3 px-4">{item.itemCode}</td>
                            <td className="py-3 px-4">{item.date}</td>
                            <td className="py-3 px-4">{item.document}</td>
                            <td className="py-3 px-4 text-right">{item.quantity}</td>
                            <td className="py-3 px-4 text-right">${item.unitCost.toFixed(2)}</td>
                            <td className="py-3 px-4 text-right">${(item.quantity * item.unitCost).toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}

            {costLayersView === "timeline" && (
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium mb-4">Item-wise Cost Layer Timeline</h3>

                    <div className="border rounded-md p-4 bg-muted/10 mb-6">
                      <h4 className="font-medium mb-3">Search & Filter Items</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="text-sm font-medium block mb-1">Search Items</label>
                          <div className="relative">
                            <input
                              type="text"
                              placeholder="Search by item code or name..."
                              className="w-full pl-8 pr-3 py-2 text-sm border rounded-md"
                              onChange={(e) => setSearchQuery(e.target.value)}
                              value={searchQuery}
                            />
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-4 w-4 absolute left-2.5 top-2.5 text-gray-400"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                              />
                            </svg>
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium block mb-1">Item</label>
                          <select
                            className="w-full px-3 py-2 text-sm border rounded-md"
                            onChange={(e) =>
                              setSelectedItemForDrilldown(e.target.value === "all" ? null : e.target.value)
                            }
                            value={selectedItemForDrilldown || "all"}
                          >
                            <option value="all">All Items</option>
                            {Array.from(new Set(inventoryModelData.map((item) => item.itemCode))).map((code) => (
                              <option key={code} value={code}>
                                {code}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="text-sm font-medium block mb-1">Category</label>
                          <select
                            className="w-full px-3 py-2 text-sm border rounded-md"
                            onChange={(e) => setSelectedItemGroup(e.target.value)}
                            value={selectedItemGroup}
                          >
                            <option value="All Categories">All Categories</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Accessories">Accessories</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                        <div>
                          <label className="text-sm font-medium block mb-1">Warehouse</label>
                          <select
                            className="w-full px-3 py-2 text-sm border rounded-md"
                            onChange={(e) => setSelectedWarehouse(e.target.value)}
                            value={selectedWarehouse}
                          >
                            <option value="All Warehouses">All Warehouses</option>
                            <option value="Main Warehouse">Main Warehouse</option>
                            <option value="Distribution Center">Distribution Center</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-sm font-medium block mb-1">Sort By</label>
                          <select
                            className="w-full px-3 py-2 text-sm border rounded-md"
                            onChange={(e) => setSortField(e.target.value)}
                            value={sortField}
                          >
                            <option value="receivedDate">Date (Newest First)</option>
                            <option value="unitCost">Unit Cost</option>
                            <option value="quantity">Quantity</option>
                            <option value="remainingQuantity">Remaining Quantity</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-sm font-medium block mb-1">Items Per Page</label>
                          <select className="w-full px-3 py-2 text-sm border rounded-md">
                            <option value="3">3 Items</option>
                            <option value="5">5 Items</option>
                            <option value="10">10 Items</option>
                            <option value="all">Show All</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex justify-end mt-4">
                        <Button variant="outline" size="sm" className="mr-2" onClick={resetFilters}>
                          Reset Filters
                        </Button>
                        <Button size="sm">Apply Filters</Button>
                      </div>
                    </div>

                    <div className="mt-6 space-y-4">
                      {(selectedItemForDrilldown
                        ? Array.from(new Set(inventoryModelData.map((item) => item.itemCode))).filter(
                            (code) => code === selectedItemForDrilldown,
                          )
                        : Array.from(new Set(inventoryModelData.map((item) => item.itemCode)))
                      ).map((itemCode, itemIndex) => (
                        <div key={itemCode} className="border rounded-lg overflow-hidden">
                          <div
                            className="bg-muted/20 p-3 flex justify-between items-center cursor-pointer"
                            onClick={() => toggleGroupExpansion(itemCode)}
                          >
                            <h4 className="font-medium">{itemCode}</h4>
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-muted-foreground">
                                {inventoryModelData.filter((item) => item.itemCode === itemCode).length} layers
                              </span>
                              {expandedGroups[itemCode] ? (
                                <ChevronUpIcon className="h-4 w-4" />
                              ) : (
                                <ChevronDownIcon className="h-4 w-4" />
                              )}
                            </div>
                          </div>

                          {expandedGroups[itemCode] && (
                            <div className="p-4">
                              <div className="relative">
                                <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gray-200"></div>

                                <div className="space-y-4">
                                  {inventoryModelData
                                    .filter((item) => item.itemCode === itemCode)
                                    .map((item, index) => {
                                      // Find the warehouse for this item (in a real app, this would be part of the item data)
                                      const warehouse = index % 2 === 0 ? "Main Warehouse" : "Distribution Center"

                                      return (
                                        <div key={`${itemCode}-${index}`} className="relative pl-10">
                                          <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs">
                                            {index + 1}
                                          </div>
                                          <div className="bg-white p-4 rounded-lg border shadow-sm">
                                            <div className="flex justify-between items-start">
                                              <div>
                                                <p className="text-sm text-muted-foreground">{item.date}</p>
                                                <p className="text-xs font-medium mt-1 flex items-center">
                                                  <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-3 w-3 mr-1"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                  >
                                                    <path
                                                      strokeLinecap="round"
                                                      strokeLinejoin="round"
                                                      strokeWidth={2}
                                                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                                                    />
                                                  </svg>
                                                  {warehouse}
                                                </p>
                                              </div>
                                              <div className="text-right">
                                                <p className="font-medium">${item.unitCost.toFixed(2)}</p>
                                                <p className="text-sm">Qty: {item.quantity}</p>
                                              </div>
                                            </div>
                                            <div className="mt-2 text-sm">
                                              <span className="text-muted-foreground">Document: </span>
                                              <span>{item.document}</span>
                                            </div>
                                            <div className="mt-1 text-sm">
                                              <span className="text-muted-foreground">Remaining: </span>
                                              <span>{item.remainingQuantity} units</span>
                                            </div>
                                            <div className="mt-3 flex justify-end">
                                              <Button variant="outline" size="sm">
                                                View Details
                                              </Button>
                                            </div>
                                          </div>
                                        </div>
                                      )
                                    })}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center mt-6">
                      <Button variant="outline" size="sm" disabled>
                        Previous
                      </Button>
                      <div className="text-sm">Page 1 of 1</div>
                      <Button variant="outline" size="sm" disabled>
                        Next
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {costLayersView === "heatmap" && (
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <h3 className="text-lg font-medium">Cost Variance by Item × Warehouse</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr>
                            <th className="p-2 border bg-muted/50"></th>
                            <th className="p-2 border bg-muted/50">Main Warehouse</th>
                            <th className="p-2 border bg-muted/50">Distribution Center</th>
                          </tr>
                        </thead>
                        <tbody>
                          {["ITEM-001", "ITEM-002", "ITEM-003", "ITEM-004", "ITEM-005"].map((itemCode, index) => {
                            return (
                              <tr key={itemCode}>
                                <td className="p-2 border font-medium">{itemCode}</td>
                                {[0, 1].map((warehouse) => {
                                  // Generate a variance value based on item and warehouse
                                  const variance = Math.abs(Math.sin(index * 0.5) * 10 + warehouse * 2 - 5)
                                  const getColor = (value: number) => {
                                    if (value > 8) return "bg-red-500"
                                    if (value > 5) return "bg-orange-400"
                                    if (value > 3) return "bg-yellow-300"
                                    return "bg-green-300"
                                  }

                                  return (
                                    <td
                                      key={`${itemCode}-${warehouse}`}
                                      className={`p-2 border text-center ${getColor(variance)}`}
                                      title={`${itemCode} in ${warehouse === 0 ? "Main Warehouse" : "Distribution Center"}: ${variance.toFixed(1)}% variance`}
                                    >
                                      {variance.toFixed(1)}%
                                    </td>
                                  )
                                })}
                              </tr>
                            )
                          })}
                        </tbody>
                      </table>
                    </div>

                    <div className="pt-4">
                      <h4 className="text-sm font-medium mb-2">Legend</h4>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <div className="w-3 h-3 bg-green-300 rounded"></div>
                          <span className="text-xs">0-3%</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-3 h-3 bg-yellow-300 rounded"></div>
                          <span className="text-xs">3-5%</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-3 h-3 bg-orange-400 rounded"></div>
                          <span className="text-xs">5-8%</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-3 h-3 bg-red-500 rounded"></div>
                          <span className="text-xs">8%+</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {costLayersView === "treemap" && (
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <h3 className="text-lg font-medium">Inventory Value Distribution</h3>
                    <div className="grid grid-cols-12 gap-2 h-80">
                      <div
                        className="col-span-6 row-span-2 bg-blue-500 rounded-lg p-4 flex flex-col justify-between"
                        title="Electronics: $25,058.50 (68.6% of total inventory value)"
                      >
                        <div className="text-white font-medium">Electronics</div>
                        <div className="text-white text-xl font-bold">$25,058.50</div>
                      </div>
                      <div
                        className="col-span-6 row-span-1 bg-green-500 rounded-lg p-4 flex flex-col justify-between"
                        title="Accessories: $11,401.25 (31.4% of total inventory value)"
                      >
                        <div className="text-white font-medium">Accessories</div>
                        <div className="text-white text-xl font-bold">$11,401.25</div>
                      </div>
                      <div
                        className="col-span-3 row-span-1 bg-blue-400 rounded-lg p-2 flex flex-col justify-between"
                        title="Headphones: $6,898.50 (18.9% of total inventory value)"
                      >
                        <div className="text-white text-xs">Headphones</div>
                        <div className="text-white text-sm font-bold">$6,898.50</div>
                      </div>
                      <div
                        className="col-span-3 row-span-1 bg-green-400 rounded-lg p-2 flex flex-col justify-between"
                        title="Cables: $5,470.00 (15.0% of total inventory value)"
                      >
                        <div className="text-white text-xs">Cables</div>
                        <div className="text-white text-sm font-bold">$5,470.00</div>
                      </div>
                      <div
                        className="col-span-4 row-span-1 bg-blue-300 rounded-lg p-2 flex flex-col justify-between"
                        title="Speakers: $6,500.00 (17.8% of total inventory value)"
                      >
                        <div className="text-white text-xs">Speakers</div>
                        <div className="text-white text-sm font-bold">$6,500.00</div>
                      </div>
                      <div
                        className="col-span-2 row-span-1 bg-blue-300 rounded-lg p-2 flex flex-col justify-between"
                        title="Mice: $4,500.00 (12.3% of total inventory value)"
                      >
                        <div className="text-white text-xs">Mice</div>
                        <div className="text-white text-sm font-bold">$4,500.00</div>
                      </div>
                      <div
                        className="col-span-4 row-span-1 bg-green-300 rounded-lg p-2 flex flex-col justify-between"
                        title="Stands: $2,681.25 (7.4% of total inventory value)"
                      >
                        <div className="text-white text-xs">Stands</div>
                        <div className="text-white text-sm font-bold">$2,681.25</div>
                      </div>
                      <div
                        className="col-span-2 row-span-1 bg-blue-200 rounded-lg p-2 flex flex-col justify-between"
                        title="Keyboards: $6,660.00 (18.3% of total inventory value)"
                      >
                        <div className="text-white text-xs">Keyboards</div>
                        <div className="text-white text-sm font-bold">$6,660.00</div>
                      </div>
                    </div>

                    <div className="pt-2">
                      <p className="text-sm text-muted-foreground">
                        Box size represents the relative value of inventory. Hover over boxes to see details.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="revaluation" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Revaluation</h2>
              <div className="flex items-center gap-2">
                <Button
                  variant={revaluationView === "table" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setRevaluationView("table")}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Table
                </Button>
                <Button
                  variant={revaluationView === "batch" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setRevaluationView("batch")}
                >
                  <ListFilter className="h-4 w-4 mr-2" />
                  Batch
                </Button>
                <Button
                  variant={revaluationView === "impact" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setRevaluationView("impact")}
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Impact
                </Button>
              </div>
            </div>

            {revaluationView === "table" && (
              <Card>
                <CardContent className="p-0">
                  <div className="rounded-md border">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b bg-muted/50">
                          <th className="py-3 px-4 text-left">Item Code</th>
                          <th className="py-3 px-4 text-left">Description</th>
                          <th className="py-3 px-4 text-right">Current Cost</th>
                          <th className="py-3 px-4 text-right">New Cost</th>
                          <th className="py-3 px-4 text-right">Difference</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {inventoryData &&
                          inventoryData.slice(0, 5).map((item) => {
                            // Add null checks and default values
                            const quantity = item.quantity || 0
                            const value = item.value || 0
                            const unitCost = quantity > 0 ? value / quantity : 0
                            const newCost = unitCost * 1.05

                            return (
                              <tr key={item.id} className="border-b">
                                <td className="py-3 px-4">{item.itemCode || "N/A"}</td>
                                <td className="py-3 px-4">{item.description || "N/A"}</td>
                                <td className="py-3 px-4 text-right">${unitCost.toFixed(2)}</td>
                                <td className="py-3 px-4 text-right">${newCost.toFixed(2)}</td>
                                <td className="py-3 px-4 text-right text-green-600">+5.00%</td>
                                <td className="py-3 px-4 text-right">
                                  <Button variant="ghost" size="icon" onClick={() => openRevaluationDialog(item)}>
                                    <Settings className="h-4 w-4" />
                                  </Button>
                                </td>
                              </tr>
                            )
                          })}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}

            {revaluationView === "batch" && (
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-medium">Batch Revaluation</h3>
                      <Button size="sm" onClick={handleApplyToSelected}>
                        Apply to Selected
                      </Button>
                    </div>

                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Adjustment Method</label>
                          <div className="flex gap-2">
                            <Button
                              variant={selectedAdjustmentMethod === "percentage" ? "default" : "outline"}
                              size="sm"
                              className="flex-1"
                              onClick={() => handleAdjustmentMethodChange("percentage")}
                            >
                              Percentage
                            </Button>
                            <Button
                              variant={selectedAdjustmentMethod === "fixed" ? "default" : "outline"}
                              size="sm"
                              className="flex-1"
                              onClick={() => handleAdjustmentMethodChange("fixed")}
                            >
                              Fixed Amount
                            </Button>
                            <Button
                              variant={selectedAdjustmentMethod === "market" ? "default" : "outline"}
                              size="sm"
                              className="flex-1"
                              onClick={() => handleAdjustmentMethodChange("market")}
                            >
                              Market Value
                            </Button>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium">Adjustment Value</label>
                          <div className="flex gap-2">
                            <div className="relative flex-1">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2">$</span>
                              <input
                                type="text"
                                className="w-full pl-8 pr-4 py-2 border rounded-md"
                                placeholder="0.00"
                                value={newUnitCost || "2.50"}
                                onChange={(e) => setNewUnitCost(e.target.value)}
                              />
                            </div>
                            <Button variant="outline" size="sm">
                              Apply
                            </Button>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-md border">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b bg-muted/50">
                              <th className="py-3 px-4 text-left">
                                <div className="flex items-center">
                                  <input
                                    type="checkbox"
                                    className="mr-2"
                                    checked={Object.values(selectedItems).every(Boolean)}
                                    onChange={() => {
                                      const allSelected = Object.values(selectedItems).every(Boolean)
                                      const newSelectedState = !allSelected
                                      const updatedSelection = {}
                                      inventoryData.slice(0, 5).forEach((item) => {
                                        updatedSelection[item.id] = newSelectedState
                                      })
                                      setSelectedItems(updatedSelection)
                                    }}
                                  />
                                  Item Code
                                </div>
                              </th>
                              <th className="py-3 px-4 text-left">Description</th>
                              <th className="py-3 px-4 text-right">Current Cost</th>
                              <th className="py-3 px-4 text-right">New Cost</th>
                              <th className="py-3 px-4 text-right">Difference</th>
                            </tr>
                          </thead>
                          <tbody>
                            {inventoryData.slice(0, 5).map((item, index) => {
                              const quantity = item.quantity || 0
                              const value = item.value || 0
                              const unitCost = quantity > 0 ? value / quantity : 0
                              const newCost = unitCost + 2.5
                              const diffPercent = unitCost > 0 ? ((newCost - unitCost) / unitCost) * 100 : 0

                              return (
                                <tr key={item.id} className="border-b">
                                  <td className="py-3 px-4">
                                    <div className="flex items-center">
                                      <input
                                        type="checkbox"
                                        className="mr-2"
                                        checked={selectedItems[item.id] || false}
                                        onChange={() => handleItemSelection(item.id)}
                                      />
                                      {item.itemCode || "N/A"}
                                    </div>
                                  </td>
                                  <td className="py-3 px-4">{item.description || "N/A"}</td>
                                  <td className="py-3 px-4 text-right">${unitCost.toFixed(2)}</td>
                                  <td className="py-3 px-4 text-right">${newCost.toFixed(2)}</td>
                                  <td className="py-3 px-4 text-right text-green-600">
                                    +${(newCost - unitCost).toFixed(2)} ({diffPercent.toFixed(1)}%)
                                  </td>
                                </tr>
                              )
                            })}
                          </tbody>
                        </table>
                      </div>

                      <div className="bg-muted/20 p-4 rounded-lg">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-sm font-medium">Total Impact</p>
                            <p className="text-xs text-muted-foreground">3 items selected</p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-green-600">+$1,125.00</p>
                            <p className="text-xs text-muted-foreground">+5.2% overall</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {revaluationView === "impact" && (
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <h3 className="text-lg font-medium">Revaluation Impact Analysis</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="text-sm font-medium">Financial Impact</h4>
                        <div className="space-y-3">
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>Current Inventory Value</span>
                              <span className="font-medium">$36,459.75</span>
                            </div>
                            <Progress value={100} className="h-2 bg-gray-100" />
                          </div>

                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>Projected Value After Revaluation</span>
                              <span className="font-medium">$38,282.74</span>
                            </div>
                            <Progress value={105} className="h-2 bg-gray-100" />
                          </div>

                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>Net Change</span>
                              <span className="font-medium text-green-600">+$1,822.99</span>
                            </div>
                            <Progress value={5} className="h-2 bg-green-100 text-green-500" />
                          </div>
                        </div>

                        <div className="bg-muted/20 p-4 rounded-lg">
                          <h4 className="text-sm font-medium mb-2">Impact by Category</h4>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Electronics</span>
                              <span className="text-green-600">+$1,252.93</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Accessories</span>
                              <span className="text-green-600">+$570.06</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="text-sm font-medium">Accounting Impact</h4>
                        <div className="border rounded-lg divide-y">
                          <div className="p-3">
                            <div className="flex justify-between">
                              <span className="text-sm font-medium">Inventory Asset</span>
                              <span className="text-sm font-medium text-green-600">+$1,822.99</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">Debit to Inventory Asset account</p>
                          </div>

                          <div className="p-3">
                            <div className="flex justify-between">
                              <span className="text-sm font-medium">Inventory Adjustment</span>
                              <span className="text-sm font-medium text-green-600">+$1,822.99</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">Credit to Inventory Adjustment account</p>
                          </div>

                          <div className="p-3 bg-muted/10">
                            <div className="flex justify-between">
                              <span className="text-sm font-medium">Projected Tax Impact</span>
                              <span className="text-sm font-medium text-amber-600">+$455.75</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">Based on current tax rate of 25%</p>
                          </div>
                        </div>

                        <div className="bg-muted/20 p-4 rounded-lg">
                          <h4 className="text-sm font-medium mb-2">Approval Requirements</h4>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-green-500"></div>
                              <span className="text-sm">Finance Manager</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                              <span className="text-sm">Controller (if &gt; $5,000)</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                              <span className="text-sm">CFO (if &gt; $10,000)</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2">
                      <Button variant="outline">Save Analysis</Button>
                      <Button>Proceed to Approval</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>

        <Dialog open={showHelpDialog} onOpenChange={setShowHelpDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Inventory Valuation Help</DialogTitle>
              <DialogDescription>
                This page allows you to view and manage inventory valuation using different costing methods.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium">Costing Methods</h3>
                <p className="text-sm text-muted-foreground">
                  Choose between FIFO, LIFO, Weighted Average, Standard Cost, and Moving Average methods.
                </p>
              </div>
              <div>
                <h3 className="font-medium">Views</h3>
                <p className="text-sm text-muted-foreground">
                  - Current Valuation: View the current value of your inventory
                  <br />- Cost Layers: Examine the historical cost layers of your inventory
                  <br />- Revaluation: Adjust the value of your inventory items
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={showSettingsDialog} onOpenChange={setShowSettingsDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Valuation Settings</DialogTitle>
              <DialogDescription>Configure how inventory valuation is calculated and displayed.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Include Non-Stock Items</h3>
                  <p className="text-sm text-muted-foreground">Include non-stock items in valuation calculations</p>
                </div>
                <Button variant="outline" size="sm">
                  Enabled
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Display Precision</h3>
                  <p className="text-sm text-muted-foreground">Number of decimal places to display</p>
                </div>
                <Button variant="outline" size="sm">
                  2 Decimals
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Currency Display</h3>
                  <p className="text-sm text-muted-foreground">How currency values are displayed</p>
                </div>
                <Button variant="outline" size="sm">
                  USD ($)
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
        <Dialog open={revaluationItemDialogOpen} onOpenChange={setRevaluationItemDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Apply Revaluation</DialogTitle>
              <DialogDescription>
                {currentRevaluationItem && `Update cost for ${currentRevaluationItem.description || "this item"}`}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Current Cost</label>
                  <div className="mt-1 p-2 border rounded bg-muted/20">
                    {currentRevaluationItem &&
                      `$${(currentRevaluationItem.quantity > 0 ? currentRevaluationItem.value / currentRevaluationItem.quantity : 0).toFixed(2)}`}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">New Cost</label>
                  <div className="relative mt-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2">$</span>
                    <input
                      type="text"
                      className="w-full pl-8 pr-4 py-2 border rounded-md"
                      placeholder="0.00"
                      value={newUnitCost}
                      onChange={(e) => setNewUnitCost(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Reason for Revaluation</label>
                <select
                  className="w-full mt-1 p-2 border rounded-md"
                  value={revaluationReason}
                  onChange={(e) => setRevaluationReason(e.target.value)}
                >
                  <option value="market-adjustment">Market Price Adjustment</option>
                  <option value="correction">Data Correction</option>
                  <option value="policy-change">Policy Change</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">Remarks</label>
                <textarea
                  className="w-full mt-1 p-2 border rounded-md"
                  rows={3}
                  placeholder="Enter any additional notes..."
                  value={revaluationRemarks}
                  onChange={(e) => setRevaluationRemarks(e.target.value)}
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setRevaluationItemDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleRevaluation}>Apply Revaluation</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </RouteGuard>
  )
}
