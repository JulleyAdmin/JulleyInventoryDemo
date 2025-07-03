// Warehouse data for drone manufacturing

export interface Warehouse {
  id: string
  name: string
  code: string
  type: string
  address: string
  city: string
  state: string
  country: string
  pincode: string
  contactPerson: string
  email: string
  phone: string
  status: "Active" | "Inactive"
  locations: WarehouseLocation[]
}

export interface WarehouseLocation {
  id: string
  code: string
  name: string
  type: string
  capacity: number
  occupancy: number
  status: "Active" | "Inactive" | "Maintenance"
}

// Warehouse data
export const warehouseData: Warehouse[] = [
  {
    id: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RL",
    name: "Main Assembly Warehouse",
    code: "MAW",
    type: "Production",
    address: "42 Industrial Area, Phase 1",
    city: "Bangalore",
    state: "Karnataka",
    country: "India",
    pincode: "560100",
    contactPerson: "Amit Sharma",
    email: "amit.sharma@dronetech.com",
    phone: "+91-9876543210",
    status: "Active",
    locations: [
      {
        id: "loc_01HKGXS7JVZW8Y9T2Q3F4P5RM",
        code: "MAW-A-01",
        name: "Section A - Rack 01",
        type: "Rack",
        capacity: 100,
        occupancy: 65,
        status: "Active",
      },
      {
        id: "loc_01HKGXS7JVZW8Y9T2Q3F4P5RN",
        code: "MAW-A-02",
        name: "Section A - Rack 02",
        type: "Rack",
        capacity: 100,
        occupancy: 78,
        status: "Active",
      },
      {
        id: "loc_01HKGXS7JVZW8Y9T2Q3F4P5RO",
        code: "MAW-B-01",
        name: "Section B - Rack 01",
        type: "Rack",
        capacity: 100,
        occupancy: 45,
        status: "Active",
      },
      {
        id: "loc_01HKGXS7JVZW8Y9T2Q3F4P5RP",
        code: "MAW-B-02",
        name: "Section B - Rack 02",
        type: "Rack",
        capacity: 100,
        occupancy: 60,
        status: "Active",
      },
      {
        id: "loc_01HKGXS7JVZW8Y9T2Q3F4P5RQ",
        code: "MAW-C-01",
        name: "Section C - Rack 01",
        type: "Rack",
        capacity: 100,
        occupancy: 55,
        status: "Active",
      },
    ],
  },
  {
    id: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RM",
    name: "QA Hold Zone",
    code: "QHZ",
    type: "Quality Control",
    address: "42 Industrial Area, Phase 1",
    city: "Bangalore",
    state: "Karnataka",
    country: "India",
    pincode: "560100",
    contactPerson: "Deepak Sharma",
    email: "deepak.sharma@dronetech.com",
    phone: "+91-9876543211",
    status: "Active",
    locations: [
      {
        id: "loc_01HKGXS7JVZW8Y9T2Q3F4P5RR",
        code: "QHZ-A-01",
        name: "QA Zone A - Rack 01",
        type: "Rack",
        capacity: 50,
        occupancy: 25,
        status: "Active",
      },
      {
        id: "loc_01HKGXS7JVZW8Y9T2Q3F4P5RS",
        code: "QHZ-A-02",
        name: "QA Zone A - Rack 02",
        type: "Rack",
        capacity: 50,
        occupancy: 15,
        status: "Active",
      },
    ],
  },
  {
    id: "wh_01HKGXS7JVZW8Y9T2Q3F4P5RN",
    name: "Field Depot",
    code: "FDP",
    type: "Service",
    address: "15 Tech Park, Whitefield",
    city: "Bangalore",
    state: "Karnataka",
    country: "India",
    pincode: "560066",
    contactPerson: "Kiran Patel",
    email: "kiran.patel@dronetech.com",
    phone: "+91-9876543212",
    status: "Active",
    locations: [
      {
        id: "loc_01HKGXS7JVZW8Y9T2Q3F4P5RT",
        code: "FDP-A-01",
        name: "Field Depot A - Rack 01",
        type: "Rack",
        capacity: 75,
        occupancy: 35,
        status: "Active",
      },
      {
        id: "loc_01HKGXS7JVZW8Y9T2Q3F4P5RU",
        code: "FDP-A-02",
        name: "Field Depot A - Rack 02",
        type: "Rack",
        capacity: 75,
        occupancy: 20,
        status: "Active",
      },
    ],
  },
]
