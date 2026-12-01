import type { GrammarNote } from "../../types";
import { useLocale } from "../../context/LocaleContext";
import { SpeakButton } from "./SpeakButton";

export function GrammarCard({ note }: { note: GrammarNote }) {
  const { locale } = useLocale();

  return (
    <div className="card space-y-3 p-4 sm:p-5">
      <div>
        <h3 className="font-bold" lang={locale === "my" ? "my" : "en"}>
          {note.title[locale]}
        </h3>
        <p
          className="mt-1 text-sm leading-relaxed text-muted"
          lang={locale === "my" ? "my" : "en"}
        >
          {note.explanation[locale]}
        </p>
      </div>
      <div className="rounded-xl border border-primary/20 bg-primary/5 px-3 py-2 font-mono text-sm font-semibold text-primary">
        {note.pattern}
      </div>
      <ul className="space-y-2">
        {note.examples.map((example) => (
          <li
            key={`${example.hanzi}-${example.pinyin}`}
            className="flex items-start gap-3 rounded-xl bg-surface-2/60 p-3"
          >
            <div className="min-w-0 flex-1">
              <p className="font-zh text-lg font-semibold" lang="zh-CN">
                {example.hanzi}
              </p>
              <p className="text-xs font-medium text-primary">{example.pinyin}</p>
              <p
                className="mt-0.5 text-sm text-muted"
                lang={locale === "my" ? "my" : "en"}
              >
                {example.meaning[locale]}
              </p>
            </div>
            <SpeakButton text={example.hanzi} compact />
          </li>
        ))}
      </ul>
    </div>
  );
}
