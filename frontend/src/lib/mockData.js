// Realistic Indian SMB mock data for AutoPilot AI

export const KPIS = [
  { key: "today_revenue", label: "Today's Revenue", value: 84250, change: 12.4, trend: [24, 28, 22, 30, 32, 38, 42], testId: "kpi-today-revenue" },
  { key: "month_revenue", label: "Monthly Revenue", value: 1842500, change: 18.2, trend: [120, 130, 140, 155, 160, 170, 184], testId: "kpi-month-revenue" },
  { key: "orders", label: "Orders", value: 342, change: 8.6, trend: [40, 42, 48, 52, 55, 60, 62], testId: "kpi-orders" },
  { key: "customers", label: "Customers", value: 1287, change: 5.2, trend: [110, 118, 125, 128, 130, 132, 134], testId: "kpi-customers" },
  { key: "pending_payments", label: "Pending Payments", value: 128500, change: -6.4, trend: [180, 172, 165, 158, 152, 140, 128], testId: "kpi-pending" },
  { key: "inventory_alerts", label: "Inventory Alerts", value: 14, change: 22.0, trend: [6, 8, 9, 10, 11, 12, 14], testId: "kpi-alerts" },
  { key: "appointments", label: "Appointments", value: 27, change: 15.0, trend: [10, 12, 14, 16, 18, 22, 27], testId: "kpi-appointments" },
];

export const REVENUE_SERIES = [
  { month: "Aug", revenue: 962000, profit: 285000, expenses: 677000 },
  { month: "Sep", revenue: 1078000, profit: 322000, expenses: 756000 },
  { month: "Oct", revenue: 1235000, profit: 401000, expenses: 834000 },
  { month: "Nov", revenue: 1420000, profit: 468000, expenses: 952000 },
  { month: "Dec", revenue: 1685000, profit: 552000, expenses: 1133000 },
  { month: "Jan", revenue: 1780000, profit: 601000, expenses: 1179000 },
  { month: "Feb", revenue: 1842500, profit: 638000, expenses: 1204500 },
];

export const SALES_TREND = [
  { day: "Mon", sales: 62400, orders: 38 },
  { day: "Tue", sales: 71200, orders: 44 },
  { day: "Wed", sales: 58800, orders: 36 },
  { day: "Thu", sales: 84600, orders: 52 },
  { day: "Fri", sales: 92400, orders: 58 },
  { day: "Sat", sales: 118200, orders: 74 },
  { day: "Sun", sales: 84250, orders: 42 },
];

export const CATEGORY_MIX = [
  { name: "Groceries", value: 42, color: "#2563EB" },
  { name: "Household", value: 24, color: "#7C3AED" },
  { name: "Personal Care", value: 18, color: "#16A34A" },
  { name: "Snacks", value: 10, color: "#F59E0B" },
  { name: "Beverages", value: 6, color: "#DC2626" },
];

const AVATARS = [
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=120&h=120&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&h=120&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&h=120&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=120&h=120&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=120&h=120&fit=crop&crop=faces",
];

export const CUSTOMERS = [
  { id: "C-1001", name: "Rajesh Kumar", business: "Rajesh Hardware", city: "Jaipur", phone: "+91 98111 22334", email: "rajesh@rhardware.in", spent: 248500, orders: 42, dues: 12400, joined: "2024-06-14", avatar: AVATARS[0], tier: "Gold" },
  { id: "C-1002", name: "Priya Sharma", business: "Priya Textiles", city: "Surat", phone: "+91 97432 88129", email: "priya@ptextiles.com", spent: 512400, orders: 78, dues: 0, joined: "2024-02-08", avatar: AVATARS[1], tier: "Platinum" },
  { id: "C-1003", name: "Arjun Reddy", business: "TechNova Solutions", city: "Hyderabad", phone: "+91 90042 11220", email: "arjun@technova.io", spent: 128900, orders: 19, dues: 22400, joined: "2024-09-22", avatar: AVATARS[2], tier: "Silver" },
  { id: "C-1004", name: "Meera Iyer", business: "Meera Boutique", city: "Chennai", phone: "+91 89210 44557", email: "meera@meeraboutique.in", spent: 92300, orders: 31, dues: 4200, joined: "2024-11-03", avatar: AVATARS[3], tier: "Silver" },
  { id: "C-1005", name: "Vikram Singh", business: "Singh Auto Parts", city: "Ludhiana", phone: "+91 98701 55621", email: "vikram@singhauto.in", spent: 384700, orders: 56, dues: 18500, joined: "2024-04-19", avatar: AVATARS[4], tier: "Gold" },
  { id: "C-1006", name: "Ananya Nair", business: "Nair Ayurveda", city: "Kochi", phone: "+91 95446 22118", email: "ananya@nairayur.com", spent: 74200, orders: 22, dues: 0, joined: "2024-12-01", avatar: AVATARS[5], tier: "Silver" },
  { id: "C-1007", name: "Rohan Mehta", business: "Mehta Traders", city: "Ahmedabad", phone: "+91 99251 33409", email: "rohan@mehta.co", spent: 198400, orders: 34, dues: 8400, joined: "2024-07-27", avatar: AVATARS[0], tier: "Gold" },
  { id: "C-1008", name: "Kavya Patel", business: "Patel Kirana", city: "Vadodara", phone: "+91 97129 66854", email: "kavya@patelkirana.in", spent: 58200, orders: 41, dues: 2200, joined: "2025-01-08", avatar: AVATARS[1], tier: "Silver" },
  { id: "C-1009", name: "Suresh Nayak", business: "Nayak Sweets", city: "Mangaluru", phone: "+91 90352 77420", email: "suresh@nayaksweets.in", spent: 162300, orders: 63, dues: 0, joined: "2024-03-11", avatar: AVATARS[2], tier: "Gold" },
  { id: "C-1010", name: "Divya Rao", business: "Rao Café", city: "Bengaluru", phone: "+91 98865 41129", email: "divya@raocafe.in", spent: 89400, orders: 27, dues: 6300, joined: "2024-10-15", avatar: AVATARS[3], tier: "Silver" },
];

const CUSTOMER_NAMES = CUSTOMERS.map((c) => c.name);

export const ORDERS = Array.from({ length: 24 }).map((_, i) => {
  const status = ["Pending", "Completed", "Completed", "Completed", "Cancelled"][i % 5];
  const cName = CUSTOMER_NAMES[i % CUSTOMER_NAMES.length];
  return {
    id: `ORD-${(2401 + i).toString()}`,
    customer: cName,
    items: 1 + (i % 6),
    total: 1500 + i * 725 + (i % 3) * 400,
    status,
    date: new Date(Date.now() - i * 86400000 * 1.3).toISOString(),
    payment: status === "Cancelled" ? "Refunded" : ["Paid", "Paid", "Pending"][i % 3],
    channel: ["WhatsApp", "Store", "Website", "Instagram"][i % 4],
  };
});

export const INVENTORY = [
  { id: "SKU-1001", name: "Basmati Rice 5kg", category: "Groceries", stock: 42, min: 15, price: 620, supplier: "Krishna Foods", expiry: "2026-11-15", barcode: "8901030412345" },
  { id: "SKU-1002", name: "Aashirvaad Atta 10kg", category: "Groceries", stock: 8, min: 12, price: 485, supplier: "ITC Distributors", expiry: "2026-09-08", barcode: "8901234512347" },
  { id: "SKU-1003", name: "Fortune Sunflower Oil 1L", category: "Groceries", stock: 128, min: 30, price: 165, supplier: "Adani Wilmar", expiry: "2026-08-20", barcode: "8901491020058" },
  { id: "SKU-1004", name: "Amul Butter 500g", category: "Dairy", stock: 3, min: 10, price: 275, supplier: "Amul GCMMF", expiry: "2026-03-14", barcode: "8901030812346" },
  { id: "SKU-1005", name: "Tata Salt 1kg", category: "Groceries", stock: 240, min: 60, price: 28, supplier: "Tata Consumer", expiry: "2027-02-01", barcode: "8901030001112" },
  { id: "SKU-1006", name: "Colgate Toothpaste 200g", category: "Personal Care", stock: 0, min: 20, price: 118, supplier: "Colgate-Palmolive", expiry: "2027-05-30", barcode: "8901314011225" },
  { id: "SKU-1007", name: "Surf Excel 1kg", category: "Household", stock: 34, min: 15, price: 245, supplier: "HUL", expiry: "2027-01-12", barcode: "8901030744529" },
  { id: "SKU-1008", name: "Dettol Handwash 750ml", category: "Personal Care", stock: 5, min: 12, price: 189, supplier: "Reckitt Benckiser", expiry: "2027-04-18", barcode: "8901396001185" },
  { id: "SKU-1009", name: "Nescafé Classic 100g", category: "Beverages", stock: 62, min: 20, price: 285, supplier: "Nestlé India", expiry: "2026-12-04", barcode: "8901058827538" },
  { id: "SKU-1010", name: "Britannia Marie Gold 1kg", category: "Snacks", stock: 18, min: 10, price: 95, supplier: "Britannia Industries", expiry: "2026-06-19", barcode: "8901063003056" },
  { id: "SKU-1011", name: "Maggi Noodles 12-pack", category: "Snacks", stock: 6, min: 15, price: 168, supplier: "Nestlé India", expiry: "2026-05-25", barcode: "8901058850074" },
  { id: "SKU-1012", name: "Bru Instant Coffee 200g", category: "Beverages", stock: 45, min: 15, price: 340, supplier: "HUL", expiry: "2027-01-30", barcode: "8901138599102" },
];

export const INVOICES = [
  { id: "INV-2401", customer: "Rajesh Kumar", business: "Rajesh Hardware", amount: 24800, gst: 4464, total: 29264, status: "Paid", date: "2026-02-08", due: "2026-02-15" },
  { id: "INV-2402", customer: "Priya Sharma", business: "Priya Textiles", amount: 68500, gst: 12330, total: 80830, status: "Paid", date: "2026-02-07", due: "2026-02-14" },
  { id: "INV-2403", customer: "Arjun Reddy", business: "TechNova Solutions", amount: 12400, gst: 2232, total: 14632, status: "Pending", date: "2026-02-06", due: "2026-02-13" },
  { id: "INV-2404", customer: "Vikram Singh", business: "Singh Auto Parts", amount: 42600, gst: 7668, total: 50268, status: "Overdue", date: "2026-01-22", due: "2026-01-29" },
  { id: "INV-2405", customer: "Meera Iyer", business: "Meera Boutique", amount: 8900, gst: 1602, total: 10502, status: "Paid", date: "2026-02-05", due: "2026-02-12" },
  { id: "INV-2406", customer: "Rohan Mehta", business: "Mehta Traders", amount: 18200, gst: 3276, total: 21476, status: "Pending", date: "2026-02-04", due: "2026-02-11" },
  { id: "INV-2407", customer: "Suresh Nayak", business: "Nayak Sweets", amount: 34800, gst: 6264, total: 41064, status: "Paid", date: "2026-02-03", due: "2026-02-10" },
  { id: "INV-2408", customer: "Divya Rao", business: "Rao Café", amount: 6300, gst: 1134, total: 7434, status: "Overdue", date: "2026-01-18", due: "2026-01-25" },
];

export const APPOINTMENTS = [
  { id: "APT-501", title: "Site visit — Rajesh Hardware", customer: "Rajesh Kumar", time: "10:30 AM", date: "Today", type: "Onsite", status: "Upcoming" },
  { id: "APT-502", title: "GST filing review", customer: "Priya Textiles", time: "12:00 PM", date: "Today", type: "Consultation", status: "Upcoming" },
  { id: "APT-503", title: "New order handoff", customer: "TechNova Solutions", time: "3:30 PM", date: "Today", type: "Delivery", status: "Upcoming" },
  { id: "APT-504", title: "Boutique fitting", customer: "Meera Iyer", time: "5:00 PM", date: "Tomorrow", type: "Onsite", status: "Upcoming" },
  { id: "APT-505", title: "Auto parts inspection", customer: "Vikram Singh", time: "11:00 AM", date: "Tomorrow", type: "Onsite", status: "Upcoming" },
  { id: "APT-506", title: "Quarterly review", customer: "Nayak Sweets", time: "2:00 PM", date: "Yesterday", type: "Consultation", status: "Completed" },
  { id: "APT-507", title: "Café tasting", customer: "Rao Café", time: "4:30 PM", date: "Yesterday", type: "Consultation", status: "Completed" },
];

export const ACTIVITIES = [
  { id: 1, type: "order", title: "New order #ORD-2418", meta: "Priya Textiles · ₹8,240", time: "2m ago", icon: "shopping-cart" },
  { id: 2, type: "payment", title: "Payment received", meta: "Rajesh Hardware · ₹24,800", time: "18m ago", icon: "banknote" },
  { id: 3, type: "stock", title: "Low stock alert", meta: "Amul Butter 500g · 3 units left", time: "42m ago", icon: "alert-triangle" },
  { id: 4, type: "invoice", title: "Invoice sent", meta: "INV-2403 · TechNova ₹14,632", time: "1h ago", icon: "file-text" },
  { id: 5, type: "customer", title: "New customer signup", meta: "Kavya Patel · Vadodara", time: "3h ago", icon: "user-plus" },
  { id: 6, type: "appointment", title: "Appointment confirmed", meta: "Site visit · 10:30 AM", time: "5h ago", icon: "calendar" },
];

export const EMPLOYEES = [
  { id: "E-101", name: "Anil Verma", role: "Sales Manager", present: true, tasks: 8, done: 6, salary: 42000, avatar: AVATARS[0] },
  { id: "E-102", name: "Neha Kapoor", role: "Accountant", present: true, tasks: 5, done: 5, salary: 38000, avatar: AVATARS[1] },
  { id: "E-103", name: "Deepak Yadav", role: "Delivery Lead", present: false, tasks: 12, done: 9, salary: 24000, avatar: AVATARS[4] },
  { id: "E-104", name: "Sunita Rao", role: "Customer Success", present: true, tasks: 7, done: 6, salary: 32000, avatar: AVATARS[3] },
  { id: "E-105", name: "Manoj Pillai", role: "Inventory Clerk", present: true, tasks: 6, done: 4, salary: 22000, avatar: AVATARS[2] },
];

export const AUTOMATIONS = [
  { key: "invoice", name: "Invoice Automation", desc: "Auto-generate GST invoices when order marked paid", enabled: true, runs: 128, icon: "file-text" },
  { key: "inventory", name: "Inventory Automation", desc: "Reorder low-stock items to trusted supplier", enabled: true, runs: 34, icon: "package" },
  { key: "lead", name: "Lead Follow-up", desc: "3-touch nudges via WhatsApp + Email", enabled: true, runs: 92, icon: "users" },
  { key: "whatsapp", name: "WhatsApp Broadcasts", desc: "Send campaign to filtered customer segments", enabled: false, runs: 12, icon: "message-circle" },
  { key: "email", name: "Email Campaigns", desc: "Weekly newsletter with top offers", enabled: true, runs: 22, icon: "mail" },
  { key: "reminder", name: "Appointment Reminders", desc: "Auto SMS 1 hour before appointment", enabled: true, runs: 48, icon: "bell" },
  { key: "marketing", name: "Marketing AI", desc: "Daily AI-generated post for Instagram & FB", enabled: false, runs: 5, icon: "sparkles" },
];

export const AI_INSIGHTS = [
  { title: "Revenue up 18%", detail: "Based on last 30-day trend, February revenue is on track to grow 18% MoM.", tone: "success" },
  { title: "Amul Butter runs out in 4 days", detail: "Predicted stock-out on Feb 14. Auto-reorder to Amul GCMMF recommended.", tone: "warning" },
  { title: "Peak hours: 6 PM – 9 PM", detail: "62% of daily sales happen in this window. Consider a happy-hour combo.", tone: "info" },
  { title: "Top segment: Textiles", detail: "Priya Textiles alone contributes 27% of monthly revenue. Priority CRM tier.", tone: "info" },
];

export const SUGGESTED_PROMPTS = [
  "How much did I earn today?",
  "Generate invoice for Rahul worth ₹2500",
  "Show low stock products",
  "Send payment reminders",
  "Book appointment tomorrow 5 PM",
  "Create Instagram post for today's offer",
  "Generate weekly report",
  "Predict next month's sales",
  "Analyze my business",
  "Show pending payments",
  "Generate purchase order",
];
