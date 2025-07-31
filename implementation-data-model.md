# Inventory Management System - Data Model Specification

## Overview
Complete data model specification for implementing the inventory management prototype. This covers all modules analyzed including advanced classification, valuation, item management, returns, transfers, and administrative functions.

## 1. Core Foundation

### Tenant & Organization
```sql
CREATE TABLE tenants (
  tenant_id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  status VARCHAR(50) DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE organizations (
  organization_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  name VARCHAR(255) NOT NULL,
  code VARCHAR(50) UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Product Master
```sql
CREATE TABLE products (
  product_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  sku VARCHAR(100) NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  item_type VARCHAR(50) CHECK (item_type IN ('finished-good', 'raw-material', 'semi-finished', 'consumable', 'asset')),
  category VARCHAR(100),
  manufacturer VARCHAR(100),
  base_uom VARCHAR(20),
  reorder_point DECIMAL(15,4),
  specifications JSONB,
  status VARCHAR(20) DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(tenant_id, sku)
);

```

### Warehouse & Location Management
```sql
CREATE TABLE warehouses (
  warehouse_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  name VARCHAR(255) NOT NULL,
  code VARCHAR(50) NOT NULL,
  warehouse_type VARCHAR(50),
  status VARCHAR(20) DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(tenant_id, code)
);

CREATE TABLE locations (
  location_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  warehouse_id UUID REFERENCES warehouses(warehouse_id),
  location_code VARCHAR(100) NOT NULL,
  location_name VARCHAR(255),
  location_type VARCHAR(50) CHECK (location_type IN ('zone', 'rack', 'shelf', 'bin')),
  parent_location_id UUID REFERENCES locations(location_id),
  capacity DECIMAL(15,4),
  status VARCHAR(20) DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 2. Vendor Management

```sql
CREATE TABLE vendors (
  vendor_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  vendor_code VARCHAR(50) NOT NULL,
  legal_name VARCHAR(255) NOT NULL,
  display_name VARCHAR(255),
  vendor_type VARCHAR(50) CHECK (vendor_type IN ('RAW_MATERIAL', 'TRANSPORT', 'SERVICE')),
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(100),
  country VARCHAR(100),
  pincode VARCHAR(20),
  gstin VARCHAR(20),
  pan VARCHAR(15),
  bank_name VARCHAR(100),
  bank_account_number VARCHAR(50),
  bank_ifsc_code VARCHAR(20),
  bank_account_type VARCHAR(20),
  bank_branch_name VARCHAR(100),
  bank_account_holder_name VARCHAR(255),
  status VARCHAR(20) DEFAULT 'DRAFT',
  created_by UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(tenant_id, vendor_code)
);

CREATE TABLE vendor_contacts (
  contact_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  vendor_id UUID REFERENCES vendors(vendor_id),
  name VARCHAR(255),
  designation VARCHAR(100),
  phone VARCHAR(20),
  email VARCHAR(255),
  is_primary BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE vendor_documents (
  document_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  vendor_id UUID REFERENCES vendors(vendor_id),
  document_type VARCHAR(20) CHECK (document_type IN ('PAN', 'GST', 'CHEQUE', 'MSME', 'AGREEMENT', 'CERTIFICATE')),
  file_name VARCHAR(255),
  file_path VARCHAR(500),
  file_size BIGINT,
  uploaded BOOLEAN DEFAULT FALSE,
  uploaded_by UUID,
  uploaded_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 3. Purchase Management

### Purchase Requisition
```sql
CREATE TABLE purchase_requisitions (
  pr_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  pr_number VARCHAR(50) NOT NULL,
  pr_date DATE NOT NULL,
  requestor_id UUID,
  department VARCHAR(100),
  priority VARCHAR(20) CHECK (priority IN ('Low', 'Medium', 'High', 'Urgent')),
  required_date DATE,
  justification TEXT,
  subtotal DECIMAL(15,2),
  tax_amount DECIMAL(15,2),
  total_amount DECIMAL(15,2),
  status VARCHAR(30) DEFAULT 'Draft',
  submitted_date DATE,
  approved_by UUID,
  approved_date DATE,
  rejection_reason TEXT,
  created_by UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(tenant_id, pr_number)
);

CREATE TABLE purchase_requisition_items (
  pr_item_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  pr_id UUID REFERENCES purchase_requisitions(pr_id),
  product_id UUID REFERENCES products(product_id),
  description TEXT,
  quantity DECIMAL(15,4),
  unit_price DECIMAL(15,4),
  tax_rate DECIMAL(5,2) DEFAULT 18.00,
  tax_amount DECIMAL(15,2),
  total_amount DECIMAL(15,2),
  line_number INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Purchase Orders
```sql
CREATE TABLE purchase_orders (
  po_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  po_number VARCHAR(50) NOT NULL,
  pr_id UUID REFERENCES purchase_requisitions(pr_id),
  vendor_id UUID REFERENCES vendors(vendor_id),
  po_date DATE NOT NULL,
  expected_delivery_date DATE,
  warehouse_id UUID REFERENCES warehouses(warehouse_id),
  delivery_location TEXT,
  payment_terms VARCHAR(100),
  subtotal DECIMAL(15,2),
  tax_amount DECIMAL(15,2),
  total_amount DECIMAL(15,2),
  status VARCHAR(30) DEFAULT 'Draft',
  created_by UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(tenant_id, po_number)
);

CREATE TABLE purchase_order_items (
  po_item_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  po_id UUID REFERENCES purchase_orders(po_id),
  product_id UUID REFERENCES products(product_id),
  quantity DECIMAL(15,4),
  unit_price DECIMAL(15,4),
  unit VARCHAR(20),
  cgst_rate DECIMAL(5,2) DEFAULT 9.00,
  sgst_rate DECIMAL(5,2) DEFAULT 9.00,
  igst_rate DECIMAL(5,2) DEFAULT 0.00,
  discount DECIMAL(15,2),
  discount_type VARCHAR(20) DEFAULT 'percentage' CHECK (discount_type IN ('percentage', 'fixed')),
  line_total DECIMAL(15,2),
  received_quantity DECIMAL(15,4) DEFAULT 0,
  status VARCHAR(20) DEFAULT 'Open',
  line_number INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 4. Goods Receipt Management

```sql
CREATE TABLE goods_receipt_notes (
  grn_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  grn_number VARCHAR(50) NOT NULL,
  po_id UUID REFERENCES purchase_orders(po_id),
  vendor_id UUID REFERENCES vendors(vendor_id),
  receipt_date DATE NOT NULL,
  receipt_mode VARCHAR(20) CHECK (receipt_mode IN ('po-based', 'direct')),
  invoice_number VARCHAR(100),
  invoice_date DATE,
  inward_number VARCHAR(100),
  cost_center VARCHAR(100),
  receipt_reason VARCHAR(50),
  inspection_required BOOLEAN DEFAULT FALSE,
  inspection_status VARCHAR(20),
  quality_status VARCHAR(20),
  inspector_id UUID,
  inspection_date DATE,
  inspection_notes TEXT,
  warehouse_id UUID REFERENCES warehouses(warehouse_id),
  receiving_location VARCHAR(100),
  received_by UUID,
  approval_required BOOLEAN DEFAULT FALSE,
  approval_status VARCHAR(20),
  approved_by UUID,
  approved_date DATE,
  status VARCHAR(20) DEFAULT 'Pending',
  remarks TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(tenant_id, grn_number)
);

CREATE TABLE grn_items (
  grn_item_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  grn_id UUID REFERENCES goods_receipt_notes(grn_id),
  po_item_id UUID REFERENCES purchase_order_items(po_item_id),
  product_id UUID REFERENCES products(product_id),
  batch_id UUID,
  location_id UUID REFERENCES locations(location_id),
  ordered_quantity DECIMAL(15,4),
  received_quantity DECIMAL(15,4),
  accepted_quantity DECIMAL(15,4),
  rejected_quantity DECIMAL(15,4),
  unit_price DECIMAL(15,4),
  quality_status VARCHAR(20) DEFAULT 'Pending' CHECK (quality_status IN ('Pending', 'Passed', 'Failed', 'Conditional')),
  defect_description TEXT,
  rework_required BOOLEAN DEFAULT FALSE,
  supplier_batch_number VARCHAR(100),
  create_new_batch BOOLEAN DEFAULT FALSE,
  remarks TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 5. Invoice Management

```sql
CREATE TABLE invoices (
  invoice_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  invoice_number VARCHAR(50) NOT NULL,
  invoice_date DATE NOT NULL,
  vendor_id UUID REFERENCES vendors(vendor_id),
  vendor_name VARCHAR(255),
  po_reference VARCHAR(100),
  grn_reference VARCHAR(100),
  currency VARCHAR(10) DEFAULT 'INR',
  exchange_rate DECIMAL(10,6) DEFAULT 1.000000,
  subtotal_amount DECIMAL(15,2),
  handling_charges DECIMAL(15,2) DEFAULT 0,
  other_charges DECIMAL(15,2) DEFAULT 0,
  discount_amount DECIMAL(15,2) DEFAULT 0,
  tax_amount DECIMAL(15,2),
  total_amount DECIMAL(15,2),
  gst_type VARCHAR(20) CHECK (gst_type IN ('IGST', 'CGST+SGST', 'Exempt')),
  place_of_supply VARCHAR(100),
  payment_terms VARCHAR(100),
  due_date DATE,
  payment_status VARCHAR(20) DEFAULT 'Pending' CHECK (payment_status IN ('Pending', 'Partial', 'Paid', 'Overdue')),
  transporter_name VARCHAR(255),
  vehicle_number VARCHAR(50),
  delivery_mode VARCHAR(50),
  status VARCHAR(20) DEFAULT 'Draft' CHECK (status IN ('Draft', 'Finalized', 'Cancelled')),
  notes TEXT,
  created_by UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(tenant_id, invoice_number)
);

CREATE TABLE invoice_items (
  invoice_item_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  invoice_id UUID REFERENCES invoices(invoice_id),
  product_id UUID REFERENCES products(product_id),
  product_name VARCHAR(255),
  product_sku VARCHAR(100),
  description TEXT,
  hsn_code VARCHAR(20),
  po_item_id UUID REFERENCES purchase_order_items(po_item_id),
  grn_item_id UUID REFERENCES grn_items(grn_item_id),
  quantity DECIMAL(15,4),
  unit VARCHAR(20),
  unit_price DECIMAL(15,4),
  discount_percent DECIMAL(5,2) DEFAULT 0,
  discount_amount DECIMAL(15,2) DEFAULT 0,
  taxable_amount DECIMAL(15,2),
  tax_rate DECIMAL(5,2),
  tax_amount DECIMAL(15,2),
  cgst_rate DECIMAL(5,2) DEFAULT 0,
  cgst_amount DECIMAL(15,2) DEFAULT 0,
  sgst_rate DECIMAL(5,2) DEFAULT 0,
  sgst_amount DECIMAL(15,2) DEFAULT 0,
  igst_rate DECIMAL(5,2) DEFAULT 0,
  igst_amount DECIMAL(15,2) DEFAULT 0,
  subtotal DECIMAL(15,2),
  total_amount DECIMAL(15,2),
  line_number INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE invoice_attachments (
  attachment_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  invoice_id UUID REFERENCES invoices(invoice_id),
  file_name VARCHAR(255),
  file_path VARCHAR(500),
  file_size BIGINT,
  file_type VARCHAR(50),
  document_type VARCHAR(50) CHECK (document_type IN ('Invoice', 'Supporting Document', 'E-Way Bill', 'Other')),
  uploaded_by UUID,
  uploaded_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE invoice_payments (
  payment_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  invoice_id UUID REFERENCES invoices(invoice_id),
  payment_date DATE NOT NULL,
  payment_amount DECIMAL(15,2) NOT NULL,
  payment_mode VARCHAR(50) CHECK (payment_mode IN ('Bank Transfer', 'Cheque', 'Cash', 'UPI', 'NEFT', 'RTGS', 'Other')),
  transaction_reference VARCHAR(100),
  bank_name VARCHAR(100),
  cheque_number VARCHAR(50),
  cheque_date DATE,
  payment_status VARCHAR(20) DEFAULT 'Pending' CHECK (payment_status IN ('Pending', 'Cleared', 'Bounced', 'Cancelled')),
  notes TEXT,
  created_by UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 6. Inventory Tracking

### Batch Management
```sql
CREATE TABLE batches (
  batch_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  product_id UUID REFERENCES products(product_id),
  batch_number VARCHAR(100) NOT NULL,
  supplier_batch_number VARCHAR(100),
  manufactured_date DATE,
  expiry_date DATE,
  received_date DATE,
  received_quantity DECIMAL(15,4),
  current_quantity DECIMAL(15,4),
  unit_cost DECIMAL(15,4),
  status VARCHAR(20) DEFAULT 'Active',
  quality_status VARCHAR(20),
  storage_conditions TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(tenant_id, product_id, batch_number)
);

CREATE TABLE serial_numbers (
  serial_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  product_id UUID REFERENCES products(product_id),
  batch_id UUID REFERENCES batches(batch_id),
  serial_number VARCHAR(100) NOT NULL,
  manufacturing_date DATE,
  warranty_expiry DATE,
  current_location_id UUID REFERENCES locations(location_id),
  status VARCHAR(20) DEFAULT 'Available',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(tenant_id, product_id, serial_number)
);
```

### Inventory Balance
```sql
CREATE TABLE inventory_balance (
  inventory_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  product_id UUID REFERENCES products(product_id),
  batch_id UUID REFERENCES batches(batch_id),
  warehouse_id UUID REFERENCES warehouses(warehouse_id),
  location_id UUID REFERENCES locations(location_id),
  quantity_on_hand DECIMAL(15,4) DEFAULT 0,
  quantity_allocated DECIMAL(15,4) DEFAULT 0,
  quantity_available DECIMAL(15,4) DEFAULT 0,
  quantity_intransit DECIMAL(15,4) DEFAULT 0,
  quantity_returned DECIMAL(15,4) DEFAULT 0,
  quantity_received DECIMAL(15,4) DEFAULT 0,
  channel_inventory DECIMAL(15,4) DEFAULT 0,
  amazon_quantity DECIMAL(15,4) DEFAULT 0,
  shopify_quantity DECIMAL(15,4) DEFAULT 0,
  ebay_quantity DECIMAL(15,4) DEFAULT 0,
  remarks TEXT,
  remarks_edited_by UUID,
  remarks_edited_at TIMESTAMP,
  quantity_received_edited_by UUID,
  quantity_received_edited_at TIMESTAMP,
  quantity_returned_edited_by UUID,
  quantity_returned_edited_at TIMESTAMP,
  last_edited_by UUID,
  last_edited_at TIMESTAMP,
  computed_status VARCHAR(20),
  reorder_threshold DECIMAL(15,4),
  last_movement_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 7. Stock Movements

### Stock Issues
```sql
CREATE TABLE stock_issues (
  issue_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  issue_number VARCHAR(50) NOT NULL,
  issue_date DATE NOT NULL,
  department VARCHAR(100),
  location VARCHAR(100),
  request_slip_number VARCHAR(100),
  approval_required BOOLEAN DEFAULT FALSE,
  approval_status VARCHAR(20),
  requested_by UUID,
  requested_date DATE,
  approved_by UUID,
  approved_date DATE,
  cost_center VARCHAR(100),
  project_code VARCHAR(100),
  work_order_number VARCHAR(100),
  delivery_location VARCHAR(255),
  delivery_date DATE,
  delivery_person VARCHAR(255),
  total_issue_value DECIMAL(15,2),
  currency VARCHAR(10) DEFAULT 'INR',
  warehouse_id UUID REFERENCES warehouses(warehouse_id),
  is_returnable BOOLEAN DEFAULT FALSE,
  expected_return_date DATE,
  actual_return_date DATE,
  status VARCHAR(20) DEFAULT 'Draft',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(tenant_id, issue_number)
);

CREATE TABLE stock_issue_items (
  issue_item_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  issue_id UUID REFERENCES stock_issues(issue_id),
  product_id UUID REFERENCES products(product_id),
  batch_id UUID REFERENCES batches(batch_id),
  location_id UUID REFERENCES locations(location_id),
  item_code VARCHAR(100),
  item_name VARCHAR(255),
  quantity DECIMAL(15,4),
  unit VARCHAR(20),
  rate DECIMAL(15,4),
  unit_cost DECIMAL(15,4),
  total_value DECIMAL(15,2),
  reason VARCHAR(255),
  notes TEXT,
  returnable BOOLEAN DEFAULT FALSE,
  priority VARCHAR(20),
  replacement_required BOOLEAN DEFAULT FALSE,
  alternative_accepted BOOLEAN DEFAULT FALSE,
  returned_quantity DECIMAL(15,4),
  balance_quantity DECIMAL(15,4),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Stock Transfers
```sql
CREATE TABLE stock_transfers (
  transfer_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  transfer_number VARCHAR(50) NOT NULL,
  transfer_date DATE NOT NULL,
  transfer_type VARCHAR(30),
  source_warehouse_id UUID REFERENCES warehouses(warehouse_id),
  source_location_id UUID REFERENCES locations(location_id),
  destination_warehouse_id UUID REFERENCES warehouses(warehouse_id),
  destination_location_id UUID REFERENCES locations(location_id),
  request_number VARCHAR(100),
  requested_by UUID,
  requested_date DATE,
  justification TEXT,
  approval_required BOOLEAN DEFAULT FALSE,
  approval_status VARCHAR(20),
  approved_by UUID,
  approved_date DATE,
  transport_mode VARCHAR(50),
  vehicle_number VARCHAR(50),
  driver_name VARCHAR(100),
  driver_contact VARCHAR(20),
  estimated_delivery_date DATE,
  actual_delivery_date DATE,
  transfer_cost DECIMAL(15,2),
  insurance_required BOOLEAN DEFAULT FALSE,
  insurance_amount DECIMAL(15,2),
  status VARCHAR(30) DEFAULT 'Draft',
  initiated_by UUID,
  received_by UUID,
  item_count INTEGER DEFAULT 0,
  total_value DECIMAL(15,2),
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(tenant_id, transfer_number)
);

CREATE TABLE stock_transfer_items (
  transfer_item_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  transfer_id UUID REFERENCES stock_transfers(transfer_id),
  product_id UUID REFERENCES products(product_id),
  item_code VARCHAR(100),
  item_name VARCHAR(255),
  batch_number VARCHAR(100),
  serial_numbers JSONB,
  requested_quantity DECIMAL(15,4),
  approved_quantity DECIMAL(15,4),
  shipped_quantity DECIMAL(15,4),
  received_quantity DECIMAL(15,4),
  unit_cost DECIMAL(15,4),
  total_value DECIMAL(15,2),
  item_status VARCHAR(20),
  remarks TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 8. Returns Management

```sql
CREATE TABLE return_requests (
  return_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  return_number VARCHAR(50) NOT NULL,
  return_date DATE NOT NULL,
  return_type VARCHAR(20) CHECK (return_type IN ('vendor', 'department')),
  vendor_id UUID REFERENCES vendors(vendor_id),
  supplier_name VARCHAR(255),
  grn_reference VARCHAR(100),
  department_id UUID,
  department_name VARCHAR(100),
  reference_issue_slip_number VARCHAR(100),
  returned_by UUID,
  received_by UUID,
  return_reason VARCHAR(100),
  return_description TEXT,
  total_items INTEGER DEFAULT 0,
  total_value DECIMAL(15,2),
  status VARCHAR(20) DEFAULT 'Pending',
  approval_required BOOLEAN DEFAULT FALSE,
  approval_status VARCHAR(20),
  approved_by UUID,
  approved_date DATE,
  attachments JSONB,
  remarks TEXT,
  created_by UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(tenant_id, return_number)
);

CREATE TABLE return_items (
  return_item_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  return_id UUID REFERENCES return_requests(return_id),
  product_id UUID REFERENCES products(product_id),
  item_code VARCHAR(100),
  item_name VARCHAR(255),
  batch_number VARCHAR(100),
  quantity_supplied DECIMAL(15,4),
  quantity_issued DECIMAL(15,4),
  quantity_returning DECIMAL(15,4),
  unit_rate DECIMAL(15,4),
  total_amount DECIMAL(15,2),
  return_basis VARCHAR(100),
  return_reason TEXT,
  item_remarks TEXT,
  quality_status VARCHAR(20),
  disposition VARCHAR(30),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 9. Advanced Features

### Inventory Classification
```sql
CREATE TABLE inventory_classification (
  classification_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  product_id UUID REFERENCES products(product_id),
  classification VARCHAR(5) DEFAULT 'C',
  class_a_threshold DECIMAL(5,2) DEFAULT 80.00,
  class_b_threshold DECIMAL(5,2) DEFAULT 15.00,
  class_c_threshold DECIMAL(5,2) DEFAULT 5.00,
  last_calculated TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

```

### Inventory Valuation
```sql
CREATE TABLE inventory_valuation (
  valuation_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  product_id UUID REFERENCES products(product_id),
  warehouse_id UUID REFERENCES warehouses(warehouse_id),
  unit_cost DECIMAL(15,4),
  total_value DECIMAL(15,2),
  valuation_date TIMESTAMP,
  last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

```

### Item-Location Mapping
```sql
CREATE TABLE item_location_mappings (
  mapping_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  product_id UUID REFERENCES products(product_id),
  product_code VARCHAR(100),
  product_name VARCHAR(255),
  category VARCHAR(100),
  warehouse_id UUID REFERENCES warehouses(warehouse_id),
  location_id UUID REFERENCES locations(location_id),
  zone_id UUID REFERENCES locations(location_id),
  rack_id UUID REFERENCES locations(location_id),
  shelf_id UUID REFERENCES locations(location_id),
  bin_id UUID REFERENCES locations(location_id),
  is_primary_location BOOLEAN DEFAULT FALSE,
  assignment_type VARCHAR(20),
  assignment_reason VARCHAR(255),
  maximum_capacity DECIMAL(15,4),
  current_occupancy DECIMAL(15,4),
  utilization_percentage DECIMAL(5,2),
  qr_code VARCHAR(255),
  qr_code_generated_date TIMESTAMP,
  qr_code_last_scanned TIMESTAMP,
  status VARCHAR(20) DEFAULT 'Active',
  assigned_by UUID,
  assigned_date DATE,
  last_verified_by UUID,
  last_verified_date DATE,
  bulk_operation_id UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE qr_scan_logs (
  scan_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  qr_code_scanned VARCHAR(255),
  scan_result VARCHAR(20),
  scan_timestamp TIMESTAMP,
  scanned_by UUID,
  device_id VARCHAR(100),
  scan_context VARCHAR(30),
  related_transaction_id UUID,
  detected_location VARCHAR(255),
  expected_location VARCHAR(255),
  location_match BOOLEAN,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 10. Supporting Systems

### Document Management
```sql
CREATE TABLE documents (
  document_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  entity_type VARCHAR(50),
  entity_id UUID,
  document_type VARCHAR(50),
  file_category VARCHAR(50) CHECK (file_category IN ('Invoice', 'Delivery Note', 'E-Way Bill', 'Inspection Report', 'Quality Certificate', 'PAN', 'GST', 'CHEQUE', 'MSME', 'Agreement', 'Other')),
  file_name VARCHAR(255),
  file_size BIGINT,
  file_path VARCHAR(500),
  uploaded_by UUID,
  upload_date TIMESTAMP,
  status VARCHAR(20) DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

```

### Approval Workflows
```sql

CREATE TABLE approval_instances (
  approval_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  entity_type VARCHAR(50),
  entity_id UUID,
  status VARCHAR(20) DEFAULT 'Pending',
  requested_by UUID,
  approved_by UUID,
  requested_date TIMESTAMP,
  approved_date TIMESTAMP,
  comments TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### User Management & RBAC
```sql
CREATE TABLE users (
  user_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255),
  employee_id VARCHAR(50),
  phone VARCHAR(20),
  designation VARCHAR(100),
  profile_image VARCHAR(500),
  department VARCHAR(100),
  role_id UUID,
  manager_id UUID REFERENCES users(user_id),
  approval_limit DECIMAL(15,2),
  is_active BOOLEAN DEFAULT TRUE,
  last_login TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE roles (
  role_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  name VARCHAR(100) NOT NULL,
  description TEXT,
  permissions JSONB,
  is_system_role BOOLEAN DEFAULT FALSE,
  department_access JSONB,
  module_permissions JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Policy & Configuration
```sql
CREATE TABLE policy_configurations (
  policy_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  policy_category VARCHAR(50),
  policy_name VARCHAR(100),
  policy_description TEXT,
  policy_settings JSONB,
  calculation_method VARCHAR(30),
  rounding_rules JSONB,
  tax_calculation_rules JSONB,
  reorder_point_formula TEXT,
  safety_stock_formula TEXT,
  maximum_stock_formula TEXT,
  alert_conditions JSONB,
  notification_channels JSONB,
  escalation_rules JSONB,
  is_active BOOLEAN DEFAULT TRUE,
  effective_from DATE,
  effective_to DATE,
  created_by UUID,
  modified_by UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE threshold_rules (
  threshold_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  threshold_type VARCHAR(30),
  applies_to VARCHAR(20),
  category_id UUID,
  product_ids JSONB,
  calculation_method VARCHAR(20),
  fixed_value DECIMAL(15,4),
  percentage_value DECIMAL(5,2),
  formula_expression TEXT,
  lead_time_days INTEGER,
  demand_variability DECIMAL(5,2),
  service_level DECIMAL(5,2),
  is_active BOOLEAN DEFAULT TRUE,
  priority INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE alert_configurations (
  alert_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  alert_name VARCHAR(100),
  alert_description TEXT,
  alert_type VARCHAR(30),
  trigger_conditions JSONB,
  notification_recipients JSONB,
  notification_channels JSONB,
  check_frequency VARCHAR(20),
  send_immediately BOOLEAN DEFAULT TRUE,
  digest_frequency VARCHAR(20),
  escalation_enabled BOOLEAN DEFAULT FALSE,
  escalation_delay_hours INTEGER,
  escalation_recipients JSONB,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Barcode & Label Management
```sql
CREATE TABLE barcode_qr_center (
  label_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  object_type VARCHAR(20),
  object_id UUID,
  object_code VARCHAR(100),
  object_name VARCHAR(255),
  code_format VARCHAR(20),
  code_value VARCHAR(255),
  label_size VARCHAR(20),
  print_quantity INTEGER,
  print_status VARCHAR(20),
  generated_by UUID,
  generated_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE label_templates (
  template_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  template_name VARCHAR(100),
  object_type VARCHAR(20),
  code_format VARCHAR(20),
  label_size VARCHAR(20),
  include_fields JSONB,
  is_default BOOLEAN DEFAULT FALSE,
  created_by UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE print_queue (
  queue_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  job_name VARCHAR(100),
  object_type VARCHAR(20),
  object_id UUID,
  label_id UUID REFERENCES barcode_qr_center(label_id),
  template_id UUID REFERENCES label_templates(template_id),
  print_quantity INTEGER,
  printer_id VARCHAR(100),
  printer_name VARCHAR(100),
  job_status VARCHAR(20),
  queued_at TIMESTAMP,
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  error_message TEXT,
  retry_count INTEGER DEFAULT 0,
  max_retries INTEGER DEFAULT 3,
  priority VARCHAR(20) DEFAULT 'normal',
  batch_id UUID,
  queued_by UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE scan_history (
  scan_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  barcode_scanned VARCHAR(255),
  scan_result VARCHAR(20),
  scan_timestamp TIMESTAMP,
  object_type VARCHAR(20),
  object_id UUID,
  object_name VARCHAR(255),
  scan_action VARCHAR(20),
  transaction_id UUID,
  scanned_by UUID,
  device_id VARCHAR(100),
  location_scanned VARCHAR(255),
  scan_successful BOOLEAN DEFAULT TRUE,
  error_message TEXT,
  scan_context VARCHAR(50),
  expected_object_type VARCHAR(20),
  match_found BOOLEAN DEFAULT FALSE,
  response_time_ms INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE scanner_configurations (
  scanner_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  device_id VARCHAR(100),
  device_name VARCHAR(100),
  device_type VARCHAR(20),
  scan_prefix VARCHAR(50),
  scan_suffix VARCHAR(50),
  auto_enter BOOLEAN DEFAULT TRUE,
  beep_enabled BOOLEAN DEFAULT TRUE,
  offline_sync_enabled BOOLEAN DEFAULT FALSE,
  offline_cache_size INTEGER,
  retry_count INTEGER DEFAULT 3,
  retry_delay_seconds INTEGER DEFAULT 5,
  is_active BOOLEAN DEFAULT TRUE,
  last_sync TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Data Management
```sql
CREATE TABLE data_import_export (
  operation_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  operation_type VARCHAR(10),
  data_type VARCHAR(30),
  file_name VARCHAR(255),
  file_path VARCHAR(500),
  file_size BIGINT,
  file_type VARCHAR(10),
  total_records INTEGER,
  processed_records INTEGER,
  successful_records INTEGER,
  failed_records INTEGER,
  status VARCHAR(20),
  error_log JSONB,
  validation_errors JSONB,
  import_settings JSONB,
  export_settings JSONB,
  initiated_by UUID,
  initiated_date TIMESTAMP,
  completed_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE data_mapping_templates (
  template_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  template_name VARCHAR(100),
  template_description TEXT,
  data_type VARCHAR(30),
  field_mappings JSONB,
  transformation_rules JSONB,
  validation_rules JSONB,
  is_active BOOLEAN DEFAULT TRUE,
  is_default BOOLEAN DEFAULT FALSE,
  created_by UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 11. Gate Management

```sql
CREATE TABLE gate_locations (
  gate_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  name VARCHAR(255) NOT NULL,
  gate_type VARCHAR(50) CHECK (gate_type IN ('Main Gate', 'Service Gate', 'Emergency Gate')),
  operating_hours JSONB,
  guards JSONB,
  facilities JSONB,
  status VARCHAR(20) DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE gate_inward_entries (
  entry_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  gate_id UUID REFERENCES gate_locations(gate_id),
  entry_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  vehicle_number VARCHAR(50),
  vehicle_type VARCHAR(50) CHECK (vehicle_type IN ('Heavy Truck', 'Medium Truck', 'Light Truck', 'Tempo', 'Container', 'Trailer')),
  vehicle_capacity DECIMAL(10,2),
  trailer_number VARCHAR(50),
  driver_name VARCHAR(255),
  driver_contact VARCHAR(20),
  transporter_name VARCHAR(255),
  linked_po_id UUID REFERENCES purchase_orders(po_id),
  linked_grn_id UUID REFERENCES goods_receipt_notes(grn_id),
  purpose VARCHAR(255),
  gate_location VARCHAR(255),
  security_checks JSONB,
  document_type VARCHAR(20) CHECK (document_type IN ('PO', 'Invoice', 'LR', 'EWayBill', 'Manual')),
  documents JSONB,
  material_list JSONB,
  material_verification_status VARCHAR(20) DEFAULT 'Pending' CHECK (material_verification_status IN ('Pending', 'Verified', 'Discrepancy', 'Approved')),
  ai_analysis JSONB,
  tara_ai JSONB,
  gross_weight DECIMAL(10,2),
  tare_weight DECIMAL(10,2),
  net_weight DECIMAL(10,2),
  weight_unit VARCHAR(10),
  status VARCHAR(20) DEFAULT 'Pending',
  exit_time TIMESTAMP,
  guard_id UUID,
  approved_by UUID,
  remarks TEXT,
  overall_verification_status VARCHAR(20) DEFAULT 'Pending',
  discrepancy_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE visitor_entries (
  visitor_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  gate_id UUID REFERENCES gate_locations(gate_id),
  entry_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  exit_time TIMESTAMP,
  visitor_name VARCHAR(255) NOT NULL,
  organization_name VARCHAR(255),
  contact_number VARCHAR(20),
  purpose VARCHAR(255),
  person_to_meet VARCHAR(255),
  department VARCHAR(100),
  id_proof_type VARCHAR(20) CHECK (id_proof_type IN ('Aadhar', 'PAN', 'Driving License', 'Passport', 'Other')),
  id_proof_number VARCHAR(50),
  vehicle_number VARCHAR(50),
  escort_required BOOLEAN DEFAULT FALSE,
  escort_name VARCHAR(255),
  access_areas JSONB,
  status VARCHAR(20) DEFAULT 'Inside',
  guard_id UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 12. Item-Supplier Mapping

```sql
CREATE TABLE item_supplier_mappings (
  mapping_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  product_id UUID REFERENCES products(product_id),
  vendor_id UUID REFERENCES vendors(vendor_id),
  supplier_product_code VARCHAR(100),
  supplier_product_name VARCHAR(255),
  lead_time_days INTEGER,
  minimum_order_quantity DECIMAL(15,4),
  maximum_order_quantity DECIMAL(15,4),
  unit_price DECIMAL(15,4),
  currency VARCHAR(10) DEFAULT 'INR',
  price_validity_from DATE,
  price_validity_to DATE,
  is_preferred_supplier BOOLEAN DEFAULT FALSE,
  supplier_rank INTEGER,
  quality_rating DECIMAL(3,2),
  delivery_rating DECIMAL(3,2),
  price_rating DECIMAL(3,2),
  overall_rating DECIMAL(3,2),
  payment_terms VARCHAR(100),
  discount_percentage DECIMAL(5,2),
  status VARCHAR(20) DEFAULT 'Active',
  created_by UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(tenant_id, product_id, vendor_id)
);

CREATE TABLE supplier_price_history (
  history_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  mapping_id UUID REFERENCES item_supplier_mappings(mapping_id),
  old_price DECIMAL(15,4),
  new_price DECIMAL(15,4),
  effective_date DATE,
  reason VARCHAR(255),
  created_by UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 13. Critical Missing Tables



### Feature Subscriptions
```sql
CREATE TABLE feature_subscriptions (
  subscription_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  organization_id UUID REFERENCES organizations(organization_id),
  feature_id VARCHAR(50) NOT NULL,
  feature_name VARCHAR(100),
  enabled BOOLEAN DEFAULT FALSE,
  monthly_price DECIMAL(10,2),
  enabled_date TIMESTAMP,
  disabled_date TIMESTAMP,
  subscription_start_date TIMESTAMP,
  subscription_end_date TIMESTAMP,
  pricing_tier VARCHAR(50) DEFAULT 'standard',
  billing_cycle VARCHAR(20) DEFAULT 'monthly',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(tenant_id, feature_id)
);

CREATE TABLE feature_dependencies (
  dependency_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  feature_id VARCHAR(50) NOT NULL,
  depends_on_feature_id VARCHAR(50) NOT NULL,
  dependency_type VARCHAR(20) DEFAULT 'required',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(tenant_id, feature_id, depends_on_feature_id)
);
```

### Gate Material Items
```sql
CREATE TABLE gate_material_items (
  item_id UUID PRIMARY KEY,
  tenant_id UUID REFERENCES tenants(tenant_id),
  gate_entry_id UUID REFERENCES gate_inward_entries(entry_id),
  item_code VARCHAR(100),
  item_name VARCHAR(255),
  expected_quantity DECIMAL(15,4),
  actual_quantity DECIMAL(15,4),
  unit VARCHAR(20),
  verification_status VARCHAR(20) DEFAULT 'Pending' CHECK (verification_status IN ('Pending', 'Verified', 'Discrepancy', 'Approved')),
  discrepancy_notes TEXT,
  remarks TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 14. Indexes and Constraints

### Primary Indexes
```sql
-- Tenant isolation indexes
CREATE INDEX idx_products_tenant ON products(tenant_id);
CREATE INDEX idx_warehouses_tenant ON warehouses(tenant_id);
CREATE INDEX idx_vendors_tenant ON vendors(tenant_id);
CREATE INDEX idx_purchase_orders_tenant ON purchase_orders(tenant_id);
CREATE INDEX idx_goods_receipt_notes_tenant ON goods_receipt_notes(tenant_id);
CREATE INDEX idx_invoices_tenant ON invoices(tenant_id);
CREATE INDEX idx_invoice_items_tenant ON invoice_items(tenant_id);
CREATE INDEX idx_invoice_attachments_tenant ON invoice_attachments(tenant_id);
CREATE INDEX idx_invoice_payments_tenant ON invoice_payments(tenant_id);
CREATE INDEX idx_stock_issues_tenant ON stock_issues(tenant_id);
CREATE INDEX idx_stock_transfers_tenant ON stock_transfers(tenant_id);
CREATE INDEX idx_return_requests_tenant ON return_requests(tenant_id);
CREATE INDEX idx_gate_inward_entries_tenant ON gate_inward_entries(tenant_id);
CREATE INDEX idx_visitor_entries_tenant ON visitor_entries(tenant_id);
CREATE INDEX idx_item_supplier_mappings_tenant ON item_supplier_mappings(tenant_id);
CREATE INDEX idx_feature_subscriptions_tenant ON feature_subscriptions(tenant_id);
CREATE INDEX idx_gate_material_items_tenant ON gate_material_items(tenant_id);

-- Business logic indexes
CREATE INDEX idx_products_sku ON products(tenant_id, sku);
CREATE INDEX idx_products_category ON products(tenant_id, category);
CREATE INDEX idx_inventory_balance_product_warehouse ON inventory_balance(tenant_id, product_id, warehouse_id);
CREATE INDEX idx_batches_product ON batches(tenant_id, product_id);
CREATE INDEX idx_serial_numbers_product ON serial_numbers(tenant_id, product_id);

-- Foreign key indexes
CREATE INDEX idx_purchase_order_items_po ON purchase_order_items(po_id);
CREATE INDEX idx_grn_items_grn ON grn_items(grn_id);
CREATE INDEX idx_invoice_items_invoice ON invoice_items(invoice_id);
CREATE INDEX idx_invoice_attachments_invoice ON invoice_attachments(invoice_id);
CREATE INDEX idx_invoice_payments_invoice ON invoice_payments(invoice_id);
CREATE INDEX idx_stock_issue_items_issue ON stock_issue_items(issue_id);
CREATE INDEX idx_stock_transfer_items_transfer ON stock_transfer_items(transfer_id);
CREATE INDEX idx_return_items_return ON return_items(return_id);

-- Search and filter indexes
CREATE INDEX idx_purchase_orders_vendor ON purchase_orders(tenant_id, vendor_id);
CREATE INDEX idx_purchase_orders_status ON purchase_orders(tenant_id, status);
CREATE INDEX idx_purchase_orders_date ON purchase_orders(tenant_id, po_date);
CREATE INDEX idx_goods_receipt_notes_po ON goods_receipt_notes(tenant_id, po_id);
CREATE INDEX idx_invoices_vendor ON invoices(tenant_id, vendor_id);
CREATE INDEX idx_invoices_status ON invoices(tenant_id, status);
CREATE INDEX idx_invoices_payment_status ON invoices(tenant_id, payment_status);
CREATE INDEX idx_invoices_date ON invoices(tenant_id, invoice_date);
CREATE INDEX idx_invoices_number ON invoices(tenant_id, invoice_number);
CREATE INDEX idx_invoice_items_product ON invoice_items(tenant_id, product_id);
CREATE INDEX idx_stock_issues_department ON stock_issues(tenant_id, department);
CREATE INDEX idx_stock_transfers_warehouse ON stock_transfers(tenant_id, source_warehouse_id, destination_warehouse_id);

-- Gate management indexes
CREATE INDEX idx_gate_inward_entries_vehicle ON gate_inward_entries(tenant_id, vehicle_number);
CREATE INDEX idx_gate_inward_entries_date ON gate_inward_entries(tenant_id, entry_time);
CREATE INDEX idx_gate_inward_entries_status ON gate_inward_entries(tenant_id, status);
CREATE INDEX idx_visitor_entries_date ON visitor_entries(tenant_id, entry_time);

-- Item-supplier mapping indexes
CREATE INDEX idx_item_supplier_mappings_product ON item_supplier_mappings(tenant_id, product_id);
CREATE INDEX idx_item_supplier_mappings_vendor ON item_supplier_mappings(tenant_id, vendor_id);
CREATE INDEX idx_item_supplier_mappings_preferred ON item_supplier_mappings(tenant_id, is_preferred_supplier);

-- New tables indexes
CREATE INDEX idx_feature_subscriptions_enabled ON feature_subscriptions(tenant_id, enabled);
CREATE INDEX idx_feature_dependencies_feature ON feature_dependencies(tenant_id, feature_id);
CREATE INDEX idx_gate_material_items_entry ON gate_material_items(tenant_id, gate_entry_id);
CREATE INDEX idx_gate_material_items_code ON gate_material_items(tenant_id, item_code);

-- Enhanced table indexes
CREATE INDEX idx_inventory_balance_status ON inventory_balance(tenant_id, computed_status);
CREATE INDEX idx_inventory_balance_remarks ON inventory_balance(tenant_id, last_edited_at);
CREATE INDEX idx_gate_inward_verification ON gate_inward_entries(tenant_id, overall_verification_status);
CREATE INDEX idx_gate_material_verification ON gate_inward_entries(tenant_id, material_verification_status);
CREATE INDEX idx_grn_items_quality_status ON grn_items(tenant_id, quality_status);
CREATE INDEX idx_grn_items_supplier_batch ON grn_items(tenant_id, supplier_batch_number);
CREATE INDEX idx_documents_file_category ON documents(tenant_id, file_category);
CREATE INDEX idx_print_queue_status ON print_queue(tenant_id, job_status);
CREATE INDEX idx_print_queue_batch ON print_queue(tenant_id, batch_id);
CREATE INDEX idx_scan_history_context ON scan_history(tenant_id, scan_context);
CREATE INDEX idx_scan_history_device ON scan_history(tenant_id, device_id);
```

## 15. Implementation Notes

### Multi-Tenancy
- All tables include `tenant_id` for complete data isolation
- Application must enforce tenant filtering on all queries
- Consider row-level security policies for additional protection

### Data Types
- Use UUID for all primary keys to ensure global uniqueness
- DECIMAL types for financial and quantity fields to avoid floating-point errors
- JSONB for flexible schema fields (specifications, attributes, configurations)
- TEXT for large content fields (descriptions, notes, comments)

### Constraints
- Implement appropriate foreign key constraints
- Add check constraints for status fields and enums
- Use unique constraints for business keys within tenant scope

### Performance Considerations
- Index on tenant_id + frequently queried columns
- Consider partitioning large transaction tables by date
- Implement appropriate database connection pooling
- Use read replicas for reporting queries

### Security
- Implement proper access controls at database level
- Encrypt sensitive fields (bank details, personal information)
- Maintain audit trails for all critical operations
- Regular backup and disaster recovery procedures

### Data Migration
- Plan for data seeding of master data (categories, UOMs, etc.)
- Implement data validation during import/export operations
- Maintain referential integrity during bulk operations
- Consider temporal data for historical reporting

This data model provides the foundation for implementing the complete inventory management prototype with all advanced features including classification, valuation, returns management, and administrative functions. 