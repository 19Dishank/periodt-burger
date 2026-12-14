"use client";

import { useMemo, useState } from "react";
import { defaultThemes, getThemeWarnings } from "../../config/theme";
import { normalizeHex, suggestSecondary } from "../../utils/color";
import type { ThemeConfig } from "../../types";
import Button from "../ui/Button";
import { Input } from "../ui/Field";
import Modal from "../ui/Modal";
import ContrastCheck from "./ContrastCheck";

function ColorField({
  label,
  value,
  onChange,
  suggestions,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  suggestions?: string[];
}) {
  const valid = normalizeHex(value);
  return (
    <div>
      <label className="text-sm font-semibold">{label}</label>
      <div className="mt-2 flex gap-2">
        <input
          type="color"
          value={valid || "#000000"}
          onChange={(event) => onChange(event.target.value.toUpperCase())}
          className="h-11 w-12 cursor-pointer rounded-input border border-line bg-white p-1"
        />
        <input
          value={value}
          onChange={(event) => onChange(event.target.value.toUpperCase())}
          className={`h-11 min-w-0 flex-1 rounded-input border bg-white px-3 font-mono text-sm ${valid ? "border-line" : "border-danger"}`}
        />
      </div>
      {!valid && <p className="mt-1 text-xs text-danger">Enter a valid six-digit HEX color.</p>}
      {suggestions && (
        <div className="mt-3 flex gap-2">
          {suggestions.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => onChange(color)}
              className="h-8 w-8 rounded-full border border-line"
              style={{ background: color }}
              aria-label={`Use ${color}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ThemeEditorDrawer({
  open,
  onClose,
  initial,
  themes,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  initial: ThemeConfig | null;
  themes: ThemeConfig[];
  onSave: (theme: ThemeConfig) => void;
}) {
  const [draft, setDraft] = useState<ThemeConfig>(
    () =>
      initial || {
        id: "",
        name: "",
        primary: "#285C46",
        secondary: "#CBBE9D",
        isCustom: true,
        isDefault: false,
      },
  );
  const [error, setError] = useState("");
  const suggestions = useMemo(() => (normalizeHex(draft.primary) ? suggestSecondary(draft.primary) : []), [draft.primary]);
  const validPrimary = normalizeHex(draft.primary);
  const validSecondary = normalizeHex(draft.secondary);
  const validTheme = Boolean(validPrimary && validSecondary);
  const warnings = validTheme ? getThemeWarnings(draft) : [];

  const save = () => {
    if (!draft.name.trim()) {
      setError("Give this combination a name.");
      return;
    }
    if (themes.some((theme) => theme.name.toLowerCase() === draft.name.trim().toLowerCase() && theme.id !== draft.id)) {
      setError("A theme with this name already exists.");
      return;
    }
    if (!validPrimary || !validSecondary) {
      setError("Fix the color values before saving.");
      return;
    }
    onSave({
      ...draft,
      id: draft.id || `custom-${Date.now()}`,
      name: draft.name.trim(),
      primary: validPrimary,
      secondary: validSecondary,
    });
  };

  return (
    <Modal open={open} onClose={onClose} title={initial ? "Edit combination" : "Create combination"} wide>
      <div className="space-y-5">
        <Input
          label="Combination name"
          value={draft.name}
          onChange={(event) => setDraft({ ...draft, name: event.target.value })}
          placeholder="e.g. Summer dining"
          error={error}
        />
        <ColorField
          label="Primary color"
          value={draft.primary}
          onChange={(primary) => setDraft({ ...draft, primary })}
          suggestions={defaultThemes.slice(0, 8).map((theme) => theme.primary)}
        />
        <ColorField
          label="Secondary color"
          value={draft.secondary}
          onChange={(secondary) => setDraft({ ...draft, secondary })}
          suggestions={suggestions}
        />
        {warnings.length > 0 && (
          <div className="rounded-input border border-warning/30 bg-warning-bg p-3 text-sm text-warning">
            <p>{warnings[0]}</p>
            <button
              type="button"
              className="mt-2 font-semibold underline"
              onClick={() =>
                setDraft({
                  ...draft,
                  primary: normalizeHex(draft.primary) || "#285C46",
                  secondary: suggestions[2] || "#F2EDE3",
                })
              }
            >
              Fix automatically
            </button>
          </div>
        )}
        {validTheme && (
          <>
            <div className="flex items-center gap-3 rounded-card bg-sand p-4">
              <button type="button" className="rounded-input bg-accent px-4 py-2 text-sm font-semibold text-on-primary">
                Reserve table
              </button>
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-on-secondary">
                Chef’s pick
              </span>
            </div>
            <ContrastCheck theme={draft} />
          </>
        )}
        <div className="flex justify-end gap-2 border-t border-line pt-5">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button onClick={save}>Save combination</Button>
        </div>
      </div>
    </Modal>
  );
}
