import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getLesson, getLessonsByChapter } from '../content';
import { CHAPTERS } from '../content/chapters';
import { FORMULA_MAP } from '../content/formulas';
import { getQuestion } from '../data';
import { useAppState } from '../state/useApp';
import { completeLesson, toggleBookmark, updateNote } from '../lib/storage';
import { Blocks } from '../components/Blocks';
import { VideoSection } from '../components/video/VideoSection';
import { Badge, Button, Card, PageHeader } from '../components/ui';
import { fmtDate } from '../lib/format';

export default function LessonPage() {
  const { chapterId, lessonId } = useParams<{ chapterId: string; lessonId: string }>();
  const navigate = useNavigate();
  const { state, update } = useAppState();
  const lesson = lessonId ? getLesson(lessonId) : undefined;
  const chapter = chapterId ? CHAPTERS.find((c) => c.id === chapterId) : undefined;
  const chapterLessons = chapter ? getLessonsByChapter(chapter.id) : [];
  const [draftNote, setDraftNote] = useState(state.notes[lessonId ?? ''] ?? '');
  const [savedNote, setSavedNote] = useState(state.notes[lessonId ?? ''] ?? '');

  const toc = useMemo(() => {
    if (!lesson) return [];
    const idx = (t: string) => lesson.content.findIndex((b) => b.t === t);
    const example = idx('example');
    const exercises = idx('exids');
    const summary = lesson.content.length - 1;
    return [
      { id: 'block-0', label: 'Mở đầu' },
      { id: 'block-1', label: 'Lý thuyết & suy luận' },
      ...(example >= 0 ? [{ id: `block-${example}`, label: 'Ví dụ giải' }] : []),
      ...(exercises >= 0 ? [{ id: `block-${exercises}`, label: 'Bài tập tự luyện' }] : []),
      { id: `block-${summary}`, label: 'Tóm tắt' },
    ];
  }, [lesson]);

  if (!lesson || !chapter) {
    return (
      <div className="page">
        <PageHeader kicker="404" title="Không tìm thấy bài học" intro="Đường dẫn có thể đã thay đổi. Quay lại danh mục học tập." />
        <Link className="btn btn-primary" to="/hoc">Quay lại học tập</Link>
      </div>
    );
  }

  const isDone = Boolean(state.completedLessons[lesson.id]);
  const bookmarked = state.bookmarks.includes(lesson.id);
  const formulas = lesson.formulaIds.map((id) => FORMULA_MAP.get(id)).filter(Boolean);
  const questions = lesson.exerciseIds.map(getQuestion).filter(Boolean);
  const prev = chapterLessons[chapterLessons.findIndex((l) => l.id === lesson.id) - 1];
  const next = chapterLessons[chapterLessons.findIndex((l) => l.id === lesson.id) + 1];

  const saveNote = () => {
    update((s) => updateNote(s, lesson.id, draftNote));
    setSavedNote(draftNote);
  };

  return (
    <div className="page lesson-page">
      <Link to={`/hoc/${chapter.id}`} className="back-link">← Chương {chapter.number}: {chapter.title}</Link>
      <PageHeader
        kicker={`Chương ${chapter.number} · ${lesson.id}`}
        title={lesson.title}
        titleEn={lesson.titleEn}
        intro={lesson.summary}
        actions={
          <>
            <Button variant={bookmarked ? 'secondary' : 'ghost'} onClick={() => update((s) => toggleBookmark(s, lesson.id))}>
              {bookmarked ? 'Đã ghim' : 'Ghim'}
            </Button>
            <Button variant={isDone ? 'secondary' : 'primary'} onClick={() => update((s) => (s.completedLessons[lesson.id] ? s : completeLesson(s, lesson.id)))}>
              {isDone ? 'Đã học' : 'Đánh dấu đã học'}
            </Button>
          </>
        }
      />

      <div className="lesson-layout">
        <article className="lesson-content">
          <div className="lesson-meta-bar">
            <span><Badge>{lesson.minutes} phút</Badge></span>
            <span><Badge>{lesson.objectives.length} mục tiêu</Badge></span>
            <span><Badge>{questions.length} câu hỏi</Badge></span>
            {isDone ? <Badge tone="good">Hoàn thành {fmtDate(new Date(state.completedLessons[lesson.id]).getTime())}</Badge> : null}
          </div>

          <VideoSection lesson={lesson} />

          <div className="objectives-grid">
            <Card>
              <h3>Mục tiêu học tập</h3>
              <ol>{lesson.objectives.map((o, i) => <li key={i}>{o}</li>)}</ol>
            </Card>
            <Card>
              <h3>Kiến thức tiên quyết</h3>
              <ul className="tight">{lesson.prerequisites.map((p, i) => <li key={i}>{p}</li>)}</ul>
              <div className="callout callout-info small">
                <strong>Nếu chưa chắc:</strong> quay lại chương trước hoặc dùng công cụ ma trận/đạo hàm để luyện.
              </div>
            </Card>
          </div>

          <Blocks blocks={lesson.content} />

          <Card className="lesson-summary">
            <h3>Tóm tắt kiến thức</h3>
            <ul>{lesson.keyTakeaways.map((k, i) => <li key={i}>{k}</li>)}</ul>
            <div className="summary-grid">
              <div>
                <strong>Công thức chính</strong>
                <div className="chips">
                  {formulas.map((f) => f ? <Link key={f.id} to={`/cong-thuc?focus=${f.id}`} className="chip">{f.name}</Link> : null)}
                </div>
              </div>
              <div>
                <strong>Bài tập liên quan</strong>
                <div className="chips">
                  {questions.map((q) => q ? <Link key={q.id} to={`/luyen-tap?ids=${encodeURIComponent(q.id)}`} className="chip">{q.id}</Link> : null)}
                </div>
              </div>
            </div>
          </Card>

          <Card className="note-card">
            <h3>Ghi chú của tôi</h3>
            <p className="muted small">Lưu trên thiết bị; không gửi tới server.</p>
            <textarea value={draftNote} onChange={(e) => setDraftNote(e.target.value)} rows={4} placeholder="Viết ghi chú, câu hỏi, kết nối với ví dụ..." />
            <div className="row">
              <Button onClick={saveNote} disabled={draftNote === savedNote}>Lưu ghi chú</Button>
              <span className="muted small">{draftNote === savedNote ? 'Đã đồng bộ' : 'Chưa lưu'}</span>
            </div>
          </Card>

          <div className="lesson-nav">
            {prev ? <Link className="btn btn-secondary" to={`/hoc/${prev.chapterId}/${prev.id}`}>← {prev.id}</Link> : <span />}
            {next ? <Link className="btn btn-primary" to={`/hoc/${next.chapterId}/${next.id}`}>{next.id} →</Link> : <Link className="btn btn-primary" to="/hoc">Xem chương →</Link>}
          </div>
        </article>

        <aside className="lesson-aside">
          <Card className="sticky-card">
            <h3>Mục lục</h3>
            <nav className="toc">
              {toc.map((t) => <a key={t.id} href={`#${t.id}`}>{t.label}</a>)}
            </nav>
            <hr />
            <h3>Vị trí trong chương</h3>
            <div className="chapter-progress-mini">
              <span>{chapterLessons.findIndex((l) => l.id === lesson.id) + 1}/{chapterLessons.length}</span>
              <div className="track track-accent"><div className="fill fill-accent" style={{ width: `${((chapterLessons.findIndex((l) => l.id === lesson.id) + 1) / chapterLessons.length) * 100}%` }} /></div>
            </div>
            <ul className="mini-lessons">
              {chapterLessons.map((l) => (
                <li key={l.id} className={l.id === lesson.id ? 'active' : ''}>
                  <Link to={`/hoc/${l.chapterId}/${l.id}`}>{l.id}</Link>
                </li>
              ))}
            </ul>
            <hr />
            <h3>Tham khảo</h3>
            <ul className="refs">
              {lesson.references.map((r, i) => (
                <li key={i}>
                  <Badge tone={r.kind === 'hcmut' ? 'accent' : 'neutral'}>{r.kind === 'hcmut' ? 'HCMUT' : r.kind === 'textbook' ? 'Giáo trình' : 'Bổ trợ'}</Badge>
                  <div><strong>{r.author}</strong>. {r.title} ({r.year}). {r.locator}</div>
                  {r.url ? <a href={r.url} target="_blank" rel="noreferrer">Nguồn</a> : null}
                </li>
              ))}
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}