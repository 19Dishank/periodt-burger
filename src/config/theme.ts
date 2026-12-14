import type { ThemeCheck, ThemeConfig, ThemeMode, ThemeTokens } from "../types";
import { adjustForContrast, colorDistance, contrastRatio, mix, readableText } from "../utils/color";

export const defaultThemes: ThemeConfig[] = [
  { id: "olive", name: "Olive Grain", primary: "#285C46", secondary: "#CBBE9D", isDefault: true, isCustom: false },
  { id: "terracotta", name: "Terracotta Clay", primary: "#9A4F3D", secondary: "#E8DCC8", isDefault: false, isCustom: false },
  { id: "midnight", name: "Midnight Ink", primary: "#233A5A", secondary: "#BFD5E2", isDefault: false, isCustom: false },
  { id: "saffron", name: "Saffron Spice", primary: "#A65312", secondary: "#9B765A", isDefault: false, isCustom: false },
  { id: "berry", name: "Berry Wine", primary: "#762F45", secondary: "#E0B8C0", isDefault: false, isCustom: false },
  { id: "ocean", name: "Ocean Teal", primary: "#17666A", secondary: "#D4CDBB", isDefault: false, isCustom: false },
  { id: "charcoal", name: "Charcoal Gold", primary: "#353836", secondary: "#B99A54", isDefault: false, isCustom: false },
  { id: "plum", name: "Plum Orchid", primary: "#633B69", secondary: "#D7C0DD", isDefault: false, isCustom: false },
];

export function generateTokens(theme: ThemeConfig, mode: ThemeMode = "light"): ThemeTokens {
  const primary = adjustForContrast(theme.primary);
  const secondary = theme.secondary;
  const dark = mode === "dark";
  return {
    "--primary": primary,
    "--primary-hover": mix(primary, "#000000", 0.12),
    "--primary-pressed": mix(primary, "#000000", 0.22),
    "--primary-soft": dark ? mix(primary, "#111512", 0.72) : mix(primary, "#FFFFFF", 0.88),
    "--on-primary": readableText(primary),
    "--secondary": secondary,
    "--secondary-soft": dark ? mix(secondary, "#111512", 0.78) : mix(secondary, "#FFFFFF", 0.76),
    "--on-secondary": readableText(secondary),
    "--bg": dark ? mix(secondary, "#101311", 0.9) : mix(secondary, "#FFFFFF", 0.93),
    "--surface": dark ? "#191D1A" : "#FFFFFF",
    "--border": dark ? mix(secondary, "#151816", 0.75) : mix(secondary, "#D9D9D4", 0.72),
    "--text": dark ? "#F3F2ED" : "#1C211E",
    "--text-muted": dark ? "#A9B0AA" : "#667069",
    "--focus-ring": mix(primary, "#FFFFFF", 0.2),
  };
}

export function getThemeChecks(theme: ThemeConfig, mode: ThemeMode = "light"): ThemeCheck[] {
  const tokens = generateTokens(theme, mode);
  return [
    { label: "Primary button text", ratio: contrastRatio(tokens["--on-primary"], tokens["--primary"]) },
    { label: "Secondary tag text", ratio: contrastRatio(tokens["--on-secondary"], tokens["--secondary"]) },
    { label: "Body text on background", ratio: contrastRatio(tokens["--text"], tokens["--bg"]) },
  ];
}

export function getThemeWarnings(theme: ThemeConfig): string[] {
  const checks = getThemeChecks(theme);
  const warnings: string[] = [];
  if (colorDistance(theme.primary, theme.secondary) < 70) warnings.push("Primary and secondary colors are too similar.");
  if (checks[0].ratio < 4.5) warnings.push("Primary is too light for readable button text.");
  return warnings;
}
