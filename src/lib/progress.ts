import { LESSONS } from '../content';
import { CHAPTERS } from '../content/chapters';
import { QUESTIONS } from '../data';
import type { AppState } from './storage';
import { computeMasterySummary, masteryForTopic, type TopicAttempt } from './scoring';

export function attemptsToTopicAttempts(attempts: AppState['attempts']): TopicAttempt[] {
  return attempts.map((a) => ({
    questionId: a.questionId,
    topic: a.topic,
    chapterId: a.chapterId,
    correct: a.correct,
    score: a.score,
    maxScore: a.maxScore,
    difficulty: a.difficulty,
    timestamp: a.timestamp,
  }));
}

export function overallAccuracy(state: AppState): number {
  if (state.attempts.length === 0) return 0;
  return state.attempts.filter((a) => a.correct).length / state.attempts.length;
}

export function totalAnswered(state: AppState): number {
  return state.attempts.length + state.exams.reduce((sum, e) => sum + e.answers.length, 0);
}

export function overallAccuracyAll(state: AppState): number {
  const total = totalAnswered(state);
  if (total === 0) return 0;
  const correct = state.attempts.filter((a) => a.correct).length
    + state.exams.reduce((sum, e) => sum + e.answers.filter((a) => a.correct).length, 0);
  return correct / total;
}

export function completedLessonCount(state: AppState): number {
  return LESSONS.filter((l) => Boolean(state.completedLessons[l.id])).length;
}

export function nextLesson(state: AppState): typeof LESSONS[number] | undefined {
  return LESSONS.find((l) => !state.completedLessons[l.id]);
}

export function weakTopics(state: AppState, limit = 6): Array<{ topic: string; chapterId: string; mastery: ReturnType<typeof masteryForTopic> }> {
  const summary = computeMasterySummary(attemptsToTopicAttempts(state.attempts));
  const chapterByTopic = new Map<string, string>();
  for (const q of QUESTIONS) chapterByTopic.set(q.topic, q.chapterId);
  return summary.levels
    .filter((l) => l.mastery.id === 'review' || l.mastery.id === 'learning' || l.mastery.id === 'not-started')
    .sort((a, b) => a.mastery.score - b.mastery.score)
    .slice(0, limit)
    .map((l) => ({ topic: l.topic, chapterId: chapterByTopic.get(l.topic) ?? 'ch1', mastery: l.mastery }));
}

export function chapterProgress(state: AppState): Map<string, { done: number; total: number; accuracy: number }> {
  const map = new Map<string, { done: number; total: number; accuracy: number }>();
  for (const ch of CHAPTERS) map.set(ch.id, { done: 0, total: ch.lessons.length, accuracy: 0 });
  for (const l of LESSONS) {
    if (state.completedLessons[l.id]) map.get(l.chapterId)!.done += 1;
  }
  const perChapterAttempts = new Map<string, AppState['attempts']>();
  for (const a of state.attempts) {
    const list = perChapterAttempts.get(a.chapterId) ?? [];
    list.push(a);
    perChapterAttempts.set(a.chapterId, list);
  }
  for (const [chId, list] of perChapterAttempts) {
    const acc = list.filter((a) => a.correct).length / Math.max(1, list.length);
    map.get(chId)!.accuracy = acc;
  }
  return map;
}

export function examAverage(state: AppState): number | null {
  if (state.exams.length === 0) return null;
  return state.exams.reduce((sum, e) => sum + e.score / e.maxScore, 0) / state.exams.length;
}

export function totalQuestions(): number {
  return QUESTIONS.length;
}

export function allLessonIds(): string[] {
  return LESSONS.map((l) => l.id);
}