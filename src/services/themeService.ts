import { defaultThemes } from "../config/theme";
import type { ThemeConfig, ThemeOptions } from "../types";

const ACTIVE_KEY = "olive-active-theme";
const CUSTOM_KEY = "olive-custom-themes";
const OPTIONS_KEY = "olive-appearance-options";

const hasStorage = (): boolean => typeof window !== "undefined" && typeof window.localStorage !== "undefined";

export const themeService = {
  getActiveTheme: (): ThemeConfig => {
    if (!hasStorage()) return defaultThemes[0];
    try {
      const raw = localStorage.getItem(ACTIVE_KEY);
      return raw ? (JSON.parse(raw) as ThemeConfig) : defaultThemes[0];
    } catch {
      return defaultThemes[0];
    }
  },
  setActiveTheme: (theme: ThemeConfig): void => {
    if (hasStorage()) localStorage.setItem(ACTIVE_KEY, JSON.stringify(theme));
  },
  getThemes: (): ThemeConfig[] => {
    if (!hasStorage()) return defaultThemes;
    try {
      const raw = localStorage.getItem(CUSTOM_KEY);
      const custom = raw ? (JSON.parse(raw) as ThemeConfig[]) : [];
      return [...defaultThemes, ...custom];
    } catch {
      return defaultThemes;
    }
  },
  saveTheme: (theme: ThemeConfig): void => {
    if (!hasStorage()) return;
    const custom = themeService.getThemes().filter((item) => item.isCustom && item.id !== theme.id);
    localStorage.setItem(CUSTOM_KEY, JSON.stringify([...custom, theme]));
  },
  deleteTheme: (id: string): void => {
    if (!hasStorage()) return;
    const custom = themeService.getThemes().filter((item) => item.isCustom && item.id !== id);
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(custom));
  },
  getOptions: (): Partial<ThemeOptions> => {
    if (!hasStorage()) return {};
    try {
      const raw = localStorage.getItem(OPTIONS_KEY);
      return raw ? (JSON.parse(raw) as Partial<ThemeOptions>) : {};
    } catch {
      return {};
    }
  },
  saveOptions: (options: ThemeOptions): void => {
    if (hasStorage()) localStorage.setItem(OPTIONS_KEY, JSON.stringify(options));
  },
};
