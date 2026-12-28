import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { LESSONS } from '../content';
import { CHAPTERS } from '../content/chapters';
import { FORMULAS } from '../content/formulas';
import { QUESTIONS } from '../data';
import { normalizeVN } from '../lib/scoring';
import { Badge, Card, EmptyState, PageHeader } from '../components/ui';

type Type = 'all' | 'lesson' | 'formula' | 'question' | 'chapter';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const qParam = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(qParam);
  const [type, setType] = useState<Type>('all');
  useEffect(() => { setQuery(qParam); }, [qParam]);
  const q = normalizeVN(query);
  const active = q.length > 0;

  const results = useMemo(() => {
    if (!active) return { lessons: [], formulas: [], questions: [], chapters: [] };
    const match = (fields: string[]) => fields.some((f) => normalizeVN(f).includes(q));
    return {
      lessons: LESSONS.filter((l) => match([l.title, l.titleEn, l.summary, ...l.objectives, ...l.keyTakeaways])),
      formulas: FORMULAS.filter((f) => match([f.name, f.nameEn, f.conditions, f.note ?? '', f.tex])),
      questions: QUESTIONS.filter((x) => match([x.prompt, x.topic, x.concept, x.solution, x.hint])),
      chapters: CHAPTERS.filter((c) => match([c.title, c.titleEn, c.summary, ...c.goals, ...c.commonMistakes])),
    };
  }, [q, active]);

  const filtered = type === 'all' ? results : type === 'lesson' ? { lessons: results.lessons, formulas: [], questions: [], chapters: [] } : type === 'formula' ? { lessons: [], formulas: results.formulas, questions: [], chapters: [] } : type === 'question' ? { lessons: [], formulas: [], questions: results.questions, chapters: [] } : { lessons: [], formulas: [], questions: [], chapters: results.chapters };
  const total = filtered.lessons.length + filtered.formulas.length + filtered.questions.length + filtered.chapters.length;

  return (
    <div className="page">
      <PageHeader
        kicker="Search"
        title="Tìm kiếm toàn văn"
        titleEn="Lessons, formulas, questions and chapters"
        intro="Tìm theo tiếng Việt có dấu/không dấu, tên công thức, prompt câu hỏi, lời giải và chủ đề."
        actions={<Badge>{total} kết quả</Badge>}
      />
      <Card className="search-box">
        <input className="input input-large" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Nhập từ khóa, ví dụ: Hooke, Airy, biến dạng..." aria-label="Tìm kiếm" autoFocus />
        <div className="segmented">
          {(['all', 'lesson', 'formula', 'question', 'chapter'] as const).map((t) => (
            <button key={t} className={type === t ? 'active' : ''} onClick={() => setType(t)}>
              {t === 'all' ? 'Tất cả' : t === 'lesson' ? 'Bài học' : t === 'formula' ? 'Công thức' : t === 'question' ? 'Câu hỏi' : 'Chương'}
            </button>
          ))}
        </div>
      </Card>

      {!active ? <Card><EmptyState title="Nhập một từ khóa" hint="Hệ thống sẽ tìm trong bài học, công thức, câu hỏi và chương." /></Card> : null}

      {active && total > 0 ? (
        <div className="search-results">
          {filtered.lessons.length > 0 ? <section className="section"><h2>Bài học ({filtered.lessons.length})</h2>
            <div className="search-list">{filtered.lessons.map((l) => (
              <Link to={`/hoc/${l.chapterId}/${l.id}`} className="search-item" key={l.id}>
                <div><Badge>{l.chapterId}</Badge><strong>{l.title}</strong><p className="muted small">{l.summary.slice(0, 180)}…</p></div>
                <span className="arrow">→</span>
              </Link>
            ))}</div>
          </section> : null}
          {filtered.formulas.length > 0 ? <section className="section"><h2>Công thức ({filtered.formulas.length})</h2>
            <div className="search-list">{filtered.formulas.map((f) => (
              <Link to={`/cong-thuc?focus=${f.id}`} className="search-item" key={f.id}>
                <div><Badge tone="accent">{f.id}</Badge><strong>{f.name}</strong><p className="muted small">{f.nameEn} · {f.conditions}</p></div>
                <span className="arrow">→</span>
              </Link>
            ))}</div>
          </section> : null}
          {filtered.questions.length > 0 ? <section className="section"><h2>Câu hỏi ({filtered.questions.length})</h2>
            <div className="search-list">{filtered.questions.map((x) => (
              <Link to={`/luyen-tap?ids=${x.id}`} className="search-item" key={x.id}>
                <div><Badge>{x.chapterId}</Badge><Badge>{x.type}</Badge><strong>{x.prompt}</strong><p className="muted small">{x.topic}</p></div>
                <span className="arrow">→</span>
              </Link>
            ))}</div>
          </section> : null}
          {filtered.chapters.length > 0 ? <section className="section"><h2>Chương ({filtered.chapters.length})</h2>
            <div className="search-list">{filtered.chapters.map((c) => (
              <Link to={`/hoc/${c.id}`} className="search-item" key={c.id}>
                <div><Badge>Ch.{c.number}</Badge><strong>{c.title}</strong><p className="muted small">{c.summary}</p></div>
                <span className="arrow">→</span>
              </Link>
            ))}</div>
          </section> : null}
        </div>
      ) : null}

      {active && total === 0 ? <Card><EmptyState title="Không tìm thấy kết quả" hint="Thử từ khóa khác hoặc bỏ bộ lọc." /></Card> : null}
    </div>
  );
}