import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import type { ReactNode } from "react";
import {
  ProgressProvider,
  useProgress,
} from "../../src/context/ProgressContext";

function wrapper({ children }: { children: ReactNode }) {
  return <ProgressProvider>{children}</ProgressProvider>;
}

describe("progress context", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("starts with day 1 unlocked and the rest locked", () => {
    const { result } = renderHook(() => useProgress(), { wrapper });
    expect(result.current.getDayStatus(1)).toBe("available");
    expect(result.current.isUnlocked(1)).toBe(true);
    expect(result.current.isUnlocked(2)).toBe(false);
    expect(result.current.getDayStatus(2)).toBe("locked");
  });

  it("completes a day on quiz submission and unlocks the next day", () => {
    const { result } = renderHook(() => useProgress(), { wrapper });
    act(() => result.current.recordQuizAttempt(1, 4));

    expect(result.current.getDayStatus(1)).toBe("complete");
    expect(result.current.getDay(1).bestQuizScore).toBe(4);
    expect(result.current.isUnlocked(2)).toBe(true);
    expect(result.current.progress.streak.current).toBe(1);
    expect(result.current.progress.totalQuizCorrect).toBe(4);
    expect(result.current.progress.totalQuizAnswered).toBe(5);
  });

  it("keeps the best score across retries", () => {
    const { result } = renderHook(() => useProgress(), { wrapper });
    act(() => result.current.recordQuizAttempt(1, 2));
    act(() => result.current.recordQuizAttempt(1, 5));
    act(() => result.current.recordQuizAttempt(1, 1));

    expect(result.current.getDay(1).bestQuizScore).toBe(5);
    expect(result.current.getDay(1).quizAttempts).toBe(3);
  });

  it("unlocks the certificate only after all 14 days", () => {
    const { result } = renderHook(() => useProgress(), { wrapper });
    act(() => {
      for (let day = 1; day <= 13; day += 1) {
        result.current.recordQuizAttempt(day, 5);
      }
    });
    expect(result.current.progress.certificate.unlocked).toBe(false);

    act(() => result.current.recordQuizAttempt(14, 5));
    expect(result.current.progress.certificate.unlocked).toBe(true);
    expect(result.current.progress.completedDays).toHaveLength(14);
  });

  it("resets learning progress but keeps preferences", () => {
    const { result } = renderHook(() => useProgress(), { wrapper });
    act(() => result.current.recordQuizAttempt(1, 5));
    act(() => result.current.updateSettings({ freeExplore: true }));

    act(() => result.current.resetProgress());
    expect(result.current.progress.completedDays).toEqual([]);
    expect(result.current.progress.certificate.unlocked).toBe(false);
    expect(result.current.progress.settings.freeExplore).toBe(true);
  });
});
