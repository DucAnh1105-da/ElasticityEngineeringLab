import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { QUESTIONS } from '../data';
import type { Question } from '../lib/scoring';
import { gradeQuestion, type AnswerInput, type GradeResult } from '../lib/scoring';
import { addExamResult, type ExamRecord } from '../lib/storage';
import { useAppState } from '../state/useApp';
import { QuestionCard } from '../components/QuestionCard';
import { Badge, Button, Card, PageHeader } from '../components/ui';
import { fmtDate, fmtPct } from '../lib/format';

type ExamMode = 'midterm' | 'final' | 'chapter' | 'topic' | 'random';

interface Setup {
  mode: ExamMode;
  chapter: string;
  topic: string;
  count: number;
  minutes: number;
}

interface StoredAnswer {
  questionId: string;
  userAnswer: string;
  selectedIndex?: number;
}

const shuffle = <T,>(items: T[]): T[] => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

function buildQuestions(setup: Setup): Question[] {
  let pool = QUESTIONS.filter((q) => {
    if (setup.mode === 'chapter') return q.chapterId === setup.chapter;
    if (setup.mode === 'topic') return q.topic === setup.topic;
    return true;
  });
  if (setup.mode === 'midterm' || setup.mode === 'final' || setup.mode === 'random') {
    // Ensure a balanced sample across chapters when possible.
    const byChapter = new Map<string, Question[]>();
    for (const q of pool) {
      const list = byChapter.get(q.chapterId) ?? [];
      list.push(q);
      byChapter.set(q.chapterId, list);
    }
    const chapters = [...byChapter.keys()];
    const picked: Question[] = [];
    while (picked.length < Math.min(setup.count, pool.length)) {
      let added = false;
      for (const ch of chapters) {
        const remaining = byChapter.get(ch)!.filter((q) => !picked.includes(q));
        if (remaining.length > 0) {
          picked.push(remaining[Math.floor(Math.random() * remaining.length)]);
          added = true;
          if (picked.length >= setup.count) break;
        }
      }
      if (!added) break;
    }
    pool = picked;
  }
  return shuffle(pool).slice(0, setup.count);
}

export default function ExamPage() {
  const { state, update } = useAppState();
  const [setup, setSetup] = useState<Setup>({ mode: 'midterm', chapter: 'all', topic: 'all', count: 20, minutes: 30 });
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<StoredAnswer[]>([]);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState<ExamRecord | null>(null);
  const [results, setResults] = useState<Map<string, GradeResult>>(new Map());

  const topics = useMemo(() => [...new Set(QUESTIONS.map((q) => q.topic))].sort(), []);
  const chapters = useMemo(() => [...new Set(QUESTIONS.map((q) => q.chapterId))].sort(), []);

  const start = () => {
    const qs = buildQuestions(setup);
    if (qs.length === 0) return;
    setQuestions(qs);
    setAnswers(qs.map((q) => ({ questionId: q.id, userAnswer: '' })));
    setStartedAt(Date.now());
    setRemaining(setup.minutes > 0 ? setup.minutes * 60 : null);
    setSubmitted(null);
    setResults(new Map());
  };

  const answerFor = (questionId: string): StoredAnswer =>
    answers.find((a) => a.questionId === questionId) ?? { questionId, userAnswer: '' };

  const updateAnswer = (questionId: string, value: string, selectedIndex?: number) => {
    setAnswers((prev) => prev.map((a) => (a.questionId === questionId ? { ...a, userAnswer: value, selectedIndex } : a)));
  };

  const submit = () => {
    if (submitted || questions.length === 0 || startedAt === null) return;
    const graded = questions.map((q) => {
      const a = answerFor(q.id);
      const input: AnswerInput = a.selectedIndex !== undefined ? { kind: 'mcq', selectedIndex: a.selectedIndex } : { kind: 'text', text: a.userAnswer };
      return { q, a, result: gradeQuestion(q, input) };
    });
    const score = graded.reduce((s, x) => s + x.result.score, 0);
    const max = graded.reduce((s, x) => s + x.result.maxScore, 0);
    const exam: ExamRecord = {
      id: `exam-${Date.now()}`,
      mode: setup.mode,
      title: `${setup.mode === 'midterm' ? 'Giữa kỳ' : setup.mode === 'final' ? 'Cuối kỳ' : setup.mode === 'chapter' ? 'Thi chương' : setup.mode === 'topic' ? 'Thi chủ đề' : 'Đề tổng hợp'} — ${new Date().toLocaleString('vi-VN')}`,
      questionIds: questions.map((q) => q.id),
      answers: graded.map((x) => ({
        questionId: x.q.id,
        userAnswer: x.a.userAnswer,
        correct: x.result.correct,
        score: x.result.score,
        maxScore: x.result.maxScore,
        selectedIndex: x.a.selectedIndex,
      })),
      score,
      maxScore: max,
      startedAt,
      submittedAt: Date.now(),
      durationSec: startedAt ? Math.max(0, Math.round((Date.now() - startedAt) / 1000)) : 0,
    };
    const map = new Map<string, GradeResult>();
    graded.forEach((x) => map.set(x.q.id, x.result));
    setResults(map);
    setSubmitted(exam);
    update((s) => addExamResult(s, exam));
  };

  const inputFor = (q: Question, a: StoredAnswer): AnswerInput =>
    a.selectedIndex !== undefined ? { kind: 'mcq', selectedIndex: a.selectedIndex } : { kind: 'text', text: a.userAnswer };

  useEffect(() => {
    if (remaining === null || submitted || questions.length === 0) return;
    if (remaining <= 0) {
      submit();
      return;
    }
    const id = window.setTimeout(() => setRemaining((v) => (v === null ? null : v - 1)), 1000);
    return () => window.clearTimeout(id);
  }, [remaining, submitted, questions.length]);

  if (submitted) {
    const correct = submitted.answers.filter((a) => a.correct).length;
    const pct = submitted.maxScore > 0 ? submitted.score / submitted.maxScore : 0;
    return (
      <div className="page">
        <PageHeader
          kicker="Kết quả thi"
          title={submitted.title}
          intro={`Chế độ: ${submitted.mode} · Thời lượng: ${Math.floor(submitted.durationSec / 60)}:${String(submitted.durationSec % 60).padStart(2, '0')}`}
          actions={<Badge tone={pct >= 0.5 ? 'good' : 'warn'}>{fmtPct(pct)}</Badge>}
        />
        <div className="grid-3">
          <Card><div className="stat-label">Điểm</div><div className="stat-value">{submitted.score.toFixed(1)}/{submitted.maxScore.toFixed(1)}</div></Card>
          <Card><div className="stat-label">Câu đúng</div><div className="stat-value">{correct}/{submitted.questionIds.length}</div></Card>
          <Card><div className="stat-label">Ngày nộp</div><div className="stat-value">{fmtDate(submitted.submittedAt)}</div></Card>
        </div>
        <Card>
          <h3>Nhận xét</h3>
          <ul className="tight">
            <li>{pct >= 0.8 ? 'Kết quả tốt. Dùng đề mới để duy trì và thử mức khó hơn.' : pct >= 0.5 ? 'Kết quả trung bình. Xem các câu chưa đúng và ôn kiến thức tương ứng.' : 'Cần ôn lại nền tảng. Hãy học bài liên quan rồi làm lại đề.'}</li>
            <li>Điểm được tính theo trọng số độ khó/dạng bài, không chỉ số câu đúng.</li>
          </ul>
          <div className="row">
            <Button variant="primary" onClick={() => { setSubmitted(null); setQuestions([]); setAnswers([]); setStartedAt(null); setRemaining(null); }}>Làm lại</Button>
            <Link className="btn btn-secondary" to="/luyen-tap">Luyện tập</Link>
            <Link className="btn btn-ghost" to="/phien-dam">Xem lịch sử</Link>
          </div>
        </Card>
        <section className="section">
          <div className="section-head"><h2>Xem chi tiết từng câu</h2><Badge>{submitted.answers.length} câu</Badge></div>
          <div className="review-list">
            {submitted.answers.map((a) => {
              const q = QUESTIONS.find((x) => x.id === a.questionId);
              if (!q) return null;
              const graded = results.get(q.id) ?? gradeQuestion(q, inputFor(q, a));
              return (
                <QuestionCard
                  key={q.id}
                  question={q}
                  locked
                  result={graded}
                  initialAnswer={a.userAnswer}
                  initialIndex={a.selectedIndex}
                  onAnswer={() => {}}
                />
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="page">
        <PageHeader
          kicker="Thi thử"
          title="Tạo đề thi"
          titleEn="Midterm, final, chapter, topic or random set"
          intro="Chọn định dạng, số câu và thời gian. Hệ thống trộn đề và tự động chấm khi nộp."
          actions={<Badge>{QUESTIONS.length} câu trong ngân hàng</Badge>}
        />
        <Card className="setup-card">
          <div className="setup-grid">
            <label className="field"><span>Loại đề</span>
              <select className="input" value={setup.mode} onChange={(e) => setSetup((s) => ({ ...s, mode: e.target.value as ExamMode }))}>
                <option value="midterm">Giữa kỳ</option>
                <option value="final">Cuối kỳ</option>
                <option value="chapter">Theo chương</option>
                <option value="topic">Theo chủ đề</option>
                <option value="random">Tổng hợp ngẫu nhiên</option>
              </select>
            </label>
            <label className="field"><span>Chương (chương/topic)</span>
              <select className="input" value={setup.chapter} onChange={(e) => setSetup((s) => ({ ...s, chapter: e.target.value }))}>
                <option value="all">Tất cả</option>
                {chapters.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
            <label className="field"><span>Chủ đề (chủ đề/random)</span>
              <select className="input" value={setup.topic} onChange={(e) => setSetup((s) => ({ ...s, topic: e.target.value }))}>
                <option value="all">Tất cả</option>
                {topics.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </label>
            <label className="field"><span>Số câu</span>
              <select className="input" value={String(setup.count)} onChange={(e) => setSetup((s) => ({ ...s, count: Number(e.target.value) }))}>
                {[5, 10, 15, 20, 30, 40].map((n) => <option key={n} value={n}>{n} câu</option>)}
              </select>
            </label>
            <label className="field"><span>Thời gian</span>
              <select className="input" value={String(setup.minutes)} onChange={(e) => setSetup((s) => ({ ...s, minutes: Number(e.target.value) }))}>
                <option value="0">Không giới hạn</option>
                <option value="15">15 phút</option>
                <option value="30">30 phút</option>
                <option value="45">45 phút</option>
                <option value="60">60 phút</option>
              </select>
            </label>
          </div>
          <div className="row">
            <Button variant="primary" onClick={start}>Bắt đầu thi</Button>
            <span className="muted small">Đề được trộn; thời gian sẽ tự nộp khi hết hạn.</span>
          </div>
        </Card>
        <div className="grid-3">
          <Card><h3>Giữa kỳ / cuối kỳ</h3><p className="muted">Cân bằng theo chương, 20 câu, 30–45 phút.</p></Card>
          <Card><h3>Theo chương / chủ đề</h3><p className="muted">Công nhận một phần của môn học; phù hợp ôn tập.</p></Card>
          <Card><h3>Tổng hợp ngẫu nhiên</h3><p className="muted">Đề tổng hợp, dễ dùng để luyện nhanh.</p></Card>
        </div>
      </div>
    );
  }

  const progress = answers.filter((a) => a.userAnswer.trim() !== '').length;

  return (
    <div className="page">
      <PageHeader
        kicker={`Thi · ${setup.mode}`}
        title="Đề đang làm"
        intro={`${questions.length} câu · ${setup.minutes > 0 ? `${setup.minutes} phút` : 'không giới hạn'}`}
        actions={
          <div className="timer-box">
            <span>{remaining === null ? 'Không giới hạn' : `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`}</span>
            <small>{progress}/{questions.length} đã trả lời</small>
          </div>
        }
      />
      <div className="exam-layout">
        <div className="exam-main">
          {questions.map((q, i) => {
            const a = answerFor(q.id);
            return (
              <Card className="exam-question" key={q.id}>
                <div className="question-meta"><Badge>Câu {i + 1}</Badge><Badge>{q.topic}</Badge><Badge>Độ khó {q.difficulty}/3</Badge></div>
                <h3>{q.prompt}</h3>
                {q.type === 'mcq' ? (
                  <div className="options">
                    {(q.options ?? []).map((opt, j) => (
                      <label key={opt} className="option">
                        <input type="radio" name={`exam-${q.id}`} checked={a.selectedIndex === j} onChange={() => updateAnswer(q.id, opt, j)} />
                        <span>{String.fromCharCode(65 + j)}. {opt}</span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <textarea
                    rows={q.type === 'proof' || q.type === 'short' ? 5 : 2}
                    value={a.userAnswer}
                    placeholder={q.type === 'calculation' ? 'Nhap gia tri...' : 'Viet tra loi...'}
                    onChange={(e) => updateAnswer(q.id, e.target.value)}
                  />
                )}
              </Card>
            );
          })}
          <div className="row">
            <Button variant="primary" onClick={submit}>Nộp bài</Button>
            <span className="muted small">Bạn có thể chỉnh câu trả lời trước khi nộp.</span>
          </div>
        </div>
        <aside className="exam-aside">
          <Card>
            <h3>Danh sách câu</h3>
            <div className="mini-list">
              {questions.map((q, i) => {
                const a = answerFor(q.id);
                return (
                  <div key={q.id} className={a.userAnswer ? 'done' : ''}>
                    <span>{i + 1}</span>{q.id}<span>{a.userAnswer ? '✓' : ''}</span>
                  </div>
                );
              })}
            </div>
          </Card>
          <Card>
            <h3>Lưu ý</h3>
            <ul className="tight small">
              <li>Đề được tạo tự động từ ngân hàng câu hỏi.</li>
              <li>Chấm tự động ngay khi nộp; không xem lời giải giữa bài.</li>
              <li>Hết thời gian sẽ tự nộp.</li>
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}