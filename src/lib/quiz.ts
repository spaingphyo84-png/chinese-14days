import { QUIZ_LENGTH, QUIZ_PASS_SCORE } from "./constants";
import type { QuizQuestion } from "../types";

export function scoreQuiz(
  answers: Record<string, string>,
  questions: QuizQuestion[],
): number {
  return questions.reduce(
    (total, q) => (answers[q.id] === q.correctChoiceId ? total + 1 : total),
    0,
  );
}

export function isQuizPassed(score: number): boolean {
  return score >= QUIZ_PASS_SCORE;
}

export function isQuizComplete(
  answers: Record<string, string>,
  questions: QuizQuestion[],
): boolean {
  return questions.every((q) => Boolean(answers[q.id]));
}

export function quizPercent(score: number): number {
  return Math.round((score / QUIZ_LENGTH) * 100);
}

export function shuffle<T>(items: T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function shuffleChoices(
  question: QuizQuestion,
  rng: () => number = Math.random,
): QuizQuestion {
  return { ...question, choices: shuffle(question.choices, rng) };
}
