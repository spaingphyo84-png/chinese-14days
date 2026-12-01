import { useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Lock,
  Target,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { getLesson } from "../data/lessons";
import { useLocale } from "../context/LocaleContext";
import { useProgress } from "../context/ProgressContext";
import { LessonIcon } from "../components/common/LessonIcon";
import { VocabularyList } from "../components/lesson/VocabularyList";
import { GrammarCard } from "../components/lesson/GrammarCard";
import { FlashcardDeck } from "../components/lesson/FlashcardDeck";
import { Dialogue } from "../components/lesson/Dialogue";
import { Quiz } from "../components/lesson/Quiz";

export function LessonPage() {
  const { day: dayParam } = useParams();
  const day = Number(dayParam);
  const lesson = getLesson(day);
  const { dict, locale, t } = useLocale();
  const {
    isUnlocked,
    getDayStatus,
    getDay,
    markVisited,
    recordFlashcardSeen,
    recordQuizAttempt,
    completeLesson,
  } = useProgress();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [day]);

  useEffect(() => {
    if (lesson && isUnlocked(day)) markVisited(day);
  }, [lesson, day, isUnlocked, markVisited]);

  if (!lesson) {
    return (
      <div className="card mx-auto max-w-md p-8 text-center">
        <h1 className="text-xl font-bold">{dict.notFound.title}</h1>
        <p className="mt-2 text-sm text-muted">{dict.notFound.body}</p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-fg"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {dict.notFound.back}
        </Link>
      </div>
    );
  }

  if (!isUnlocked(day)) {
    return (
      <div className="card mx-auto max-w-md p-8 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-surface-2 text-muted">
          <Lock className="h-7 w-7" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-xl font-bold">{dict.home.locked}</h1>
        <p className="mt-2 text-sm text-muted">
          {dict.lesson.day.replace("{day}", String(day))} —{" "}
          {locale === "my"
            ? "ဤသင်ခန်းစာကို ဖွင့်ရန် ယခင်နေ့ကို အရင်ပြီးပါစေ။"
            : "Complete the previous day to unlock this lesson."}
        </p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-fg"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {dict.lesson.backToHome}
        </Link>
      </div>
    );
  }

  const status = getDayStatus(day);
  const dayProgress = getDay(day);
  const isComplete = status === "complete";
  const prevLesson = getLesson(day - 1);
  const nextLesson = getLesson(day + 1);
  const certificateReady = day === 14 && isComplete;

  return (
    <div className="space-y-8">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {dict.lesson.backToHome}
        </Link>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <LessonIcon name={lesson.icon} className="h-7 w-7" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                {t(dict.lesson.day, { day: lesson.day })} / 14
              </p>
              <h1
                className="mt-1 text-2xl font-extrabold leading-tight sm:text-3xl"
                lang={locale === "my" ? "my" : "en"}
              >
                {lesson.title[locale]}
              </h1>
              <p className="mt-1 text-muted" lang={locale === "my" ? "my" : "en"}>
                {lesson.subtitle[locale]}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="pill">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {t(dict.home.minutes, { minutes: lesson.estimatedMinutes })}
            </span>
            {dayProgress.bestQuizScore > 0 && (
              <span className="pill text-success">
                {t(dict.home.quizBest, { score: dayProgress.bestQuizScore })}
              </span>
            )}
            {isComplete && (
              <span className="pill border-success/40 bg-success/10 text-success">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {dict.lesson.completed}
              </span>
            )}
          </div>
        </div>
      </div>

      <section className="card flex items-start gap-3 border-primary/20 bg-primary/5 p-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Target className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-sm font-bold">{dict.lesson.objective}</h2>
          <p
            className="mt-0.5 text-sm text-muted"
            lang={locale === "my" ? "my" : "en"}
          >
            {lesson.objective[locale]}
          </p>
        </div>
      </section>

      <section aria-labelledby="vocabulary-heading">
        <h2 id="vocabulary-heading" className="mb-3 text-xl font-bold">
          {dict.lesson.vocabulary}
        </h2>
        <VocabularyList items={lesson.vocabulary} />
      </section>

      <section aria-labelledby="grammar-heading">
        <h2 id="grammar-heading" className="mb-3 text-xl font-bold">
          {dict.lesson.grammar}
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {lesson.grammar.map((note) => (
            <GrammarCard key={note.pattern} note={note} />
          ))}
        </div>
      </section>

      <section aria-labelledby="flashcards-heading">
        <h2 id="flashcards-heading" className="mb-3 text-xl font-bold">
          {dict.lesson.flashcards}
        </h2>
        <FlashcardDeck
          lesson={lesson}
          onReviewed={() => recordFlashcardSeen(day)}
        />
      </section>

      <section aria-labelledby="dialogue-heading">
        <h2 id="dialogue-heading" className="mb-3 text-xl font-bold">
          {dict.lesson.dialogue}
        </h2>
        <Dialogue lesson={lesson} />
      </section>

      <section aria-labelledby="quiz-heading">
        <h2 id="quiz-heading" className="mb-3 text-xl font-bold">
          {dict.lesson.quiz}
        </h2>
        <Quiz
          key={lesson.day}
          lesson={lesson}
          onComplete={(score) => recordQuizAttempt(day, score)}
        />
      </section>

      {isComplete && (
        <section className="card flex flex-col items-start gap-3 border-success/40 bg-success/5 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="inline-flex items-center gap-2 text-lg font-bold text-success">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              {dict.lesson.completed}
            </h2>
            <p className="text-sm text-muted">
              {certificateReady
                ? dict.home.allDoneBody
                : locale === "my"
                  ? "ဤနေ့ကို ပြီးစီးပါပြီ။ နောက်နေ့ကို ဆက်လုပ်ပါ။"
                  : "You finished today's lesson. Keep going!"}
            </p>
          </div>
          {certificateReady ? (
            <Link
              to="/certificate"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 font-semibold text-primary-fg hover:opacity-90"
            >
              <Award className="h-5 w-5" aria-hidden="true" />
              {dict.home.viewCertificate}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => completeLesson(day, dayProgress.bestQuizScore)}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-success px-5 font-semibold text-white hover:opacity-90"
            >
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              {dict.lesson.markComplete}
            </button>
          )}
        </section>
      )}

      {!isComplete && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => completeLesson(day, dayProgress.bestQuizScore)}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-surface px-5 font-semibold hover:bg-surface-2"
          >
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            {dict.lesson.markComplete}
          </button>
        </div>
      )}

      <nav className="flex items-center justify-between gap-3 border-t border-line pt-5">
        {prevLesson ? (
          <Link
            to={`/day/${prevLesson.day}`}
            className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-semibold hover:bg-surface-2"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {dict.lesson.prevDay}
          </Link>
        ) : (
          <span />
        )}
        {nextLesson && isUnlocked(nextLesson.day) ? (
          <Link
            to={`/day/${nextLesson.day}`}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-fg hover:opacity-90"
          >
            {dict.lesson.nextDay}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : (
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-semibold hover:bg-surface-2"
          >
            {dict.lesson.backToHome}
          </Link>
        )}
      </nav>
    </div>
  );
}
