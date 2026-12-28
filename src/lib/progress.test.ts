import { describe, expect, it } from 'vitest';
import { addAttempt, addExamResult, defaultState } from './storage';
import type { Difficulty } from './scoring';
import { overallAccuracy, overallAccuracyAll, totalAnswered } from './progress';

const attempt = (questionId: string, correct: boolean) => ({
  questionId,
  topic: 'test topic',
  chapterId: 'ch1',
  type: 'calculation' as const,
  mode: 'practice' as const,
  correct,
  score: correct ? 5 : 0,
  maxScore: 10,
  difficulty: 1 as Difficulty,
  userAnswer: '',
  timestamp: 1,
});

const exam = (correct: boolean) => ({
  id: 'exam-1',
  mode: 'midterm' as const,
  title: 'Đề kiểm tra',
  questionIds: ['q1'],
  answers: [{
    questionId: 'q1',
    userAnswer: '',
    correct,
    score: correct ? 10 : 0,
    maxScore: 10,
    selectedIndex: undefined,
  }],
  score: correct ? 10 : 0,
  maxScore: 10,
  startedAt: 0,
  submittedAt: 1,
  durationSec: 1,
});

describe('progress totals', () => {
  it('counts practice attempts and exam answers separately', () => {
    const afterAttempt = addAttempt(defaultState(), attempt('q1', true));
    expect(totalAnswered(afterAttempt)).toBe(1);
    expect(overallAccuracy(afterAttempt)).toBe(1);
    expect(overallAccuracyAll(afterAttempt)).toBe(1);

    const afterExam = addExamResult(afterAttempt, exam(false));
    expect(totalAnswered(afterExam)).toBe(2);
    expect(overallAccuracyAll(afterExam)).toBe(0.5);
    // Practice-only accuracy remains a separate signal.
    expect(overallAccuracy(afterExam)).toBe(1);
  });

  it('returns zero when there is no activity', () => {
    expect(totalAnswered(defaultState())).toBe(0);
    expect(overallAccuracy(defaultState())).toBe(0);
    expect(overallAccuracyAll(defaultState())).toBe(0);
  });
});