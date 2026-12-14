import Icon from "../ui/Icon";
import { formatCurrency } from "../../utils/format";

export default function CartBar({
  count,
  total,
  onClick,
}: {
  count: number;
  total: number;
  onClick: () => void;
}) {
  if (!count) return null;
  return (
    <div className="fixed bottom-4 left-4 right-4 z-30 mx-auto max-w-[688px]">
      <button
        onClick={onClick}
        className="flex h-14 w-full items-center justify-between rounded-card bg-accent px-4 text-white shadow-float focus-visible:outline-white"
      >
        <span className="text-sm font-semibold">
          {count} {count === 1 ? "item" : "items"} <span className="mx-1 opacity-50">·</span> {formatCurrency(total)}
        </span>
        <span className="flex items-center gap-1 text-sm font-semibold">
          View cart <Icon name="arrow" size={18} />
        </span>
      </button>
    </div>
  );
}
