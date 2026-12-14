"use client";

import { Fragment, useState } from "react";
import { mockOrders, sales } from "../../data/mockOrders";
import { formatCurrency } from "../../utils/format";
import PageHeader from "../../components/admin/PageHeader";
import { Input, Select } from "../../components/ui/Field";
import Badge from "../../components/ui/Badge";
import Icon from "../../components/ui/Icon";
import KpiCard from "../../components/admin/KpiCard";
import Toggle from "../../components/ui/Toggle";
import Button from "../../components/ui/Button";
import type { Order } from "../../types";

type StatEntry = [string, string, string, number[], boolean?];

const stats: StatEntry[] = [
  ["Total revenue", "₹48,260", "+12.4%", [22, 28, 26, 34, 31, 44, 48]],
  ["Orders", "184", "+8.1%", [18, 21, 19, 25, 28, 30, 32]],
  ["Average order", "₹262", "+3.7%", [31, 29, 33, 32, 36, 35, 39]],
  ["Active tables", "8 / 12", "-2.0%", [18, 22, 26, 23, 28, 26, 24], true],
];

export default function DashboardPage({ onOrder }: { onOrder: (order: Order) => void }) {
  const [range, setRange] = useState("Last 7 days");
  const [compare, setCompare] = useState(true);
  const exportCsv = () => {
    const blob = new Blob(
      ["day,revenue,orders\nMon,4820,18\nTue,6840,24\nWed,5260,19\nThu,8140,31\nFri,7420,27\nSat,10020,38\nSun,8820,32"],
      { type: "text/csv" },
    );
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "olive-sales.csv";
    link.click();
  };
  return (
    <>
      <PageHeader
        eyebrow="Overview"
        title="Good afternoon"
        description="Here’s how Olive & Grain is performing."
        actions={
          <>
            <Button variant="secondary" icon="download" onClick={exportCsv}>Download CSV</Button>
            <Toggle checked={compare} onChange={setCompare} label="Compare period" />
          </>
        }
      />
      <div className="mb-6 flex gap-2 overflow-x-auto no-scrollbar">
        {["Today", "Last 7 days", "Last 30 days", "Custom"].map((x) => (
          <button
            key={x}
            onClick={() => setRange(x)}
            className={`h-10 shrink-0 rounded-full border px-4 text-sm font-semibold ${range === x ? "border-accent bg-accent text-on-primary" : "border-line bg-white text-muted"}`}
          >
            {x}
          </button>
        ))}
      </div>
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(([label, value, change, points, down]) => (
          <KpiCard key={label} label={label} value={value} change={change} points={points} down={down} />
        ))}
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <article className="rounded-card border border-line bg-white p-5">
          <div className="flex justify-between">
            <div>
              <h2 className="font-semibold">Revenue</h2>
              <p className="mt-1 text-xs text-muted">{range}</p>
            </div>
            <strong>{formatCurrency(48260)}</strong>
          </div>
          <div className="mt-6 grid grid-cols-[34px_1fr]">
            <div className="flex h-52 flex-col justify-between pb-7 text-[10px] text-muted">
              <span>₹10k</span>
              <span>₹5k</span>
              <span>₹0</span>
            </div>
            <div className="relative h-52 border-b border-line bg-[linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[length:100%_50%]">
              <span
                className="absolute left-0 right-0 top-[35%] border-t border-dashed border-secondary"
                title="Previous period average ₹6,500"
              />
              <div className="absolute inset-0 flex items-end gap-3 pt-3 sm:gap-5">
                {sales.map((item) => (
                  <div key={item.day} className="group flex h-full flex-1 flex-col justify-end gap-2">
                    <div
                      title={`${item.day}: ${formatCurrency(item.value * 100)} · ${Math.round(item.value / 3)} orders`}
                      style={{ height: `${item.value}%` }}
                      className={`relative rounded-t transition-colors ${item.value === 100 ? "bg-secondary" : "bg-accent/80 hover:bg-accent"}`}
                    >
                      <span className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-ink px-2 py-1 text-[9px] text-white group-hover:block">
                        {formatCurrency(item.value * 100)} · {Math.round(item.value / 3)} orders
                      </span>
                    </div>
                    <span className="text-center text-[11px] text-muted">{item.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>
        <article className="rounded-card border border-line bg-white p-5">
          <h2 className="font-semibold">Top selling items</h2>
          <div className="mt-5 space-y-5">
            {([["Paneer khurchan", 86], ["Coastal fish curry", 68], ["Dal olive", 57], ["Kokum cooler", 41]] as const).map(
              ([name, count], i) => (
                <div key={name} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sand text-xs font-semibold">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold">{name}</span>
                  <span className="text-sm text-muted">{count} sold</span>
                </div>
              ),
            )}
          </div>
        </article>
      </section>
      <section className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <article className="rounded-card border border-line bg-white p-5">
          <h2 className="font-semibold">Peak hours</h2>
          <p className="mt-1 text-xs text-muted">Order volume by service hour</p>
          <div className="mt-5 grid grid-cols-8 gap-1 text-center text-[9px] text-muted">
            <span />
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
              <span key={day}>{day}</span>
            ))}
            {["12p", "1p", "2p", "7p", "8p", "9p"].map((hour, row) => (
              <Fragment key={hour}>
                <span className="self-center">{hour}</span>
                {Array.from({ length: 7 }, (_, col) => (
                  <span
                    key={`${row}-${col}`}
                    title={`${hour} ${col + 1}: ${8 + ((row * 9 + col * 7) % 30)} orders`}
                    className="aspect-square rounded-[3px] bg-accent"
                    style={{ opacity: 0.18 + ((row * 9 + col * 7) % 30) / 38 }}
                  />
                ))}
              </Fragment>
            ))}
          </div>
        </article>
        <article className="rounded-card border border-line bg-white p-5">
          <h2 className="font-semibold">Payment methods</h2>
          <div className="mt-6 flex h-3 overflow-hidden rounded-full">
            <span className="w-[56%] bg-accent" />
            <span className="w-[29%] bg-secondary" />
            <span className="w-[15%] bg-line" />
          </div>
          <div className="mt-5 space-y-3">
            {([["UPI", "56%"], ["Card", "29%"], ["Cash", "15%"]] as const).map(([name, value], index) => (
              <div key={name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <i className={`h-2 w-2 rounded-full ${index === 0 ? "bg-accent" : index === 1 ? "bg-secondary" : "bg-line"}`} />
                  {name}
                </span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </article>
      </section>
      <section className="mt-6 rounded-card border border-line bg-white p-4 sm:p-5">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-semibold">Order history</h2>
            <p className="mt-1 text-xs text-muted">Recent completed and active orders</p>
          </div>
          <div className="flex gap-2">
            <Input icon="search" aria-label="Search orders" placeholder="Search orders" className="sm:w-48" />
            <Select label="" aria-label="Status filter">
              <option>All statuses</option>
              <option>Served</option>
              <option>Preparing</option>
            </Select>
          </div>
        </div>
        <div className="hidden overflow-hidden rounded-input border border-line md:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-sand text-xs text-muted">
              <tr>
                <th className="p-3 font-semibold">Order</th>
                <th className="p-3 font-semibold">Customer</th>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold">Total</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {mockOrders.map((order) => (
                <tr key={order.id} onClick={() => onOrder(order)} className="cursor-pointer border-t border-line hover:bg-canvas">
                  <td className="p-3 font-semibold">#{order.id} · {order.table}</td>
                  <td className="p-3 text-muted">{order.customer}</td>
                  <td className="p-3"><Badge status={order.status}>{order.status}</Badge></td>
                  <td className="p-3">{formatCurrency(order.total)}</td>
                  <td className="p-3"><Icon name="arrow" size={17} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="space-y-2 md:hidden">
          {mockOrders.map((order) => (
            <button
              key={order.id}
              onClick={() => onOrder(order)}
              className="flex w-full items-center justify-between rounded-input border border-line p-3 text-left"
            >
              <div>
                <p className="text-sm font-semibold">#{order.id} · {order.table}</p>
                <p className="mt-1 text-xs text-muted">{order.customer} · {order.time}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold">{formatCurrency(order.total)}</p>
                <Badge status={order.status}>{order.status}</Badge>
              </div>
            </button>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between text-xs text-muted">
          <span>Showing 1–5 of 184</span>
          <div className="flex gap-1">
            <button className="h-9 w-9 rounded-input border border-line">1</button>
            <button className="h-9 w-9 rounded-input border border-line">2</button>
          </div>
        </div>
      </section>
    </>
  );
}
