import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import App from "../../src/App";
import { LocaleProvider } from "../../src/context/LocaleContext";
import { ThemeProvider } from "../../src/context/ThemeContext";
import { ProgressProvider } from "../../src/context/ProgressContext";

describe("app smoke test", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("renders the bilingual dashboard without crashing", () => {
    render(
      <LocaleProvider>
        <ThemeProvider>
          <ProgressProvider>
            <App />
          </ProgressProvider>
        </ThemeProvider>
      </LocaleProvider>,
    );

    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByText("EN")).toBeTruthy();
    expect(screen.getAllByText(/နေ့ ၁/).length).toBeGreaterThan(0);
  });
});
