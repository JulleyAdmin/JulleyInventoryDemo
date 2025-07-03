export interface VendorContact {
  name: string
  designation: string
  phone: string
  email: string
  isPrimary: boolean
}

export interface VendorBankDetails {
  bankName: string
  accountNumber: string
  ifscCode: string
  accountType: string
  branchName: string
  accountHolderName: string
}

export interface VendorDocument {
  id: string
  type: 'PAN' | 'GST' | 'CHEQUE' | 'MSME' | 'OTHER'
  fileName: string
  uploadDate: string
  uploadedBy: string
  verified: boolean
}

export interface VendorApproval {
  id: string
  stage: string
  approver: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
  comments?: string
  timestamp: string
  documents?: VendorDocument[]
}

export interface VendorPerformance {
  fulfillmentRate: number
  averageLeadTime: number
  qualityScore: number
  onTimeDelivery: number
  totalOrders: number
  totalValue: number
  lastOrderDate: string
}

export interface VendorClassification {
  tier: 'A' | 'B' | 'C'
  category: 'CRITICAL' | 'NON_CRITICAL'
  status: 'TRIAL' | 'PREFERRED' | 'STANDARD'
  tags: string[]
  score: number
  lastReviewDate: string
}

export interface Vendor {
  id: string
  vendorCode: string
  legalName: string
  displayName: string
  gstin: string
  pan: string
  type: 'RAW_MATERIAL' | 'TRANSPORT' | 'SERVICE'
  status: 'DRAFT' | 'UNDER_REVIEW' | 'APPROVED' | 'ACTIVE' | 'INACTIVE' | 'BLACKLISTED'
  
  // Contact Information
  contacts: VendorContact[]
  address: {
    street: string
    city: string
    state: string
    pincode: string
    country: string
  }
  
  // Financial Details
  bankDetails: VendorBankDetails
  
  // Documents
  documents: VendorDocument[]
  
  // Approval Workflow
  approvals: VendorApproval[]
  currentApprovalStage?: string
  
  // Performance & Classification
  performance: VendorPerformance
  classification: VendorClassification
  
  // Metadata
  createdBy: string
  createdDate: string
  approvedDate?: string
  lastModified: string
  modifiedBy: string
  
  // Integration Data
  linkedPOs: string[]
  linkedInvoices: string[]
  linkedGRNs: string[]
}

// Mock Data
export const mockVendors: Vendor[] = [
  {
    id: "VEN001",
    vendorCode: "VEN-2024-001",
    legalName: "ABC Manufacturing Pvt Ltd",
    displayName: "ABC Manufacturing",
    gstin: "29ABCDE1234F1Z5",
    pan: "ABCDE1234F",
    type: "RAW_MATERIAL",
    status: "ACTIVE",
    
    contacts: [
      {
        name: "Rajesh Kumar",
        designation: "Sales Manager",
        phone: "+91 9876543210",
        email: "rajesh@abcmfg.com",
        isPrimary: true
      },
      {
        name: "Priya Sharma",
        designation: "Accounts Manager",
        phone: "+91 9876543211",
        email: "priya@abcmfg.com",
        isPrimary: false
      }
    ],
    
    address: {
      street: "Plot 123, Industrial Area",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560001",
      country: "India"
    },
    
    bankDetails: {
      bankName: "HDFC Bank",
      accountNumber: "12345678901234",
      ifscCode: "HDFC0001234",
      accountType: "Current",
      branchName: "Koramangala Branch",
      accountHolderName: "ABC Manufacturing Pvt Ltd"
    },
    
    documents: [
      {
        id: "DOC001",
        type: "PAN",
        fileName: "pan_certificate.pdf",
        uploadDate: "2024-01-15",
        uploadedBy: "admin",
        verified: true
      },
      {
        id: "DOC002",
        type: "GST",
        fileName: "gst_certificate.pdf",
        uploadDate: "2024-01-15",
        uploadedBy: "admin",
        verified: true
      }
    ],
    
    approvals: [
      {
        id: "APP001",
        stage: "Procurement",
        approver: "John Doe",
        status: "APPROVED",
        comments: "All documents verified",
        timestamp: "2024-01-16T10:00:00Z"
      },
      {
        id: "APP002",
        stage: "Finance",
        approver: "Jane Smith",
        status: "APPROVED",
        comments: "Bank details verified",
        timestamp: "2024-01-17T14:30:00Z"
      },
      {
        id: "APP003",
        stage: "Legal",
        approver: "Mike Johnson",
        status: "APPROVED",
        comments: "Legal compliance confirmed",
        timestamp: "2024-01-18T09:15:00Z"
      }
    ],
    
    performance: {
      fulfillmentRate: 95.5,
      averageLeadTime: 7.2,
      qualityScore: 4.3,
      onTimeDelivery: 92.1,
      totalOrders: 45,
      totalValue: 2850000,
      lastOrderDate: "2024-06-15"
    },
    
    classification: {
      tier: "A",
      category: "CRITICAL",
      status: "PREFERRED",
      tags: ["Reliable", "Quality", "Cost-Effective"],
      score: 87.5,
      lastReviewDate: "2024-06-01"
    },
    
    createdBy: "admin",
    createdDate: "2024-01-15",
    approvedDate: "2024-01-18",
    lastModified: "2024-06-15",
    modifiedBy: "admin",
    
    linkedPOs: ["PO-2024-001", "PO-2024-015", "PO-2024-032"],
    linkedInvoices: ["INV-2024-001", "INV-2024-023"],
    linkedGRNs: ["GRN-2024-001", "GRN-2024-018", "GRN-2024-035"]
  },
  {
    id: "VEN002",
    vendorCode: "VEN-2024-002",
    legalName: "XYZ Transport Services",
    displayName: "XYZ Transport",
    gstin: "29XYZAB5678G2H6",
    pan: "XYZAB5678G",
    type: "TRANSPORT",
    status: "UNDER_REVIEW",
    
    contacts: [
      {
        name: "Suresh Patel",
        designation: "Operations Head",
        phone: "+91 9876543220",
        email: "suresh@xyztransport.com",
        isPrimary: true
      }
    ],
    
    address: {
      street: "Transport Nagar, Sector 15",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
      country: "India"
    },
    
    bankDetails: {
      bankName: "ICICI Bank",
      accountNumber: "56789012345678",
      ifscCode: "ICIC0005678",
      accountType: "Current",
      branchName: "Andheri Branch",
      accountHolderName: "XYZ Transport Services"
    },
    
    documents: [
      {
        id: "DOC003",
        type: "PAN",
        fileName: "xyz_pan.pdf",
        uploadDate: "2024-06-10",
        uploadedBy: "procurement",
        verified: true
      },
      {
        id: "DOC004",
        type: "GST",
        fileName: "xyz_gst.pdf",
        uploadDate: "2024-06-10",
        uploadedBy: "procurement",
        verified: false
      }
    ],
    
    approvals: [
      {
        id: "APP004",
        stage: "Procurement",
        approver: "John Doe",
        status: "APPROVED",
        comments: "Transport license verified",
        timestamp: "2024-06-11T11:00:00Z"
      },
      {
        id: "APP005",
        stage: "Finance",
        approver: "Jane Smith",
        status: "PENDING",
        timestamp: "2024-06-11T11:30:00Z"
      }
    ],
    
    currentApprovalStage: "Finance",
    
    performance: {
      fulfillmentRate: 0,
      averageLeadTime: 0,
      qualityScore: 0,
      onTimeDelivery: 0,
      totalOrders: 0,
      totalValue: 0,
      lastOrderDate: ""
    },
    
    classification: {
      tier: "C",
      category: "NON_CRITICAL",
      status: "TRIAL",
      tags: ["New Vendor"],
      score: 0,
      lastReviewDate: "2024-06-10"
    },
    
    createdBy: "procurement",
    createdDate: "2024-06-10",
    lastModified: "2024-06-11",
    modifiedBy: "procurement",
    
    linkedPOs: [],
    linkedInvoices: [],
    linkedGRNs: []
  },
  {
    id: "VEN003",
    vendorCode: "VEN-2024-003",
    legalName: "Tech Solutions India Pvt Ltd",
    displayName: "Tech Solutions",
    gstin: "29TECHS1234I3J7",
    pan: "TECHS1234I",
    type: "SERVICE",
    status: "ACTIVE",
    
    contacts: [
      {
        name: "Amit Verma",
        designation: "Business Head",
        phone: "+91 9876543230",
        email: "amit@techsolutions.com",
        isPrimary: true
      }
    ],
    
    address: {
      street: "IT Park, Phase 2",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411001",
      country: "India"
    },
    
    bankDetails: {
      bankName: "SBI",
      accountNumber: "34567890123456",
      ifscCode: "SBIN0003456",
      accountType: "Current",
      branchName: "Hinjewadi Branch",
      accountHolderName: "Tech Solutions India Pvt Ltd"
    },
    
    documents: [
      {
        id: "DOC005",
        type: "PAN",
        fileName: "tech_pan.pdf",
        uploadDate: "2024-03-01",
        uploadedBy: "admin",
        verified: true
      },
      {
        id: "DOC006",
        type: "GST",
        fileName: "tech_gst.pdf",
        uploadDate: "2024-03-01",
        uploadedBy: "admin",
        verified: true
      }
    ],
    
    approvals: [
      {
        id: "APP006",
        stage: "Procurement",
        approver: "John Doe",
        status: "APPROVED",
        comments: "Service capability verified",
        timestamp: "2024-03-02T10:00:00Z"
      },
      {
        id: "APP007",
        stage: "Finance",
        approver: "Jane Smith",
        status: "APPROVED",
        comments: "Financial standing good",
        timestamp: "2024-03-03T15:00:00Z"
      }
    ],
    
    performance: {
      fulfillmentRate: 88.2,
      averageLeadTime: 12.5,
      qualityScore: 4.1,
      onTimeDelivery: 85.7,
      totalOrders: 23,
      totalValue: 1250000,
      lastOrderDate: "2024-05-20"
    },
    
    classification: {
      tier: "B",
      category: "NON_CRITICAL",
      status: "STANDARD",
      tags: ["IT Services", "Reliable"],
      score: 72.3,
      lastReviewDate: "2024-05-01"
    },
    
    createdBy: "admin",
    createdDate: "2024-03-01",
    approvedDate: "2024-03-03",
    lastModified: "2024-05-20",
    modifiedBy: "admin",
    
    linkedPOs: ["PO-2024-008", "PO-2024-019"],
    linkedInvoices: ["INV-2024-012"],
    linkedGRNs: ["GRN-2024-009"]
  }
]

export const approvalStages = [
  { id: 'procurement', name: 'Procurement', order: 1 },
  { id: 'finance', name: 'Finance', order: 2 },
  { id: 'legal', name: 'Legal', order: 3 }
]

export const vendorTypes = [
  { value: 'RAW_MATERIAL', label: 'Raw Material' },
  { value: 'TRANSPORT', label: 'Transport' },
  { value: 'SERVICE', label: 'Service' }
]

export const vendorStatuses = [
  { value: 'DRAFT', label: 'Draft', color: 'gray' },
  { value: 'UNDER_REVIEW', label: 'Under Review', color: 'yellow' },
  { value: 'APPROVED', label: 'Approved', color: 'blue' },
  { value: 'ACTIVE', label: 'Active', color: 'green' },
  { value: 'INACTIVE', label: 'Inactive', color: 'orange' },
  { value: 'BLACKLISTED', label: 'Blacklisted', color: 'red' }
]

export const classificationTiers = [
  { value: 'A', label: 'Tier A', description: 'Premium vendors with excellent performance' },
  { value: 'B', label: 'Tier B', description: 'Good vendors with satisfactory performance' },
  { value: 'C', label: 'Tier C', description: 'Basic vendors or new/trial vendors' }
]

export const classificationCategories = [
  { value: 'CRITICAL', label: 'Critical', description: 'Essential for business operations' },
  { value: 'NON_CRITICAL', label: 'Non-Critical', description: 'Important but not essential' }
]

export const classificationStatuses = [
  { value: 'TRIAL', label: 'Trial', description: 'New vendor under evaluation' },
  { value: 'PREFERRED', label: 'Preferred', description: 'Preferred choice for orders' },
  { value: 'STANDARD', label: 'Standard', description: 'Regular vendor' }
] 