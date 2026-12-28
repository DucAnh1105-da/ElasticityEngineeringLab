import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getLessonForExercise } from '../content';
import {
  gradeQuestion,
  questionMaxScore,
  type AnswerInput,
  type GradeResult,
  type Question,
} from '../lib/scoring';
import { Badge, Button, Card } from './ui';

const TYPE_LABEL: Record<Question['type'], string> = {
  mcq: 'Trắc nghiệm',
  short: 'Trả lời ngắn',
  calculation: 'Tính toán',
  proof: 'Chứng minh',
  application: 'Vận dụng',
};

interface Props {
  question: Question;
  onAnswer: (result: GradeResult, input: AnswerInput) => void;
  locked?: boolean;
  result?: GradeResult;
  initialAnswer?: string;
  initialIndex?: number;
  initialShowSolution?: boolean;
}

export function QuestionCard({
  question,
  onAnswer,
  locked = false,
  result: externalResult,
  initialAnswer = '',
  initialIndex,
  initialShowSolution = false,
}: Props) {
  const [input, setInput] = useState(initialAnswer);
  const [selectedIndex, setSelectedIndex] = useState<number | undefined>(initialIndex);
  const [result, setResult] = useState<GradeResult | undefined>(externalResult);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(initialShowSolution);
  const maxScore = questionMaxScore(question);
  const relatedLesson = getLessonForExercise(question.id);

  const submit = () => {
    if (locked) return;
    const value: AnswerInput =
      question.type === 'mcq'
        ? { kind: 'mcq', selectedIndex: selectedIndex ?? -1 }
        : { kind: 'text', text: input };
    const graded = gradeQuestion(question, value);
    setResult(graded);
    onAnswer(graded, value);
  };

  const displayed = result ?? externalResult;

  return (
    <Card className="question-card">
      <div className="question-top">
        <div>
          <div className="question-meta">
            <Badge tone="accent">{TYPE_LABEL[question.type]}</Badge>
            <Badge>Độ khó {question.difficulty}/3</Badge>
            <Badge>{question.points} điểm</Badge>
            <Badge tone="neutral">{question.topic}</Badge>
          </div>
          <h3>{question.prompt}</h3>
        </div>
        <Link to={relatedLesson ? `/hoc/${relatedLesson.chapterId}/${relatedLesson.id}` : `/hoc/${question.chapterId}`} className="icon-link" title={relatedLesson ? 'Mở bài học' : 'Mở chương'}>
          {relatedLesson ? '✓' : '#'}
        </Link>
      </div>

      {question.type === 'mcq' ? (
        <div className="options" role="group" aria-label="Lựa chọn">
          {(question.options ?? []).map((option, i) => (
            <label key={option} className={`option ${locked && selectedIndex === i ? 'selected' : ''}`}>
              <input
                type="radio"
                name={`q-${question.id}`}
                checked={selectedIndex === i}
                disabled={locked}
                onChange={() => setSelectedIndex(i)}
              />
              <span>{String.fromCharCode(65 + i)}. {option}</span>
            </label>
          ))}
        </div>
      ) : (
        <div className="answer-input">
          <textarea
            rows={question.type === 'proof' || question.type === 'short' ? 5 : 2}
            value={input}
            disabled={locked}
            placeholder={question.type === 'calculation' ? 'Nhap gia tri, dau phay cho hieu cong' : 'Viet cach tra loi...'}
            onChange={(e) => setInput(e.target.value)}
          />
          <Button onClick={submit} disabled={locked}>Nộp câu trả lời</Button>
        </div>
      )}

      <div className="question-tools">
        <Button variant="ghost" onClick={() => setShowHint((v) => !v)}>{showHint ? 'Ẩn gợi ý' : 'Gợi ý'}</Button>
        <Button variant="ghost" onClick={() => setShowSolution((v) => !v)}>{showSolution ? 'Ẩn lời giải' : 'Xem lời giải'}</Button>
        {showHint ? <p className="hint">{question.hint}</p> : null}
      </div>

      {displayed ? (
        <div className={`feedback ${displayed.correct ? 'feedback-good' : 'feedback-bad'}`} aria-live="polite">
          <div className="feedback-head">
            <Badge tone={displayed.correct ? 'good' : 'bad'}>{displayed.correct ? 'Đúng' : 'Chưa đúng'}</Badge>
            <span>{Math.round(displayed.score)} / {Math.round(displayed.maxScore)} điểm</span>
          </div>
          <p>{displayed.feedback}</p>
          {displayed.missingKeywords.length > 0 ? (
            <p className="muted">Thiếu ý chính: {displayed.missingKeywords.join(', ')}</p>
          ) : null}
          <details className="solution-details" open={showSolution}>
            <summary>Lời giải chuẩn</summary>
            <div className="solution-text">{question.solution}</div>
            <div className="common-errors">
              <strong>Lỗi thường gặp:</strong>
              <ul>{question.commonErrors.map((e, i) => <li key={i}>{e}</li>)}</ul>
            </div>
            {question.prerequisites.length > 0 ? (
              <div className="prereqs">
                <strong>Kiến thức tiên quyết:</strong>
                <ul>{question.prerequisites.map((p, i) => <li key={i}>{p}</li>)}</ul>
              </div>
            ) : null}
          </details>
        </div>
      ) : showSolution ? (
        <div className="feedback feedback-neutral">
          <Badge>Lời giải</Badge>
          <div className="solution-text">{question.solution}</div>
          <div className="common-errors">
            <strong>Lỗi thường gặp:</strong>
            <ul>{question.commonErrors.map((e, i) => <li key={i}>{e}</li>)}</ul>
          </div>
        </div>
      ) : null}

      <div className="question-foot">
        <span className="muted">Câu {question.id} · {question.chapterId}</span>
        <div className="question-foot-right">
          <span className="muted">Trọng số: {Math.round(maxScore)} điểm</span>
          <Link className="btn btn-secondary btn-small" to={`/cong-thuc?focus=${encodeURIComponent(question.id)}`}>Công thức liên quan</Link>
        </div>
      </div>
    </Card>
  );
}