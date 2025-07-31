# Data Tables Reference

## Overview
This document provides a comprehensive tabular reference for all database tables required for the inventory management system, based on the detailed analysis in `data-model-requirements.md`.

## Table Index
- [Core Business Tables](#core-business-tables)
- [Product & Inventory Tables](#product--inventory-tables)
- [Purchase Management Tables](#purchase-management-tables)
- [Stock Movement Tables](#stock-movement-tables)
- [Gate Management Tables](#gate-management-tables)
- [Administrative Tables](#administrative-tables)
- [Enhanced Business Tables](#enhanced-business-tables)
- [Missing Critical Tables](#missing-critical-tables)

---

## Core Business Tables

| Table Name | Primary Key | Key Fields | Purpose | Priority | Multi-Tenant |
|------------|-------------|------------|---------|----------|--------------|
| `Tenant` | `tenant_id` | `tenant_code`, `name`, `subscription_plan`, `status` | Multi-tenant organization management | **Critical** | ✅ |
| `Organization` | `organization_id` | `tenant_id`, `name`, `code`, `enabled_features` | Sub-organization within tenant | **Critical** | ✅ |
| `User` | `user_id` | `tenant_id`, `username`, `email`, `role_id`, `department` | User management and authentication | **Critical** | ✅ |
| `Role` | `role_id` | `tenant_id`, `name`, `permissions`, `hierarchy_level` | Role-based access control | **Critical** | ✅ |
| `Permission` | `permission_id` | `tenant_id`, `permission_code`, `module`, `action` | Granular permission management | **Critical** | ✅ |

---

## Product & Inventory Tables

| Table Name | Primary Key | Key Fields | Purpose | Priority | Multi-Tenant |
|------------|-------------|------------|---------|----------|--------------|
| `ProductCategory` | `category_id` | `tenant_id`, `name`, `parent_category_id` | Product categorization hierarchy | **High** | ✅ |
| `UnitOfMeasurement` | `uom_id` | `tenant_id`, `name`, `conversion_factor`, `base_uom_id` | Units and conversions | **High** | ✅ |
| `Product` | `product_id` | `tenant_id`, `sku`, `name`, `category_id`, `item_type` | Product/item master data | **Critical** | ✅ |
| `Warehouse` | `warehouse_id` | `tenant_id`, `name`, `code`, `warehouse_type` | Warehouse management | **Critical** | ✅ |
| `Location` | `location_id` | `tenant_id`, `warehouse_id`, `location_code`, `location_type` | Storage location tracking | **Critical** | ✅ |
| `Inventory` | `inventory_id` | `tenant_id`, `product_id`, `warehouse_id`, `quantity_on_hand` | Current inventory balances | **Critical** | ✅ |
| `Batch` | `batch_id` | `tenant_id`, `product_id`, `batch_number`, `expiry_date` | Batch tracking and management | **High** | ✅ |
| `SerialNumber` | `serial_id` | `tenant_id`, `product_id`, `serial_number`, `status` | Serial number tracking | **High** | ✅ |

---

## Purchase Management Tables

| Table Name | Primary Key | Key Fields | Purpose | Priority | Multi-Tenant |
|------------|-------------|------------|---------|----------|--------------|
| `Vendor` | `vendor_id` | `tenant_id`, `vendor_code`, `legal_name`, `vendor_type` | Vendor master data | **Critical** | ✅ |
| `VendorApproval` | `approval_id` | `tenant_id`, `vendor_id`, `stage`, `approver_id` | Vendor approval workflow | **High** | ✅ |
| `PurchaseOrder` | `po_id` | `tenant_id`, `po_number`, `vendor_id`, `total_amount` | Purchase order management | **Critical** | ✅ |
| `PurchaseOrderItem` | `po_item_id` | `tenant_id`, `po_id`, `product_id`, `quantity` | PO line items | **Critical** | ✅ |
| `GoodsReceiptNote` | `grn_id` | `tenant_id`, `grn_number`, `po_id`, `vendor_id` | Goods receipt tracking | **Critical** | ✅ |
| `GRNItem` | `grn_item_id` | `tenant_id`, `grn_id`, `product_id`, `received_quantity` | GRN line items | **Critical** | ✅ |

---

## Stock Movement Tables

| Table Name | Primary Key | Key Fields | Purpose | Priority | Multi-Tenant |
|------------|-------------|------------|---------|----------|--------------|
| `StockMovement` | `movement_id` | `tenant_id`, `reference_type`, `product_id`, `quantity` | All stock movement transactions | **Critical** | ✅ |
| `StockIssue` | `issue_id` | `tenant_id`, `issue_number`, `department`, `requested_by` | Stock issue management | **Critical** | ✅ |
| `StockIssueItem` | `issue_item_id` | `tenant_id`, `issue_id`, `product_id`, `quantity` | Stock issue line items | **Critical** | ✅ |
| `StockTransfer` | `transfer_id` | `tenant_id`, `transfer_number`, `source_warehouse_id` | Inter-warehouse transfers | **Critical** | ✅ |

---

## Gate Management Tables

| Table Name | Primary Key | Key Fields | Purpose | Priority | Multi-Tenant |
|------------|-------------|------------|---------|----------|--------------|
| `GateLocation` | `gate_id` | `tenant_id`, `name`, `gate_type`, `operating_hours` | Gate location management | **Medium** | ✅ |
| `GateInwardEntry` | `entry_id` | `tenant_id`, `gate_id`, `vehicle_number`, `linked_po_id` | Inward gate entries | **Medium** | ✅ |
| `VisitorEntry` | `visitor_id` | `tenant_id`, `gate_id`, `visitor_name`, `purpose` | Visitor management | **Medium** | ✅ |

---

## Administrative Tables

| Table Name | Primary Key | Key Fields | Purpose | Priority | Multi-Tenant |
|------------|-------------|------------|---------|----------|--------------|
| `Invoice` | `invoice_id` | `tenant_id`, `invoice_number`, `vendor_id`, `total_amount` | Invoice management | **High** | ✅ |
| `AuditLog` | `log_id` | `tenant_id`, `user_id`, `action`, `entity_type` | System audit trail | **Critical** | ✅ |
| `FeatureConfig` | `config_id` | `tenant_id`, `feature_id`, `is_enabled`, `configuration` | Feature configuration | **Medium** | ✅ |
| `PolicySetting` | `policy_id` | `tenant_id`, `policy_type`, `policy_name`, `policy_value` | Business policy settings | **Medium** | ✅ |

---

## Enhanced Business Tables

| Table Name | Primary Key | Key Fields | Purpose | Priority | Multi-Tenant |
|------------|-------------|------------|---------|----------|--------------|
| `TaxConfiguration` | `tax_config_id` | `tenant_id`, `tax_type`, `tax_rate`, `effective_from` | Indian tax management | **High** | ✅ |
| `BatchMaster` | `batch_id` | `tenant_id`, `product_id`, `batch_number`, `quality_status` | Enhanced batch tracking | **High** | ✅ |
| `Document` | `document_id` | `tenant_id`, `entity_type`, `entity_id`, `file_path` | Document management | **High** | ✅ |
| `DocumentVersion` | `version_id` | `tenant_id`, `document_id`, `version_number` | Document versioning | **Medium** | ✅ |

---

## Missing Critical Tables

> ⚠️ **IMPORTANT**: The following tables are **COMPLETELY MISSING** from the current implementation but are **REQUIRED** for full prototype functionality.

### Purchase Requisition Module (Priority: **CRITICAL**)

| Table Name | Primary Key | Key Fields | Purpose | Impact | Multi-Tenant |
|------------|-------------|------------|---------|--------|--------------|
| `PurchaseRequisition` | `pr_id` | `tenant_id`, `pr_number`, `requestor_id`, `status` | Purchase requisition workflow | **High** | ✅ |
| `PurchaseRequisitionItem` | `pr_item_id` | `tenant_id`, `pr_id`, `product_id`, `quantity` | PR line items | **High** | ✅ |

### Approval Workflow Engine (Priority: **CRITICAL**)

| Table Name | Primary Key | Key Fields | Purpose | Impact | Multi-Tenant |
|------------|-------------|------------|---------|--------|--------------|
| `ApprovalWorkflow` | `workflow_id` | `tenant_id`, `workflow_name`, `entity_type` | Workflow definitions | **High** | ✅ |
| `ApprovalWorkflowStep` | `step_id` | `tenant_id`, `workflow_id`, `step_order`, `approver_type` | Workflow step configuration | **High** | ✅ |
| `ApprovalInstance` | `approval_id` | `tenant_id`, `workflow_id`, `entity_id`, `status` | Runtime workflow instances | **High** | ✅ |
| `ApprovalStepHistory` | `history_id` | `tenant_id`, `approval_id`, `approver_id`, `action` | Approval audit trail | **High** | ✅ |

### Quality Management System (Priority: **CRITICAL**)

| Table Name | Primary Key | Key Fields | Purpose | Impact | Multi-Tenant |
|------------|-------------|------------|---------|--------|--------------|
| `QualityInspection` | `inspection_id` | `tenant_id`, `inspection_number`, `entity_type` | Quality inspection management | **High** | ✅ |
| `QualityInspectionItem` | `inspection_item_id` | `tenant_id`, `inspection_id`, `product_id`, `result` | Item-level quality results | **High** | ✅ |
| `QualityParameter` | `parameter_id` | `tenant_id`, `product_id`, `parameter_name` | Quality parameter definitions | **Medium** | ✅ |
| `QualityTestResult` | `test_result_id` | `tenant_id`, `inspection_item_id`, `parameter_id` | Test result records | **Medium** | ✅ |

### Notification System (Priority: **HIGH**)

| Table Name | Primary Key | Key Fields | Purpose | Impact | Multi-Tenant |
|------------|-------------|------------|---------|--------|--------------|
| `NotificationRule` | `rule_id` | `tenant_id`, `rule_name`, `trigger_event` | Notification rule configuration | **Medium** | ✅ |
| `Notification` | `notification_id` | `tenant_id`, `recipient_id`, `title`, `status` | Notification instances | **Medium** | ✅ |

### Returns Management (Priority: **HIGH**)

| Table Name | Primary Key | Key Fields | Purpose | Impact | Multi-Tenant |
|------------|-------------|------------|---------|--------|--------------|
| `ReturnRequest` | `return_id` | `tenant_id`, `return_number`, `return_type`, `status` | Return request management | **Medium** | ✅ |
| `ReturnItem` | `return_item_id` | `tenant_id`, `return_id`, `product_id`, `return_quantity` | Return line items | **Medium** | ✅ |

---

## Table Relationships Summary

### Core Relationships
```
Tenant (1) ←→ (N) Organization
Tenant (1) ←→ (N) User
User (N) ←→ (N) Role
Organization (1) ←→ (N) Warehouse
Warehouse (1) ←→ (N) Location
Product (1) ←→ (N) Inventory
```

### Purchase Flow Relationships
```
PurchaseRequisition (1) ←→ (N) PurchaseOrder
PurchaseOrder (1) ←→ (N) PurchaseOrderItem
PurchaseOrder (1) ←→ (N) GoodsReceiptNote
GoodsReceiptNote (1) ←→ (N) GRNItem
```

### Approval Flow Relationships
```
ApprovalWorkflow (1) ←→ (N) ApprovalWorkflowStep
ApprovalWorkflow (1) ←→ (N) ApprovalInstance
ApprovalInstance (1) ←→ (N) ApprovalStepHistory
```

### Quality Management Relationships
```
QualityInspection (1) ←→ (N) QualityInspectionItem
QualityInspectionItem (1) ←→ (N) QualityTestResult
Product (1) ←→ (N) QualityParameter
```

---

## Implementation Statistics

### Current vs Required Tables

| **Category** | **Current** | **Required** | **Missing** | **Gap %** |
|-------------|-------------|-------------|-------------|-----------|
| **Core Business** | 5 | 5 | 0 | 0% |
| **Product & Inventory** | 6 | 8 | 2 | 25% |
| **Purchase Management** | 6 | 6 | 0 | 0% |
| **Stock Movement** | 4 | 4 | 0 | 0% |
| **Gate Management** | 2 | 3 | 1 | 33% |
| **Administrative** | 4 | 4 | 0 | 0% |
| **Purchase Requisition** | 0 | 2 | 2 | 100% |
| **Approval Workflows** | 0 | 4 | 4 | 100% |
| **Quality Management** | 0 | 4 | 4 | 100% |
| **Notification System** | 0 | 2 | 2 | 100% |
| **Returns Management** | 0 | 2 | 2 | 100% |
| **Enhanced Features** | 2 | 4 | 2 | 50% |

### **Overall Summary**
- **Current Tables**: 29 tables implemented
- **Required Tables**: 47 tables needed
- **Missing Tables**: 18 tables (**38% gap**)
- **Critical Missing**: 12 tables
- **High Priority Missing**: 4 tables
- **Medium Priority Missing**: 2 tables

---

## Database Design Considerations

### Indexing Strategy
| **Index Type** | **Fields** | **Purpose** | **Priority** |
|---------------|------------|-------------|-------------|
| **Primary Key** | All `*_id` fields | Unique identification | **Critical** |
| **Tenant Isolation** | `tenant_id` on all tables | Multi-tenant data separation | **Critical** |
| **Foreign Keys** | All `*_id` references | Relationship integrity | **Critical** |
| **Business Keys** | `po_number`, `grn_number`, `sku` | Business entity lookup | **High** |
| **Status Fields** | `status` columns | Workflow filtering | **High** |
| **Date Fields** | `created_at`, `updated_at` | Temporal queries | **Medium** |

### Performance Considerations
| **Table** | **Expected Volume** | **Partitioning** | **Archival** |
|-----------|-------------------|------------------|-------------|
| `StockMovement` | Very High | By date | 2 years |
| `AuditLog` | Very High | By date | 7 years |
| `Notification` | High | By date | 1 year |
| `ApprovalStepHistory` | High | By tenant | 5 years |
| `QualityTestResult` | High | By product | 3 years |
| `Product` | Medium | By tenant | None |
| `PurchaseOrder` | Medium | By tenant | 10 years |

### Security Requirements
| **Security Level** | **Tables** | **Encryption** | **Access Control** |
|-------------------|------------|----------------|-------------------|
| **Highly Sensitive** | User passwords, Bank details | AES-256 | Admin only |
| **Sensitive** | Financial data, Personal info | TDE | Role-based |
| **Confidential** | Business data | At rest | Tenant-based |
| **Internal** | Configuration data | In transit | Department-based |

---

## Migration Strategy

### Phase 1: Critical Tables (Weeks 1-4)
- Implement missing Purchase Requisition tables
- Create Approval Workflow engine tables
- Add Quality Management foundation tables

### Phase 2: Enhanced Features (Weeks 5-8)
- Implement Document Management tables
- Add Notification System tables
- Create Returns Management tables

### Phase 3: Optimization (Weeks 9-12)
- Enhance existing tables with missing fields
- Implement performance optimizations
- Add advanced indexing strategies

### Phase 4: Integration (Weeks 13-16)
- Complete data migration from existing system
- Implement cross-table relationships
- Perform comprehensive testing

---

## Compliance & Regulatory Requirements

### Indian Regulations
| **Regulation** | **Affected Tables** | **Key Fields** | **Compliance Level** |
|---------------|-------------------|----------------|-------------------|
| **GST** | `TaxConfiguration`, `Invoice`, `PurchaseOrder` | `cgst_rate`, `sgst_rate`, `igst_rate` | **Mandatory** |
| **TDS** | `Invoice`, `Vendor` | `tds_rate`, `tds_amount` | **Mandatory** |
| **HSN Codes** | `Product`, `InvoiceItem` | `hsn_code` | **Mandatory** |
| **MSME** | `Vendor` | `msme_number` | **Optional** |

### Data Protection
| **Requirement** | **Implementation** | **Tables Affected** | **Priority** |
|---------------|-------------------|-------------------|-------------|
| **PII Protection** | Field-level encryption | `User`, `Vendor`, `VisitorEntry` | **High** |
| **Data Retention** | Automated archival | `AuditLog`, `Notification` | **Medium** |
| **Right to be Forgotten** | Soft delete + anonymization | All user-related tables | **High** |
| **Data Portability** | Export APIs | All business tables | **Medium** |

---

This comprehensive table reference provides a complete overview of the database structure required for the inventory management system. Use this as a guide for implementation, migration planning, and system architecture decisions. 