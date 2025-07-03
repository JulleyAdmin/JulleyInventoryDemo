import ExcelJS from "exceljs"
import { inventoryData, mrnData, issueData, returnData } from "@/data/inventory-data"
import { mockGRs, grnData } from "@/data/grn-data"
import { mockIssuedItems, departmentSummary, stockIssueData } from "@/data/stock-issue-data"
import { stockTransferData } from "@/data/stock-transfer-data"
import { warehouseData } from "@/data/warehouse-data"
import { vendorData, purchaseOrderData } from "@/data/grn-data"
import { mockItems } from "@/data/item-master-data"

// Native browser download function
function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export async function exportAllDataToExcel() {
  const workbook = new ExcelJS.Workbook()

  // Set workbook properties
  workbook.creator = "Inventory Management System"
  workbook.lastModifiedBy = "Export Utility"
  workbook.created = new Date()
  workbook.modified = new Date()

  // Add worksheets for each data type
  createItemMasterSheet(workbook)
  createInventorySheet(workbook)
  createWarehouseSheet(workbook)
  createWarehouseLocationsSheet(workbook)
  createGRListSheet(workbook)
  createGRNSheet(workbook)
  createGRNItemsSheet(workbook)
  createStockIssueListSheet(workbook)
  createStockIssueSheet(workbook)
  createStockIssueItemsSheet(workbook)
  createDepartmentSummarySheet(workbook)
  createStockTransferSheet(workbook)
  createStockTransferItemsSheet(workbook)
  createVendorSheet(workbook)
  createPurchaseOrderSheet(workbook)
  createMRNSheet(workbook)
  createIssueSheet(workbook)
  createReturnSheet(workbook)

  // Generate Excel file
  const buffer = await workbook.xlsx.writeBuffer()
  const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })
  downloadBlob(blob, "Inventory_Management_Complete_Data.xlsx")
}

export async function exportSelectedDataToExcel(selectedDataSets: Record<string, boolean>) {
  const workbook = new ExcelJS.Workbook()

  // Set workbook properties
  workbook.creator = "Inventory Management System"
  workbook.lastModifiedBy = "Export Utility"
  workbook.created = new Date()
  workbook.modified = new Date()

  // Add worksheets based on selection
  if (selectedDataSets.itemMaster) createItemMasterSheet(workbook)
  if (selectedDataSets.inventory) createInventorySheet(workbook)
  if (selectedDataSets.warehouses) createWarehouseSheet(workbook)
  if (selectedDataSets.warehouseLocations) createWarehouseLocationsSheet(workbook)
  if (selectedDataSets.grList) createGRListSheet(workbook)
  if (selectedDataSets.grn) createGRNSheet(workbook)
  if (selectedDataSets.grnItems) createGRNItemsSheet(workbook)
  if (selectedDataSets.stockIssueList) createStockIssueListSheet(workbook)
  if (selectedDataSets.stockIssue) createStockIssueSheet(workbook)
  if (selectedDataSets.stockIssueItems) createStockIssueItemsSheet(workbook)
  if (selectedDataSets.departmentSummary) createDepartmentSummarySheet(workbook)
  if (selectedDataSets.stockTransfer) createStockTransferSheet(workbook)
  if (selectedDataSets.stockTransferItems) createStockTransferItemsSheet(workbook)
  if (selectedDataSets.vendors) createVendorSheet(workbook)
  if (selectedDataSets.purchaseOrders) createPurchaseOrderSheet(workbook)
  if (selectedDataSets.mrn) createMRNSheet(workbook)
  if (selectedDataSets.issueTransactions) createIssueSheet(workbook)
  if (selectedDataSets.returnTransactions) createReturnSheet(workbook)

  // Generate Excel file
  const buffer = await workbook.xlsx.writeBuffer()
  const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })
  downloadBlob(blob, "Inventory_Management_Selected_Data.xlsx")
}

export async function exportDataToCSV(selectedDataSets: Record<string, boolean>) {
  const csvData: { [key: string]: string } = {}

  // Generate CSV for each selected dataset
  if (selectedDataSets.itemMaster) {
    csvData["item_master.csv"] = convertToCSV(mockItems, [
      "id",
      "sku",
      "name",
      "category",
      "manufacturer",
      "status",
      "itemType",
    ])
  }

  if (selectedDataSets.inventory) {
    csvData["inventory.csv"] = convertToCSV(inventoryData, [
      "itemCode",
      "itemName",
      "category",
      "uom",
      "openingQty",
      "receipts",
      "issues",
      "closingQty",
      "reorderLevel",
      "location",
    ])
  }

  if (selectedDataSets.warehouses) {
    csvData["warehouses.csv"] = convertToCSV(warehouseData, [
      "id",
      "name",
      "code",
      "type",
      "city",
      "state",
      "country",
      "contactPerson",
      "email",
      "phone",
      "status",
    ])
  }

  if (selectedDataSets.grList) {
    csvData["gr_list.csv"] = convertToCSV(mockGRs, [
      "id",
      "date",
      "vendor",
      "poNumber",
      "documentType",
      "items",
      "amount",
      "status",
    ])
  }

  if (selectedDataSets.grn) {
    csvData["grn.csv"] = convertToCSV(grnData, [
      "id",
      "grnNumber",
      "poReference",
      "vendor",
      "receiptDate",
      "warehouseName",
      "status",
      "totalAmount",
      "totalTax",
      "grandTotal",
    ])
  }

  // Create a zip-like structure by downloading multiple CSV files
  for (const [filename, content] of Object.entries(csvData)) {
    const blob = new Blob([content], { type: "text/csv;charset=utf-8;" })
    downloadBlob(blob, filename)
  }
}

export async function exportDataToJSON(selectedDataSets: Record<string, boolean>) {
  const jsonData: { [key: string]: any } = {}

  if (selectedDataSets.itemMaster) jsonData.itemMaster = mockItems
  if (selectedDataSets.inventory) jsonData.inventory = inventoryData
  if (selectedDataSets.warehouses) jsonData.warehouses = warehouseData
  if (selectedDataSets.warehouseLocations) {
    jsonData.warehouseLocations = warehouseData.flatMap((warehouse) =>
      warehouse.locations.map((location) => ({
        ...location,
        warehouseId: warehouse.id,
      })),
    )
  }
  if (selectedDataSets.grList) jsonData.grList = mockGRs
  if (selectedDataSets.grn) jsonData.grn = grnData
  if (selectedDataSets.grnItems) {
    jsonData.grnItems = grnData.flatMap((grn) =>
      grn.items.map((item) => ({
        ...item,
        grnId: grn.id,
      })),
    )
  }
  if (selectedDataSets.stockIssueList) jsonData.stockIssueList = mockIssuedItems
  if (selectedDataSets.stockIssue) jsonData.stockIssue = stockIssueData
  if (selectedDataSets.stockIssueItems) {
    jsonData.stockIssueItems = stockIssueData.flatMap((issue) =>
      issue.items.map((item) => ({
        ...item,
        issueId: issue.id,
      })),
    )
  }
  if (selectedDataSets.departmentSummary) jsonData.departmentSummary = departmentSummary
  if (selectedDataSets.stockTransfer) jsonData.stockTransfer = stockTransferData
  if (selectedDataSets.stockTransferItems) {
    jsonData.stockTransferItems = stockTransferData.flatMap((transfer) =>
      transfer.items.map((item) => ({
        ...item,
        transferId: transfer.id,
      })),
    )
  }
  if (selectedDataSets.vendors) jsonData.vendors = vendorData
  if (selectedDataSets.purchaseOrders) jsonData.purchaseOrders = purchaseOrderData
  if (selectedDataSets.mrn) jsonData.mrn = mrnData
  if (selectedDataSets.issueTransactions) jsonData.issueTransactions = issueData
  if (selectedDataSets.returnTransactions) jsonData.returnTransactions = returnData

  const jsonString = JSON.stringify(jsonData, null, 2)
  const blob = new Blob([jsonString], { type: "application/json" })
  downloadBlob(blob, "inventory_data.json")
}

// Helper function to convert data to CSV format
function convertToCSV(data: any[], headers: string[]): string {
  const csvHeaders = headers.join(",")
  const csvRows = data.map((row) =>
    headers
      .map((header) => {
        const value = row[header]
        // Escape commas and quotes in CSV
        if (typeof value === "string" && (value.includes(",") || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`
        }
        return value || ""
      })
      .join(","),
  )

  return [csvHeaders, ...csvRows].join("\n")
}

// Create GR List sheet - Exactly matching the UI fields
function createGRListSheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("GR List")

  sheet.columns = [
    { header: "GR Number", key: "id", width: 15 },
    { header: "Date", key: "date", width: 15 },
    { header: "Vendor", key: "vendor", width: 25 },
    { header: "PO Number", key: "poNumber", width: 15 },
    { header: "Type", key: "documentType", width: 15 },
    { header: "Items", key: "items", width: 12 },
    { header: "Amount", key: "amount", width: 15 },
    { header: "Status", key: "status", width: 12 },
  ]

  sheet.addRows(mockGRs)
  applyStyles(sheet)
}

// Create Stock Issue List sheet - Exactly matching the UI fields
function createStockIssueListSheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("Stock Issue List")

  sheet.columns = [
    { header: "Issue Number", key: "id", width: 15 },
    { header: "Date", key: "date", width: 15 },
    { header: "Department", key: "department", width: 20 },
    { header: "Location", key: "location", width: 25 },
    { header: "Items Count", key: "itemCount", width: 12 },
    { header: "Requested By", key: "requestedBy", width: 20 },
    { header: "Status", key: "status", width: 12 },
    { header: "Priority", key: "priority", width: 12 },
  ]

  sheet.addRows(mockIssuedItems)
  applyStyles(sheet)
}

// Create Department Summary sheet
function createDepartmentSummarySheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("Department Summary")

  sheet.columns = [
    { header: "Department", key: "department", width: 25 },
    { header: "Issues Count", key: "count", width: 15 },
    { header: "Total Quantity", key: "quantity", width: 15 },
    { header: "Value", key: "value", width: 15 },
  ]

  sheet.addRows(departmentSummary)
  applyStyles(sheet)
}

// Create Item Master sheet
function createItemMasterSheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("Item Master")

  sheet.columns = [
    { header: "Item ID", key: "id", width: 10 },
    { header: "SKU", key: "sku", width: 15 },
    { header: "Name", key: "name", width: 30 },
    { header: "Category", key: "category", width: 15 },
    { header: "Manufacturer", key: "manufacturer", width: 20 },
    { header: "Status", key: "status", width: 10 },
    { header: "Item Type", key: "itemType", width: 15 },
    { header: "Description", key: "description", width: 30 },
    { header: "Unit Cost", key: "unitCost", width: 12 },
    { header: "Selling Price", key: "sellingPrice", width: 12 },
    { header: "Min Stock", key: "minStock", width: 12 },
    { header: "Max Stock", key: "maxStock", width: 12 },
    { header: "Reorder Point", key: "reorderPoint", width: 12 },
    { header: "Lead Time", key: "leadTime", width: 12 },
  ]

  sheet.addRows(mockItems)
  applyStyles(sheet)
}

// Create Inventory sheet
function createInventorySheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("Current Inventory")

  sheet.columns = [
    { header: "Item Code", key: "itemCode", width: 15 },
    { header: "Item Name", key: "itemName", width: 30 },
    { header: "Category", key: "category", width: 15 },
    { header: "UOM", key: "uom", width: 8 },
    { header: "Opening Qty", key: "openingQty", width: 12 },
    { header: "Receipts", key: "receipts", width: 12 },
    { header: "Issues", key: "issues", width: 12 },
    { header: "Closing Qty", key: "closingQty", width: 12 },
    { header: "Reorder Level", key: "reorderLevel", width: 15 },
    { header: "Location", key: "location", width: 15 },
    { header: "Value", key: "value", width: 12 },
    { header: "Status", key: "status", width: 12 },
  ]

  sheet.addRows(inventoryData)
  applyStyles(sheet)
}

// Create Warehouse sheet
function createWarehouseSheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("Warehouses")

  sheet.columns = [
    { header: "Warehouse ID", key: "id", width: 15 },
    { header: "Name", key: "name", width: 25 },
    { header: "Code", key: "code", width: 10 },
    { header: "Type", key: "type", width: 15 },
    { header: "City", key: "city", width: 15 },
    { header: "State", key: "state", width: 15 },
    { header: "Country", key: "country", width: 15 },
    { header: "Contact Person", key: "contactPerson", width: 20 },
    { header: "Email", key: "email", width: 25 },
    { header: "Phone", key: "phone", width: 15 },
    { header: "Status", key: "status", width: 10 },
    { header: "Address", key: "address", width: 30 },
    { header: "Capacity", key: "capacity", width: 12 },
    { header: "Utilization", key: "utilization", width: 12 },
  ]

  sheet.addRows(warehouseData)
  applyStyles(sheet)
}

// Create Warehouse Locations sheet
function createWarehouseLocationsSheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("Warehouse Locations")

  sheet.columns = [
    { header: "Location ID", key: "id", width: 15 },
    { header: "Warehouse ID", key: "warehouseId", width: 15 },
    { header: "Code", key: "code", width: 12 },
    { header: "Name", key: "name", width: 25 },
    { header: "Type", key: "type", width: 12 },
    { header: "Capacity", key: "capacity", width: 12 },
    { header: "Occupancy", key: "occupancy", width: 12 },
    { header: "Status", key: "status", width: 10 },
    { header: "Zone", key: "zone", width: 12 },
    { header: "Aisle", key: "aisle", width: 12 },
    { header: "Rack", key: "rack", width: 12 },
    { header: "Bin", key: "bin", width: 12 },
  ]

  // Flatten warehouse locations
  const locations = warehouseData.flatMap((warehouse) =>
    warehouse.locations.map((location) => ({
      ...location,
      warehouseId: warehouse.id,
    })),
  )

  sheet.addRows(locations)
  applyStyles(sheet)
}

// Create GRN sheet
function createGRNSheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("Goods Receipt Notes")

  sheet.columns = [
    { header: "GRN ID", key: "id", width: 10 },
    { header: "GRN Number", key: "grnNumber", width: 15 },
    { header: "PO Reference", key: "poReference", width: 15 },
    { header: "Vendor", key: "vendor", width: 10 },
    { header: "Receipt Date", key: "receiptDate", width: 15 },
    { header: "Invoice Number", key: "invoiceNumber", width: 15 },
    { header: "Invoice Date", key: "invoiceDate", width: 15 },
    { header: "Delivery Note", key: "deliveryNoteNumber", width: 15 },
    { header: "Warehouse", key: "warehouseName", width: 25 },
    { header: "Received By", key: "receivedBy", width: 15 },
    { header: "Inspected By", key: "inspectedBy", width: 15 },
    { header: "Status", key: "status", width: 12 },
    { header: "Remarks", key: "remarks", width: 30 },
    { header: "Total Amount", key: "totalAmount", width: 15 },
    { header: "Total Tax", key: "totalTax", width: 15 },
    { header: "Grand Total", key: "grandTotal", width: 15 },
  ]

  sheet.addRows(grnData)
  applyStyles(sheet)
}

// Create GRN Items sheet
function createGRNItemsSheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("GRN Items")

  sheet.columns = [
    { header: "Item ID", key: "id", width: 10 },
    { header: "GRN ID", key: "grnId", width: 10 },
    { header: "Item Code", key: "itemCode", width: 15 },
    { header: "Item Name", key: "itemName", width: 30 },
    { header: "PO Quantity", key: "poQuantity", width: 12 },
    { header: "Received Qty", key: "receivedQuantity", width: 12 },
    { header: "Accepted Qty", key: "acceptedQuantity", width: 12 },
    { header: "Rejected Qty", key: "rejectedQuantity", width: 12 },
    { header: "UOM", key: "uom", width: 8 },
    { header: "Batch Number", key: "batchNumber", width: 20 },
    { header: "Expiry Date", key: "expiryDate", width: 15 },
    { header: "Rate", key: "rate", width: 12 },
    { header: "Tax Rate (%)", key: "taxRate", width: 12 },
    { header: "Tax Amount", key: "taxAmount", width: 12 },
    { header: "Total", key: "total", width: 15 },
    { header: "Remarks", key: "remarks", width: 30 },
    { header: "Location Code", key: "locationCode", width: 15 },
  ]

  // Flatten GRN items
  const items = grnData.flatMap((grn) =>
    grn.items.map((item) => ({
      ...item,
      grnId: grn.id,
    })),
  )

  sheet.addRows(items)
  applyStyles(sheet)
}

// Create Stock Issue sheet
function createStockIssueSheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("Stock Issues")

  sheet.columns = [
    { header: "Issue ID", key: "id", width: 10 },
    { header: "Issue Number", key: "issueNumber", width: 15 },
    { header: "Issue Date", key: "issueDate", width: 15 },
    { header: "Department", key: "department", width: 15 },
    { header: "Location", key: "location", width: 20 },
    { header: "Status", key: "status", width: 12 },
    { header: "Returnable", key: "isReturnable", width: 12 },
    { header: "Requested By", key: "requestedBy", width: 15 },
    { header: "Requested Date", key: "requestedDate", width: 15 },
    { header: "Approved By", key: "approvedBy", width: 15 },
    { header: "Approved Date", key: "approvedDate", width: 15 },
    { header: "Notes", key: "notes", width: 30 },
    { header: "Priority", key: "priority", width: 12 },
    { header: "Expected Return", key: "expectedReturn", width: 15 },
  ]

  sheet.addRows(stockIssueData)
  applyStyles(sheet)
}

// Create Stock Issue Items sheet
function createStockIssueItemsSheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("Stock Issue Items")

  sheet.columns = [
    { header: "Item ID", key: "id", width: 10 },
    { header: "Issue ID", key: "issueId", width: 10 },
    { header: "Item Code", key: "itemCode", width: 15 },
    { header: "Item Name", key: "itemName", width: 30 },
    { header: "Category", key: "category", width: 15 },
    { header: "Quantity", key: "quantity", width: 12 },
    { header: "Unit", key: "unit", width: 8 },
    { header: "Reason", key: "reason", width: 15 },
    { header: "Batch Number", key: "batchNumber", width: 20 },
    { header: "GRN Reference", key: "grnReference", width: 15 },
    { header: "Location Code", key: "locationCode", width: 15 },
    { header: "Notes", key: "notes", width: 30 },
    { header: "Value", key: "value", width: 12 },
    { header: "Status", key: "status", width: 12 },
  ]

  // Flatten Stock Issue items
  const items = stockIssueData.flatMap((issue) =>
    issue.items.map((item) => ({
      ...item,
      issueId: issue.id,
    })),
  )

  sheet.addRows(items)
  applyStyles(sheet)
}

// Create Stock Transfer sheet
function createStockTransferSheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("Stock Transfers")

  sheet.columns = [
    { header: "Transfer ID", key: "id", width: 10 },
    { header: "Transfer Number", key: "transferNumber", width: 15 },
    { header: "Transfer Date", key: "transferDate", width: 15 },
    { header: "Source Warehouse", key: "sourceWarehouseName", width: 25 },
    { header: "Destination Warehouse", key: "destinationWarehouseName", width: 25 },
    { header: "Status", key: "status", width: 12 },
    { header: "Returnable", key: "isReturnable", width: 12 },
    { header: "Requested By", key: "requestedBy", width: 15 },
    { header: "Requested Date", key: "requestedDate", width: 15 },
    { header: "Approved By", key: "approvedBy", width: 15 },
    { header: "Approved Date", key: "approvedDate", width: 15 },
    { header: "Notes", key: "notes", width: 30 },
    { header: "Priority", key: "priority", width: 12 },
    { header: "Items Count", key: "itemsCount", width: 12 },
    { header: "Total Value", key: "totalValue", width: 15 },
  ]

  // Add items count and total value
  const enhancedTransferData = stockTransferData.map((transfer) => ({
    ...transfer,
    itemsCount: transfer.items.length,
    totalValue: transfer.items.reduce((sum, item) => sum + (item.value || 0), 0),
  }))

  sheet.addRows(enhancedTransferData)
  applyStyles(sheet)
}

// Create Stock Transfer Items sheet
function createStockTransferItemsSheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("Stock Transfer Items")

  sheet.columns = [
    { header: "Item ID", key: "id", width: 10 },
    { header: "Transfer ID", key: "transferId", width: 10 },
    { header: "Item Code", key: "itemCode", width: 15 },
    { header: "Item Name", key: "itemName", width: 30 },
    { header: "Category", key: "category", width: 15 },
    { header: "Quantity", key: "quantity", width: 12 },
    { header: "Unit", key: "unit", width: 8 },
    { header: "Batch Number", key: "batchNumber", width: 20 },
    { header: "Source Location", key: "sourceLocationCode", width: 15 },
    { header: "Destination Location", key: "destinationLocationCode", width: 15 },
    { header: "Notes", key: "notes", width: 30 },
    { header: "Value", key: "value", width: 12 },
    { header: "Status", key: "status", width: 12 },
  ]

  // Flatten Stock Transfer items
  const items = stockTransferData.flatMap((transfer) =>
    transfer.items.map((item) => ({
      ...item,
      transferId: transfer.id,
    })),
  )

  sheet.addRows(items)
  applyStyles(sheet)
}

// Create Vendor sheet
function createVendorSheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("Vendors")

  sheet.columns = [
    { header: "Vendor ID", key: "id", width: 10 },
    { header: "Name", key: "name", width: 25 },
    { header: "Code", key: "code", width: 10 },
    { header: "Contact Person", key: "contactPerson", width: 20 },
    { header: "Email", key: "email", width: 25 },
    { header: "Phone", key: "phone", width: 15 },
    { header: "Address", key: "address", width: 30 },
    { header: "City", key: "city", width: 15 },
    { header: "State", key: "state", width: 15 },
    { header: "Country", key: "country", width: 15 },
    { header: "Pincode", key: "pincode", width: 10 },
    { header: "GST Number", key: "gstNumber", width: 20 },
    { header: "Status", key: "status", width: 10 },
  ]

  sheet.addRows(vendorData)
  applyStyles(sheet)
}

// Create Purchase Order sheet
function createPurchaseOrderSheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("Purchase Orders")

  sheet.columns = [
    { header: "PO ID", key: "id", width: 10 },
    { header: "PO Number", key: "poNumber", width: 15 },
    { header: "Vendor", key: "vendor", width: 10 },
    { header: "Date", key: "date", width: 15 },
    { header: "Expected Delivery", key: "expectedDelivery", width: 15 },
    { header: "Status", key: "status", width: 20 },
    { header: "Total Amount", key: "totalAmount", width: 15 },
    { header: "Currency", key: "currency", width: 10 },
    { header: "Payment Terms", key: "paymentTerms", width: 15 },
    { header: "Items Count", key: "itemsCount", width: 12 },
  ]

  // Add items count
  const enhancedPOData = purchaseOrderData.map((po) => ({
    ...po,
    itemsCount: po.items.length,
  }))

  sheet.addRows(enhancedPOData)
  applyStyles(sheet)
}

// Create MRN sheet
function createMRNSheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("Material Receipt Notes")

  sheet.columns = [
    { header: "Sl No", key: "slNo", width: 15 },
    { header: "Date", key: "date", width: 15 },
    { header: "Item Code", key: "itemCode", width: 15 },
    { header: "Item Name", key: "itemName", width: 30 },
    { header: "UOM", key: "uom", width: 8 },
    { header: "Quantity", key: "quantity", width: 12 },
    { header: "Remarks", key: "remarks", width: 30 },
    { header: "Received By", key: "receivedBy", width: 20 },
    { header: "Source", key: "source", width: 15 },
    { header: "Reference", key: "reference", width: 15 },
  ]

  sheet.addRows(mrnData)
  applyStyles(sheet)
}

// Create Issue sheet
function createIssueSheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("Issue Transactions")

  sheet.columns = [
    { header: "Sl No", key: "slNo", width: 15 },
    { header: "Date", key: "date", width: 15 },
    { header: "Item Code", key: "itemCode", width: 15 },
    { header: "Item Name", key: "itemName", width: 30 },
    { header: "UOM", key: "uom", width: 8 },
    { header: "Quantity", key: "quantity", width: 12 },
    { header: "Issued To", key: "issuedTo", width: 20 },
    { header: "Remarks", key: "remarks", width: 30 },
    { header: "Department", key: "department", width: 15 },
    { header: "Issue Number", key: "issueNumber", width: 15 },
    { header: "Value", key: "value", width: 12 },
  ]

  sheet.addRows(issueData)
  applyStyles(sheet)
}

// Create Return sheet
function createReturnSheet(workbook: ExcelJS.Workbook) {
  const sheet = workbook.addWorksheet("Return Transactions")

  sheet.columns = [
    { header: "Sl No", key: "slNo", width: 15 },
    { header: "Date", key: "date", width: 15 },
    { header: "Item Code", key: "itemCode", width: 15 },
    { header: "Item Name", key: "itemName", width: 30 },
    { header: "UOM", key: "uom", width: 8 },
    { header: "Quantity", key: "quantity", width: 12 },
    { header: "Returned By", key: "returnedBy", width: 20 },
    { header: "Remarks", key: "remarks", width: 30 },
    { header: "Department", key: "department", width: 15 },
    { header: "Original Issue", key: "originalIssue", width: 15 },
    { header: "Condition", key: "condition", width: 15 },
  ]

  sheet.addRows(returnData)
  applyStyles(sheet)
}

// Apply styles to worksheet
function applyStyles(sheet: ExcelJS.Worksheet) {
  // Style the header row
  sheet.getRow(1).font = { bold: true }
  sheet.getRow(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FFD3D3D3" }, // Light gray
  }

  // Add borders to all cells
  for (let i = 1; i <= sheet.rowCount; i++) {
    for (let j = 1; j <= sheet.columnCount; j++) {
      const cell = sheet.getCell(i, j)
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      }
    }
  }

  // Freeze the header row
  sheet.views = [{ state: "frozen", xSplit: 0, ySplit: 1, activeCell: "A2" }]
}
