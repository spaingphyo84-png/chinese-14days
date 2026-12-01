export interface Streak {
  current: number;
  best: number;
  lastActiveDate?: string;
}

/** Local calendar date as YYYY-MM-DD (never UTC, to avoid timezone drift). */
export function toLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseDateKey(key: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  if (!match) return null;
  const [, y, m, d] = match;
  const date = new Date(Number(y), Number(m) - 1, Number(d));
  if (Number.isNaN(date.getTime())) return null;
  return date;
}

/** Whole-day difference between two local date keys (b - a). */
export function dayDiff(a: string, b: string): number {
  const da = parseDateKey(a);
  const db = parseDateKey(b);
  if (!da || !db) return 0;
  const ms = db.getTime() - da.getTime();
  return Math.round(ms / 86_400_000);
}

export function nextStreak(
  streak: Streak,
  today: string = toLocalDateKey(),
): Streak {
  if (streak.lastActiveDate === today) return streak;

  let current = 1;
  if (streak.lastActiveDate) {
    const gap = dayDiff(streak.lastActiveDate, today);
    if (gap === 1) current = streak.current + 1;
    else if (gap === 0) current = Math.max(1, streak.current);
    else current = 1;
  }

  return {
    current,
    best: Math.max(streak.best, current),
    lastActiveDate: today,
  };
}
