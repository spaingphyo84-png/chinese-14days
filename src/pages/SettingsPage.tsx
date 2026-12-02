import { useState } from "react";
import {
  Check,
  Compass,
  Info,
  Languages,
  Monitor,
  Moon,
  Palette,
  Sun,
  Trash2,
} from "lucide-react";
import { useLocale } from "../context/LocaleContext";
import { useTheme } from "../context/ThemeContext";
import { useProgress } from "../context/ProgressContext";
import { Modal } from "../components/common/Modal";
import { APP_VERSION } from "../lib/constants";
import { cn } from "../lib/cn";
import type { ThemeMode } from "../types";

export function SettingsPage() {
  const { dict, locale, setLocale, t } = useLocale();
  const { theme, setTheme } = useTheme();
  const { progress, updateSettings, resetProgress } = useProgress();
  const [resetOpen, setResetOpen] = useState(false);
  const [resetText, setResetText] = useState("");

  const themeOptions: Array<{ value: ThemeMode; label: string; Icon: typeof Sun }> = [
    { value: "light", label: dict.settings.light, Icon: Sun },
    { value: "dark", label: dict.settings.dark, Icon: Moon },
    { value: "system", label: dict.settings.system, Icon: Monitor },
  ];

  const confirmReset = () => {
    if (resetText.trim().toUpperCase() !== "RESET") return;
    resetProgress();
    setResetOpen(false);
    setResetText("");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold sm:text-3xl">{dict.nav.settings}</h1>
        <p className="text-muted">{dict.settings.aboutBody}</p>
      </div>

      <section className="card space-y-4 p-5" aria-labelledby="theme-heading">
        <div className="flex items-center gap-2">
          <Palette className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 id="theme-heading" className="font-bold">
            {dict.settings.theme}
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {themeOptions.map(({ value, label, Icon }) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                setTheme(value);
                updateSettings({ theme: value });
              }}
              aria-pressed={theme === value}
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-xl border p-3 text-sm font-medium transition",
                theme === value
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-line hover:bg-surface-2",
              )}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </section>

      <section className="card space-y-4 p-5" aria-labelledby="language-heading">
        <div className="flex items-center gap-2">
          <Languages className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 id="language-heading" className="font-bold">
            {dict.settings.language}
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              setLocale("my");
              updateSettings({ locale: "my" });
            }}
            aria-pressed={locale === "my"}
            lang="my"
            className={cn(
              "flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition",
              locale === "my"
                ? "border-primary bg-primary/10 text-primary"
                : "border-line hover:bg-surface-2",
            )}
          >
            {locale === "my" && <Check className="h-4 w-4" aria-hidden="true" />}
            မြန်မာ
          </button>
          <button
            type="button"
            onClick={() => {
              setLocale("en");
              updateSettings({ locale: "en" });
            }}
            aria-pressed={locale === "en"}
            className={cn(
              "flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition",
              locale === "en"
                ? "border-primary bg-primary/10 text-primary"
                : "border-line hover:bg-surface-2",
            )}
          >
            {locale === "en" && <Check className="h-4 w-4" aria-hidden="true" />}
            English
          </button>
        </div>
      </section>

      <section className="card space-y-3 p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-2">
            <Compass className="mt-0.5 h-5 w-5 text-primary" aria-hidden="true" />
            <div>
              <h2 className="font-bold">{dict.settings.freeExplore}</h2>
              <p className="text-sm text-muted">{dict.settings.freeExploreBody}</p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={progress.settings.freeExplore}
            aria-label={dict.settings.freeExplore}
            onClick={() =>
              updateSettings({ freeExplore: !progress.settings.freeExplore })
            }
            className={cn(
              "relative h-7 w-12 shrink-0 rounded-full border transition",
              progress.settings.freeExplore
                ? "border-primary bg-primary"
                : "border-line bg-surface-2",
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all",
                progress.settings.freeExplore ? "left-6" : "left-0.5",
              )}
            />
          </button>
        </div>
      </section>

      <section className="card space-y-3 p-5">
        <div className="flex items-start gap-2">
          <Trash2 className="mt-0.5 h-5 w-5 text-danger" aria-hidden="true" />
          <div>
            <h2 className="font-bold">{dict.settings.reset}</h2>
            <p className="text-sm text-muted">{dict.settings.resetBody}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setResetOpen(true)}
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-danger/40 px-4 text-sm font-semibold text-danger hover:bg-danger/10"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          {dict.settings.reset}
        </button>
      </section>

      <section className="card space-y-2 p-5">
        <div className="flex items-center gap-2">
          <Info className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 className="font-bold">{dict.settings.about}</h2>
        </div>
        <p className="text-sm text-muted">{dict.settings.aboutBody}</p>
        <p className="text-sm text-muted">{dict.settings.dataNote}</p>
        <p className="text-xs text-muted">{dict.common.createdBy}</p>
        <p className="text-xs text-muted">
          {t(dict.settings.version, { version: APP_VERSION })}
        </p>
      </section>

      <Modal
        open={resetOpen}
        onClose={() => {
          setResetOpen(false);
          setResetText("");
        }}
        title={dict.settings.reset}
        closeLabel={dict.common.close}
      >
        <p className="text-sm text-muted">{dict.settings.resetBody}</p>
        <label htmlFor="reset-confirm" className="label mt-4 block">
          {dict.settings.resetConfirm}
        </label>
        <input
          id="reset-confirm"
          value={resetText}
          onChange={(event) => setResetText(event.target.value)}
          placeholder={dict.settings.resetPlaceholder}
          className="mt-1.5 h-11 w-full rounded-xl border border-line bg-bg px-3 outline-none focus:border-danger"
        />
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => {
              setResetOpen(false);
              setResetText("");
            }}
            className="inline-flex h-10 items-center rounded-xl border border-line px-4 text-sm font-semibold hover:bg-surface-2"
          >
            {dict.settings.cancel}
          </button>
          <button
            type="button"
            onClick={confirmReset}
            disabled={resetText.trim().toUpperCase() !== "RESET"}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-danger px-4 text-sm font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            {dict.settings.confirm}
          </button>
        </div>
      </Modal>
    </div>
  );
}
