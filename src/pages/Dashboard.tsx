import { Link } from 'react-router-dom';
import { CHAPTERS } from '../content/chapters';
import { LESSONS } from '../content';
import { QUESTIONS } from '../data';
import { useAppState } from '../state/useApp';
import {
  chapterProgress,
  completedLessonCount,
  examAverage,
  nextLesson,
  overallAccuracy,
  totalAnswered,
  weakTopics,
} from '../lib/progress';
import { computeMasterySummary } from '../lib/scoring';
import { Badge, Card, PageHeader, ProgressBar, Stat } from '../components/ui';
import { fmtPct } from '../lib/format';

export default function Dashboard() {
  const { state } = useAppState();
  const done = completedLessonCount(state);
  const total = LESSONS.length;
  const acc = overallAccuracy(state);
  const avgExam = examAverage(state);
  const next = nextLesson(state);
  const progress = chapterProgress(state);
  const summary = computeMasterySummary(
    state.attempts.map((a) => ({
      questionId: a.questionId,
      topic: a.topic,
      chapterId: a.chapterId,
      correct: a.correct,
      score: a.score,
      maxScore: a.maxScore,
      difficulty: a.difficulty,
      timestamp: a.timestamp,
    })),
  );
  const weak = weakTopics(state, 5);
  const recent = state.activity.slice(0, 8);

  return (
    <div className="page">
      <PageHeader
        kicker="HCMUT · Lý thuyết đàn hồi · AS2011"
        title="Mechanics of Elasticity"
        titleEn="Lý thuyết đàn hồi — nền tảng học tập có tính toán"
        intro="Nội dung Core bám theo chương trình và slide AS2011, kèm công cụ tensor, FEM 1D và ngân hàng bài tập có chấm điểm. Toàn bộ dữ liệu học tập lưu trên thiết bị."
        actions={
          <>
            <Link className="btn btn-primary" to="/hoc">Bắt đầu học</Link>
            <Link className="btn btn-secondary" to="/luyen-tap">Luyện tập</Link>
          </>
        }
      />

      <div className="hero-grid">
        <section className="hero-card">
          <div className="hero-eyebrow">Core curriculum · 8 chương · 14 bài học · 61 câu hỏi</div>
          <h2>Đọc hiểu, giải bài và kiểm chứng kết quả — trong cùng một quy trình.</h2>
          <p>
            Mỗi bài học có mục tiêu, tiên quyết, suy luận, ví dụ, bài tập và công thức. Các câu hỏi được chấm
            theo từ khóa/tính chính xác, cập nhật mức độ thành thạo và gợi ý ôn tập.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-light" to={next ? `/hoc/${next.chapterId}/${next.id}` : '/hoc'}>
              {next ? 'Tiếp theo: ' : 'Khám phá '}{next?.title ?? 'chương 1'}
            </Link>
            <Link className="btn btn-ghost-light" to="/fem">Mở FEM Demonstrator</Link>
          </div>
          <div className="hero-stats">
            <Stat label="Bài học đã hoàn thành" value={`${done}/${total}`} tone="accent" />
            <Stat label="Độ chính xác luyện tập" value={fmtPct(acc)} />
            <Stat label="Số câu đã trả lời" value={totalAnswered(state)} />
            <Stat label="Điểm thi trung bình" value={avgExam === null ? '—' : fmtPct(avgExam)} />
          </div>
        </section>

        <aside className="hero-side">
          <Card className="side-card">
            <div className="side-head">
              <h2>Tiếp tục học</h2>
              <Badge tone="accent">{done}/{total}</Badge>
            </div>
            {next ? (
              <>
                <div className="side-meta">{next.chapterId} · {next.minutes} phút</div>
                <h3>{next.title}</h3>
                <p className="muted">{next.summary.slice(0, 180)}…</p>
                <Link className="btn btn-primary btn-block" to={`/hoc/${next.chapterId}/${next.id}`}>Học tiếp</Link>
              </>
            ) : (
              <>
                <h3>Bạn đã hoàn thành toàn bộ bài học.</h3>
                <p className="muted">Thử thi thử hoặc luyện tập theo chủ đề yếu để duy trì kết quả.</p>
                <Link className="btn btn-secondary btn-block" to="/thi">Tạo đề thi</Link>
              </>
            )}
            <div className="side-progress">
              <ProgressBar value={done} max={total} label="Tiến độ chung" />
            </div>
          </Card>

          <Card className="side-card">
            <div className="side-head">
              <h2>Điểm yếu cần quan tâm</h2>
              <Badge>{weak.length}</Badge>
            </div>
            {weak.length === 0 ? (
              <p className="muted">Chưa có dữ liệu điểm yếu. Làm vài câu hỏi để hệ thống ghi nhận.</p>
            ) : (
              <ul className="weak-list">
                {weak.map((w) => (
                  <li key={w.topic}>
                    <div>
                      <Link to={`/luyen-tap?topic=${encodeURIComponent(w.topic)}`}>{w.topic}</Link>
                      <div className="muted small">{w.chapterId} · {w.mastery.shortLabel}</div>
                    </div>
                    <Badge tone={w.mastery.id === 'review' ? 'bad' : 'warn'}>{w.mastery.shortLabel}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </aside>
      </div>

      <div className="grid-3">
        <Card>
          <div className="side-head"><h2>Modules</h2><Badge>7</Badge></div>
          <div className="module-list">
            <Link to="/hoc"><span>Học tập</span><small>8 chương, 14 bài</small></Link>
            <Link to="/cong-thuc"><span>Công thức</span><small>60 công thức</small></Link>
            <Link to="/luyen-tap"><span>Luyện tập</span><small>Theo chương/chủ đề/dạng</small></Link>
            <Link to="/thi"><span>Thi thử</span><small>Giữa kỳ/cuối kỳ/ chương</small></Link>
            <Link to="/cong-cu"><span>Công cụ</span><small>Tensor, Hooke, ma trận</small></Link>
            <Link to="/fem"><span>FEM 1D</span><small>Trục bar</small></Link>
            <Link to="/code"><span>Mã</span><small>Python/MATLAB</small></Link>
          </div>
        </Card>

        <Card>
          <div className="side-head"><h2>Mức độ thành thạo</h2><Badge tone={summary.average >= 0.8 ? 'good' : 'warn'}>{fmtPct(summary.average)}</Badge></div>
          <div className="mastery-bars">
            {Object.entries(summary.counts).map(([key, value]) => (
              <div key={key} className="mastery-row">
                <span>{key}</span>
                <div className="track track-accent"><div className="fill fill-accent" style={{ width: `${Math.min(100, value * 18)}%` }} /></div>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
          <p className="muted small">Cộng dồn các chủ đề có luyện tập; chủ đề chưa làm chưa xuất hiện trong bảng.</p>
        </Card>

        <Card>
          <div className="side-head"><h2>Hoạt động gần đây</h2><Badge>{recent.length}</Badge></div>
          {recent.length === 0 ? (
            <p className="muted">Chưa có hoạt động. Hãy mở một bài học hoặc trả lời câu hỏi.</p>
          ) : (
            <ul className="activity-list">
              {recent.map((a) => <li key={a.id}><span className="activity-dot" /><span>{a.label}</span><time>{new Date(a.timestamp).toLocaleDateString('vi-VN')}</time></li>)}
            </ul>
          )}
        </Card>
      </div>

      <section className="section">
        <div className="section-head">
          <h2>Learning Roadmap</h2>
          <Link to="/hoc" className="muted">Xem toàn bộ chương →</Link>
        </div>
        <div className="roadmap">
          {CHAPTERS.map((ch) => {
            const p = progress.get(ch.id) ?? { done: 0, total: ch.lessons.length, accuracy: 0 };
            return (
              <Link to={`/hoc/${ch.id}`} className="roadmap-card" key={ch.id}>
                <div className="roadmap-top">
                  <span className="roadmap-num">Ch.{ch.number}</span>
                  <strong>{p.done}/{p.total} bài</strong>
                </div>
                <h3>{ch.title}</h3>
                <p className="muted small">{ch.summary}</p>
                <ProgressBar value={p.done} max={p.total} tone={p.done === p.total ? 'good' : 'accent'} />
                <div className="roadmap-foot">
                  <Badge>{ch.lessons.length} bài học</Badge>
                  <Badge tone="neutral">{fmtPct(p.accuracy)} đúng</Badge>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Dữ liệu thật, không số liệu demo</h2>
          <Badge>{QUESTIONS.length} câu hỏi</Badge>
        </div>
        <div className="grid-3">
          <Card><h3>Bài học</h3><p className="muted">{LESSONS.length} bài, mỗi bài có {new Set(LESSONS.flatMap((l) => l.exerciseIds)).size} câu liên quan.</p></Card>
          <Card><h3>Luyện tập/Thi</h3><p className="muted">{totalAnswered(state)} lượt trả lời, {state.exams.length} đề đã nộp.</p></Card>
          <Card><h3>Công cụ</h3><p className="muted">Tensor, Stress–Strain, Ma trận và FEM 1D có kiểm chứng bằng nghiệm giải tích.</p></Card>
        </div>
      </section>
    </div>
  );
}