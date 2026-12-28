# Curriculum Map — Lý thuyết đàn hồi AS2011

## Nguồn và phương pháp

- Nguồn chính: tài liệu/slide môn **Lý thuyết đàn hồi AS2011** và thư viện học tập HCMUT (`https://bk-study-library.github.io/hcmut-library/mon/ly-thuyet-dan-hoi/` khi truy cập được).
- Các PDF nguồn được lưu cục bộ trong `reference/src-*.pdf` (kèm văn bản trích xuất) để đối chiếu; ứng dụng không phụ thuộc vào các tệp này khi chạy.
- Nội dung được phân loại thành **Core** (thuộc phạm vi môn), **Prerequisites** (nền tảng cần có) và **Supplementary** (bổ trợ, không thay thế Core).
- Các chủ đề nâng cao của giáo trình quốc tế không được mặc định coi là chính thức. Nếu nguồn không đủ, ghi rõ “cần xác minh” hoặc dùng nguồn học thuật đáng tin cậy cho phần bổ trợ.

## Bảng chương/bài (14 bài, 61 câu hỏi, 60 công thức)

| Chương | Bài học | Nội dung Core chính |
|---|---|---|
| Ch.1 | Ký hiệu chỉ số, quy tắc Einstein và tensor cơ bản | Biến số, chỉ số trên/dưới, quy tắc Einstein, Kronecker, Levi-Civita, tích tensor, phép toán chỉ số. |
| Ch.2 | Quan hệ giữa biến dạng và chuyển vị | Định nghĩa chuyển vị, biến dạng nhỏ, tensor biến dạng, thành phần gãy, điều kiện tính nhất quán, phẳng nén/chéo. |
| Ch.3 | Ứng suất và sự cân bằng cơ học | Tensor ứng suất Cauchy, thành phần, cân bằng, điều kiện biên, tọa độ cực, stresses chính/Mohr (nội dung liên quan). |
| Ch.4 | Đặc trưng vật liệu và quy tắc Hooke | Đặc trưng bậc hai, đơn vị, Hooke 3D/2D, hệ số hiệu dụng, năng lượng biến dạng, suy ra thành phần. |
| Ch.5 | Bài toán phẳng trong hệ tọa độ Descartes | Phương trình cân bằng, điều kiện biên, hàm Airy, biện luận bài toán phẳng, kiểm tra tính nhất quán. |
| Ch.6 | Bài toán phẳng trong hệ tọa độ cực | Đổi biến, phương trình phẳng cực, điều kiện biên, ví dụ/kiểm tra. |
| Ch.7 | Bài toán 3D và các dạng bài toán | Mở rộng 3D, dạng bài toán, điều kiện biên, giới hạn 2D, quan điểm năng lượng (nếu có trong nguồn). |
| Ch.8 | Năng lượng biến dạng, phân tích và FEM trong chương trình | Năng lượng, phương pháp biến phân/phần tử hữu hạn ở mức môn học, xây dựng K/F, điều kiện biên, giải, kiểm chứng. |

> Danh sách bài/câu hỏi là dữ liệu thật của app (`src/content`, `src/data`); nếu chương trình chính thức thay đổi, cập nhật `content/lessons-*.ts` và `data/exercises-*.ts` cùng bảng này.

## Prerequisite

- Đại số vectơ/ma trận 3×3, định nghĩa đạo hàm, căn bản tích phân.
- Ký hiệu chỉ số và quy tắc tổng hợp (đọc trước Ch.1).
- Cơ học kết cấu cơ bản: lực, moment, điều kiện cân bằng (dùng để hiểu Ch.3–5).
- Đơn vị và quy ước dấu (N, m, Pa, MPa; compressive/tensile).

## Supplementary (không thay thế Core)

- Giới thiệu sâu hơn về FEM/giá trị riêng/phương thức toàn phương nếu ngoài phạm vi môn; trình bày ngắn, có mục đích và liên kết Ch.8.
- Ví dụ Python/MATLAB cho FEM 1D để hiểu thuật toán; không phải solver CAE tổng quát.
- Trực quan hóa Mohr/đường cong ứng suất–biến dạng để hỗ trợ học, không mở rộng sang yếu cầu/phi tuyến.

## Ngoài phạm vi (không triển khai)

CFD, thiết kế máy, chẩn đoán ổ lăn, mô phỏng phi tuyến tổng quát, thư viện phần tử CAE quy mô lớn, FEM 3D/phi tuyến/tiếp xúc trong demonstrator.

## Cần xác minh

- Nếu syllabus chính thức của HCMUT có chương/mục khác so với slide AS2011, cần cập nhật Curriculum Map và content; app không tự gán chủ đề bổ sung là chính thức.
- Các công thức/điều kiện áp dụng nên được giảng viên rà soát; đặc biệt quy ước chỉ số trên/dưới và dấu ứng suất.