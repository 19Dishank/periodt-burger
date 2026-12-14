import { Trash2 } from "lucide-react";
import { formatCurrency } from "../../utils/format";
import type { CartItem } from "../../types";
import FoodImage from "./FoodImage";
import Icon from "../ui/Icon";

export default function CartItemRow({
  item,
  onUpdate,
  onNote,
  onRemove,
}: {
  item: CartItem;
  onUpdate: (item: CartItem, delta: number) => void;
  onNote: (id: number, note: string) => void;
  onRemove: (item: CartItem) => void;
}) {
  return (
    <article className="grid grid-cols-[64px_1fr_auto] gap-3 py-5">
      <FoodImage item={item} className="h-16 w-16 rounded-input" />
      <div className="min-w-0">
        <h3 className="truncate text-sm font-semibold">{item.name}</h3>
        <p className="mt-1 text-xs text-muted">Regular · Standard spice</p>
        <details className="mt-2">
          <summary className="cursor-pointer text-xs font-semibold text-accent">Add a note</summary>
          <input
            value={item.note ?? ""}
            onChange={(event) => onNote(item.id, event.target.value)}
            placeholder="e.g. no onion"
            className="mt-2 h-10 w-full rounded-input border border-line bg-white px-3 text-xs"
          />
        </details>
      </div>
      <div className="flex flex-col items-end justify-between">
        <button
          onClick={() => onRemove(item)}
          className="flex h-9 w-9 items-center justify-center rounded-input text-muted hover:bg-danger-bg hover:text-danger"
          aria-label={`Remove ${item.name}`}
        >
          <Trash2 size={17} strokeWidth={1.5} />
        </button>
        <p className="font-display text-sm font-semibold">{formatCurrency(item.price * item.qty)}</p>
      </div>
      <div className="col-start-2 flex h-10 w-28 items-center justify-between rounded-input border border-line">
        <button className="h-10 w-10" onClick={() => onUpdate(item, -1)}>
          <Icon name="minus" size={15} className="mx-auto" />
        </button>
        <strong className="text-sm">{item.qty}</strong>
        <button className="h-10 w-10" onClick={() => onUpdate(item, 1)}>
          <Icon name="plus" size={15} className="mx-auto" />
        </button>
      </div>
    </article>
  );
}
