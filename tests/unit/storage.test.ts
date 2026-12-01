import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearProgress,
  createInitialProgress,
  loadProgress,
  readJSON,
  readLocale,
  readTheme,
  saveProgress,
  writeJSON,
} from "../../src/lib/storage";

describe("localStorage helpers", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it("round-trips JSON", () => {
    expect(writeJSON("test", { hello: "world" })).toBe(true);
    expect(readJSON("test", { hello: "fallback" })).toEqual({ hello: "world" });
  });

  it("returns the fallback for missing or corrupt data", () => {
    expect(readJSON("missing", "fallback")).toBe("fallback");
    localStorage.setItem("mandarin14.broken", "{not json");
    expect(readJSON("broken", "fallback")).toBe("fallback");
  });

  it("defaults theme and locale safely", () => {
    expect(readTheme()).toBe("system");
    expect(readLocale()).toBe("my");
    writeJSON("theme", "dark");
    writeJSON("locale", "en");
    expect(readTheme()).toBe("dark");
    expect(readLocale()).toBe("en");
  });

  it("creates and persists initial progress", () => {
    const initial = createInitialProgress();
    expect(initial.version).toBe(1);
    expect(initial.completedDays).toEqual([]);
    expect(saveProgress(initial)).toBe(true);
    const loaded = loadProgress();
    expect(loaded.version).toBe(1);
    expect(loaded.completedDays).toEqual([]);
  });

  it("loads corrupted progress without throwing and keeps a debug copy", () => {
    localStorage.setItem("mandarin14.progress.v1", "{oops");
    const loaded = loadProgress();
    expect(loaded.completedDays).toEqual([]);
    expect(localStorage.getItem("mandarin14.progress.corrupt")).toBe("{oops");
  });

  it("clears progress keys on request", () => {
    saveProgress({ ...createInitialProgress(), completedDays: [1] });
    clearProgress();
    expect(localStorage.getItem("mandarin14.progress.v1")).toBeNull();
  });

  it("fails soft when localStorage writes throw", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    expect(writeJSON("x", 1)).toBe(false);
  });
});
