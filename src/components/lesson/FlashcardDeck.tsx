import { useEffect, useMemo, useState } from "react";
import { Check, RefreshCw, RotateCcw } from "lucide-react";
import type { Lesson } from "../../types";
import { useLocale } from "../../context/LocaleContext";
import { ProgressBar } from "../common/ProgressBar";
import { SpeakButton } from "./SpeakButton";
import { cn } from "../../lib/cn";

interface FlashcardDeckProps {
  lesson: Lesson;
  onReviewed: (vocabId: string) => void;
}

export function FlashcardDeck({ lesson, onReviewed }: FlashcardDeckProps) {
  const { dict, locale } = useLocale();
  const cards = useMemo(
    () =>
      lesson.flashcards
        .map((id) => lesson.vocabulary.find((item) => item.id === id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [lesson],
  );

  const [order, setOrder] = useState<string[]>(lesson.flashcards);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setOrder(lesson.flashcards);
    setIndex(0);
    setFlipped(false);
  }, [lesson]);

  const finished = index >= order.length;
  const currentId = order[index];
  const current = cards.find((card) => card.id === currentId);
  const total = cards.length;

  const advance = (review: boolean) => {
    if (!current) return;
    onReviewed(current.id);
    setFlipped(false);
    if (review) {
      setOrder((prev) => [...prev.filter((_, i) => i !== index), prev[index]]);
    } else {
      setIndex((value) => value + 1);
    }
  };

  const restart = () => {
    setOrder(lesson.flashcards);
    setIndex(0);
    setFlipped(false);
  };

  if (finished) {
    return (
      <div className="card flex flex-col items-center gap-3 p-8 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success">
          <Check className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="text-lg font-bold">{dict.lesson.deckDone}</h3>
        <p className="max-w-sm text-sm text-muted">
          {dict.lesson.deckDoneBody.replace("{total}", String(total))}
        </p>
        <button
          type="button"
          onClick={restart}
          className="mt-1 inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2 text-sm font-semibold hover:bg-surface-2"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          {dict.lesson.restartDeck}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 text-sm text-muted">
        <span>{dict.lesson.cardOf.replace("{current}", String(index + 1)).replace("{total}", String(total))}</span>
        <span>{index + 1}/{total}</span>
      </div>
      <ProgressBar value={index} max={total} label={dict.lesson.flashcards} />

      <div className="flip-card h-[280px] select-none sm:h-[300px]">
        <div className={cn("flip-card-inner", flipped && "is-flipped")}>
          <div
            role="button"
            tabIndex={0}
            onClick={() => setFlipped((value) => !value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setFlipped((value) => !value);
              }
            }}
            aria-pressed={flipped}
            aria-label={dict.lesson.flip}
            className="flip-face card flex cursor-pointer flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface to-surface-2 p-6 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
          >
            <span className="pill">{dict.lesson.tapToFlip}</span>
            {current && (
              <>
                <span className="font-zh text-6xl font-bold leading-tight" lang="zh-CN">
                  {current.hanzi}
                </span>
                <span className="text-lg font-semibold text-primary">{current.pinyin}</span>
                <SpeakButton text={current.hanzi} />
              </>
            )}
          </div>

          <div
            role="button"
            tabIndex={flipped ? 0 : -1}
            onClick={() => setFlipped((value) => !value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setFlipped((value) => !value);
              }
            }}
            aria-label={dict.lesson.flip}
            className="flip-face flip-back card flex cursor-pointer flex-col items-center justify-center gap-2 bg-surface p-6 text-center"
          >
            {current && (
              <>
                <span className="font-zh text-3xl font-bold" lang="zh-CN">
                  {current.hanzi}
                </span>
                <span className="text-sm font-medium text-primary">{current.pinyin}</span>
                <span
                  className="mt-1 text-xl font-bold"
                  lang={locale === "my" ? "my" : "en"}
                >
                  {current.meaning[locale]}
                </span>
                <span className="text-sm text-muted" lang={locale === "my" ? "en" : "my"}>
                  {locale === "my" ? current.meaning.en : current.meaning.my}
                </span>
                <span className="text-xs text-muted" lang="my">
                  {current.pronunciationMy}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => advance(true)}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-line bg-surface font-semibold hover:bg-surface-2"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          {dict.lesson.reviewAgain}
        </button>
        <button
          type="button"
          onClick={() => advance(false)}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-success font-semibold text-white hover:opacity-90"
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          {dict.lesson.knowIt}
        </button>
      </div>
    </div>
  );
}
