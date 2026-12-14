import type { OrderStatusConfig } from "../types";

export const ORDER_STATUSES: OrderStatusConfig[] = [
  { id: "new", label: "Received", adminLabel: "New" },
  { id: "preparing", label: "Preparing", adminLabel: "Preparing" },
  { id: "ready", label: "Ready", adminLabel: "Ready" },
  { id: "served", label: "Served", adminLabel: "Served" },
];
