import { EXERCISES_1 } from './exercises-1';
import { EXERCISES_2 } from './exercises-2';
import type { Question } from '../lib/scoring';

export const QUESTIONS: Question[] = [...EXERCISES_1, ...EXERCISES_2];

export const QUESTION_MAP = new Map(QUESTIONS.map((q) => [q.id, q]));

export function getQuestion(id: string): Question | undefined {
  return QUESTION_MAP.get(id);
}

export function questionsByChapter(chapterId: string): Question[] {
  return QUESTIONS.filter((q) => q.chapterId === chapterId);
}

export function allTopics(): string[] {
  return [...new Set(QUESTIONS.map((q) => q.topic))].sort();
}

export function topicsForChapter(chapterId: string): string[] {
  return [...new Set(QUESTIONS.filter((q) => q.chapterId === chapterId).map((q) => q.topic))].sort();
}