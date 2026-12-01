import { describe, expect, it } from "vitest";
import {
  dayDiff,
  nextStreak,
  parseDateKey,
  toLocalDateKey,
} from "../../src/lib/date";

describe("date and streak logic", () => {
  it("formats local dates as YYYY-MM-DD", () => {
    expect(toLocalDateKey(new Date(2026, 0, 5))).toBe("2026-01-05");
    expect(toLocalDateKey(new Date(2026, 11, 31))).toBe("2026-12-31");
  });

  it("parses valid keys and rejects invalid ones", () => {
    const parsed = parseDateKey("2026-05-01");
    expect(parsed?.getFullYear()).toBe(2026);
    expect(parsed?.getMonth()).toBe(4);
    expect(parsed?.getDate()).toBe(1);
    expect(parseDateKey("not-a-date")).toBeNull();
  });

  it("computes whole-day differences", () => {
    expect(dayDiff("2026-01-01", "2026-01-02")).toBe(1);
    expect(dayDiff("2026-01-01", "2026-01-10")).toBe(9);
    expect(dayDiff("2026-01-01", "2026-01-01")).toBe(0);
  });

  it("starts a streak at 1 for a new learner", () => {
    expect(nextStreak({ current: 0, best: 0 }, "2026-03-01")).toEqual({
      current: 1,
      best: 1,
      lastActiveDate: "2026-03-01",
    });
  });

  it("does not double-increment on the same day", () => {
    const first = nextStreak({ current: 0, best: 0 }, "2026-03-01");
    const second = nextStreak(first, "2026-03-01");
    expect(second.current).toBe(1);
  });

  it("increments on the next consecutive day", () => {
    const state = {
      current: 3,
      best: 4,
      lastActiveDate: "2026-03-03",
    };
    expect(nextStreak(state, "2026-03-04")).toEqual({
      current: 4,
      best: 4,
      lastActiveDate: "2026-03-04",
    });
  });

  it("resets after a missed day and keeps the best streak", () => {
    const state = {
      current: 5,
      best: 7,
      lastActiveDate: "2026-03-03",
    };
    expect(nextStreak(state, "2026-03-06")).toEqual({
      current: 1,
      best: 7,
      lastActiveDate: "2026-03-06",
    });
  });
});
