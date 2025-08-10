export interface User {
  id: string
  username: string
  password: string
  email: string
  name: string
  role: "admin" | "staff" | "customer"
  avatar?: string
  permissions: string[]
  restaurantId?: string
  position?: string
  phone?: string
  joinDate: string
  isActive: boolean
}

export interface Restaurant {
  id: string
  name: string
  address: string
  phone: string
  email: string
}

// Dummy Database
export const restaurants: Restaurant[] = [
  {
    id: "rest_1",
    name: "GourmetHub Downtown",
    address: "123 Main St, Downtown",
    phone: "(555) 123-4567",
    email: "info@gourmethub.com",
  },
]

export const users: User[] = [
  // Admin Users
  {
    id: "admin_1",
    username: "admin",
    password: "admin123",
    email: "admin@gourmethub.com",
    name: "Restaurant Manager",
    role: "admin",
    permissions: ["all"],
    restaurantId: "rest_1",
    position: "General Manager",
    phone: "(555) 123-4567",
    joinDate: "2023-01-15",
    isActive: true,
  },
  {
    id: "admin_2",
    username: "manager",
    password: "manager123",
    email: "manager@gourmethub.com",
    name: "Sarah Johnson",
    role: "admin",
    permissions: ["all"],
    restaurantId: "rest_1",
    position: "Assistant Manager",
    phone: "(555) 123-4568",
    joinDate: "2023-02-01",
    isActive: true,
  },

  // Staff Users
  {
    id: "staff_1",
    username: "chef",
    password: "chef123",
    email: "chef@gourmethub.com",
    name: "Marco Rodriguez",
    role: "staff",
    permissions: ["kitchen", "orders", "menu_view"],
    restaurantId: "rest_1",
    position: "Head Chef",
    phone: "(555) 123-4569",
    joinDate: "2023-01-20",
    isActive: true,
  },
  {
    id: "staff_2",
    username: "waiter",
    password: "waiter123",
    email: "waiter@gourmethub.com",
    name: "Emily Davis",
    role: "staff",
    permissions: ["orders", "reservations", "billing", "menu_view"],
    restaurantId: "rest_1",
    position: "Senior Waiter",
    phone: "(555) 123-4570",
    joinDate: "2023-03-10",
    isActive: true,
  },
  {
    id: "staff_3",
    username: "cashier",
    password: "cashier123",
    email: "cashier@gourmethub.com",
    name: "David Wilson",
    role: "staff",
    permissions: ["billing", "orders", "menu_view"],
    restaurantId: "rest_1",
    position: "Cashier",
    phone: "(555) 123-4571",
    joinDate: "2023-04-05",
    isActive: true,
  },

  // Customer Users
  {
    id: "customer_1",
    username: "customer",
    password: "customer123",
    email: "john.smith@email.com",
    name: "John Smith",
    role: "customer",
    permissions: ["menu_view", "orders_own", "reservations_own"],
    phone: "(555) 987-6543",
    joinDate: "2023-06-15",
    isActive: true,
  },
  {
    id: "customer_2",
    username: "jane.doe",
    password: "jane123",
    email: "jane.doe@email.com",
    name: "Jane Doe",
    role: "customer",
    permissions: ["menu_view", "orders_own", "reservations_own"],
    phone: "(555) 987-6544",
    joinDate: "2023-07-20",
    isActive: true,
  },
  {
    id: "customer_3",
    username: "mike.brown",
    password: "mike123",
    email: "mike.brown@email.com",
    name: "Mike Brown",
    role: "customer",
    permissions: ["menu_view", "orders_own", "reservations_own"],
    phone: "(555) 987-6545",
    joinDate: "2023-08-01",
    isActive: true,
  },
]

// Staff Management Data
export const staffSchedule = [
  {
    id: "schedule_1",
    staffId: "staff_1",
    staffName: "Marco Rodriguez",
    position: "Head Chef",
    date: "2024-01-15",
    shift: "morning",
    startTime: "06:00",
    endTime: "14:00",
    status: "scheduled",
    hourlyRate: 25.0,
  },
  {
    id: "schedule_2",
    staffId: "staff_2",
    staffName: "Emily Davis",
    position: "Senior Waiter",
    date: "2024-01-15",
    shift: "evening",
    startTime: "14:00",
    endTime: "22:00",
    status: "scheduled",
    hourlyRate: 18.0,
  },
  {
    id: "schedule_3",
    staffId: "staff_3",
    staffName: "David Wilson",
    position: "Cashier",
    date: "2024-01-15",
    shift: "full",
    startTime: "09:00",
    endTime: "17:00",
    status: "scheduled",
    hourlyRate: 16.0,
  },
]

// Billing Data
export const bills = [
  {
    id: "bill_1",
    orderId: "order_1",
    customerId: "customer_1",
    customerName: "John Smith",
    table: "Table 5",
    items: [
      { name: "Gourmet Cheeseburger", quantity: 2, price: 12.99, total: 25.98 },
      { name: "French Fries", quantity: 1, price: 4.99, total: 4.99 },
      { name: "Coca Cola", quantity: 2, price: 2.99, total: 5.98 },
    ],
    subtotal: 36.95,
    tax: 2.96,
    tip: 5.55,
    total: 45.46,
    paymentMethod: "credit_card",
    paymentStatus: "paid",
    date: "2024-01-10",
    time: "14:30",
    serverId: "staff_2",
    serverName: "Emily Davis",
  },
  {
    id: "bill_2",
    orderId: "order_2",
    customerId: "customer_2",
    customerName: "Jane Doe",
    table: "Table 2",
    items: [
      { name: "Grilled Salmon", quantity: 1, price: 18.99, total: 18.99 },
      { name: "Caesar Salad", quantity: 1, price: 8.99, total: 8.99 },
      { name: "White Wine", quantity: 2, price: 8.99, total: 17.98 },
    ],
    subtotal: 45.96,
    tax: 3.68,
    tip: 9.19,
    total: 58.83,
    paymentMethod: "cash",
    paymentStatus: "paid",
    date: "2024-01-10",
    time: "15:15",
    serverId: "staff_2",
    serverName: "Emily Davis",
  },
]

// Reports Data
export const salesData = [
  { date: "2024-01-01", revenue: 1250.0, orders: 45, customers: 38 },
  { date: "2024-01-02", revenue: 1380.5, orders: 52, customers: 41 },
  { date: "2024-01-03", revenue: 1125.75, orders: 38, customers: 32 },
  { date: "2024-01-04", revenue: 1456.25, orders: 58, customers: 47 },
  { date: "2024-01-05", revenue: 1678.9, orders: 63, customers: 55 },
  { date: "2024-01-06", revenue: 1834.2, orders: 71, customers: 62 },
  { date: "2024-01-07", revenue: 1567.45, orders: 59, customers: 48 },
]

// Settings Data
export const restaurantSettings = {
  general: {
    restaurantName: "GourmetHub Downtown",
    address: "123 Main St, Downtown",
    phone: "(555) 123-4567",
    email: "info@gourmethub.com",
    website: "www.gourmethub.com",
    timezone: "America/New_York",
    currency: "USD",
  },
  hours: {
    monday: { open: "11:00", close: "22:00", closed: false },
    tuesday: { open: "11:00", close: "22:00", closed: false },
    wednesday: { open: "11:00", close: "22:00", closed: false },
    thursday: { open: "11:00", close: "22:00", closed: false },
    friday: { open: "11:00", close: "23:00", closed: false },
    saturday: { open: "10:00", close: "23:00", closed: false },
    sunday: { open: "10:00", close: "21:00", closed: false },
  },
  payment: {
    acceptCash: true,
    acceptCard: true,
    acceptDigital: true,
    taxRate: 8.25,
    serviceCharge: 0,
    tipSuggestions: [15, 18, 20, 25],
  },
  notifications: {
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    orderAlerts: true,
    reservationAlerts: true,
    staffAlerts: true,
  },
}

// Tables Data
export const tables = [
  { id: "table_1", number: 1, seats: 2, status: "available", location: "window" },
  { id: "table_2", number: 2, seats: 4, status: "occupied", location: "center" },
  { id: "table_3", number: 3, seats: 2, status: "available", location: "window" },
  { id: "table_4", number: 4, seats: 6, status: "reserved", location: "private" },
  { id: "table_5", number: 5, seats: 4, status: "occupied", location: "center" },
  { id: "table_6", number: 6, seats: 2, status: "cleaning", location: "bar" },
  { id: "table_7", number: 7, seats: 8, status: "available", location: "private" },
  { id: "table_8", number: 8, seats: 4, status: "occupied", location: "center" },
  { id: "table_9", number: 9, seats: 2, status: "available", location: "window" },
  { id: "table_10", number: 10, seats: 4, status: "available", location: "center" },
  { id: "table_11", number: 11, seats: 6, status: "reserved", location: "private" },
  { id: "table_12", number: 12, seats: 2, status: "available", location: "bar" },
]

// Authentication Functions
export const authenticateUser = (username: string, password: string): User | null => {
  const user = users.find(
    (u) => (u.username === username || u.email === username) && u.password === password && u.isActive,
  )
  return user || null
}

export const getUserById = (id: string): User | null => {
  return users.find((u) => u.id === id) || null
}

export const hasPermission = (user: User, permission: string): boolean => {
  return user.permissions.includes("all") || user.permissions.includes(permission)
}

// Sample Orders Data
export const orders = [
  {
    id: "order_1",
    customerId: "customer_1",
    customerName: "John Smith",
    table: "Table 5",
    items: [
      { name: "Gourmet Cheeseburger", quantity: 2, price: 12.99, notes: "No onions" },
      { name: "French Fries", quantity: 1, price: 4.99, notes: "" },
      { name: "Coca Cola", quantity: 2, price: 2.99, notes: "Extra ice" },
    ],
    total: 28.97,
    status: "Pending",
    orderTime: "2:15 PM",
    estimatedTime: "15 min",
    serverId: "staff_2",
    serverName: "Emily Davis",
    priority: "normal",
    date: "2024-01-10",
  },
  {
    id: "order_2",
    customerId: "customer_2",
    customerName: "Jane Doe",
    table: "Table 2",
    items: [
      { name: "Grilled Salmon", quantity: 1, price: 18.99, notes: "Medium rare" },
      { name: "Caesar Salad", quantity: 1, price: 8.99, notes: "Dressing on side" },
      { name: "White Wine", quantity: 2, price: 8.99, notes: "Chardonnay" },
    ],
    total: 45.98,
    status: "Preparing",
    orderTime: "2:10 PM",
    estimatedTime: "8 min",
    serverId: "staff_2",
    serverName: "Emily Davis",
    priority: "high",
    date: "2024-01-10",
  },
]

// Sample Reservations Data
export const reservations = [
  {
    id: "res_1",
    customerId: "customer_1",
    customerName: "John Smith",
    date: "2024-01-15",
    time: "19:00",
    partySize: 4,
    table: "Table 8",
    status: "confirmed",
    phone: "(555) 987-6543",
    notes: "Anniversary dinner",
  },
  {
    id: "res_2",
    customerId: "customer_3",
    customerName: "Mike Brown",
    date: "2024-01-15",
    time: "20:30",
    partySize: 2,
    table: "Table 12",
    status: "pending",
    phone: "(555) 987-6545",
    notes: "Window seat preferred",
  },
]
