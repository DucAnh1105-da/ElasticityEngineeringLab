import type { Question } from '../lib/scoring';

export type FigureType = 'cantilever' | 'plate' | 'mesh' | 'mohr' | 'cube';

export type Block =
  | { t: 'p'; x: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'math'; tex: string; display?: boolean; caption?: string }
  | { t: 'callout'; tone: 'info' | 'warn' | 'key'; title: string; x: string }
  | { t: 'example'; title: string; problem: string; solution: Block[]; result?: string }
  | { t: 'figure'; type: FigureType; props: Record<string, unknown>; caption: string }
  | { t: 'exids'; ids: string[] }
  | { t: 'formulaIds'; ids: string[] };

export interface Reference {
  author: string;
  title: string;
  year: number;
  locator?: string;
  url?: string;
  kind: 'hcmut' | 'textbook' | 'supplementary';
}

export interface Formula {
  id: string;
  name: string;
  nameEn: string;
  tex: string;
  conditions: string;
  chapterId: string;
  note?: string;
}

export interface Lesson {
  id: string;
  chapterId: string;
  title: string;
  titleEn: string;
  summary: string;
  minutes: number;
  objectives: string[];
  prerequisites: string[];
  content: Block[];
  formulaIds: string[];
  exerciseIds: string[];
  references: Reference[];
  keyTakeaways: string[];
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  titleEn: string;
  summary: string;
  lessons: string[];
  prerequisites: string[];
  keyFormulaIds: string[];
  commonMistakes: string[];
  goals: string[];
}

export interface LessonLink {
  lesson: Lesson;
  chapter: Chapter;
  questions: Question[];
}