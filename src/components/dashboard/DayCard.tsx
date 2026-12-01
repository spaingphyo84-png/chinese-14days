import { CheckCircle2, ChevronRight, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import type { Lesson } from "../../types";
import { useLocale } from "../../context/LocaleContext";
import { useProgress } from "../../context/ProgressContext";
import { LessonIcon } from "../common/LessonIcon";
import { cn } from "../../lib/cn";

export function DayCard({ lesson }: { lesson: Lesson }) {
  const { dict, locale, t } = useLocale();
  const { getDayStatus, getDay } = useProgress();
  const status = getDayStatus(lesson.day);
  const dayProgress = getDay(lesson.day);
  const locked = status === "locked";

  const inner = (
    <div
      className={cn(
        "group relative flex h-full flex-col gap-3 rounded-2xl border p-4 transition",
        locked
          ? "cursor-not-allowed border-line bg-surface-2/60 opacity-70"
          : "border-line bg-surface hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl",
            status === "complete"
              ? "bg-success/15 text-success"
              : locked
                ? "bg-surface-2 text-muted"
                : "bg-primary/10 text-primary",
          )}
        >
          <LessonIcon name={lesson.icon} className="h-5 w-5" />
        </span>
        <span className="pill">
          {t(dict.lesson.day, { day: lesson.day })}
        </span>
      </div>

      <div className="min-w-0">
        <h3
          className="line-clamp-1 font-bold"
          lang={locale === "my" ? "my" : "en"}
        >
          {lesson.title[locale]}
        </h3>
        <p
          className="mt-0.5 line-clamp-2 text-sm text-muted"
          lang={locale === "my" ? "my" : "en"}
        >
          {lesson.subtitle[locale]}
        </p>
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2 text-xs text-muted">
        <span className="pill">{t(dict.home.minutes, { minutes: lesson.estimatedMinutes })}</span>
        {dayProgress.bestQuizScore > 0 && (
          <span className="pill text-success">
            {t(dict.home.quizBest, { score: dayProgress.bestQuizScore })}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-line pt-3 text-xs font-medium">
        {locked ? (
          <span className="inline-flex items-center gap-1.5 text-muted">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            {dict.home.locked}
          </span>
        ) : status === "complete" ? (
          <span className="inline-flex items-center gap-1.5 text-success">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {dict.home.complete}
          </span>
        ) : (
          <span className="text-muted">
            {status === "in-progress" ? dict.home.inProgress : dict.home.available}
          </span>
        )}
        {!locked && (
          <ChevronRight
            className="h-4 w-4 text-muted transition group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );

  if (locked) {
    return (
      <div aria-label={`${lesson.title[locale]} — ${dict.home.locked}`} title={dict.home.locked}>
        {inner}
      </div>
    );
  }

  return (
    <Link to={`/day/${lesson.day}`} className="block h-full focus-ring rounded-2xl">
      {inner}
    </Link>
  );
}
