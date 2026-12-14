"use client";

import { useEffect, type ReactNode } from "react";
import { restaurant } from "../config/restaurant";
import Badge from "../components/ui/Badge";
import { useTheme } from "../context/ThemeContext";

export default function CustomerLayout({
  children,
  cover = false,
}: {
  children: ReactNode;
  cover?: boolean;
}) {
  const { applyMode } = useTheme();
  useEffect(() => applyMode("customer"), [applyMode]);
  return (
    <div className="min-h-screen bg-canvas pb-20 text-ink">
      {cover ? (
        <header className="relative mx-auto h-52 max-w-[720px] overflow-hidden bg-accent text-on-primary sm:mt-6 sm:rounded-t-card">
          <img
            src="https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1400&q=85"
            className="absolute inset-0 h-full w-full object-cover"
            alt=""
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="relative flex h-full flex-col justify-end p-5 sm:p-7">
            <div className="mb-auto flex justify-end">
              <Badge>Table 5</Badge>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em]">Seasonal Indian kitchen</p>
            <h1 className="mt-1 text-3xl text-white">{restaurant.name}</h1>
          </div>
        </header>
      ) : (
        <header className="bg-white">
          <div className="mx-auto flex max-w-[720px] items-center justify-between px-4 py-4 sm:px-6">
            <p className="font-display text-lg font-semibold">{restaurant.name}</p>
            <Badge>Table 5</Badge>
          </div>
        </header>
      )}
      <main className="mx-auto max-w-[720px] bg-white sm:mt-6 sm:rounded-card sm:border sm:border-line">
        {children}
      </main>
    </div>
  );
}
