// Gate Management Data

export interface GateInwardEntry {
  id: string
  gateInTime: string
  vehicleNo: string
  driverName: string
  driverContact: string
  transporterName: string
  linkedPO?: string
  linkedGRN?: string
  documentType: "PO" | "Invoice" | "LR" | "EWayBill" | "Manual"
  documents: string[]
  materialList: {
    itemCode: string
    itemName: string
    expectedQty: number
    actualQty: number
    unit: string
    remarks?: string
  }[]
  securityChecks: {
    sealVerified: boolean
    physicalCountDone: boolean
    documentsVerified: boolean
    remarksMatch: boolean
    securityRemarks?: string
  }
  status: "Pending" | "Verified" | "Discrepancy" | "Approved"
  gateOutTime?: string
  guardName: string
  approvedBy?: string
  gateLocation: string
  purpose: string
  vehicleType: string
  taraAI?: {
    ocrConfidence: number
    poMatch: boolean
    riskLevel: "Low" | "Medium" | "High"
    anomalies: string[]
  }
}

export interface GateOutwardEntry {
  id: string
  gateOutTime: string
  vehicleNo: string
  driverName: string
  driverContact: string
  purpose: "Return" | "Scrap" | "Asset Movement" | "Delivery" | "Other"
  gatePassNo: string
  linkedReturnOrder?: string
  linkedScrapNote?: string
  materialList: {
    itemCode: string
    itemName: string
    quantity: number
    unit: string
    value: number
    destination?: string
  }[]
  approvals: {
    securityApproval: boolean
    departmentApproval: boolean
    approvedBy: string
    approvalTime: string
    remarks?: string
  }[]
  status: "Draft" | "Pending Approval" | "Approved" | "Exited"
  gateInTime?: string
  guardName: string
  gateLocation: string
  vehicleType: string
  estimatedReturn?: string
}

export interface VisitorEntry {
  id: string
  entryTime: string
  exitTime?: string
  visitorName: string
  organization: string
  contactNo: string
  purpose: string
  personToMeet: string
  department: string
  idProofType: "Aadhar" | "PAN" | "Driving License" | "Passport" | "Other"
  idProofNo: string
  vehicleNo?: string
  vehicleType?: string
  guardName: string
  gateLocation: string
  status: "Inside" | "Exited"
  photoUrl?: string
  otpVerified?: boolean
  escortRequired: boolean
  escortName?: string
  accessAreas: string[]
  remarks?: string
}

export interface VehicleType {
  id: string
  name: string
  category: "Heavy" | "Medium" | "Light" | "Two Wheeler"
  maxCapacity?: number
  requiresSpecialPermit: boolean
  parkingArea: string
}

export interface VisitPurpose {
  id: string
  name: string
  category: "Business" | "Maintenance" | "Delivery" | "Official" | "Personal"
  approvalRequired: boolean
  maxDuration: number // in hours
  allowedAreas: string[]
}

export interface GateLocation {
  id: string
  name: string
  type: "Main Gate" | "Service Gate" | "Emergency Gate"
  operatingHours: {
    start: string
    end: string
  }
  guards: string[]
  facilities: string[]
}

export interface Guard {
  id: string
  name: string
  contactNo: string
  shift: "Morning" | "Afternoon" | "Night"
  gateLocation: string
  permissions: string[]
}

// Sample Data
export const sampleGateInwardEntries: GateInwardEntry[] = [
  {
    id: "GIN-2024-001",
    gateInTime: "2024-01-15T08:30:00Z",
    vehicleNo: "MH-12-AB-1234",
    driverName: "Rajesh Kumar",
    driverContact: "+91-9876543210",
    transporterName: "ABC Logistics",
    linkedPO: "PO-2024-001",
    linkedGRN: "GRN-2024-001",
    documentType: "PO",
    documents: ["PO Copy", "Invoice", "LR", "E-way Bill"],
    materialList: [
      {
        itemCode: "RAW-001",
        itemName: "Steel Rods 12mm",
        expectedQty: 100,
        actualQty: 98,
        unit: "PCS",
        remarks: "2 pieces damaged"
      },
      {
        itemCode: "RAW-002", 
        itemName: "Cement Bags",
        expectedQty: 50,
        actualQty: 50,
        unit: "BAGS"
      }
    ],
    securityChecks: {
      sealVerified: true,
      physicalCountDone: true,
      documentsVerified: true,
      remarksMatch: false,
      securityRemarks: "Minor quantity discrepancy noted"
    },
    status: "Discrepancy",
    guardName: "Suresh Patil",
    gateLocation: "Main Gate",
    purpose: "Material Delivery",
    vehicleType: "Heavy Truck",
    taraAI: {
      ocrConfidence: 95,
      poMatch: true,
      riskLevel: "Low",
      anomalies: ["Quantity mismatch in 1 item"]
    }
  },
  {
    id: "GIN-2024-002",
    gateInTime: "2024-01-15T10:15:00Z",
    vehicleNo: "KA-05-CD-5678",
    driverName: "Amit Sharma",
    driverContact: "+91-9876543211",
    transporterName: "XYZ Transport",
    linkedPO: "PO-2024-002",
    documentType: "Invoice",
    documents: ["Invoice", "LR"],
    materialList: [
      {
        itemCode: "ELE-001",
        itemName: "Electrical Cables",
        expectedQty: 200,
        actualQty: 200,
        unit: "MTR"
      }
    ],
    securityChecks: {
      sealVerified: true,
      physicalCountDone: true,
      documentsVerified: true,
      remarksMatch: true
    },
    status: "Approved",
    gateOutTime: "2024-01-15T11:30:00Z",
    guardName: "Suresh Patil",
    approvedBy: "Manager Operations",
    gateLocation: "Main Gate",
    purpose: "Material Delivery",
    vehicleType: "Medium Truck",
    taraAI: {
      ocrConfidence: 98,
      poMatch: true,
      riskLevel: "Low",
      anomalies: []
    }
  }
]

export const sampleGateOutwardEntries: GateOutwardEntry[] = [
  {
    id: "GOUT-2024-001",
    gateOutTime: "2024-01-15T14:30:00Z",
    vehicleNo: "MH-14-EF-9876",
    driverName: "Ravi Mehta",
    driverContact: "+91-9876543212",
    purpose: "Return",
    gatePassNo: "GP-2024-001",
    linkedReturnOrder: "RET-2024-001",
    materialList: [
      {
        itemCode: "DEF-001",
        itemName: "Defective Pumps",
        quantity: 5,
        unit: "PCS",
        value: 25000,
        destination: "Vendor Facility"
      }
    ],
    approvals: [
      {
        securityApproval: true,
        departmentApproval: true,
        approvedBy: "Quality Manager",
        approvalTime: "2024-01-15T13:30:00Z",
        remarks: "Approved for return due to quality issues"
      }
    ],
    status: "Exited",
    guardName: "Ramesh Singh",
    gateLocation: "Service Gate",
    vehicleType: "Light Truck",
    estimatedReturn: "2024-01-15T18:00:00Z"
  },
  {
    id: "GOUT-2024-002",
    gateOutTime: "2024-01-15T16:00:00Z",
    vehicleNo: "DL-08-GH-3456",
    driverName: "Manoj Gupta",
    driverContact: "+91-9876543213",
    purpose: "Scrap",
    gatePassNo: "GP-2024-002",
    linkedScrapNote: "SCR-2024-001",
    materialList: [
      {
        itemCode: "SCR-001",
        itemName: "Metal Scrap",
        quantity: 500,
        unit: "KG",
        value: 15000,
        destination: "Scrap Dealer"
      }
    ],
    approvals: [
      {
        securityApproval: true,
        departmentApproval: true,
        approvedBy: "Plant Manager",
        approvalTime: "2024-01-15T15:30:00Z"
      }
    ],
    status: "Exited",
    guardName: "Ramesh Singh",
    gateLocation: "Service Gate",
    vehicleType: "Heavy Truck"
  }
]

export const sampleVisitorEntries: VisitorEntry[] = [
  {
    id: "VIS-2024-001",
    entryTime: "2024-01-15T09:00:00Z",
    visitorName: "Dr. Priya Sharma",
    organization: "Tech Solutions Pvt Ltd",
    contactNo: "+91-9876543214",
    purpose: "Business Meeting",
    personToMeet: "Ravi Kumar",
    department: "Sales",
    idProofType: "Aadhar",
    idProofNo: "1234-5678-9012",
    vehicleNo: "MH-01-AB-1111",
    vehicleType: "Car",
    guardName: "Suresh Patil",
    gateLocation: "Main Gate",
    status: "Inside",
    otpVerified: true,
    escortRequired: false,
    accessAreas: ["Office Block A", "Conference Room"],
    remarks: "VIP visitor"
  },
  {
    id: "VIS-2024-002",
    entryTime: "2024-01-15T11:30:00Z",
    exitTime: "2024-01-15T15:30:00Z",
    visitorName: "Technician Rajesh",
    organization: "Equipment Services",
    contactNo: "+91-9876543215",
    purpose: "Maintenance",
    personToMeet: "Maintenance Head",
    department: "Maintenance",
    idProofType: "Driving License",
    idProofNo: "DL-1234567890",
    guardName: "Suresh Patil",
    gateLocation: "Service Gate",
    status: "Exited",
    escortRequired: true,
    escortName: "Maintenance Assistant",
    accessAreas: ["Production Floor", "Equipment Room"]
  }
]

export const sampleVehicleTypes: VehicleType[] = [
  {
    id: "VT-001",
    name: "Heavy Truck",
    category: "Heavy",
    maxCapacity: 25000,
    requiresSpecialPermit: true,
    parkingArea: "Heavy Vehicle Zone"
  },
  {
    id: "VT-002",
    name: "Medium Truck",
    category: "Medium",
    maxCapacity: 10000,
    requiresSpecialPermit: false,
    parkingArea: "General Parking"
  },
  {
    id: "VT-003",
    name: "Light Truck",
    category: "Light",
    maxCapacity: 3000,
    requiresSpecialPermit: false,
    parkingArea: "General Parking"
  },
  {
    id: "VT-004",
    name: "Car",
    category: "Light",
    maxCapacity: 500,
    requiresSpecialPermit: false,
    parkingArea: "Visitor Parking"
  }
]

export const sampleVisitPurposes: VisitPurpose[] = [
  {
    id: "VP-001",
    name: "Business Meeting",
    category: "Business",
    approvalRequired: false,
    maxDuration: 8,
    allowedAreas: ["Office Block A", "Conference Room", "Reception"]
  },
  {
    id: "VP-002",
    name: "Equipment Maintenance",
    category: "Maintenance",
    approvalRequired: true,
    maxDuration: 12,
    allowedAreas: ["Production Floor", "Equipment Room", "Maintenance Shop"]
  },
  {
    id: "VP-003",
    name: "Material Delivery",
    category: "Delivery",
    approvalRequired: false,
    maxDuration: 4,
    allowedAreas: ["Warehouse", "Loading Bay"]
  }
]

export const sampleGateLocations: GateLocation[] = [
  {
    id: "GL-001",
    name: "Main Gate",
    type: "Main Gate",
    operatingHours: {
      start: "06:00",
      end: "22:00"
    },
    guards: ["Suresh Patil", "Ramesh Singh"],
    facilities: ["CCTV", "Metal Detector", "Visitor Parking"]
  },
  {
    id: "GL-002",
    name: "Service Gate",
    type: "Service Gate",
    operatingHours: {
      start: "08:00",
      end: "18:00"
    },
    guards: ["Ramesh Singh", "Prakash Yadav"],
    facilities: ["CCTV", "Weighbridge", "Heavy Vehicle Parking"]
  }
]

export const sampleGuards: Guard[] = [
  {
    id: "GRD-001",
    name: "Suresh Patil",
    contactNo: "+91-9876543216",
    shift: "Morning",
    gateLocation: "Main Gate",
    permissions: ["Vehicle Entry", "Visitor Entry", "Document Verification"]
  },
  {
    id: "GRD-002",
    name: "Ramesh Singh",
    contactNo: "+91-9876543217",
    shift: "Afternoon",
    gateLocation: "Service Gate",
    permissions: ["Vehicle Entry", "Material Verification", "Gate Pass Approval"]
  },
  {
    id: "GRD-003",
    name: "Prakash Yadav",
    contactNo: "+91-9876543218",
    shift: "Night",
    gateLocation: "Main Gate",
    permissions: ["Emergency Access", "Security Patrol"]
  }
]

// Dashboard Summary Data
export interface GateDashboardSummary {
  todayStats: {
    vehiclesIn: number
    vehiclesOut: number
    visitorsIn: number
    visitorsOut: number
    materialInward: number
    materialOutward: number
    pendingApprovals: number
    exceptions: number
  }
  realtimeData: {
    currentVehiclesInside: number
    currentVisitorsInside: number
    avgProcessingTime: number // in minutes
    peakHours: string
  }
  alerts: {
    id: string
    type: "Warning" | "Error" | "Info"
    message: string
    time: string
    resolved: boolean
  }[]
  exceptions: {
    id: string
    type: "PO Mismatch" | "Overstay" | "Document Missing" | "Duplicate Entry"
    description: string
    priority: "High" | "Medium" | "Low"
    time: string
    status: "Open" | "Resolved"
  }[]
}

export const sampleGateDashboardSummary: GateDashboardSummary = {
  todayStats: {
    vehiclesIn: 25,
    vehiclesOut: 22,
    visitorsIn: 45,
    visitorsOut: 38,
    materialInward: 15,
    materialOutward: 8,
    pendingApprovals: 3,
    exceptions: 2
  },
  realtimeData: {
    currentVehiclesInside: 3,
    currentVisitorsInside: 7,
    avgProcessingTime: 12,
    peakHours: "10:00 AM - 12:00 PM"
  },
  alerts: [
    {
      id: "ALERT-001",
      type: "Warning",
      message: "Vehicle MH-12-AB-1234 has been inside for over 4 hours",
      time: "2024-01-15T14:30:00Z",
      resolved: false
    },
    {
      id: "ALERT-002",
      type: "Error",
      message: "PO mismatch detected for GIN-2024-003",
      time: "2024-01-15T13:15:00Z",
      resolved: false
    }
  ],
  exceptions: [
    {
      id: "EXC-001",
      type: "PO Mismatch",
      description: "Material quantity doesn't match PO for vehicle KA-05-CD-9999",
      priority: "High",
      time: "2024-01-15T13:15:00Z",
      status: "Open"
    },
    {
      id: "EXC-002",
      type: "Overstay",
      description: "Visitor VIS-2024-003 exceeded maximum allowed duration",
      priority: "Medium",
      time: "2024-01-15T14:30:00Z",
      status: "Open"
    }
  ]
} 