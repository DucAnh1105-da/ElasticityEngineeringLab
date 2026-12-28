import type { Lesson } from './types';
import { LESSONS_A } from './lessons-a';
import { LESSONS_B } from './lessons-b';
import { LESSONS_C } from './lessons-c';

export const LESSONS: Lesson[] = [...LESSONS_A, ...LESSONS_B, ...LESSONS_C];

export const LESSON_MAP = new Map(LESSONS.map((lesson) => [lesson.id, lesson]));

export function getLesson(id: string): Lesson | undefined {
  return LESSON_MAP.get(id);
}

export function getLessonForExercise(exerciseId: string): Lesson | undefined {
  return LESSONS.find((l) => l.exerciseIds.includes(exerciseId));
}

export function getLessonsByChapter(chapterId: string): Lesson[] {
  return LESSONS.filter((lesson) => lesson.chapterId === chapterId);
}

export function getAllLessonIds(): string[] {
  return LESSONS.map((lesson) => lesson.id);
}