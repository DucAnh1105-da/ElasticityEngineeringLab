import type { Difficulty, QuestionType } from './scoring';

export type AttemptMode = 'practice' | 'exam';

export interface AttemptRecord {
  id: string;
  questionId: string;
  chapterId: string;
  topic: string;
  type: QuestionType;
  difficulty: Difficulty;
  correct: boolean;
  score: number;
  maxScore: number;
  mode: AttemptMode;
  examId?: string;
  userAnswer: string;
  timestamp: number;
}

export interface ExamAnswer {
  questionId: string;
  userAnswer: string;
  correct: boolean;
  score: number;
  maxScore: number;
  selectedIndex?: number;
}

export type ExamMode = 'midterm' | 'final' | 'chapter' | 'topic' | 'random';

export interface ExamRecord {
  id: string;
  mode: ExamMode;
  title: string;
  questionIds: string[];
  answers: ExamAnswer[];
  score: number;
  maxScore: number;
  startedAt: number;
  submittedAt: number;
  durationSec: number;
}

export type FlashcardStatus = 'new' | 'learning' | 'known';

export interface FlashcardState {
  status: FlashcardStatus;
  due: string | null;
  lastReviewed: string | null;
}

export interface ActivityItem {
  id: string;
  type: string;
  label: string;
  timestamp: number;
}

export interface AppState {
  version: 1;
  settings: {
    theme: 'light' | 'dark';
  };
  bookmarks: string[];
  notes: Record<string, string>;
  completedLessons: Record<string, string>;
  attempts: AttemptRecord[];
  exams: ExamRecord[];
  flashcards: Record<string, FlashcardState>;
  activity: ActivityItem[];
}

export const STORAGE_KEY = 'mechanics-elasticity-state-v1';

function newId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function defaultState(): AppState {
  return {
    version: 1,
    settings: { theme: 'light' },
    bookmarks: [],
    notes: {},
    completedLessons: {},
    attempts: [],
    exams: [],
    flashcards: {},
    activity: [],
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

const ACTIVITY_TYPES = new Set<string>([
  'lesson',
  'attempt',
  'exam',
  'note',
  'flashcard',
  'import',
  'reset',
]);

function safeStorage(): Storage | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    const probe = '__mech_probe__';
    localStorage.setItem(probe, '1');
    localStorage.removeItem(probe);
    return localStorage;
  } catch {
    return null;
  }
}

function sanitizeAttempts(value: unknown): AttemptRecord[] {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 1000).filter((item): item is AttemptRecord => {
    if (!isRecord(item)) return false;
    return (
      typeof item.id === 'string' &&
      typeof item.questionId === 'string' &&
      typeof item.topic === 'string' &&
      typeof item.correct === 'boolean' &&
      typeof item.score === 'number' &&
      typeof item.maxScore === 'number' &&
      typeof item.timestamp === 'number'
    );
  });
}

function sanitizeExams(value: unknown): ExamRecord[] {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 100).filter((item): item is ExamRecord => {
    if (!isRecord(item)) return false;
    return (
      typeof item.id === 'string' &&
      typeof item.mode === 'string' &&
      typeof item.score === 'number' &&
      typeof item.maxScore === 'number' &&
      Array.isArray(item.answers)
    );
  });
}

function sanitizeFlashcards(value: unknown): Record<string, FlashcardState> {
  if (!isRecord(value)) return {};
  const out: Record<string, FlashcardState> = {};
  for (const [id, raw] of Object.entries(value)) {
    if (!isRecord(raw)) continue;
    const status = raw.status;
    if (status !== 'new' && status !== 'learning' && status !== 'known') continue;
    out[id] = {
      status,
      due: typeof raw.due === 'string' ? raw.due : null,
      lastReviewed: typeof raw.lastReviewed === 'string' ? raw.lastReviewed : null,
    };
  }
  return out;
}

export function sanitizeState(value: unknown): AppState {
  const base = defaultState();
  if (!isRecord(value)) return base;
  const settings = isRecord(value.settings) ? value.settings : {};
  return {
    version: 1,
    settings: { theme: settings.theme === 'dark' ? 'dark' : 'light' },
    bookmarks: Array.isArray(value.bookmarks)
      ? [...new Set(value.bookmarks.filter((item): item is string => typeof item === 'string'))]
      : [],
    notes: isRecord(value.notes)
          ? (Object.fromEntries(
              Object.entries(value.notes)
                .filter(([, text]) => typeof text === 'string')
                .map(([key, text]) => [key, text]),
            ) as Record<string, string>)
          : {},
    completedLessons: isRecord(value.completedLessons)
          ? (Object.fromEntries(
              Object.entries(value.completedLessons).filter(([, ts]) => typeof ts === 'string'),
            ) as Record<string, string>)
          : {},
    attempts: sanitizeAttempts(value.attempts),
    exams: sanitizeExams(value.exams),
    flashcards: sanitizeFlashcards(value.flashcards),
    activity: Array.isArray(value.activity)
          ? value.activity
              .filter((item): item is ActivityItem => {
                if (!isRecord(item)) return false;
                return (
                  typeof item.id === 'string' &&
                  typeof item.label === 'string' &&
                  typeof item.type === 'string' &&
                  ACTIVITY_TYPES.has(item.type)
                );
              })
              .slice(0, 200)
          : [],
  };
}

export function loadState(storage: Storage | null = safeStorage()): AppState {
  if (!storage) return defaultState();
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return sanitizeState(JSON.parse(raw));
  } catch {
    return defaultState();
  }
}

export function saveState(state: AppState, storage: Storage | null = safeStorage()): void {
  if (!storage) return;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Private browsing or quota exceeded: the app still works for the current session.
  }
}

export function addAttempt(state: AppState, input: Omit<AttemptRecord, 'id' | 'timestamp'>): AppState {
  const attempt: AttemptRecord = {
    ...input,
    id: newId('attempt'),
    timestamp: Date.now(),
  };
  return {
    ...state,
    attempts: [attempt, ...state.attempts].slice(0, 1000),
    activity: [
      {
        id: newId('activity'),
        type: 'attempt',
        label: `Làm câu hỏi ${input.questionId}${input.correct ? ' — đúng' : ' — chưa đúng'}`,
        timestamp: attempt.timestamp,
      },
      ...state.activity,
    ].slice(0, 200),
  };
}

export function addExamResult(state: AppState, exam: ExamRecord): AppState {
  return {
    ...state,
    exams: [exam, ...state.exams].slice(0, 100),
    activity: [
      {
        id: newId('activity'),
        type: 'exam',
        label: `Thi ${exam.title}: ${exam.score.toFixed(1)} / ${exam.maxScore.toFixed(1)}`,
        timestamp: exam.submittedAt,
      },
      ...state.activity,
    ].slice(0, 200),
  };
}

export function completeLesson(state: AppState, lessonId: string): AppState {
  if (state.completedLessons[lessonId]) return state;
  const timestamp = Date.now();
  return {
    ...state,
    completedLessons: { ...state.completedLessons, [lessonId]: new Date(timestamp).toISOString() },
    activity: [
      {
        id: newId('activity'),
        type: 'lesson',
        label: 'Hoàn thành bài học',
        timestamp,
      },
      ...state.activity,
    ].slice(0, 200),
  };
}

export function toggleBookmark(state: AppState, targetId: string): AppState {
  const bookmarks = state.bookmarks.includes(targetId)
    ? state.bookmarks.filter((id) => id !== targetId)
    : [...state.bookmarks, targetId];
  return {
    ...state,
    bookmarks,
    activity: [
      {
        id: newId('activity'),
        type: 'note',
        label: bookmarks.includes(targetId) ? 'Đã thêm bookmark' : 'Đã bỏ bookmark',
        timestamp: Date.now(),
      },
      ...state.activity,
    ].slice(0, 200),
  };
}

export function updateNote(state: AppState, lessonId: string, text: string): AppState {
  const notes = { ...state.notes };
  if (text.trim()) notes[lessonId] = text;
  else delete notes[lessonId];
  return { ...state, notes };
}

export function setFlashcardStatus(
  state: AppState,
  cardId: string,
  status: FlashcardStatus,
  due: string | null = null,
): AppState {
  const flashcard: FlashcardState = {
    status,
    due,
    lastReviewed: new Date().toISOString(),
  };
  return {
    ...state,
    flashcards: { ...state.flashcards, [cardId]: flashcard },
    activity: [
      {
        id: newId('activity'),
        type: 'flashcard',
        label: `Flashcard: ${status}`,
        timestamp: Date.now(),
      },
      ...state.activity,
    ].slice(0, 200),
  };
}

export function exportStateJson(state: AppState): string {
  return JSON.stringify(
    {
      app: 'mechanics-of-elasticity',
      version: 1,
      exportedAt: new Date().toISOString(),
      state,
    },
    null,
    2,
  );
}

export function parseStateJson(text: string): AppState {
  const parsed: unknown = JSON.parse(text);
  if (!isRecord(parsed) || !('state' in parsed)) throw new Error('Tệp xuất không đúng định dạng.');
  if (parsed.app !== 'mechanics-of-elasticity') throw new Error('Tệp này không thuộc ứng dụng Mechanics of Elasticity.');
  if (parsed.version !== 1) throw new Error('Phiên bản dữ liệu không được hỗ trợ.');
  return sanitizeState(parsed.state);
}