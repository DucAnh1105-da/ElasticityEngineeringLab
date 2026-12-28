import { describe, expect, it } from 'vitest';
import { CHAPTERS } from '../content/chapters';
import { LESSONS, getLesson, getLessonsByChapter } from '../content';
import { FORMULAS, FORMULA_MAP } from '../content/formulas';
import { QUESTIONS, getQuestion } from './index';
import { gradeQuestion, type Question } from '../lib/scoring';

function correctInput(q: Question) {
  if (q.type === 'mcq') return { kind: 'mcq' as const, selectedIndex: q.answerIndex ?? -1 };
  return { kind: 'text' as const, text: q.answer ?? '' };
}

describe('content integrity', () => {
  it('has a coherent chapter/lesson/question map', () => {
    expect(CHAPTERS).toHaveLength(8);
    expect(LESSONS).toHaveLength(14);
    expect(QUESTIONS).toHaveLength(61);

    const lessonIds = new Set(LESSONS.map((l) => l.id));
    for (const ch of CHAPTERS) {
      expect(ch.lessons.length).toBeGreaterThan(0);
      for (const id of ch.lessons) expect(lessonIds.has(id)).toBe(true);
      for (const l of getLessonsByChapter(ch.id)) expect(l.chapterId).toBe(ch.id);
    }
    for (const l of LESSONS) {
      expect(getLesson(l.id)).toBe(l);
      expect(l.objectives.length).toBeGreaterThan(0);
      expect(l.keyTakeaways.length).toBeGreaterThan(0);
      expect(l.references.length).toBeGreaterThan(0);
      for (const fid of l.formulaIds) expect(FORMULA_MAP.has(fid)).toBe(true);
      expect(l.exerciseIds.length).toBeGreaterThanOrEqual(3);
      for (const eid of l.exerciseIds) expect(getQuestion(eid)).toBeDefined();
    }

    const qIds = new Set(QUESTIONS.map((q) => q.id));
    expect(qIds.size).toBe(QUESTIONS.length);
    for (const q of QUESTIONS) {
      expect(CHAPTERS.some((c) => c.id === q.chapterId)).toBe(true);
      expect(q.solution.length).toBeGreaterThan(20);
      expect(q.commonErrors.length).toBeGreaterThan(0);
      expect(q.hint.length).toBeGreaterThan(0);
      expect(q.points).toBeGreaterThan(0);
      if (q.type !== 'mcq') expect(q.answer).toBeTruthy();
      if (q.type === 'mcq') expect(q.options && q.options.length >= 2).toBe(true);
    }
  });

  it('grades every question correctly with its own answer', () => {
    const failures: string[] = [];
    for (const q of QUESTIONS) {
      const g = gradeQuestion(q, correctInput(q));
      if (!g.correct) failures.push(`${q.id} (${q.type}): ${g.feedback} missing=${g.missingKeywords.join('|')}`);
    }
    expect(failures).toEqual([]);
  });

  it('uses dimensionally correct reference values for plane-state exercises', () => {
    const planeStress = getQuestion('ex-4-1');
    expect(planeStress?.prompt).toContain('(MPa)');
    expect(planeStress?.answer).toBe('37.36');

    const effectiveModulus = getQuestion('ex-4-6');
    expect(effectiveModulus?.answer).toBe('230.77');

    const planeStrain = getQuestion('ex-4-10');
    expect(planeStrain?.prompt).toContain('E′ = 230.77 GPa');
    expect(planeStrain?.prompt).toContain('ν′ = 0.42857');
    expect(planeStrain?.prompt).toContain('(MPa)');
    expect(planeStrain?.answer).toBe('22.21');
  });

  it('covers all eight chapters and a range of types/difficulties', () => {
    const byChapter = new Map<string, number>();
    const types = new Set<string>();
    const difficulties = new Set<number>();
    for (const q of QUESTIONS) {
      byChapter.set(q.chapterId, (byChapter.get(q.chapterId) ?? 0) + 1);
      types.add(q.type);
      difficulties.add(q.difficulty);
    }
    expect(byChapter.size).toBe(8);
    for (const ch of CHAPTERS) expect(byChapter.get(ch.id)).toBeGreaterThanOrEqual(4);
    expect(types.has('mcq')).toBe(true);
    expect(types.has('calculation')).toBe(true);
    expect(types.has('short')).toBe(true);
    expect(types.has('proof')).toBe(true);
    expect(difficulties.has(1) && difficulties.has(2) && difficulties.has(3)).toBe(true);
  });
});