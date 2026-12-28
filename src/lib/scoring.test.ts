import { describe, expect, it } from 'vitest';
import {
  gradeQuestion,
  masteryForTopic,
  normalizeVN,
  questionMaxScore,
  type Question,
  type TopicAttempt,
} from './scoring';

const base: Question = {
  id: 'test',
  chapterId: 'ch1',
  topic: 'test topic',
  type: 'calculation',
  difficulty: 2,
  concept: 'test',
  prompt: 'test',
  answer: '10',
  tolerance: 0.02,
  hint: 'h',
  solution: 's',
  commonErrors: ['e'],
  prerequisites: [],
  points: 4,
};

describe('grading', () => {
  it('grades MCQ exactly', () => {
    const q: Question = { ...base, type: 'mcq', options: ['a', 'b'], answerIndex: 1, answer: undefined };
    expect(gradeQuestion(q, { kind: 'mcq', selectedIndex: 1 }).correct).toBe(true);
    expect(gradeQuestion(q, { kind: 'mcq', selectedIndex: 0 }).correct).toBe(false);
    expect(questionMaxScore(q)).toBe(4 * 1.25 * 1);
  });

  it('uses numeric tolerance and requires the same number of values', () => {
    const q: Question = { ...base, answer: '100; 0', answerNumbers: [100, 0], tolerance: 0.01 };
    expect(gradeQuestion(q, { kind: 'text', text: '100; 0' }).correct).toBe(true);
    expect(gradeQuestion(q, { kind: 'text', text: '100.5; 0' }).correct).toBe(true); // 0.5% error
    expect(gradeQuestion(q, { kind: 'text', text: '101; 0' }).correct).toBe(true); // exactly 1%
    expect(gradeQuestion(q, { kind: 'text', text: '102; 0' }).correct).toBe(false); // 2%
    expect(gradeQuestion(q, { kind: 'text', text: '102; 0' }).correct).toBe(false); // 2%
    expect(gradeQuestion(q, { kind: 'text', text: '100' }).correct).toBe(false);
  });

  it('gives partial credit for keyword answers', () => {
    const q: Question = {
      ...base,
      type: 'short',
      keywords: ['dong chat', 'dang huong', 'tuyen tinh'],
      answer: 'x',
    };
    const full = gradeQuestion(q, { kind: 'text', text: 'Vật liệu đồng chất, đẳng hướng, tuyến tính.' });
    expect(full.correct).toBe(true);
    expect(full.matchedKeywords).toHaveLength(3);
    const partial = gradeQuestion(q, { kind: 'text', text: 'Đồng chất và đẳng hướng.' });
    expect(partial.correct).toBe(false);
    expect(partial.missingKeywords).toContain('tuyen tinh');
    expect(partial.score).toBeCloseTo((2 / 3) * questionMaxScore(q), 10);
  });

  it('does not accept a keyword that only appears inside a longer word', () => {
    const q: Question = { ...base, type: 'short', keywords: ['cat'], answer: 'x' };
    const result = gradeQuestion(q, { kind: 'text', text: 'concatenate catalog' });
    expect(result.correct).toBe(false);
    expect(result.matchedKeywords).toHaveLength(0);
  });

  it('normalizes Vietnamese and Greek symbols', () => {
    expect(normalizeVN('Đồng chất, σx, τxy')).toBe('dong chat sigma x tau xy');
  });
});

describe('mastery', () => {
  const attempt = (correct: boolean, i: number): TopicAttempt => ({
    questionId: `q${i}`,
    topic: 't',
    chapterId: 'ch1',
    correct,
    score: correct ? 10 : 0,
    maxScore: 10,
    difficulty: 1,
    timestamp: Date.now() - i,
  });

  it('uses the documented states', () => {
    expect(masteryForTopic([], 't').id).toBe('not-started');
    expect(masteryForTopic([attempt(true, 0)], 't').id).toBe('learning');
    expect(masteryForTopic([attempt(true, 0), attempt(true, 1)], 't').id).toBe('basic');
    expect(masteryForTopic([attempt(false, 0), attempt(false, 1)], 't').id).toBe('review');
    const six = Array.from({ length: 6 }, (_, i) => attempt(true, i));
    expect(masteryForTopic(six, 't').id).toBe('mastered');
  });
});