import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { QUESTIONS } from '../data';
import type { Question } from '../lib/scoring';
import { computeMasterySummary, type AnswerInput, type GradeResult, type TopicAttempt } from '../lib/scoring';
import { addAttempt } from '../lib/storage';
import { useAppState } from '../state/useApp';
import { weakTopics } from '../lib/progress';
import { QuestionCard } from '../components/QuestionCard';
import { Badge, Button, Card, EmptyState, PageHeader } from '../components/ui';
import { fmtPct } from '../lib/format';

interface SessionItem {
  question: Question;
  userAnswer: string;
  result: GradeResult;
}

interface Session {
  questions: Question[];
  label: string;
}

const shuffle = <T,>(items: T[]): T[] => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

function textAnswer(q: Question, input: AnswerInput): string {
  if (input.kind === 'mcq') return q.options?.[input.selectedIndex ?? -1] ?? '';
  return input.text;
}

export default function PracticePage() {
  const { state, update } = useAppState();
  const [params] = useSearchParams();
  const [chapter, setChapter] = useState(params.get('chapter') ?? 'all');
  const [topic, setTopic] = useState(params.get('topic') ?? 'all');
  const [type, setType] = useState(params.get('type') ?? 'all');
  const [difficulty, setDifficulty] = useState(params.get('difficulty') ?? 'all');
  const [mode, setMode] = useState<'all' | 'wrong' | 'weak' | 'random'>('all');
  const [count, setCount] = useState(10);
  const [session, setSession] = useState<Session | null>(null);
  const [index, setIndex] = useState(0);
  const [items, setItems] = useState<SessionItem[]>([]);
  const started = useRef(false);

  const topics = useMemo(
    () => [...new Set(QUESTIONS.filter((q) => chapter === 'all' || q.chapterId === chapter).map((q) => q.topic))].sort(),
    [chapter],
  );

  const build = useCallback(
    (overrides?: Partial<{ chapter: string; topic: string; type: string; difficulty: string; mode: typeof mode; count: number }>) => {
      const o = { chapter, topic, type, difficulty, mode, count, ...overrides };
      let pool = QUESTIONS.filter((q) => (o.chapter === 'all' || q.chapterId === o.chapter) && (o.topic === 'all' || q.topic === o.topic) && (o.type === 'all' || q.type === o.type) && (o.difficulty === 'all' || String(q.difficulty) === o.difficulty));
      if (o.mode === 'wrong') {
        const wrong = new Set(state.attempts.filter((a) => !a.correct).map((a) => a.questionId));
        pool = pool.filter((q) => wrong.has(q.id));
      }
      if (o.mode === 'weak') {
        const weak = new Set(weakTopics(state, 500).map((w) => w.topic));
        pool = pool.filter((q) => weak.has(q.topic));
      }
      if (o.mode === 'random') pool = shuffle(pool);
      else pool = shuffle(pool);
      const selected = pool.slice(0, o.count === 0 ? pool.length : o.count);
      const label = `Luyện tập · ${o.chapter === 'all' ? 'tất cả chương' : o.chapter} · ${o.topic === 'all' ? 'tất cả chủ đề' : o.topic} · ${o.type === 'all' ? 'tất cả dạng' : o.type} · ${o.difficulty === 'all' ? 'mọi mức' : `độ khó ${o.difficulty}`}`;
      setSession({ questions: selected, label });
      setItems([]);
      setIndex(0);
    },
    [chapter, topic, type, difficulty, mode, count, state.attempts],
  );

  useEffect(() => {
    if (started.current) return;
    const ids = params.get('ids');
    if (ids) {
      const qs = ids.split(',').map((id) => QUESTIONS.find((q) => q.id === id)).filter((q): q is Question => Boolean(q));
      if (qs.length > 0) {
        started.current = true;
        setSession({ questions: qs, label: 'Câu hỏi được chọn' });
        setItems([]);
        setIndex(0);
      }
    }
    // Run once on mount; filters are intentionally not dependencies here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startWithFilters = () => build();

  const answered = items[index];
  const isFinished = session !== null && items.length === session.questions.length;

  const handleAnswer = (result: GradeResult, input: AnswerInput) => {
    if (!session || !session.questions[index]) return;
    const q = session.questions[index];
    const userAnswer = textAnswer(q, input);
    const attempt = {
      questionId: q.id,
      chapterId: q.chapterId,
      topic: q.topic,
      type: q.type,
      difficulty: q.difficulty,
      correct: result.correct,
      score: result.score,
      maxScore: result.maxScore,
      mode: 'practice' as const,
      userAnswer,
    };
    update((s) => addAttempt(s, attempt));
    setItems((prev) => [...prev, { question: q, userAnswer, result }]);
  };

  const summary = useMemo(() => {
    if (items.length === 0) return null;
    const correct = items.filter((i) => i.result.correct).length;
    const max = items.reduce((s, i) => s + i.result.maxScore, 0);
    const score = items.reduce((s, i) => s + i.result.score, 0);
    const attempts: TopicAttempt[] = items.map((i) => ({
      questionId: i.question.id,
      topic: i.question.topic,
      chapterId: i.question.chapterId,
      correct: i.result.correct,
      score: i.result.score,
      maxScore: i.result.maxScore,
      difficulty: i.question.difficulty,
      timestamp: Date.now(),
    }));
    const mastery = computeMasterySummary(attempts);
    return { correct, max, score, accuracy: correct / items.length, mastery };
  }, [items]);

  if (session === null) {
    return (
      <div className="page">
        <PageHeader
          kicker="Luyện tập"
          title="Luyện tập có mục tiêu"
          titleEn="Practice by chapter, topic, type, difficulty, wrong answers or weak areas"
          intro="Chọn bộ câu hỏi, làm và nhận phản hồi ngay. Mỗi lần trả lời được ghi vào lịch sử và cập nhật mức độ thành thạo."
          actions={<Link className="btn btn-secondary" to="/thi">Tạo đề thi</Link>}
        />

        <Card className="setup-card">
          <div className="setup-grid">
            <label className="field"><span>Chương</span>
              <select className="input" value={chapter} onChange={(e) => { setChapter(e.target.value); setTopic('all'); }}>
                <option value="all">Tất cả chương</option>
                {[...new Set(QUESTIONS.map((q) => q.chapterId))].sort().map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
            <label className="field"><span>Chủ đề</span>
              <select className="input" value={topic} onChange={(e) => setTopic(e.target.value)}>
                <option value="all">Tất cả chủ đề</option>
                {topics.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </label>
            <label className="field"><span>Dạng bài</span>
              <select className="input" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="all">Tất cả dạng</option>
                {[...new Set(QUESTIONS.map((q) => q.type))].sort().map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </label>
            <label className="field"><span>Độ khó</span>
              <select className="input" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                <option value="all">Mọi mức</option>
                <option value="1">1 — Nhận biết</option>
                <option value="2">2 — Hiểu/applied</option>
                <option value="3">3 — Suy luận</option>
              </select>
            </label>
            <label className="field"><span>Số câu</span>
              <select className="input" value={String(count)} onChange={(e) => setCount(Number(e.target.value))}>
                <option value="5">5 câu</option>
                <option value="10">10 câu</option>
                <option value="20">20 câu</option>
                <option value="30">30 câu</option>
                <option value="0">Toàn bộ</option>
              </select>
            </label>
            <div className="field"><span>Chế độ</span>
              <div className="segmented">
                {(['all', 'wrong', 'weak', 'random'] as const).map((m) => (
                  <button key={m} className={mode === m ? 'active' : ''} onClick={() => setMode(m)}>
                    {m === 'all' ? 'Tất cả' : m === 'wrong' ? 'Câu sai' : m === 'weak' ? 'Điểm yếu' : 'Ngẫu nhiên'}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="row">
            <Button variant="primary" onClick={startWithFilters}>Tạo đề luyện tập</Button>
            <span className="muted small">Đề được xáo thứ tự; có thể xem gợi ý/lời giải sau khi nộp.</span>
          </div>
          {mode === 'wrong' && state.attempts.filter((a) => !a.correct).length === 0 ? (
            <p className="muted">Chưa có câu nào sai. Chuyển sang chế độ “Tất cả” hoặc làm thêm bài.</p>
          ) : null}
        </Card>

        <div className="grid-3">
          <Card><h3>Luyện theo chương</h3><p className="muted">8 chương, mỗi chương có bài và câu hỏi riêng.</p></Card>
          <Card><h3>Luyện theo chủ đề</h3><p className="muted">Từ ký hiệu chỉ số đến FEM 1D, gắn với bài học.</p></Card>
          <Card><h3>Luyện lại câu sai</h3><p className="muted">Dùng “Câu sai” để luyện đúng những ý chưa nắm.</p></Card>
        </div>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="page">
        <PageHeader kicker="Kết quả luyện tập" title="Bộ câu hỏi đã hoàn thành" intro={session.label} actions={<Badge>{summary?.correct ?? 0}/{session.questions.length} đúng</Badge>} />
        <div className="grid-3">
          <Card><div className="stat-label">Đúng</div><div className="stat-value">{summary?.correct}/{session.questions.length}</div></Card>
          <Card><div className="stat-label">Điểm</div><div className="stat-value">{summary?.score.toFixed(1)}/{summary?.max.toFixed(1)}</div></Card>
          <Card><div className="stat-label">Độ chính xác</div><div className="stat-value">{fmtPct(summary?.accuracy ?? 0)}</div></Card>
        </div>
        <Card>
          <h3>Mức độ thành thạo sau bộ này</h3>
          <div className="mastery-bars">
            {Object.entries(summary?.mastery.counts ?? {}).map(([key, value]) => (
              <div key={key} className="mastery-row"><span>{key}</span><div className="track track-accent"><div className="fill fill-accent" style={{ width: `${Math.min(100, value * 20)}%` }} /></div><strong>{value}</strong></div>
            ))}
          </div>
          <div className="row">
            <Button variant="primary" onClick={() => build({ mode: 'wrong' })}>Luyện lại câu sai</Button>
            <Button variant="secondary" onClick={() => build()}>Đổi bộ</Button>
            <Link className="btn btn-ghost" to="/hoc">Về học tập</Link>
          </div>
        </Card>
        <Card>
          <h3>Nhận xét</h3>
          <ul className="tight">
            {summary && summary.correct < session.questions.length ? <li>Có {session.questions.length - summary.correct} câu chưa đúng; xem lại lời giải trong từng câu và luyện lại.</li> : <li>Tất cả câu trong bộ này đã đúng. Duy trì bằng đề mới hoặc thi thử.</li>}
            <li>Mức độ thành thạo được tính từ cả lịch sử, không chỉ bộ này.</li>
          </ul>
        </Card>
      </div>
    );
  }

  const q = session.questions[index];
  return (
    <div className="page">
      <PageHeader
        kicker={`Luyện tập · câu ${index + 1}/${session.questions.length}`}
        title={q.prompt}
        intro={session.label}
        actions={<Badge>{items.length}/{session.questions.length} đã trả lời</Badge>}
      />
      <div className="progress-line"><div className="fill fill-accent" style={{ width: `${(items.length / session.questions.length) * 100}%` }} /></div>
      <div className="practice-layout">
        <div className="practice-main">
          <QuestionCard
            key={q.id}
            question={q}
            locked={Boolean(answered)}
            result={answered?.result}
            onAnswer={handleAnswer}
          />
          <div className="row">
            {answered ? (
              <>
                <Button variant="primary" onClick={() => setIndex((i) => i + 1)}>
                  {index === session.questions.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo →'}
                </Button>
                <Link className="btn btn-ghost" to="/hoc">Bỏ qua</Link>
              </>
            ) : (
              <span className="muted small">Chọn trả lời rồi bấm “Nộp câu trả lời”.</span>
            )}
          </div>
        </div>
        <aside className="practice-aside">
          <Card>
            <h3>Bộ câu hỏi</h3>
            <div className="side-meta">{session.questions.length} câu</div>
            <div className="mini-list">
              {session.questions.map((item, i) => (
                <div key={item.id} className={i === index ? 'active' : ''}>
                  <span>{i + 1}</span>{item.id}<span>{items[i] ? (items[i].result.correct ? '✓' : '✕') : ''}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h3>Gợi ý nhanh</h3>
            <ul className="tight small">
              <li>Đọc kỹ điều kiện và đơn vị trước khi tính.</li>
              <li>Dùng gợi ý để nhớ công thức, không xem lời giải ngay.</li>
              <li>Sau khi xem lời giải, tự viết lại các bước chính.</li>
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}