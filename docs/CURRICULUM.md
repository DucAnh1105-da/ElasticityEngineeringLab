# Curriculum Map — Lý thuyết đàn hồi AS2011

## Nguồn và phương pháp

- Nguồn chính: tài liệu/slide môn **Lý thuyết đàn hồi AS2011** và thư viện học tập HCMUT (`https://bk-study-library.github.io/hcmut-library/mon/ly-thuyet-dan-hoi/` khi truy cập được).
- Các PDF nguồn được lưu cục bộ trong `reference/src-*.pdf` (kèm văn bản trích xuất) để đối chiếu; ứng dụng không phụ thuộc vào các tệp này khi chạy.
- Nội dung được phân loại thành **Core** (thuộc phạm vi môn), **Prerequisites** (nền tảng cần có) và **Supplementary** (bổ trợ, không thay thế Core).
- Các chủ đề nâng cao của giáo trình quốc tế không được mặc định coi là chính thức. Nếu nguồn không đủ, ghi rõ “cần xác minh” hoặc dùng nguồn học thuật đáng tin cậy cho phần bổ trợ.

## Bảng chương/bài (14 bài, 61 câu hỏi, 60 công thức)

| Chương | Bài học | Nội dung Core chính |
|---|---|---|
| Chương | Bài học | Nội dung Core chính |
|---|---|---|
| Ch.1 | Ký hiệu chỉ số, quy tắc Einstein và tensor cơ bản | Chỉ số tự do/lặp, quy ước Einstein, Kronecker, Levi-Civita, tích tensor, phân rã đối xứng và phản đối xứng. |
| Ch.2 | Quan hệ giữa biến dạng và chuyển vị | Chuyển vị, gradien biến dạng, biến dạng nhỏ, biến dạng kỹ thuật, điều kiện tương thích, plane stress/plane strain. |
| Ch.3 | Ứng suất và sự cân bằng cơ học | Tensor ứng suất Cauchy, lực mặt, cân bằng, điều kiện biên, ứng suất chính, bất biến, vòng tròn Mohr, cân bằng cực. |
| Ch.4 | Ứng xử vật liệu đàn hồi tuyến tính | Tensor đàn hồi, Hooke 3D, hệ số Lamé, plane stress/plane strain, năng lượng biến dạng và mật độ năng lượng. |
| Ch.5 | Bài toán phẳng trong hệ tọa độ Descartes | Cân bằng, tương thích, hàm ứng suất Airy, phương trình biharmonic, nghiệm và điều kiện biên. |
| Ch.6 | Bài toán phẳng trong hệ tọa độ cực | Biến đổi tọa độ, biến dạng và cân bằng cực, hàm Airy cực, phương trình biharmonic cực. |
| Ch.7 | Bài toán tấm mỏng chịu uốn (Descartes) | Giả thiết Kirchhoff–Love, động học tấm, độ cứng uốn, phương trình tấm, điều kiện biên, mômen và nghiệm Navier. |
| Ch.8 | Bài toán tấm mỏng chịu uốn (tọa độ cực/trụ) | Phương trình tấm trong tọa độ cực, mômen radial/vòng, điều kiện biên và nghiệm trục đối xứng. |

> Danh sách bài/câu hỏi là dữ liệu thật của app (`src/content`, `src/data`); nếu chương trình chính thức thay đổi, cập nhật `src/content/chapters.ts`, `src/content/lessons-*.ts`, `src/content/formulas.ts` và dữ liệu bài tập tương ứng cùng bảng này.

## Prerequisite

- Đại số vectơ/ma trận 3×3, định nghĩa đạo hàm, căn bản tích phân.
- Ký hiệu chỉ số và quy tắc tổng hợp (đọc trước Ch.1).
- Cơ học kết cấu cơ bản: lực, moment, điều kiện cân bằng (dùng để hiểu Ch.3–5).
- Đơn vị và quy ước dấu (N, m, Pa, MPa; compressive/tensile).

## Supplementary (không thay thế Core)

- Giới thiệu sâu hơn về FEM/giá trị riêng/phương thức toàn phương nếu ngoài phạm vi môn; trình bày ngắn, có mục đích và ghi rõ là phần bổ trợ, không gắn vào Ch.8.
- Ví dụ Python/MATLAB cho FEM 1D để hiểu thuật toán; không phải nội dung cốt lõi được xác nhận của tám chương AS2011 và không phải solver CAE tổng quát.
- Trực quan hóa Mohr/đường cong ứng suất–biến dạng để hỗ trợ học, không mở rộng sang yếu cầu/phi tuyến.

## Ngoài phạm vi (không triển khai)

CFD, thiết kế máy, chẩn đoán ổ lăn, mô phỏng phi tuyến tổng quát, thư viện phần tử CAE quy mô lớn, FEM 3D/phi tuyến/tiếp xúc trong demonstrator. FEM 1D chỉ được giữ ở phần bổ trợ, không gán nhầm vào Chương 8.

## Cần xác minh

- Nếu syllabus chính thức của HCMUT có chương/mục khác so với slide AS2011, cần cập nhật Curriculum Map và content; app không tự gán chủ đề bổ sung là chính thức.
- Các công thức/điều kiện áp dụng nên được giảng viên rà soát; đặc biệt quy ước chỉ số trên/dưới và dấu ứng suất.