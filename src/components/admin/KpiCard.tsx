import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function KpiCard({
  label,
  value,
  change,
  points,
  down = false,
}: {
  label: string;
  value: string | number;
  change: string;
  points: number[];
  down?: boolean;
}) {
  const max = Math.max(...points);
  const path = points
    .map((point, index) => `${index ? "L" : "M"} ${index * (100 / (points.length - 1))} ${34 - (point / max) * 28}`)
    .join(" ");
  return (
    <article className="rounded-card border border-line bg-white p-4 transition-colors hover:border-accent/40 sm:p-5">
      <p className="text-xs font-semibold text-muted">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="font-display text-2xl font-semibold">{value}</p>
        <svg viewBox="0 0 100 36" className="h-9 w-24 text-accent" preserveAspectRatio="none">
          <path d={path} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <p className={`mt-3 flex items-center gap-1 text-xs font-semibold ${down ? "text-danger" : "text-success"}`}>
        {down ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
        {change} <span className="font-normal text-muted">vs previous 7 days</span>
      </p>
    </article>
  );
}
