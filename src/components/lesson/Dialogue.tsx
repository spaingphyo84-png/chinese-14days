import { useState } from "react";
import { Eye, EyeOff, Play, Square } from "lucide-react";
import type { Lesson } from "../../types";
import { useLocale } from "../../context/LocaleContext";
import { useSpeech } from "../../hooks/useSpeech";
import { SpeakButton } from "./SpeakButton";
import { cn } from "../../lib/cn";

export function Dialogue({ lesson }: { lesson: Lesson }) {
  const { dict, locale } = useLocale();
  const { supported, speaking, activeText, activeLine, playLines, stop } =
    useSpeech();
  const [hideMyanmar, setHideMyanmar] = useState(false);

  const texts = lesson.dialogue.lines.map((line) => line.hanzi);

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line p-4">
        <div>
          <h3 className="font-bold" lang={locale === "my" ? "my" : "en"}>
            {lesson.dialogue.title[locale]}
          </h3>
          <p className="text-sm text-muted" lang={locale === "my" ? "my" : "en"}>
            {lesson.dialogue.setting[locale]}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => (speaking ? stop() : playLines(texts))}
            disabled={!supported}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-semibold text-primary-fg transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {speaking ? (
              <Square className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {speaking ? dict.lesson.stop : dict.lesson.playAll}
          </button>
          <button
            type="button"
            onClick={() => setHideMyanmar((value) => !value)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line px-3 text-xs font-semibold hover:bg-surface-2"
          >
            {hideMyanmar ? (
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {hideMyanmar ? dict.lesson.showMyanmar : dict.lesson.hideMyanmar}
          </button>
        </div>
      </div>

      <ul className="divide-y divide-line">
        {lesson.dialogue.lines.map((line, index) => {
          const highlighted =
            activeLine === index ||
            (activeLine === null && activeText === line.hanzi);
          return (
            <li
              key={`${line.hanzi}-${index}`}
              className={cn(
                "flex items-start gap-3 p-4 transition",
                highlighted && "bg-primary/5",
              )}
            >
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-2 text-sm font-bold text-muted">
                {line.speaker[locale].slice(0, 1)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-muted" lang={locale === "my" ? "my" : "en"}>
                  {line.speaker[locale]}
                </p>
                <p className="font-zh text-xl font-semibold" lang="zh-CN">
                  {line.hanzi}
                </p>
                <p className="text-sm font-medium text-primary">{line.pinyin}</p>
                <p className="mt-0.5 text-sm" lang={locale === "my" ? "my" : "en"}>
                  {line.meaning[locale]}
                </p>
                {!hideMyanmar && locale === "en" && (
                  <p className="text-xs text-muted" lang="my">
                    {line.meaning.my}
                  </p>
                )}
                {!hideMyanmar && locale === "my" && (
                  <p className="text-xs text-muted" lang="en">
                    {line.meaning.en}
                  </p>
                )}
                {hideMyanmar && locale === "my" && (
                  <p className="text-xs text-muted" lang="en">
                    {line.meaning.en}
                  </p>
                )}
              </div>
              <SpeakButton text={line.hanzi} compact />
            </li>
          );
        })}
      </ul>
      {!supported && (
        <p className="border-t border-line bg-surface-2/60 px-4 py-2 text-xs text-muted">
          Audio playback is not supported in this browser.
        </p>
      )}
    </div>
  );
}
