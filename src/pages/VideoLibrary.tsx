import { useMemo, useState } from 'react';
import { CHAPTERS } from '../content/chapters';
import { LESSONS } from '../content';
import { VIDEOS } from '../content/videos';
import type { CoverageStatus, Video } from '../content/video-types';
import { Badge, Card, EmptyState, PageHeader } from '../components/ui';
import { VideoCard } from '../components/video/VideoCard';

type SortMode = 'lesson' | 'score' | 'duration';

const lessonOrder = new Map(LESSONS.map((lesson, index) => [lesson.id, index]));

function matches(video: Video, filters: {
  query: string; chapter: string; language: string; role: string; verification: string; coverage: string;
}): boolean {
  const q = filters.query.trim().toLowerCase();
  const lessonText = video.lessonIds.join(' ').toLowerCase();
  const haystack = [
    video.title, video.instructor, video.institution, video.lessonTitles.join(' '),
    ...video.topics, ...video.lessonIds,
  ].join(' ').toLowerCase();
  if (q && !haystack.includes(q)) return false;
  if (filters.chapter !== 'all' && !video.lessonIds.some((id) => id.split('-')[0] === filters.chapter)) return false;
  if (filters.language !== 'all' && video.language !== filters.language) return false;
  if (filters.role !== 'all' && video.role !== filters.role) return false;
  if (filters.verification !== 'all' && video.verificationStatus !== filters.verification) return false;
  if (filters.coverage !== 'all') {
    const coverages = Object.values(video.coverageByLesson);
    if (!coverages.includes(filters.coverage as CoverageStatus)) return false;
  }
  return true;
}

export default function VideoLibrary() {
  const [query, setQuery] = useState('');
  const [chapter, setChapter] = useState('all');
  const [language, setLanguage] = useState('all');
  const [role, setRole] = useState('all');
  const [verification, setVerification] = useState('all');
  const [coverage, setCoverage] = useState('all');
  const [sort, setSort] = useState<SortMode>('lesson');

  const filtered = useMemo(() => {
    const items = VIDEOS.filter((video) => matches(video, { query, chapter, language, role, verification, coverage }));
    const sorted = [...items];
    if (sort === 'score') sorted.sort((a, b) => b.score - a.score);
    else if (sort === 'duration') sorted.sort((a, b) => a.durationSeconds - b.durationSeconds);
    else sorted.sort((a, b) => {
      const ao = Math.min(...a.lessonIds.map((id) => lessonOrder.get(id) ?? 999));
      const bo = Math.min(...b.lessonIds.map((id) => lessonOrder.get(id) ?? 999));
      return ao - bo || a.title.localeCompare(b.title, 'vi');
    });
    return sorted;
  }, [query, chapter, language, role, verification, coverage, sort]);

  return (
    <div className="page">
      <PageHeader
        kicker="Video Library"
        title="Thư viện bài giảng video"
        titleEn="Lecture video library"
        intro="Tìm và lọc các video đã lựa chọn cho 14 bài học của AS2011. Mỗi card ghi rõ vai trò chính/bổ trợ, mức xác minh, mức phủ và hạn chế. Video không tự động phát."
        actions={<Badge tone="accent">{VIDEOS.length} video · {LESSONS.length} bài</Badge>}
      />

      <Card className="video-filter-card">
        <div className="video-filter-grid">
          <label className="field">
            <span>Tìm kiếm</span>
            <input className="input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tiêu đề, giảng viên, chủ đề, ID bài" />
          </label>
          <label className="field">
            <span>Chương</span>
            <select className="input" value={chapter} onChange={(e) => setChapter(e.target.value)}>
              <option value="all">Tất cả chương</option>
              {CHAPTERS.map((item) => <option key={item.id} value={item.id}>Ch.{item.number} — {item.title}</option>)}
            </select>
          </label>
          <label className="field">
            <span>Ngôn ngữ</span>
            <select className="input" value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="all">Tất cả</option>
              <option value="vi">VI</option>
              <option value="en">EN</option>
            </select>
          </label>
          <label className="field">
            <span>Vai trò</span>
            <select className="input" value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="all">Tất cả</option>
              <option value="primary">Chính</option>
              <option value="supplementary">Bổ trợ</option>
            </select>
          </label>
          <label className="field">
            <span>Xác minh</span>
            <select className="input" value={verification} onChange={(e) => setVerification(e.target.value)}>
              <option value="all">Tất cả</option>
              <option value="transcript+metadata">Transcript + metadata</option>
              <option value="metadata+chapters">Metadata + chapters</option>
            </select>
          </label>
          <label className="field">
            <span>Mức phủ</span>
            <select className="input" value={coverage} onChange={(e) => setCoverage(e.target.value)}>
              <option value="all">Tất cả</option>
              <option value="Complete">Complete</option>
              <option value="Partial">Partial</option>
              <option value="Insufficient">Insufficient</option>
            </select>
          </label>
          <label className="field">
            <span>Sắp xếp</span>
            <select className="input" value={sort} onChange={(e) => setSort(e.target.value as SortMode)}>
              <option value="lesson">Theo bài</option>
              <option value="score">Điểm giảm dần</option>
              <option value="duration">Thời lượng tăng dần</option>
            </select>
          </label>
        </div>
        <div className="row">
          <Badge>{filtered.length} kết quả</Badge>
          <button className="btn btn-ghost" type="button" onClick={() => { setQuery(''); setChapter('all'); setLanguage('all'); setRole('all'); setVerification('all'); setCoverage('all'); setSort('lesson'); }}>
            Đặt lại
          </button>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState title="Không có video khớp bộ lọc" hint="Thử bỏ bớt bộ lọc hoặc xem toàn bộ thư viện." />
      ) : (
        <div className="video-library-grid">
          {filtered.map((video) => <VideoCard key={video.id} video={video} />)}
        </div>
      )}

      <Card>
        <h3>Ghi chú về độ phủ</h3>
        <ul className="tight">
          <li><code>ch4-2</code>, <code>ch6-2</code>, <code>ch8-1</code> là Partial; <code>ch8-2</code> là Insufficient.</li>
          <li>Ch.8 không có video tấm trụ/cylindrical plate chuyên biệt; <code>IM_pTT95uKA</code>, <code>forzEX0zjWs</code>, <code>uctkVevKnBw</code> chỉ là polar/axisymmetric circular plate.</li>
          <li>Không có timestamp đã xác minh; card không gắn mốc thời gian tự động.</li>
        </ul>
      </Card>
    </div>
  );
}