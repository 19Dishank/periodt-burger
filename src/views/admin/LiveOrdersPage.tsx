"use client";

import { useState } from "react";
import { Maximize2, X } from "lucide-react";
import { ORDER_STATUSES } from "../../config/orderStatuses";
import PageHeader from "../../components/admin/PageHeader";
import OrderCard from "../../components/admin/OrderCard";
import Toggle from "../../components/ui/Toggle";
import Button from "../../components/ui/Button";
import type { Order, OrderStatusId } from "../../types";

export default function LiveOrdersPage({
  orders,
  onOpen,
  onAdvance,
}: {
  orders: Order[];
  onOpen: (order: Order) => void;
  onAdvance: (order: Order) => void;
}) {
  const [tab, setTab] = useState<OrderStatusId>("new");
  const [alerts, setAlerts] = useState(true);
  const [table, setTable] = useState("All tables");
  const [kitchen, setKitchen] = useState(false);

  const visible = orders.filter((order) => table === "All tables" || order.table === table);

  if (kitchen) {
    return (
      <div className="fixed inset-0 z-50 overflow-auto bg-ink p-4 text-white sm:p-8">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-white/60">Kitchen mode</p>
            <h1 className="mt-1 font-sans text-3xl text-white">Active KOTs</h1>
          </div>
          <button
            onClick={() => setKitchen(false)}
            className="flex h-12 w-12 items-center justify-center rounded-input border border-white/20"
          >
            <X />
          </button>
        </header>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {orders
            .filter((order) => order.status !== "served")
            .map((order) => (
              <article key={order.id} className="rounded-card border border-white/20 p-5">
                <div className="flex justify-between">
                  <h2 className="text-2xl font-semibold">#{order.id} · {order.table}</h2>
                  <span className="text-lg text-warning-bg">{order.elapsed}</span>
                </div>
                <div className="mt-5 space-y-3">
                  {order.items.map((item) => (
                    <div key={item.name}>
                      <p className="text-xl"><strong>{item.qty}×</strong> {item.name}</p>
                      {item.note && <p className="mt-1 text-base text-warning-bg">NOTE: {item.note}</p>}
                    </div>
                  ))}
                </div>
              </article>
            ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="Service"
        title="Live orders"
        description="Keep orders moving from the kitchen to the table."
        actions={
          <>
            <select
              value={table}
              onChange={(event) => setTable(event.target.value)}
              className="h-11 rounded-input border border-line bg-white px-3 text-sm"
            >
              <option>All tables</option>
              {[1, 2, 4, 5, 8].map((id) => <option key={id}>T{id}</option>)}
            </select>
            <Button variant="secondary" onClick={() => setKitchen(true)}>
              <Maximize2 size={17} />
              Kitchen mode
            </Button>
            <Toggle checked={alerts} onChange={setAlerts} label="Alerts" />
          </>
        }
      />
      <div className="mb-5 flex flex-wrap gap-2">
        <span className="rounded-full bg-warning-bg px-3 py-2 text-xs font-semibold text-warning">T3 · Call waiter</span>
        <span className="rounded-full bg-info-bg px-3 py-2 text-xs font-semibold text-info">T7 · Bill requested</span>
      </div>
      <div className="mb-5 flex gap-1 overflow-x-auto rounded-input border border-line bg-white p-1 lg:hidden">
        {ORDER_STATUSES.map((status) => (
          <button
            key={status.id}
            onClick={() => setTab(status.id)}
            className={`h-10 min-w-24 flex-1 rounded-[6px] px-3 text-sm font-semibold ${tab === status.id ? "bg-accent text-on-primary" : "text-muted"}`}
          >
            {status.adminLabel} <span className="ml-1 opacity-70">{orders.filter((x) => x.status === status.id).length}</span>
          </button>
        ))}
      </div>
      <section className="hidden h-[calc(100vh-250px)] min-h-[560px] grid-cols-4 gap-4 lg:grid">
        {ORDER_STATUSES.map((status) => (
          <div key={status.id} className="min-w-0 overflow-y-auto rounded-card bg-sand/50 p-2">
            <div className="sticky top-0 z-10 mb-2 flex items-center justify-between bg-sand/95 p-2">
              <h2 className="text-sm font-semibold">{status.adminLabel}</h2>
              <span className="rounded-full bg-white px-2 py-0.5 text-xs text-muted">
                {visible.filter((x) => x.status === status.id).length}
              </span>
            </div>
            <div className="space-y-3">
              {visible
                .filter((x) => x.status === status.id)
                .map((order) => (
                  <OrderCard key={order.id} order={order} onOpen={onOpen} onAdvance={onAdvance} />
                ))}
            </div>
          </div>
        ))}
      </section>
      <section className="space-y-3 lg:hidden">
        {visible
          .filter((x) => x.status === tab)
          .map((order) => (
            <OrderCard key={order.id} order={order} onOpen={onOpen} onAdvance={onAdvance} />
          ))}
        {!visible.some((x) => x.status === tab) && (
          <div className="rounded-card border border-dashed border-line bg-white p-10 text-center">
            <p className="font-semibold">No {tab} orders</p>
            <p className="mt-2 text-sm text-muted">New orders will appear here automatically.</p>
          </div>
        )}
      </section>
    </>
  );
}
