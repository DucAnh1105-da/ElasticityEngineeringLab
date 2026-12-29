# Tích hợp video bài giảng — Lý thuyết đàn hồi AS2011

- Trạng thái: **Đã triển khai trong repository**; **Đã kiểm thử dữ liệu/test video**; **Đã commit** (xem `git log`/báo cáo cuối); **Chưa deploy**.
- Ngày: 2026-12-29
- Repo: `DucAnh1105-da/ElasticityEngineeringLab`
- Nguồn lựa chọn: `docs/VIDEO_SELECTION_REPORT.md`

## 1. Tóm tắt triển khai

Đã thêm kiến trúc dữ liệu video tách biệt, component card/player, trang thư viện và section “Bài giảng video” cho từng bài. Không sửa nội dung lý thuyết/bài tập; không thêm URL trực tiếp vào JSX bài học.

- 28 record video được tích hợp (unique), tương ứng 29 liên kết bài học vì `dUkb84dG3K8` phục vụ cả `ch4-1` và `ch4-2`.
- 12 record primary, 16 record supplementary.
- 14/14 bài có ít nhất một video; `ch8-2` có 1 supplementary nhưng coverage **Insufficient**; `ch8-1` **Partial**; `ch4-2`/`ch6-2` **Partial**.
- 28/28 record được xác minh metadata/chapters; 28/28 có transcript rà nội dung (trong catalogue gốc 40/46 có transcript).
- Không timestamp nào được tạo; `timestamps` rỗng trên mọi record.

## 2. Cấu trúc file

### Mới
- `src/content/video-types.ts` — types `Video`, `VerificationStatus`, `CoverageStatus`, `VideoAvailability`, `TimestampMarker`.
- `src/content/videos.ts` — 28 record, `VIDEO_BY_ID`, `getVideosForLesson`, `getPrimaryVideo`, `getCoverageForLesson`, `validateVideo`, `validateVideos`.
- `src/content/videos.test.ts` — validation, association, coverage, timestamp/unavailable/metadata-only tests.
- `src/components/video/VideoCard.tsx` — card, click-to-load YouTube-nocookie, external link, errors/limitations.
- `src/components/video/VideoSection.tsx` — section chính/bổ trợ/tài liệu liên quan, cảnh báo coverage/Ch.8.
- `src/pages/VideoLibrary.tsx` — trang thư viện, search/filter/sort.
- `docs/VIDEO_INTEGRATION.md` — tài liệu triển khai.

### Sửa
- `src/App.tsx` — route `/video-thuvien`.
- `src/components/Layout.tsx` — thêm mục “Thư viện video”.
- `src/pages/Lesson.tsx` — chèn `<VideoSection lesson={lesson} />`.
- `src/styles.css` — style video/responsive.
- `package.json` — thêm `npm run validate:videos`.
- `docs/VIDEO_SELECTION_REPORT.md` — cập nhật số transcript 40/46 và trạng thái tích hợp.

## 3. Schema dữ liệu

`Video` gồm:

- `id`, `lessonIds`, `lessonTitles`: ID ổn định, một hoặc nhiều bài, tiêu đề tương ứng.
- `title`, `youtubeUrl`, `youtubeId`: metadata YouTube.
- `instructor`, `institution`: nguồn/giảng viên; chỉ dùng giá trị đã kiểm tra, không bịa.
- `language` (`vi`|`en`), `durationSeconds`, `durationText`.
- `score`, `classification` (`Priority selection`|`Approved`).
- `role` (`primary`|`supplementary`).
- `topics`: chủ đề liên quan.
- `verificationStatus` (`transcript+metadata`|`metadata+chapters`), `transcriptReviewed`.
- `availability` (`available`|`unavailable`|`private`|`restricted`).
- `coverageByLesson`: coverage theo từng bài (`Complete`|`Partial`|`Insufficient`).
- `limitations`, `academicNotes`.
- `timestamps`: chỉ điền khi `verified: true`; hiện rỗng.

Quy tắc: một record dùng chung khi một video phục vụ nhiều bài; không nhân bản record chỉ để có 28 link.

## 4. Tích hợp vào bài học

`Lesson.tsx` render `<VideoSection lesson={lesson} />` ngay dưới meta bar, trước mục tiêu học tập. Section gồm:

1. **Video chính** — các record `role: primary`.
2. **Video bổ trợ** — các record `role: supplementary`.
3. **Tài liệu liên quan** — `lesson.references`.

Nếu bài không có video, section hiển thị trạng thái rỗng; nếu coverage `Partial`/`Insufficient`, hiển thị cảnh báo. Ch.8 có cảnh báo riêng: không có video tấm trụ chuyên biệt; `IM_pTT95uKA`, `forzEX0zjWs`, `uctkVevKnBw` chỉ là polar/axisymmetric circular plate.

## 5. Trang thư viện

Đường dẫn: `/video-thuvien` (thêm vào sidebar).

Tính năng:
- Tìm theo tiêu đề, giảng viên, institution, chủ đề, ID bài.
- Lọc chương, ngôn ngữ, vai trò, mức xác minh, mức phủ.
- Sắp xếp theo bài, điểm giảm dần, thời lượng tăng dần.
- Reset bộ lọc; hiển thị số kết quả.
- Mỗi card link tới bài học và YouTube gốc.

## 6. Player và quyền riêng tư

- Mặc định **không nhúng iframe**; người dùng bấm “Tải trình phát YouTube”.
- Khi nhúng: `https://www.youtube-nocookie.com/embed/{id}?rel=0&modestbranding=1`, không autoplay.
- `iframe` có `title`, `allow`, `referrerPolicy`, `allowFullScreen`.
- Nếu `onError`/không nhúng được, hiển thị thông báo và link YouTube mới; không giả định playback thành công.
- Video `unavailable`/`private`/`restricted` không render iframe, chỉ hiển thị “Không phát được” và link gốc.
- Luôn có “Mở YouTube mới” và “Mở bài học”.

## 7. Validation

`npm run validate:videos` chạy `src/content/videos.test.ts` (vitest), trả exit code khác 0 nếu lỗi dữ liệu.

Kiểm tra:
- duplicate `id`/`youtubeId`;
- URL YouTube không hợp lệ/ không khớp `youtubeId`;
- thiếu title/instructor/institution/topics/lessonIds/limitations/academicNotes;
- duration không hợp lệ hoặc `durationText` không khớp `durationSeconds`;
- score/classification không khớp;
- lesson ID không tồn tại/duplicate;
- coverage thiếu/hợp lệ;
- verification/transcript consistency;
- timestamps chưa `verified` hoặc khoảng thời gian sai;
- coverage cho every lesson ID.

`npm test` chạy toàn bộ suite; `npm run typecheck` và `npm run build` được chạy sau khi tích hợp.

## 8. Cách thêm video mới

1. Thêm record vào `src/content/videos.ts` với `id`/YouTube ID unique, `lessonIds` hợp lệ, `lessonTitles` khớp 1-1.
2. Đặt `role` đúng; nếu video phục vụ nhiều bài, dùng một record và liệt kê nhiều `lessonIds`.
3. Điền `coverageByLesson` cho từng bài; không gán `Complete` nếu chưa đủ phủ.
4. `verificationStatus` phải khớp `transcriptReviewed`.
5. Chỉ thêm `timestamps` khi đã kiểm transcript/nguồn; mỗi marker cần `verified: true`, `startSeconds`, `label`, optional `endSeconds`.
6. Chạy `npm run validate:videos`, `npm run typecheck`, `npm test`, `npm run build`.
7. Commit message rõ, không sửa content lý thuyết chỉ để chèn video.

## 9. Cập nhật coverage / video không khả dụng

- `Partial`: vẫn có video nhưng chưa phủ trọn; giữ cảnh báo.
- `Insufficient`: không đủ video phù hợp; không gán `Complete`.
- Khi video bị xoá/private: set `availability` tương ứng; UI không nhúng, chỉ link gốc. Không xóa metadata nếu còn dùng để theo dõi.
- Khi có video thay thế: thêm record mới/đổi `role`, giữ lịch sử trong report nếu cần; validation sẽ bắt duplicate ID.

## 10. Kiểm thử và hạn chế đã biết

Đã chạy:
- `npm run typecheck`: pass.
- `npm run validate:videos`: 9/9 pass.
- `npm run build`: pass (warning chunk >500 kB như cũ).
- `npm test`: suite gốc có 2 lỗi pre-existing ở `src/lib/matrix.test.ts` và `src/lib/scoring.test.ts`; không do code video. Các lỗi này đã có trên `origin/main` trước commit tích hợp.

Hạn chế:
- Chưa deploy; không có workflow CI trong repo.
- Chưa có timestamp đã xác minh; không thêm mốc thời gian.
- 6/46 video catalogue là metadata-only, nhưng không có trong 28 record tích hợp.
- Ch.8 không có video tấm trụ chuyên biệt; chỉ có related polar/axisymmetric material.