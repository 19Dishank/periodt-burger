import { Printer } from "lucide-react";
import { formatCurrency } from "../../utils/format";
import type { Order, OrderStatusId } from "../../types";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

const actions: Record<OrderStatusId, string> = {
  new: "Accept order",
  preparing: "Mark ready",
  ready: "Mark served",
  served: "Completed",
};

export default function OrderCard({
  order,
  onOpen,
  onAdvance,
}: {
  order: Order;
  onOpen: (order: Order) => void;
  onAdvance: (order: Order) => void;
}) {
  const minutes = Number.parseInt(order.elapsed, 10);
  const urgency = minutes > 20 ? "danger" : minutes >= 10 ? "new" : "neutral";
  return (
    <article
      className={`rounded-card border bg-white p-4 ${order.status === "new" ? "border-warning/50 border-l-[3px] border-l-warning" : "border-line"}`}
    >
      <button className="w-full text-left" onClick={() => onOpen(order)}>
        <div className="flex items-start justify-between">
          <div>
            <p className="font-semibold">
              #{order.id} <span className="ml-1 text-muted">· {order.table}</span>
            </p>
            <p className="mt-1 text-sm text-muted">{order.customer}</p>
          </div>
          <Badge status={urgency}>{order.elapsed}</Badge>
        </div>
        <div className="mt-4 space-y-1.5">
          {order.items.slice(0, 3).map((item) => (
            <p key={item.name} className="text-sm">
              <strong className="mr-2">{item.qty}×</strong>
              {item.name}
            </p>
          ))}
        </div>
        <p className="mt-4 border-t border-line pt-3 text-sm font-semibold">{formatCurrency(order.total)}</p>
      </button>
      <div className="mt-4 flex items-center gap-2">
        <button
          title="Print KOT"
          aria-label="Print KOT"
          onClick={() => window.print()}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-input border border-line text-muted hover:bg-sand"
        >
          <Printer size={18} strokeWidth={1.5} />
        </button>
        <Button className="min-w-0 flex-1 whitespace-nowrap" disabled={order.status === "served"} onClick={() => onAdvance(order)}>
          {actions[order.status]}
        </Button>
      </div>
    </article>
  );
}
