import {
  ArrowLeft, ArrowRight, BarChart3, Bell, Check, ChevronDown, Download, Eye,
  Grid2X2, LayoutDashboard, Menu, Minus, MoreHorizontal, Plus, Printer,
  ReceiptText, Search, Settings, SlidersHorizontal, Table2, Upload, X,
  type LucideIcon,
} from "lucide-react";

const icons = {
  search: Search,
  plus: Plus,
  minus: Minus,
  close: X,
  arrow: ArrowRight,
  back: ArrowLeft,
  menu: Menu,
  orders: ReceiptText,
  chart: BarChart3,
  table: Table2,
  grid: Grid2X2,
  settings: Settings,
  printer: Printer,
  chevron: ChevronDown,
  eye: Eye,
  bell: Bell,
  more: MoreHorizontal,
  upload: Upload,
  download: Download,
  check: Check,
  dashboard: LayoutDashboard,
  filters: SlidersHorizontal,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export default function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName | string;
  size?: number;
  className?: string;
}) {
  const Component = icons[name as IconName] || Grid2X2;
  return <Component aria-hidden="true" className={className} size={size} strokeWidth={1.5} />;
}
