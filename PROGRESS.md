# PROGRESS.md — Nhật ký tiến độ

## 1. Project Status
**Foundation / Not Implemented.** Tài liệu đã được người dùng duyệt (T-002). Đã có khung repo (T-101), chưa có code ứng dụng, chưa có database, chưa deploy. Chưa tính năng nào hoàn thành.

## 2. Current Phase
Phase 1 Technical Foundation. Phase 0 đã xong (M0, 30/11/2026); T-101 xong.

## 3. Last Updated
30/11/2026 (Session #5, T-103)

## 4. Completed Tasks

| Task | Ngày | Bằng chứng |
|---|---|---|
| T-001 Soạn bộ tài liệu | 30/11/2026 | 7 file; kết quả kiểm tự động ở mục 10. "Hoàn thành" nghĩa là đã soạn và kiểm cấu trúc, **chưa phải đã được duyệt** |
| T-002 Người dùng duyệt tài liệu | 30/11/2026 | Người dùng trả lời OQ-02, OQ-05, OQ-07 và thay OQ-04 bằng đăng nhập mật khẩu trong phiên chat; quyết định D-10…D-14 ghi vào PRD 1.1; chi tiết ở Session 2026-11-30 #2 |
| T-102 Publish trang trống | 30/11/2026 | Workflow chạy lại thành công 08:02 UTC; người dùng xác nhận trang mở được, `PRD.md`/`PRD.html` 404 (TASKS T-102) |
| T-101 Khởi tạo repo | 30/11/2026 | `.gitignore` + khung thư mục; `git check-ignore` trên 11 file thử đều bị bỏ qua (TASKS T-101) |

## 5. In-Progress Tasks
| Task | Tình trạng |
|---|---|
| T-103 Spike gọi Apps Script | Code + test cục bộ xong; chờ người dùng deploy (SETUP 4.1) và gửi URL `/exec`, rồi kiểm trên Chrome và điện thoại |

## 6. Blocked Tasks
Không có. T-102 và T-105 đủ phụ thuộc; các task khác đang chờ phụ thuộc.

## 7. Known Issues và điểm cần chú ý

| Mã | Nội dung | Xử lý |
|---|---|---|
| KI-01 | Chưa chứng minh gọi được Apps Script từ GitHub Pages | T-103 |
| KI-02 | Endpoint phải mở cho request ẩn danh; an toàn phụ thuộc code xác thực | ADR-003, checklist 13.3 |
| KI-03 | `tokeninfo` được Google ghi là dành cho phát triển, gỡ lỗi | **Đã xử lý 30/11/2026:** không còn dùng `tokeninfo` (D-12, ADR-004 bản mới) |
| KI-04 | Chi thẻ theo tháng chốt sao kê nên lệch tháng dương lịch; tài sản ròng cần nhập khoản chưa sao kê | BR-008, BR-027 |
| KI-05 | Người dùng tự cộng số theo danh mục; hệ thống không kiểm chứng được độ đúng của số tổng | BR-030 |
| KI-06 | Giới hạn Supabase/Firebase/GitHub/Apps Script có thể đổi; một số mục còn `VERIFY` | ARCHITECTURE 3 |
| KI-07 | Màu, font là PROPOSED; mã màu Amazon lấy từ nguồn bên thứ ba | OQ-06 |
| KI-08 | SETUP_GUIDE chưa được chạy thử | Cập nhật trong T-101 đến T-201 |
| KI-09 | Đăng nhập bằng mật khẩu: không có xác minh 2 bước cho app; ai biết URL cũng thử đoán được; khóa tạm có thể chặn nhầm chủ sở hữu | ADR-004, R-06; cụm mật khẩu dài, checklist 13.3 |
| KI-10 | Repo Public chứa `web/` có thể lệch bản với repo private | **Không còn 30/11/2026** (D-15: một repo) |
| KI-15 | Commit `d0ad254` ghi email Gmail thật của người dùng ở phần tác giả; repo Public nên ai cũng thấy. Không sửa được nếu không viết lại lịch sử | Người dùng bật "Keep my email addresses private" cho commit sau; viết lại lịch sử chỉ khi người dùng yêu cầu |
| KI-17 | Action `spike.echo` không cần phiên (trái RULES 8 / CONSTRUCTIONS luật 6) vì T-103 làm trước đăng nhập; không trả dữ liệu | Gỡ hoặc đặt sau kiểm tra phiên ở T-104 (TODO trong Main.gs) |
| KI-18 | Sandbox của AI không chạy được test trình duyệt tới Apps Script (proxy bắt buộc) | Kiểm thật trên thiết bị người dùng |
| KI-16 | Phiên bản action trong `pages.yml` là bản mới nhất lúc tra (30/11/2026), AI chưa đối chiếu ghi chú thay đổi của từng bản | Lần chạy đầu ở T-102 |
| KI-11 | CONSTRUCTIONS.txt (instruction của người dùng, AI không tự sửa) còn ghi "Repo là PUBLIC", "bản trong Project là bản chuẩn", "KHÔNG commit 7 file khi OQ-05 chưa quyết định" — đã lệch với D-10, D-11 | Người dùng tự cập nhật CONSTRUCTIONS.txt |
| KI-12 | *(cập nhật 30/11/2026: repo nay Public theo D-15, tài liệu công khai có chủ đích, gồm tên ngân hàng ở PRD 7.1, TC-06, TC-07)* 7 tài liệu đã được commit vào repo (commit `d0ad254`) trước khi chốt OQ-05; khi đó repo có thể đang Public | Repo đã chuyển Private; OQ-05 chốt giữ tài liệu trong repo private. Lịch sử cũ không thể thu hồi nếu đã có người tải về |

## 8. Decisions Made

| Ngày | Mã | Quyết định | Nguồn |
|---|---|---|---|
| 30/11/2026 | D-01 | Publish bằng GitHub Pages | Người dùng |
| 30/11/2026 | D-02 | A1: Apps Script + Google Sheets | Người dùng |
| 30/11/2026 | D-03 | Nguồn tiền = cộng theo từng nguồn | Người dùng |
| 30/11/2026 | D-04 | Chọn đích chuyển dư mỗi lần đóng sổ | Người dùng |
| 30/11/2026 | D-05 | Vượt mức: trừ vào tháng sau | Người dùng |
| 30/11/2026 | D-06 | Chi thẻ tính theo tháng chốt sao kê | Người dùng |
| 30/11/2026 | D-07 | Nhập số dư tài khoản mỗi cuối tháng | Người dùng |
| 30/11/2026 | D-08 | Thêm SETUP_GUIDE.md | Người dùng |
| 30/11/2026 | D-09 | Hướng màu theo bảng màu website Amazon | Người dùng |
| 30/11/2026 | D-10 | Repo `monthly-finance`, Private, giữ tài liệu và code (OQ-05) | Người dùng (T-002) |
| 30/11/2026 | D-11 | Publish `web/` qua repo Public riêng (ADR-011) | Người dùng (T-002) |
| 30/11/2026 | D-12 | Đăng nhập bằng mật khẩu riêng thay Sign in with Google (thay OQ-04) | Người dùng (T-002) |
| 30/11/2026 | D-13 | `start_month` chọn trong Cài đặt, mặc định 2026-12; không nhập lịch sử (OQ-02) | Người dùng (T-002) |
| 30/11/2026 | D-14 | Duyệt A-01…A-09 (A-01 bản sửa) và ADR-003…ADR-011 (OQ-07) | Người dùng (T-002) |
| 30/11/2026 | D-15 | Repo `monthly-finance` chuyển Public; Pages publish trực tiếp, chỉ `web/`; thay D-10 (phần Private), D-11, ADR-011; OQ-09 không còn áp dụng | Người dùng (T-102) |

Chưa duyệt: mọi design token, mã màu, font, icon (OQ-06, DESIGN); các tham số ghi `PROPOSED` trong ARCHITECTURE 12.2 (số vòng băm, độ dài mật khẩu tối thiểu, ngưỡng khóa tạm) sẽ chốt ở T-104. Câu hỏi còn mở: OQ-01, OQ-03, OQ-06, OQ-08.

## 9. Files Changed

| Ngày | File | Thay đổi |
|---|---|---|
| 30/11/2026 | PRD.md, ARCHITECTURE.md, DESIGN.md, RULES.md, TASKS.md, PROGRESS.md, SETUP_GUIDE.md | Tạo mới, phiên bản 0.1 |
| 30/11/2026 | .github/workflows/pages.yml, web/index.html, .gitignore, README.md, PRD.md, ARCHITECTURE.md, SETUP_GUIDE.md, RULES.md, TASKS.md, PROGRESS.md | T-102: một repo Public (D-15), workflow Pages, trang trống |
| 30/11/2026 | .gitignore, README.md, web/, apps-script/, tests/ (.gitkeep), TASKS.md, PROGRESS.md | T-101: khung repo |
| 30/11/2026 | PRD.md, ARCHITECTURE.md, DESIGN.md, RULES.md, TASKS.md, PROGRESS.md, SETUP_GUIDE.md | T-002: ghi quyết định D-10…D-14; đổi đăng nhập sang mật khẩu; hai repo; trạng thái A-xx, OQ, ADR |

## 10. Test Results

**Kiểm thử ứng dụng:** chưa chạy test nào. TC-01…TC-15 và checklist bảo mật: *Đã mô tả, chưa chạy*.

**Kiểm tra tài liệu (đã chạy 30/11/2026):**

| Kiểm tra | Kết quả |
|---|---|
| Đủ 6 file chuẩn và SETUP_GUIDE.md | Đạt |
| FR-001…FR-025 liên tục, đủ 7 thông tin | Đạt |
| BR-001…BR-030 liên tục, đủ 7 thông tin | Đạt (sau khi sửa BR-015) |
| TC-01…TC-15 có đầu vào, kết quả mong đợi, rule | Đạt |
| 47 task đủ trường; phụ thuộc tồn tại, không vòng lặp | Đạt |
| 16 thực thể đủ mục; ví dụ bản ghi là JSON hợp lệ | Đạt (sau khi bổ sung Movements) |
| Mã tham chiếu FR/BR/TC/T và link file Markdown | Không phát hiện tham chiếu hỏng |
| Phép tính ví dụ được chọn (TC-08, TC-09, TC-15, ví dụ 11.1) | Đạt |

Giới hạn: kiểm tra tự động chỉ xét cấu trúc, mã và vài phép tính. Tính nhất quán nghiệp vụ do tác giả tự rà, chưa có người độc lập duyệt. Sơ đồ Mermaid chưa được render thử.

## 11. Next Recommended Task
Hoàn tất **T-103** (cổng quyết định): người dùng làm SETUP_GUIDE Phần 4.1. Không đạt thì DỪNG toàn bộ và hỏi người dùng, không tự đổi phương án. Trong lúc chờ có thể làm **T-105**.

## 12. Session Handoff Notes
- Đọc theo thứ tự: RULES → PROGRESS → TASKS → PRD → ARCHITECTURE/DESIGN.
- T-002 đã xong (30/11/2026). Đăng nhập là **mật khẩu riêng** (ARCH 12.2), không phải Google. Repo `monthly-finance` là **Public** (D-15); Pages chỉ publish `web/` qua `pages.yml`.
- T-103 là cổng quyết định; thất bại thì dừng và hỏi.
- Không có dữ liệu thật trong dự án. Số trong tài liệu là giả định.

---

## Mẫu ghi nhận mỗi phiên
Sao chép khối dưới đây, thêm vào đầu mục "Session Log". Không xóa mục cũ.

```markdown
### Session YYYY-MM-DD #n
- **Session Date:**
- **Task ID:**
- **Objective:**
- **Changes Made:**
- **Files Modified:**
- **Test Results:** (Đã chạy – đạt / Đã chạy – lỗi / Chưa chạy; kèm lệnh hoặc bước)
- **Known Issues:**
- **Remaining Work:**
- **Next Action:**
```

## Session Log

### Session 2026-11-30 #5
- **Session Date:** 30/11/2026
- **Task ID:** T-102 (đóng), T-103
- **Objective:** Xác nhận T-102; spike gọi Apps Script từ GitHub Pages.
- **Changes Made:** T-102 → DONE (workflow chạy lại thành công, người dùng xác nhận 3 điểm). Nhánh làm việc tạo lại từ `main` sau khi PR #1 merge. T-103: tạo appsscript.json, Main.gs, config.js, api.js, spike.js; cập nhật index.html (nút thử, CSP); thêm SETUP_GUIDE Phần 4.1.
- **Files Modified:** apps-script/appsscript.json, apps-script/Main.gs, web/config.js, web/js/api.js, web/js/spike.js, web/index.html, SETUP_GUIDE.md, TASKS.md, PROGRESS.md.
- **Test Results:** Đã chạy – đạt: Node 12/12 (Main.gs), 8/8 (api.js), CSP chặn origin lạ. Không chạy được: test trình duyệt đầu-cuối (KI-18). Trên thiết bị thật: Chờ người dùng kiểm.
- **Known Issues:** KI-17, KI-18.
- **Remaining Work:** Người dùng deploy, gửi URL `/exec`; AI điền `web/config.js`; người dùng kiểm trên Chrome và điện thoại; ghi biên bản spike.
- **Next Action:** Nhận URL `/exec` từ người dùng.

### Session 2026-11-30 #4
- **Session Date:** 30/11/2026
- **Task ID:** T-102
- **Objective:** Publish trang trống lên GitHub Pages.
- **Changes Made:** Người dùng chọn repo Public `finance` + đồng bộ bằng Actions, rồi đổi hướng trước khi commit: repo `monthly-finance` chuyển Public, mọi thứ ở một repo (D-15). Phần làm theo hướng cũ (workflow đồng bộ, deploy key) chưa commit nên đã bỏ. Tạo `.github/workflows/pages.yml` (chỉ đóng gói `web/`, action chính thức cố định theo commit), `web/index.html` trống (CSP chặt, `noindex`), thêm `_site/` vào `.gitignore`. Cập nhật PRD (D-10, D-11, D-15, OQ-05, OQ-09), ARCHITECTURE (1, 13.2, 13.3, 16, 17, ADR-001, ADR-011, R-10), SETUP_GUIDE (bảng tổng thể, Phần 0, 1, 2, 9, 10), RULES 8, README. Rà lịch sử git vì repo đã Public.
- **Files Modified:** .github/workflows/pages.yml, web/index.html, .gitignore, README.md, PRD.md, ARCHITECTURE.md, SETUP_GUIDE.md, RULES.md, TASKS.md, PROGRESS.md.
- **Test Results:** Đã chạy – đạt cục bộ 07:54 UTC (chi tiết TASKS T-102). Trên GitHub thật: Chưa chạy – Chờ người dùng kiểm.
- **Known Issues:** KI-15, KI-16; KI-10 không còn.
- **Remaining Work:** Người dùng: bật Pages Source = GitHub Actions, merge vào `main`, báo kết quả bước 3–5. Người dùng cập nhật CONSTRUCTIONS.txt (KI-11).
- **Next Action:** Xác nhận T-102; T-105 làm được song song.

### Session 2026-11-30 #3
- **Session Date:** 30/11/2026
- **Task ID:** T-101
- **Objective:** Khung repo an toàn trong repo Private `monthly-finance`.
- **Changes Made:** Tạo `.gitignore` (đủ mục RULES 3, thêm `.env`, `tests/fixtures/real/`, `*.real.json`, `node_modules/`, file rác hệ điều hành), `README.md` ngắn, thư mục theo ARCHITECTURE 17 giữ bằng `.gitkeep`.
- **Files Modified:** .gitignore, README.md, web/css/.gitkeep, web/js/components/.gitkeep, web/js/pages/.gitkeep, web/vendor/.gitkeep, apps-script/.gitkeep, tests/.gitkeep, TASKS.md, PROGRESS.md.
- **Test Results:** Đã chạy – đạt (30/11/2026 07:02 UTC): `git check-ignore` 11/11 file thử bị bỏ qua, 5/5 file đối chứng không bị bỏ qua; xem TASKS T-101.
- **Known Issues:** Không có mới. Lưu ý: `*.csv` bị bỏ qua toàn bộ, kể cả fixture giả; fixture test dùng JSON.
- **Remaining Work:** Không.
- **Next Action:** Chốt OQ-09 rồi làm T-102; hoặc T-105.

### Session 2026-11-30 #2
- **Session Date:** 30/11/2026
- **Task ID:** T-002
- **Objective:** Người dùng duyệt tài liệu; trả lời OQ-02, OQ-04, OQ-05, OQ-07; duyệt giả định và ADR.
- **Changes Made:** Đối chiếu repo với PROGRESS: phát hiện 7 tài liệu và CONSTRUCTIONS.txt đã nằm trên `main` trước khi chốt OQ-05 (KI-11, KI-12), đã báo người dùng. Ghi D-10…D-14. Đổi FR-001, ARCH 12–13 sang đăng nhập mật khẩu (sau khi so với repo `donhang` của người dùng, chọn bản chặt hơn: băm có salt, khóa tạm, không lưu mật khẩu trên trình duyệt). Thêm ADR-011 (hai repo), OQ-09, R-10. A-01…A-09 và ADR-003…ADR-011 ghi APPROVED theo câu trả lời "Duyệt hết theo gợi ý" (A-04 = 80%, A-05 = 7 ngày, A-06 = 8 giờ giữ như đã ghi).
- **Files Modified:** PRD.md, ARCHITECTURE.md, DESIGN.md, RULES.md, TASKS.md, PROGRESS.md, SETUP_GUIDE.md.
- **Test Results:** Không có test ứng dụng (chưa có code). Kiểm tài liệu: đã chạy tìm chuỗi `tokeninfo`, `ALLOWED_`, `CLIENT_ID`, `Gmail`, `Sign in with`, `Google Identity`, `ID token`, `repo public` trên 7 file ngày 30/11/2026 — chỉ còn ở chỗ ghi lịch sử quyết định và giới hạn GitHub Pages, không còn ở hướng dẫn hay thiết kế hiện hành.
- **Known Issues:** KI-09…KI-12.
- **Remaining Work:** OQ-01, OQ-03, OQ-06, OQ-08, OQ-09 còn mở (không thuộc T-002). Người dùng cập nhật CONSTRUCTIONS.txt (KI-11). Commit/push thay đổi tài liệu chờ người dùng cho phép.
- **Next Action:** T-101.

### Session 2026-11-30 #1
- **Session Date:** 30/11/2026
- **Task ID:** T-001
- **Objective:** Hỏi xác nhận yêu cầu và soạn bộ tài liệu nền tảng.
- **Changes Made:** Chốt D-01…D-09; tạo 7 file.
- **Files Modified:** 7 file Markdown.
- **Test Results:** Chỉ kiểm tra tài liệu (mục 10).
- **Known Issues:** KI-01…KI-08.
- **Remaining Work:** Người dùng duyệt; toàn bộ phần triển khai.
- **Next Action:** T-002.
