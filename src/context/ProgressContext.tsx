import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type {
  DayProgress,
  DayStatus,
  ProgressState,
  ThemeMode,
  Locale,
} from "../types";
import {
  clearProgress,
  createInitialProgress,
  loadProgress,
  saveProgress,
} from "../lib/storage";
import { isCertificateUnlocked, generateCertificateId } from "../lib/certificate";
import { nextStreak, toLocalDateKey } from "../lib/date";
import { TOTAL_DAYS } from "../lib/constants";

interface ProgressContextValue {
  progress: ProgressState;
  getDay: (day: number) => DayProgress;
  getDayStatus: (day: number) => DayStatus;
  isUnlocked: (day: number) => boolean;
  markVisited: (day: number) => void;
  recordFlashcardSeen: (day: number) => void;
  recordQuizAttempt: (day: number, score: number) => void;
  completeLesson: (day: number, quizScore?: number) => void;
  setLearnerName: (name: string) => void;
  issueCertificate: (name?: string, certificateId?: string) => void;
  resetProgress: () => void;
  updateSettings: (patch: Partial<ProgressState["settings"]>) => void;
  setLocaleSetting: (locale: Locale) => void;
  setThemeSetting: (theme: ThemeMode) => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function emptyDay(day: number): DayProgress {
  return {
    day,
    status: "available",
    bestQuizScore: 0,
    quizAttempts: 0,
    flashcardsSeen: 0,
  };
}

function touchStreak(progress: ProgressState): ProgressState["streak"] {
  return nextStreak(progress.streak, toLocalDateKey());
}

function completeDay(
  prev: ProgressState,
  day: number,
  quizScore?: number,
): ProgressState {
  const now = new Date().toISOString();
  const existing = prev.days[day] ?? emptyDay(day);
  const completedDays = Array.from(
    new Set([...prev.completedDays, day]),
  ).sort((a, b) => a - b);
  const days = {
    ...prev.days,
    [day]: {
      ...existing,
      day,
      status: "complete" as const,
      bestQuizScore: Math.max(existing.bestQuizScore, quizScore ?? 0),
      completedAt: existing.completedAt ?? now,
      lastVisitedAt: now,
    },
  };
  const allComplete = isCertificateUnlocked(completedDays) ||
    completedDays.length >= TOTAL_DAYS;
  return {
    ...prev,
    completedDays,
    days,
    streak: touchStreak(prev),
    certificate: allComplete
      ? { ...prev.certificate, unlocked: true }
      : prev.certificate,
    updatedAt: now,
  };
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const timerRef = useRef<number | undefined>(undefined);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      saveProgress(progress);
    }, 150);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [progress]);

  const update = useCallback(
    (fn: (prev: ProgressState) => ProgressState) => {
      setProgress((prev) => {
        const next = fn(prev);
        if (next === prev) return prev;
        return { ...next, updatedAt: new Date().toISOString() };
      });
    },
    [],
  );

  const getDay = useCallback(
    (day: number): DayProgress => progress.days[day] ?? emptyDay(day),
    [progress.days],
  );

  const isUnlocked = useCallback(
    (day: number): boolean => {
      if (day < 1 || day > TOTAL_DAYS) return false;
      if (day === 1) return true;
      if (progress.settings.freeExplore) return true;
      return progress.completedDays.includes(day) ||
        progress.completedDays.includes(day - 1);
    },
    [progress.completedDays, progress.settings.freeExplore],
  );

  const getDayStatus = useCallback(
    (day: number): DayStatus => {
      if (progress.completedDays.includes(day)) return "complete";
      if (!isUnlocked(day)) return "locked";
      const record = progress.days[day];
      if (record && (record.quizAttempts > 0 || record.flashcardsSeen > 0)) {
        return "in-progress";
      }
      return "available";
    },
    [progress.completedDays, progress.days, isUnlocked],
  );

  const markVisited = useCallback(
    (day: number) => {
      update((prev) => {
        const existing = prev.days[day] ?? emptyDay(day);
        if (existing.lastVisitedAt) return prev;
        return {
          ...prev,
          days: {
            ...prev.days,
            [day]: {
              ...existing,
              status: prev.completedDays.includes(day)
                ? "complete"
                : "in-progress",
              lastVisitedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    [update],
  );

  const recordFlashcardSeen = useCallback(
    (day: number) => {
      update((prev) => {
        const existing = prev.days[day] ?? emptyDay(day);
        return {
          ...prev,
          days: {
            ...prev.days,
            [day]: {
              ...existing,
              flashcardsSeen: existing.flashcardsSeen + 1,
              status: prev.completedDays.includes(day)
                ? "complete"
                : "in-progress",
              lastVisitedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    [update],
  );

  const recordQuizAttempt = useCallback(
    (day: number, score: number) => {
      update((prev) => {
        const existing = prev.days[day] ?? emptyDay(day);
        const days = {
          ...prev.days,
          [day]: {
            ...existing,
            quizAttempts: existing.quizAttempts + 1,
            bestQuizScore: Math.max(existing.bestQuizScore, score),
            lastVisitedAt: new Date().toISOString(),
          },
        };
        const withTotals: ProgressState = {
          ...prev,
          days,
          totalQuizCorrect: prev.totalQuizCorrect + score,
          totalQuizAnswered: prev.totalQuizAnswered + 5,
          streak: touchStreak(prev),
        };
        // Spec: submitting the quiz completes the day (escape hatch available).
        return completeDay(withTotals, day, score);
      });
    },
    [update],
  );

  const completeLesson = useCallback(
    (day: number, quizScore?: number) => {
      update((prev) => completeDay(prev, day, quizScore));
    },
    [update],
  );

  const setLearnerName = useCallback(
    (name: string) => {
      update((prev) => ({
        ...prev,
        certificate: { ...prev.certificate, learnerName: name.trim() },
      }));
    },
    [update],
  );

  const issueCertificate = useCallback(
    (name?: string, certificateId?: string) => {
      update((prev) => {
        if (!isCertificateUnlocked(prev.completedDays)) return prev;
        const issuedAt = new Date().toISOString();
        return {
          ...prev,
          certificate: {
            unlocked: true,
            learnerName:
              (name ?? prev.certificate.learnerName ?? "").trim() ||
              prev.certificate.learnerName,
            issuedAt,
            certificateId:
              certificateId ??
              prev.certificate.certificateId ??
              generateCertificateId(),
          },
        };
      });
    },
    [update],
  );

  const resetProgress = useCallback(() => {
    setProgress((prev) => {
      clearProgress();
      const fresh = createInitialProgress();
      return {
        ...fresh,
        settings: { ...fresh.settings, ...prev.settings },
      };
    });
  }, []);

  const updateSettings = useCallback(
    (patch: Partial<ProgressState["settings"]>) => {
      update((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...patch },
      }));
    },
    [update],
  );

  const setLocaleSetting = useCallback(
    (locale: Locale) => updateSettings({ locale }),
    [updateSettings],
  );

  const setThemeSetting = useCallback(
    (theme: ThemeMode) => updateSettings({ theme }),
    [updateSettings],
  );

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      getDay,
      getDayStatus,
      isUnlocked,
      markVisited,
      recordFlashcardSeen,
      recordQuizAttempt,
      completeLesson,
      setLearnerName,
      issueCertificate,
      resetProgress,
      updateSettings,
      setLocaleSetting,
      setThemeSetting,
    }),
    [
      progress,
      getDay,
      getDayStatus,
      isUnlocked,
      markVisited,
      recordFlashcardSeen,
      recordQuizAttempt,
      completeLesson,
      setLearnerName,
      issueCertificate,
      resetProgress,
      updateSettings,
      setLocaleSetting,
      setThemeSetting,
    ],
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
