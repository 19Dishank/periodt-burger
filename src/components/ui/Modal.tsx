"use client";

import type { ReactNode } from "react";
import Button from "./Button";
import Icon from "./Icon";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  wide?: boolean;
}

export default function Modal({ open, onClose, title, children, wide = false }: ModalProps) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/35 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button className="absolute inset-0" onClick={onClose} aria-label="Close dialog" />
      <section
        className={`relative max-h-[92vh] w-full overflow-y-auto rounded-t-[20px] bg-white p-5 shadow-float sm:rounded-card sm:p-6 ${wide ? "sm:max-w-2xl" : "sm:max-w-md"}`}
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line sm:hidden" />
        <header className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          <Button variant="ghost" className="!h-10 !w-10 !p-0" onClick={onClose} aria-label="Close">
            <Icon name="close" />
          </Button>
        </header>
        {children}
      </section>
    </div>
  );
}
