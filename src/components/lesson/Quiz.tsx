import { useEffect, useMemo, useState } from "react";
import { Check, ChevronRight, RotateCcw, Volume2, X } from "lucide-react";
import type { Lesson } from "../../types";
import { useLocale } from "../../context/LocaleContext";
import { ProgressBar } from "../common/ProgressBar";
import { isQuizPassed, scoreQuiz, shuffleChoices } from "../../lib/quiz";
import { isSpeechSupported, speak } from "../../lib/speech";
import { cn } from "../../lib/cn";

interface QuizProps {
  lesson: Lesson;
  onComplete: (score: number) => void;
}

export function Quiz({ lesson, onComplete }: QuizProps) {
  const { dict, locale, t } = useLocale();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setAnswers({});
    setIndex(0);
    setFinished(false);
    setAttempt(0);
  }, [lesson]);

  const question = lesson.quiz[index];
  const shuffled = useMemo(
    () => (question ? shuffleChoices(question) : undefined),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [attempt, lesson.day, index],
  );

  if (!question || !shuffled) return null;

  const selected = answers[question.id];
  const answered = Boolean(selected);
  const isCorrect = selected === question.correctChoiceId;

  const select = (choiceId: string) => {
    if (answered) return;
    setAnswers((prev) => ({ ...prev, [question.id]: choiceId }));
  };

  const next = () => {
    if (index < lesson.quiz.length - 1) {
      setIndex((value) => value + 1);
      return;
    }
    const score = scoreQuiz(answers, lesson.quiz);
    setFinished(true);
    onComplete(score);
  };

  const retry = () => {
    setAnswers({});
    setIndex(0);
    setFinished(false);
    setAttempt((value) => value + 1);
  };

  if (finished) {
    const score = scoreQuiz(answers, lesson.quiz);
    const passed = isQuizPassed(score);
    return (
      <div className="card flex flex-col items-center gap-4 p-8 text-center">
        <span
          className={cn(
            "flex h-16 w-16 items-center justify-center rounded-full",
            passed ? "bg-success/15 text-success" : "bg-warning/15 text-warning",
          )}
        >
          {passed ? (
            <Check className="h-8 w-8" aria-hidden="true" />
          ) : (
            <RotateCcw className="h-7 w-7" aria-hidden="true" />
          )}
        </span>
        <div>
          <h3 className="text-xl font-bold">{t(dict.quiz.score, { score })}</h3>
          <p className={cn("mt-1 text-sm font-semibold", passed ? "text-success" : "text-warning")}>
            {passed ? dict.quiz.passed : dict.quiz.notPassed}
          </p>
        </div>
        <div className="w-full max-w-xs">
          <ProgressBar value={score} max={5} label={dict.quiz.score.replace("{score}", String(score))} />
        </div>
        <button
          type="button"
          onClick={retry}
          className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-semibold hover:bg-surface-2"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          {dict.quiz.retry}
        </button>
      </div>
    );
  }

  return (
    <div className="card space-y-4 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 text-sm text-muted">
        <span>{t(dict.quiz.question, { current: index + 1, total: lesson.quiz.length })}</span>
        <span className="pill">{question.type === "listen-select" ? "🎧" : "✍️"}</span>
      </div>
      <ProgressBar value={index} max={lesson.quiz.length} />

      <div>
        <h3
          className="text-base font-semibold"
          lang={locale === "my" ? "my" : "en"}
        >
          {question.prompt[locale]}
        </h3>

        {question.type === "listen-select" && question.audioText && (
          <div className="mt-3 flex items-center gap-3 rounded-xl border border-line bg-surface-2/60 p-3">
            <button
              type="button"
              disabled={!isSpeechSupported()}
              onClick={() => speak(question.audioText ?? "")}
              aria-label={dict.lesson.play}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-fg hover:opacity-90 disabled:opacity-40"
            >
              <Volume2 className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="text-sm text-muted">
              {dict.lesson.play} · {dict.lesson.listening}
            </span>
          </div>
        )}
      </div>

      <div role="radiogroup" aria-label={question.prompt[locale]} className="space-y-2">
        {shuffled.choices.map((choice) => {
          const chosen = selected === choice.id;
          const correctChoice = choice.id === question.correctChoiceId;
          const showCorrect = answered && correctChoice;
          const showWrong = answered && chosen && !correctChoice;
          return (
            <button
              key={choice.id}
              type="button"
              role="radio"
              aria-checked={chosen}
              disabled={answered}
              onClick={() => select(choice.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl border p-3 text-left text-sm font-medium transition",
                !answered && "border-line bg-surface hover:border-primary/40 hover:bg-surface-2/60",
                showCorrect && "border-success bg-success/10 text-ink",
                showWrong && "border-danger bg-danger/10 text-ink",
                answered && !showCorrect && !showWrong && "border-line bg-surface opacity-60",
              )}
            >
              <span
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold",
                  showCorrect && "border-success bg-success text-white",
                  showWrong && "border-danger bg-danger text-white",
                  !answered && "border-line text-muted",
                  answered && !showCorrect && !showWrong && "border-line text-muted",
                )}
              >
                {showCorrect ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : showWrong ? (
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  choice.id.toUpperCase()
                )}
              </span>
              <span className="min-w-0">{choice.label}</span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="min-h-[1.5rem]">
        {answered && (
          <div
            className={cn(
              "rounded-xl border p-3 text-sm",
              isCorrect
                ? "border-success/40 bg-success/10"
                : "border-danger/40 bg-danger/10",
            )}
          >
            <p className="font-semibold">
              {isCorrect ? dict.quiz.correct : dict.quiz.wrong}
            </p>
            {question.explanation && (
              <p className="mt-1 text-muted" lang={locale === "my" ? "my" : "en"}>
                {question.explanation[locale]}
              </p>
            )}
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={next}
        disabled={!answered}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 font-semibold text-primary-fg transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {index === lesson.quiz.length - 1 ? dict.quiz.finish : dict.quiz.next}
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
