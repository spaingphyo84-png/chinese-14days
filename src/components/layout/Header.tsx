import { Flame } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useLocale } from "../../context/LocaleContext";
import { useProgress } from "../../context/ProgressContext";
import { ThemeToggle } from "../common/ThemeToggle";
import { LanguageToggle } from "../common/LanguageToggle";
import { cn } from "../../lib/cn";

const navItems = [
  { to: "/", key: "home" as const, end: true },
  { to: "/day/1", key: "lessons" as const, end: false },
  { to: "/certificate", key: "certificate" as const, end: false },
  { to: "/settings", key: "settings" as const, end: false },
];

export function Header() {
  const { dict } = useLocale();
  const { progress } = useProgress();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-content items-center gap-3 px-4 sm:px-6">
        <NavLink to="/" className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-lg font-bold text-primary-fg">
            中
          </span>
          <span className="hidden min-w-0 flex-col leading-tight sm:flex">
            <span className="truncate text-sm font-bold">{dict.appName}</span>
            <span className="truncate text-xs text-muted">{dict.tagline}</span>
          </span>
        </NavLink>

        <nav className="ml-4 hidden items-center gap-1 md:flex" aria-label="Main">
          {navItems.map((item) => (
            <NavLink
              key={item.key}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition",
                  isActive
                    ? "bg-surface-2 text-ink"
                    : "text-muted hover:bg-surface-2 hover:text-ink",
                )
              }
            >
              {dict.nav[item.key]}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <span
            className="hidden items-center gap-1 rounded-full border border-line bg-surface px-2.5 py-1.5 text-sm font-semibold sm:inline-flex"
            title={dict.home.streak}
          >
            <Flame className="h-4 w-4 text-warning" aria-hidden="true" />
            {progress.streak.current}
          </span>
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
