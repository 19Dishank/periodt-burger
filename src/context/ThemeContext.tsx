"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { defaultThemes, generateTokens } from "../config/theme";
import { themeService } from "../services/themeService";
import type { ThemeConfig, ThemeOptions } from "../types";

export interface ThemeContextValue {
  theme: ThemeConfig;
  options: ThemeOptions;
  previewTheme: (theme: ThemeConfig) => void;
  updateOptions: (next: Partial<ThemeOptions>) => void;
  save: (nextTheme?: ThemeConfig, nextOptions?: ThemeOptions) => void;
  applyMode: (side: "admin" | "customer") => void;
}

const defaultOptions: ThemeOptions = {
  radius: "soft",
  customerMode: "light",
  adminMode: "light",
  font: "editorial",
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: defaultThemes[0],
  options: defaultOptions,
  previewTheme: () => {},
  updateOptions: () => {},
  save: () => {},
  applyMode: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeConfig>(defaultThemes[0]);
  const [options, setOptions] = useState<ThemeOptions>(defaultOptions);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      setThemeState(themeService.getActiveTheme());
      setOptions({ ...defaultOptions, ...themeService.getOptions() });
      setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const side = window.location.pathname.startsWith("/admin") ? "admin" : "customer";
    const tokens = generateTokens(theme, options[`${side}Mode`]);
    Object.entries(tokens).forEach(([name, value]) => document.documentElement.style.setProperty(name, value));
    document.documentElement.dataset.radius = options.radius;
    document.documentElement.dataset.font = options.font;
  }, [theme, options, hydrated]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      options,
      previewTheme: setThemeState,
      updateOptions: (next) => setOptions((current) => ({ ...current, ...next })),
      save: (nextTheme = theme, nextOptions = options) => {
        themeService.setActiveTheme(nextTheme);
        themeService.saveOptions(nextOptions);
        setThemeState(nextTheme);
        setOptions(nextOptions);
      },
      applyMode: (side) => {
        const tokens = generateTokens(theme, options[`${side}Mode`]);
        Object.entries(tokens).forEach(([name, value]) => document.documentElement.style.setProperty(name, value));
      },
    }),
    [theme, options],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
