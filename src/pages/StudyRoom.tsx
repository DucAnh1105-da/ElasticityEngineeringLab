import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { LESSONS } from '../content';
import { FORMULAS } from '../content/formulas';
import { useAppState } from '../state/useApp';
import { Badge, Button, Card, EmptyState, PageHeader } from '../components/ui';
import { MathView } from '../components/Math';
import { completedLessonCount, overallAccuracyAll, totalAnswered } from '../lib/progress';
import { download, fmtPct } from '../lib/format';

const FLASHCARD_ID = (id: string) => `formula-${id}`;

export default function StudyRoom() {
  const { state, update, exportJson, importJson, reset } = useAppState();
  const [selected, setSelected] = useState(LESSONS[0]?.id ?? '');
  const [draft, setDraft] = useState(state.notes[selected] ?? '');
  const [flashIndex, setFlashIndex] = useState(0);
  const [importError, setImportError] = useState('');

  const done = completedLessonCount(state);
  const acc = overallAccuracyAll(state);
  const cards = FORMULAS.slice(0, 12);
  const card = cards[flashIndex % cards.length];
  const flashState = state.flashcards[FLASHCARD_ID(card.id)];
  const note = state.notes[selected] ?? '';

  const saveNote = () => {
    update((s) => ({ ...s, notes: { ...s.notes, [selected]: draft } }));
  };

  const onImport = async (file: File | undefined) => {
    setImportError('');
    if (!file) return;
    try {
      importJson(await file.text());
    } catch {
      setImportError('Không đọc được tệp JSON.');
    }
  };

  const exported = exportJson();

  return (
    <div className="page">
      <PageHeader
        kicker="Study Room"
        title="Phòng học cá nhân"
        titleEn="Notes, bookmarks, flashcards and local data"
        intro="Toàn bộ dữ liệu lưu trên trình duyệt (localStorage). Có thể xuất/nhập khối JSON để sao lưu hoặc chuyển máy."
        actions={<Badge>{done}/{LESSONS.length} bài</Badge>}
      />

      <div className="grid-3">
        <Card><h3>Tiến độ</h3><div className="result-list">
          <div><span>Bài học đã hoàn thành</span><strong>{done}/{LESSONS.length}</strong></div>
          <div><span>Lượt trả lời</span><strong>{totalAnswered(state)}</strong></div>
          <div><span>Độ chính xác</span><strong>{fmtPct(acc)}</strong></div>
          <div><span>Đề đã nộp</span><strong>{state.exams.length}</strong></div>
        </div></Card>
        <Card><h3>Bookmarks ({state.bookmarks.length})</h3>
          {state.bookmarks.length === 0 ? <p className="muted">Chưa ghim bài học nào.</p> : (
            <ul className="tight">
              {state.bookmarks.map((id) => {
                const lesson = LESSONS.find((l) => l.id === id);
                return <li key={id}><Link to={`/hoc/${lesson?.chapterId ?? 'ch1'}/${id}`}>{lesson?.title ?? id}</Link></li>;
              })}
            </ul>
          )}
        </Card>
        <Card><h3>Flashcards ({Object.keys(state.flashcards).length})</h3>
          <p className="muted small">Dùng bộ 12 công thức đầu tiên; trạng thái được lưu theo card.</p>
        </Card>
      </div>

      <div className="grid-2">
        <Card>
          <h3>Ghi chú theo bài</h3>
          <div className="note-picker">
            <select className="input" value={selected} onChange={(e) => { setSelected(e.target.value); setDraft(state.notes[e.target.value] ?? ''); }}>
              {LESSONS.map((l) => <option key={l.id} value={l.id}>{l.id} — {l.title}</option>)}
            </select>
          </div>
          <textarea className="input" rows={7} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Viết ghi chú, câu hỏi, liên hệ ví dụ..." />
          <div className="row">
            <Button onClick={saveNote}>Lưu ghi chú</Button>
            <span className="muted small">{note === draft ? 'Đã đồng bộ' : 'Chưa lưu'}</span>
          </div>
        </Card>

        <Card>
          <h3>Flashcards</h3>
          <div className="flashcard">
            <div className="flashcard-side">
              <Badge tone="accent">{card.id}</Badge>
              <h4>{card.name}</h4>
              <p className="muted small">{card.nameEn}</p>
            </div>
            <MathView tex={card.tex} display />
            <p className="muted small"><strong>Điều kiện:</strong> {card.conditions}</p>
          </div>
          <div className="row">
            <Button variant="ghost" onClick={() => setFlashIndex((i) => Math.max(0, i - 1))} disabled={flashIndex === 0}>←</Button>
            <Button
              variant={flashState?.status === 'known' ? 'secondary' : 'primary'}
              onClick={() => update((s) => ({ ...s, flashcards: { ...s.flashcards, [FLASHCARD_ID(card.id)]: { status: 'known', due: null, lastReviewed: new Date().toISOString() } } }))}
            >Đã nhớ</Button>
            <Button
              variant="secondary"
              onClick={() => update((s) => ({ ...s, flashcards: { ...s.flashcards, [FLASHCARD_ID(card.id)]: { status: 'learning', due: null, lastReviewed: new Date().toISOString() } } }))}
            >Đang học</Button>
            <Button
              variant="ghost"
              onClick={() => update((s) => ({ ...s, flashcards: { ...s.flashcards, [FLASHCARD_ID(card.id)]: { status: 'new', due: null, lastReviewed: new Date().toISOString() } } }))}
            >Mới</Button>
            <Button variant="ghost" onClick={() => setFlashIndex((i) => i + 1)}>→</Button>
          </div>
        </Card>
      </div>

      <Card>
        <h3>Quản lý dữ liệu</h3>
        <div className="row">
          <Button variant="secondary" onClick={() => download('mechanics-elasticity-state.json', exported, 'application/json')}>Xuất JSON</Button>
          <label className="btn btn-secondary">
            <input type="file" accept="application/json" style={{ display: 'none' }} onChange={(e) => onImport(e.target.files?.[0])} />
            Nhập JSON
          </label>
          <Button variant="danger" onClick={reset}>Xoá toàn bộ</Button>
        </div>
        {importError ? <p className="warn">{importError}</p> : null}
        <p className="muted small">Định dạng: {`{app: "mechanics-of-elasticity", version: 1, state: {...}}`}. Chỉ nhập tệp do ứng dụng này tạo hoặc tương thích.</p>
      </Card>

      <EmptyState
        title="Chưa có ghi chú nào cho bài này"
        hint={note === '' ? 'Bắt đầu ghi chú để không quên ý chính.' : undefined}
      />
    </div>
  );
}