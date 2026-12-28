# Mechanics of Elasticity — Lý thuyết đàn hồi (AS2011)

Website: https://ducanh1105-da.github.io/ElasticityEngineeringLab/

Nền tảng học tập cho môn **Lý thuyết đàn hồi** tại HCMUT, được xây dựng với React + TypeScript + Vite. Nội dung Core bám chương trình/slide AS2011, có công cụ tensor, FEM 1D, ngân hàng câu hỏi có chấm điểm, thi thử, theo dõi thành thạo và phòng học cá nhân. Toàn bộ dữ liệu học tập lưu trong `localStorage` trên trình duyệt; không có backend.

## Các tính năng đã triển khai

- **Nội dung:** 8 chương, 14 bài học, 60 công thức, 61 câu hỏi. Mỗi bài học có mục tiêu, tiên quyết, giải thích vật lý, công thức, ví dụ/bài tập và liên kết.
- **Học tập:** danh mục chương/bài, lộ trình, điều hướng, tìm kiếm toàn văn (có dấu/không dấu, lọc theo loại), đánh dấu hoàn thành, ghim bài học, ghi chú.
- **Luyện tập:** chọn theo chương/chủ đề/dạng/độ khó/số câu; luyện câu sai, điểm yếu, ngẫu nhiên; chấm điểm có trọng số, gợi ý, lời giải, lỗi thường gặp.
- **Thi thử:** giữa kỳ/cuối kỳ/thi chương/chủ đề/đề tổng hợp; luyện không giới hạn hoặc có thời gian; chấm tự động, xem chi tiết, lưu kết quả.
- **Công cụ:** Tensor ứng suất (bất biến, stresses chính, Mohr, 3D/phẳng), Stress–Strain, Hooke, ma trận, solver 1D; FEM 1D bar (xây K/F, loại biên, giải, so sánh nghiệm giải tích, xuất CSV).
- **Mã nguồn:** ví dụ Python/NumPy và MATLAB cho FEM 1D bar, kèm hướng dẫn và tải file `.py`/`.m`.
- **Phòng học:** bookmark, ghi chú theo bài, flashcard 12 công thức đầu, xuất/nhập JSON, đặt lại dữ liệu.
- **Giao diện:** Light/Dark, sidebar, responsive laptop/tablet/điện thoại, dashboard lấy dữ liệu thật từ trạng thái người dùng.

## Kiến trúc và phạm vi

- React 19 + TypeScript + Vite, React Router (HashRouter), KaTeX cho công thức.
- Tách content engine, exercise/exam engine, mastery/storage, visualization/calculation tools, UI components.
- FEM Demonstrator chỉ gồm **1D bar, vật liệu tuyến tính, tĩnh, không phi tuyến/3D/contact**. Đây là phạm vi được hỗ trợ; không mở rộng thành solver CAE tổng quát.
- Python/MATLAB được cung cấp như mã nguồn để tải về/chạy locally; web không chạy Pyodide hay MATLAB trực tiếp.
- Nội dung nâng cao của giáo trình quốc tế chỉ là bổ trợ/giới thiệu, không tự gán là nội dung chính thức của HCMUT. Xem `docs/CURRICULUM.md`.

## Bắt đầu

```bash
npm install
npm run dev
```

Mở `http://localhost:5173/`.

Kiểm tra/kiểm thử:

```bash
npm run build        # tsc -b && vite build
npm test             # vitest run
npx tsc --noEmit     # typecheck
npm run preview      # xem bản build tại http://localhost:4173
```

Cấu trúc chính:

```
src/
  content/        nội dung 8 chương/14 bài/60 công thức
  data/           ngân hàng 61 câu hỏi
  lib/            toán học, ma trận, constitutive, FEM 1D, scoring, progress, storage
  pages/          Dashboard, Learn, Lesson, Formulas, Practice, Exam, Tools, FemDemo, CodeLab, StudyRoom, Search
  components/     Layout, QuestionCard, Card/MathView, ui
  state/          useAppState (localStorage + actions)
docs/             curriculum map, architecture, testing
```

## Dữ liệu và xuất/nhập

Toàn bộ dữ liệu nằm dưới key `mechanics-elasticity-state-v1` trong `localStorage`: bài đã hoàn thành, lượt trả lời, đề đã nộp, bookmark, ghi chú, flashcard, cài đặt theme. Trong **Phòng học** có nút xuất/nhập JSON để sao lưu hoặc chuyển máy. Xoá dữ liệu có xác nhận.

## Kiểm chứng

- Bộ kiểm thử Vitest hiện có 37 test qua 8 file, gồm constitutive, matrix, math, FEM 1D, scoring, storage và progress. Đã bổ sung regression tests cho giá trị tham chiếu Plane Stress/Plane Strain, nghiệm FEM với gối cố định bên trong và so khớp từ khóa theo cụm từ.
- Các lần build/typecheck và kiểm tra giao diện được ghi nhận trước đợt academic audit; **chưa chạy lại** sau các commit sửa học thuật hiện tại. Trước khi phát hành cần chạy `npm test`, `npm run build` và `npm run typecheck` trên môi trường Node.js.
- Kiểm tra tay/E2E bằng trình duyệt không thay thế suite E2E tự động đầy đủ; xem `docs/TESTING.md`.

## Triển khai

Đã deploy lên GitHub Pages: https://ducanh1105-da.github.io/ElasticityEngineeringLab/

Nguồn Pages hiện là nhánh `gh-pages` (root), chứa bản build `dist/`. Cách này được dùng vì token OAuth của `gh` chưa có scope `workflow`, nên không push được `.github/workflows/deploy.yml`. Vite dùng `base: './'` và HashRouter nên phù hợp static hosting. Muốn chuyển về GitHub Actions, cần mở rộng scope `workflow` cho credential GitHub rồi thêm workflow và đẩy lại; khi đó có thể đặt Pages source về `GitHub Actions`.

## Giới hạn còn lại

- Không backend/database/cloud sync; dữ liệu gắn trình duyệt.
- Không chạy Python/MATLAB trong trình duyệt; chỉ mã nguồn và hướng dẫn.
- FEM chỉ 1D bar; không có 3D, phi tuyến, tiếp xúc, mesh lớn.
- Nội dung cần được giảng viên rà soát cuối cùng trước khi dùng chính thức; các nguồn và phần cần xác minh được ghi trong `docs/CURRICULUM.md`.

## Giấy nguồn

Nội dung học thuật tham khảo tài liệu AS2011/slide và nguồn HCMUT được liệt kê trong `docs/CURRICULUM.md`; các giáo trình quốc tế chỉ dùng để bổ trợ. Repository này không phân phối lại toàn bộ sách/PDF.