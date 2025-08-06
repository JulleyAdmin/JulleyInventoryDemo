// Department Allocation Data

export interface DepartmentAllocation {
  allocation_id: string
  organization_id: string
  department: string
  product_id: string
  product_name: string
  product_code: string
  uom: string
  monthly_allocation: number
  allocated_month: string // YYYY-MM format
  consumed_quantity: number
  status: "Active" | "Inactive" | "Suspended" | "Exceeded"
  notes: string | null
  created_at: string
  updated_at: string
  created_by: string
}

export const mockDepartmentAllocations: DepartmentAllocation[] = [
  {
    allocation_id: "alloc001",
    organization_id: "org123",
    department: "Production",
    product_id: "prod001",
    product_name: "Steel Rods 12mm",
    product_code: "STL-001",
    uom: "KG",
    monthly_allocation: 500,
    allocated_month: "2024-01",
    consumed_quantity: 450,
    status: "Active",
    notes: null,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-15T10:30:00Z",
    created_by: "user001"
  },
  {
    allocation_id: "alloc002",
    organization_id: "org123", 
    department: "Production",
    product_id: "prod002",
    product_name: "Welding Electrodes",
    product_code: "WLD-002",
    uom: "KG",
    monthly_allocation: 100,
    allocated_month: "2024-01",
    consumed_quantity: 120,
    status: "Exceeded",
    notes: "Exceeded allocation due to increased production demand",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-20T14:15:00Z",
    created_by: "user001"
  },
  {
    allocation_id: "alloc003",
    organization_id: "org123",
    department: "Maintenance",
    product_id: "prod003",
    product_name: "Ball Bearings 6203",
    product_code: "BRG-003",
    uom: "PCS",
    monthly_allocation: 50,
    allocated_month: "2024-01",
    consumed_quantity: 35,
    status: "Active",
    notes: null,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-10T09:45:00Z",
    created_by: "user002"
  },
  {
    allocation_id: "alloc004",
    organization_id: "org123",
    department: "Quality Control",
    product_id: "prod004",
    product_name: "Vibration Tester",
    product_code: "VBT-004",
    uom: "PCS",
    monthly_allocation: 2,
    allocated_month: "2024-01",
    consumed_quantity: 1,
    status: "Active",
    notes: null,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-05T16:20:00Z",
    created_by: "user003"
  },
  {
    allocation_id: "alloc005",
    organization_id: "org123",
    department: "R&D",
    product_id: "prod005",
    product_name: "Chemical Reagent A",
    product_code: "CHM-005",
    uom: "LITER",
    monthly_allocation: 25,
    allocated_month: "2024-01",
    consumed_quantity: 30,
    status: "Exceeded",
    notes: "Research project required additional chemicals",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-18T11:30:00Z",
    created_by: "user004"
  },
  {
    allocation_id: "alloc006",
    organization_id: "org123",
    department: "IT",
    product_id: "prod006",
    product_name: "Ethernet Cables Cat6",
    product_code: "ELC-006",
    uom: "MTR",
    monthly_allocation: 100,
    allocated_month: "2024-01",
    consumed_quantity: 85,
    status: "Active",
    notes: null,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-12T13:45:00Z",
    created_by: "user005"
  },
  {
    allocation_id: "alloc007",
    organization_id: "org123",
    department: "Packaging",
    product_id: "prod007",
    product_name: "Cardboard Boxes Medium",
    product_code: "BOX-007",
    uom: "PCS",
    monthly_allocation: 1000,
    allocated_month: "2024-01",
    consumed_quantity: 850,
    status: "Active",
    notes: null,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-22T08:15:00Z",
    created_by: "user006"
  },
  {
    allocation_id: "alloc008",
    organization_id: "org123",
    department: "Maintenance",
    product_id: "prod008",
    product_name: "Brake Wire 2mm",
    product_code: "BWR-008",
    uom: "MTR",
    monthly_allocation: 500,
    allocated_month: "2024-01",
    consumed_quantity: 0,
    status: "Inactive",
    notes: "Allocation suspended due to budget constraints",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-03T10:00:00Z",
    created_by: "user002"
  },
  {
    allocation_id: "alloc009", 
    organization_id: "org123",
    department: "Sales",
    product_id: "prod001",
    product_name: "Steel Rods 12mm",
    product_code: "STL-001",
    uom: "KG",
    monthly_allocation: 50,
    allocated_month: "2024-01",
    consumed_quantity: 45,
    status: "Active",
    notes: "For demonstration purposes",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-08T15:30:00Z",
    created_by: "user007"
  },
  {
    allocation_id: "alloc010",
    organization_id: "org123",
    department: "Administration",
    product_id: "prod006",
    product_name: "Ethernet Cables Cat6",
    product_code: "ELC-006", 
    uom: "MTR",
    monthly_allocation: 20,
    allocated_month: "2024-01",
    consumed_quantity: 15,
    status: "Active",
    notes: null,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-14T12:00:00Z",
    created_by: "user008"
  }
]

export const departments = [
  { id: "Production", name: "Production" },
  { id: "Maintenance", name: "Maintenance" },
  { id: "Quality Control", name: "Quality Control" },
  { id: "R&D", name: "R&D" },
  { id: "IT", name: "IT" },
  { id: "Packaging", name: "Packaging" },
  { id: "Sales", name: "Sales" },
  { id: "Administration", name: "Administration" },
  { id: "Marketing", name: "Marketing" }
]

// Available items for allocation - derived from item master data
export const availableItems = [
  { id: "prod001", name: "Steel Rods 12mm", code: "STL-001", uom: "KG" },
  { id: "prod002", name: "Welding Electrodes", code: "WLD-002", uom: "KG" },
  { id: "prod003", name: "Ball Bearings 6203", code: "BRG-003", uom: "PCS" },
  { id: "prod004", name: "Vibration Tester", code: "VBT-004", uom: "PCS" },
  { id: "prod005", name: "Chemical Reagent A", code: "CHM-005", uom: "LITER" },
  { id: "prod006", name: "Ethernet Cables Cat6", code: "ELC-006", uom: "MTR" },
  { id: "prod007", name: "Cardboard Boxes Medium", code: "BOX-007", uom: "PCS" },
  { id: "prod008", name: "Brake Wire 2mm", code: "BWR-008", uom: "MTR" }
]

// Helper functions
export function getAllocationById(id: string): DepartmentAllocation | undefined {
  return mockDepartmentAllocations.find(allocation => allocation.allocation_id === id)
}

export function getAllocationsByDepartment(department: string): DepartmentAllocation[] {
  return mockDepartmentAllocations.filter(allocation => allocation.department === department)
}

export function getAllocationsByStatus(status: string): DepartmentAllocation[] {
  return mockDepartmentAllocations.filter(allocation => allocation.status === status)
}

export function getHighConsumptionAllocations(threshold: number = 0.9): DepartmentAllocation[] {
  return mockDepartmentAllocations.filter(allocation => {
    const consumptionRate = allocation.consumed_quantity / allocation.monthly_allocation
    return consumptionRate >= threshold && allocation.status === "Active"
  })
}

export function isDuplicateAllocation(department: string, productId: string, month: string, excludeId?: string): boolean {
  return mockDepartmentAllocations.some(allocation => 
    allocation.department === department && 
    allocation.product_id === productId && 
    allocation.allocated_month === month &&
    allocation.allocation_id !== excludeId
  )
}