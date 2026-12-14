import type { ReactNode } from "react";
import type { OrderStatusId } from "../../types";

type BadgeStatus = OrderStatusId | "danger" | "neutral";

const styles: Record<BadgeStatus, string> = {
  new: "bg-warning-bg text-warning",
  preparing: "bg-info-bg text-info",
  ready: "bg-success-bg text-success",
  served: "bg-sand text-muted",
  danger: "bg-danger-bg text-danger",
  neutral: "bg-sand text-muted",
};

export default function Badge({ children, status = "neutral" }: { children: ReactNode; status?: BadgeStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status] || styles.neutral}`}>
      {children}
    </span>
  );
}
