import type { Order, SalesPoint } from "../types";

export const mockOrders: Order[] = [
  { id: "1048", table: "T5", customer: "Maya S.", phone: "98765 43210", status: "new", elapsed: "2 min", total: 680, time: "12:42 PM", items: [{ name: "Paneer khurchan", qty: 1, price: 360, note: "Less spicy" }, { name: "Dal olive", qty: 1, price: 320 }] },
  { id: "1047", table: "T2", customer: "Arun K.", phone: "", status: "new", elapsed: "5 min", total: 570, time: "12:39 PM", items: [{ name: "Pepper chicken", qty: 1, price: 290 }, { name: "Kokum cooler", qty: 1, price: 180 }, { name: "Garlic naan", qty: 1, price: 95 }] },
  { id: "1046", table: "T8", customer: "Neha", phone: "99881 10200", status: "preparing", elapsed: "12 min", total: 755, time: "12:32 PM", items: [{ name: "Coastal fish curry", qty: 1, price: 490 }, { name: "Roomali roti", qty: 2, price: 75 }, { name: "Fresh lime soda", qty: 1, price: 140 }] },
  { id: "1045", table: "T4", customer: "Kabir", phone: "", status: "ready", elapsed: "18 min", total: 440, time: "12:26 PM", items: [{ name: "Charred corn chaat", qty: 2, price: 220 }] },
  { id: "1044", table: "T1", customer: "Sara M.", phone: "", status: "served", elapsed: "26 min", total: 910, time: "12:18 PM", items: [{ name: "Paneer khurchan", qty: 1, price: 360 }, { name: "Dal olive", qty: 1, price: 320 }, { name: "Garlic naan", qty: 2, price: 95 }] },
];

export const sales: SalesPoint[] = [
  { day: "Mon", value: 48 }, { day: "Tue", value: 68 }, { day: "Wed", value: 52 },
  { day: "Thu", value: 81 }, { day: "Fri", value: 74 }, { day: "Sat", value: 100 }, { day: "Sun", value: 88 },
];
