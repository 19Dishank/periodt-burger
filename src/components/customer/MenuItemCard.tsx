import Button from "../ui/Button";
import Icon from "../ui/Icon";
import { formatCurrency } from "../../utils/format";
import type { MenuItem } from "../../types";
import FoodImage from "./FoodImage";

export default function MenuItemCard({
  item,
  quantity,
  onAdd,
  onDetail,
}: {
  item: MenuItem;
  quantity: number;
  onAdd: (item: MenuItem, delta: number) => void;
  onDetail: (item: MenuItem) => void;
}) {
  const available = item.available !== false;
  return (
    <article className={`flex gap-4 border-b border-line py-5 last:border-0 ${available ? "" : "opacity-55"}`}>
      <button className="min-w-0 flex-1 text-left" onClick={() => available && onDetail(item)} disabled={!available}>
        <span className={`mb-2 block h-4 w-4 rounded-[3px] border p-[3px] ${item.veg ? "border-success" : "border-danger"}`}>
          <span className={`block h-full w-full rounded-full ${item.veg ? "bg-success" : "bg-danger"}`} />
        </span>
        <h3 className="font-semibold text-ink">{item.name}</h3>
        <p className="mt-1 truncate text-sm leading-5 text-muted">{item.description}</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {item.tags?.map((tag) => (
            <span key={tag} className="rounded-full bg-sand px-2 py-0.5 text-[10px] font-semibold text-muted">
              {tag}
            </span>
          ))}
        </div>
        <p className="mt-2 font-display text-base font-semibold">{formatCurrency(item.price)}</p>
      </button>
      <div className="relative aspect-[4/3] w-32 shrink-0 overflow-hidden rounded-card bg-sand">
        <FoodImage item={item} className="h-full w-full" />
        {available ? (
          quantity > 0 ? (
            <div className="absolute bottom-2 left-2 right-2 flex h-10 items-center justify-between rounded-input border border-accent bg-white text-accent transition-all duration-150">
              <button
                className="flex h-full w-10 items-center justify-center"
                aria-label={`Remove one ${item.name}`}
                onClick={() => onAdd(item, -1)}
              >
                <Icon name="minus" size={16} />
              </button>
              <strong className="text-sm">{quantity}</strong>
              <button
                className="flex h-full w-10 items-center justify-center"
                aria-label={`Add one ${item.name}`}
                onClick={() => onAdd(item, 1)}
              >
                <Icon name="plus" size={16} />
              </button>
            </div>
          ) : (
            <Button
              size="sm"
              variant="secondary"
              className="absolute bottom-2 right-2 !h-10 border-accent px-3 text-accent"
              onClick={() => onAdd(item, 1)}
            >
              Add <Icon name="plus" size={15} />
            </Button>
          )
        ) : (
          <span className="absolute bottom-2 left-2 right-2 rounded bg-white px-2 py-1.5 text-center text-xs font-semibold">
            Sold out
          </span>
        )}
      </div>
    </article>
  );
}
