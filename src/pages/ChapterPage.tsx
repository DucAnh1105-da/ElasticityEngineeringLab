import { Link, useParams } from 'react-router-dom';
import { CHAPTERS } from '../content/chapters';
import { getLessonsByChapter } from '../content';
import { FORMULA_MAP } from '../content/formulas';
import { QUESTIONS } from '../data';
import { useAppState } from '../state/useApp';
import { Badge, Button, Card, PageHeader } from '../components/ui';
import { MathView } from '../components/Math';

export default function ChapterPage() {
  const { chapterId } = useParams<{ chapterId: string }>();
  const { state } = useAppState();
  const chapter = CHAPTERS.find((c) => c.id === chapterId);
  if (!chapter) {
    return (
      <div className="page">
        <PageHeader kicker="404" title="Không tìm thấy chương" intro="Kiểm tra đường dẫn hoặc quay lại danh mục." />
        <Link className="btn btn-primary" to="/hoc">Danh mục học tập</Link>
      </div>
    );
  }

  const lessons = getLessonsByChapter(chapter.id);
  const questions = QUESTIONS.filter((q) => q.chapterId === chapter.id);
  const done = lessons.filter((l) => state.completedLessons[l.id]).length;
  const formulas = chapter.keyFormulaIds.map((id) => FORMULA_MAP.get(id)).filter(Boolean);

  return (
    <div className="page">
      <Link to="/hoc" className="back-link">← Danh mục học tập</Link>
      <PageHeader
        kicker={`Chương ${chapter.number} · ${chapter.id}`}
        title={chapter.title}
        titleEn={chapter.titleEn}
        intro={chapter.summary}
        actions={
          <>
            <Badge tone={done === lessons.length ? 'good' : 'accent'}>{done}/{lessons.length} bài</Badge>
            <Link className="btn btn-primary" to={`/luyen-tap?chapter=${chapter.id}`}>Luyện chương</Link>
          </>
        }
      />

      <div className="objectives-grid">
        <Card><h3>Mục tiêu chương</h3><ol>{chapter.goals.map((g, i) => <li key={i}>{g}</li>)}</ol></Card>
        <Card><h3>Tiên quyết</h3><ul className="tight">{chapter.prerequisites.map((p, i) => <li key={i}>{p}</li>)}</ul></Card>
        <Card><h3>Lỗi thường gặp</h3><ul className="tight">{chapter.commonMistakes.map((m, i) => <li key={i}>{m}</li>)}</ul></Card>
      </div>

      <div className="grid-2">
        <Card>
          <h3>Bài học trong chương</h3>
          <div className="mini-list">
            {lessons.map((l) => (
              <Link to={`/hoc/${l.chapterId}/${l.id}`} className={state.completedLessons[l.id] ? 'done' : ''} key={l.id}>
                <span>{l.id}</span>{l.title}<span>{state.completedLessons[l.id] ? '✓' : ''}</span>
              </Link>
            ))}
          </div>
        </Card>
        <Card>
          <h3>Công thức chính</h3>
          <div className="chips">
            {formulas.map((f) => f ? <Link key={f.id} to={`/cong-thuc?focus=${f.id}`} className="chip">{f.name}</Link> : null)}
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Câu hỏi</th><th>Chủ đề</th><th>Dạng</th><th>Độ khó</th></tr></thead>
              <tbody>
                {questions.slice(0, 12).map((q) => (
                  <tr key={q.id}><td><Link to={`/luyen-tap?ids=${q.id}`}>{q.id}</Link></td><td>{q.topic}</td><td>{q.type}</td><td>{q.difficulty}/3</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted small">{questions.length} câu hỏi trong chương.</p>
        </Card>
      </div>

      <Card>
        <h3>Điều hướng</h3>
        <div className="row">
          <Link className="btn btn-secondary" to="/hoc">← Danh mục</Link>
          {formulas[0] ? <Link className="btn btn-ghost" to={`/cong-thuc?focus=${formulas[0].id}`}>Công thức đầu tiên</Link> : null}
          <Link className="btn btn-primary" to={`/luyen-tap?chapter=${chapter.id}`}>Luyện tập chương</Link>
        </div>
      </Card>
    </div>
  );
}