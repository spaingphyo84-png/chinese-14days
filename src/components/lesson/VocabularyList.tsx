import type { VocabItem } from "../../types";
import { useLocale } from "../../context/LocaleContext";
import { SpeakButton } from "./SpeakButton";

export function VocabularyList({ items }: { items: VocabItem[] }) {
  const { locale } = useLocale();

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={item.id}
          className="card flex items-start gap-3 p-3.5 transition hover:border-primary/30"
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="font-zh text-2xl font-semibold leading-tight" lang="zh-CN">
                {item.hanzi}
              </span>
              <span className="text-sm font-medium text-primary">{item.pinyin}</span>
            </div>
            <p
              className="mt-1 text-sm font-medium"
              lang={locale === "my" ? "my" : "en"}
            >
              {item.meaning[locale]}
            </p>
            {locale === "my" ? (
              <p className="text-xs text-muted" lang="en">
                {item.meaning.en}
              </p>
            ) : (
              <p className="text-xs text-muted" lang="my">
                {item.meaning.my}
              </p>
            )}
            <p className="mt-1 text-xs text-muted">
              {locale === "my" ? "အသံထွက်" : "Pronunciation"}:{" "}
              <span lang="my">{item.pronunciationMy}</span>
            </p>
          </div>
          <SpeakButton text={item.hanzi} />
        </li>
      ))}
    </ul>
  );
}
