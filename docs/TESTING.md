# Testing và kiểm chứng

## Lệnh

```bash
npm ci
npm run build          # tsc -b && vite build
npx tsc --noEmit       # typecheck
npm test               # vitest run (37 tests, 8 files)
npm run preview        # bản build tại http://localhost:4173
```

## Test tự động

- `constitutive.test.ts`: Hooke 3D, Plane Stress/Plane Strain, giá trị tham chiếu độc lập, ứng suất ngoài mặt phẳng, năng lượng và điều kiện.
- `matrix.test.ts`, `math.test.ts`: ma trận, determinant, hệ phương trình, chỉ số.
- `fem1d.test.ts`: phần tử 1D, ghép, tải đầu/tải phân bố, gối cố định tại nút bất kỳ, so sánh nghiệm giải tích.
- `scoring.test.ts`: MCQ, numeric tolerance, keyword/partial credit (không khớp chuỗi con), mastery states.
- `storage.test.ts`: sanitize, export/import, cập nhật state.
- `progress.test.ts`: tổng lượt trả lời (practice + exam), accuracy practice vs overall.

Bộ test đã được mở rộng lên 37 test. Trạng thái pass 34/34 là kết quả ghi nhận trước đợt academic audit; chưa chạy lại 37 test sau các thay đổi hiện tại. Cần thực thi `npm ci`, `npm test`, `npm run build` và `npx tsc --noEmit` trước khi phát hành.

## Kiểm tra tay đã thực hiện (vite preview)

- Dashboard: số liệu từ state (1/14 bài, lượt trả lời, điểm thi trung bình, hoạt động gần đây); không dùng số liệu demo.
- Bài học: đọc nội dung/công thức; bấm **Đánh dấu đã học** → `completedLessons` có `ch1-1`; dashboard 1/14.
- Luyện tập: tạo 10 câu, trả lời `ex-2-1 = 6` → “Đúng 3/3”, ghi lượt trả lời, next/queue.
- Thi: tạo đề giữa kỳ, chọn đáp án, nộp → kết quả/điểm/từng câu; exam record trong state.
- Công cụ: tensor 3×3 (invariants/principal/Mohr), stress–strain/matrix; FEM 1D tải đầu so `u(L)` với `PL/(EA)`.
- Tìm kiếm: `/#/tim-kiem?q=Hooke` trả 14 kết quả; lọc loại; input đồng bộ query.
- Mã: `/code` hiển thị Python/MATLAB, nút tải; MATLAB có backslash left division hợp lệ.
- Phòng học: stats bao gồm cả exam answers (ví dụ 1 lượt trả lời/100% sau practice; exam làm tăng tổng/độ chính xác theo `overallAccuracyAll`).
- Dark mode: bấm ☾ → `document.documentElement.dataset.theme = dark`, reload giữ dark.
- Responsive: 390×844 không tràn ngang (`scrollWidth == innerWidth`); laptop/tablet kiểm tra layout.

## Giới hạn kiểm thử

- Chưa có suite E2E tự động (Playwright/Cypress) và kiểm thử công cụ accessibility/performance tự động; các mục trên là kiểm tra tay/browser.
- Không chạy Python/MATLAB trong browser; mã nguồn được kiểm tra bằng cách đọc/so sánh logic với FEM 1D, không thực thi trong CI.
- FEM 1D chỉ test tải đầu/tải phân bố trong phạm vi 1D; không test 3D/phi tuyến/contact.

## Khi thay đổi

- Sửa logic chấm/storage: chạy `npm test` trước và sau; thêm fixture nếu cần.
- Sửa nội dung: kiểm tra count 8/14/60/61, link bài học/câu hỏi, search.
- Sửa routing/UI: build + smoke test các route chính, 390 px, dark/light, export/import JSON.