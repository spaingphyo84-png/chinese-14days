import { TOTAL_DAYS } from "./constants";

export function generateCertificateId(
  now: Date = new Date(),
  random: () => number = Math.random,
): string {
  const year = now.getFullYear();
  const rand = Math.floor(random() * 36 ** 6)
    .toString(36)
    .padStart(6, "0")
    .slice(-6)
    .toUpperCase();
  return `M14-${year}-${rand}`;
}

export function sanitizeFilename(name: string): string {
  const cleaned = name
    .trim()
    .replace(/[\\/:*?"<>|]+/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 60);
  return cleaned.length > 0 ? cleaned : "Learner";
}

export function certificateFilename(name: string): string {
  return `Mandarin14-Certificate-${sanitizeFilename(name)}.png`;
}

export function isCertificateUnlocked(completedDays: number[]): boolean {
  const unique = new Set(completedDays);
  for (let day = 1; day <= TOTAL_DAYS; day += 1) {
    if (!unique.has(day)) return false;
  }
  return true;
}

export function formatIssueDate(date: Date = new Date()): string {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
