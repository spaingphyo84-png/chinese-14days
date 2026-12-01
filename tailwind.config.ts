import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        ink: "var(--text)",
        muted: "var(--text-muted)",
        line: "var(--border)",
        primary: "var(--primary)",
        "primary-fg": "var(--primary-foreground)",
        success: "var(--success)",
        warning: "var(--warning)",
        danger: "var(--danger)",
        focus: "var(--focus)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "Noto Sans Myanmar",
          "Noto Sans SC",
          "system-ui",
          "sans-serif",
        ],
        mm: ["Noto Sans Myanmar", "Inter", "sans-serif"],
        zh: ["Noto Sans SC", "Noto Sans Myanmar", "sans-serif"],
      },
      maxWidth: {
        content: "1024px",
        reading: "760px",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        pop: {
          "0%": { transform: "scale(0.96)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.25s ease-out",
        pop: "pop 0.2s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
