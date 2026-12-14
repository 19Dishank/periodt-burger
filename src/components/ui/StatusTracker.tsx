import { ORDER_STATUSES } from "../../config/orderStatuses";
import type { OrderStatusId } from "../../types";
import Icon from "./Icon";

export default function StatusTracker({ current = "preparing" }: { current?: OrderStatusId }) {
  const currentIndex = ORDER_STATUSES.findIndex((status) => status.id === current);
  return (
    <ol className="grid grid-cols-4">
      {ORDER_STATUSES.map((status, index) => (
        <li key={status.id} className="relative text-center">
          {index > 0 && (
            <span className={`absolute right-1/2 top-4 h-0.5 w-full ${index <= currentIndex ? "bg-accent" : "bg-line"}`} />
          )}
          <span
            className={`relative mx-auto flex h-8 w-8 items-center justify-center rounded-full border ${index <= currentIndex ? "border-accent bg-accent text-white" : "border-line bg-white text-soft"}`}
          >
            {index < currentIndex ? <Icon name="check" size={16} /> : index + 1}
          </span>
          <span className={`mt-2 block text-[11px] font-semibold sm:text-xs ${index <= currentIndex ? "text-ink" : "text-soft"}`}>
            {status.label}
          </span>
        </li>
      ))}
    </ol>
  );
}
