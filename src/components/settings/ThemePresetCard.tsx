import { Check, MoreHorizontal } from "lucide-react";
import { generateTokens } from "../../config/theme";
import type { ThemeConfig } from "../../types";

export default function ThemePresetCard({
  theme,
  active,
  onClick,
  onMenu,
}: {
  theme: ThemeConfig;
  active: boolean;
  onClick: () => void;
  onMenu?: () => void;
}) {
  const tokens = generateTokens(theme);
  return (
    <button
      onClick={onClick}
      className={`relative min-w-0 rounded-card border bg-white p-3 text-left transition-colors hover:border-accent ${active ? "border-2 border-accent" : "border-line"}`}
    >
      <div className="flex items-center justify-between">
        <span className="truncate text-xs font-semibold">{theme.name}</span>
        {active ? (
          <Check size={16} className="text-accent" />
        ) : theme.isCustom ? (
          <span
            onClick={(event) => {
              event.stopPropagation();
              onMenu?.();
            }}
            className="flex h-8 w-8 items-center justify-center rounded-input hover:bg-sand"
          >
            <MoreHorizontal size={16} />
          </span>
        ) : null}
      </div>
      <div className="mt-3 grid h-6 grid-cols-3 overflow-hidden rounded-input border border-line">
        <span style={{ background: tokens["--primary"] }} />
        <span style={{ background: tokens["--secondary"] }} />
        <span style={{ background: tokens["--bg"] }} />
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span
          className="rounded-input px-2 py-1 text-[9px] font-semibold"
          style={{ background: tokens["--primary"], color: tokens["--on-primary"] }}
        >
          Button
        </span>
        <span
          className="rounded-full px-2 py-1 text-[9px] font-semibold"
          style={{ background: tokens["--secondary"], color: tokens["--on-secondary"] }}
        >
          Tag
        </span>
      </div>
    </button>
  );
}
