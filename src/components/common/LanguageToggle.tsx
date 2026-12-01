import { Languages } from "lucide-react";
import { useLocale } from "../../context/LocaleContext";

export function LanguageToggle() {
  const { locale, toggleLocale, dict } = useLocale();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={`${dict.settings.language}: ${locale === "my" ? "English" : "မြန်မာ"}`}
      title={dict.settings.language}
      className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-line bg-surface px-3 text-sm font-semibold text-ink transition hover:bg-surface-2"
    >
      <Languages className="h-4 w-4" aria-hidden="true" />
      <span lang={locale === "my" ? "en" : "my"}>
        {locale === "my" ? "EN" : "မြန်မာ"}
      </span>
    </button>
  );
}
