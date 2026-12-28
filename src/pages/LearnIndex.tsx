import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CHAPTERS } from '../content/chapters';
import { LESSONS, getLessonsByChapter } from '../content';
import { QUESTIONS } from '../data';
import { useAppState } from '../state/useApp';
import { Badge, Card, PageHeader, ProgressBar } from '../components/ui';
import { completedLessonCount } from '../lib/progress';

export default function LearnIndex() {
  const { state } = useAppState();
  const [chapterFilter, setChapterFilter] = useState('all');
  const done = completedLessonCount(state);
  const lessons = useMemo(
    () => LESSONS.filter((l) => chapterFilter === 'all' || l.chapterId === chapterFilter),
    [chapterFilter],
  );
  const counts = new Map<string, number>();
  for (const q of QUESTIONS) counts.set(q.chapterId, (counts.get(q.chapterId) ?? 0) + 1);

  return (
    <div className="page">
      <PageHeader
        kicker="Curriculum Map"
        title="Học tập theo chương"
        titleEn="Curriculum, dependencies and lesson map"
        intro="Core bám sát 8 chương của AS2011. Prerequisites nằm ngoài môn học nhưng cần để đọc tensor/đạo hàm; Supplementary chỉ là bổ trợ, không thay thế nội dung chính thức."
        actions={<Badge tone="accent">{done}/{LESSONS.length} bài học</Badge>}
      />

      <section className="section">
        <div className="section-head"><h2>Bản đồ nội dung và phân loại</h2><Badge>Core / Prereq / Supplementary</Badge></div>
        <div className="grid-3">
          <Card className="class-card class-core">
            <h3>Core — phạm vi môn học</h3>
            <p>Tensor và ký hiệu; trạng thái ứng suất; biến dạng; Hooke; cân bằng; phương trình cơ bản; điều kiện biên; bài toán 2D/3D; năng lượng/phân tích; FEM trong chương trình.</p>
            <ul className="tight">
              {CHAPTERS.map((c) => <li key={c.id}><Link to={`/hoc/${c.id}`}>Ch.{c.number}. {c.title}</Link></li>)}
            </ul>
          </Card>
          <Card className="class-card class-pre">
            <h3>Prerequisites — kiến thức nền</h3>
            <ul className="tight">
              <li>Đại số vector, ma trận 3×3, định thức, nghịch đảo.</li>
              <li>Đạo hàm riêng, đạo hàm bậc hai, khai triển Taylor.</li>
              <li>Đại số tuyến tính: hệ phương trình, khử Gauss.</li>
              <li>Ký hiệu khoa học và đơn vị (SI, MPa, GPa).</li>
            </ul>
            <p className="muted small">Các chủ đề này không dạy lại đầy đủ; bài học sẽ ghi rõ nơi cần.</p>
          </Card>
          <Card className="class-card class-supp">
            <h3>Supplementary — bổ trợ, không phải Core</h3>
            <ul className="tight">
              <li>Giới thiệu FEM và mã Python/MATLAB để hiểu thuật toán.</li>
              <li>So sánh với các phương pháp khác trong cơ học tính toán.</li>
              <li>Ứng dụng kỹ thuật minh họa (không mở rộng thành CAE tổng quát).</li>
            </ul>
            <p className="muted small">Mọi nội dung bổ trợ đều ghi rõ mục đích và liên hệ với môn học.</p>
          </Card>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Chương trình 8 chương</h2>
          <div className="filter-row">
            <select value={chapterFilter} onChange={(e) => setChapterFilter(e.target.value)} aria-label="Lọc chương">
              <option value="all">Tất cả chương</option>
              {CHAPTERS.map((c) => <option key={c.id} value={c.id}>Ch.{c.number} — {c.title}</option>)}
            </select>
            <Badge>{lessons.length} bài</Badge>
          </div>
        </div>

        <div className="chapter-list">
          {CHAPTERS.map((ch) => {
            const chLessons = getLessonsByChapter(ch.id);
            const chDone = chLessons.filter((l) => state.completedLessons[l.id]).length;
            return (
              <Card className="chapter-row" key={ch.id}>
                <div className="chapter-num">Ch.{ch.number}</div>
                <div className="chapter-main">
                  <div className="chapter-title-row">
                    <h3><Link to={`/hoc/${ch.id}`}>{ch.title}</Link></h3>
                    <Badge tone={chDone === chLessons.length ? 'good' : 'accent'}>{chDone}/{chLessons.length}</Badge>
                  </div>
                  <p className="muted">{ch.summary}</p>
                  <div className="chapter-meta">
                    <Badge>{chLessons.length} bài</Badge>
                    <Badge>{counts.get(ch.id) ?? 0} câu</Badge>
                    <Badge>{ch.keyFormulaIds.length} công thức</Badge>
                  </div>
                  <div className="chapter-goals">
                    <strong>Mục tiêu:</strong>
                    <ul>{ch.goals.slice(0, 3).map((g, i) => <li key={i}>{g}</li>)}</ul>
                  </div>
                  <details className="chapter-mistakes">
                    <summary>Lỗi thường gặp trong chương</summary>
                    <ul>{ch.commonMistakes.map((m, i) => <li key={i}>{m}</li>)}</ul>
                  </details>
                </div>
                <div className="chapter-side">
                  <ProgressBar value={chDone} max={chLessons.length} label="Tiến độ" />
                  <Link className="btn btn-secondary btn-block" to={`/hoc/${ch.id}`}>Điều hướng</Link>
                  <Link className="btn btn-ghost btn-block" to={`/luyen-tap?chapter=${ch.id}`}>Luyện chương</Link>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="section-head"><h2>Danh sách bài học</h2><Badge>{lessons.length}</Badge></div>
        <div className="lesson-table">
          {lessons.map((l) => {
            const qs = l.exerciseIds.length;
            return (
              <Link to={`/hoc/${l.chapterId}/${l.id}`} className="lesson-table-row" key={l.id}>
                <div className="lesson-id">{l.id}</div>
                <div className="lesson-title">
                  <strong>{l.title}</strong>
                  <span className="muted small">{l.titleEn}</span>
                </div>
                <div className="lesson-min">{l.minutes} phút</div>
                <div className="lesson-ex">{qs} câu</div>
                <div className="lesson-state">
                  {state.completedLessons[l.id] ? <Badge tone="good">Đã học</Badge> : <Badge>Chưa học</Badge>}
                </div>
                <span className="arrow">→</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="section-head"><h2>Dependency graph (đơn giản)</h2><Badge>Chương → bài</Badge></div>
        <div className="dependency">
          {CHAPTERS.map((ch, i) => (
            <div className="dep-node" key={ch.id}>
              <div className="dep-arrow">{i === 0 ? 'đầu vào' : `Từ Ch.${CHAPTERS[i - 1].number}`}</div>
              <Link to={`/hoc/${ch.id}`}>Ch.{ch.number}. {ch.title}</Link>
              <div className="muted small">{ch.prerequisites.join(' · ')}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}