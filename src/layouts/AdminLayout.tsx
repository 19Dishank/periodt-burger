"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Command, Eye, PanelLeftClose, PanelLeftOpen, Search } from "lucide-react";
import { restaurant } from "../config/restaurant";
import Icon from "../components/ui/Icon";
import { useTheme } from "../context/ThemeContext";
import type { AdminPageId } from "../types";

interface NavItem {
  id: AdminPageId;
  label: string;
  icon: string;
  href: string;
}

const nav: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: "chart", href: "/admin" },
  { id: "orders", label: "Live orders", icon: "orders", href: "/admin/orders" },
  { id: "menu", label: "Menu", icon: "menu", href: "/admin/menu" },
  { id: "tables", label: "Tables & QR", icon: "grid", href: "/admin/tables" },
  { id: "settings", label: "Settings", icon: "settings", href: "/admin/settings/appearance" },
];

export default function AdminLayout({
  page: explicitPage,
  setPage,
  children,
  onCustomer,
}: {
  page?: AdminPageId;
  setPage?: (page: AdminPageId) => void;
  children: ReactNode;
  onCustomer?: () => void;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [today, setToday] = useState("");
  const { applyMode } = useTheme();
  const pathname = usePathname() || "/admin";
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;
    const formatted = new Intl.DateTimeFormat("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(new Date());
    queueMicrotask(() => {
      if (!cancelled) setToday(formatted);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const activeNav =
    nav.find((item) => item.id === explicitPage) ||
    nav.find((item) => item.href === pathname) ||
    nav.find((item) => item.href !== "/admin" && pathname.startsWith(item.href)) ||
    nav[0];

  useEffect(() => applyMode("admin"), [applyMode]);

  const handleNav = (item: NavItem) => {
    if (setPage) {
      setPage(item.id);
      return;
    }
    router.push(item.href);
  };

  const handleCustomer = () => {
    if (onCustomer) {
      onCustomer();
      return;
    }
    router.push("/t/table-5");
  };

  return (
    <div className="min-h-screen bg-canvas text-ink lg:flex">
      <aside
        className={`fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-line bg-white p-4 md:flex ${collapsed ? "w-20" : "w-60"}`}
      >
        <div className="flex items-start justify-between px-3 py-4">
          <div className={collapsed ? "hidden" : ""}>
            <p className="font-display text-lg font-semibold">{restaurant.name}</p>
            <p className="text-xs text-muted">Restaurant admin</p>
          </div>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="flex h-10 w-10 items-center justify-center rounded-input text-muted hover:bg-sand"
            aria-label="Toggle sidebar"
          >
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        </div>
        <nav className="mt-6 space-y-1">
          {nav.map((item) => (
            <button
              key={item.id}
              title={collapsed ? item.label : undefined}
              onClick={() => handleNav(item)}
              className={`flex h-11 w-full items-center gap-3 overflow-hidden rounded-input px-3 text-sm font-semibold ${activeNav.id === item.id ? "bg-accent-soft text-accent" : "text-muted hover:bg-sand hover:text-ink"}`}
            >
              <Icon name={item.icon} />
              <span className={collapsed ? "hidden" : ""}>{item.label}</span>
            </button>
          ))}
        </nav>
        <button
          onClick={handleCustomer}
          className={`mt-auto h-11 rounded-input px-3 text-left text-sm font-semibold text-muted hover:bg-sand ${collapsed ? "overflow-hidden text-[0px]" : ""}`}
        >
          <Eye className={collapsed ? "block" : "hidden"} size={18} />
          View customer menu
        </button>
      </aside>
      <main className={`min-w-0 flex-1 pb-24 transition-[margin] md:pb-0 ${collapsed ? "md:ml-20" : "md:ml-60"}`}>
        <div className="sticky top-0 z-20 hidden h-16 items-center justify-between border-b border-line bg-white/95 px-8 md:flex">
          <button
            onClick={() => setSearchOpen(true)}
            className="flex h-10 w-80 items-center gap-3 rounded-input border border-line px-3 text-sm text-muted"
          >
            <Search size={17} strokeWidth={1.5} />
            Search orders, items, tables
            <span className="ml-auto flex items-center gap-1 rounded border border-line px-1.5 py-0.5 text-[10px]">
              <Command size={11} />K
            </span>
          </button>
          <p className="text-sm text-muted">{today}</p>
        </div>
        <div className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
      <nav className="fixed inset-x-0 bottom-0 z-40 grid h-18 grid-cols-5 border-t border-line bg-white px-1 pb-[env(safe-area-inset-bottom)] md:hidden">
        {nav.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNav(item)}
            className={`flex min-w-0 flex-col items-center justify-center gap-1 text-[10px] font-semibold ${activeNav.id === item.id ? "text-accent" : "text-muted"}`}
          >
            <Icon name={item.icon} size={20} />
            <span className="truncate">{item.label}</span>
          </button>
        ))}
      </nav>
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-ink/30 p-4 pt-[12vh]" onClick={() => setSearchOpen(false)}>
          <div className="mx-auto max-w-xl rounded-card bg-white p-3 shadow-float" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center gap-3 border-b border-line px-2 pb-3">
              <Search size={19} />
              <input autoFocus className="h-10 flex-1 bg-transparent text-sm outline-none" placeholder="Search everything…" />
              <button onClick={() => setSearchOpen(false)} className="text-xs text-muted">Esc</button>
            </div>
            <p className="p-8 text-center text-sm text-muted">Type an order number, item, or table name.</p>
          </div>
        </div>
      )}
    </div>
  );
}
