export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export function normalizeHex(value: string): string | null {
  const hex = value.trim().replace("#", "");
  if (/^[0-9a-f]{3}$/i.test(hex)) return `#${hex.split("").map((x) => x + x).join("")}`.toUpperCase();
  if (/^[0-9a-f]{6}$/i.test(hex)) return `#${hex.toUpperCase()}`;
  return null;
}

export function hexToRgb(hex: string): RgbColor | null {
  const value = normalizeHex(hex);
  if (!value) return null;
  return {
    r: parseInt(value.slice(1, 3), 16),
    g: parseInt(value.slice(3, 5), 16),
    b: parseInt(value.slice(5, 7), 16),
  };
}

export function rgbToHex({ r, g, b }: RgbColor): string {
  return `#${[r, g, b]
    .map((value) => Math.round(Math.max(0, Math.min(255, value))).toString(16).padStart(2, "0"))
    .join("")}`.toUpperCase();
}

export function mix(hex: string, target: string, amount: number): string {
  const a = hexToRgb(hex) ?? { r: 0, g: 0, b: 0 };
  const b = hexToRgb(target) ?? { r: 0, g: 0, b: 0 };
  return rgbToHex({
    r: a.r + (b.r - a.r) * amount,
    g: a.g + (b.g - a.g) * amount,
    b: a.b + (b.b - a.b) * amount,
  });
}

function luminance(hex: string): number {
  const rgb = hexToRgb(hex) ?? { r: 0, g: 0, b: 0 };
  const channel = (value: number): number => {
    const part = value / 255;
    return part <= 0.03928 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(rgb.r) + 0.7152 * channel(rgb.g) + 0.0722 * channel(rgb.b);
}

export function contrastRatio(foreground: string, background: string): number {
  const light = Math.max(luminance(foreground), luminance(background));
  const dark = Math.min(luminance(foreground), luminance(background));
  return (light + 0.05) / (dark + 0.05);
}

export function readableText(background: string): string {
  return contrastRatio("#FFFFFF", background) >= contrastRatio("#181B19", background) ? "#FFFFFF" : "#181B19";
}

// Move toward black in small increments until white button text reaches AA.
export function adjustForContrast(color: string): string {
  let adjusted = color;
  for (let step = 0; step < 20 && contrastRatio(readableText(adjusted), adjusted) < 4.5; step += 1) {
    adjusted = mix(adjusted, "#000000", 0.06);
  }
  return adjusted;
}

export function colorDistance(a: string, b: string): number {
  const first = hexToRgb(a) ?? { r: 0, g: 0, b: 0 };
  const second = hexToRgb(b) ?? { r: 0, g: 0, b: 0 };
  return Math.sqrt((first.r - second.r) ** 2 + (first.g - second.g) ** 2 + (first.b - second.b) ** 2);
}

export function suggestSecondary(primary: string): string[] {
  const rgb = hexToRgb(primary) ?? { r: 0, g: 0, b: 0 };
  return [
    mix(primary, "#D8B77D", 0.7),
    rgb.r > rgb.b ? mix(primary, "#A8C9D1", 0.75) : mix(primary, "#D8AFA7", 0.75),
    mix(primary, "#F2EDE3", 0.9),
  ];
}
