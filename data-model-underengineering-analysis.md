# Data Model Underengineering Analysis

## Executive Summary

After analyzing the prototype UI implementation against the current data model (`types/inventory-model.ts`), I've identified several significant areas where the data model appears to be underengineered compared to the features shown in the UI. The prototype implements many advanced features that lack proper database support, relying heavily on mock data structures that aren't reflected in the core data model.

## Critical Gaps Identified

### 1. **Vendor Management System**

**UI Features Present:**
- Comprehensive vendor profiles with multi-tier approval workflows
- Vendor performance metrics and scoring
- Vendor classification (A/B/C tiers, Critical/Non-Critical categories)
- Multi-contact management per vendor
- Bank details and financial information
- Document management and verification
- Vendor status workflow (Draft → Under Review → Approved → Active)

**Data Model Gaps:**
- No vendor tables or entities in the core data model
- `supplier_id` referenced in `GoodsReceipt` but no `Supplier` entity defined
- No vendor approval workflow tables
- No vendor performance tracking tables
- No vendor document management tables
- No vendor classification/scoring system

**Required Tables:**
```sql
- vendors (with all profile fields)
- vendor_contacts
- vendor_bank_details
- vendor_documents
- vendor_approvals
- vendor_performance_metrics
- vendor_classifications
```

### 2. **Purchase Order Management**

**UI Features Present:**
- Complete PO lifecycle management
- Multi-line item support with tax calculations
- PO status tracking (Open, Partially Received, Closed, Cancelled)
- Payment terms and currency management
- Link to vendor system
- Integration with GRN

**Data Model Gaps:**
- No purchase order tables
- No PO line items table
- No PO approval workflow
- No currency/payment terms management

**Required Tables:**
```sql
- purchase_orders
- purchase_order_items
- purchase_order_approvals
- currencies
- payment_terms
```

### 3. **Product/Item Master Extensions**

**UI Features Present:**
- Multi-tier pricing (cost, selling, MRP, minimum selling price)
- Price tiers for different customer groups
- Tax management (category, rate, inclusive/exclusive)
- Custom attributes with dynamic types
- Product specifications as structured data
- Multi-currency pricing
- Manufacturer information
- Image/media management
- Packaging information
- Multiple units of measurement per product

**Data Model Gaps:**
- No pricing tables (only single fields assumed)
- No tax configuration tables
- No custom attributes system
- No specifications storage
- No manufacturer entity
- No media/image management tables
- No packaging configuration
- No price tier management

**Required Tables:**
```sql
- product_prices
- product_price_tiers
- tax_configurations
- product_tax_mappings
- product_attributes
- product_attribute_values
- product_specifications
- manufacturers
- product_media
- product_packaging
- product_uom_conversions
```

### 4. **Inventory Valuation**

**UI Features Present:**
- Multiple valuation methods (FIFO, LIFO, Average, Standard Cost)
- Historical cost tracking
- Valuation by warehouse
- Cost variance analysis
- Period-end closing values

**Data Model Gaps:**
- No cost tracking tables
- No valuation method configuration
- No historical cost data
- No period closing tables

**Required Tables:**
```sql
- inventory_costs
- cost_methods
- inventory_valuations
- valuation_history
- period_closings
```

### 5. **Advanced Warehouse Features**

**UI Features Present:**
- Location capacity management
- Location occupancy tracking
- Location types (Rack, Bin, Floor, etc.)
- Location status (Active, Inactive, Maintenance)
- Warehouse types and classifications

**Data Model Gaps:**
- Basic location structure exists but missing:
  - Capacity fields
  - Occupancy tracking
  - Location types
  - Maintenance scheduling

**Required Fields/Tables:**
```sql
- location_types
- location_capacity_rules
- warehouse_types
- maintenance_schedules
```

### 6. **Quality Control & Inspection**

**UI Features Present (in GRN):**
- Quality status per item (Passed/Failed)
- Accepted vs Rejected quantities
- Inspection remarks
- QC document attachments

**Data Model Gaps:**
- Basic quality_status field exists but missing:
  - Detailed inspection records
  - QC test parameters
  - Rejection reasons
  - QC workflows

**Required Tables:**
```sql
- quality_inspections
- inspection_parameters
- inspection_results
- rejection_reasons
- qc_documents
```

### 7. **Document Management**

**UI Features Present:**
- File attachments for GRN
- Document types and verification status
- User tracking for uploads
- Multiple document formats support

**Data Model Gaps:**
- No document management system
- No file storage references
- No document verification workflow

**Required Tables:**
```sql
- documents
- document_types
- document_verifications
- entity_documents (polymorphic association)
```

### 8. **User & Access Management**

**UI Features Present:**
- User references in various entities (created_by, received_by, inspected_by)
- Approval workflows with approver tracking
- Role-based feature access

**Data Model Gaps:**
- No user tables
- No role/permission system
- No approval delegation

**Required Tables:**
```sql
- users
- roles
- permissions
- role_permissions
- user_roles
- approval_delegations
```

### 9. **Invoice Management**

**UI Features Present:**
- Invoice creation and tracking
- Link to GRN and PO
- Tax calculations
- Payment tracking

**Data Model Gaps:**
- No invoice tables
- No payment tracking
- No tax calculation tables

**Required Tables:**
```sql
- invoices
- invoice_items
- invoice_taxes
- payments
- payment_methods
```

### 10. **Notification System**

**UI Features Present:**
- Low stock alerts
- Approval notifications
- System alerts

**Data Model Gaps:**
- No notification tables
- No alert configuration
- No notification preferences

**Required Tables:**
```sql
- notifications
- notification_types
- notification_preferences
- alert_rules
```

## Performance Considerations

### Missing Indexes
Based on the UI queries, these indexes would be critical:
- `idx_inventory_warehouse_product` on inventory(warehouse_id, product_id)
- `idx_stock_movement_dates` on stock_movement(movement_date)
- `idx_product_sku` on product(sku)
- `idx_batch_expiry` on batch(expiry_date)
- Composite indexes for common filter combinations

### Missing Audit/History Tables
- No audit trail for critical changes
- No inventory snapshot tables for historical reporting
- No price change history

## Hardcoded Values That Need Database Support

1. **Item Types**: Currently enum in code, should be configurable
2. **Movement Types**: Hardcoded in enum, needs expansion
3. **Status Values**: Various status enums should be configurable
4. **Document Types**: Hardcoded in UI, needs database table
5. **Warehouse Types**: Hardcoded strings, needs configuration

## Data Integrity Concerns

1. **No Foreign Key Constraints** defined for:
   - organization_id references
   - Cross-entity relationships
   
2. **Missing Unique Constraints**:
   - SKU per organization
   - Warehouse code per organization
   - Vendor code uniqueness

3. **No Check Constraints**:
   - Quantity validations
   - Date validations (expiry > manufactured)
   - Status transitions

## Recommendations

1. **Immediate Priority**:
   - Implement vendor management tables
   - Add purchase order structure
   - Create user/role tables
   - Add document management

2. **Short-term**:
   - Extend product master with pricing/tax tables
   - Add quality control tables
   - Implement notification system
   - Add audit tables

3. **Long-term**:
   - Implement full valuation system
   - Add advanced warehouse features
   - Create configurable workflow engine
   - Add reporting data marts

## Conclusion

The current data model covers only basic inventory tracking. The UI prototype shows a much more sophisticated system that would require significant database schema expansion to properly support. The gap between UI features and data model is substantial, particularly in areas like vendor management, purchasing, quality control, and financial tracking.