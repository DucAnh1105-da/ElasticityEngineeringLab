import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Video } from '../../content/video-types';
import { Badge, Button, Card } from '../ui';

const ROLE_LABEL: Record<Video['role'], string> = {
  primary: 'Video chính',
  supplementary: 'Video bổ trợ',
};

const VERIFICATION_LABEL: Record<Video['verificationStatus'], string> = {
  'transcript+metadata': 'Transcript + metadata',
  'metadata+chapters': 'Metadata + chapters',
};

const COVERAGE_LABEL: Record<string, string> = {
  Complete: 'Đủ phủ',
  Partial: 'Chỉ phủ một phần',
  Insufficient: 'Chưa đủ phủ',
};

function lessonLink(lessonId: string): string {
  const chapterId = lessonId.split('-')[0];
  return `/hoc/${chapterId}/${lessonId}`;
}

export function VideoCard({ video }: { video: Video }) {
  const [showPlayer, setShowPlayer] = useState(false);
  const [playerError, setPlayerError] = useState(false);
  const unavailable = video.availability !== 'available';
  const lessonId = video.lessonIds[0];
  const coverage = video.coverageByLesson[lessonId];

  if (unavailable) {
    return (
      <Card className="video-card">
        <div className="video-card-head">
          <div>
            <h3>{video.title}</h3>
            <p className="muted small">{video.instructor} · {video.institution}</p>
          </div>
          <Badge tone="bad">Không phát được</Badge>
        </div>
        <p className="small">
          Video này không còn khả dụng hoặc không được phép nhúng. Mở link gốc để kiểm tra;
          không có nội dung nào được giả định là đã phát.
        </p>
        <a className="btn btn-secondary" href={video.youtubeUrl} target="_blank" rel="noreferrer">
          Mở trên YouTube
        </a>
      </Card>
    );
  }

  return (
    <Card className="video-card">
      <div className="video-card-head">
        <div>
          <h3>{video.title}</h3>
          <p className="muted small">{video.instructor} · {video.institution}</p>
        </div>
        <Badge tone={video.role === 'primary' ? 'accent' : 'neutral'}>{ROLE_LABEL[video.role]}</Badge>
      </div>

      <div className="video-meta">
        <Badge>{video.language === 'vi' ? 'VI' : 'EN'}</Badge>
        <Badge>{video.durationText}</Badge>
        <Badge>{video.score.toFixed(1)}/100</Badge>
        <Badge>{VERIFICATION_LABEL[video.verificationStatus]}</Badge>
        {coverage ? <Badge tone={coverage === 'Complete' ? 'good' : 'warn'}>{COVERAGE_LABEL[coverage]}</Badge> : null}
      </div>

      {showPlayer && !playerError ? (
        <div className="video-player-wrap">
          <iframe
            title={`Trình phát: ${video.title}`}
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0&modestbranding=1`}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            onError={() => setPlayerError(true)}
          />
          {playerError ? (
            <div className="video-player-error">
              Trình phát không tải được. Mở link gốc hoặc kiểm tra quyền xem video.
            </div>
          ) : null}
        </div>
      ) : (
        <div className="video-player-placeholder">
          <Button onClick={() => setShowPlayer(true)} disabled={playerError}>
            Tải trình phát YouTube
          </Button>
          <span className="muted small">Không tự động phát; chỉ nhúng sau khi bạn bấm.</span>
        </div>
      )}

      {playerError ? (
        <div className="video-player-error">
          Không thể nhúng trình phát. Dùng link gốc bên dưới.
        </div>
      ) : null}

      <div className="video-actions">
        <a className="btn btn-secondary" href={video.youtubeUrl} target="_blank" rel="noreferrer">
          Mở YouTube mới
        </a>
        <Link className="btn btn-ghost" to={lessonLink(lessonId)}>Mở bài học</Link>
      </div>

      <details className="video-details">
        <summary>Chủ đề liên quan & hạn chế</summary>
        <ul>
          {video.topics.map((topic) => <li key={topic}>{topic}</li>)}
        </ul>
        <p className="small"><strong>Hạn chế:</strong> {video.limitations}</p>
        <p className="small"><strong>Ghi chú học thuật:</strong> {video.academicNotes}</p>
        <p className="small">
          {video.timestamps.length > 0
            ? 'Timestamp đã xác minh: xem chi tiết trong bản ghi dữ liệu.'
            : 'Chưa có timestamp đã xác minh; không gắn mốc thời gian tự động.'}
        </p>
      </details>
    </Card>
  );
}