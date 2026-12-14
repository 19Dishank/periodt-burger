"use client";

import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import Icon, { type IconName } from "./Icon";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: IconName | string;
  action?: ReactNode;
}

export function Input({ label, error, icon, action, className = "", ...props }: InputProps) {
  return (
    <label className="block text-sm font-semibold text-ink">
      {label && <span className="mb-2 block">{label}</span>}
      <span className="relative block">
        {icon && <Icon name={icon} className="absolute left-3 top-3 text-muted" />}
        <input
          className={`h-11 w-full rounded-input border bg-white px-3 text-sm font-normal text-ink placeholder:text-soft focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 ${icon ? "pl-10" : ""} ${action ? "pr-11" : ""} ${error ? "border-danger" : "border-line"} ${className}`}
          {...props}
        />
        {action && <span className="absolute right-1 top-0">{action}</span>}
      </span>
      {error && <span className="mt-1.5 block text-xs font-normal text-danger">{error}</span>}
    </label>
  );
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export function Textarea({ label, ...props }: TextareaProps) {
  return (
    <label className="block text-sm font-semibold text-ink">
      <span className="mb-2 block">{label}</span>
      <textarea
        className="min-h-20 w-full resize-none rounded-input border border-line bg-white p-3 text-sm font-normal outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
        {...props}
      />
    </label>
  );
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  children: ReactNode;
}

export function Select({ label, children, ...props }: SelectProps) {
  return (
    <label className="block text-sm font-semibold">
      <span className="mb-2 block">{label}</span>
      <select
        className="h-11 w-full rounded-input border border-line bg-white px-3 text-sm font-normal outline-none focus:border-accent"
        {...props}
      >
        {children}
      </select>
    </label>
  );
}
