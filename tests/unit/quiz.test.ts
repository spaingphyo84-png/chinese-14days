import { describe, expect, it } from "vitest";
import {
  isQuizComplete,
  isQuizPassed,
  quizPercent,
  scoreQuiz,
  shuffle,
  shuffleChoices,
} from "../../src/lib/quiz";
import type { QuizQuestion } from "../../src/types";

const questions: QuizQuestion[] = [
  {
    id: "q1",
    type: "multiple-choice",
    prompt: { my: "", en: "" },
    choices: [
      { id: "a", label: "A" },
      { id: "b", label: "B" },
    ],
    correctChoiceId: "a",
  },
  {
    id: "q2",
    type: "multiple-choice",
    prompt: { my: "", en: "" },
    choices: [
      { id: "a", label: "A" },
      { id: "b", label: "B" },
    ],
    correctChoiceId: "b",
  },
];

describe("quiz logic", () => {
  it("scores correct answers", () => {
    expect(scoreQuiz({ q1: "a", q2: "b" }, questions)).toBe(2);
    expect(scoreQuiz({ q1: "b", q2: "b" }, questions)).toBe(1);
    expect(scoreQuiz({}, questions)).toBe(0);
  });

  it("requires 4 of 5 to pass", () => {
    expect(isQuizPassed(3)).toBe(false);
    expect(isQuizPassed(4)).toBe(true);
    expect(isQuizPassed(5)).toBe(true);
  });

  it("detects completion only when all questions are answered", () => {
    expect(isQuizComplete({ q1: "a" }, questions)).toBe(false);
    expect(isQuizComplete({ q1: "a", q2: "b" }, questions)).toBe(true);
  });

  it("computes percentages", () => {
    expect(quizPercent(0)).toBe(0);
    expect(quizPercent(3)).toBe(60);
    expect(quizPercent(5)).toBe(100);
  });

  it("shuffles deterministically with an injected RNG", () => {
    const items = [1, 2, 3, 4, 5];
    const shuffled = shuffle(items, () => 0.42);
    expect(shuffled).toHaveLength(items.length);
    expect([...shuffled].sort()).toEqual(items);
    expect(items).toEqual([1, 2, 3, 4, 5]);
  });

  it("preserves the correct answer when shuffling choices", () => {
    const result = shuffleChoices(questions[0], () => 0.1);
    expect(result.correctChoiceId).toBe("a");
    expect(result.choices).toHaveLength(2);
  });
});
