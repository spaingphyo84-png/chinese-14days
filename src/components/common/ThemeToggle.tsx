import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useLocale } from "../../context/LocaleContext";

export function ThemeToggle() {
  const { theme, cycleTheme } = useTheme();
  const { dict } = useLocale();
  const Icon = theme === "light" ? Sun : theme === "dark" ? Moon : Monitor;
  const modeLabel =
    theme === "light"
      ? dict.settings.light
      : theme === "dark"
        ? dict.settings.dark
        : dict.settings.system;

  return (
    <button
      type="button"
      onClick={cycleTheme}
      aria-label={`${dict.settings.theme}: ${modeLabel}`}
      title={`${dict.settings.theme}: ${modeLabel}`}
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink transition hover:bg-surface-2"
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
