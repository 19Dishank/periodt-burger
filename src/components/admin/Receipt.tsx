import { restaurant } from "../../config/restaurant";
import type { Order } from "../../types";
import { formatCurrency } from "../../utils/format";

export default function Receipt({
  order,
  type = "bill",
}: {
  order: Order | null;
  type?: "bill" | "kot";
}) {
  if (!order) return null;
  const tax = Math.round((order.total * restaurant.taxRate) / 100);
  return (
    <div className="print-receipt hidden font-mono text-black">
      <div className="text-center">
        <h1 className="text-lg font-bold">{type === "kot" ? "KITCHEN ORDER" : restaurant.name}</h1>
        {type === "bill" && <p className="text-xs">{restaurant.address}</p>}
      </div>
      <div className="my-4 border-y border-dashed border-black py-2 text-sm">
        <p>Order #{order.id} · {order.table}</p>
        <p>{order.time} · Today</p>
      </div>
      {order.items.map((item) => (
        <div key={item.name} className="mb-3 flex justify-between gap-3 text-sm">
          <div>
            <strong>{item.qty} × {item.name}</strong>
            {item.note && <p className="mt-1">NOTE: {item.note}</p>}
          </div>
          {type === "bill" && <span>{formatCurrency(item.qty * item.price)}</span>}
        </div>
      ))}
      {type === "bill" && (
        <div className="mt-4 border-t border-dashed border-black pt-3 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(order.total)}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax ({restaurant.taxRate}%)</span>
            <span>{formatCurrency(tax)}</span>
          </div>
          <div className="mt-2 flex justify-between text-base font-bold">
            <span>Total</span>
            <span>{formatCurrency(order.total + tax)}</span>
          </div>
        </div>
      )}
    </div>
  );
}
