import type {
  Bilingual,
  DialogueLine,
  GrammarNote,
  QuizQuestion,
  VocabItem,
} from "../../types";

export const bi = (my: string, en: string): Bilingual => ({ my, en });

export const v = (
  id: string,
  hanzi: string,
  pinyin: string,
  meaningMy: string,
  pronunciationMy: string,
  meaningEn: string,
  partOfSpeech?: string,
): VocabItem => ({
  id,
  hanzi,
  pinyin,
  meaning: { my: meaningMy, en: meaningEn },
  pronunciationMy,
  partOfSpeech,
});

export const line = (
  speakerMy: string,
  speakerEn: string,
  hanzi: string,
  pinyin: string,
  meaningMy: string,
  meaningEn: string,
): DialogueLine => ({
  speaker: { my: speakerMy, en: speakerEn },
  hanzi,
  pinyin,
  meaning: { my: meaningMy, en: meaningEn },
});

export const grammar = (
  titleMy: string,
  titleEn: string,
  explanationMy: string,
  explanationEn: string,
  pattern: string,
  examples: Array<{
    hanzi: string;
    pinyin: string;
    my: string;
    en: string;
  }>,
): GrammarNote => ({
  title: { my: titleMy, en: titleEn },
  explanation: { my: explanationMy, en: explanationEn },
  pattern,
  examples: examples.map((ex) => ({
    hanzi: ex.hanzi,
    pinyin: ex.pinyin,
    meaning: { my: ex.my, en: ex.en },
  })),
});

export interface Choice {
  id: string;
  label: string;
}

export const c = (id: string, label: string): Choice => ({ id, label });

export function mc(
  id: string,
  prompt: Bilingual,
  choices: Choice[],
  correctChoiceId: string,
  explanation?: Bilingual,
): QuizQuestion {
  return {
    id,
    type: "multiple-choice",
    prompt,
    choices,
    correctChoiceId,
    explanation,
  };
}

export function match(
  id: string,
  prompt: Bilingual,
  choices: Choice[],
  correctChoiceId: string,
  explanation?: Bilingual,
): QuizQuestion {
  return {
    id,
    type: "match-meaning",
    prompt,
    choices,
    correctChoiceId,
    explanation,
  };
}

export function listen(
  id: string,
  audioText: string,
  prompt: Bilingual,
  choices: Choice[],
  correctChoiceId: string,
  explanation?: Bilingual,
): QuizQuestion {
  return {
    id,
    type: "listen-select",
    prompt,
    audioText,
    choices,
    correctChoiceId,
    explanation,
  };
}

export const listenPrompt = bi(
  "နားထောင်ပြီး အဓိပ္ပာယ်ရွေးပါ",
  "Listen and choose the meaning",
);
