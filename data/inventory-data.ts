// Updated inventory data for drone manufacturing

export interface InventoryItem {
  itemCode: string
  itemName: string
  category: string
  uom: string
  openingQty: number
  receipts: number
  issues: number
  closingQty: number
  reorderLevel: number
  location: string
}

export interface MRNItem {
  slNo: string
  date: string
  itemCode: string
  itemName: string
  uom: string
  quantity: number
  remarks: string
}

export interface IssueItem {
  slNo: string
  date: string
  itemCode: string
  itemName: string
  uom: string
  quantity: number
  issuedTo: string
  remarks: string
}

export interface ReturnItem {
  slNo: string
  date: string
  itemCode: string
  itemName: string
  uom: string
  quantity: number
  returnedBy: string
  remarks: string
}

// Sample data from the provided CSV files
export const inventoryData: InventoryItem[] = [
  {
    itemCode: "FC-X500",
    itemName: "Flight Controller X500 Pro",
    category: "Electronics",
    uom: "EA",
    openingQty: 0,
    receipts: 20,
    issues: 10,
    closingQty: 10,
    reorderLevel: 15,
    location: "MAW-A-01",
  },
  {
    itemCode: "GPS-M8N",
    itemName: "GPS Module M8N with Compass",
    category: "Navigation",
    uom: "EA",
    openingQty: 0,
    receipts: 30,
    issues: 10,
    closingQty: 20,
    reorderLevel: 20,
    location: "MAW-A-02",
  },
  {
    itemCode: "PROP-CF-9450",
    itemName: "Carbon Fiber Propeller Set 9450",
    category: "Propulsion",
    uom: "SET",
    openingQty: 0,
    receipts: 50,
    issues: 20,
    closingQty: 30,
    reorderLevel: 25,
    location: "MAW-A-02",
  },
  {
    itemCode: "MTR-2306-2400",
    itemName: "Brushless Motor 2306 2400KV",
    category: "Propulsion",
    uom: "EA",
    openingQty: 0,
    receipts: 80,
    issues: 28,
    closingQty: 52,
    reorderLevel: 50,
    location: "MAW-C-01",
  },
  {
    itemCode: "BAT-4S-5200",
    itemName: "LiPo Battery 4S 5200mAh",
    category: "Power",
    uom: "EA",
    openingQty: 0,
    receipts: 40,
    issues: 23,
    closingQty: 17,
    reorderLevel: 30,
    location: "MAW-B-01",
  },
  {
    itemCode: "ESC-40A",
    itemName: "Electronic Speed Controller 40A",
    category: "Electronics",
    uom: "EA",
    openingQty: 0,
    receipts: 60,
    issues: 20,
    closingQty: 40,
    reorderLevel: 40,
    location: "MAW-B-02",
  },
  {
    itemCode: "FRM-450",
    itemName: "Quadcopter Frame 450mm",
    category: "Airframe",
    uom: "EA",
    openingQty: 0,
    receipts: 15,
    issues: 1,
    closingQty: 14,
    reorderLevel: 10,
    location: "QHZ-A-02",
  },
  {
    itemCode: "RX-SBUS",
    itemName: "SBUS Receiver with Telemetry",
    category: "Communications",
    uom: "EA",
    openingQty: 0,
    receipts: 25,
    issues: 15,
    closingQty: 10,
    reorderLevel: 25,
    location: "MAW-C-01",
  },
  {
    itemCode: "VTX-5.8-600",
    itemName: "5.8GHz Video Transmitter 600mW",
    category: "Communications",
    uom: "EA",
    openingQty: 0,
    receipts: 20,
    issues: 15,
    closingQty: 5,
    reorderLevel: 15,
    location: "MAW-C-01",
  },
  {
    itemCode: "CAM-4K-60",
    itemName: "4K Camera Gimbal System",
    category: "Imaging",
    uom: "EA",
    openingQty: 0,
    receipts: 10,
    issues: 2,
    closingQty: 8,
    reorderLevel: 8,
    location: "QHZ-A-01",
  },
]

export const mrnData: MRNItem[] = [
  {
    slNo: "MRN/2023/001",
    date: "2023-04-22",
    itemCode: "FC-X500",
    itemName: "Flight Controller X500 Pro",
    uom: "EA",
    quantity: 20,
    remarks: "Received from SkySupply India",
  },
  {
    slNo: "MRN/2023/002",
    date: "2023-04-22",
    itemCode: "GPS-M8N",
    itemName: "GPS Module M8N with Compass",
    uom: "EA",
    quantity: 30,
    remarks: "Received from SkySupply India",
  },
  {
    slNo: "MRN/2023/003",
    date: "2023-05-03",
    itemCode: "PROP-CF-9450",
    itemName: "Carbon Fiber Propeller Set 9450",
    uom: "SET",
    quantity: 50,
    remarks: "Received from AeroParts Co.",
  },
  {
    slNo: "MRN/2023/004",
    date: "2023-05-03",
    itemCode: "MTR-2306-2400",
    itemName: "Brushless Motor 2306 2400KV",
    uom: "EA",
    quantity: 80,
    remarks: "Received from AeroParts Co.",
  },
  {
    slNo: "MRN/2023/005",
    date: "2023-05-08",
    itemCode: "BAT-4S-5200",
    itemName: "LiPo Battery 4S 5200mAh",
    uom: "EA",
    quantity: 40,
    remarks: "Received from Vital Innovations",
  },
  {
    slNo: "MRN/2023/006",
    date: "2023-05-08",
    itemCode: "ESC-40A",
    itemName: "Electronic Speed Controller 40A",
    uom: "EA",
    quantity: 60,
    remarks: "Received from Vital Innovations",
  },
  {
    slNo: "MRN/2023/007",
    date: "2023-05-12",
    itemCode: "RX-SBUS",
    itemName: "SBUS Receiver with Telemetry",
    uom: "EA",
    quantity: 25,
    remarks: "Received from SkySupply India",
  },
  {
    slNo: "MRN/2023/008",
    date: "2023-05-12",
    itemCode: "VTX-5.8-600",
    itemName: "5.8GHz Video Transmitter 600mW",
    uom: "EA",
    quantity: 20,
    remarks: "Received from SkySupply India",
  },
  {
    slNo: "MRN/2023/009",
    date: "2023-05-18",
    itemCode: "CAM-4K-60",
    itemName: "4K Camera Gimbal System",
    uom: "EA",
    quantity: 10,
    remarks: "Received from AeroParts Co.",
  },
  {
    slNo: "MRN/2023/010",
    date: "2023-05-18",
    itemCode: "FRM-450",
    itemName: "Quadcopter Frame 450mm",
    uom: "EA",
    quantity: 15,
    remarks: "Received from AeroParts Co.",
  },
]

export const issueData: IssueItem[] = [
  {
    slNo: "ISS/2023/001",
    date: "2023-04-25",
    itemCode: "FC-X500",
    itemName: "Flight Controller X500 Pro",
    uom: "EA",
    quantity: 10,
    issuedTo: "Production Dept",
    remarks: "For Drone Model X500 batch #DR-2023-042",
  },
  {
    slNo: "ISS/2023/002",
    date: "2023-04-25",
    itemCode: "GPS-M8N",
    itemName: "GPS Module M8N with Compass",
    uom: "EA",
    quantity: 10,
    issuedTo: "Production Dept",
    remarks: "For Drone Model X500 batch #DR-2023-042",
  },
  {
    slNo: "ISS/2023/003",
    date: "2023-05-05",
    itemCode: "PROP-CF-9450",
    itemName: "Carbon Fiber Propeller Set 9450",
    uom: "SET",
    quantity: 5,
    issuedTo: "R&D Dept",
    remarks: "For high-altitude performance testing",
  },
  {
    slNo: "ISS/2023/004",
    date: "2023-05-05",
    itemCode: "MTR-2306-2400",
    itemName: "Brushless Motor 2306 2400KV",
    uom: "EA",
    quantity: 8,
    issuedTo: "R&D Dept",
    remarks: "For high-altitude performance testing",
  },
  {
    slNo: "ISS/2023/005",
    date: "2023-05-10",
    itemCode: "BAT-4S-5200",
    itemName: "LiPo Battery 4S 5200mAh",
    uom: "EA",
    quantity: 15,
    issuedTo: "Production Dept",
    remarks: "For Drone Model X650 batch #DR-2023-062",
  },
  {
    slNo: "ISS/2023/006",
    date: "2023-05-10",
    itemCode: "ESC-40A",
    itemName: "Electronic Speed Controller 40A",
    uom: "EA",
    quantity: 20,
    issuedTo: "Production Dept",
    remarks: "For Drone Model X650 batch #DR-2023-062",
  },
  {
    slNo: "ISS/2023/007",
    date: "2023-05-15",
    itemCode: "RX-SBUS",
    itemName: "SBUS Receiver with Telemetry",
    uom: "EA",
    quantity: 5,
    issuedTo: "Field Service Dept",
    remarks: "For customer service repairs",
  },
  {
    slNo: "ISS/2023/008",
    date: "2023-05-15",
    itemCode: "VTX-5.8-600",
    itemName: "5.8GHz Video Transmitter 600mW",
    uom: "EA",
    quantity: 5,
    issuedTo: "Field Service Dept",
    remarks: "For customer service repairs",
  },
  {
    slNo: "ISS/2023/009",
    date: "2023-05-20",
    itemCode: "CAM-4K-60",
    itemName: "4K Camera Gimbal System",
    uom: "EA",
    quantity: 2,
    issuedTo: "Quality Assurance Dept",
    remarks: "For calibration and quality verification",
  },
  {
    slNo: "ISS/2023/010",
    date: "2023-05-20",
    itemCode: "FRM-450",
    itemName: "Quadcopter Frame 450mm",
    uom: "EA",
    quantity: 1,
    issuedTo: "Quality Assurance Dept",
    remarks: "For stress testing and quality verification",
  },
]

export const returnData: ReturnItem[] = [
  {
    slNo: "RET/2023/001",
    date: "2023-05-07",
    itemCode: "PROP-CF-9450",
    itemName: "Carbon Fiber Propeller Set 9450",
    uom: "SET",
    quantity: 2,
    returnedBy: "R&D Dept",
    remarks: "Unused after testing completion",
  },
  {
    slNo: "RET/2023/002",
    date: "2023-05-07",
    itemCode: "MTR-2306-2400",
    itemName: "Brushless Motor 2306 2400KV",
    uom: "EA",
    quantity: 3,
    returnedBy: "R&D Dept",
    remarks: "Unused after testing completion",
  },
  {
    slNo: "RET/2023/003",
    date: "2023-05-22",
    itemCode: "CAM-4K-60",
    itemName: "4K Camera Gimbal System",
    uom: "EA",
    quantity: 1,
    returnedBy: "Quality Assurance Dept",
    remarks: "Returned after calibration verification",
  },
  {
    slNo: "RET/2023/004",
    date: "2023-05-22",
    itemCode: "FRM-450",
    itemName: "Quadcopter Frame 450mm",
    uom: "EA",
    quantity: 0,
    returnedBy: "Quality Assurance Dept",
    remarks: "Damaged during stress testing",
  },
  {
    slNo: "RET/2023/005",
    date: "2023-05-12",
    itemCode: "BAT-4S-5200",
    itemName: "LiPo Battery 4S 5200mAh",
    uom: "EA",
    quantity: 2,
    returnedBy: "Production Dept",
    remarks: "Defective units returned to inventory",
  },
]
