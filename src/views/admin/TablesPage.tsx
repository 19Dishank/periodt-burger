"use client";

import { useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { mockTables } from "../../data/mockTables";
import { formatCurrency } from "../../utils/format";
import PageHeader from "../../components/admin/PageHeader";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import Modal from "../../components/ui/Modal";
import { Input, Select } from "../../components/ui/Field";
import type { TableItem } from "../../types";

type TableState = "Free" | "Ordering" | "Eating" | "Bill requested";

interface TableWithState extends TableItem {
  state: TableState;
  total: number;
}

const tableStates: TableState[] = ["Free", "Ordering", "Eating", "Bill requested"];

function isFinderCell(row: number, col: number, size: number): boolean {
  const inBox = (top: number, left: number) => row >= top && row < top + 7 && col >= left && col < left + 7;
  const finder = inBox(0, 0) || inBox(0, size - 7) || inBox(size - 7, 0);
  if (!finder) return false;
  const localRow = row < 7 ? row : row - (size - 7);
  const localCol = col < 7 ? col : col - (size - 7);
  return (
    localRow === 0 ||
    localRow === 6 ||
    localCol === 0 ||
    localCol === 6 ||
    (localRow >= 2 && localRow <= 4 && localCol >= 2 && localCol <= 4)
  );
}

function QrPreview({ seed = 1 }: { seed?: number }) {
  const size = 25;
  return (
    <div className="grid aspect-square w-full bg-white p-3" style={{ gridTemplateColumns: `repeat(${size},1fr)` }} aria-label="QR code preview">
      {Array.from({ length: size * size }, (_, index) => {
        const row = Math.floor(index / size);
        const col = index % size;
        const dark =
          isFinderCell(row, col, size) ||
          (!((row < 8 && col < 8) || (row < 8 && col > size - 9) || (row > size - 9 && col < 8)) &&
            (index * seed + row * 13 + col * 7) % 5 < 2);
        return <span key={index} className={dark ? "bg-ink" : "bg-white"} />;
      })}
    </div>
  );
}

function downloadQr(table: TableWithState) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return;
  const size = 25;
  const cell = 16;
  canvas.width = canvas.height = (size + 8) * cell;
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#000000";
  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      const index = row * size + col;
      if (isFinderCell(row, col, size) || (index * table.id + row * 13 + col * 7) % 5 < 2) {
        context.fillRect((col + 4) * cell, (row + 4) * cell, cell, cell);
      }
    }
  }
  const link = document.createElement("a");
  link.download = `${table.label.toLowerCase().replace(" ", "-")}-qr.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export default function TablesPage() {
  const [tables, setTables] = useState<TableWithState[]>(
    mockTables.map((table, index) => ({
      ...table,
      state: tableStates[index % tableStates.length],
      total: index % 4 ? 680 + index * 75 : 0,
    })),
  );
  const [view, setView] = useState<"floor" | "qr">("floor");
  const [add, setAdd] = useState(false);
  const [remove, setRemove] = useState<TableWithState | null>(null);
  const [menu, setMenu] = useState<number | null>(null);
  const [payment, setPayment] = useState<TableWithState | null>(null);

  return (
    <>
      <PageHeader
        eyebrow="Dining room"
        title="Tables & QR codes"
        description={`${tables.length} tables · ${tables.filter((table) => table.state !== "Free").length} occupied`}
        actions={<Button icon="plus" onClick={() => setAdd(true)}>Add table</Button>}
      />
      <div className="mb-5 flex w-fit rounded-input border border-line bg-white p-1">
        {(["floor", "qr"] as const).map((name) => (
          <button
            key={name}
            onClick={() => setView(name)}
            className={`h-10 rounded-[6px] px-4 text-sm font-semibold ${view === name ? "bg-accent text-on-primary" : "text-muted"}`}
          >
            {name === "floor" ? "Floor view" : "QR codes"}
          </button>
        ))}
      </div>
      {view === "floor" ? (
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {tables.map((table) => (
            <article
              key={table.id}
              className={`min-h-44 rounded-card border bg-white p-4 ${table.state === "Bill requested" ? "border-info" : "border-line"}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-display text-lg font-semibold">{table.label}</h2>
                  <Badge status={table.state === "Free" ? "neutral" : table.state === "Bill requested" ? "preparing" : "ready"}>
                    {table.state}
                  </Badge>
                </div>
                <span className={`h-3 w-3 rounded-full ${table.state === "Free" ? "bg-soft" : "bg-success"}`} />
              </div>
              <div className="mt-6">
                <p className="text-xs text-muted">Combined bill</p>
                <p className="mt-1 font-display text-xl font-semibold">{table.total ? formatCurrency(table.total) : "—"}</p>
              </div>
              {table.state === "Bill requested" && (
                <Button size="sm" className="mt-4 w-full" onClick={() => setPayment(table)}>
                  Mark paid
                </Button>
              )}
            </article>
          ))}
        </section>
      ) : (
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {tables.map((table) => (
            <article key={table.id} className="relative rounded-card border border-line bg-white p-4">
              <div className="absolute right-3 top-3">
                <button
                  onClick={() => setMenu(menu === table.id ? null : table.id)}
                  className="flex h-10 w-10 items-center justify-center rounded-input text-muted hover:bg-sand"
                  aria-label={`Options for ${table.label}`}
                >
                  <MoreHorizontal size={18} />
                </button>
                {menu === table.id && (
                  <div className="absolute right-0 top-10 z-10 w-32 rounded-input border border-line bg-white p-1 shadow-float">
                    <button
                      onClick={() => setRemove(table)}
                      className="h-9 w-full rounded px-2 text-left text-xs text-danger hover:bg-danger-bg"
                    >
                      Delete table
                    </button>
                  </div>
                )}
              </div>
              <div className="mx-auto mt-6 max-w-40 border border-line bg-white p-1">
                <QrPreview seed={table.id + 3} />
              </div>
              <div className="mt-3 text-center">
                <h2 className="font-display text-base font-semibold">{table.label}</h2>
                <p className="mt-1 truncate font-mono text-[9px] text-muted">/t/{table.token}</p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Button variant="secondary" size="sm" icon="download" onClick={() => downloadQr(table)}>PNG</Button>
                <Button variant="secondary" size="sm" icon="printer" onClick={() => window.print()}>Print</Button>
              </div>
            </article>
          ))}
        </section>
      )}
      <Modal open={add} onClose={() => setAdd(false)} title="Add tables">
        <div className="space-y-4">
          <Select label="Add mode">
            <option>Single table</option>
            <option>Bulk count</option>
          </Select>
          <Input label="Table label" placeholder={`Table ${tables.length + 1}`} />
          <Input label="Number of tables" type="number" defaultValue="1" min="1" max="20" />
          <Button
            className="w-full"
            onClick={() => {
              const id = tables.length + 1;
              setTables([
                ...tables,
                { id, label: `Table ${id}`, active: true, state: "Free", total: 0, token: `olive-${id * 9281}-table` },
              ]);
              setAdd(false);
            }}
          >
            Add table
          </Button>
        </div>
      </Modal>
      <Modal open={!!remove} onClose={() => setRemove(null)} title="Delete table?">
        <p className="text-sm leading-6 text-muted">
          This soft-deletes <strong className="text-ink">{remove?.label}</strong> and deactivates its QR code. Order history remains available.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setRemove(null)}>Cancel</Button>
          <Button
            variant="danger"
            onClick={() => {
              if (remove) setTables(tables.filter((table) => table.id !== remove.id));
              setRemove(null);
            }}
          >
            Delete table
          </Button>
        </div>
      </Modal>
      <Modal open={!!payment} onClose={() => setPayment(null)} title={`Settle ${payment?.label || "table"}`}>
        <p className="font-display text-3xl font-semibold">{formatCurrency(payment?.total || 0)}</p>
        <p className="mt-2 text-sm text-muted">Combined total across all orders for this table.</p>
        <div className="mt-6 grid grid-cols-3 gap-2">
          {["Cash", "UPI", "Card"].map((method) => (
            <Button
              key={method}
              variant="secondary"
              onClick={() => {
                if (payment) {
                  setTables(tables.map((table) => (table.id === payment.id ? { ...table, state: "Free", total: 0 } : table)));
                }
                setPayment(null);
              }}
            >
              {method}
            </Button>
          ))}
        </div>
      </Modal>
    </>
  );
}
