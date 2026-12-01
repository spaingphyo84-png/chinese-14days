import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Dictionary, Locale } from "../types";
import { en } from "../locales/en";
import { my } from "../locales/my";
import { readLocale, writeLocale } from "../lib/storage";

const dictionaries: Record<Locale, Dictionary> = { en, my };

export function fill(
  template: string,
  params?: Record<string, string | number>,
): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    key in params ? String(params[key]) : match,
  );
}

interface LocaleContextValue {
  locale: Locale;
  dict: Dictionary;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (template: string, params?: Record<string, string | number>) => string;
  htmlLang: string;
  otherLocale: Locale;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => readLocale());

  useEffect(() => {
    writeLocale(locale);
    document.documentElement.lang = locale === "my" ? "my" : "en";
  }, [locale]);

  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);
  const toggleLocale = useCallback(
    () => setLocaleState((prev) => (prev === "my" ? "en" : "my")),
    [],
  );
  const t = useCallback(
    (template: string, params?: Record<string, string | number>) =>
      fill(template, params),
    [],
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      dict: dictionaries[locale],
      setLocale,
      toggleLocale,
      t,
      htmlLang: locale === "my" ? "my" : "en",
      otherLocale: locale === "my" ? "en" : "my",
    }),
    [locale, setLocale, toggleLocale, t],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
