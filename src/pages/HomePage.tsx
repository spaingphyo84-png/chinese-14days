import { Award, ArrowRight, Flame, Sparkles, Target } from "lucide-react";
import { Link } from "react-router-dom";
import { lessons } from "../data/lessons";
import { useLocale } from "../context/LocaleContext";
import { useProgress } from "../context/ProgressContext";
import { DayCard } from "../components/dashboard/DayCard";
import { ProgressRing } from "../components/common/ProgressRing";
import { ProgressBar } from "../components/common/ProgressBar";
import { TOTAL_DAYS } from "../lib/constants";

export function HomePage() {
  const { dict, locale, t } = useLocale();
  const { progress, isUnlocked } = useProgress();

  const completed = progress.completedDays.length;
  const allDone = completed >= TOTAL_DAYS;
  const nextDay =
    lessons.find((lesson) => !progress.completedDays.includes(lesson.day))?.day ?? 1;
  const continueDay = isUnlocked(nextDay) ? nextDay : 1;
  const hasProgress = completed > 0;
  const accuracy =
    progress.totalQuizAnswered > 0
      ? Math.round((progress.totalQuizCorrect / progress.totalQuizAnswered) * 100)
      : 0;

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 sm:p-10">
        <div
          className="pointer-events-none absolute -right-6 -top-10 select-none font-zh text-[9rem] font-bold leading-none text-primary/10 sm:text-[12rem]"
          aria-hidden="true"
        >
          学
        </div>
        <div className="relative max-w-2xl">
          <span className="pill mb-4">
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            {dict.tagline}
          </span>
          <h1
            className="text-3xl font-extrabold leading-tight sm:text-4xl"
            lang={locale === "my" ? "my" : "en"}
          >
            {dict.home.heroTitle}
          </h1>
          <p
            className="mt-3 max-w-xl text-muted"
            lang={locale === "my" ? "my" : "en"}
          >
            {dict.home.heroSubtitle}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            {allDone ? (
              <Link
                to="/certificate"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-base font-semibold text-primary-fg transition hover:opacity-90"
              >
                <Award className="h-5 w-5" aria-hidden="true" />
                {dict.home.viewCertificate}
              </Link>
            ) : (
              <Link
                to={`/day/${continueDay}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-base font-semibold text-primary-fg transition hover:opacity-90"
              >
                {hasProgress
                  ? t(dict.home.continue, { day: continueDay })
                  : dict.home.start}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            )}
            <div className="flex items-center gap-2 text-sm text-muted">
              <Flame className="h-5 w-5 text-warning" aria-hidden="true" />
              <span>
                {dict.home.streak}: <strong className="text-ink">{progress.streak.current}</strong>
              </span>
              <span className="text-line">|</span>
              <span>
                {dict.home.bestStreak}: <strong className="text-ink">{progress.streak.best}</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="card flex items-center gap-4 p-5">
          <ProgressRing
            value={completed}
            max={TOTAL_DAYS}
            size={92}
            stroke={9}
            label={t(dict.home.overallProgress, { done: completed })}
          >
            <span className="text-lg font-extrabold">{completed}</span>
            <span className="text-[10px] font-medium text-muted">/ {TOTAL_DAYS}</span>
          </ProgressRing>
          <div>
            <p className="label">{dict.home.overallProgress.replace("{done}", String(completed))}</p>
            <p className="mt-1 text-2xl font-extrabold">{completed} / {TOTAL_DAYS}</p>
            <ProgressBar className="mt-2 w-32" value={completed} max={TOTAL_DAYS} />
          </div>
        </div>

        <div className="card flex items-center gap-4 p-5">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-warning/15 text-warning">
            <Flame className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="label">{dict.home.streak}</p>
            <p className="mt-1 text-2xl font-extrabold">{progress.streak.current}</p>
            <p className="text-xs text-muted">
              {dict.home.bestStreak}: {progress.streak.best}
            </p>
          </div>
        </div>

        <div className="card flex items-center gap-4 p-5">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-success/15 text-success">
            <Target className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="label">{dict.quiz.passed}</p>
            <p className="mt-1 text-2xl font-extrabold">{accuracy}%</p>
            <p className="text-xs text-muted">
              {progress.totalQuizCorrect} / {progress.totalQuizAnswered}
            </p>
          </div>
        </div>
      </section>

      {allDone && (
        <section className="card flex flex-col items-start gap-3 border-success/40 bg-success/5 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold">{dict.home.allDone}</h2>
            <p className="text-sm text-muted">{dict.home.allDoneBody}</p>
          </div>
          <Link
            to="/certificate"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 font-semibold text-primary-fg hover:opacity-90"
          >
            <Award className="h-5 w-5" aria-hidden="true" />
            {dict.home.viewCertificate}
          </Link>
        </section>
      )}

      <section aria-labelledby="curriculum-heading">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 id="curriculum-heading" className="text-xl font-bold">
              {dict.nav.lessons}
            </h2>
            <p className="text-sm text-muted">
              {t(dict.home.overallProgress, { done: completed })}
            </p>
          </div>
          <span className="pill">{dict.home.minutes.replace("{minutes}", "15–20")}</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lessons.map((lesson) => (
            <DayCard key={lesson.day} lesson={lesson} />
          ))}
        </div>
      </section>
    </div>
  );
}
