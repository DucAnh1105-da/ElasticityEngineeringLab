import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FORMULAS } from '../content/formulas';
import { CHAPTERS } from '../content/chapters';
import { LESSONS } from '../content';
import { Badge, Card, PageHeader } from '../components/ui';
import { MathView } from '../components/Math';

export default function FormulasPage() {
  const [params, setParams] = useSearchParams();
  const focus = params.get('focus') ?? '';
  const [chapter, setChapter] = useState(focus && FORMULAS.some((f) => f.id === focus) ? (FORMULAS.find((f) => f.id === focus)?.chapterId ?? 'all') : 'all');
  const [query, setQuery] = useState('');
  const focused = FORMULAS.find((f) => f.id === focus);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULAS.filter((f) => {
      if (chapter !== 'all' && f.chapterId !== chapter) return false;
      if (!q) return true;
      return [f.name, f.nameEn, f.conditions, f.note ?? '', f.tex].some((field) => field.toLowerCase().includes(q));
    });
  }, [chapter, query]);

  const lessonFor = (id: string) => LESSONS.find((l) => l.formulaIds.includes(id));

  return (
    <div className="page">
      <PageHeader
        kicker="Formula Bank"
        title="Sổ công thức"
        titleEn="60 formulas from index notation to Kirchhoff plates"
        intro="Mỗi công thức có điều kiện áp dụng, ký hiệu và nguồn. Công thức không phù hợp điều kiện không được dùng để suy ra kết quả."
        actions={<Badge>{FORMULAS.length} công thức</Badge>}
      />

      {focused ? (
        <Card className="focus-banner">
          <div>
            <Badge tone="accent">Đang tra cứu</Badge>
            <h2>{focused.name}</h2>
            <p className="muted">{focused.nameEn} · {CHAPTERS.find((c) => c.id === focused.chapterId)?.title}</p>
          </div>
          <div className="row">
            <Link className="btn btn-primary" to={`/hoc/${focused.chapterId}`}>Mở chương</Link>
            <button className="btn btn-ghost" onClick={() => setParams({})}>Bỏ lọc</button>
          </div>
        </Card>
      ) : null}

      <div className="toolbar">
        <input
          className="input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm công thức, tên, điều kiện..."
          aria-label="Tìm công thức"
        />
        <select className="input" value={chapter} onChange={(e) => setChapter(e.target.value)} aria-label="Lọc theo chương">
          <option value="all">Tất cả chương</option>
          {CHAPTERS.map((c) => <option key={c.id} value={c.id}>Ch.{c.number} — {c.title}</option>)}
        </select>
        <Badge>{list.length} kết quả</Badge>
      </div>

      <div className="formula-grid">
        {list.map((f) => {
          const lesson = lessonFor(f.id);
          return (
            <Card className="formula-card" key={f.id} id={f.id}>
              <div className="formula-head">
                <Badge tone="accent">Ch.{CHAPTERS.find((c) => c.id === f.chapterId)?.number}</Badge>
                <span className="muted small">{f.id}</span>
              </div>
              <h3>{f.name}</h3>
              <div className="formula-en">{f.nameEn}</div>
              <MathView tex={f.tex} display />
              <div className="formula-meta">
                <div><strong>Điều kiện</strong><span>{f.conditions}</span></div>
                {f.note ? <div><strong>Ghi chú</strong><span>{f.note}</span></div> : null}
              </div>
              <div className="formula-actions">
                {lesson ? <Link className="btn btn-secondary btn-small" to={`/hoc/${lesson.chapterId}/${lesson.id}`}>Đọc trong bài</Link> : <Link className="btn btn-secondary btn-small" to={`/hoc/${f.chapterId}`}>Mở chương</Link>}
                <Link className="btn btn-ghost btn-small" to={`/luyen-tap?topic=${encodeURIComponent(f.name)}`}>Luyện tương tự</Link>
              </div>
            </Card>
          );
        })}
      </div>
      {list.length === 0 ? <Card><p className="muted">Không có công thức khớp.</p></Card> : null}
    </div>
  );
}