import { Award, BookOpen, Home, Settings } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useLocale } from "../../context/LocaleContext";
import { cn } from "../../lib/cn";

const items = [
  { to: "/", label: "home" as const, Icon: Home, end: true },
  { to: "/day/1", label: "lessons" as const, Icon: BookOpen, end: false },
  { to: "/certificate", label: "certificate" as const, Icon: Award, end: false },
  { to: "/settings", label: "settings" as const, Icon: Settings, end: false },
];

export function MobileNav() {
  const { dict } = useLocale();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 backdrop-blur md:hidden"
      aria-label="Mobile"
    >
      <div className="mx-auto flex max-w-content items-stretch justify-around px-2 pb-[env(safe-area-inset-bottom)]">
        {items.map(({ to, label, Icon, end }) => (
          <NavLink
            key={label}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                "flex min-w-[64px] flex-1 flex-col items-center gap-0.5 px-2 py-2.5 text-[11px] font-medium transition",
                isActive ? "text-primary" : "text-muted hover:text-ink",
              )
            }
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span>{dict.nav[label]}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
