import type { ProgressState, ThemeMode, Locale } from "../types";

const PREFIX = "mandarin14.";

export const STORAGE_KEYS = {
  progress: "progress.v1",
  theme: "theme",
  locale: "locale",
  corrupt: "progress.corrupt",
} as const;

export function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJSON<T>(key: string, value: T): boolean {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn("Unable to persist data", err);
    return false;
  }
}

export function removeKey(key: string): void {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    // ignore
  }
}

export function readTheme(): ThemeMode {
  const value = readJSON<ThemeMode | null>(STORAGE_KEYS.theme, null);
  return value === "light" || value === "dark" || value === "system"
    ? value
    : "system";
}

export function writeTheme(mode: ThemeMode): void {
  writeJSON(STORAGE_KEYS.theme, mode);
}

export function readLocale(): Locale {
  const value = readJSON<Locale | null>(STORAGE_KEYS.locale, null);
  return value === "my" || value === "en" ? value : "my";
}

export function writeLocale(locale: Locale): void {
  writeJSON(STORAGE_KEYS.locale, locale);
}

export function createInitialProgress(): ProgressState {
  const now = new Date().toISOString();
  return {
    version: 1,
    completedDays: [],
    days: {},
    streak: { current: 0, best: 0 },
    totalQuizCorrect: 0,
    totalQuizAnswered: 0,
    certificate: { unlocked: false },
    settings: { locale: readLocale(), theme: readTheme(), freeExplore: false },
    createdAt: now,
    updatedAt: now,
  };
}

function storeCorrupt(raw: string): void {
  try {
    localStorage.setItem(PREFIX + STORAGE_KEYS.corrupt, raw);
  } catch {
    // ignore
  }
}

export function loadProgress(): ProgressState {
  const initial = createInitialProgress();
  let rawText: string | null = null;
  try {
    rawText = localStorage.getItem(PREFIX + STORAGE_KEYS.progress);
  } catch {
    return initial;
  }
  if (rawText === null) return initial;

  let raw: unknown;
  try {
    raw = JSON.parse(rawText);
  } catch {
    storeCorrupt(rawText);
    return initial;
  }

  try {
    const stored = raw as Partial<ProgressState>;
    if (!stored || typeof stored !== "object") throw new Error("bad shape");
    const merged: ProgressState = {
      ...initial,
      ...stored,
      version: 1,
      completedDays: Array.isArray(stored.completedDays)
        ? stored.completedDays.filter((d) => Number.isInteger(d))
        : [],
      days: stored.days && typeof stored.days === "object" ? stored.days : {},
      streak: { ...initial.streak, ...(stored.streak ?? {}) },
      certificate: { ...initial.certificate, ...(stored.certificate ?? {}) },
      settings: { ...initial.settings, ...(stored.settings ?? {}) },
    };
    return merged;
  } catch {
    // Keep a copy of the corrupt payload for debugging, then start fresh.
    storeCorrupt(rawText);
    return initial;
  }
}

export function saveProgress(state: ProgressState): boolean {
  return writeJSON(STORAGE_KEYS.progress, state);
}

export function clearProgress(): void {
  removeKey(STORAGE_KEYS.progress);
  removeKey(STORAGE_KEYS.corrupt);
}
