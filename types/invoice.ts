export interface Invoice {
  invoice_id: string
  organization_id: string
  invoice_number: string
  invoice_date: string
  vendor_id: string
  vendor_name?: string
  po_reference: string | null
  grn_reference: string | null
  
  currency: string
  exchange_rate: number
  subtotal_amount: number
  handling_charges: number
  other_charges: number
  discount_amount: number
  tax_amount: number
  total_amount: number
  
  payment_terms: string
  due_date: string
  payment_status: "Pending" | "Partial" | "Paid" | "Overdue"
  
  transporter_name: string | null
  vehicle_number: string | null
  delivery_mode: string | null
  
  gst_type: "IGST" | "CGST+SGST" | "Exempt"
  place_of_supply: string
  
  status: "Draft" | "Finalized" | "Cancelled"
  
  created_at: string
  updated_at: string
  created_by: string
  
  items: InvoiceItem[]
  attachments: InvoiceAttachment[]
}

export interface InvoiceItem {
  invoice_item_id: string
  invoice_id: string
  product_id: string
  product_name?: string
  product_sku?: string
  description: string
  hsn_code: string
  
  quantity: number
  unit: string
  unit_price: number
  
  discount_percent: number
  discount_amount: number
  taxable_amount: number
  
  tax_rate: number
  tax_amount: number
  cgst_rate: number
  cgst_amount: number
  sgst_rate: number
  sgst_amount: number
  igst_rate: number
  igst_amount: number
  
  subtotal: number
  total_amount: number
  
  po_item_id: string | null
  grn_item_id: string | null
}

export interface InvoiceAttachment {
  attachment_id: string
  invoice_id: string
  file_name: string
  file_type: string
  file_size: string
  upload_date: string
  uploaded_by: string
  url: string
  document_type: "Invoice" | "Supporting Document"
}

export interface OCRInvoiceData {
  extracted_data: {
    invoice_number: string | null
    invoice_date: string | null
    vendor_name: string | null
    vendor_gst: string | null
    total_amount: number | null
    tax_amount: number | null
    items: OCRLineItem[]
    confidence_scores: {
      [key: string]: number
    }
  }
  suggested_po_matches: Array<{
    po_id: string
    po_number: string
    confidence: number
  }>
  suggested_grn_matches: Array<{
    grn_id: string
    grn_number: string
    confidence: number
  }>
  ocr_status: "Processing" | "Completed" | "Failed"
  ocr_errors: string[]
}

export interface OCRLineItem {
  description: string
  quantity: number | null
  unit_price: number | null
  tax_rate: number | null
  amount: number | null
  confidence: number
}

export interface InvoiceListFilter {
  search: string
  vendor_id: string | null
  status: string | null
  date_from: string | null
  date_to: string | null
  po_reference: string | null
  grn_reference: string | null
}