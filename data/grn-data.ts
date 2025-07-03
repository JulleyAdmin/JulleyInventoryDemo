// Goods Receipt Note (GRN) data for drone manufacturing

export interface Vendor {
  id: string
  name: string
  code: string
  contactPerson: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  country: string
  pincode: string
  gstNumber: string
  status: "Active" | "Inactive"
}

export interface PurchaseOrder {
  id: string
  poNumber: string
  vendor: string
  date: string
  expectedDelivery: string
  status: "Open" | "Partially Received" | "Closed" | "Cancelled"
  totalAmount: number
  currency: string
  paymentTerms: string
  items: POItem[]
}

export interface POItem {
  id: string
  itemCode: string
  itemName: string
  quantity: number
  receivedQuantity: number
  uom: string
  rate: number
  tax: number
  total: number
}

export interface GoodsReceiptNote {
  id: string
  grnNumber: string
  poReference: string
  vendor: string
  receiptDate: string
  invoiceNumber: string
  invoiceDate: string
  deliveryNoteNumber: string
  warehouseId: string
  warehouseName: string
  receivedBy: string
  inspectedBy: string
  status: "Pending" | "Approved" | "Rejected"
  remarks: string
  totalAmount: number
  totalTax: number
  grandTotal: number
  items: GRNItem[]
  attachments: Attachment[]
}

export interface GRNItem {
  id: string
  itemCode: string
  itemName: string
  poQuantity: number
  receivedQuantity: number
  acceptedQuantity: number
  rejectedQuantity: number
  uom: string
  batchNumber: string
  expiryDate: string | null
  rate: number
  taxRate: number
  taxAmount: number
  total: number
  remarks: string
  locationCode: string
}

export interface Attachment {
  id: string
  fileName: string
  fileType: string
  uploadDate: string
  uploadedBy: string
  fileSize: string
  url: string
}

// Vendor data
export const vendorData: Vendor[] = [
  {
    id: "VEN001",
    name: "SkySupply India",
    code: "SSI",
    contactPerson: "Rajesh Kumar",
    email: "rajesh@skysupply.in",
    phone: "+91-9876543210",
    address: "42 Tech Park, Electronic City",
    city: "Bangalore",
    state: "Karnataka",
    country: "India",
    pincode: "560100",
    gstNumber: "29AABCS1234Z1Z5",
    status: "Active",
  },
  {
    id: "VEN002",
    name: "AeroParts Co.",
    code: "APC",
    contactPerson: "Michael Chen",
    email: "mchen@aeroparts.com",
    phone: "+1-408-555-1234",
    address: "1250 Aviation Avenue",
    city: "San Jose",
    state: "California",
    country: "USA",
    pincode: "95110",
    gstNumber: "N/A",
    status: "Active",
  },
  {
    id: "VEN003",
    name: "Vital Innovations",
    code: "VTI",
    contactPerson: "Sophia Wang",
    email: "sophia@vitalinnovations.com",
    phone: "+86-21-5555-8888",
    address: "888 Technology Road, Pudong District",
    city: "Shanghai",
    country: "China",
    state: "Shanghai",
    pincode: "200120",
    gstNumber: "N/A",
    status: "Active",
  },
]

// Purchase Order data
export const purchaseOrderData: PurchaseOrder[] = [
  {
    id: "PO001",
    poNumber: "PO-2023-001",
    vendor: "VEN001",
    date: "2023-04-10",
    expectedDelivery: "2023-04-25",
    status: "Partially Received",
    totalAmount: 12500.0,
    currency: "INR",
    paymentTerms: "Net 30",
    items: [
      {
        id: "POI001",
        itemCode: "FC-X500",
        itemName: "Flight Controller X500 Pro",
        quantity: 20,
        receivedQuantity: 20,
        uom: "EA",
        rate: 4500.0,
        tax: 18,
        total: 90000.0,
      },
      {
        id: "POI002",
        itemCode: "GPS-M8N",
        itemName: "GPS Module M8N with Compass",
        quantity: 30,
        receivedQuantity: 30,
        uom: "EA",
        rate: 1800.0,
        tax: 18,
        total: 54000.0,
      },
    ],
  },
  {
    id: "PO002",
    poNumber: "PO-2023-002",
    vendor: "VEN002",
    date: "2023-04-15",
    expectedDelivery: "2023-05-05",
    status: "Partially Received",
    totalAmount: 8500.0,
    currency: "USD",
    paymentTerms: "Net 45",
    items: [
      {
        id: "POI003",
        itemCode: "PROP-CF-9450",
        itemName: "Carbon Fiber Propeller Set 9450",
        quantity: 50,
        receivedQuantity: 50,
        uom: "SET",
        rate: 25.0,
        tax: 0,
        total: 1250.0,
      },
      {
        id: "POI004",
        itemCode: "MTR-2306-2400",
        itemName: "Brushless Motor 2306 2400KV",
        quantity: 100,
        receivedQuantity: 80,
        uom: "EA",
        rate: 15.0,
        tax: 0,
        total: 1500.0,
      },
    ],
  },
  {
    id: "PO003",
    poNumber: "PO-2023-003",
    vendor: "VEN003",
    date: "2023-04-20",
    expectedDelivery: "2023-05-10",
    status: "Partially Received",
    totalAmount: 7200.0,
    currency: "USD",
    paymentTerms: "Net 30",
    items: [
      {
        id: "POI005",
        itemCode: "BAT-4S-5200",
        itemName: "LiPo Battery 4S 5200mAh",
        quantity: 40,
        receivedQuantity: 40,
        uom: "EA",
        rate: 50.0,
        tax: 0,
        total: 2000.0,
      },
      {
        id: "POI006",
        itemCode: "ESC-40A",
        itemName: "Electronic Speed Controller 40A",
        quantity: 80,
        receivedQuantity: 60,
        uom: "EA",
        rate: 20.0,
        tax: 0,
        total: 1600.0,
      },
    ],
  },
  {
    id: "PO004",
    poNumber: "PO-2023-004",
    vendor: "VEN001",
    date: "2023-05-01",
    expectedDelivery: "2023-05-15",
    status: "Partially Received",
    totalAmount: 9800.0,
    currency: "INR",
    paymentTerms: "Net 30",
    items: [
      {
        id: "POI007",
        itemCode: "RX-SBUS",
        itemName: "SBUS Receiver with Telemetry",
        quantity: 25,
        receivedQuantity: 25,
        uom: "EA",
        rate: 2200.0,
        tax: 18,
        total: 55000.0,
      },
      {
        id: "POI008",
        itemCode: "VTX-5.8-600",
        itemName: "5.8GHz Video Transmitter 600mW",
        quantity: 25,
        receivedQuantity: 20,
        uom: "EA",
        rate: 2800.0,
        tax: 18,
        total: 70000.0,
      },
    ],
  },
  {
    id: "PO005",
    poNumber: "PO-2023-005",
    vendor: "VEN002",
    date: "2023-05-05",
    expectedDelivery: "2023-05-20",
    status: "Partially Received",
    totalAmount: 6000.0,
    currency: "USD",
    paymentTerms: "Net 45",
    items: [
      {
        id: "POI009",
        itemCode: "CAM-4K-60",
        itemName: "4K Camera Gimbal System",
        quantity: 15,
        receivedQuantity: 10,
        uom: "EA",
        rate: 150.0,
        tax: 0,
        total: 2250.0,
      },
      {
        id: "POI010",
        itemCode: "FRM-450",
        itemName: "Quadcopter Frame 450mm",
        quantity: 20,
        receivedQuantity: 15,
        uom: "EA",
        rate: 60.0,
        tax: 0,
        total: 1200.0,
      },
    ],
  },
]

// Goods Receipt Note data
export const grnData: GoodsReceiptNote[] = [
  {
    id: "GRN001",
    grnNumber: "GRN-2023-001",
    poReference: "PO-2023-001",
    vendor: "VEN001",
    receiptDate: "2023-04-22",
    invoiceNumber: "SSI/INV/2023/042",
    invoiceDate: "2023-04-20",
    deliveryNoteNumber: "SSI/DN/2023/042",
    warehouseId: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RL",
    warehouseName: "Main Assembly Warehouse",
    receivedBy: "Amit Sharma",
    inspectedBy: "Priya Patel",
    status: "Approved",
    remarks: "All items received in good condition",
    totalAmount: 144000.0,
    totalTax: 25920.0,
    grandTotal: 169920.0,
    items: [
      {
        id: "GRNI001",
        itemCode: "FC-X500",
        itemName: "Flight Controller X500 Pro",
        poQuantity: 20,
        receivedQuantity: 20,
        acceptedQuantity: 20,
        rejectedQuantity: 0,
        uom: "EA",
        batchNumber: "FC-X500-B2023-002",
        expiryDate: "2025-04-20",
        rate: 4500.0,
        taxRate: 18,
        taxAmount: 16200.0,
        total: 90000.0,
        remarks: "QC Passed",
        locationCode: "MAW-A-01",
      },
      {
        id: "GRNI002",
        itemCode: "GPS-M8N",
        itemName: "GPS Module M8N with Compass",
        poQuantity: 30,
        receivedQuantity: 30,
        acceptedQuantity: 28,
        rejectedQuantity: 2,
        uom: "EA",
        batchNumber: "GPS-M8N-B2023-002",
        expiryDate: "2025-04-20",
        rate: 1800.0,
        taxRate: 18,
        taxAmount: 9720.0,
        total: 54000.0,
        remarks: "2 units with damaged pins",
        locationCode: "MAW-A-02",
      },
    ],
    attachments: [
      {
        id: "ATT001",
        fileName: "SSI_Invoice_042.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-04-22",
        uploadedBy: "Amit Sharma",
        fileSize: "1.2 MB",
        url: "/documents/SSI_Invoice_042.pdf",
      },
      {
        id: "ATT002",
        fileName: "QC_Report_GRN001.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-04-22",
        uploadedBy: "Priya Patel",
        fileSize: "850 KB",
        url: "/documents/QC_Report_GRN001.pdf",
      },
    ],
  },
  {
    id: "GRN002",
    grnNumber: "GRN-2023-002",
    poReference: "PO-2023-002",
    vendor: "VEN002",
    receiptDate: "2023-05-03",
    invoiceNumber: "APC-INV-5429",
    invoiceDate: "2023-04-28",
    deliveryNoteNumber: "APC-DN-5429",
    warehouseId: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RL",
    warehouseName: "Main Assembly Warehouse",
    receivedBy: "Vikram Singh",
    inspectedBy: "Neha Gupta",
    status: "Approved",
    remarks: "International shipment, customs cleared",
    totalAmount: 2750.0,
    totalTax: 0,
    grandTotal: 2750.0,
    items: [
      {
        id: "GRNI003",
        itemCode: "PROP-CF-9450",
        itemName: "Carbon Fiber Propeller Set 9450",
        poQuantity: 50,
        receivedQuantity: 50,
        acceptedQuantity: 50,
        rejectedQuantity: 0,
        uom: "SET",
        batchNumber: "PROP-CF-B2023-002",
        expiryDate: null,
        rate: 25.0,
        taxRate: 0,
        taxAmount: 0,
        total: 1250.0,
        remarks: "QC Passed",
        locationCode: "MAW-A-02",
      },
      {
        id: "GRNI004",
        itemCode: "MTR-2306-2400",
        itemName: "Brushless Motor 2306 2400KV",
        poQuantity: 100,
        receivedQuantity: 80,
        acceptedQuantity: 80,
        rejectedQuantity: 0,
        uom: "EA",
        batchNumber: "MTR-2306-B2023-002",
        expiryDate: null,
        rate: 15.0,
        taxRate: 0,
        taxAmount: 0,
        total: 1200.0,
        remarks: "Partial delivery, remaining 20 units expected next week",
        locationCode: "MAW-C-01",
      },
    ],
    attachments: [
      {
        id: "ATT003",
        fileName: "APC_Invoice_5429.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-05-03",
        uploadedBy: "Vikram Singh",
        fileSize: "1.5 MB",
        url: "/documents/APC_Invoice_5429.pdf",
      },
      {
        id: "ATT004",
        fileName: "Customs_Clearance_APC5429.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-05-03",
        uploadedBy: "Vikram Singh",
        fileSize: "2.1 MB",
        url: "/documents/Customs_Clearance_APC5429.pdf",
      },
    ],
  },
  {
    id: "GRN003",
    grnNumber: "GRN-2023-003",
    poReference: "PO-2023-003",
    vendor: "VEN003",
    receiptDate: "2023-05-08",
    invoiceNumber: "VI20230508-123",
    invoiceDate: "2023-05-02",
    deliveryNoteNumber: "VI-DN-20230502",
    warehouseId: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RL",
    warehouseName: "Main Assembly Warehouse",
    receivedBy: "Rahul Verma",
    inspectedBy: "Deepak Sharma",
    status: "Approved",
    remarks: "Express air shipment",
    totalAmount: 3600.0,
    totalTax: 0,
    grandTotal: 3600.0,
    items: [
      {
        id: "GRNI005",
        itemCode: "BAT-4S-5200",
        itemName: "LiPo Battery 4S 5200mAh",
        poQuantity: 40,
        receivedQuantity: 40,
        acceptedQuantity: 38,
        rejectedQuantity: 2,
        uom: "EA",
        batchNumber: "BAT-4S-B2023-002",
        expiryDate: "2024-05-02",
        rate: 50.0,
        taxRate: 0,
        taxAmount: 0,
        total: 1900.0,
        remarks: "2 batteries with low voltage, sent to QA",
        locationCode: "MAW-B-01",
      },
      {
        id: "GRNI006",
        itemCode: "ESC-40A",
        itemName: "Electronic Speed Controller 40A",
        poQuantity: 80,
        receivedQuantity: 60,
        acceptedQuantity: 60,
        rejectedQuantity: 0,
        uom: "EA",
        batchNumber: "ESC-40A-B2023-002",
        expiryDate: null,
        rate: 20.0,
        taxRate: 0,
        taxAmount: 0,
        total: 1200.0,
        remarks: "Partial delivery, remaining 20 units expected next shipment",
        locationCode: "MAW-B-02",
      },
    ],
    attachments: [
      {
        id: "ATT005",
        fileName: "VI_Invoice_123.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-05-08",
        uploadedBy: "Rahul Verma",
        fileSize: "980 KB",
        url: "/documents/VI_Invoice_123.pdf",
      },
      {
        id: "ATT006",
        fileName: "Battery_Test_Report.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-05-08",
        uploadedBy: "Deepak Sharma",
        fileSize: "1.3 MB",
        url: "/documents/Battery_Test_Report.pdf",
      },
    ],
  },
  {
    id: "GRN004",
    grnNumber: "GRN-2023-004",
    poReference: "PO-2023-004",
    vendor: "VEN001",
    receiptDate: "2023-05-12",
    invoiceNumber: "SSI/INV/2023/056",
    invoiceDate: "2023-05-10",
    deliveryNoteNumber: "SSI/DN/2023/056",
    warehouseId: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RL",
    warehouseName: "Main Assembly Warehouse",
    receivedBy: "Amit Sharma",
    inspectedBy: "Priya Patel",
    status: "Approved",
    remarks: "Priority delivery",
    totalAmount: 110000.0,
    totalTax: 19800.0,
    grandTotal: 129800.0,
    items: [
      {
        id: "GRNI007",
        itemCode: "RX-SBUS",
        itemName: "SBUS Receiver with Telemetry",
        poQuantity: 25,
        receivedQuantity: 25,
        acceptedQuantity: 25,
        rejectedQuantity: 0,
        uom: "EA",
        batchNumber: "RX-SBUS-B2023-002",
        expiryDate: null,
        rate: 2200.0,
        taxRate: 18,
        taxAmount: 9900.0,
        total: 55000.0,
        remarks: "QC Passed",
        locationCode: "MAW-C-01",
      },
      {
        id: "GRNI008",
        itemCode: "VTX-5.8-600",
        itemName: "5.8GHz Video Transmitter 600mW",
        poQuantity: 25,
        receivedQuantity: 20,
        acceptedQuantity: 20,
        rejectedQuantity: 0,
        uom: "EA",
        batchNumber: "VTX-5.8-B2023-002",
        expiryDate: null,
        rate: 2800.0,
        taxRate: 18,
        taxAmount: 10080.0,
        total: 56000.0,
        remarks: "Partial delivery, remaining 5 units expected next week",
        locationCode: "MAW-C-01",
      },
    ],
    attachments: [
      {
        id: "ATT007",
        fileName: "SSI_Invoice_056.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-05-12",
        uploadedBy: "Amit Sharma",
        fileSize: "1.1 MB",
        url: "/documents/SSI_Invoice_056.pdf",
      },
    ],
  },
  {
    id: "GRN005",
    grnNumber: "GRN-2023-005",
    poReference: "PO-2023-005",
    vendor: "VEN002",
    receiptDate: "2023-05-18",
    invoiceNumber: "APC-INV-5487",
    invoiceDate: "2023-05-12",
    deliveryNoteNumber: "APC-DN-5487",
    warehouseId: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RM",
    warehouseName: "QA Hold Zone",
    receivedBy: "Vikram Singh",
    inspectedBy: "Neha Gupta",
    status: "Approved",
    remarks: "High-value items, special handling",
    totalAmount: 2400.0,
    totalTax: 0,
    grandTotal: 2400.0,
    items: [
      {
        id: "GRNI009",
        itemCode: "CAM-4K-60",
        itemName: "4K Camera Gimbal System",
        poQuantity: 15,
        receivedQuantity: 10,
        acceptedQuantity: 10,
        rejectedQuantity: 0,
        uom: "EA",
        batchNumber: "CAM-4K-B2023-001",
        expiryDate: null,
        rate: 150.0,
        taxRate: 0,
        taxAmount: 0,
        total: 1500.0,
        remarks: "All units require calibration before use",
        locationCode: "QHZ-A-01",
      },
      {
        id: "GRNI010",
        itemCode: "FRM-450",
        itemName: "Quadcopter Frame 450mm",
        poQuantity: 20,
        receivedQuantity: 15,
        acceptedQuantity: 15,
        rejectedQuantity: 0,
        uom: "EA",
        batchNumber: "FRM-450-B2023-001",
        expiryDate: null,
        rate: 60.0,
        taxRate: 0,
        taxAmount: 0,
        total: 900.0,
        remarks: "Partial delivery, remaining 5 units expected next shipment",
        locationCode: "QHZ-A-02",
      },
    ],
    attachments: [
      {
        id: "ATT008",
        fileName: "APC_Invoice_5487.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-05-18",
        uploadedBy: "Vikram Singh",
        fileSize: "1.4 MB",
        url: "/documents/APC_Invoice_5487.pdf",
      },
      {
        id: "ATT009",
        fileName: "Camera_Calibration_Procedure.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-05-18",
        uploadedBy: "Neha Gupta",
        fileSize: "2.3 MB",
        url: "/documents/Camera_Calibration_Procedure.pdf",
      },
    ],
  },
]

// Add these additional GRN records to match the UI data
export const mockGRs = [
  {
    id: "GRN-2023-1001",
    date: "2023-05-15",
    vendor: "ABC Suppliers",
    poNumber: "PO-2023-001",
    items: 12,
    amount: 25000,
    status: "Completed",
    documentType: "PO-Based",
  },
  {
    id: "GRN-2023-1002",
    date: "2023-05-18",
    vendor: "XYZ Corporation",
    poNumber: "PO-2023-002",
    items: 5,
    amount: 12500,
    status: "Completed",
    documentType: "PO-Based",
  },
  {
    id: "GRN-2023-1003",
    date: "2023-05-20",
    vendor: "Global Traders",
    poNumber: "PO-2023-003",
    items: 8,
    amount: 18000,
    status: "Completed",
    documentType: "PO-Based",
  },
  {
    id: "GRN-2023-1004",
    date: "2023-05-22",
    vendor: "ABC Suppliers",
    poNumber: null,
    items: 3,
    amount: 7500,
    status: "Completed",
    documentType: "Direct",
  },
  {
    id: "GRN-2023-1005",
    date: "2023-05-25",
    vendor: "Local Distributors",
    poNumber: null,
    items: 6,
    amount: 15000,
    status: "Completed",
    documentType: "Direct",
  },
]
