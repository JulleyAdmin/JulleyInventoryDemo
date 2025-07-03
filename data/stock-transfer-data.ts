// Stock Transfer data for drone manufacturing

export interface StockTransfer {
  id: string
  transferNumber: string
  transferDate: string
  sourceWarehouseId: string
  sourceWarehouseName: string
  destinationWarehouseId: string
  destinationWarehouseName: string
  status: "Draft" | "Pending" | "In Transit" | "Completed" | "Cancelled"
  isReturnable: boolean
  notes: string
  requestedBy: string
  requestedDate: string
  approvedBy: string
  approvedDate: string
  items: TransferItem[]
  attachments: TransferAttachment[]
  timeline?: TransferTimelineEvent[]
}

export interface TransferItem {
  id: string
  itemCode: string
  itemName: string
  category?: string
  quantity: number
  unit: string
  batchNumber: string
  sourceLocationCode: string
  destinationLocationCode: string
  notes: string
}

export interface TransferAttachment {
  id: string
  fileName: string
  fileType: string
  uploadDate: string
  uploadedBy: string
  fileSize: string
  url: string
}

export interface TransferTimelineEvent {
  date: string
  event: string
  user: string
}

// Stock Transfer data
export const stockTransferData: StockTransfer[] = [
  {
    id: "ST001",
    transferNumber: "TRF-2023-001",
    transferDate: "2023-04-26",
    sourceWarehouseId: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RL",
    sourceWarehouseName: "Main Assembly Warehouse",
    destinationWarehouseId: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RM",
    destinationWarehouseName: "QA Hold Zone",
    status: "Completed",
    isReturnable: true,
    notes: "Transfer for quality inspection of flight controllers and GPS modules",
    requestedBy: "Amit Sharma",
    requestedDate: "2023-04-25",
    approvedBy: "Suresh Kumar",
    approvedDate: "2023-04-25",
    items: [
      {
        id: "STI001",
        itemCode: "FC-X500",
        itemName: "Flight Controller X500 Pro",
        category: "Electronics",
        quantity: 5,
        unit: "EA",
        batchNumber: "FC-X500-B2023-002",
        sourceLocationCode: "MAW-A-01",
        destinationLocationCode: "QHZ-A-01",
        notes: "For routine quality inspection",
      },
      {
        id: "STI002",
        itemCode: "GPS-M8N",
        itemName: "GPS Module M8N with Compass",
        category: "Electronics",
        quantity: 5,
        unit: "EA",
        batchNumber: "GPS-M8N-B2023-002",
        sourceLocationCode: "MAW-A-02",
        destinationLocationCode: "QHZ-A-01",
        notes: "For routine quality inspection",
      },
    ],
    attachments: [
      {
        id: "STA001",
        fileName: "QA_Inspection_Schedule_Apr2023.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-04-25",
        uploadedBy: "Amit Sharma",
        fileSize: "950 KB",
        url: "/documents/QA_Inspection_Schedule_Apr2023.pdf",
      },
    ],
    timeline: [
      { date: "2023-04-25 09:15", event: "Transfer Created", user: "Amit Sharma" },
      { date: "2023-04-25 11:30", event: "Transfer Approved", user: "Suresh Kumar" },
      { date: "2023-04-26 08:45", event: "Items Picked", user: "Vikram Singh" },
      { date: "2023-04-26 10:30", event: "Items Received at Destination", user: "Deepak Sharma" },
    ],
  },
  {
    id: "ST002",
    transferNumber: "TRF-2023-002",
    transferDate: "2023-05-06",
    sourceWarehouseId: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RL",
    sourceWarehouseName: "Main Assembly Warehouse",
    destinationWarehouseId: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RN",
    destinationWarehouseName: "Field Depot",
    status: "Completed",
    isReturnable: false,
    notes: "Transfer of propellers and motors to field depot for service operations",
    requestedBy: "Vikram Singh",
    requestedDate: "2023-05-05",
    approvedBy: "Suresh Kumar",
    approvedDate: "2023-05-05",
    items: [
      {
        id: "STI003",
        itemCode: "PROP-CF-9450",
        itemName: "Carbon Fiber Propeller Set 9450",
        category: "Propulsion",
        quantity: 15,
        unit: "SET",
        batchNumber: "PROP-CF-B2023-002",
        sourceLocationCode: "MAW-A-02",
        destinationLocationCode: "FDP-A-01",
        notes: "For field service operations",
      },
      {
        id: "STI004",
        itemCode: "MTR-2306-2400",
        itemName: "Brushless Motor 2306 2400KV",
        category: "Propulsion",
        quantity: 20,
        unit: "EA",
        batchNumber: "MTR-2306-B2023-002",
        sourceLocationCode: "MAW-C-01",
        destinationLocationCode: "FDP-A-01",
        notes: "For field service operations",
      },
    ],
    attachments: [
      {
        id: "STA002",
        fileName: "Field_Service_Inventory_Plan.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-05-05",
        uploadedBy: "Vikram Singh",
        fileSize: "1.3 MB",
        url: "/documents/Field_Service_Inventory_Plan.pdf",
      },
    ],
    timeline: [
      { date: "2023-05-05 10:15", event: "Transfer Created", user: "Vikram Singh" },
      { date: "2023-05-05 13:30", event: "Transfer Approved", user: "Suresh Kumar" },
      { date: "2023-05-06 09:00", event: "Items Picked", user: "Rahul Verma" },
      { date: "2023-05-06 14:30", event: "Items Received at Destination", user: "Kiran Patel" },
    ],
  },
  {
    id: "ST003",
    transferNumber: "TRF-2023-003",
    transferDate: "2023-05-11",
    sourceWarehouseId: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RL",
    sourceWarehouseName: "Main Assembly Warehouse",
    destinationWarehouseId: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RM",
    destinationWarehouseName: "QA Hold Zone",
    status: "Completed",
    isReturnable: true,
    notes: "Transfer of LiPo batteries for safety testing",
    requestedBy: "Rahul Verma",
    requestedDate: "2023-05-10",
    approvedBy: "Suresh Kumar",
    approvedDate: "2023-05-10",
    items: [
      {
        id: "STI005",
        itemCode: "BAT-4S-5200",
        itemName: "LiPo Battery 4S 5200mAh",
        category: "Power",
        quantity: 8,
        unit: "EA",
        batchNumber: "BAT-4S-B2023-002",
        sourceLocationCode: "MAW-B-01",
        destinationLocationCode: "QHZ-A-02",
        notes: "For safety and performance testing",
      },
    ],
    attachments: [
      {
        id: "STA003",
        fileName: "Battery_Safety_Test_Protocol.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-05-10",
        uploadedBy: "Rahul Verma",
        fileSize: "2.2 MB",
        url: "/documents/Battery_Safety_Test_Protocol.pdf",
      },
    ],
    timeline: [
      { date: "2023-05-10 08:45", event: "Transfer Created", user: "Rahul Verma" },
      { date: "2023-05-10 11:15", event: "Transfer Approved", user: "Suresh Kumar" },
      { date: "2023-05-11 09:30", event: "Items Picked", user: "Amit Sharma" },
      { date: "2023-05-11 13:00", event: "Items Received at Destination", user: "Deepak Sharma" },
    ],
  },
  {
    id: "ST004",
    transferNumber: "TRF-2023-004",
    transferDate: "2023-05-16",
    sourceWarehouseId: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RL",
    sourceWarehouseName: "Main Assembly Warehouse",
    destinationWarehouseId: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RN",
    destinationWarehouseName: "Field Depot",
    status: "Completed",
    isReturnable: false,
    notes: "Transfer of receivers and video transmitters for customer support",
    requestedBy: "Amit Sharma",
    requestedDate: "2023-05-15",
    approvedBy: "Suresh Kumar",
    approvedDate: "2023-05-15",
    items: [
      {
        id: "STI006",
        itemCode: "RX-SBUS",
        itemName: "SBUS Receiver with Telemetry",
        category: "Electronics",
        quantity: 10,
        unit: "EA",
        batchNumber: "RX-SBUS-B2023-002",
        sourceLocationCode: "MAW-C-01",
        destinationLocationCode: "FDP-A-02",
        notes: "For customer support operations",
      },
      {
        id: "STI007",
        itemCode: "VTX-5.8-600",
        itemName: "5.8GHz Video Transmitter 600mW",
        category: "Electronics",
        quantity: 10,
        unit: "EA",
        batchNumber: "VTX-5.8-B2023-002",
        sourceLocationCode: "MAW-C-01",
        destinationLocationCode: "FDP-A-02",
        notes: "For customer support operations",
      },
    ],
    attachments: [
      {
        id: "STA004",
        fileName: "Field_Support_Inventory_Requirements.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-05-15",
        uploadedBy: "Amit Sharma",
        fileSize: "1.5 MB",
        url: "/documents/Field_Support_Inventory_Requirements.pdf",
      },
    ],
    timeline: [
      { date: "2023-05-15 10:30", event: "Transfer Created", user: "Amit Sharma" },
      { date: "2023-05-15 14:15", event: "Transfer Approved", user: "Suresh Kumar" },
      { date: "2023-05-16 08:30", event: "Items Picked", user: "Vikram Singh" },
      { date: "2023-05-16 13:45", event: "Items Received at Destination", user: "Kiran Patel" },
    ],
  },
  {
    id: "ST005",
    transferNumber: "TRF-2023-005",
    transferDate: "2023-05-21",
    sourceWarehouseId: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RM",
    sourceWarehouseName: "QA Hold Zone",
    destinationWarehouseId: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RL",
    destinationWarehouseName: "Main Assembly Warehouse",
    status: "Completed",
    isReturnable: false,
    notes: "Return of flight controllers and GPS modules after quality inspection",
    requestedBy: "Deepak Sharma",
    requestedDate: "2023-05-20",
    approvedBy: "Suresh Kumar",
    approvedDate: "2023-05-20",
    items: [
      {
        id: "STI008",
        itemCode: "FC-X500",
        itemName: "Flight Controller X500 Pro",
        category: "Electronics",
        quantity: 5,
        unit: "EA",
        batchNumber: "FC-X500-B2023-002",
        sourceLocationCode: "QHZ-A-01",
        destinationLocationCode: "MAW-A-01",
        notes: "Returned after passing quality inspection",
      },
      {
        id: "STI009",
        itemCode: "GPS-M8N",
        itemName: "GPS Module M8N with Compass",
        category: "Electronics",
        quantity: 5,
        unit: "EA",
        batchNumber: "GPS-M8N-B2023-002",
        sourceLocationCode: "QHZ-A-01",
        destinationLocationCode: "MAW-A-02",
        notes: "Returned after passing quality inspection",
      },
    ],
    attachments: [
      {
        id: "STA005",
        fileName: "QA_Inspection_Report_FC_GPS.pdf",
        fileType: "application/pdf",
        uploadDate: "2023-05-20",
        uploadedBy: "Deepak Sharma",
        fileSize: "2.8 MB",
        url: "/documents/QA_Inspection_Report_FC_GPS.pdf",
      },
    ],
    timeline: [
      { date: "2023-05-20 09:45", event: "Transfer Created", user: "Deepak Sharma" },
      { date: "2023-05-20 11:30", event: "Transfer Approved", user: "Suresh Kumar" },
      { date: "2023-05-21 08:15", event: "Items Picked", user: "Neha Gupta" },
      { date: "2023-05-21 10:45", event: "Items Received at Destination", user: "Amit Sharma" },
    ],
  },
]
