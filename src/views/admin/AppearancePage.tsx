"use client";

import { useMemo, useState } from "react";
import { Check, Plus, Smartphone } from "lucide-react";
import { defaultThemes, getThemeChecks } from "../../config/theme";
import { useTheme } from "../../context/ThemeContext";
import { themeService } from "../../services/themeService";
import PageHeader from "../../components/admin/PageHeader";
import ThemePresetCard from "../../components/settings/ThemePresetCard";
import ThemeEditorDrawer from "../../components/settings/ThemeEditorDrawer";
import ThemePreview from "../../components/settings/ThemePreview";
import ContrastCheck from "../../components/settings/ContrastCheck";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import Toggle from "../../components/ui/Toggle";
import { Input, Select, Textarea } from "../../components/ui/Field";
import type { ThemeConfig, ThemeFont, ThemeMode, ThemeOptions, ThemeRadius } from "../../types";

interface AppearanceOptionsState extends ThemeOptions {
  alertSound?: boolean;
}

export default function AppearancePage() {
  const { theme, options, previewTheme, updateOptions, save } = useTheme();
  const [themes, setThemes] = useState<ThemeConfig[]>(themeService.getThemes);
  const [savedTheme, setSavedTheme] = useState<ThemeConfig>(themeService.getActiveTheme);
  const [savedOptions, setSavedOptions] = useState<Partial<ThemeOptions>>(themeService.getOptions);
  const [editor, setEditor] = useState<Partial<ThemeConfig> | null>(null);
  const [menuTheme, setMenuTheme] = useState<ThemeConfig | null>(null);
  const [deleteTheme, setDeleteTheme] = useState<ThemeConfig | null>(null);
  const [previewTab, setPreviewTab] = useState<"customer" | "admin">("customer");
  const [mobilePreview, setMobilePreview] = useState(false);
  const [toast, setToast] = useState("");
  const [forceSave, setForceSave] = useState(false);
  const [alertSound, setAlertSound] = useState(true);

  const customThemes = themes.filter((item) => item.isCustom);
  const changed = useMemo(
    () =>
      JSON.stringify(theme) !== JSON.stringify(savedTheme) ||
      JSON.stringify(options) !==
        JSON.stringify({
          radius: "soft",
          customerMode: "light",
          adminMode: "light",
          font: "editorial",
          ...savedOptions,
        }),
    [theme, options, savedTheme, savedOptions],
  );
  const failing = getThemeChecks(theme).some((check) => check.ratio < 4.5);

  const saveChanges = () => {
    if (failing && !forceSave) {
      setForceSave(true);
      return;
    }
    save(theme, options);
    setSavedTheme(theme);
    setSavedOptions(options);
    setForceSave(false);
    setToast("Appearance saved across customer and admin");
    setTimeout(() => setToast(""), 3500);
  };

  const saveCustom = (custom: ThemeConfig) => {
    themeService.saveTheme(custom);
    setThemes(themeService.getThemes());
    previewTheme(custom);
    setEditor(null);
  };

  const opts = options as AppearanceOptionsState;

  return (
    <>
      <PageHeader
        eyebrow="Settings"
        title="Appearance"
        description="One theme for the customer menu and your admin workspace."
      />
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_420px]">
        <div className="min-w-0 space-y-10">
          <section>
            <div className="mb-4">
              <h2 className="font-display text-xl font-semibold">Quick themes</h2>
              <p className="mt-1 text-sm text-muted">Curated combinations designed for readable restaurant interfaces.</p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {defaultThemes.map((item) => (
                <ThemePresetCard key={item.id} theme={item} active={theme.id === item.id} onClick={() => previewTheme(item)} />
              ))}
            </div>
          </section>
          <section>
            <div className="mb-4">
              <h2 className="font-display text-xl font-semibold">Your themes</h2>
              <p className="mt-1 text-sm text-muted">Create combinations unique to your restaurant.</p>
            </div>
            {customThemes.length === 0 && (
              <p className="mb-3 rounded-card border border-dashed border-line p-5 text-sm text-muted">
                No custom combinations yet. Create one to start your collection.
              </p>
            )}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {customThemes.map((item) => (
                <div className="relative" key={item.id}>
                  <ThemePresetCard
                    theme={item}
                    active={theme.id === item.id}
                    onClick={() => previewTheme(item)}
                    onMenu={() => setMenuTheme(menuTheme?.id === item.id ? null : item)}
                  />
                  {menuTheme?.id === item.id && (
                    <div className="absolute right-2 top-11 z-10 w-32 rounded-input border border-line bg-white p-1 shadow-float">
                      <button className="h-9 w-full rounded px-2 text-left text-xs hover:bg-sand" onClick={() => setEditor(item)}>
                        Edit
                      </button>
                      <button
                        className="h-9 w-full rounded px-2 text-left text-xs hover:bg-sand"
                        onClick={() => saveCustom({ ...item, id: `custom-${Date.now()}`, name: `${item.name} copy` })}
                      >
                        Duplicate
                      </button>
                      <button
                        className="h-9 w-full rounded px-2 text-left text-xs text-danger hover:bg-danger-bg"
                        onClick={() => setDeleteTheme(item)}
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              ))}
              <button
                onClick={() => setEditor({})}
                className="min-h-32 rounded-card border border-dashed border-line p-4 text-sm font-semibold text-muted hover:border-accent hover:text-accent"
              >
                <Plus className="mx-auto mb-2" size={19} />
                Create new combination
              </button>
            </div>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold">Other appearance options</h2>
            <div className="mt-4 grid gap-4 rounded-card border border-line bg-white p-5 sm:grid-cols-2">
              <Select
                label="Corner style"
                value={opts.radius}
                onChange={(event) => updateOptions({ radius: event.target.value as ThemeRadius })}
              >
                <option value="sharp">Sharp</option>
                <option value="soft">Soft</option>
                <option value="rounded">Round</option>
              </Select>
              <Select
                label="Font pairing"
                value={opts.font}
                onChange={(event) => updateOptions({ font: event.target.value as ThemeFont })}
              >
                <option value="editorial">Serif display + sans</option>
                <option value="modern">All sans</option>
                <option value="warm">Rounded sans</option>
              </Select>
              <Select
                label="Customer mode"
                value={opts.customerMode}
                onChange={(event) => updateOptions({ customerMode: event.target.value as ThemeMode })}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </Select>
              <Select
                label="Admin mode"
                value={opts.adminMode}
                onChange={(event) => updateOptions({ adminMode: event.target.value as ThemeMode })}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </Select>
              <Input label="Restaurant name" defaultValue="Olive & Grain" />
              <Input label="Tagline" defaultValue="Seasonal Indian kitchen" />
              <label className="flex h-20 items-center justify-center rounded-input border border-dashed border-line text-sm font-semibold text-muted">
                Upload logo
              </label>
              <label className="flex h-20 items-center justify-center rounded-input border border-dashed border-line text-sm font-semibold text-muted">
                Upload menu cover
              </label>
            </div>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold">Restaurant & receipts</h2>
            <div className="mt-4 grid gap-4 rounded-card border border-line bg-white p-5 sm:grid-cols-2">
              <Input label="Currency symbol" defaultValue="₹" />
              <Input label="Tax rate (%)" defaultValue="5" type="number" />
              <Textarea label="Receipt header" defaultValue="Olive & Grain" />
              <Textarea label="Receipt footer" defaultValue="Thank you for dining with us." />
              <div className="sm:col-span-2">
                <Toggle checked={alertSound} onChange={setAlertSound} label="Play sound for new orders" />
              </div>
            </div>
          </section>
          <ContrastCheck theme={theme} />
        </div>
        <aside className="hidden xl:block">
          <ThemePreview tab={previewTab} setTab={setPreviewTab} />
        </aside>
      </div>
      <button
        onClick={() => setMobilePreview(true)}
        className="fixed bottom-24 right-4 z-30 flex h-12 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-on-primary shadow-float xl:hidden"
      >
        <Smartphone size={18} /> Preview
      </button>
      <div className="sticky bottom-0 z-20 -mx-4 mt-10 flex flex-wrap items-center justify-end gap-2 border-t border-line bg-white/95 p-4 sm:-mx-6 lg:-mx-8">
        <Button
          variant="ghost"
          icon="back"
          onClick={() => {
            previewTheme(defaultThemes[0]);
            updateOptions({ radius: "soft", font: "editorial" });
          }}
        >
          Reset to default
        </Button>
        <Button
          variant="secondary"
          disabled={!changed}
          onClick={() => {
            previewTheme(savedTheme);
            updateOptions(savedOptions);
          }}
        >
          Discard changes
        </Button>
        <Button disabled={!changed} onClick={saveChanges}>
          Save changes
        </Button>
      </div>
      <ThemeEditorDrawer
        key={editor?.id || (editor ? "new" : "closed")}
        open={!!editor}
        initial={editor?.id ? (editor as ThemeConfig) : null}
        themes={themes}
        onClose={() => setEditor(null)}
        onSave={saveCustom}
      />
      <Modal open={mobilePreview} onClose={() => setMobilePreview(false)} title="Live preview">
        <ThemePreview tab={previewTab} setTab={setPreviewTab} />
      </Modal>
      <Modal open={!!deleteTheme} onClose={() => setDeleteTheme(null)} title="Delete theme?">
        <p className="text-sm text-muted">This removes {deleteTheme?.name} from your themes. Presets are never affected.</p>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setDeleteTheme(null)}>Cancel</Button>
          <Button
            variant="danger"
            onClick={() => {
              if (deleteTheme) {
                themeService.deleteTheme(deleteTheme.id);
                setThemes(themeService.getThemes());
              }
              setDeleteTheme(null);
            }}
          >
            Delete theme
          </Button>
        </div>
      </Modal>
      <Modal open={forceSave} onClose={() => setForceSave(false)} title="Save a low-contrast theme?">
        <p className="text-sm leading-6 text-muted">
          One or more contrast checks fail WCAG AA. Some text may be difficult to read.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setForceSave(false)}>Go back</Button>
          <Button variant="danger" onClick={saveChanges}>Save anyway</Button>
        </div>
      </Modal>
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-card bg-ink px-4 py-3 text-sm text-white shadow-float">
          <Check size={17} />
          {toast}
        </div>
      )}
    </>
  );
}
