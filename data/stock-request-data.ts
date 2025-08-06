import { StockRequest, StockRequestItem, StockRequestApproval } from "@/types/inventory-model"

// Mock Stock Requests
export const mockStockRequests: StockRequest[] = [
  {
    request_id: "req001",
    organization_id: "org123",
    request_number: "SR/2024/001",
    requested_by: "user001",
    requesting_department: "Production",
    location_id: "wh-1",
    request_date: "2024-01-15",
    required_by_date: "2024-01-20",
    purpose: "Monthly production materials requirement",
    status: "Approved",
    approved_by: "user002",
    approval_date: "2024-01-16",
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-16T14:30:00Z"
  },
  {
    request_id: "req002",
    organization_id: "org123",
    request_number: "SR/2024/002",
    requested_by: "user003",
    requesting_department: "Maintenance",
    location_id: "wh-1",
    request_date: "2024-01-16",
    required_by_date: "2024-01-18",
    purpose: "Urgent spare parts for machine repair",
    status: "Submitted",
    approved_by: null,
    approval_date: null,
    created_at: "2024-01-16T09:00:00Z",
    updated_at: "2024-01-16T09:00:00Z"
  },
  {
    request_id: "req003",
    organization_id: "org123",
    request_number: "SR/2024/003",
    requested_by: "user004",
    requesting_department: "Quality Control",
    location_id: "wh-1",
    request_date: "2024-01-14",
    required_by_date: "2024-01-21",
    purpose: "Testing materials for new product batch",
    status: "Issued",
    approved_by: "user002",
    approval_date: "2024-01-14",
    created_at: "2024-01-14T11:00:00Z",
    updated_at: "2024-01-15T16:00:00Z"
  },
  {
    request_id: "req004",
    organization_id: "org123",
    request_number: "SR/2024/004",
    requested_by: "user005",
    requesting_department: "R&D",
    location_id: "wh-2",
    request_date: "2024-01-17",
    required_by_date: "2024-01-25",
    purpose: "Prototype development materials",
    status: "Draft",
    approved_by: null,
    approval_date: null,
    created_at: "2024-01-17T08:30:00Z",
    updated_at: "2024-01-17T08:30:00Z"
  },
  {
    request_id: "req005",
    organization_id: "org123",
    request_number: "SR/2024/005",
    requested_by: "user006",
    requesting_department: "Packaging",
    location_id: "wh-3",
    request_date: "2024-01-13",
    required_by_date: "2024-01-15",
    purpose: "Packaging materials for export order",
    status: "Closed",
    approved_by: "user002",
    approval_date: "2024-01-13",
    created_at: "2024-01-13T14:00:00Z",
    updated_at: "2024-01-15T18:00:00Z"
  },
  {
    request_id: "req006",
    organization_id: "org123",
    request_number: "SR/2024/006",
    requested_by: "user007",
    requesting_department: "IT Department",
    request_date: "2024-01-16",
    required_by_date: "2024-01-20",
    purpose: "Computer peripherals and cables",
    status: "Rejected",
    approved_by: "user002",
    approval_date: "2024-01-16",
    created_at: "2024-01-16T13:00:00Z",
    updated_at: "2024-01-16T15:00:00Z"
  }
]

// Mock Stock Request Items
export const mockStockRequestItems: StockRequestItem[] = [
  // Items for SR/2024/001 (Approved)
  {
    request_item_id: "ri001",
    request_id: "req001",
    product_id: "prod001",
    quantity_requested: 100,
    quantity_approved: 100,
    quantity_issued: 80,
    uom_id: "uom001",
    priority: "High",
    notes: "Urgent requirement",
    status: "Partially Issued"
  },
  {
    request_item_id: "ri002",
    request_id: "req001",
    product_id: "prod002",
    quantity_requested: 50,
    quantity_approved: 50,
    quantity_issued: 50,
    uom_id: "uom001",
    priority: "Medium",
    notes: null,
    status: "Fully Issued"
  },
  // Items for SR/2024/002 (Submitted)
  {
    request_item_id: "ri003",
    request_id: "req002",
    product_id: "prod003",
    quantity_requested: 5,
    quantity_approved: null,
    quantity_issued: null,
    uom_id: "uom001",
    priority: "High",
    notes: "Machine breakdown - urgent",
    status: "Pending"
  },
  {
    request_item_id: "ri004",
    request_id: "req002",
    product_id: "prod004",
    quantity_requested: 10,
    quantity_approved: null,
    quantity_issued: null,
    uom_id: "uom001",
    priority: "High",
    notes: "Spare parts",
    status: "Pending"
  },
  // Items for SR/2024/003 (Issued)
  {
    request_item_id: "ri005",
    request_id: "req003",
    product_id: "prod005",
    quantity_requested: 25,
    quantity_approved: 25,
    quantity_issued: 25,
    uom_id: "uom002",
    priority: "Medium",
    notes: "QC testing batch",
    status: "Fully Issued"
  },
  // Items for SR/2024/004 (Draft)
  {
    request_item_id: "ri006",
    request_id: "req004",
    product_id: "prod006",
    quantity_requested: 15,
    quantity_approved: null,
    quantity_issued: null,
    uom_id: "uom001",
    priority: "Low",
    notes: "R&D prototype",
    status: "Pending"
  },
  // Items for SR/2024/005 (Closed)
  {
    request_item_id: "ri007",
    request_id: "req005",
    product_id: "prod007",
    quantity_requested: 200,
    quantity_approved: 200,
    quantity_issued: 200,
    uom_id: "uom003",
    priority: "High",
    notes: "Export packaging",
    status: "Fully Issued"
  },
  {
    request_item_id: "ri008",
    request_id: "req005",
    product_id: "prod008",
    quantity_requested: 500,
    quantity_approved: 500,
    quantity_issued: 500,
    uom_id: "uom001",
    priority: "High",
    notes: "Bubble wrap",
    status: "Fully Issued"
  }
]

// Mock Approval History
export const mockStockRequestApprovals: StockRequestApproval[] = [
  {
    approval_id: "app001",
    request_id: "req001",
    approver_id: "user002",
    approval_level: 1,
    action: "Approved",
    comments: "Approved for production needs",
    action_date: "2024-01-16T14:30:00Z"
  },
  {
    approval_id: "app002",
    request_id: "req003",
    approver_id: "user002",
    approval_level: 1,
    action: "Approved",
    comments: "Approved for QC testing",
    action_date: "2024-01-14T12:00:00Z"
  },
  {
    approval_id: "app003",
    request_id: "req005",
    approver_id: "user002",
    approval_level: 1,
    action: "Approved",
    comments: "Urgent export order",
    action_date: "2024-01-13T14:30:00Z"
  },
  {
    approval_id: "app004",
    request_id: "req006",
    approver_id: "user002",
    approval_level: 1,
    action: "Rejected",
    comments: "Budget constraints - please resubmit next month",
    action_date: "2024-01-16T15:00:00Z"
  }
]

// Helper functions
export const getRequestsByStatus = (status: string) => {
  return mockStockRequests.filter(req => req.status === status)
}

export const getRequestItems = (requestId: string) => {
  return mockStockRequestItems.filter(item => item.request_id === requestId)
}

export const getRequestApprovals = (requestId: string) => {
  return mockStockRequestApprovals.filter(approval => approval.request_id === requestId)
}

// Summary data for dashboard
export const requestSummary = {
  total: mockStockRequests.length,
  draft: mockStockRequests.filter(r => r.status === "Draft").length,
  submitted: mockStockRequests.filter(r => r.status === "Submitted").length,
  approved: mockStockRequests.filter(r => r.status === "Approved").length,
  issued: mockStockRequests.filter(r => r.status === "Issued").length,
  closed: mockStockRequests.filter(r => r.status === "Closed").length,
  rejected: mockStockRequests.filter(r => r.status === "Rejected").length,
}

// Departments for filtering
export const departments = [
  "Production",
  "Maintenance",
  "Quality Control",
  "R&D",
  "Packaging",
  "IT Department",
  "Warehouse",
  "Sales",
  "Marketing",
  "Finance"
]

// Mock product details for display
export const mockProductDetails = {
  "prod001": { name: "Steel Rods 10mm", currentStock: 500, unit: "PCS" },
  "prod002": { name: "Welding Wire", currentStock: 200, unit: "KG" },
  "prod003": { name: "Bearing 6205", currentStock: 20, unit: "PCS" },
  "prod004": { name: "V-Belt A-50", currentStock: 15, unit: "PCS" },
  "prod005": { name: "Chemical Reagent A", currentStock: 50, unit: "LTR" },
  "prod006": { name: "Electronic Components Kit", currentStock: 30, unit: "SET" },
  "prod007": { name: "Corrugated Boxes Large", currentStock: 1000, unit: "PCS" },
  "prod008": { name: "Bubble Wrap Roll", currentStock: 2000, unit: "MTR" }
}

// Mock users for display
export const mockUsers = {
  "user001": { name: "John Smith", department: "Production", role: "Manager" },
  "user002": { name: "Sarah Johnson", department: "Management", role: "Department Head" },
  "user003": { name: "Mike Wilson", department: "Maintenance", role: "Supervisor" },
  "user004": { name: "Emily Brown", department: "Quality Control", role: "QC Inspector" },
  "user005": { name: "David Lee", department: "R&D", role: "Research Engineer" },
  "user006": { name: "Lisa Chen", department: "Packaging", role: "Packaging Supervisor" },
  "user007": { name: "Tom Anderson", department: "IT Department", role: "IT Manager" }
}