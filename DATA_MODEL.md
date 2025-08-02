# JulleyOnline Data Model Documentation

## Overview
This document provides a comprehensive data model for the JulleyOnline inventory management system, categorized into Master Data, Meta Data, and Transaction Data.

## Data Model Categories

### 1. MASTER DATA
Master data represents core business entities that are relatively static and form the foundation of the system.

#### 1.1 Product Master
```typescript
Product {
  product_id: UUID
  organization_id: UUID
  name: string
  sku: string (unique)
  hsn_code: string
  category_id: UUID → ProductCategory
  uom_id: UUID → UnitOfMeasurement
  is_serialized: boolean
  is_batch_tracked: boolean
  barcode: string
  reorder_point: number
  item_type: "Raw Material" | "Finished Good" | "Semi-Finished" | "Consumable" | "Asset"
  status: "Active" | "Inactive"
  created_at: timestamp
  updated_at: timestamp
}
```

#### 1.2 Vendor/Supplier Master
```typescript
Vendor {
  vendor_id: UUID
  organization_id: UUID
  vendor_code: string (unique)
  name: string
  vendor_type: "Manufacturer" | "Distributor" | "Service Provider" | "Contractor"
  classification: "Critical" | "Non-Critical"
  tier: "A" | "B" | "C"
  gstin: string
  pan: string
  msme_number: string (nullable)
  
  // Contact Information
  primary_contact: string
  email: string
  phone: string
  website: string
  
  // Address
  address_line1: string
  address_line2: string
  city: string
  state: string
  country: string
  pincode: string
  
  // Commercial Terms
  payment_terms: string
  credit_limit: number
  credit_days: number
  
  // Status & Workflow
  status: "Active" | "Inactive" | "Pending Approval" | "Rejected"
  approval_status: "Pending" | "Approved" | "Rejected"
  
  // Performance Metrics
  fulfillment_rate: number
  quality_score: number
  on_time_delivery_rate: number
  
  created_at: timestamp
  updated_at: timestamp
}
```

#### 1.3 Warehouse Master
```typescript
Warehouse {
  warehouse_id: UUID
  organization_id: UUID
  name: string
  code: string (unique)
  warehouse_type: "Central" | "Regional" | "Transit"
  
  // Address
  address: string
  city: string
  state: string
  country: string
  pincode: string
  
  // Contact
  manager_name: string
  contact_number: string
  email: string
  
  // Capacity
  total_capacity: number
  utilized_capacity: number
  
  status: "Active" | "Inactive"
  created_at: timestamp
  updated_at: timestamp
}
```

#### 1.4 Location Master
```typescript
Location {
  location_id: UUID
  warehouse_id: UUID → Warehouse
  location_code: string (unique within warehouse)
  location_type: "Rack" | "Bin" | "Floor" | "Quarantine" | "Staging"
  
  // Physical Attributes
  aisle: string
  rack: string
  level: string
  position: string
  
  // Capacity
  max_weight: number
  max_volume: number
  
  status: "Active" | "Inactive"
  created_at: timestamp
  updated_at: timestamp
}
```

#### 1.5 User Master
```typescript
User {
  user_id: UUID
  organization_id: UUID
  employee_id: string
  username: string (unique)
  email: string
  first_name: string
  last_name: string
  
  // Role & Permissions
  role_id: UUID → Role
  department: string
  designation: string
  
  // Security
  password_hash: string
  last_login: timestamp
  is_locked: boolean
  
  // Contact
  mobile: string
  
  status: "Active" | "Inactive" | "Suspended"
  created_at: timestamp
  updated_at: timestamp
}
```

#### 1.6 Organization Master
```typescript
Organization {
  organization_id: UUID
  name: string
  code: string (unique)
  
  // Legal Information
  gstin: string
  pan: string
  registration_number: string
  
  // Address
  registered_address: string
  city: string
  state: string
  country: string
  pincode: string
  
  // Contact
  primary_contact: string
  email: string
  phone: string
  
  // Subscription
  subscription_plan: string
  subscription_start_date: date
  subscription_end_date: date
  
  status: "Active" | "Trial" | "Suspended" | "Inactive"
  created_at: timestamp
  updated_at: timestamp
}
```

### 2. META DATA
Meta data provides classification, configuration, and supporting information for the system.

#### 2.1 Product Category
```typescript
ProductCategory {
  category_id: UUID
  organization_id: UUID
  name: string
  parent_category_id: UUID (nullable, self-reference)
  category_code: string
  description: string
  
  // Hierarchy
  level: number
  path: string // e.g., "/Electronics/Computers/Laptops"
  
  status: "Active" | "Inactive"
  created_at: timestamp
  updated_at: timestamp
}
```

#### 2.2 Unit of Measurement
```typescript
UnitOfMeasurement {
  uom_id: UUID
  organization_id: UUID
  name: string
  short_name: string
  uom_type: "Weight" | "Volume" | "Length" | "Count" | "Area"
  
  // Conversion
  conversion_factor: decimal
  base_uom_id: UUID (nullable) → UnitOfMeasurement
  
  status: "Active" | "Inactive"
  created_at: timestamp
  updated_at: timestamp
}
```

#### 2.3 Batch Configuration
```typescript
Batch {
  batch_id: UUID
  product_id: UUID → Product
  batch_number: string (unique for product)
  
  // Dates
  manufactured_date: date
  expiry_date: date
  
  // Tracking
  supplier_batch_number: string
  grn_id: UUID → GoodsReceiptNote
  
  status: "Active" | "Expired" | "Recalled"
  created_at: timestamp
  updated_at: timestamp
}
```

#### 2.4 Serial Number Registry
```typescript
SerialNumber {
  serial_id: UUID
  product_id: UUID → Product
  batch_id: UUID (nullable) → Batch
  serial_number: string (unique for product)
  
  // Location
  warehouse_id: UUID → Warehouse
  location_id: UUID → Location
  
  // Tracking
  grn_id: UUID → GoodsReceiptNote
  warranty_expiry_date: date (nullable)
  
  status: "In Stock" | "Allocated" | "Sold" | "Returned" | "Defective"
  created_at: timestamp
  updated_at: timestamp
}
```

#### 2.5 Barcode Registry
```typescript
Barcode {
  barcode_id: UUID
  barcode_type: "EAN13" | "CODE128" | "QR" | "DataMatrix"
  barcode_value: string (unique)
  
  // Entity Mapping
  entity_type: "Product" | "Batch" | "Serial" | "Location" | "Package"
  entity_id: UUID
  
  // Usage Tracking
  generated_date: timestamp
  printed_count: number
  last_scanned_date: timestamp
  
  status: "Active" | "Inactive" | "Retired"
  created_at: timestamp
  updated_at: timestamp
}
```

#### 2.6 Approval Matrix
```typescript
ApprovalMatrix {
  matrix_id: UUID
  organization_id: UUID
  document_type: "PurchaseOrder" | "GoodsReceipt" | "StockTransfer" | "VendorApproval"
  
  // Conditions
  min_amount: decimal
  max_amount: decimal
  department: string (nullable)
  
  // Approvers
  level1_approver_role: UUID → Role
  level2_approver_role: UUID → Role (nullable)
  level3_approver_role: UUID → Role (nullable)
  
  auto_approve_below: decimal
  
  status: "Active" | "Inactive"
  created_at: timestamp
  updated_at: timestamp
}
```

#### 2.7 Policy Configuration
```typescript
PolicyConfiguration {
  policy_id: UUID
  organization_id: UUID
  policy_type: "Reorder" | "Quality" | "Return" | "Expiry" | "Cycle Count"
  policy_name: string
  
  // Rules (JSON)
  rules: {
    conditions: Array<Condition>
    actions: Array<Action>
    notifications: Array<NotificationRule>
  }
  
  priority: number
  
  status: "Active" | "Inactive"
  created_at: timestamp
  updated_at: timestamp
}
```

### 3. TRANSACTION DATA
Transaction data represents business operations and movements within the system.

#### 3.1 Purchase Order
```typescript
PurchaseOrder {
  po_id: UUID
  organization_id: UUID
  po_number: string (unique)
  vendor_id: UUID → Vendor
  
  // Dates
  po_date: date
  delivery_date: date
  
  // Financial
  currency: string
  subtotal: decimal
  tax_amount: decimal
  total_amount: decimal
  
  // Terms
  payment_terms: string
  delivery_terms: string
  
  // Status
  status: "Draft" | "Approved" | "Sent" | "Partial Receipt" | "Completed" | "Cancelled"
  approval_status: "Pending" | "Approved" | "Rejected"
  
  // References
  requisition_id: UUID (nullable)
  
  created_by: UUID → User
  created_at: timestamp
  updated_at: timestamp
}

PurchaseOrderItem {
  po_item_id: UUID
  po_id: UUID → PurchaseOrder
  product_id: UUID → Product
  
  // Quantities
  ordered_quantity: decimal
  received_quantity: decimal
  pending_quantity: decimal
  
  // Pricing
  unit_price: decimal
  discount_percent: decimal
  tax_percent: decimal
  line_total: decimal
  
  // Delivery
  expected_delivery_date: date
  
  status: "Open" | "Partial" | "Completed" | "Cancelled"
}
```

#### 3.2 Goods Receipt Note (GRN)
```typescript
GoodsReceiptNote {
  grn_id: UUID
  organization_id: UUID
  grn_number: string (unique)
  
  // References
  po_id: UUID → PurchaseOrder
  vendor_id: UUID → Vendor
  warehouse_id: UUID → Warehouse
  
  // Receipt Details
  receipt_date: date
  vehicle_number: string
  driver_name: string
  
  // Documents
  invoice_number: string
  invoice_date: date
  challan_number: string
  
  // Inspection
  inspection_status: "Pending" | "Passed" | "Failed" | "Partial"
  inspected_by: UUID → User (nullable)
  inspection_date: timestamp (nullable)
  
  status: "Draft" | "Completed" | "Cancelled"
  
  created_by: UUID → User
  created_at: timestamp
  updated_at: timestamp
}

GoodsReceiptItem {
  grn_item_id: UUID
  grn_id: UUID → GoodsReceiptNote
  po_item_id: UUID → PurchaseOrderItem
  product_id: UUID → Product
  
  // Quantities
  po_quantity: decimal
  received_quantity: decimal
  accepted_quantity: decimal
  rejected_quantity: decimal
  
  // Quality
  quality_status: "Passed" | "Failed" | "Conditional"
  rejection_reason: string (nullable)
  
  // Storage
  location_id: UUID → Location
  batch_id: UUID → Batch (nullable)
  
  // Expiry
  manufactured_date: date (nullable)
  expiry_date: date (nullable)
}
```

#### 3.3 Stock Movement
```typescript
StockMovement {
  movement_id: UUID
  reference_type: "GoodsReceipt" | "Issue" | "Return" | "Transfer" | "Adjustment" | "Production"
  reference_id: UUID
  
  // Product Details
  product_id: UUID → Product
  batch_id: UUID → Batch (nullable)
  serial_id: UUID → SerialNumber (nullable)
  
  // Movement Details
  from_warehouse_id: UUID → Warehouse (nullable)
  from_location_id: UUID → Location (nullable)
  to_warehouse_id: UUID → Warehouse
  to_location_id: UUID → Location
  
  // Quantities
  quantity: decimal
  uom_id: UUID → UnitOfMeasurement
  
  // Tracking
  movement_date: timestamp
  reason: string
  
  status: "Pending" | "In Transit" | "Completed" | "Cancelled"
  
  created_by: UUID → User
  created_at: timestamp
}
```

#### 3.4 Stock Issue
```typescript
StockIssue {
  issue_id: UUID
  organization_id: UUID
  issue_number: string (unique)
  
  // Request Details
  issue_type: "Production" | "Sales" | "Internal Use" | "Sample" | "Scrap"
  department: string
  cost_center: string
  
  // Dates
  request_date: date
  required_date: date
  issue_date: timestamp (nullable)
  
  // Approval
  requested_by: UUID → User
  approved_by: UUID → User (nullable)
  approval_status: "Pending" | "Approved" | "Rejected"
  
  // References
  work_order_number: string (nullable)
  project_code: string (nullable)
  
  status: "Draft" | "Approved" | "Partial" | "Completed" | "Cancelled"
  
  created_at: timestamp
  updated_at: timestamp
}

StockIssueItem {
  issue_item_id: UUID
  issue_id: UUID → StockIssue
  product_id: UUID → Product
  
  // Quantities
  requested_quantity: decimal
  approved_quantity: decimal
  issued_quantity: decimal
  
  // Source
  warehouse_id: UUID → Warehouse
  location_id: UUID → Location
  batch_id: UUID → Batch (nullable)
  
  // Tracking
  is_returnable: boolean
  return_by_date: date (nullable)
  
  status: "Pending" | "Partial" | "Completed" | "Cancelled"
}
```

#### 3.5 Stock Transfer
```typescript
StockTransfer {
  transfer_id: UUID
  organization_id: UUID
  transfer_number: string (unique)
  
  // Transfer Details
  transfer_type: "Inter-Warehouse" | "Inter-Location" | "Transit"
  from_warehouse_id: UUID → Warehouse
  to_warehouse_id: UUID → Warehouse
  
  // Dates
  request_date: date
  expected_date: date
  transfer_date: timestamp (nullable)
  received_date: timestamp (nullable)
  
  // Transport
  transport_mode: "Company Vehicle" | "Third Party" | "Courier"
  vehicle_number: string (nullable)
  driver_name: string (nullable)
  transporter_name: string (nullable)
  
  // Approval
  requested_by: UUID → User
  approved_by: UUID → User (nullable)
  received_by: UUID → User (nullable)
  
  status: "Draft" | "Approved" | "In Transit" | "Received" | "Completed" | "Cancelled"
  
  created_at: timestamp
  updated_at: timestamp
}

StockTransferItem {
  transfer_item_id: UUID
  transfer_id: UUID → StockTransfer
  product_id: UUID → Product
  
  // Quantities
  requested_quantity: decimal
  approved_quantity: decimal
  transferred_quantity: decimal
  received_quantity: decimal
  
  // Locations
  from_location_id: UUID → Location
  to_location_id: UUID → Location
  batch_id: UUID → Batch (nullable)
  
  // Tracking
  shortage_quantity: decimal
  damage_quantity: decimal
  
  status: "Pending" | "In Transit" | "Received" | "Completed"
}
```

#### 3.6 Invoice
```typescript
Invoice {
  invoice_id: UUID
  organization_id: UUID
  invoice_number: string (unique)
  invoice_date: date
  
  // Vendor Details
  vendor_id: UUID → Vendor
  vendor_invoice_number: string
  
  // References
  po_reference: UUID → PurchaseOrder (nullable)
  grn_reference: UUID → GoodsReceiptNote (nullable)
  
  // Financial Details
  currency: string
  exchange_rate: decimal
  subtotal_amount: decimal
  handling_charges: decimal
  other_charges: decimal
  discount_amount: decimal
  
  // Tax Details
  gst_type: "IGST" | "CGST+SGST" | "Exempt"
  place_of_supply: string
  tax_amount: decimal
  total_amount: decimal
  
  // Payment
  payment_terms: string
  due_date: date
  payment_status: "Pending" | "Partial" | "Paid" | "Overdue"
  
  status: "Draft" | "Finalized" | "Cancelled"
  
  created_by: UUID → User
  created_at: timestamp
  updated_at: timestamp
}

InvoiceItem {
  invoice_item_id: UUID
  invoice_id: UUID → Invoice
  product_id: UUID → Product
  
  // Details
  description: string
  hsn_code: string
  
  // Quantities & Pricing
  quantity: decimal
  unit: string
  unit_price: decimal
  
  // Discounts
  discount_percent: decimal
  discount_amount: decimal
  taxable_amount: decimal
  
  // Tax Breakdown
  tax_rate: decimal
  cgst_rate: decimal
  cgst_amount: decimal
  sgst_rate: decimal
  sgst_amount: decimal
  igst_rate: decimal
  igst_amount: decimal
  
  // Totals
  subtotal: decimal
  total_amount: decimal
  
  // References
  po_item_id: UUID → PurchaseOrderItem (nullable)
  grn_item_id: UUID → GoodsReceiptItem (nullable)
}
```

#### 3.7 Gate Management
```typescript
GateInwardEntry {
  entry_id: UUID
  organization_id: UUID
  entry_number: string (unique)
  
  // Entry Details
  entry_date: timestamp
  gate_id: UUID → GateLocation
  guard_id: UUID → Guard
  
  // Vehicle Details
  vehicle_type: "Truck" | "Tempo" | "Two Wheeler" | "Four Wheeler"
  vehicle_number: string
  driver_name: string
  driver_contact: string
  
  // Material Details
  material_type: "Raw Material" | "Finished Goods" | "Consumables" | "Assets" | "Documents"
  expected_material: string
  from_location: string
  
  // References
  po_reference: string (nullable)
  invoice_number: string (nullable)
  
  // Verification
  security_check_status: "Pending" | "Passed" | "Failed"
  weighbridge_weight: decimal (nullable)
  
  // AI Verification
  ai_verification_status: "Pending" | "Verified" | "Manual Review"
  ai_confidence_score: decimal
  
  status: "Active" | "Completed"
  exit_time: timestamp (nullable)
  
  created_at: timestamp
  updated_at: timestamp
}

GateOutwardEntry {
  entry_id: UUID
  organization_id: UUID
  entry_number: string (unique)
  
  // Entry Details
  entry_date: timestamp
  gate_id: UUID → GateLocation
  guard_id: UUID → Guard
  
  // Vehicle Details
  vehicle_number: string
  driver_name: string
  driver_contact: string
  
  // Shipment Details
  shipment_type: "Sales" | "Transfer" | "Return to Vendor" | "Scrap"
  destination: string
  
  // References
  invoice_reference: string (nullable)
  transfer_reference: UUID → StockTransfer (nullable)
  
  // Approval
  approved_by: UUID → User
  approval_status: "Pending" | "Approved" | "Rejected"
  
  status: "Active" | "Completed"
  exit_time: timestamp (nullable)
  
  created_at: timestamp
  updated_at: timestamp
}
```

#### 3.8 Inventory Count
```typescript
InventoryCount {
  count_id: UUID
  organization_id: UUID
  count_number: string (unique)
  
  // Count Details
  count_type: "Cycle Count" | "Annual Count" | "Spot Check"
  warehouse_id: UUID → Warehouse
  
  // Scope
  scope: "Full Warehouse" | "Category" | "Location" | "Product"
  category_ids: Array<UUID> (nullable)
  location_ids: Array<UUID> (nullable)
  product_ids: Array<UUID> (nullable)
  
  // Schedule
  scheduled_date: date
  start_date: timestamp (nullable)
  end_date: timestamp (nullable)
  
  // Team
  count_team_lead: UUID → User
  count_team_members: Array<UUID → User>
  
  status: "Scheduled" | "In Progress" | "Completed" | "Approved" | "Cancelled"
  
  created_by: UUID → User
  created_at: timestamp
  updated_at: timestamp
}

InventoryCountItem {
  count_item_id: UUID
  count_id: UUID → InventoryCount
  product_id: UUID → Product
  location_id: UUID → Location
  batch_id: UUID → Batch (nullable)
  
  // Quantities
  system_quantity: decimal
  counted_quantity: decimal
  variance_quantity: decimal
  variance_percent: decimal
  
  // Verification
  counted_by: UUID → User
  counted_at: timestamp
  verified_by: UUID → User (nullable)
  verified_at: timestamp (nullable)
  
  // Reconciliation
  adjustment_reason: string (nullable)
  adjustment_approved: boolean
  
  status: "Pending" | "Counted" | "Verified" | "Adjusted"
}
```

#### 3.9 Returns Management
```typescript
Return {
  return_id: UUID
  organization_id: UUID
  return_number: string (unique)
  
  // Return Details
  return_type: "Customer Return" | "Vendor Return" | "Internal Return"
  return_reason: "Defective" | "Damaged" | "Wrong Item" | "Excess" | "Expired"
  
  // References
  original_reference_type: "Sales Order" | "Stock Issue" | "GRN"
  original_reference_id: UUID
  
  // Dates
  return_date: date
  received_date: timestamp (nullable)
  
  // Inspection
  inspection_required: boolean
  inspection_status: "Pending" | "Passed" | "Failed" (nullable)
  
  status: "Draft" | "Approved" | "In Transit" | "Received" | "Completed" | "Cancelled"
  
  created_by: UUID → User
  created_at: timestamp
  updated_at: timestamp
}

ReturnItem {
  return_item_id: UUID
  return_id: UUID → Return
  product_id: UUID → Product
  
  // Quantities
  return_quantity: decimal
  received_quantity: decimal
  accepted_quantity: decimal
  rejected_quantity: decimal
  
  // Quality
  quality_status: "Good" | "Damaged" | "Defective"
  disposition: "Restock" | "Repair" | "Scrap" | "Return to Vendor"
  
  // Storage
  warehouse_id: UUID → Warehouse
  location_id: UUID → Location
  batch_id: UUID → Batch (nullable)
  
  status: "Pending" | "Received" | "Processed"
}
```

## Entity Relationships

### Primary Relationships
1. **Product → ProductCategory** (Many-to-One)
2. **Product → UnitOfMeasurement** (Many-to-One)
3. **Warehouse → Location** (One-to-Many)
4. **Location → Warehouse** (Many-to-One)
5. **Batch → Product** (Many-to-One)
6. **SerialNumber → Product** (Many-to-One)
7. **SerialNumber → Batch** (Many-to-One, Optional)

### Transaction Relationships
1. **PurchaseOrder → Vendor** (Many-to-One)
2. **PurchaseOrderItem → PurchaseOrder** (Many-to-One)
3. **PurchaseOrderItem → Product** (Many-to-One)
4. **GoodsReceiptNote → PurchaseOrder** (Many-to-One)
5. **GoodsReceiptNote → Vendor** (Many-to-One)
6. **GoodsReceiptItem → GoodsReceiptNote** (Many-to-One)
7. **GoodsReceiptItem → Product** (Many-to-One)
8. **StockMovement → Product** (Many-to-One)
9. **StockMovement → Warehouse** (Many-to-One for both from/to)
10. **StockMovement → Location** (Many-to-One for both from/to)
11. **Invoice → Vendor** (Many-to-One)
12. **Invoice → PurchaseOrder** (Many-to-One, Optional)
13. **Invoice → GoodsReceiptNote** (Many-to-One, Optional)

### Inventory Relationships
1. **Inventory → Product** (Many-to-One)
2. **Inventory → Warehouse** (Many-to-One)
3. **Inventory → Location** (Many-to-One)
4. **Inventory → Batch** (Many-to-One, Optional)

## Key Design Principles

1. **UUID-Based Identifiers**: All entities use UUIDs for primary keys to ensure global uniqueness
2. **Multi-Tenancy**: Organization_id is present in all master entities for data isolation
3. **Soft Deletes**: Status fields ("Active"/"Inactive") instead of physical deletion
4. **Audit Trail**: created_at, updated_at, created_by fields for tracking
5. **Flexible References**: Nullable foreign keys where relationships are optional
6. **Type Safety**: Enums for predefined values to ensure data integrity
7. **Hierarchical Data**: Self-referencing for categories and UOM conversions
8. **Document Management**: Separate attachment entities for various documents
9. **Workflow Support**: Status and approval fields for business process management
10. **Performance Metrics**: Built-in fields for tracking KPIs (vendor performance, fulfillment rates)

## Data Integrity Rules

1. **Product SKU** must be unique within an organization
2. **Batch Numbers** must be unique per product
3. **Serial Numbers** must be unique per product
4. **Location Codes** must be unique within a warehouse
5. **Invoice Numbers** must be unique within an organization
6. **All monetary values** stored as decimal with appropriate precision
7. **Dates** stored in ISO format with timezone information
8. **Status transitions** must follow defined workflows
9. **Quantity validations** ensure physical inventory matches system records
10. **Approval hierarchies** enforced through approval matrix configuration