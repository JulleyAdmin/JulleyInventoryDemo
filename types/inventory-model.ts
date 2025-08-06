// Core Entities
export interface Product {
  product_id: string // UUID
  organization_id: string // UUID
  name: string
  sku: string
  hsn_code: string
  category_id: string // UUID (FK to ProductCategory)
  uom_id: string // UUID (FK to UnitOfMeasurement)
  is_serialized: boolean
  is_batch_tracked: boolean
  barcode: string
  reorder_point: number
  item_type: "Raw Material" | "Finished Good" | "Semi-Finished" | "Consumable" | "Asset" // Added item type
  status: "Active" | "Inactive"
  created_at: string // Timestamp
  updated_at: string // Timestamp
}

export interface ProductCategory {
  category_id: string // UUID
  organization_id: string // UUID
  name: string
  parent_category_id: string | null // UUID (Self-reference, nullable)
  status: "Active" | "Inactive"
}

export interface UnitOfMeasurement {
  uom_id: string // UUID
  organization_id: string // UUID
  name: string
  short_name: string
  conversion_factor: number // Decimal (for conversion to base unit)
  base_uom_id: string | null // UUID (FK to UnitOfMeasurement, nullable)
}

export interface Warehouse {
  warehouse_id: string // UUID
  organization_id: string // UUID
  name: string
  code: string
  status: "Active" | "Inactive"
}

export interface Location {
  location_id: string // UUID
  warehouse_id: string // UUID (FK to Warehouse)
  location_code: string
  status: "Active" | "Inactive"
}

export interface Inventory {
  inventory_id: string // UUID
  product_id: string // UUID (FK to Product)
  warehouse_id: string // UUID (FK to Warehouse)
  location_id: string // UUID (FK to Location)
  batch_id: string | null // UUID (FK to Batch, nullable)
  quantity_on_hand: number
  quantity_allocated: number
  quantity_intransit: number // Added intransit quantity
  channel_inventory: number // Added channel inventory
  quantity_returned: number // Return quantity
  quantity_received: number // Received quantity
  remarks: string | null // Remarks field
  last_stock_count_date: string | null // Date (nullable)
}

export interface Batch {
  batch_id: string // UUID
  product_id: string // UUID (FK to Product)
  batch_number: string
  manufactured_date: string // Date
  expiry_date: string // Date
  status: "Active" | "Expired"
}

export interface SerialNumber {
  serial_id: string // UUID
  product_id: string // UUID (FK to Product)
  batch_id: string | null // UUID (FK to Batch, nullable)
  serial_number: string
  warehouse_id: string // UUID (FK to Warehouse)
  location_id: string // UUID (FK to Location)
  status: "In Stock" | "Allocated" | "Sold" | "Returned"
}

// Transaction Entities
export interface StockMovement {
  movement_id: string // UUID
  reference_type: "GoodsReceipt" | "Issue" | "Return" | "Transfer" | "Adjustment"
  reference_id: string // UUID
  product_id: string // UUID (FK to Product)
  batch_id: string | null // UUID (FK to Batch, nullable)
  serial_id: string | null // UUID (FK to SerialNumber, nullable)
  from_warehouse_id: string | null // UUID (FK to Warehouse, nullable)
  from_location_id: string | null // UUID (FK to Location, nullable)
  to_warehouse_id: string // UUID (FK to Warehouse)
  to_location_id: string // UUID (FK to Location)
  quantity: number
  uom_id: string // UUID (FK to UnitOfMeasurement)
  movement_date: string // Timestamp
  created_by: string // UUID
  status: "Pending" | "Completed"
}

export interface GoodsReceipt {
  receipt_id: string // UUID
  organization_id: string // UUID
  receipt_number: string
  supplier_id: string // UUID
  receipt_date: string // Date
  warehouse_id: string // UUID (FK to Warehouse)
  notes: string
  status: "Pending" | "Completed" | "Cancelled"
  created_at: string // Timestamp
  created_by: string // UUID
}

export interface GoodsReceiptItem {
  receipt_item_id: string // UUID
  receipt_id: string // UUID (FK to GoodsReceipt)
  product_id: string // UUID (FK to Product)
  batch_id: string | null // UUID (FK to Batch, nullable)
  location_id: string // UUID (FK to Location)
  quantity_received: number
  expiry_date: string | null // Date (nullable)
  quality_status: "Passed" | "Failed"
}

// Barcode Implementation
export interface Barcode {
  barcode_id: string // UUID
  barcode_type: "EAN13" | "CODE128" | "QR"
  barcode_value: string
  entity_type: "Product" | "Batch" | "Serial" | "Location"
  entity_id: string // UUID
  generated_date: string // Timestamp
  printed_count: number
  status: "Active" | "Inactive"
}

// Stock Request Entities
export interface StockRequest {
  request_id: string // UUID
  organization_id: string // UUID
  request_number: string
  requested_by: string // UUID (User ID)
  requesting_department: string
  request_date: string // Date
  purpose: string
  notes: string | null
  status: "Draft" | "Submitted" | "Approved" | "Issued" | "Closed" | "Rejected"
  approved_by: string | null // UUID (User ID)
  approval_date: string | null // Date
  created_at: string // Timestamp
  updated_at: string // Timestamp
}

export interface StockRequestItem {
  request_item_id: string // UUID
  request_id: string // UUID (FK to StockRequest)
  product_id: string // UUID (FK to Product)
  quantity_requested: number
  quantity_approved: number | null
  quantity_issued: number | null
  uom_id: string // UUID (FK to UnitOfMeasurement)
  priority: "Low" | "Medium" | "High"
  notes: string | null
  status: "Pending" | "Approved" | "Partially Issued" | "Fully Issued" | "Rejected"
}

export interface StockRequestApproval {
  approval_id: string // UUID
  request_id: string // UUID (FK to StockRequest)
  approver_id: string // UUID
  approval_level: number
  action: "Approved" | "Rejected" | "Returned"
  comments: string | null
  action_date: string // Timestamp
}

export interface StockRequestIssueLink {
  link_id: string // UUID
  request_id: string // UUID (FK to StockRequest)
  issue_id: string // UUID (FK to StockIssue - assuming this exists)
  quantity_issued: number
  issue_date: string // Timestamp
  issued_by: string // UUID
}
