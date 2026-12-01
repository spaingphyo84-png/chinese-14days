import type { Lesson } from "../../types";
import { day01 } from "./day01";
import { day02 } from "./day02";
import { day03 } from "./day03";
import { day04 } from "./day04";
import { day05 } from "./day05";
import { day06 } from "./day06";
import { day07 } from "./day07";
import { day08 } from "./day08";
import { day09 } from "./day09";
import { day10 } from "./day10";
import { day11 } from "./day11";
import { day12 } from "./day12";
import { day13 } from "./day13";
import { day14 } from "./day14";

export const lessons: Lesson[] = [
  day01,
  day02,
  day03,
  day04,
  day05,
  day06,
  day07,
  day08,
  day09,
  day10,
  day11,
  day12,
  day13,
  day14,
];

export function getLesson(day: number): Lesson | undefined {
  return lessons.find((lesson) => lesson.day === day);
}

export function validateCurriculum(items: Lesson[] = lessons): string[] {
  const errors: string[] = [];
  const seenDays = new Set<number>();

  if (items.length !== 14) {
    errors.push(`Expected 14 lessons, found ${items.length}`);
  }

  for (const lesson of items) {
    if (seenDays.has(lesson.day)) {
      errors.push(`Duplicate day ${lesson.day}`);
    }
    seenDays.add(lesson.day);

    if (lesson.day < 1 || lesson.day > 14) {
      errors.push(`Day out of range: ${lesson.day}`);
    }
    if (!lesson.title.my || !lesson.title.en) {
      errors.push(`Day ${lesson.day}: missing title translation`);
    }
    if (lesson.vocabulary.length < 8) {
      errors.push(`Day ${lesson.day}: expected at least 8 vocabulary items`);
    }
    if (lesson.quiz.length !== 5) {
      errors.push(
        `Day ${lesson.day}: expected exactly 5 quiz questions, found ${lesson.quiz.length}`,
      );
    }

    const vocabIds = new Set(lesson.vocabulary.map((item) => item.id));
    if (vocabIds.size !== lesson.vocabulary.length) {
      errors.push(`Day ${lesson.day}: duplicate vocabulary ids`);
    }
    for (const id of lesson.flashcards) {
      if (!vocabIds.has(id)) {
        errors.push(`Day ${lesson.day}: flashcard references unknown ${id}`);
      }
    }

    for (const item of lesson.vocabulary) {
      if (!item.hanzi || !item.pinyin || !item.pronunciationMy) {
        errors.push(`Day ${lesson.day}: incomplete vocabulary ${item.id}`);
      }
      if (!item.meaning.my || !item.meaning.en) {
        errors.push(`Day ${lesson.day}: missing meaning for ${item.id}`);
      }
    }

    for (const question of lesson.quiz) {
      if (!question.choices.some((choice) => choice.id === question.correctChoiceId)) {
        errors.push(
          `Day ${lesson.day}: correct answer ${question.correctChoiceId} missing in ${question.id}`,
        );
      }
      if (new Set(question.choices.map((choice) => choice.id)).size !== question.choices.length) {
        errors.push(`Day ${lesson.day}: duplicate choice ids in ${question.id}`);
      }
      if (!question.prompt.my || !question.prompt.en) {
        errors.push(`Day ${lesson.day}: missing quiz prompt translation in ${question.id}`);
      }
    }

    for (const note of lesson.grammar) {
      if (!note.explanation.my || !note.explanation.en) {
        errors.push(`Day ${lesson.day}: grammar note missing explanation`);
      }
    }
  }

  for (let day = 1; day <= 14; day += 1) {
    if (!seenDays.has(day)) errors.push(`Missing lesson for day ${day}`);
  }

  return errors;
}
