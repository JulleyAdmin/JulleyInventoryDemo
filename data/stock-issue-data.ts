// Stock Issue data for drone manufacturing

export interface StockIssue {
  id: string
  issueNumber: string
  issueDate: string
  department: string
  location: string
  requestSlipNumber: string
  notes: string
  status: "Draft" | "Pending" | "Approved" | "Rejected" | "Completed"
  isReturnable: boolean
  requestedBy: string
  requestedDate: string
  approvedBy: string
  approvedDate: string
  items: StockIssueItem[]
  attachments: IssueAttachment[]
  timeline?: IssueTimelineEvent[]
}

export interface StockIssueItem {
  id: string
  itemCode: string
  itemName: string
  category?: string
  quantity: number
  availableQuantity?: number
  unit: string
  uom?: string
  reason: string
  notes: string
  batchNumber: string
  grnReference: string
  locationCode: string
  returnable?: boolean
}

export interface IssueAttachment {
  id: string
  fileName: string
  fileType: string
  uploadDate: string
  uploadedBy: string
  fileSize: string
  url: string
}

export interface IssueTimelineEvent {
  date: string
  event: string
  user: string
}

// Stock Issue data
export const stockIssueData: StockIssue[] = [
  {
    id: "SI001",
    issueNumber: "ISS-2023-001",
    issueDate: "2023-04-25",
    department: "Production",
    location: "Assembly Line A",
    requestSlipNumber: "REQ-2023-042",
    notes: "Components for Drone Model X500 production batch",
    status: "Completed",
    isReturnable: false,
    requestedBy: "Ankit Joshi",
    requestedDate: "2023-04-24",
    approvedBy: "Suresh Kumar",
    approvedDate: "2023-04-24",
    items: [
      {
        id: "SII001",
        itemCode: "FC-X500",
        itemName: "Flight Controller X500 Pro",
        category: "Electronics",
        quantity: 10,
        availableQuantity: 20,
        unit: "EA",
        uom: "EA",
        reason: "production",
        notes: "For Drone Model X500 batch #DR-2023-042",
        batchNumber: "FC-X500-B2023-002",
        grnReference: "GRN-2023-001",
        locationCode: "MAW-A-01",
        returnable: false,
      },
      {
        id: "SII002",
        itemCode: "GPS-M8N",
        itemName: "GPS Module M8N with Compass",
        category: "Electronics",
        quantity: 10,
        availableQuantity: 28,
        unit: "EA",
        uom: "EA",
        reason: "production",
        notes: "For Drone Model X500 batch #DR-2023-042",
        batchNumber: "GPS-M8N-B2023-002",
        grnReference: "GRN-2023-001",
        locationCode: "MAW-A-02",
        returnable: false,
      },
    ],
    attachments: [
      {
        id: "SIA001",
        fileName: "Production_Plan_X500_042.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-04-24",
        uploadedBy: "Ankit Joshi",
        fileSize: "1.8 MB",
        url: "/documents/Production_Plan_X500_042.pdf",
      },
    ],
    timeline: [
      { date: "2023-04-24 09:30", event: "Request Created", user: "Ankit Joshi" },
      { date: "2023-04-24 14:15", event: "Request Submitted", user: "Ankit Joshi" },
      { date: "2023-04-24 16:45", event: "Request Approved", user: "Suresh Kumar" },
      { date: "2023-04-25 10:30", event: "Items Issued", user: "Priya Patel" },
    ],
  },
  {
    id: "SI002",
    issueNumber: "ISS-2023-002",
    issueDate: "2023-05-05",
    department: "R&D",
    location: "Lab 2",
    requestSlipNumber: "REQ-2023-051",
    notes: "Components for prototype testing",
    status: "Completed",
    isReturnable: true,
    requestedBy: "Ravi Desai",
    requestedDate: "2023-05-04",
    approvedBy: "Suresh Kumar",
    approvedDate: "2023-05-04",
    items: [
      {
        id: "SII003",
        itemCode: "PROP-CF-9450",
        itemName: "Carbon Fiber Propeller Set 9450",
        category: "Propulsion",
        quantity: 5,
        availableQuantity: 50,
        unit: "SET",
        uom: "SET",
        reason: "sample",
        notes: "For high-altitude performance testing",
        batchNumber: "PROP-CF-B2023-002",
        grnReference: "GRN-2023-002",
        locationCode: "MAW-A-02",
        returnable: true,
      },
      {
        id: "SII004",
        itemCode: "MTR-2306-2400",
        itemName: "Brushless Motor 2306 2400KV",
        category: "Propulsion",
        quantity: 8,
        availableQuantity: 80,
        unit: "EA",
        uom: "EA",
        reason: "sample",
        notes: "For high-altitude performance testing",
        batchNumber: "MTR-2306-B2023-002",
        grnReference: "GRN-2023-002",
        locationCode: "MAW-C-01",
        returnable: true,
      },
    ],
    attachments: [
      {
        id: "SIA002",
        fileName: "Test_Protocol_HA_Performance.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-05-04",
        uploadedBy: "Ravi Desai",
        fileSize: "2.5 MB",
        url: "/documents/Test_Protocol_HA_Performance.pdf",
      },
    ],
    timeline: [
      { date: "2023-05-04 08:45", event: "Request Created", user: "Ravi Desai" },
      { date: "2023-05-04 11:30", event: "Request Submitted", user: "Ravi Desai" },
      { date: "2023-05-04 14:20", event: "Request Approved", user: "Suresh Kumar" },
      { date: "2023-05-05 09:15", event: "Items Issued", user: "Vikram Singh" },
    ],
  },
  {
    id: "SI003",
    issueNumber: "ISS-2023-003",
    issueDate: "2023-05-10",
    department: "Production",
    location: "Assembly Line B",
    requestSlipNumber: "REQ-2023-062",
    notes: "Components for Drone Model X650 production batch",
    status: "Completed",
    isReturnable: false,
    requestedBy: "Ankit Joshi",
    requestedDate: "2023-05-09",
    approvedBy: "Suresh Kumar",
    approvedDate: "2023-05-09",
    items: [
      {
        id: "SII005",
        itemCode: "BAT-4S-5200",
        itemName: "LiPo Battery 4S 5200mAh",
        category: "Power",
        quantity: 15,
        availableQuantity: 38,
        unit: "EA",
        uom: "EA",
        reason: "production",
        notes: "For Drone Model X650 batch #DR-2023-062",
        batchNumber: "BAT-4S-B2023-002",
        grnReference: "GRN-2023-003",
        locationCode: "MAW-B-01",
        returnable: false,
      },
      {
        id: "SII006",
        itemCode: "ESC-40A",
        itemName: "Electronic Speed Controller 40A",
        category: "Electronics",
        quantity: 20,
        availableQuantity: 60,
        unit: "EA",
        uom: "EA",
        reason: "production",
        notes: "For Drone Model X650 batch #DR-2023-062",
        batchNumber: "ESC-40A-B2023-002",
        grnReference: "GRN-2023-003",
        locationCode: "MAW-B-02",
        returnable: false,
      },
    ],
    attachments: [
      {
        id: "SIA003",
        fileName: "Production_Plan_X650_062.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-05-09",
        uploadedBy: "Ankit Joshi",
        fileSize: "1.9 MB",
        url: "/documents/Production_Plan_X650_062.pdf",
      },
    ],
    timeline: [
      { date: "2023-05-09 10:15", event: "Request Created", user: "Ankit Joshi" },
      { date: "2023-05-09 13:45", event: "Request Submitted", user: "Ankit Joshi" },
      { date: "2023-05-09 15:30", event: "Request Approved", user: "Suresh Kumar" },
      { date: "2023-05-10 08:45", event: "Items Issued", user: "Rahul Verma" },
    ],
  },
  {
    id: "SI004",
    issueNumber: "ISS-2023-004",
    issueDate: "2023-05-15",
    department: "Field Service",
    location: "Service Center",
    requestSlipNumber: "REQ-2023-073",
    notes: "Components for field repairs",
    status: "Completed",
    isReturnable: false,
    requestedBy: "Kiran Patel",
    requestedDate: "2023-05-14",
    approvedBy: "Suresh Kumar",
    approvedDate: "2023-05-14",
    items: [
      {
        id: "SII007",
        itemCode: "RX-SBUS",
        itemName: "SBUS Receiver with Telemetry",
        category: "Electronics",
        quantity: 5,
        availableQuantity: 25,
        unit: "EA",
        uom: "EA",
        reason: "consumption",
        notes: "For customer service repairs",
        batchNumber: "RX-SBUS-B2023-002",
        grnReference: "GRN-2023-004",
        locationCode: "MAW-C-01",
        returnable: false,
      },
      {
        id: "SII008",
        itemCode: "VTX-5.8-600",
        itemName: "5.8GHz Video Transmitter 600mW",
        category: "Electronics",
        quantity: 5,
        availableQuantity: 20,
        unit: "EA",
        uom: "EA",
        reason: "consumption",
        notes: "For customer service repairs",
        batchNumber: "VTX-5.8-B2023-002",
        grnReference: "GRN-2023-004",
        locationCode: "MAW-C-01",
        returnable: false,
      },
    ],
    attachments: [
      {
        id: "SIA004",
        fileName: "Service_Request_Log_May2023.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-05-14",
        uploadedBy: "Kiran Patel",
        fileSize: "1.2 MB",
        url: "/documents/Service_Request_Log_May2023.pdf",
      },
    ],
    timeline: [
      { date: "2023-05-14 09:30", event: "Request Created", user: "Kiran Patel" },
      { date: "2023-05-14 11:15", event: "Request Submitted", user: "Kiran Patel" },
      { date: "2023-05-14 14:45", event: "Request Approved", user: "Suresh Kumar" },
      { date: "2023-05-15 08:30", event: "Items Issued", user: "Amit Sharma" },
    ],
  },
  {
    id: "SI005",
    issueNumber: "ISS-2023-005",
    issueDate: "2023-05-20",
    department: "Quality Assurance",
    location: "QA Lab",
    requestSlipNumber: "REQ-2023-085",
    notes: "Components for quality testing",
    status: "Completed",
    isReturnable: true,
    requestedBy: "Deepak Sharma",
    requestedDate: "2023-05-19",
    approvedBy: "Suresh Kumar",
    approvedDate: "2023-05-19",
    items: [
      {
        id: "SII009",
        itemCode: "CAM-4K-60",
        itemName: "4K Camera Gimbal System",
        category: "Imaging",
        quantity: 2,
        availableQuantity: 10,
        unit: "EA",
        uom: "EA",
        reason: "sample",
        notes: "For calibration and quality verification",
        batchNumber: "CAM-4K-B2023-001",
        grnReference: "GRN-2023-005",
        locationCode: "QHZ-A-01",
        returnable: true,
      },
      {
        id: "SII010",
        itemCode: "FRM-450",
        itemName: "Quadcopter Frame 450mm",
        category: "Airframe",
        quantity: 1,
        availableQuantity: 15,
        unit: "EA",
        uom: "EA",
        reason: "sample",
        notes: "For stress testing and quality verification",
        batchNumber: "FRM-450-B2023-001",
        grnReference: "GRN-2023-005",
        locationCode: "QHZ-A-02",
        returnable: true,
      },
    ],
    attachments: [
      {
        id: "SIA005",
        fileName: "QA_Test_Protocol_Cameras.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-05-19",
        uploadedBy: "Deepak Sharma",
        fileSize: "3.1 MB",
        url: "/documents/QA_Test_Protocol_Cameras.pdf",
      },
      {
        id: "SIA006",
        fileName: "Frame_Stress_Test_Procedure.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-05-19",
        uploadedBy: "Deepak Sharma",
        fileSize: "2.8 MB",
        url: "/documents/Frame_Stress_Test_Procedure.pdf",
      },
    ],
    timeline: [
      { date: "2023-05-19 08:15", event: "Request Created", user: "Deepak Sharma" },
      { date: "2023-05-19 10:30", event: "Request Submitted", user: "Deepak Sharma" },
      { date: "2023-05-19 13:45", event: "Request Approved", user: "Suresh Kumar" },
      { date: "2023-05-20 09:00", event: "Items Issued", user: "Neha Gupta" },
    ],
  },
]

// Add this data to match the UI mock data
export const mockIssuedItems = [
  {
    id: "ISS-0001",
    date: "2023-05-15",
    department: "Production",
    location: "Main Warehouse",
    itemCount: 5,
    requestedBy: "John Doe",
    status: "Completed",
    items: [
      { sku: "ITM001", name: "Raw Material A", quantity: 10, uom: "KG", returnable: true },
      { sku: "ITM002", name: "Component B", quantity: 20, uom: "EA", returnable: false },
    ],
  },
  {
    id: "ISS-0002",
    date: "2023-05-16",
    department: "R&D",
    location: "North Distribution Center",
    itemCount: 3,
    requestedBy: "Jane Smith",
    status: "Completed",
    items: [{ sku: "ITM003", name: "Test Material", quantity: 5, uom: "L", returnable: true }],
  },
  {
    id: "ISS-0003",
    date: "2023-05-17",
    department: "Marketing",
    location: "Main Warehouse",
    itemCount: 2,
    requestedBy: "Mike Johnson",
    status: "Pending",
    items: [{ sku: "ITM004", name: "Sample Product", quantity: 15, uom: "EA", returnable: false }],
  },
  {
    id: "ISS-0004",
    date: "2023-05-18",
    department: "Production",
    location: "South Distribution Center",
    itemCount: 7,
    requestedBy: "Sarah Williams",
    status: "Completed",
    items: [{ sku: "ITM001", name: "Raw Material A", quantity: 30, uom: "KG", returnable: false }],
  },
  {
    id: "ISS-0005",
    date: "2023-05-19",
    department: "IT",
    location: "Main Warehouse",
    itemCount: 1,
    requestedBy: "Robert Brown",
    status: "Completed",
    items: [{ sku: "ITM005", name: "Laptop", quantity: 1, uom: "EA", returnable: true }],
  },
]

// Department summary data
export const departmentSummary = [
  { department: "Production", count: 12, quantity: 60 },
  { department: "R&D", count: 3, quantity: 5 },
  { department: "Marketing", count: 2, quantity: 15 },
  { department: "IT", count: 1, quantity: 1 },
  { department: "Administration", count: 0, quantity: 0 },
]
