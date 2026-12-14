"use client";

import { useState } from "react";
import { mockOrders } from "../../data/mockOrders";
import { ORDER_STATUSES } from "../../config/orderStatuses";
import { formatCurrency } from "../../utils/format";
import AdminLayout from "../../layouts/AdminLayout";
import LoginPage from "./LoginPage";
import DashboardPage from "./DashboardPage";
import LiveOrdersPage from "./LiveOrdersPage";
import MenuManagementPage from "./MenuManagementPage";
import TablesPage from "./TablesPage";
import AppearancePage from "./AppearancePage";
import Modal from "../../components/ui/Modal";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Receipt from "../../components/admin/Receipt";
import { Textarea } from "../../components/ui/Field";
import type { AdminPageId, Order, OrderStatusId } from "../../types";

export default function AdminApp({ onCustomer }: { onCustomer?: () => void }) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState<AdminPageId>("dashboard");
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [selected, setSelected] = useState<Order | null>(null);
  const [receiptType, setReceiptType] = useState<"bill" | "kot">("bill");
  const [cancelOrder, setCancelOrder] = useState(false);

  if (!loggedIn) return <LoginPage onLogin={() => setLoggedIn(true)} onBack={onCustomer} />;

  const advance = (order: Order) => {
    const index = ORDER_STATUSES.findIndex((x) => x.id === order.status);
    if (index < ORDER_STATUSES.length - 1) {
      setOrders((all) =>
        all.map((x) => (x.id === order.id ? { ...x, status: ORDER_STATUSES[index + 1].id } : x)),
      );
    }
  };

  const printReceipt = (type: "bill" | "kot") => {
    setReceiptType(type);
    // Let React swap the print-only receipt before opening the system dialog.
    setTimeout(() => window.print(), 0);
  };

  return (
    <AdminLayout page={page} setPage={setPage} onCustomer={onCustomer}>
      {page === "dashboard" && <DashboardPage onOrder={setSelected} />}
      {page === "orders" && <LiveOrdersPage orders={orders} onOpen={setSelected} onAdvance={advance} />}
      {page === "menu" && <MenuManagementPage />}
      {page === "tables" && <TablesPage />}
      {page === "settings" && <AppearancePage />}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={`Order #${selected?.id ?? ""}`} wide>
        {selected && (
          <>
            <div className="flex items-center justify-between rounded-input bg-sand p-3">
              <div>
                <p className="font-semibold">{selected.table} · {selected.customer}</p>
                <p className="mt-1 text-xs text-muted">{selected.phone || "No phone provided"}</p>
              </div>
              <Badge status={selected.status}>{selected.status}</Badge>
            </div>
            <div className="mt-5 space-y-4">
              {selected.items.map((item) => (
                <div key={item.name} className="flex justify-between gap-4 text-sm">
                  <div>
                    <p><strong className="mr-2">{item.qty}×</strong>{item.name}</p>
                    {item.note && <p className="ml-7 mt-1 text-xs text-warning">Note: {item.note}</p>}
                  </div>
                  <span>{formatCurrency(item.qty * item.price)}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex justify-between border-t border-line pt-4 font-semibold">
              <span>Total</span>
              <span>{formatCurrency(selected.total)}</span>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <Button variant="secondary" icon="printer" onClick={() => printReceipt("bill")}>Print bill</Button>
              <Button variant="secondary" icon="printer" onClick={() => printReceipt("kot")}>Print KOT</Button>
            </div>
            <label className="mt-5 block text-sm font-semibold">
              Order status
              <select
                value={selected.status}
                onChange={(e) => {
                  const status = e.target.value as OrderStatusId;
                  setSelected({ ...selected, status });
                  setOrders((all) => all.map((x) => (x.id === selected.id ? { ...x, status } : x)));
                }}
                className="mt-2 h-11 w-full rounded-input border border-line bg-white px-3 font-normal"
              >
                {ORDER_STATUSES.map((x) => <option value={x.id} key={x.id}>{x.adminLabel}</option>)}
              </select>
            </label>
            <div className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-5 text-center text-xs">
              <div><p className="text-muted">Received</p><p className="mt-1 font-semibold">{selected.time}</p></div>
              <div><p className="text-muted">Elapsed</p><p className="mt-1 font-semibold">{selected.elapsed}</p></div>
              <div><p className="text-muted">Source</p><p className="mt-1 font-semibold">Table QR</p></div>
            </div>
            <div className="mt-6 border-t border-line pt-5">
              <h3 className="text-sm font-semibold">Status timeline</h3>
              <ol className="mt-4 space-y-4 border-l border-line pl-4 text-sm">
                <li><p className="font-semibold">Order received</p><p className="text-xs text-muted">{selected.time}</p></li>
                <li><p className="font-semibold">Accepted by kitchen</p><p className="text-xs text-muted">12:44 PM</p></li>
                <li><p className="font-semibold">Preparing</p><p className="text-xs text-muted">12:46 PM</p></li>
              </ol>
            </div>
            <div className="mt-6"><Textarea label="Internal note" placeholder="Visible to staff only" /></div>
            <button onClick={() => setCancelOrder(true)} className="mt-6 h-11 text-sm font-semibold text-danger">Cancel this order</button>
            <Receipt order={selected} type={receiptType} />
          </>
        )}
      </Modal>
      <Modal open={cancelOrder} onClose={() => setCancelOrder(false)} title="Cancel order?">
        <label className="text-sm font-semibold">
          Cancellation reason
          <select className="mt-2 h-11 w-full rounded-input border border-line bg-white px-3 font-normal">
            <option>Customer requested</option>
            <option>Item unavailable</option>
            <option>Duplicate order</option>
          </select>
        </label>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setCancelOrder(false)}>Keep order</Button>
          <Button
            variant="danger"
            onClick={() => {
              if (selected) {
                setOrders(orders.filter((order) => order.id !== selected.id));
              }
              setCancelOrder(false);
              setSelected(null);
            }}
          >
            Cancel order
          </Button>
        </div>
      </Modal>
    </AdminLayout>
  );
}
