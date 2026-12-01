import { describe, expect, it } from "vitest";
import { getLesson, lessons, validateCurriculum } from "../../src/data/lessons";

describe("curriculum data", () => {
  it("contains all 14 days with no validation errors", () => {
    expect(lessons).toHaveLength(14);
    expect(validateCurriculum(lessons)).toEqual([]);
  });

  it("has a lesson for every day", () => {
    for (let day = 1; day <= 14; day += 1) {
      expect(getLesson(day)?.day).toBe(day);
    }
    expect(getLesson(15)).toBeUndefined();
  });

  it("has five questions per day with valid correct answers", () => {
    for (const lesson of lessons) {
      expect(lesson.quiz).toHaveLength(5);
      for (const question of lesson.quiz) {
        expect(
          question.choices.some(
            (choice) => choice.id === question.correctChoiceId,
          ),
        ).toBe(true);
        expect(question.prompt.my.length).toBeGreaterThan(0);
        expect(question.prompt.en.length).toBeGreaterThan(0);
      }
    }
  });

  it("has bilingual vocabulary with Myanmar pronunciation", () => {
    for (const lesson of lessons) {
      expect(lesson.vocabulary.length).toBeGreaterThanOrEqual(8);
      for (const item of lesson.vocabulary) {
        expect(item.hanzi.length).toBeGreaterThan(0);
        expect(item.pinyin.length).toBeGreaterThan(0);
        expect(item.pronunciationMy.length).toBeGreaterThan(0);
        expect(item.meaning.my.length).toBeGreaterThan(0);
        expect(item.meaning.en.length).toBeGreaterThan(0);
      }
    }
  });

  it("references only known vocabulary in flashcard decks", () => {
    for (const lesson of lessons) {
      const ids = new Set(lesson.vocabulary.map((item) => item.id));
      for (const id of lesson.flashcards) {
        expect(ids.has(id)).toBe(true);
      }
    }
  });

  it("flags broken fixtures in the validator", () => {
    const broken = [
      {
        ...lessons[0],
        quiz: lessons[0].quiz.slice(0, 4),
        flashcards: ["does-not-exist"],
        title: { my: "", en: "" },
      },
      ...lessons.slice(1),
    ];
    const errors = validateCurriculum(broken as typeof lessons);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors.some((error) => error.includes("exactly 5 quiz"))).toBe(true);
    expect(errors.some((error) => error.includes("unknown"))).toBe(true);
  });
});
