import { describe, expect, it } from "vitest";
import {
  certificateFilename,
  generateCertificateId,
  isCertificateUnlocked,
  sanitizeFilename,
} from "../../src/lib/certificate";

describe("certificate logic", () => {
  it("generates a readable certificate id", () => {
    const id = generateCertificateId(new Date(2026, 0, 1), () => 0.123456);
    expect(id).toMatch(/^M14-2026-[A-Z0-9]{6}$/);
  });

  it("generates deterministic ids for a fixed RNG", () => {
    const id1 = generateCertificateId(new Date(2026, 0, 1), () => 0.5);
    const id2 = generateCertificateId(new Date(2026, 0, 1), () => 0.5);
    expect(id1).toBe(id2);
  });

  it("sanitizes unsafe filenames", () => {
    expect(sanitizeFilename("  Aung / Kyaw  ")).toBe("Aung-Kyaw");
    expect(sanitizeFilename('a:b*c?d"e<f>g|h')).toBe("abcdefgh");
    expect(sanitizeFilename("   ")).toBe("Learner");
  });

  it("builds the PNG filename", () => {
    expect(certificateFilename("Ma Thiri")).toBe(
      "Mandarin14-Certificate-Ma-Thiri.png",
    );
  });

  it("requires every day for unlock", () => {
    const all = Array.from({ length: 14 }, (_, index) => index + 1);
    expect(isCertificateUnlocked(all)).toBe(true);
    expect(isCertificateUnlocked([...all, 14, 2])).toBe(true);
    expect(isCertificateUnlocked(all.slice(0, 13))).toBe(false);
    expect(isCertificateUnlocked([])).toBe(false);
  });
});
