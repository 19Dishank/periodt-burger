import { BarChart3 } from "lucide-react";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

export default function ThemePreview({
  tab,
  setTab,
}: {
  tab: "customer" | "admin";
  setTab: (tab: "customer" | "admin") => void;
}) {
  return (
    <div className="sticky top-24">
      <div className="mb-3 flex rounded-input border border-line bg-white p-1">
        {(["customer", "admin"] as const).map((key) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`h-9 flex-1 rounded-[6px] text-xs font-semibold capitalize ${tab === key ? "bg-accent text-on-primary" : "text-muted"}`}
          >
            {key}
          </button>
        ))}
      </div>
      <div className="overflow-hidden rounded-[24px] border-[6px] border-ink bg-canvas shadow-float">
        {tab === "customer" ? (
          <div className="h-[560px] overflow-hidden">
            <div className="bg-accent p-5 text-on-primary">
              <p className="text-[9px] uppercase tracking-widest">Seasonal Indian kitchen</p>
              <p className="mt-1 font-display text-2xl">Olive & Grain</p>
            </div>
            <div className="bg-white p-4">
              <div className="h-9 rounded-input border border-line bg-canvas" />
              <div className="mt-4 flex gap-4 border-b border-line text-[10px] font-semibold">
                <span className="border-b-2 border-accent pb-2 text-accent">Small Plates</span>
                <span className="text-muted">Mains</span>
                <span className="text-muted">Drinks</span>
              </div>
              {["Charred corn chaat", "Pepper chicken", "Crisp lotus stem"].map((item, index) => (
                <div className="flex gap-3 border-b border-line py-4" key={item}>
                  <div className="flex-1">
                    <Badge status={index ? "neutral" : "ready"}>{index ? "Popular" : "Chef’s pick"}</Badge>
                    <p className="mt-2 text-xs font-semibold">{item}</p>
                    <p className="mt-1 font-display text-sm">₹{220 + index * 40}</p>
                  </div>
                  <div className="h-16 w-20 rounded-input bg-secondary-soft" />
                </div>
              ))}
              <Button className="mt-4 w-full">View cart · ₹450</Button>
            </div>
          </div>
        ) : (
          <div className="h-[420px] bg-canvas p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] uppercase text-accent">Overview</p>
                <p className="font-display text-xl">Dashboard</p>
              </div>
              <div className="rounded-input bg-accent-soft p-2 text-accent">
                <BarChart3 size={18} />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {["Revenue", "Orders", "Average", "Tables"].map((name, index) => (
                <div key={name} className="rounded-card border border-line bg-white p-3">
                  <p className="text-[9px] text-muted">{name}</p>
                  <p className="mt-2 font-display text-base">{index ? 184 - index * 12 : "₹48,260"}</p>
                  <div className="mt-2 h-5 border-b border-accent/40" />
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-card border border-line bg-white p-4">
              <p className="text-xs font-semibold">Revenue</p>
              <div className="mt-5 flex h-24 items-end gap-2">
                {[45, 70, 52, 88, 63, 100, 82].map((height, index) => (
                  <span key={index} className="flex-1 rounded-t bg-accent" style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
