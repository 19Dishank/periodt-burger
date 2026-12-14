import { getThemeChecks } from "../../config/theme";
import type { ThemeConfig } from "../../types";
import Badge from "../ui/Badge";

export default function ContrastCheck({ theme }: { theme: ThemeConfig }) {
  return (
    <section className="rounded-card border border-line bg-white p-4">
      <h3 className="text-sm font-semibold">Contrast check</h3>
      <div className="mt-3 space-y-3">
        {getThemeChecks(theme).map((check) => {
          const pass = check.ratio >= 4.5;
          return (
            <div key={check.label} className="flex items-center justify-between gap-3 text-xs">
              <span className="text-muted">{check.label}</span>
              <div className="flex items-center gap-2">
                <span className="font-semibold">{check.ratio.toFixed(1)}:1</span>
                <Badge status={pass ? "ready" : "danger"}>{pass ? "Pass" : "Fail"}</Badge>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
