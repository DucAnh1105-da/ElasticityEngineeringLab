import { describe, expect, it } from 'vitest';
import {
  addAttempt,
  completeLesson,
  defaultState,
  exportStateJson,
  loadState,
  parseStateJson,
  saveState,
  sanitizeState,
  setFlashcardStatus,
  toggleBookmark,
  updateNote,
  type AppState,
} from './storage';

class MemoryStorage implements Storage {
  private data = new Map<string, string>();
  get length() {
    return this.data.size;
  }
  clear() {
    this.data.clear();
  }
  getItem(key: string) {
    return this.data.get(key) ?? null;
  }
  key(index: number) {
    return [...this.data.keys()][index] ?? null;
  }
  removeItem(key: string) {
    this.data.delete(key);
  }
  setItem(key: string, value: string) {
    this.data.set(key, value);
  }
}

describe('storage', () => {
  it('uses a safe default state', () => {
    const s = defaultState();
    expect(s.version).toBe(1);
    expect(s.settings.theme).toBe('light');
    expect(s.attempts).toEqual([]);
  });

  it('records attempts, completion, notes, bookmarks, and flashcards immutably', () => {
    let s = defaultState();
    s = addAttempt(s, {
      questionId: 'q1',
      chapterId: 'ch1',
      topic: 't',
      type: 'calculation',
      difficulty: 1,
      correct: true,
      score: 5,
      maxScore: 5,
      mode: 'practice',
      userAnswer: '10',
    });
    expect(s.attempts).toHaveLength(1);
    expect(s.attempts[0].correct).toBe(true);
    expect(s.completedLessons).toEqual({});

    s = completeLesson(s, 'ch1-1');
    expect(s.completedLessons['ch1-1']).toBeTruthy();
    s = completeLesson(s, 'ch1-1');
    expect(Object.keys(s.completedLessons)).toHaveLength(1);

    s = updateNote(s, 'ch1-1', 'note text');
    expect(s.notes['ch1-1']).toBe('note text');
    s = toggleBookmark(s, 'ch1-1');
    expect(s.bookmarks).toContain('ch1-1');
    s = setFlashcardStatus(s, 'fc1', 'known', '2026-01-01T00:00:00.000Z');
    expect(s.flashcards.fc1.status).toBe('known');
  });

  it('exports and imports a full state', () => {
    let s = defaultState();
    s = addAttempt(s, {
      questionId: 'q1',
      chapterId: 'ch1',
      topic: 't',
      type: 'mcq',
      difficulty: 2,
      correct: false,
      score: 0,
      maxScore: 5,
      mode: 'exam',
      examId: 'exam1',
      userAnswer: 'b',
    });
    s = completeLesson(s, 'ch2-1');
    s = updateNote(s, 'ch2-1', 'ghi chú');
    const json = exportStateJson(s);
    const imported = parseStateJson(json);
    expect(imported.attempts).toHaveLength(1);
    expect(imported.completedLessons['ch2-1']).toBeTruthy();
    expect(imported.notes['ch2-1']).toBe('ghi chú');
    expect(imported.settings.theme).toBe('light');
  });

  it('rejects foreign or malformed JSON', () => {
    expect(() => parseStateJson('{}')).toThrow(/định dạng/);
    expect(() => parseStateJson(JSON.stringify({ app: 'other', version: 1, state: {} }))).toThrow(
      /không thuộc/,
    );
    expect(() => parseStateJson(JSON.stringify({ app: 'mechanics-of-elasticity', version: 99, state: {} }))).toThrow(
      /Phiên bản/,
    );
  });

  it('sanitizes bad activity types and caps lists', () => {
    const raw = {
      ...defaultState(),
      activity: [
        { id: 'a', type: 'bogus', label: 'x', timestamp: 1 },
        { id: 'b', type: 'attempt', label: 'y', timestamp: 2 },
      ],
      bookmarks: ['x', 'x', 3 as unknown as string],
    };
    const s = sanitizeState(raw);
    expect(s.activity).toHaveLength(1);
    expect(s.activity[0].type).toBe('attempt');
    expect(s.bookmarks).toEqual(['x']);
  });

  it('loads from a storage and falls back on corrupt data', () => {
    const storage = new MemoryStorage();
    storage.setItem('mechanics-elasticity-state-v1', '{bad json');
    expect(loadState(storage)).toEqual(defaultState());
    storage.setItem('mechanics-elasticity-state-v1', JSON.stringify(defaultState()));
    expect(loadState(storage)).toEqual(defaultState());
  });

  it('round-trips through a memory storage', () => {
    const storage = new MemoryStorage();
    let s = defaultState();
    s = completeLesson(s, 'ch3-1');
    saveState(s, storage);
    const cloned = loadState(storage);
    expect(cloned.completedLessons['ch3-1']).toBe(s.completedLessons['ch3-1']);
  });
});