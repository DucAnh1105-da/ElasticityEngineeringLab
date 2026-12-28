# Kiến trúc kỹ thuật

## Tổng quan

- React 19 + TypeScript + Vite, React Router `HashRouter`, KaTeX.
- Static hosting: `base: './'`, không cần backend; dữ liệu người dùng trong `localStorage`.
- `HashRouter` cho deep link ổn định trên GitHub Pages/ static host; URL dạng `/#/hoc/ch1/ch1-1`.

## Các module

```
src/content/        Content Engine: lessons, chapters, formulas (trạng thái học liệu tĩnh)
src/data/           Exercise Engine: ngân hàng câu hỏi, đáp án, lời giải, keywords
src/lib/            Math/matrix/constitutive/fem1d/scoring/progress/storage/format
src/pages/          Learning/Exercise/Exam/Tools/FEM/Code/StudyRoom/Search UI
src/components/     Layout, QuestionCard, MathView, Card/ui
src/state/useApp    AppState + actions + localStorage sync
```

- **Content Engine:** dữ liệu tĩnh tách khỏi UI; `LESSONS`, `CHAPTERS`, `FORMULAS`, `QUESTIONS`.
- **Exercise/Exam Engine:** `gradeQuestion` chấm MCQ/text/numeric/short/keyword; `Practice` tạo bộ câu hỏi, `Exam` tạo đề và chấm.
- **Mastery/Storage:** `computeMasterySummary`, `masteryForTopic`, `overallAccuracy`, `totalAnswered`, `addAttempt`, `addExamResult`, `completeLesson`, `toggleBookmark`, export/import JSON.
- **Tools/FEM:** `Tools` (tensor/Hooke/matrix), `FemDemo` (1D bar assembly/solve/verify/CSV), `CodeLab` (Python/MATLAB source).
- **UI:** `Card`, `PageHeader`, `Stat`, `ProgressBar`, `Badge`, `MathView`, `QuestionCard` (gợi ý/lời giải/phản hồi/link bài học).

## State model

`AppState` gồm: `settings.theme`, `bookmarks`, `notes`, `completedLessons`, `attempts`, `exams`, `flashcards`, `activity`. `localStorage` key `mechanics-elasticity-state-v1`; `sanitizeState` lọc dữ liệu không hợp lệ khi tải. `useAppState` load một lần, persist mỗi lần thay đổi, hỗ trợ export/import và reset có xác nhận.

Exam record lưu `score/maxScore`, answers với `correct/score/maxScore/selectedIndex`; practice attempt lưu `questionId/topic/chapterId/type/mode/correct/score/maxScore/difficulty/userAnswer`. Dashboard/StudyRoom dùng `totalAnswered` (practice + exam answers) và `overallAccuracyAll` (kết hợp) khi cần; `overallAccuracy` vẫn là chỉ số luyện tập riêng.

## Routing

| Route | Chức năng |
|---|---|
| `/` | Dashboard, tiến độ/thành thạo/hoạt động gần đây |
| `/hoc`, `/hoc/:chapterId`, `/hoc/:chapterId/:lessonId` | Danh mục, chương, bài học |
| `/cong-thuc` | 60 công thức, tìm theo focus |
| `/luyen-tap` | Tạo/làm/bộ lọc/phản hồi |
| `/thi` | Thi thử, chế độ thời gian, kết quả |
| `/cong-cu` | Tensor, Stress–Strain, Hooke, ma trận |
| `/fem` | FEM 1D bar, bảng/nút, bước giải, CSV |
| `/code` | Python/NumPy và MATLAB source |
| `/phien-dam` | Bookmark/ghi chú/flashcard/export-import |
| `/tim-kiem` | Tìm kiếm toàn văn, lọc loại |

## Build/deploy

```bash
npm ci
npm run build
npm run preview
```

`npm run build` chạy `tsc -b && vite build`. Bản deploy hiện dùng nhánh `gh-pages` (root) với bản build `dist/`; `.github/workflows/deploy.yml` có thể dùng lại sau khi credential có scope `workflow`. `dist/` không cần commit trong `main`, nhưng được đưa vào `gh-pages` để Pages phục vụ.

## Quy ước kỹ thuật

- Không dùng dữ liệu giả cho dashboard; mọi số liệu lấy từ `state`.
- Công thức dùng KaTeX; nội dung tiếng Việt, thuật ngữ song ngữ ở lần xuất hiện.
- Không thêm solver 3D/phi tuyến/contact; FEM 1D là phạm vi demonstrator.
- Thay đổi content nên cập nhật `docs/CURRICULUM.md` và test liên quan.