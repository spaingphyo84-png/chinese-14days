import { render, screen } from "@testing-library/react";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import type { ReactNode } from "react";
import { LessonPage } from "../../src/pages/LessonPage";
import { CertificatePage } from "../../src/pages/CertificatePage";
import { SettingsPage } from "../../src/pages/SettingsPage";
import { LocaleProvider } from "../../src/context/LocaleContext";
import { ThemeProvider } from "../../src/context/ThemeContext";
import { ProgressProvider } from "../../src/context/ProgressContext";

function renderRoute(path: string) {
  return render(
    <LocaleProvider>
      <ThemeProvider>
        <ProgressProvider>
          <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <Routes>
              <Route path="/day/:day" element={<LessonPage />} />
              <Route path="/certificate" element={<CertificatePage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </MemoryRouter>
        </ProgressProvider>
      </ThemeProvider>
    </LocaleProvider>,
  );
}

describe("page smoke tests", () => {
  beforeAll(() => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
      null as unknown as CanvasRenderingContext2D,
    );
  });

  beforeEach(() => {
    localStorage.clear();
  });

  it("renders a lesson page", () => {
    renderRoute("/day/1");
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getAllByText(/မင်္ဂလာပါ/).length).toBeGreaterThan(0);
    expect(screen.getByText(/ဝေါဟာရများ/)).toBeTruthy();
  });

  it("renders the certificate page in locked state", () => {
    renderRoute("/certificate");
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByText(/ပိတ်ထားသည်/)).toBeTruthy();
  });

  it("renders the settings page", () => {
    renderRoute("/settings");
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByText(/အပြင်အဆင်/)).toBeTruthy();
    expect(screen.getByText(/ဘာသာစကား/)).toBeTruthy();
  });
});
