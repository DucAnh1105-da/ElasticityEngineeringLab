import type { Lesson } from '../../content/types';
import { getCoverageForLesson, getVideosForLesson } from '../../content/videos';
import { Badge, Card } from '../ui';
import { VideoCard } from './VideoCard';

function CoverageNotice({ lessonId, coverage }: { lessonId: string; coverage: ReturnType<typeof getCoverageForLesson> }) {
  if (coverage === 'Complete') return null;
  const ch8 = lessonId.startsWith('ch8');
  const message = ch8
    ? 'Chương 8 chưa có video tấm trụ/cylindrical plate chuyên biệt đã xác minh. Các video liên quan là polar/axisymmetric circular plate; chúng không thay thế hoàn toàn lý thuyết tấm trụ.'
    : coverage === 'Insufficient'
      ? 'Chưa đủ video phù hợp để phủ toàn bộ bài này. Các video liên quan không được coi là nội dung chính thức thay thế.'
      : 'Bài này chỉ được bao phủ một phần bởi các video đã chọn. Video bổ trợ không thay thế toàn bộ nội dung bài.';
  return (
    <div className={`callout ${ch8 || coverage === 'Insufficient' ? 'callout-warn' : 'callout-info'} video-coverage-note`}>
      <strong>{ch8 ? 'Cảnh báo Chương 8' : 'Mức độ phủ video'}</strong>
      <p>{message}</p>
      <Badge tone={ch8 || coverage === 'Insufficient' ? 'warn' : 'accent'}>
        {coverage === 'Insufficient' ? 'Insufficient' : coverage === 'Partial' ? 'Partial' : 'Complete'}
      </Badge>
    </div>
  );
}

export function VideoSection({ lesson }: { lesson: Lesson }) {
  const videos = getVideosForLesson(lesson.id);
  const primary = videos.filter((video) => video.role === 'primary');
  const supplementary = videos.filter((video) => video.role === 'supplementary');
  const coverage = getCoverageForLesson(lesson.id);

  return (
    <section id="video" className="video-section" aria-labelledby="video-title">
      <div className="section-head">
        <h2 id="video-title">Bài giảng video | Lecture Videos</h2>
        <Badge>{videos.length} video</Badge>
      </div>

      <CoverageNotice lessonId={lesson.id} coverage={coverage} />

      <div className="video-grid">
        <div>
          <h3>Video chính — Primary lecture</h3>
          {primary.length > 0 ? (
            <div className="video-stack">
              {primary.map((video) => <VideoCard key={video.id} video={video} />)}
            </div>
          ) : (
            <p className="muted">Chưa có video chính đã xác minh cho bài này.</p>
          )}
        </div>

        <div>
          <h3>Video bổ trợ — Supplementary lectures</h3>
          {supplementary.length > 0 ? (
            <div className="video-stack">
              {supplementary.map((video) => <VideoCard key={video.id} video={video} />)}
            </div>
          ) : (
            <p className="muted">Chưa có video bổ trợ đã xác minh cho bài này.</p>
          )}
        </div>
      </div>

      <Card>
        <h3>Tài liệu liên quan — Related resources</h3>
        <ul className="tight">
          {lesson.references.map((reference, index) => (
            <li key={`${reference.author}-${index}`}>
              <strong>{reference.author}</strong>. {reference.title} ({reference.year}).
              {reference.locator ? ` ${reference.locator}` : ''}
              {reference.url ? <> <a href={reference.url} target="_blank" rel="noreferrer">Nguồn</a></> : null}
            </li>
          ))}
        </ul>
        <p className="muted small">
          Tài liệu này không thay thế video; dùng để đối chiếu định nghĩa, công thức và điều kiện áp dụng.
        </p>
      </Card>
    </section>
  );
}