import type { TableItem } from "../types";

export const mockTables: TableItem[] = Array.from({ length: 12 }, (_, index) => ({
  id: index + 1,
  label: `Table ${index + 1}`,
  active: ![5, 10].includes(index + 1),
  token: `olive-${(index + 7) * 8347}-table`,
}));
