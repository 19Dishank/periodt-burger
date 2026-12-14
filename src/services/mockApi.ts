import { menuItems, categories } from "../data/mockMenu";
import { mockOrders, sales } from "../data/mockOrders";
import { mockTables } from "../data/mockTables";
import type { MenuItem, Order, SalesPoint, TableItem } from "../types";

// Keeping reads behind this boundary makes a later API swap isolated.
export const mockApi = {
  getMenu: (): Promise<{ items: MenuItem[]; categories: string[] }> => Promise.resolve({ items: menuItems, categories }),
  getOrders: (): Promise<Order[]> => Promise.resolve(mockOrders),
  getTables: (): Promise<TableItem[]> => Promise.resolve(mockTables),
  getSales: (): Promise<SalesPoint[]> => Promise.resolve(sales),
};
