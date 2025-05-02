export interface ServiceCategory {
  _id: string;
  name: string;
  icon: string;
  description: string;
}

export interface ServiceOption {
  _id: string;
  name: string;
  price: number;
}

export interface ServiceOptionMap {
  [key: string]: ServiceOption[];
}

export interface ServiceRequest {
  _id: string;
  category: string;
  categoryId: string;
  option: string;
  optionId: string;
  serviceId: string;
  price: number;
  image: string;
  description: string;
  estimatedDelivery: string;
  availability: boolean;
  created_at: string;
  paymentStatus?: "paid" | "pending" | "unpaid";
  customerName?: string;
  customerType?: "in-house" | "walk-in";
  roomNumber?: string;
}

export const serviceCategories: ServiceCategory[] = [
  {
    _id: "sc1",
    name: "Cleaning",
    icon: "/icons/pizza.svg",
    description: "Professional cleaning services for all types of spaces",
  },
  {
    _id: "sc2",
    name: "Maintenance",
    icon: "/icons/bread.svg",
    description: "Equipment and facility maintenance services",
  },
  {
    _id: "sc3",
    name: "Delivery",
    icon: "/icons/burger.svg",
    description: "Fast and reliable delivery services",
  },
  {
    _id: "sc4",
    name: "Consulting",
    icon: "/icons/juice.svg",
    description: "Expert business consulting services",
  },
];

export const serviceOptions: ServiceOptionMap = {
  sc1: [
    { _id: "so1", name: "Deep Cleaning", price: 15000 },
    { _id: "so2", name: "Regular Cleaning", price: 8000 },
    { _id: "so3", name: "Window Cleaning", price: 5000 },
  ],
  sc2: [
    { _id: "so4", name: "Equipment Repair", price: 12000 },
    { _id: "so5", name: "Preventive Maintenance", price: 18000 },
    { _id: "so6", name: "Facility Inspection", price: 9500 },
  ],
  sc3: [
    { _id: "so7", name: "Same-day Delivery", price: 3000 },
    { _id: "so8", name: "Express Delivery", price: 5000 },
    { _id: "so9", name: "Scheduled Delivery", price: 2000 },
  ],
  sc4: [
    { _id: "so10", name: "Business Strategy", price: 50000 },
    { _id: "so11", name: "Financial Advisory", price: 45000 },
    { _id: "so12", name: "Market Research", price: 35000 },
  ],
};

export const serviceRequests: ServiceRequest[] = [
  {
    _id: "sr1",
    category: "Cleaning",
    categoryId: "sc1",
    option: "Deep Cleaning",
    optionId: "so1",
    serviceId: "SRV00123",
    price: 15000,
    image: "/icons/bread.svg",
    description: "Professional deep cleaning service for commercial spaces",
    estimatedDelivery: "2 hours",
    availability: true,
    created_at: "2025-04-25T10:30:00Z",
    paymentStatus: "paid",
  },
  {
    _id: "sr2",
    category: "Maintenance",
    categoryId: "sc2",
    option: "Equipment Repair",
    optionId: "so4",
    serviceId: "SRV00124",
    price: 12000,
    image: "/icons/burger.svg",
    description: "Professional repair services for kitchen equipment",
    estimatedDelivery: "3 hours",
    availability: true,
    created_at: "2025-04-26T14:15:00Z",
    paymentStatus: "pending",
    customerName: "John Smith",
    customerType: "walk-in",
  },
  {
    _id: "sr3",
    category: "Delivery",
    categoryId: "sc3",
    option: "Same-day Delivery",
    optionId: "so7",
    serviceId: "SRV00125",
    price: 3000,
    image: "/icons/juice.svg",
    description: "Same-day delivery service for local orders",
    estimatedDelivery: "30 minutes",
    availability: true,
    created_at: "2025-04-27T09:45:00Z",
    paymentStatus: "unpaid",
  },
  {
    _id: "sr4",
    category: "Consulting",
    categoryId: "sc4",
    option: "Business Strategy",
    optionId: "so10",
    serviceId: "SRV00126",
    price: 50000,
    image: "/icons/pizza.svg",
    description: "Strategic business consulting services",
    estimatedDelivery: "5 hours",
    availability: false,
    created_at: "2025-04-28T15:20:00Z",
    paymentStatus: "paid",
  },
  {
    _id: "sr5",
    category: "Cleaning",
    categoryId: "sc1",
    option: "Regular Cleaning",
    optionId: "so2",
    serviceId: "SRV00127",
    price: 8000,
    image: "/icons/shopping-bag.svg",
    description: "Regular commercial cleaning services",
    estimatedDelivery: "1 hour",
    availability: true,
    created_at: "2025-04-29T11:10:00Z",
    paymentStatus: "pending",
    customerName: "Sarah Johnson",
    customerType: "in-house",
    roomNumber: "302",
  },
  {
    _id: "sr6",
    category: "Maintenance",
    categoryId: "sc2",
    option: "Preventive Maintenance",
    optionId: "so5",
    serviceId: "SRV00128",
    price: 18000,
    image: "/icons/bread.svg",
    description: "Preventive maintenance for all restaurant equipment",
    estimatedDelivery: "4 hours",
    availability: false,
    created_at: "2025-04-30T08:30:00Z",
    paymentStatus: "unpaid",
  },
];
