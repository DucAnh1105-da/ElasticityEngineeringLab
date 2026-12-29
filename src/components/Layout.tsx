import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAppState } from '../state/useApp';
import { completedLessonCount, overallAccuracy, totalAnswered } from '../lib/progress';
import { LESSONS } from '../content';
import { Badge } from '../components/ui';

const items = [
  { to: '/hoc', label: 'Học tập', hint: '8 chương · 14 bài' },
  { to: '/video-thuvien', label: 'Thư viện video', hint: '28 video · 14 bài' },
  { to: '/cong-thuc', label: 'Công thức', hint: '60 công thức' },
  { to: '/luyen-tap', label: 'Luyện tập', hint: 'Theo chương/chủ đề' },
  { to: '/thi', label: 'Thi thử', hint: 'Giữa kỳ/cuối kỳ' },
  { to: '/cong-cu', label: 'Công cụ', hint: 'Tensor/Hooke/Ma trận' },
  { to: '/fem', label: 'FEM 1D', hint: 'Minh họa & tính toán' },
  { to: '/code', label: 'Mã', hint: 'Python/MATLAB' },
  { to: '/phien-dam', label: 'Phòng học', hint: 'Ghi chú/flashcard' },
  { to: '/tim-kiem', label: 'Tìm kiếm', hint: 'Toàn văn' },
];

export default function Layout({ children }: { children: ReactNode }) {
  const { state, update } = useAppState();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const done = completedLessonCount(state);
  const acc = overallAccuracy(state);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const toggleTheme = () => update((s) => ({ ...s, settings: { theme: s.settings.theme === 'dark' ? 'light' : 'dark' } }));

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">ME</span>
          <span>
            <strong>Mechanics of Elasticity</strong>
            <small>HCMUT · AS2011</small>
          </span>
        </Link>
        <nav className="nav" aria-label="Điều hướng chính">
          {items.map((item, i) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setOpen(false)}
            >
              <span className="nav-index">{String(i + 1).padStart(2, '0')}</span>
              <span className="nav-label">{item.label}<small>{item.hint}</small></span>
              <span className="nav-arrow">→</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-progress">
          <div className="side-head"><h2>Tiến độ</h2><Badge>{done}/{LESSONS.length}</Badge></div>
          <div className="track track-accent"><div className="fill fill-accent" style={{ width: `${(done / LESSONS.length) * 100}%` }} /></div>
          <div className="mini-stats">
            <span>{totalAnswered(state)} lượt trả lời</span>
            <span>{Math.round(acc * 100)}% chính xác</span>
          </div>
        </div>
        <div className="sidebar-foot">
          <Badge tone="neutral">Core · AS2011</Badge>
          <p className="muted small">Nội dung bám tài liệu HCMUT; công cụ hỗ trợ kiểm chứng.</p>
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <button className="menu-btn" onClick={() => setOpen((v) => !v)} aria-label="Mở menu">☰</button>
          <Link to="/tim-kiem" className="top-search" aria-label="Tìm kiếm">
            <span>⌕</span> Tìm kiếm bài học, công thức, câu hỏi...
          </Link>
          <div className="top-actions">
            <Badge tone="accent">AS2011</Badge>
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Đổi chế độ sáng/tối">
              {state.settings.theme === 'dark' ? '☀' : '☾'}
            </button>
          </div>
        </header>
        <main className="app-content">
          {children}
        </main>
        <footer className="app-footer">
          <span>Mechanics of Elasticity · Nội dung tiếng Việt, thuật ngữ song ngữ.</span>
          <span className="muted">Dữ liệu lưu trữ cục bộ · Không có backend.</span>
        </footer>
      </div>
    </div>
  );
}