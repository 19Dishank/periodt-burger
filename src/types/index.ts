export type OrderStatusId = "new" | "preparing" | "ready" | "served";

export interface OrderStatusConfig {
  id: OrderStatusId;
  label: string;
  adminLabel: string;
}

export interface RestaurantConfig {
  name: string;
  address: string;
  currency: string;
  taxRate: number;
}

export interface MenuItem {
  id: number;
  category: string;
  name: string;
  description: string;
  price: number;
  veg: boolean;
  available?: boolean;
  tags?: string[];
  image?: string;
}

export interface CartItem extends MenuItem {
  qty: number;
  note?: string;
}

export interface OrderItem {
  name: string;
  qty: number;
  price: number;
  note?: string;
}

export interface Order {
  id: string;
  table: string;
  customer: string;
  phone: string;
  status: OrderStatusId;
  elapsed: string;
  total: number;
  time: string;
  items: OrderItem[];
}

export interface SalesPoint {
  day: string;
  value: number;
}

export interface TableItem {
  id: number;
  label: string;
  active: boolean;
  token: string;
}

export type ThemeMode = "light" | "dark";
export type ThemeRadius = "sharp" | "soft" | "rounded";
export type ThemeFont = "editorial" | "modern" | "warm";

export interface ThemeConfig {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  isDefault?: boolean;
  isCustom?: boolean;
}

export interface ThemeOptions {
  radius: ThemeRadius;
  customerMode: ThemeMode;
  adminMode: ThemeMode;
  font: ThemeFont;
}

export interface ThemeTokens {
  "--primary": string;
  "--primary-hover": string;
  "--primary-pressed": string;
  "--primary-soft": string;
  "--on-primary": string;
  "--secondary": string;
  "--secondary-soft": string;
  "--on-secondary": string;
  "--bg": string;
  "--surface": string;
  "--border": string;
  "--text": string;
  "--text-muted": string;
  "--focus-ring": string;
}

export interface ThemeCheck {
  label: string;
  ratio: number;
}

export type CustomerScreen = "menu" | "cart" | "details" | "status" | "invalid";
export type AdminPageId = "dashboard" | "orders" | "menu" | "tables" | "settings";
