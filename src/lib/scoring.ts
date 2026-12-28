export type QuestionType = 'mcq' | 'short' | 'calculation' | 'proof' | 'application';
export type Difficulty = 1 | 2 | 3;

export interface Question {
  id: string;
  chapterId: string;
  topic: string;
  type: QuestionType;
  difficulty: Difficulty;
  concept: string;
  prompt: string;
  options?: string[];
  answerIndex?: number;
  answer?: string;
  answerNumbers?: number[];
  tolerance?: number;
  unit?: string;
  keywords?: string[];
  hint: string;
  solution: string;
  commonErrors: string[];
  prerequisites: string[];
  points: number;
}

export type AnswerInput =
  | { kind: 'mcq'; selectedIndex: number | null }
  | { kind: 'text'; text: string };

export interface GradeResult {
  correct: boolean;
  score: number;
  maxScore: number;
  ratio: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  feedback: string;
}

const DIFFICULTY_MULTIPLIER: Record<Difficulty, number> = { 1: 1, 2: 1.25, 3: 1.5 };
const TYPE_MULTIPLIER: Record<QuestionType, number> = {
  mcq: 1,
  short: 1,
  calculation: 1.25,
  proof: 1.5,
  application: 1.25,
};

export function questionMaxScore(q: Question): number {
  return q.points * DIFFICULTY_MULTIPLIER[q.difficulty] * TYPE_MULTIPLIER[q.type];
}

export function normalizeVN(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/σ/g, 'sigma ')
    .replace(/τ/g, 'tau ')
    .replace(/ε/g, 'epsilon ')
    .replace(/φ/g, 'phi ')
    .replace(/∇/g, 'nabla ')
    .replace(/α/g, 'alpha ')
    .replace(/ν/g, 'nu ')
    .replace(/μ/g, 'mu ')
    .replace(/γ/g, 'gamma ')
    .replace(/θ/g, 'theta ')
    .replace(/ρ/g, 'rho ')
    .replace(/λ/g, 'lambda ')
    .replace(/Δ/g, 'delta ')
    .replace(/[^a-z0-9\s+\-./]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseNumbers(input: string): number[] {
  const cleaned = input.replace(',', '.');
  const matches = cleaned.match(/-?\d+(?:\.\d+)?(?:[eE][-+]?\d+)?/g);
  return matches ? matches.map(Number) : [];
}

function splitExpected(q: Question): number[] {
  if (q.answerNumbers) return q.answerNumbers;
  if (q.answer && /[;]/.test(q.answer)) {
    return q.answer.split(';').flatMap((part) => parseNumbers(part));
  }
  return parseNumbers(q.answer ?? '');
}

function close(a: number, b: number, tolerance: number): boolean {
  const scale = Math.max(Math.abs(a), Math.abs(b), 1);
  return Math.abs(a - b) <= tolerance * scale;
}

function numericMatches(q: Question, input: string): boolean {
  const expected = splitExpected(q);
  const actual = parseNumbers(input);
  if (expected.length === 0 || actual.length === 0) return false;
  if (expected.length !== actual.length) return false;
  const tolerance = q.tolerance ?? 0.02;
  return expected.every((value, i) => close(actual[i], value, tolerance));
}

function keywordMatches(q: Question, input: string): { matched: string[]; missing: string[] } {
  const required = (q.keywords ?? []).map(normalizeVN).filter(Boolean);
  const normalized = normalizeVN(input);
  const matched = required.filter((keyword) => {
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\function keywordMatches(q: Question, input: string): { matched: string[]; missing: string[] } {
  const required = (q.keywords ?? []).map(normalizeVN).filter(Boolean);
  const normalized = normalizeVN(input);
  const matched = required.filter((keyword) => normalized.includes(keyword));
  return { matched, missing: required.filter((keyword) => !normalized.includes(keyword)) };
}');
    return new RegExp('(?:^|\\s)' + escaped + '(?:$|\\s)').test(normalized);
  });
  return { matched, missing: required.filter((keyword) => !matched.includes(keyword)) };
}

export function gradeQuestion(q: Question, input: AnswerInput): GradeResult {
  const maxScore = questionMaxScore(q);

  if (q.type === 'mcq') {
    const correct = input.kind === 'mcq' && input.selectedIndex === q.answerIndex;
    return {
      correct,
      score: correct ? maxScore : 0,
      maxScore,
      ratio: correct ? 1 : 0,
      matchedKeywords: [],
      missingKeywords: [],
      feedback: correct ? 'Đúng. Chọn đáp án này.' : 'Chưa đúng. Xem lời giải và lỗi thường gặp bên dưới.',
    };
  }

  if (q.type === 'calculation') {
    const text = input.kind === 'text' ? input.text : '';
    const ok = numericMatches(q, text);
    return {
      correct: ok,
      score: ok ? maxScore : 0,
      maxScore,
      ratio: ok ? 1 : 0,
      matchedKeywords: [],
      missingKeywords: [],
      feedback: ok
        ? 'Đúng (trong dung sai cho phép).'
        : 'Chưa đúng. Kiểm tra đơn vị, công thức và phép tính; xem lời giải bên dưới.',
    };
  }

  const text = input.kind === 'text' ? input.text : '';
  const { matched, missing } = keywordMatches(q, text);
  const required = (q.keywords ?? []).length;
  const ratio = required === 0 ? 0 : matched.length / required;
  const correct = ratio >= 0.8;
  const score = correct ? maxScore : maxScore * ratio;
  const feedback =
    correct
      ? missing.length
        ? `Gần đúng (${Math.round(ratio * 100)}% ý chính). Còn thiếu: ${missing.join(', ')}. Xem lời giải chuẩn.`
        : 'Đáp án của bạn có đủ các ý chính.'
      : `Còn thiếu: ${missing.join(', ') || 'chi tiết lập luận'}. Xem lời giải chuẩn.`;

  return {
    correct,
    score,
    maxScore,
    ratio,
    matchedKeywords: matched,
    missingKeywords: missing,
    feedback,
  };
}

export interface MasteryLevel {
  id: 'not-started' | 'exposed' | 'learning' | 'basic' | 'solid' | 'mastered' | 'review';
  label: string;
  shortLabel: string;
  score: number;
  reason: string;
}

export interface TopicAttempt {
  questionId: string;
  topic: string;
  chapterId: string;
  correct: boolean;
  score: number;
  maxScore: number;
  difficulty: Difficulty;
  timestamp: number;
}

export function masteryForTopic(attempts: TopicAttempt[], topic: string): MasteryLevel {
  const relevant = attempts.filter((a) => a.topic === topic);
  if (relevant.length === 0) {
    return {
      id: 'not-started',
      label: 'Chưa tiếp xúc',
      shortLabel: 'Chưa mở',
      score: 0,
      reason: 'Chưa có lần luyện tập nào cho chủ đề này.',
    };
  }

  const weighted = relevant.reduce((sum, a) => {
    const weight = (a.maxScore || 1) * (1 + 0.25 * (a.difficulty - 1));
    return sum + (a.correct ? weight : 0);
  }, 0);
  const totalWeight = relevant.reduce((sum, a) => sum + (a.maxScore || 1) * (1 + 0.25 * (a.difficulty - 1)), 0);
  const accuracy = totalWeight === 0 ? 0 : weighted / totalWeight;
  const recent = relevant.slice(-5);
  const recentAccuracy = recent.filter((a) => a.correct).length / recent.length;

  const base = {
    label: '',
    shortLabel: '',
    score: Math.round(accuracy * 100) / 100,
  };

  if (accuracy < 0.5 && relevant.length >= 2) {
    return {
      ...base,
      id: 'review',
      label: 'Cần ôn tập',
      shortLabel: 'Cần ôn',
      reason: 'Độ chính xác gần đây còn dưới 50%; nên quay lại lý thuyết và làm lại các câu cơ bản.',
    };
  }
  if (relevant.length >= 6 && accuracy >= 0.9 && recentAccuracy >= 0.85) {
    return {
      ...base,
      id: 'mastered',
      label: 'Đã nắm vững',
      shortLabel: 'Nắm vững',
      reason: 'Nhiều lần luyện tập, kết quả ổn định và độ chính xác cao.',
    };
  }
  if (relevant.length >= 4 && accuracy >= 0.8) {
    return {
      ...base,
      id: 'solid',
      label: 'Đã nắm vững',
      shortLabel: 'Nắm vững',
      reason: 'Đã làm đủ nhiều bài và đạt độ chính xác từ 80% trở lên.',
    };
  }
  if (relevant.length >= 2 && accuracy >= 0.6) {
    return {
      ...base,
      id: 'basic',
      label: 'Đã hiểu cơ bản',
      shortLabel: 'Cơ bản',
      reason: 'Đã làm nhiều hơn một lần và có kết quả đúng đều hơn 60%.',
    };
  }
  if (relevant.length >= 1) {
    return {
      ...base,
      id: 'learning',
      label: 'Đang học',
      shortLabel: 'Đang học',
      reason: 'Đã tiếp xúc chủ đề; cần thêm luyện tập để ổn định.',
    };
  }
  return {
    ...base,
    id: 'exposed',
    label: 'Đã tiếp xúc',
    shortLabel: 'Tiếp xúc',
    reason: 'Đã có hoạt động với chủ đề này.',
  };
}

export function computeMasterySummary(attempts: TopicAttempt[]) {
  const byTopic = new Map<string, TopicAttempt[]>();
  for (const attempt of attempts) {
    const list = byTopic.get(attempt.topic) ?? [];
    list.push(attempt);
    byTopic.set(attempt.topic, list);
  }
  const levels = [...byTopic.entries()].map(([topic, list]) => ({
    topic,
    mastery: masteryForTopic(list, topic),
  }));
  const counts = levels.reduce<Record<string, number>>((acc, item) => {
    acc[item.mastery.id] = (acc[item.mastery.id] ?? 0) + 1;
    return acc;
  }, {});
  const average = levels.length
    ? levels.reduce((sum, item) => sum + item.mastery.score, 0) / levels.length
    : 0;
  return { levels, counts, average: Math.round(average * 100) / 100 };
}