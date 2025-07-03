import type { Invoice, InvoiceItem, InvoiceAttachment } from "@/types/invoice"

export const mockInvoices: Invoice[] = [
  {
    invoice_id: "inv-001",
    organization_id: "org-123",
    invoice_number: "INV-2024-001",
    invoice_date: "2024-01-15",
    vendor_id: "vendor-001",
    vendor_name: "ABC Suppliers Pvt Ltd",
    po_reference: "PO-2024-001",
    grn_reference: "GRN-2024-001",
    
    currency: "INR",
    exchange_rate: 1,
    subtotal_amount: 50000,
    handling_charges: 500,
    other_charges: 200,
    discount_amount: 0,
    tax_amount: 9126,
    total_amount: 59826,
    
    payment_terms: "Net 30",
    due_date: "2024-02-14",
    payment_status: "Paid",
    
    transporter_name: "Quick Transport Services",
    vehicle_number: "MH-12-AB-1234",
    delivery_mode: "Road",
    
    gst_type: "CGST+SGST",
    place_of_supply: "Maharashtra",
    
    status: "Finalized",
    
    created_at: "2024-01-15T10:30:00Z",
    updated_at: "2024-01-15T10:30:00Z",
    created_by: "user-001",
    
    items: [
      {
        invoice_item_id: "inv-item-001",
        invoice_id: "inv-001",
        product_id: "prod-001",
        product_name: "Raw Material A",
        product_sku: "RM-001",
        description: "High grade raw material",
        hsn_code: "12345678",
        
        quantity: 100,
        unit: "KG",
        unit_price: 500,
        
        discount_percent: 0,
        discount_amount: 0,
        taxable_amount: 50000,
        
        tax_rate: 18,
        tax_amount: 9000,
        cgst_rate: 9,
        cgst_amount: 4500,
        sgst_rate: 9,
        sgst_amount: 4500,
        igst_rate: 0,
        igst_amount: 0,
        
        subtotal: 50000,
        total_amount: 59000,
        
        po_item_id: "po-item-001",
        grn_item_id: "grn-item-001"
      }
    ],
    attachments: [
      {
        attachment_id: "att-001",
        invoice_id: "inv-001",
        file_name: "invoice_001.pdf",
        file_type: "application/pdf",
        file_size: "256KB",
        upload_date: "2024-01-15T10:30:00Z",
        uploaded_by: "user-001",
        url: "/uploads/invoices/invoice_001.pdf",
        document_type: "Invoice"
      }
    ]
  },
  {
    invoice_id: "inv-002",
    organization_id: "org-123",
    invoice_number: "INV-2024-002",
    invoice_date: "2024-01-20",
    vendor_id: "vendor-002",
    vendor_name: "XYZ Trading Co",
    po_reference: "PO-2024-003",
    grn_reference: null,
    
    currency: "INR",
    exchange_rate: 1,
    subtotal_amount: 75000,
    handling_charges: 1000,
    other_charges: 0,
    discount_amount: 1000,
    tax_amount: 13500,
    total_amount: 88500,
    
    payment_terms: "Net 15",
    due_date: "2024-02-04",
    payment_status: "Pending",
    
    transporter_name: "Fast Logistics",
    vehicle_number: "GJ-01-CD-5678",
    delivery_mode: "Road",
    
    gst_type: "IGST",
    place_of_supply: "Gujarat",
    
    status: "Finalized",
    
    created_at: "2024-01-20T14:00:00Z",
    updated_at: "2024-01-20T14:00:00Z",
    created_by: "user-002",
    
    items: [
      {
        invoice_item_id: "inv-item-002",
        invoice_id: "inv-002",
        product_id: "prod-002",
        product_name: "Finished Product B",
        product_sku: "FP-002",
        description: "Premium finished product",
        hsn_code: "87654321",
        
        quantity: 50,
        unit: "PCS",
        unit_price: 1500,
        
        discount_percent: 0,
        discount_amount: 0,
        taxable_amount: 75000,
        
        tax_rate: 18,
        tax_amount: 13500,
        cgst_rate: 0,
        cgst_amount: 0,
        sgst_rate: 0,
        sgst_amount: 0,
        igst_rate: 18,
        igst_amount: 13500,
        
        subtotal: 75000,
        total_amount: 88500,
        
        po_item_id: "po-item-003",
        grn_item_id: null
      }
    ],
    attachments: []
  },
  {
    invoice_id: "inv-003",
    organization_id: "org-123",
    invoice_number: "INV-2024-003",
    invoice_date: "2024-01-25",
    vendor_id: "vendor-003",
    vendor_name: "PQR Industries",
    po_reference: null,
    grn_reference: "GRN-2024-005",
    
    currency: "INR",
    exchange_rate: 1,
    subtotal_amount: 125000,
    handling_charges: 2000,
    other_charges: 500,
    discount_amount: 2500,
    tax_amount: 22500,
    total_amount: 147500,
    
    payment_terms: "Immediate",
    due_date: "2024-01-25",
    payment_status: "Overdue",
    
    transporter_name: null,
    vehicle_number: null,
    delivery_mode: null,
    
    gst_type: "CGST+SGST",
    place_of_supply: "Maharashtra",
    
    status: "Draft",
    
    created_at: "2024-01-25T09:15:00Z",
    updated_at: "2024-01-25T09:15:00Z",
    created_by: "user-001",
    
    items: [
      {
        invoice_item_id: "inv-item-003",
        invoice_id: "inv-003",
        product_id: "prod-003",
        product_name: "Raw Material C",
        product_sku: "RM-003",
        description: "Standard raw material",
        hsn_code: "11223344",
        
        quantity: 200,
        unit: "KG",
        unit_price: 250,
        
        discount_percent: 2,
        discount_amount: 1000,
        taxable_amount: 49000,
        
        tax_rate: 18,
        tax_amount: 8820,
        cgst_rate: 9,
        cgst_amount: 4410,
        sgst_rate: 9,
        sgst_amount: 4410,
        igst_rate: 0,
        igst_amount: 0,
        
        subtotal: 50000,
        total_amount: 57820,
        
        po_item_id: null,
        grn_item_id: "grn-item-005"
      },
      {
        invoice_item_id: "inv-item-004",
        invoice_id: "inv-003",
        product_id: "prod-004",
        product_name: "Semi-finished Product D",
        product_sku: "SF-004",
        description: "Intermediate product",
        hsn_code: "55667788",
        
        quantity: 75,
        unit: "PCS",
        unit_price: 1000,
        
        discount_percent: 2,
        discount_amount: 1500,
        taxable_amount: 73500,
        
        tax_rate: 18,
        tax_amount: 13230,
        cgst_rate: 9,
        cgst_amount: 6615,
        sgst_rate: 9,
        sgst_amount: 6615,
        igst_rate: 0,
        igst_amount: 0,
        
        subtotal: 75000,
        total_amount: 86730,
        
        po_item_id: null,
        grn_item_id: "grn-item-006"
      }
    ],
    attachments: []
  },
  {
    invoice_id: "inv-004",
    organization_id: "org-123",
    invoice_number: "INV-2024-004",
    invoice_date: "2024-02-01",
    vendor_id: "vendor-001",
    vendor_name: "ABC Suppliers Pvt Ltd",
    po_reference: "PO-2024-005",
    grn_reference: "GRN-2024-008",
    
    currency: "INR",
    exchange_rate: 1,
    subtotal_amount: 35000,
    handling_charges: 300,
    other_charges: 0,
    discount_amount: 0,
    tax_amount: 6354,
    total_amount: 41654,
    
    payment_terms: "Net 30",
    due_date: "2024-03-02",
    payment_status: "Partial",
    
    transporter_name: "City Logistics",
    vehicle_number: "MH-04-EF-9012",
    delivery_mode: "Road",
    
    gst_type: "CGST+SGST",
    place_of_supply: "Maharashtra",
    
    status: "Finalized",
    
    created_at: "2024-02-01T11:45:00Z",
    updated_at: "2024-02-01T11:45:00Z",
    created_by: "user-002",
    
    items: [
      {
        invoice_item_id: "inv-item-005",
        invoice_id: "inv-004",
        product_id: "prod-005",
        product_name: "Consumable E",
        product_sku: "CON-005",
        description: "Office consumables",
        hsn_code: "99887766",
        
        quantity: 500,
        unit: "PCS",
        unit_price: 70,
        
        discount_percent: 0,
        discount_amount: 0,
        taxable_amount: 35000,
        
        tax_rate: 18,
        tax_amount: 6300,
        cgst_rate: 9,
        cgst_amount: 3150,
        sgst_rate: 9,
        sgst_amount: 3150,
        igst_rate: 0,
        igst_amount: 0,
        
        subtotal: 35000,
        total_amount: 41300,
        
        po_item_id: "po-item-005",
        grn_item_id: "grn-item-008"
      }
    ],
    attachments: [
      {
        attachment_id: "att-002",
        invoice_id: "inv-004",
        file_name: "invoice_004.pdf",
        file_type: "application/pdf",
        file_size: "189KB",
        upload_date: "2024-02-01T11:45:00Z",
        uploaded_by: "user-002",
        url: "/uploads/invoices/invoice_004.pdf",
        document_type: "Invoice"
      }
    ]
  },
  {
    invoice_id: "inv-005",
    organization_id: "org-123",
    invoice_number: "INV-2024-005",
    invoice_date: "2024-02-05",
    vendor_id: "vendor-004",
    vendor_name: "LMN Enterprises",
    po_reference: "PO-2024-007",
    grn_reference: null,
    
    currency: "INR",
    exchange_rate: 1,
    subtotal_amount: 95000,
    handling_charges: 1500,
    other_charges: 300,
    discount_amount: 0,
    tax_amount: 17424,
    total_amount: 114224,
    
    payment_terms: "Net 45",
    due_date: "2024-03-21",
    payment_status: "Pending",
    
    transporter_name: "Express Cargo",
    vehicle_number: "KA-05-GH-3456",
    delivery_mode: "Air",
    
    gst_type: "IGST",
    place_of_supply: "Karnataka",
    
    status: "Cancelled",
    
    created_at: "2024-02-05T16:20:00Z",
    updated_at: "2024-02-06T10:00:00Z",
    created_by: "user-001",
    
    items: [
      {
        invoice_item_id: "inv-item-006",
        invoice_id: "inv-005",
        product_id: "prod-006",
        product_name: "Asset F",
        product_sku: "AST-006",
        description: "Manufacturing equipment part",
        hsn_code: "84713000",
        
        quantity: 5,
        unit: "PCS",
        unit_price: 19000,
        
        discount_percent: 0,
        discount_amount: 0,
        taxable_amount: 95000,
        
        tax_rate: 18,
        tax_amount: 17100,
        cgst_rate: 0,
        cgst_amount: 0,
        sgst_rate: 0,
        sgst_amount: 0,
        igst_rate: 18,
        igst_amount: 17100,
        
        subtotal: 95000,
        total_amount: 112100,
        
        po_item_id: "po-item-007",
        grn_item_id: null
      }
    ],
    attachments: []
  }
]

export const mockVendors = [
  { vendor_id: "vendor-001", name: "ABC Suppliers Pvt Ltd", gst_number: "27AABCU9603R1ZM" },
  { vendor_id: "vendor-002", name: "XYZ Trading Co", gst_number: "24AABCU9603R2ZN" },
  { vendor_id: "vendor-003", name: "PQR Industries", gst_number: "27AABCU9603R3ZO" },
  { vendor_id: "vendor-004", name: "LMN Enterprises", gst_number: "29AABCU9603R4ZP" }
]