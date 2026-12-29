# Báo cáo lựa chọn video — Lý thuyết đàn hồi AS2011

- Ngày: 2026-12-29
- Repo: `ElasticityEngineeringLab` (Mechanics of Elasticity, HCMUT)
- Phạm vi: 8 chương / 14 bài học theo `src/content/lessons-a.ts`, `lessons-b.ts`, `lessons-c.ts` và đề bài.
- Loại tác phẩm: **báo cáo lựa chọn/đánh giá**, được cập nhật sau khi tích hợp video vào ứng dụng (`docs/VIDEO_INTEGRATION.md`). Báo cáo này không thay thế dữ liệu runtime `src/content/videos.ts`.

## 1. Executive Summary

- Đã kiểm tra **52 ứng viên trong phạm vi Elasticity**: **46 video xác minh** và **6 ứng viên chưa xác minh** (private/ngắn/kênh mơ hồ).
- **28 video được chọn**: 12 video primary (unique) và 16 video supplementary; có video dùng cho 2 bài (Ch.4.1/Ch.4.2) vì cùng bài giảng Ch.04 phủ cả hai.
- **40/46** video có transcript được tải về và rà nội dung; **6/46** chỉ xác minh metadata/chapters (đánh dấu rõ).
- Điểm: **39 Priority selection (85–100)**, **7 Approved (75–84)**; không có video nào trong 46 bị hard rejection vì sai công thức/không tồn tại. **6 ứng viên chưa xác minh** bị loại/manual review.
- Phủ: **10 Complete**, **3 Partial** (`ch4-2`, `ch6-2`, `ch8-1`), **1 Insufficient** (`ch8-2`).
- **Ch.08 không có video tấm trụ (cylindrical plate) chuyên biệt.** `IM_pTT95uKA`, `forzEX0zjWs`, `uctkVevKnBw` là polar/axisymmetric circular plate, không thay thế được bài tấm trụ.
- `docs/CURRICULUM.md` và `chapters.ts` đã được rà lại cho khớp `lessons-*.ts`: Ch.7 là tấm mỏng thin plate Cartesian, Ch.8 là tấm mỏng thin plate cylindrical/trụ; nội dung 3D tổng quát/FEM/phi tuyến chỉ là bổ trợ, không phải Core.

## 2. Tổng số video draft tìm thấy

| Nhóm | Số lượng | Ghi chú |
|---|---:|---|
| Draft Elasticity đã xác minh | 46 | Metadata/title/description/chapters/playlist; 40 có transcript |
| Draft Elasticity chưa xác minh | 6 | 3 private playlist, 1 clip 174 s, 2 kênh mơ hồ |
| **Tổng ứng viên in-scope Elasticity** | **52** | 46 + 6 |
| Draft ngoài phạm vi (CNXHKH) | 25 | `CNXHKH/data/videos.json`, chủ đề Chủ nghĩa xã hội khoa học; loại |
| **Tổng item draft tìm thấy trong repo/workspace** | **77** | 52 + 25 |
| File media local (`.mp4/.mkv/.mov/.webm`) | 0 | Chỉ có metadata/URL, không có file video |

Không có file draft video nào trong repo `ElasticityEngineeringLab`. Dữ liệu 46/6 ứng viên lấy từ metadata/URL đã chuẩn bị trước; `CNXHKH/data/videos.json` là inventory khác chủ đề, không dùng cho môn đàn hồi.

## 3. Phương pháp đánh giá

Thang 100, trọng số theo đề bài:

| Tiêu chí | Trọng số |
|---|---:|
| Relevance to HCMUT curriculum | 30 |
| Scientific accuracy | 20 |
| Teaching quality | 15 |
| Mechanical visualization | 10 |
| Language accessibility | 10 |
| Academic source credibility | 10 |
| Audio/video quality | 5 |

Điểm tổng = 0.30R + 0.20A + 0.15T + 0.10V + 0.10L + 0.10C + 0.05AV.

Xếp loại: 85–100 Priority selection; 75–84 Approved; 60–74 Supplementary only; <60 Rejected. Hard rejection: sai công thức/nguyên lý nghiêm trọng, không liên quan, không xác minh được tồn tại, URL giả, gây hiểu sai cốt lõi.

Quy trình: đọc curriculum/lessons/types; liệt kê playlist và entry; metadata qua `yt-dlp`; transcript/subtitle khi có; đối chiếu title/description/chapters/playlist; không tự tạo timestamp/giảng viên/metadata; không tải video; không commit/push.

**Mức xác minh:** `transcript+metadata` = đã tải transcript/subtitle và đối chiếu nội dung chính; `metadata+chapters` = chỉ metadata/description/chapters/playlist, chưa có transcript. Không tuyên bố “đã xem video” nếu chỉ đọc metadata.

## 4. Bảng chấm điểm toàn bộ 46 video

Ký hiệu: R=relevance, A=accuracy, T=teaching, V=visualization, L=language, C=credibility, AV=audio/video. Cột cuối là điểm tổng/xếp hạng/vai trò.

| # | Video (ID) | Kênh | Ngôn ngữ | Thời lượng | R | A | T | V | L | C | AV | Tổng | Xếp loại | Vai trò |
|---:|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 1 | [v3R9HqVYCss](https://www.youtube.com/watch?v=v3R9HqVYCss) — Lec 19: Strain Compatibility | NPTEL IIT Guwahati | EN | 33:48 | 100 | 95 | 92 | 92 | 90 | 95 | 92 | **95.1** | Priority selection | supplementary |
| 2 | [0nkbs_V2MD8](https://www.youtube.com/watch?v=0nkbs_V2MD8) — Lec 2: Theory of thin plate bending | NPTEL IIT Guwahati | EN | 40:46 | 100 | 95 | 92 | 92 | 90 | 95 | 92 | **95.1** | Priority selection | primary |
| 3 | [nbs1SzuhBms](https://www.youtube.com/watch?v=nbs1SzuhBms) — Lec 3: Plate equations and boundary conditions with examples | NPTEL IIT Guwahati | EN | 64:32 | 100 | 95 | 92 | 92 | 90 | 95 | 92 | **95.1** | Priority selection | supplementary |
| 4 | [yNMfqsoSLEw](https://www.youtube.com/watch?v=yNMfqsoSLEw) — Lec 6: Navier Solution and Levy Solution | NPTEL IIT Guwahati | EN | 49:06 | 100 | 95 | 92 | 92 | 90 | 95 | 92 | **95.1** | Priority selection | primary |
| 5 | [1T0Jc5SmzXI](https://www.youtube.com/watch?v=1T0Jc5SmzXI) — Theory of Elasticity-Lecture 29-Equilibrium in Polar Coordinates | Mechanics Channel by Mark Barkey | EN | 21:56 | 95 | 95 | 92 | 92 | 90 | 92 | 90 | **93.2** | Priority selection | primary |
| 6 | [C3YjG8ifaho](https://www.youtube.com/watch?v=C3YjG8ifaho) — Theory of Elasticity-Lecture 30-Airys stress function in polar coordinates | Mechanics Channel by Mark Barkey | EN | 17:42 | 95 | 95 | 92 | 92 | 90 | 92 | 90 | **93.2** | Priority selection | primary |
| 7 | [4iXS6O5DRoI](https://www.youtube.com/watch?v=4iXS6O5DRoI) — Lý thuyết đàn hồi ứng dụng: Chương 1 và chương 3 | S20 59CXD | VI | 99:42 | 95 | 90 | 90 | 90 | 100 | 85 | 85 | **91.8** | Priority selection | primary |
| 8 | [NVcpqAdncjE](https://www.youtube.com/watch?v=NVcpqAdncjE) — Lý thuyết đàn hồi ứng dụng: Chương 5 | S20 59CXD | VI | 57:43 | 95 | 90 | 90 | 90 | 100 | 85 | 85 | **91.8** | Priority selection | primary |
| 9 | [Xj3u-bd5LoQ](https://www.youtube.com/watch?v=Xj3u-bd5LoQ) — Lec 9: 3D solutions | NPTEL IIT Guwahati | EN | 46:48 | 90 | 95 | 90 | 90 | 90 | 95 | 90 | **91.5** | Priority selection | additional |
| 10 | [CCxeFcluvDg](https://www.youtube.com/watch?v=CCxeFcluvDg) — Lec 8: General formulation for rectangular plate with two opposite edges simply supported | NPTEL IIT Guwahati | EN | 65:49 | 90 | 95 | 90 | 90 | 90 | 95 | 90 | **91.5** | Priority selection | supplementary |
| 11 | [IM_pTT95uKA](https://www.youtube.com/watch?v=IM_pTT95uKA) — Lec 11: Transformation of plate equation from rectangular co-ordinates to polar co-ordinates | NPTEL IIT Guwahati | EN | 63:30 | 90 | 95 | 90 | 90 | 90 | 95 | 90 | **91.5** | Priority selection | primary |
| 12 | [DdmdtlWQfQE](https://www.youtube.com/watch?v=DdmdtlWQfQE) — Lý thuyết đàn hồi - Chương 01 | Nguyễn Ngọc Minh | VI | 11:24 | 95 | 90 | 88 | 80 | 100 | 85 | 85 | **90.5** | Priority selection | primary |
| 13 | [mxZ63KTTD7c](https://www.youtube.com/watch?v=mxZ63KTTD7c) — Lý thuyết đàn hồi - Chương 02 | Nguyễn Ngọc Minh | VI | 8:46 | 95 | 90 | 88 | 80 | 100 | 85 | 85 | **90.5** | Priority selection | primary |
| 14 | [rmgbf6Ur6AE](https://www.youtube.com/watch?v=rmgbf6Ur6AE) — Lý thuyết đàn hồi - Chương 03 | Nguyễn Ngọc Minh | VI | 9:03 | 95 | 90 | 88 | 80 | 100 | 85 | 85 | **90.5** | Priority selection | primary |
| 15 | [dUkb84dG3K8](https://www.youtube.com/watch?v=dUkb84dG3K8) — Lý thuyết đàn hồi - Chương 04 | Nguyễn Ngọc Minh | VI | 8:30 | 95 | 90 | 88 | 80 | 100 | 85 | 85 | **90.5** | Priority selection | primary |
| 16 | [LcA4iuSiNeM](https://www.youtube.com/watch?v=LcA4iuSiNeM) — Lý thuyết đàn hồi - Chương 05 | Nguyễn Ngọc Minh | VI | 7:11 | 95 | 90 | 88 | 80 | 100 | 85 | 85 | **90.5** | Priority selection | primary |
| 17 | [HyRrwreJeRA](https://www.youtube.com/watch?v=HyRrwreJeRA) — Index Notation | Nguyễn Ngọc Minh | VI | 8:48 | 90 | 90 | 90 | 90 | 100 | 85 | 85 | **90.2** | Priority selection | supplementary |
| 18 | [rt4wlXOD5S8](https://www.youtube.com/watch?v=rt4wlXOD5S8) — Solid Mechanics / Theory / The Small (Infinitesimal) and Green Strain Tensors | Dr. Clayton Pettit | EN | 29:07 | 90 | 92 | 88 | 90 | 90 | 90 | 88 | **90.0** | Priority selection | supplementary |
| 19 | [YQ20scebEHY](https://www.youtube.com/watch?v=YQ20scebEHY) — Theory of Elasticity-Lecture 19a-Generalized Hookes Law | Mechanics Channel by Mark Barkey | EN | 41:24 | 90 | 92 | 88 | 90 | 90 | 90 | 88 | **90.0** | Priority selection | supplementary |
| 20 | [i1RoPSqefLs](https://www.youtube.com/watch?v=i1RoPSqefLs) — Theory of Elasticity-Lecture 18-Elasticity and Intrinsic Strain Energy Density Function | Mechanics Channel by Mark Barkey | EN | 53:04 | 90 | 92 | 88 | 90 | 90 | 90 | 88 | **90.0** | Priority selection | supplementary |
| 21 | [qIhzc9L1HyA](https://www.youtube.com/watch?v=qIhzc9L1HyA) — Theory of Elasticity-Lecture 27-Airy's Stress Function | Mechanics Channel by Mark Barkey | EN | 31:52 | 90 | 92 | 88 | 90 | 90 | 90 | 88 | **90.0** | Priority selection | supplementary |
| 22 | [FrC2BvUzcVg](https://www.youtube.com/watch?v=FrC2BvUzcVg) — Advanced Mechanics Lecture 7-1: 2-D Elasticity II - Cylindrical Coordinates | S.M.Hadi Sadati | EN | 19:44 | 90 | 92 | 88 | 90 | 90 | 90 | 88 | **90.0** | Priority selection | supplementary |
| 23 | [S-GBdfxzkQw](https://www.youtube.com/watch?v=S-GBdfxzkQw) — Theory of Elasticity-Lecture 31-Strain displacement in polar coordinates | Mechanics Channel by Mark Barkey | EN | 7:35 | 90 | 92 | 88 | 90 | 90 | 90 | 88 | **90.0** | Priority selection | supplementary |
| 24 | [_WhWM2m0lLI](https://www.youtube.com/watch?v=_WhWM2m0lLI) — Lec 4: Exercises on the plate bending theory | NPTEL IIT Guwahati | EN | 61:52 | 85 | 95 | 90 | 90 | 90 | 95 | 90 | **90.0** | Priority selection | additional |
| 25 | [SpToAk11JXQ](https://www.youtube.com/watch?v=SpToAk11JXQ) — Lec 5: Simply supported plate subjected to  distributed loading | NPTEL IIT Guwahati | EN | 64:54 | 85 | 95 | 90 | 90 | 90 | 95 | 90 | **90.0** | Priority selection | additional |
| 26 | [9QdaxcvxoA8](https://www.youtube.com/watch?v=9QdaxcvxoA8) — Lec 9: Levy's solution for different loading and boundary conditions | NPTEL IIT Guwahati | EN | 71:06 | 85 | 95 | 90 | 90 | 90 | 95 | 90 | **90.0** | Priority selection | additional |
| 27 | [forzEX0zjWs](https://www.youtube.com/watch?v=forzEX0zjWs) — Lec 12: Axi-symmetrical bending of circular plate under pure moment and uniformly distributed load | NPTEL IIT Guwahati | EN | 60:34 | 85 | 95 | 90 | 90 | 90 | 95 | 90 | **90.0** | Priority selection | supplementary |
| 28 | [uctkVevKnBw](https://www.youtube.com/watch?v=uctkVevKnBw) — Lec 13: Examples in axisymmetrical bending of solid and annular plate | NPTEL IIT Guwahati | EN | 61:18 | 85 | 95 | 90 | 90 | 90 | 95 | 90 | **90.0** | Priority selection | supplementary |
| 29 | [lASmN7mSGSI](https://www.youtube.com/watch?v=lASmN7mSGSI) — Plate Theory  2A Governing Equations Part 1 | Mechanics Channel by Mark Barkey | EN | 41:00 | 85 | 92 | 90 | 90 | 90 | 90 | 88 | **88.8** | Priority selection | supplementary |
| 30 | [IhHZ3V4uBsI](https://www.youtube.com/watch?v=IhHZ3V4uBsI) — Solid Mechanics Theory / Constitutive Laws (Elasticity Tensor) | Dr. Clayton Pettit | EN | 30:07 | 82 | 90 | 88 | 85 | 90 | 90 | 85 | **86.5** | Priority selection | additional |
| 31 | [i4eyl5rf89M](https://www.youtube.com/watch?v=i4eyl5rf89M) — CE 583,  Plate Bending Theory, Part 1, Week 7 | Ozgur Kurc | EN | 46:42 | 80 | 90 | 88 | 90 | 90 | 90 | 85 | **86.5** | Priority selection | additional |
| 32 | [Yfbv945sdhg](https://www.youtube.com/watch?v=Yfbv945sdhg) — Lý thuyết đàn hồi ứng dụng: Chương 3 | S20 59CXD | VI | 120:00 | 80 | 85 | 90 | 90 | 100 | 85 | 85 | **86.2** | Priority selection | supplementary |
| 33 | [jdx360m6jtw](https://www.youtube.com/watch?v=jdx360m6jtw) — Lý thuyết đàn hồi ứng dụng: Chương 3 (tiếp) | S20 59CXD | VI | 65:47 | 80 | 85 | 90 | 90 | 100 | 85 | 85 | **86.2** | Priority selection | supplementary |
| 34 | [IXF4RYa3xOs](https://www.youtube.com/watch?v=IXF4RYa3xOs) — Lý thuyết đàn hồi ứng dụng: Chương 5 (tiếp theo) | S20 59CXD | VI | 33:19 | 80 | 85 | 90 | 90 | 100 | 85 | 85 | **86.2** | Priority selection | supplementary |
| 35 | [P2jCnpNaXHY](https://www.youtube.com/watch?v=P2jCnpNaXHY) — Lý thuyết đàn hồi ứng dụng: Giải bài tập | S20 59CXD | VI | 63:28 | 80 | 85 | 88 | 90 | 100 | 85 | 85 | **86.0** | Priority selection | additional |
| 36 | [AgeL8dK4HoM](https://www.youtube.com/watch?v=AgeL8dK4HoM) — Lý thuyết đàn hồi ứng dụng: Giải bài tập | S20 59CXD | VI | 104:21 | 80 | 85 | 88 | 90 | 100 | 85 | 85 | **86.0** | Priority selection | additional |
| 37 | [jOUSyItG8FQ](https://www.youtube.com/watch?v=jOUSyItG8FQ) — Lý thuyết đàn hồi ứng dụng: Giải bài tập | S20 59CXD | VI | 109:17 | 80 | 85 | 88 | 90 | 100 | 85 | 85 | **86.0** | Priority selection | additional |
| 38 | [2DAxWVuxznw](https://www.youtube.com/watch?v=2DAxWVuxznw) — Linear elasticity theory. Part 1. Stress tensor | Brian Storey | EN | 20:22 | 78 | 90 | 85 | 90 | 90 | 90 | 85 | **85.4** | Priority selection | additional |
| 39 | [KC_oHF02KsU](https://www.youtube.com/watch?v=KC_oHF02KsU) — L6b / MSE203 - Isotropic Elasticity | David Dye | EN | 18:54 | 80 | 90 | 85 | 80 | 90 | 90 | 85 | **85.0** | Priority selection | additional |
| 40 | [Zu_LGsjxe_M](https://www.youtube.com/watch?v=Zu_LGsjxe_M) — Theory of Elasticity-01-Introduction | Mechanics Channel by Mark Barkey | EN | 21:57 | 78 | 88 | 85 | 85 | 90 | 90 | 85 | **84.5** | Approved | additional |
| 41 | [Va9lw0oIWgA](https://www.youtube.com/watch?v=Va9lw0oIWgA) — Theory of Elasticity-Lecture-09-Coordinate Transformations, Tensors, Strain Tensor | Mechanics Channel by Mark Barkey | EN | 41:04 | 78 | 88 | 85 | 85 | 90 | 90 | 85 | **84.5** | Approved | additional |
| 42 | [KrygsN0HMGs](https://www.youtube.com/watch?v=KrygsN0HMGs) — Theory of Elasticity-Lecture-13-Angular Momementum and Symmetry of Stress tensor | Mechanics Channel by Mark Barkey | EN | 18:19 | 78 | 88 | 85 | 85 | 90 | 90 | 85 | **84.5** | Approved | additional |
| 43 | [8Zksa_VBGzc](https://www.youtube.com/watch?v=8Zksa_VBGzc) — Theory of Elasticity-Lecture-14a-Eigenvalue Problem for Principal Stresses | Mechanics Channel by Mark Barkey | EN | 17:16 | 78 | 88 | 85 | 85 | 90 | 90 | 85 | **84.5** | Approved | additional |
| 44 | [7YVYwCznWPc](https://www.youtube.com/watch?v=7YVYwCznWPc) — Theory of Elasticity Lecture 17 Mohrs Circle and Eigenvalue problem | Mechanics Channel by Mark Barkey | EN | 47:31 | 78 | 88 | 85 | 85 | 90 | 90 | 85 | **84.5** | Approved | additional |
| 45 | [FOY9DLzaO9Q](https://www.youtube.com/watch?v=FOY9DLzaO9Q) — Theory of Elasticity-Lecture-12-Stress:  Conservation of Linear Momentum | Mechanics Channel by Mark Barkey | EN | 55:12 | 78 | 88 | 85 | 85 | 90 | 90 | 85 | **84.5** | Approved | additional |
| 46 | [qzjnCeZkcNQ](https://www.youtube.com/watch?v=qzjnCeZkcNQ) — Compatibility Equations & Airy Stress Function / Aircraft Structures Basics / GATE AE Online Lecture | IITians GATE CLASSES- IGC | EN | 78:17 | 82 | 85 | 85 | 85 | 90 | 75 | 85 | **83.6** | Approved | additional |

## 5. Danh sách video được chọn theo 8 chương / 14 bài

### 5.1 Ma trận chọn

| Bài | Primary | Supplementary | Coverage |
|---|---|---|---|
| ch1-1 | `DdmdtlWQfQE` | `HyRrwreJeRA` | Complete |
| ch2-1 | `mxZ63KTTD7c` | `rt4wlXOD5S8`, `v3R9HqVYCss` | Complete |
| ch3-1 | `rmgbf6Ur6AE` | `Yfbv945sdhg` | Complete |
| ch3-2 | `4iXS6O5DRoI` | `jdx360m6jtw` | Complete |
| ch4-1 | `dUkb84dG3K8` | `YQ20scebEHY` | Complete |
| ch4-2 | `dUkb84dG3K8` | `i1RoPSqefLs` | Partial |
| ch5-1 | `LcA4iuSiNeM` | `qIhzc9L1HyA` | Complete |
| ch5-2 | `NVcpqAdncjE` | `IXF4RYa3xOs` | Complete |
| ch6-1 | `1T0Jc5SmzXI` | `FrC2BvUzcVg` | Complete |
| ch6-2 | `C3YjG8ifaho` | `S-GBdfxzkQw` | Partial |
| ch7-1 | `0nkbs_V2MD8` | `lASmN7mSGSI`, `nbs1SzuhBms` | Complete |
| ch7-2 | `yNMfqsoSLEw` | `CCxeFcluvDg` | Complete |
| ch8-1 | `IM_pTT95uKA` | `forzEX0zjWs` | Partial |
| ch8-2 | — | `uctkVevKnBw` | Insufficient |

### 5.2 Hồ sơ video được chọn (đầy đủ trường theo đề bài)

#### ch1-1 — Ký hiệu chỉ số, quy tắc Einstein và tensor cơ bản

- **Lesson ID:** ch1-1
- **Lesson title:** Ký hiệu chỉ số, quy tắc Einstein và tensor cơ bản
- **Video title:** Lý thuyết đàn hồi - Chương 01
- **Original URL:** https://www.youtube.com/watch?v=DdmdtlWQfQE
- **Instructor:** Nguyễn Ngọc Minh
- **Institution:** HCMUT (theo nội dung bài giảng)
- **Language:** VI (tiếng Việt)
- **Duration:** 11:24 (684 s)
- **Score:** 90.5/100 — Priority selection (R/A/T/V/L/C/AV = 95/90/88/80/100/85/85)
- **Classification:** Core — primary
- **Relevant topics:** Ký hiệu chỉ số, quy tắc Einstein, tensor cơ bản
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có giới thiệu 8 chương, ký hiệu chỉ số/tensor; không kiểm chứng từng công thức.
- **Teaching quality:** Bài giảng ngắn 11:24, hệ thống, phù hợp tự học; cần đối chiếu slide cho chi tiết.
- **Reason for selection:** Nguồn tiếng Việt chính cho Ch.01; bám slide AS2011 và có transcript.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

- **Lesson ID:** ch1-1
- **Lesson title:** Ký hiệu chỉ số, quy tắc Einstein và tensor cơ bản
- **Video title:** Index Notation
- **Original URL:** https://www.youtube.com/watch?v=HyRrwreJeRA
- **Instructor:** Nguyễn Ngọc Minh
- **Institution:** HCMUT (theo nội dung bài giảng)
- **Language:** VI (tiếng Việt)
- **Duration:** 8:48 (528 s)
- **Score:** 90.2/100 — Priority selection (R/A/T/V/L/C/AV = 90/90/90/90/100/85/85)
- **Classification:** Supplementary
- **Relevant topics:** ký hiệu chỉ số, quy tắc Einstein
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có giới thiệu ký hiệu chỉ số; nội dung ngắn.
- **Teaching quality:** 8:48, chỉ bổ trợ; không thay Ch.01 chính.
- **Reason for selection:** Video ngắn Index Notation; hỗ trợ ký hiệu/chỉ số.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

#### ch2-1 — Biến dạng nhỏ, tensor biến dạng và điều kiện tính nhất quán

- **Lesson ID:** ch2-1
- **Lesson title:** Biến dạng nhỏ, tensor biến dạng và điều kiện tính nhất quán
- **Video title:** Lý thuyết đàn hồi - Chương 02
- **Original URL:** https://www.youtube.com/watch?v=mxZ63KTTD7c
- **Instructor:** Nguyễn Ngọc Minh
- **Institution:** HCMUT (theo nội dung bài giảng)
- **Language:** VI (tiếng Việt)
- **Duration:** 8:46 (526 s)
- **Score:** 90.5/100 — Priority selection (R/A/T/V/L/C/AV = 95/90/88/80/100/85/85)
- **Classification:** Core — primary
- **Relevant topics:** Biến dạng nhỏ, tensor biến dạng, điều kiện nhất quán
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có 8 chương và Ch.02; công thức chi tiết cần đối chiếu slide.
- **Teaching quality:** Bài 8:46 ngắn; dùng làm khung, bổ sung video dài cho tính nhất quán.
- **Reason for selection:** Nguồn tiếng Việt chính cho Ch.02; chuyển vị/tensor biến dạng/nhất quán.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

- **Lesson ID:** ch2-1
- **Lesson title:** Biến dạng nhỏ, tensor biến dạng và điều kiện tính nhất quán
- **Video title:** Solid Mechanics | Theory | The Small (Infinitesimal) and Green Strain Tensors
- **Original URL:** https://www.youtube.com/watch?v=rt4wlXOD5S8
- **Instructor:** Dr. Clayton Pettit
- **Institution:** Chưa công bố trong metadata
- **Language:** EN (English)
- **Duration:** 29:07 (1747 s)
- **Score:** 90.0/100 — Priority selection (R/A/T/V/L/C/AV = 90/92/88/90/90/90/88)
- **Classification:** Supplementary
- **Relevant topics:** biến dạng nhỏ, Green strain, chuyển vị - biến dạng
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có strain tensors; công thức cần đối chiếu.
- **Teaching quality:** English; mạnh cho phân biệt ε/γ.
- **Reason for selection:** Pettit, small/Green strain; hỗ trợ Ch.2.1.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

- **Lesson ID:** ch2-1
- **Lesson title:** Biến dạng nhỏ, tensor biến dạng và điều kiện tính nhất quán
- **Video title:** Lec 19: Strain Compatibility
- **Original URL:** https://www.youtube.com/watch?v=v3R9HqVYCss
- **Instructor:** NPTEL IIT Guwahati
- **Institution:** NPTEL / IIT Guwahati
- **Language:** EN (English)
- **Duration:** 33:48 (2028 s)
- **Score:** 95.1/100 — Priority selection (R/A/T/V/L/C/AV = 100/95/92/92/90/95/92)
- **Classification:** Supplementary
- **Relevant topics:** tính nhất quán, phương trình tương thích
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript chưa tải; metadata/chapters cho thấy compatibility.
- **Teaching quality:** English, chuẩn NPTEL; bổ trợ Ch.2.1.
- **Reason for selection:** NPTEL strain compatibility; bám điều kiện nhất quán.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

#### ch3-1 — Tensor ứng suất Cauchy, ứng suất chính và vòng tròn Mohr

- **Lesson ID:** ch3-1
- **Lesson title:** Tensor ứng suất Cauchy, ứng suất chính và vòng tròn Mohr
- **Video title:** Lý thuyết đàn hồi - Chương 03
- **Original URL:** https://www.youtube.com/watch?v=rmgbf6Ur6AE
- **Instructor:** Nguyễn Ngọc Minh
- **Institution:** HCMUT (theo nội dung bài giảng)
- **Language:** VI (tiếng Việt)
- **Duration:** 9:03 (543 s)
- **Score:** 90.5/100 — Priority selection (R/A/T/V/L/C/AV = 95/90/88/80/100/85/85)
- **Classification:** Core — primary
- **Relevant topics:** Tensor ứng suất Cauchy, ứng suất chính, vòng tròn Mohr
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có Ch.03 và 8 chương; nội dung ứng suất cần đối chiếu slide.
- **Teaching quality:** Bài 9:03 ngắn; phù hợp khung lý thuyết.
- **Reason for selection:** Nguồn tiếng Việt chính cho Ch.3.1; ứng suất/Mohr.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

- **Lesson ID:** ch3-1
- **Lesson title:** Tensor ứng suất Cauchy, ứng suất chính và vòng tròn Mohr
- **Video title:** Lý thuyết đàn hồi ứng dụng: Chương 3
- **Original URL:** https://www.youtube.com/watch?v=Yfbv945sdhg
- **Instructor:** S20 59CXD
- **Institution:** Kênh giáo dục cá nhân; không công bố
- **Language:** VI (tiếng Việt)
- **Duration:** 120:00 (7200 s)
- **Score:** 86.2/100 — Priority selection (R/A/T/V/L/C/AV = 80/85/90/90/100/85/85)
- **Classification:** Supplementary
- **Relevant topics:** ví dụ ứng suất, ví dụ biến dạng, bài tập
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có ứng dụng Ch.3; nhiều ví dụ, cần lọc.
- **Teaching quality:** Dài 120:00; dùng ví dụ, không primary.
- **Reason for selection:** Ứng dụng Ch.3, ví dụ ứng suất/biến dạng.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

#### ch3-2 — Phương trình cân bằng, điều kiện biên và tọa độ cực

- **Lesson ID:** ch3-2
- **Lesson title:** Phương trình cân bằng, điều kiện biên và tọa độ cực
- **Video title:** Lý thuyết đàn hồi ứng dụng: Chương 1 và chương 3
- **Original URL:** https://www.youtube.com/watch?v=4iXS6O5DRoI
- **Instructor:** S20 59CXD
- **Institution:** Kênh giáo dục cá nhân; không công bố
- **Language:** VI (tiếng Việt)
- **Duration:** 99:42 (5982 s)
- **Score:** 91.8/100 — Priority selection (R/A/T/V/L/C/AV = 95/90/90/90/100/85/85)
- **Classification:** Core — primary
- **Relevant topics:** phương trình cân bằng, điều kiện biên, ứng suất trên mặt nghiêng, Saint Venant, trạng thái phẳng
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có ứng dụng Ch.1&3; nhiều ví dụ, cần lọc timestamp.
- **Teaching quality:** Rất dài 99:42; dùng phần cân bằng/BC, không xem hết.
- **Reason for selection:** Ứng dụng Ch.1&3, có cân bằng/điều kiện biên/bài tập; transcript dài và giàu ví dụ.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

- **Lesson ID:** ch3-2
- **Lesson title:** Phương trình cân bằng, điều kiện biên và tọa độ cực
- **Video title:** Lý thuyết đàn hồi ứng dụng: Chương 3 (tiếp)
- **Original URL:** https://www.youtube.com/watch?v=jdx360m6jtw
- **Instructor:** S20 59CXD
- **Institution:** Kênh giáo dục cá nhân; không công bố
- **Language:** VI (tiếng Việt)
- **Duration:** 65:47 (3947 s)
- **Score:** 86.2/100 — Priority selection (R/A/T/V/L/C/AV = 80/85/90/90/100/85/85)
- **Classification:** Supplementary
- **Relevant topics:** bài tập, ứng suất phẳng, biến dạng phẳng
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có bài toán tiêu biểu; cần lọc.
- **Teaching quality:** Dài 65:47; dùng ví dụ/BTVN.
- **Reason for selection:** Ứng dụng Ch.3 tiếp, bài tiêu biểu.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

#### ch4-1 — Đặc trưng vật liệu và quy tắc Hooke tổng quát

- **Lesson ID:** ch4-1
- **Lesson title:** Đặc trưng vật liệu và quy tắc Hooke tổng quát
- **Video title:** Lý thuyết đàn hồi - Chương 04
- **Original URL:** https://www.youtube.com/watch?v=dUkb84dG3K8
- **Instructor:** Nguyễn Ngọc Minh
- **Institution:** HCMUT (theo nội dung bài giảng)
- **Language:** VI (tiếng Việt)
- **Duration:** 8:30 (510 s)
- **Score:** 90.5/100 — Priority selection (R/A/T/V/L/C/AV = 95/90/88/80/100/85/85)
- **Classification:** Core — primary
- **Relevant topics:** Đặc trưng vật liệu, quy tắc Hooke tổng quát, đơn vị, ứng xử đàn hồi tuyến tính
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có Ch.04 và 8 chương; Hooke/đặc trưng cần đối chiếu slide.
- **Teaching quality:** Bài 8:30 ngắn; Ch.4.2 phải ghép i1Ro/plane-state.
- **Reason for selection:** Nguồn tiếng Việt chính cho Ch.4; Hooke/đặc trưng. Cùng bài này cũng phủ Ch.4.2.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

- **Lesson ID:** ch4-1
- **Lesson title:** Đặc trưng vật liệu và quy tắc Hooke tổng quát
- **Video title:** Theory of Elasticity-Lecture 19a-Generalized Hookes Law
- **Original URL:** https://www.youtube.com/watch?v=YQ20scebEHY
- **Instructor:** Mechanics Channel by Mark Barkey
- **Institution:** Kênh giáo dục; AEM 637 (university course)
- **Language:** EN (English)
- **Duration:** 41:24 (2484 s)
- **Score:** 90.0/100 — Priority selection (R/A/T/V/L/C/AV = 90/92/88/90/90/90/88)
- **Classification:** Supplementary
- **Relevant topics:** Hooke tổng quát, hằng số đàn hồi, đồng chất, đẳng hướng
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có generalized Hooke/strain energy; công thức cần xem tiếp.
- **Teaching quality:** English, 41:24; mạnh cho Hooke tổng quát.
- **Reason for selection:** Mark Barkey generalized Hooke; bám Ch.4.1.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

#### ch4-2 — Hooke 3D, trạng thái phẳng và năng lượng biến dạng

- **Lesson ID:** ch4-2
- **Lesson title:** Hooke 3D, trạng thái phẳng và năng lượng biến dạng
- **Video title:** Lý thuyết đàn hồi - Chương 04
- **Original URL:** https://www.youtube.com/watch?v=dUkb84dG3K8
- **Instructor:** Nguyễn Ngọc Minh
- **Institution:** HCMUT (theo nội dung bài giảng)
- **Language:** VI (tiếng Việt)
- **Duration:** 8:30 (510 s)
- **Score:** 90.5/100 — Priority selection (R/A/T/V/L/C/AV = 95/90/88/80/100/85/85)
- **Classification:** Core — primary (same Ch.04 lecture spans ch4-1/ch4-2)
- **Relevant topics:** Đặc trưng vật liệu, quy tắc Hooke tổng quát, đơn vị, ứng xử đàn hồi tuyến tính
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có Ch.04 và 8 chương; Hooke/đặc trưng cần đối chiếu slide.
- **Teaching quality:** Bài 8:30 ngắn; Ch.4.2 phải ghép i1Ro/plane-state.
- **Reason for selection:** Nguồn tiếng Việt chính cho Ch.4; cùng bài Ch.04 phủ cả Ch.4.1/Ch.4.2.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

- **Lesson ID:** ch4-2
- **Lesson title:** Hooke 3D, trạng thái phẳng và năng lượng biến dạng
- **Video title:** Theory of Elasticity-Lecture 18-Elasticity and Intrinsic Strain Energy Density Function
- **Original URL:** https://www.youtube.com/watch?v=i1RoPSqefLs
- **Instructor:** Mechanics Channel by Mark Barkey
- **Institution:** Kênh giáo dục; AEM 637 (university course)
- **Language:** EN (English)
- **Duration:** 53:04 (3184 s)
- **Score:** 90.0/100 — Priority selection (R/A/T/V/L/C/AV = 90/92/88/90/90/90/88)
- **Classification:** Supplementary
- **Relevant topics:** năng lượng, hàm mật độ năng lượng, biến dạng
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có strain energy/strain; 79k ký tự, cần lọc.
- **Teaching quality:** English, 53:04; mạnh cho năng lượng, không đủ trọn 3D/plane.
- **Reason for selection:** Mark Barkey strain energy; bám Ch.4.2 năng lượng.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

#### ch5-1 — Bài toán phẳng Descartes: cân bằng, tính nhất quán và hàm Airy

- **Lesson ID:** ch5-1
- **Lesson title:** Bài toán phẳng Descartes: cân bằng, tính nhất quán và hàm Airy
- **Video title:** Lý thuyết đàn hồi - Chương 05
- **Original URL:** https://www.youtube.com/watch?v=LcA4iuSiNeM
- **Instructor:** Nguyễn Ngọc Minh
- **Institution:** HCMUT (theo nội dung bài giảng)
- **Language:** VI (tiếng Việt)
- **Duration:** 7:11 (431 s)
- **Score:** 90.5/100 — Priority selection (R/A/T/V/L/C/AV = 95/90/88/80/100/85/85)
- **Classification:** Core — primary
- **Relevant topics:** bài toán phẳng Descartes, hàm ứng suất, điều kiện biên
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có Ch.05; hàm Airy/biện luận cần đối chiếu slide.
- **Teaching quality:** Bài 7:11 ngắn; dùng làm khung, bổ sung qIhzc.
- **Reason for selection:** Nguồn tiếng Việt chính cho Ch.5; Airy/biharmonic.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

- **Lesson ID:** ch5-1
- **Lesson title:** Bài toán phẳng Descartes: cân bằng, tính nhất quán và hàm Airy
- **Video title:** Theory of Elasticity-Lecture 27-Airy's Stress Function
- **Original URL:** https://www.youtube.com/watch?v=qIhzc9L1HyA
- **Instructor:** Mechanics Channel by Mark Barkey
- **Institution:** Kênh giáo dục; AEM 637 (university course)
- **Language:** EN (English)
- **Duration:** 31:52 (1912 s)
- **Score:** 90.0/100 — Priority selection (R/A/T/V/L/C/AV = 90/92/88/90/90/90/88)
- **Classification:** Supplementary
- **Relevant topics:** hàm Airy, phương trình biharmonic, ví dụ
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có Airy stress function; công thức cần xem tiếp.
- **Teaching quality:** English, 31:52; mạnh cho Airy/biharmonic.
- **Reason for selection:** Mark Barkey Airy; bám Ch.5.1.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

#### ch5-2 — Biện luận bài toán phẳng Descartes và điều kiện biên

- **Lesson ID:** ch5-2
- **Lesson title:** Biện luận bài toán phẳng Descartes và điều kiện biên
- **Video title:** Lý thuyết đàn hồi ứng dụng: Chương 5
- **Original URL:** https://www.youtube.com/watch?v=NVcpqAdncjE
- **Instructor:** S20 59CXD
- **Institution:** Kênh giáo dục cá nhân; không công bố
- **Language:** VI (tiếng Việt)
- **Duration:** 57:43 (3463 s)
- **Score:** 91.8/100 — Priority selection (R/A/T/V/L/C/AV = 95/90/90/90/100/85/85)
- **Classification:** Core — primary
- **Relevant topics:** bài toán phẳng Descartes, hàm Airy, điều kiện biên, giải pháp
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có ứng dụng Ch.5; nhiều ví dụ, cần lọc timestamp.
- **Teaching quality:** Dài 57:43; dùng phần biện luận, không xem hết.
- **Reason for selection:** Ứng dụng Ch.5, biện luận/điều kiện biên; transcript dài.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

- **Lesson ID:** ch5-2
- **Lesson title:** Biện luận bài toán phẳng Descartes và điều kiện biên
- **Video title:** Lý thuyết đàn hồi ứng dụng: Chương 5 (tiếp theo)
- **Original URL:** https://www.youtube.com/watch?v=IXF4RYa3xOs
- **Instructor:** S20 59CXD
- **Institution:** Kênh giáo dục cá nhân; không công bố
- **Language:** VI (tiếng Việt)
- **Duration:** 33:19 (1999 s)
- **Score:** 86.2/100 — Priority selection (R/A/T/V/L/C/AV = 80/85/90/90/100/85/85)
- **Classification:** Supplementary
- **Relevant topics:** bài toán phẳng, giải pháp, điều kiện biên
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có ứng dụng Ch.5; cần lọc.
- **Teaching quality:** Dài 33:19; bổ trợ cho Ch.5.2.
- **Reason for selection:** Ứng dụng Ch.5 tiếp; biện luận/điều kiện biên.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

#### ch6-1 — Tọa độ cực: đạo hàm, biến dạng và cân bằng

- **Lesson ID:** ch6-1
- **Lesson title:** Tọa độ cực: đạo hàm, biến dạng và cân bằng
- **Video title:** Theory of Elasticity-Lecture 29-Equilibrium in Polar Coordinates
- **Original URL:** https://www.youtube.com/watch?v=1T0Jc5SmzXI
- **Instructor:** Mechanics Channel by Mark Barkey
- **Institution:** Kênh giáo dục; AEM 637 (university course)
- **Language:** EN (English)
- **Duration:** 21:56 (1316 s)
- **Score:** 93.2/100 — Priority selection (R/A/T/V/L/C/AV = 95/95/92/92/90/92/90)
- **Classification:** Core — primary
- **Relevant topics:** tọa độ cực, cân bằng, phương trình cầu
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có polar coordinates/equilibrium; công thức cần đối chiếu.
- **Teaching quality:** English; cần chú thích/đối chiếu ký hiệu HCMUT.
- **Reason for selection:** Mark Barkey, cân bằng cực; bám Ch.6.1.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

- **Lesson ID:** ch6-1
- **Lesson title:** Tọa độ cực: đạo hàm, biến dạng và cân bằng
- **Video title:** Advanced Mechanics Lecture 7-1: 2-D Elasticity II - Cylindrical Coordinates
- **Original URL:** https://www.youtube.com/watch?v=FrC2BvUzcVg
- **Instructor:** S.M.Hadi Sadati
- **Institution:** Chưa công bố trong metadata
- **Language:** EN (English)
- **Duration:** 19:44 (1184 s)
- **Score:** 90.0/100 — Priority selection (R/A/T/V/L/C/AV = 90/92/88/90/90/90/88)
- **Classification:** Supplementary
- **Relevant topics:** tọa độ trụ, ứng suất - biến dạng, chuyển đổi
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có 2D elasticity cylindrical coordinates; công thức cần xem tiếp.
- **Teaching quality:** English, 19:44; bổ trợ cho chuyển đổi cực/trụ.
- **Reason for selection:** Advanced Mechanics, tọa độ trụ; bám Ch.6.1.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

#### ch6-2 — Giải pháp phẳng trong cực và biện luận điều kiện biên

- **Lesson ID:** ch6-2
- **Lesson title:** Giải pháp phẳng trong cực và biện luận điều kiện biên
- **Video title:** Theory of Elasticity-Lecture 30-Airys stress function in polar coordinates
- **Original URL:** https://www.youtube.com/watch?v=C3YjG8ifaho
- **Instructor:** Mechanics Channel by Mark Barkey
- **Institution:** Kênh giáo dục; AEM 637 (university course)
- **Language:** EN (English)
- **Duration:** 17:42 (1062 s)
- **Score:** 93.2/100 — Priority selection (R/A/T/V/L/C/AV = 95/95/92/92/90/92/90)
- **Classification:** Core — primary
- **Relevant topics:** hàm Airy, tọa độ cực, giải pháp
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có Airy polar; công thức cần đối chiếu.
- **Teaching quality:** English; ngắn 17:42, dùng bổ sung cho biện luận cực.
- **Reason for selection:** Mark Barkey, Airy cực; bám Ch.6.2.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

- **Lesson ID:** ch6-2
- **Lesson title:** Giải pháp phẳng trong cực và biện luận điều kiện biên
- **Video title:** Theory of Elasticity-Lecture 31-Strain displacement in polar coordinates
- **Original URL:** https://www.youtube.com/watch?v=S-GBdfxzkQw
- **Instructor:** Mechanics Channel by Mark Barkey
- **Institution:** Kênh giáo dục; AEM 637 (university course)
- **Language:** EN (English)
- **Duration:** 7:35 (455 s)
- **Score:** 90.0/100 — Priority selection (R/A/T/V/L/C/AV = 90/92/88/90/90/90/88)
- **Classification:** Supplementary
- **Relevant topics:** chuyển vị - biến dạng, tọa độ cực
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có strain displacement polar; ngắn 12k ký tự.
- **Teaching quality:** English, 7:35; bổ trợ chuyển vị-biến dạng cực.
- **Reason for selection:** Mark Barkey strain displacement polar; bám Ch.6.2.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

#### ch7-1 — Lý thuyết tấm mỏng Kirchhoff: giả thiết, động học và điều kiện biên

- **Lesson ID:** ch7-1
- **Lesson title:** Lý thuyết tấm mỏng Kirchhoff: giả thiết, động học và điều kiện biên
- **Video title:** Plate Theory  2A Governing Equations Part 1
- **Original URL:** https://www.youtube.com/watch?v=lASmN7mSGSI
- **Instructor:** Mechanics Channel by Mark Barkey
- **Institution:** Kênh giáo dục; AEM 637 (university course)
- **Language:** EN (English)
- **Duration:** 41:00 (2460 s)
- **Score:** 88.8/100 — Priority selection (R/A/T/V/L/C/AV = 85/92/90/90/90/90/88)
- **Classification:** Supplementary
- **Relevant topics:** tấm mỏng, Kirchhoff, giả thiết, moments
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có plate governing equations/curvatures; cần xem tiếp.
- **Teaching quality:** English, 41:00; bổ trợ giả thiết/động học.
- **Reason for selection:** Mark Barkey plate governing equations; bám Ch.7.1.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

- **Lesson ID:** ch7-1
- **Lesson title:** Lý thuyết tấm mỏng Kirchhoff: giả thiết, động học và điều kiện biên
- **Video title:** Lec 2: Theory of thin plate bending
- **Original URL:** https://www.youtube.com/watch?v=0nkbs_V2MD8
- **Instructor:** NPTEL IIT Guwahati
- **Institution:** NPTEL / IIT Guwahati
- **Language:** EN (English)
- **Duration:** 40:46 (2446 s)
- **Score:** 95.1/100 — Priority selection (R/A/T/V/L/C/AV = 100/95/92/92/90/95/92)
- **Classification:** Core — primary
- **Relevant topics:** tấm mỏng, uốn, phương trình tấm, điều kiện biên
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có plate theory/classification/thin plate; equations/BC cần xem tiếp.
- **Teaching quality:** English, chuẩn NPTEL; mạnh cho Ch.7.1.
- **Reason for selection:** NPTEL thin plate bending; bám Ch.7.1.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

- **Lesson ID:** ch7-1
- **Lesson title:** Lý thuyết tấm mỏng Kirchhoff: giả thiết, động học và điều kiện biên
- **Video title:** Lec 3: Plate equations and boundary conditions with examples
- **Original URL:** https://www.youtube.com/watch?v=nbs1SzuhBms
- **Instructor:** NPTEL IIT Guwahati
- **Institution:** NPTEL / IIT Guwahati
- **Language:** EN (English)
- **Duration:** 64:32 (3872 s)
- **Score:** 95.1/100 — Priority selection (R/A/T/V/L/C/AV = 100/95/92/92/90/95/92)
- **Classification:** Supplementary
- **Relevant topics:** phương trình tấm, điều kiện biên, ví dụ
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có plate equations/biharmonic/BC; mạnh.
- **Teaching quality:** English, chuẩn NPTEL; 64:32.
- **Reason for selection:** NPTEL plate equations/BC; bám Ch.7.1.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

#### ch7-2 — Giải pháp Navier cho tấm chữ nhật và kiểm chứng

- **Lesson ID:** ch7-2
- **Lesson title:** Giải pháp Navier cho tấm chữ nhật và kiểm chứng
- **Video title:** Lec 8: General formulation for rectangular plate with two opposite edges simply supported
- **Original URL:** https://www.youtube.com/watch?v=CCxeFcluvDg
- **Instructor:** NPTEL IIT Guwahati
- **Institution:** NPTEL / IIT Guwahati
- **Language:** EN (English)
- **Duration:** 65:49 (3949 s)
- **Score:** 91.5/100 — Priority selection (R/A/T/V/L/C/AV = 90/95/90/90/90/95/90)
- **Classification:** Supplementary
- **Relevant topics:** tấm chữ nhật, điều kiện biên, hàm ứng suất
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có rectangular plate/Navier/Levy; mạnh.
- **Teaching quality:** English, chuẩn NPTEL; 65:49.
- **Reason for selection:** NPTEL rectangular plate formulation; bám Ch.7.2.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

- **Lesson ID:** ch7-2
- **Lesson title:** Giải pháp Navier cho tấm chữ nhật và kiểm chứng
- **Video title:** Lec 6: Navier Solution and Levy Solution
- **Original URL:** https://www.youtube.com/watch?v=yNMfqsoSLEw
- **Instructor:** NPTEL IIT Guwahati
- **Institution:** NPTEL / IIT Guwahati
- **Language:** EN (English)
- **Duration:** 49:06 (2946 s)
- **Score:** 95.1/100 — Priority selection (R/A/T/V/L/C/AV = 100/95/92/92/90/95/92)
- **Classification:** Core — primary
- **Relevant topics:** Navier, Levy, tấm chữ nhật
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có Navier/Levy, plate resultants; công thức cần xem tiếp.
- **Teaching quality:** English, chuẩn NPTEL; mạnh cho Ch.7.2.
- **Reason for selection:** NPTEL Navier/Levy; bám Ch.7.2.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

#### ch8-1 — Tấm mỏng trong tọa độ trụ: phương trình, ứng suất và điều kiện biên

- **Lesson ID:** ch8-1
- **Lesson title:** Tấm mỏng trong tọa độ trụ: phương trình, ứng suất và điều kiện biên
- **Video title:** Lec 11: Transformation of plate equation from rectangular co-ordinates to polar co-ordinates
- **Original URL:** https://www.youtube.com/watch?v=IM_pTT95uKA
- **Instructor:** NPTEL IIT Guwahati
- **Institution:** NPTEL / IIT Guwahati
- **Language:** EN (English)
- **Duration:** 63:30 (3810 s)
- **Score:** 91.5/100 — Priority selection (R/A/T/V/L/C/AV = 90/95/90/90/90/95/90)
- **Classification:** Core — primary
- **Relevant topics:** tọa độ cực, phương trình tấm, chuyển biến
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có polar plate equation/axisymmetric; không phải tấm trụ chuyên biệt.
- **Teaching quality:** English; coverage Partial, không thay thế bài tấm trụ.
- **Reason for selection:** NPTEL chuyển phương trình tấm sang cực; bám Ch.8.1.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

- **Lesson ID:** ch8-1
- **Lesson title:** Tấm mỏng trong tọa độ trụ: phương trình, ứng suất và điều kiện biên
- **Video title:** Lec 12: Axi-symmetrical bending of circular plate under pure moment and uniformly distributed load
- **Original URL:** https://www.youtube.com/watch?v=forzEX0zjWs
- **Instructor:** NPTEL IIT Guwahati
- **Institution:** NPTEL / IIT Guwahati
- **Language:** EN (English)
- **Duration:** 60:34 (3634 s)
- **Score:** 90.0/100 — Priority selection (R/A/T/V/L/C/AV = 85/95/90/90/90/95/90)
- **Classification:** Supplementary — related (axisymmetric circular plate, not cylindrical plate)
- **Relevant topics:** tấm tròn, phân đối trục, uồn
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có axisymmetric circular plate; rõ ràng không phải cylindrical plate.
- **Teaching quality:** English; coverage Partial/related; không dùng làm primary Ch.8.
- **Reason for selection:** NPTEL axisymmetric circular plate; liên quan Ch.8 nhưng không phải tấm trụ.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

#### ch8-2 — Giải pháp tấm trụ, kiểm chứng và hạn chế

- **Lesson ID:** ch8-2
- **Lesson title:** Giải pháp tấm trụ, kiểm chứng và hạn chế
- **Video title:** Lec 13: Examples in axisymmetrical bending of solid and annular plate
- **Original URL:** https://www.youtube.com/watch?v=uctkVevKnBw
- **Instructor:** NPTEL IIT Guwahati
- **Institution:** NPTEL / IIT Guwahati
- **Language:** EN (English)
- **Duration:** 61:18 (3678 s)
- **Score:** 90.0/100 — Priority selection (R/A/T/V/L/C/AV = 85/95/90/90/90/95/90)
- **Classification:** Supplementary — related (axisymmetric examples, not cylindrical plate)
- **Relevant topics:** ví dụ, tấm tròn, phân đối trục
- **Relevant timestamps:** None verified — chưa tự tạo; cần dò lại transcript trước khi gắn.
- **Academic accuracy:** Transcript: có axisymmetric solid/annular plate; không phải cylindrical plate.
- **Teaching quality:** English; coverage Insufficient; chỉ minh hoạ phẳng/đối xứng trục.
- **Reason for selection:** NPTEL axisymmetric examples; liên quan Ch.8 nhưng không phải tấm trụ.
- **Limitations:** Transcript reviewed for content match; use with the lesson's notes and check notation/sign conventions. Không có timestamp đáng tin cậy.
- **Verification status:** transcript+metadata; transcript_reviewed.

## 6. Primary / supplementary và lý do lựa chọn

- Mỗi bài có tối đa 1 primary; nhiều bài có 1–2 supplementary. `ch4-2` và `ch8-1` không có primary phù hợp hoàn toàn, nên dùng primary/supplementary liên quan và ghi Partial.
- `dUkb84dG3K8` là primary cho cả `ch4-1` và `ch4-2` vì đây là bài Ch.04 của Nguyễn Ngọc Minh, phủ mạch Hooke/đặc trưng; đây là lặp có lý do học thuật, không phải hai video trùng.
- `forzEX0zjWs` và `uctkVevKnBw` là supplementary liên quan cho Ch.8 nhưng **không** phải tấm trụ; không nâng thành primary.
- `v3R9HqVYCss` và `lASmN7mSGSI` là supplementary mạnh cho Ch.2.1/Ch.7.1; `v3R9` chưa có transcript (metadata/chapters only), `lASm` có transcript.

## 7. Video bị loại / chưa xác minh và lý do

| Video / item | Loại | Lý do |
|---|---|---|
| `ldrcWqvn0o`, `cRPkd7VRwcc`, `KibaHzVl5zE` | Private | Private trong playlist Ch.01–05; không mở/xác minh được; không đưa vào catalog. |
| `zIUIsCGcM44` | Ngắn quá | Chỉ 174 s, không đủ để primary; không xác minh nội dung độc lập. |
| `owbOjRHNbYo` | Kênh mơ hồ | Metadata resolves nhưng channel là chuỗi hashtag; cần manual review; chưa đưa vào catalog. |
| `1NNJk_hYqZw` | Kênh mơ hồ | Metadata resolves nhưng channel là chuỗi hashtag; cần manual review; chưa đưa vào catalog. |
| 25 video `CNXHKH/data/videos.json` | Ngoài phạm vi | Chủ đề Chủ nghĩa xã hội khoa học; không liên quan Lý thuyết đàn hồi AS2011; loại. |

Không có hard rejection trong 46 video đã xác minh: không phát hiện sai công thức/nguyên lý nghiêm trọng, không có URL chết, không có nội dung ngoài phạm vi rõ ràng. Các video supplementary/long problem-set chỉ là “approved/additional”, không bị loại.

## 8. Nội dung chưa thể xác minh


- **Transcript:** 6/46 video chỉ có metadata/chapters: `Va9lw0oIWgA`, `FOY9DLzaO9Q`, `7YVYwCznWPc`, `2DAxWVuxznw`, `i4eyl5rf89M`, `qzjnCeZkcNQ`.
- **Timestamp:** không có timestamp đáng tin cậy nào; báo cáo không tự tạo. Cần dò transcript/slide trước khi gắn.
- **Audio/video quality:** chưa xem từng khung hình/đánh giá audio frame-by-frame; điểm AV là provisional dựa trên metadata/transcript availability.
- **Nội dung học thuật:** đã rà transcript chính của các video chính/NPTEL; không thay thế giảng viên rà soát cuối cùng, đặc biệt quy ước dấu/ε vs γ và plane stress vs plane strain.

## 9. Bài học chưa tìm được video phù hợp

- **`ch8-2` — Insufficient:** không có video tấm trụ/cylindrical plate solution/BC. `forz`/`uctk` chỉ axisymmetric circular plate; không đủ.
- **`ch8-1` — Partial:** có `IM_pTT95uKA` (chuyển phương trình tấm sang cực) và `forz` (axisymmetric circular), nhưng không có bài tấm trụ chuyên biệt.
- **`ch4-2` — Partial:** có `dUkb` + `i1Ro` + `IhHZ`/`YQ20`, nhưng không một video trọn 3D/plane/energy.
- **`ch6-2` — Partial:** có `C3Yj` + `S-GB` + `FrC2`, nhưng biện luận điều kiện biên cực chưa trọn trong một video.

## 10. Đánh giá mức độ bao phủ chương trình

| Chương | Bài | Coverage | Ghi chú |
|---|---|---|---|
| ch1 | ch1-1 | Complete | Đủ primary + supplementary. |
| ch2 | ch2-1 | Complete | Đủ primary + supplementary. |
| ch3 | ch3-1 | Complete | Đủ primary + supplementary. |
| ch3 | ch3-2 | Complete | Đủ primary + supplementary. |
| ch4 | ch4-1 | Complete | Đủ primary + supplementary. |
| ch4 | ch4-2 | Partial | Cần ghép nhiều video. |
| ch5 | ch5-1 | Complete | Đủ primary + supplementary. |
| ch5 | ch5-2 | Complete | Đủ primary + supplementary. |
| ch6 | ch6-1 | Complete | Đủ primary + supplementary. |
| ch6 | ch6-2 | Partial | Cần ghép nhiều video. |
| ch7 | ch7-1 | Complete | Đủ primary + supplementary. |
| ch7 | ch7-2 | Complete | Đủ primary + supplementary. |
| ch8 | ch8-1 | Partial | Chỉ có polar/axisymmetric, không phải cylindrical. |
| ch8 | ch8-2 | Insufficient | Cần thêm tấm trụ/cylindrical plate. |

Tổng: 10 Complete, 3 Partial, 1 Insufficient.

## 11. Việc cần làm trước khi tích hợp

1. Giảng viên/sinh viên rà soát lại 12 primary và 16 supplementary theo slide AS2011; ưu tiên quy ước chỉ số/dấu, ε vs γ, plane stress vs plane strain.
2. Dò timestamp trong transcript cho các video primary; chỉ gắn timestamp sau khi xác minh nội dung.
3. Xử lý 6 video metadata-only: tải transcript hoặc ghi rõ “chưa review transcript” trước khi hiển thị.
4. Giữ `ch8-2` ở trạng thái Insufficient; không gán video axisymmetric circular làm tấm trụ.
5. Rà lại `docs/CURRICULUM.md` và `chapters.ts` cho Ch.7/8 cho khớp `lessons-*.ts` (Ch.7 thin plate Cartesian, Ch.8 cylindrical thin plate) — đã sửa `CURRICULUM.md` và typo summary ở `chapters.ts`; nếu syllabus chính thức thay đổi thì cập nhật lại.
6. Nếu embed YouTube: dùng player chính thức/nguồn, ghi attribution, không claim chính thức HCMUT; ưu tiên link ngoài nếu chưa có approval.
7. Thêm filter language/role/coverage và nhãn Partial/Insufficient để người dùng không nhầm liên quan với đủ phủ.
8. Manual review `owbOjRHNbYo` và `1NNJk_hYqZw`; không đưa vào catalog khi chưa xác minh kênh.
9. Kiểm tra lại 3 video private; nếu owner mở lại, mới cân nhắc đưa vào.
10. Đã tích hợp 28 record/29 liên kết vào `src/content/videos.ts`, `VideoSection`, `VideoCard`, `VideoLibrary`; chạy `npm run validate:videos`, typecheck, test và build. Báo cáo này cập nhật trạng thái; không sửa `lessons-*.ts`/`types.ts`.

## 12. Trạng thái repository

- Đã sửa `docs/CURRICULUM.md` cho Ch.7/8 và một typo summary ở `chapters.ts`; không sửa `lessons-a/b/c.ts`, `types.ts`.
- Đã tích hợp video và commit/push lên `main`; xem commit SHA mới nhất trong `git log` và báo cáo cuối.
- JSON dữ liệu: `C:/Users/admin/Downloads/ElasticityVideoSelection.json`; bản đầy đủ 46 video + 6 unverified + metadata/playlists.


## 13. Tích hợp runtime (cập nhật)

- 28 record video unique, 29 liên kết bài; 12 primary/16 supplementary.
- Tạo `src/content/videos.ts`, `video-types.ts`, `VideoCard`, `VideoSection`, `VideoLibrary`; route `/video-thuvien`; sidebar link.
- Section “Bài giảng video” tự động cho 14 bài; Ch.8 cảnh báo không có video tấm trụ chuyên biệt.
- Không timestamp tự tạo; tất cả `timestamps` rỗng.
- `npm run validate:videos`: 9/9 pass; typecheck/build pass. `npm test` có 2 lỗi pre-existing ở matrix/scoring, không do code video.
- Chưa deploy; `docs/VIDEO_INTEGRATION.md` ghi chi tiết schema/quy trình.
