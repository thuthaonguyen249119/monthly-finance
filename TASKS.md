# TASKS.md — Lộ trình và Backlog

Phiên bản 0.2 · 30/11/2026 · Trạng thái hợp lệ: `TODO` / `IN_PROGRESS` / `BLOCKED` / `DONE`.
Không đánh dấu `DONE` nếu chưa có bằng chứng. Mỗi task nhắm vừa một phiên làm việc; nếu quá lớn, tách thành `T-xxxa`, `T-xxxb` trước khi làm.

## 1. Development Roadmap

```mermaid
flowchart LR
 P0[0 Tài liệu] --> P1[1 Nền tảng] --> P2[2 Dữ liệu] --> P3[3 Giao diện] --> P4[4 Tài khoản] --> P5[5 Ngân sách] --> P6[6 Thẻ] --> P7[7 Đóng sổ] --> P8[8 Tiết kiệm] --> P9[9 Đầu tư] --> P10[10 Báo cáo] --> P11[11 Kiểm thử] --> P12[12 Vận hành]
```

Sơ đồ là thứ tự phase; thứ tự chính xác theo mục 4. Lưu ý: T-702 (dòng tiền quỹ) nằm ở phase 7 vì đóng sổ cần số góp thực tế.

## 2. Milestone Overview

| Phase | Tên | Milestone | Số task |
|---|---|---|---|
| 0 | Documentation & Requirement Validation | M0 Tài liệu được duyệt | 2 |
| 1 | Technical Foundation | M1 Đăng nhập an toàn từ GitHub Pages | 5 |
| 2 | Database & Core Services | M2 Công thức và ghi dữ liệu có kiểm thử | 6 |
| 3 | Design System & App Layout | M3 Khung giao diện | 4 |
| 4 | Accounts & Categories | M4 Quản lý tài khoản, danh mục | 3 |
| 5 | Monthly Budget Management | M5 Lập ngân sách và ghi số tổng | 4 |
| 6 | Credit Card Management | M6 Sao kê và trả nợ | 2 |
| 7 | Monthly Closing & Rollover | M7 Đóng sổ | 6 |
| 8 | Savings Management | M8 Tiết kiệm | 2 |
| 9 | Investment Tracking | M9 Đầu tư | 2 |
| 10 | Dashboard & Reports | M10 Tổng quan và báo cáo | 5 |
| 11 | Testing & Data Reconciliation | M11 Nghiệm thu | 3 |
| 12 | Deployment, Backup & Maintenance | M12 Dùng dữ liệu thật an toàn | 3 |

## 3. Task Backlog (tổng hợp)

| ID | Tên | Ưu tiên | Phụ thuộc | Trạng thái |
|---|---|---|---|---|
| T-001 | Soạn bộ tài liệu | P0 | Không | DONE |
| T-002 | Người dùng duyệt tài liệu | P0 | T-001 | DONE |
| T-101 | Khởi tạo repo | P0 | T-002 | DONE |
| T-102 | Publish trang trống lên Pages | P0 | T-101 | DONE |
| T-103 | Spike gọi Apps Script từ Pages (cổng quyết định) | P0 | T-102 | IN_PROGRESS |
| T-104 | Đăng nhập bằng mật khẩu và phiên | P0 | T-103 | TODO |
| T-105 | Khung test cho DomainCalc | P0 | T-101 | TODO |
| T-201 | Schema và initDatabase | P0 | T-104 | TODO |
| T-202 | Repository và Validation | P0 | T-201, T-105 | TODO |
| T-203 | Ghi an toàn và AuditLog | P0 | T-202 | TODO |
| T-204 | DomainCalc ngân sách và ngày | P0 | T-105 | TODO |
| T-205 | DomainCalc thẻ, quỹ, tài sản ròng | P0 | T-204 | TODO |
| T-206 | Sao lưu tối thiểu | P0 | T-201 | TODO |
| T-301 | Design tokens và nền CSS | P0 | T-102, T-002 | TODO |
| T-302 | App Layout, navigation, router | P0 | T-301, T-104 | TODO |
| T-303 | Component dữ liệu và trạng thái | P0 | T-302 | TODO |
| T-304 | Dialog, form tiền, toast | P0 | T-303 | TODO |
| T-401 | Service và màn tài khoản | P0 | T-203, T-304 | TODO |
| T-402 | Quỹ cơ bản | P0 | T-203, T-304 | TODO |
| T-403 | Danh mục | P0 | T-401, T-402 | TODO |
| T-501 | Tháng và nguồn tiền | P0 | T-403, T-204, T-002 | TODO |
| T-502 | Dòng ngân sách và sao chép | P0 | T-501 | TODO |
| T-503 | Ghi số tổng chi tiêu | P0 | T-502 | TODO |
| T-504 | Điều chỉnh ngoại lệ | P0 | T-503 | TODO |
| T-601 | Sao kê thẻ | P0 | T-401, T-205 | TODO |
| T-602 | Trả thẻ, trạng thái, nhắc hạn | P0 | T-601 | TODO |
| T-701 | Số dư tài khoản cuối tháng | P0 | T-401, T-601 | TODO |
| T-702 | Dòng tiền quỹ | P0 | T-602, T-402, T-502 | TODO |
| T-703 | Nguồn từ rút quỹ và khoản giữ lại | P0 | T-702 | TODO |
| T-704 | Xem trước và đóng sổ | P0 | T-703, T-701, T-504, T-206 | TODO |
| T-705 | Giao diện đóng sổ | P0 | T-704, T-304 | TODO |
| T-706 | Mở lại tháng | P0 | T-705 | TODO |
| T-801 | Snapshot tiết kiệm | P0 | T-702 | TODO |
| T-802 | Xác nhận chuyển từ số dư | P0 | T-704, T-801 | TODO |
| T-901 | Số chốt đầu tư | P0 | T-702, T-801 | TODO |
| T-902 | Hiệu suất và so sánh quỹ | P1 | T-901, T-205 | TODO |
| T-1001 | API Dashboard và tài sản ròng | P0 | T-706, T-802, T-902 | TODO |
| T-1002 | Giao diện Dashboard | P0 | T-1001, T-303 | TODO |
| T-1003 | Báo cáo tổng quan, ngân sách, danh mục, thẻ | P1 | T-1001 | TODO |
| T-1004 | Báo cáo tiết kiệm, đầu tư, xu hướng | P1 | T-1003 | TODO |
| T-1005 | Cài đặt và nhật ký | P1 | T-302, T-203 | TODO |
| T-1101 | Chạy 15 tình huống đầu-cuối | P0 | T-1002, T-1004, T-1005 | TODO |
| T-1102 | Responsive, truy cập, hiệu năng | P1 | T-1101 | TODO |
| T-1103 | Đối chiếu tính toàn vẹn | P0 | T-1101 | TODO |
| T-1201 | Sao lưu tự động, xuất, khôi phục | P0 | T-206, T-1103 | TODO |
| T-1202 | Rà soát bảo mật và triển khai PROD | P0 | T-1102, T-1201 | TODO |
| T-1203 | Dùng thật tháng đầu và bàn giao vận hành | P1 | T-1202 | TODO |

## 4. Task Dependencies

Một task chỉ được bắt đầu khi **mọi** task ở cột Phụ thuộc đã `DONE`.

- Cổng 1: **T-103** (A1 có khả thi không). Không đạt thì dừng toàn bộ phase sau.
- Cổng 2: **T-104** (xác thực).
- Cổng 3: **T-1202** (checklist bảo mật) trước khi nhập dữ liệu thật.
- Đường chính: T-101 → T-102 → T-103 → T-104 → T-201 → T-202 → T-203 → T-401 → T-403 → T-501 → T-502 → T-702 → T-703 → T-704 → T-705.

## 5. Priority

| Mức | Nghĩa |
|---|---|
| P0 | Bắt buộc; thiếu thì không dùng được hoặc không an toàn |
| P1 | Thuộc MVP, làm sau P0 trong cùng phase |
| P2 | Sau MVP (xem PRD mục 15) |

## 6. Task Status và chi tiết

`BLOCKED` phải ghi lý do trong PROGRESS.md.

### Phase 0: Documentation & Requirement Validation

#### T-001 — Soạn bộ tài liệu
- **Mục tiêu:** Có tài liệu nền
- **Mô tả:** Viết 6 file chuẩn và SETUP_GUIDE.md
- **File liên quan:** *.md
- **Phụ thuộc:** Không
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** 7 file Markdown
- **Acceptance Criteria:** Đủ mục theo yêu cầu; có mã FR/BR/TC
- **Test Cases:** Kiểm tự động: đủ file, đủ mã, đủ trường task, liên kết file
- **Trạng thái:** `DONE`
- **Bằng chứng:** 7 file đã tạo ngày 30/11/2026; kết quả kiểm tự động ghi ở PROGRESS.md mục 10. Chưa được người dùng duyệt (xem T-002).

#### T-002 — Người dùng duyệt tài liệu
- **Mục tiêu:** Chốt nền tảng
- **Mô tả:** Đọc, trả lời OQ, duyệt giả định A-xx và token
- **File liên quan:** PRD.md, DESIGN.md, PROGRESS.md
- **Phụ thuộc:** T-001
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Quyết định được ghi
- **Acceptance Criteria:** OQ-02, OQ-04, OQ-05, OQ-07 có câu trả lời; mục D mới ghi vào PRD
- **Test Cases:** Rà từng OQ: có trả lời hoặc ghi hoãn kèm task bị ảnh hưởng
- **Trạng thái:** `DONE`
- **Bằng chứng:** 30/11/2026, người dùng trả lời trong phiên chat: OQ-02 (D-13), OQ-05 (D-10, D-11), OQ-04 thay bằng đăng nhập mật khẩu (D-12), OQ-07 "Duyệt hết theo gợi ý" (D-14). Đã ghi vào PRD 1.1, 16.1, 16.2; ARCHITECTURE 1, 4, 6, 7, 12, 13, 16, 17, 19, 20; DESIGN 11.8; RULES 8; SETUP_GUIDE; TASKS T-102, T-104; PROGRESS. Rà từng OQ bắt buộc: cả 4 có trả lời, không có mục hoãn. OQ-01, OQ-03, OQ-06, OQ-08 và OQ-09 (mới) vẫn mở, không thuộc AC của T-002.

### Phase 1: Technical Foundation

#### T-101 — Khởi tạo repo
- **Mục tiêu:** Có khung dự án an toàn
- **Mô tả:** Tạo cấu trúc thư mục, .gitignore, README ngắn
- **File liên quan:** .gitignore, web/, apps-script/, tests/
- **Phụ thuộc:** T-002
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Repo có khung, chưa có dữ liệu
- **Acceptance Criteria:** Đúng cấu trúc ARCH 17; .gitignore đủ mục RULES 3
- **Test Cases:** Tạo file thử .clasprc.json và .csv, xác nhận git bỏ qua
- **Trạng thái:** `DONE`
- **Bằng chứng:** 30/11/2026 07:02 UTC. Tạo `.gitignore`, `README.md`, khung `web/css`, `web/js/components`, `web/js/pages`, `web/vendor`, `apps-script/`, `tests/` (giữ bằng `.gitkeep`). Đã chạy `git check-ignore` trên 11 file thử: `.clasprc.json`, `.clasp.json`, `apps-script/.clasp.json`, `.env`, `prod.env`, `thu.csv`, `web/thu.xlsx`, `exports/a.json`, `backups/b.json`, `tests/fixtures/real/c.json`, `tests/d.real.json` → cả 11 bị bỏ qua; đối chứng `.gitkeep`, `README.md`, `.gitignore` không bị bỏ qua; `git status` không hiện file thử; đã xóa file thử. Kết quả: đạt. `.github/workflows/pages.yml`, `web/index.html`, `web/config.js` và các file JS thuộc task sau (T-102 trở đi).

#### T-102 — Publish trang trống lên Pages
- **Mục tiêu:** Có URL HTTPS
- **Mô tả:** Workflow GitHub Actions publish chỉ thư mục web/ của repo Public monthly-finance (D-15); trang trống web/index.html
- **File liên quan:** .github/workflows/pages.yml, web/index.html, SETUP_GUIDE.md Phần 2
- **Phụ thuộc:** T-101
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Trang chạy trên github.io
- **Acceptance Criteria:** Chỉ nội dung web/ truy cập được trên Pages
- **Test Cases:** Mở URL; thử URL của PRD.md và apps-script/ phải 404; log workflow chỉ liệt kê file của web/
- **Trạng thái:** `DONE`
- **Bằng chứng:** 30/11/2026. Lần chạy 1 của workflow (ngay khi merge PR #1, commit `8d79c6b`) lỗi ở "Cấu hình Pages" do Pages chưa bật; một lần build theo chế độ nhánh đã chạy trước khi người dùng chuyển Source. Người dùng chọn Source = GitHub Actions; AI chạy lại (run 46377651075, lần 2) lúc 08:02 UTC: cả 6 bước thành công, log liệt kê đúng `_site/.nojekyll`, `_site/index.html`, URL `https://thuthaonguyen249119.github.io/monthly-finance/`. Người dùng kiểm và xác nhận đạt cả 3: trang hiện "Personal Finance Hub / Đang xây dựng.", `PRD.md` → 404, `PRD.html` → 404.
- **Ghi chú:** 30/11/2026 người dùng đổi hướng: bỏ repo Public riêng (`finance`) và đồng bộ, dùng repo `monthly-finance` Public (D-15). Phần làm theo hướng cũ chưa commit đã bỏ.
- **Bằng chứng một phần (30/11/2026 07:54 UTC, AI chạy cục bộ):** `pages.yml` đọc được bằng pyyaml; trigger `push main` (paths `web/**`, `pages.yml`) + `workflow_dispatch`; quyền `contents: read, pages: write, id-token: write`; 4 action chính thức cố định theo mã commit (tra bằng `git ls-remote` cùng ngày): checkout v7.0.1, configure-pages v6.0.0, upload-pages-artifact v5.0.0, deploy-pages v5.0.1. Bước "Chuẩn bị gói web/": `bash -n` đạt; chạy thử trên bản sao repo → gói chỉ có `.nojekyll`, `index.html` (không `.md`, `apps-script/`, `tests/`, `.github/`, `.gitkeep`). Rà lịch sử git: không có bí mật; commit `d0ad254` lộ email tác giả (KI-15).
- **Chờ người dùng kiểm:** SETUP_GUIDE Phần 2, bước 3, 4, 5. Chưa chạy trên GitHub thật.

#### T-103 — Spike gọi Apps Script từ Pages (cổng quyết định)
- **Mục tiêu:** Chứng minh A1 khả thi
- **Mô tả:** Deploy doPost echo không dữ liệu; gọi bằng text/plain; ghi lại kết quả chế độ truy cập
- **File liên quan:** apps-script/Main.gs, web/js/api.js
- **Phụ thuộc:** T-102
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Biên bản spike trong PROGRESS.md
- **Acceptance Criteria:** Nhận được JSON trên Chrome máy tính và trình duyệt điện thoại; nếu không đạt thì DỪNG, hỏi người dùng
- **Test Cases:** Gọi thành công; body lỗi trả JSON lỗi; doGet không trả dữ liệu
- **Trạng thái:** `IN_PROGRESS` (Chờ người dùng deploy và kiểm)
- **File đã tạo:** apps-script/appsscript.json (`USER_DEPLOYING`, `ANYONE_ANONYMOUS`, `Asia/Ho_Chi_Minh`, V8), apps-script/Main.gs (`doGet` chỉ báo sống; `doPost` → `handleRequest_` với bảng action, chỉ `spike.echo`; giới hạn body 20.000 ký tự `PROPOSED`; lỗi trả `VALIDATION_ERROR`/`INTERNAL`), web/config.js (`API_URL` trống), web/js/api.js (`callApi`, `ApiError`), web/js/spike.js, web/index.html (nút thử; CSP thêm `connect-src` script.google.com, script.googleusercontent.com `VERIFY`).
- **Bằng chứng một phần (30/11/2026 08:05 UTC, AI chạy cục bộ):** Node v22: `handleRequest_` 12/12 test đạt (echo, cắt 200 ký tự, body rỗng, JSON hỏng, mảng, null, thiếu action, action lạ, `__proto__`, `toString`, quá lớn); `api.js` 8/8 đạt (định dạng POST text/plain, 4 khóa body, requestId UUID và giữ requestId truyền vào, thiếu API_URL, lỗi mạng, không phải JSON, JSON null, lỗi máy chủ, `ok` khác true). Playwright: CSP chặn `fetch` tới origin lạ (đạt).
- **Không chạy được trong môi trường AI:** test trình duyệt đầu-cuối với chuyển hướng giả lập của Apps Script — 3 cách (route trang, route context, máy chủ HTTPS giả + host-resolver) đều lỗi `ERR_TUNNEL_CONNECTION_FAILED` do proxy bắt buộc của sandbox; dừng theo quy tắc lỗi lặp. Phần này thay bằng kiểm thật của người dùng.
- **Chờ người dùng kiểm:** SETUP_GUIDE Phần 4.1, bước 7 (doGet) và 8 (Chrome máy tính + trình duyệt điện thoại, 2 nút).

#### T-104 — Đăng nhập bằng mật khẩu và phiên
- **Mục tiêu:** Chỉ chủ sở hữu vào được
- **Mô tả:** AuthService theo ARCH 12.2 (bản băm có salt, setupPassword, khóa tạm, phiên HMAC); CSP
- **File liên quan:** apps-script/AuthService.gs, Config.gs, web/js/auth.js
- **Phụ thuộc:** T-103
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Đăng nhập, đăng xuất, thu hồi
- **Acceptance Criteria:** Fail closed (kể cả khi chưa đặt mật khẩu); chỉ bản băm trong Script Properties; NEW_PASSWORD bị xóa sau setup; mật khẩu không lưu trên trình duyệt, không xuất hiện trong log; CSP không chặn gọi API
- **Test Cases:** Mật khẩu đúng; mật khẩu sai; sai liên tiếp bị khóa tạm rồi mở lại sau thời gian khóa; chưa đặt mật khẩu; phiên thiếu/giả/hết hạn/sai epoch; đổi mật khẩu làm mất hiệu lực phiên cũ
- **Trạng thái:** `TODO`

#### T-105 — Khung test cho DomainCalc
- **Mục tiêu:** Test chạy bằng Node
- **Mô tả:** Cấu hình test không phụ thuộc trả phí, fixture [TEST]
- **File liên quan:** tests/
- **Phụ thuộc:** T-101
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Lệnh test chạy được
- **Acceptance Criteria:** Một test mẫu đạt và một test cố ý sai báo lỗi
- **Test Cases:** Chạy lệnh test
- **Trạng thái:** `TODO`

### Phase 2: Database & Core Services

#### T-201 — Schema và initDatabase
- **Mục tiêu:** Tạo 16 sheet trên DEV
- **Mô tả:** Header, định dạng plain text, schema_version
- **File liên quan:** Setup.gs, Config.gs
- **Phụ thuộc:** T-104
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Sheet DEV đúng schema
- **Acceptance Criteria:** Khớp ARCH 9; chạy lại không phá dữ liệu
- **Test Cases:** So header; chạy hai lần; chạy khi có dữ liệu phải dừng
- **Trạng thái:** `TODO`

#### T-202 — Repository và Validation
- **Mục tiêu:** Đọc ghi an toàn
- **Mô tả:** Batch, kiểu dữ liệu, chống formula injection, khóa tháng
- **File liên quan:** Repository.gs, ValidationService.gs
- **Phụ thuộc:** T-201, T-105
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** API nội bộ CRUD không xóa cứng
- **Acceptance Criteria:** Từ chối dữ liệu sai kiểu; null khác 0
- **Test Cases:** TC-14; chuỗi =1+1; ngày không hợp lệ
- **Trạng thái:** `TODO`

#### T-203 — Ghi an toàn và AuditLog
- **Mục tiêu:** Chống ghi trùng, ghi đè
- **Mô tả:** LockService, requestId, version, audit
- **File liên quan:** AuditService.gs, Main.gs
- **Phụ thuộc:** T-202
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Pipeline ghi chuẩn
- **Acceptance Criteria:** Gửi lặp không tạo bản ghi mới; version cũ bị từ chối
- **Test Cases:** Gửi hai lần cùng requestId; hai tab cùng sửa
- **Trạng thái:** `TODO`

#### T-204 — DomainCalc ngân sách và ngày
- **Mục tiêu:** Công thức đúng
- **Mô tả:** ARCH 11.1, 11.5
- **File liên quan:** DomainCalc.gs, tests/
- **Phụ thuộc:** T-105
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Hàm thuần có test
- **Acceptance Criteria:** Khớp BR-002..007, 013, 017
- **Test Cases:** TC-01..TC-05, TC-07
- **Trạng thái:** `TODO`

#### T-205 — DomainCalc thẻ, quỹ, tài sản ròng
- **Mục tiêu:** Công thức đúng
- **Mô tả:** ARCH 11.2–11.4
- **File liên quan:** DomainCalc.gs, tests/
- **Phụ thuộc:** T-204
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Hàm thuần có test
- **Acceptance Criteria:** Khớp BR-021..028
- **Test Cases:** TC-06, TC-08, TC-09, TC-10, TC-13, TC-15
- **Trạng thái:** `TODO`

#### T-206 — Sao lưu tối thiểu
- **Mục tiêu:** Có đường lui sớm
- **Mô tả:** backup.run, kiểm tra ghi trạng thái
- **File liên quan:** BackupService.gs
- **Phụ thuộc:** T-201
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Tạo bản sao trên Drive DEV
- **Acceptance Criteria:** Bản sao nằm trong thư mục riêng, Restricted
- **Test Cases:** Chạy tay; mở bản sao; lỗi thư mục sai được báo
- **Trạng thái:** `TODO`

### Phase 3: Design System & App Layout

#### T-301 — Design tokens và nền CSS
- **Mục tiêu:** Giao diện thống nhất
- **Mô tả:** tokens.css, font tự lưu, base.css
- **File liên quan:** web/css/, web/vendor/
- **Phụ thuộc:** T-102, T-002
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Trang mẫu dùng token
- **Acceptance Criteria:** Khớp DESIGN 6; dấu tiếng Việt đúng
- **Test Cases:** DA-01, DA-06; kiểm tương phản
- **Trạng thái:** `TODO`

#### T-302 — App Layout, navigation, router
- **Mục tiêu:** Khung 8 trang
- **Mô tả:** Sidebar, top bar, bottom nav, Monthly Selector, đăng nhập
- **File liên quan:** web/js/app.js, router.js, components/
- **Phụ thuộc:** T-301, T-104
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Điều hướng đủ 8 trang
- **Acceptance Criteria:** Đúng DESIGN 9 và 15
- **Test Cases:** 375/768/1440; bàn phím
- **Trạng thái:** `TODO`

#### T-303 — Component dữ liệu và trạng thái
- **Mục tiêu:** Tái sử dụng
- **Mô tả:** KPI, Budget Card, Progress, Table, Badge, Chart wrapper, empty/loading/error
- **File liên quan:** web/js/components/
- **Phụ thuộc:** T-302
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Trang demo component
- **Acceptance Criteria:** Đủ trạng thái DESIGN 8.1
- **Test Cases:** DA-03, DA-04; kiểm phân biệt màu biểu đồ
- **Trạng thái:** `TODO`

#### T-304 — Dialog, form tiền, toast
- **Mục tiêu:** Nhập liệu đúng
- **Mô tả:** Modal, Confirmation, ô tiền, Account Selector
- **File liên quan:** web/js/components/, format.js
- **Phụ thuộc:** T-303
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Component nhập liệu
- **Acceptance Criteria:** Parse/format đúng; dialog giữ focus
- **Test Cases:** TC-14; dán 3.000.000; 3tr bị từ chối; số 0 và trống
- **Trạng thái:** `TODO`

### Phase 4: Accounts & Categories

#### T-401 — Service và màn tài khoản
- **Mục tiêu:** Quản lý tài khoản
- **Mô tả:** CRUD, trạng thái, thuộc tính thẻ
- **File liên quan:** AccountService.gs, pages/accounts.js
- **Phụ thuộc:** T-203, T-304
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-002 hoạt động
- **Acceptance Criteria:** Không số thẻ; không tên ngân hàng trong logic
- **Test Cases:** TC-11, TC-13; trùng tên; đóng thẻ còn nợ (kiểm lại ở T-602)
- **Trạng thái:** `TODO`

#### T-402 — Quỹ cơ bản
- **Mục tiêu:** Có quỹ để liên kết
- **Mô tả:** Tạo, sửa quỹ và giá trị mở đầu
- **File liên quan:** FundService.gs, pages/savings.js, pages/investments.js
- **Phụ thuộc:** T-203, T-304
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Danh sách quỹ
- **Acceptance Criteria:** Khớp ARCH 9.13
- **Test Cases:** Giá vốn trống khác 0; không đổi fund_type
- **Trạng thái:** `TODO`

#### T-403 — Danh mục
- **Mục tiêu:** Quản lý danh mục
- **Mô tả:** CRUD, nhóm, thứ tự, mặc định, liên kết quỹ
- **File liên quan:** AccountService.gs, pages/settings.js
- **Phụ thuộc:** T-401, T-402
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-003, FR-004
- **Acceptance Criteria:** Một quỹ tối đa một danh mục đang dùng
- **Test Cases:** TC-11; đổi nhóm không đổi lịch sử
- **Trạng thái:** `TODO`

### Phase 5: Monthly Budget Management

#### T-501 — Tháng và nguồn tiền
- **Mục tiêu:** Tính nguồn phân bổ
- **Mô tả:** MonthPeriods, FundingSources (SALARY, OTHER_INCOME, OPENING_BALANCE)
- **File liên quan:** BudgetService.gs, pages/budget.js
- **Phụ thuộc:** T-403, T-204, T-002
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-005 phần cơ bản
- **Acceptance Criteria:** unallocated đúng; start_month được chọn
- **Test Cases:** Thêm, void nguồn; tiền trống
- **Trạng thái:** `TODO`

#### T-502 — Dòng ngân sách và sao chép
- **Mục tiêu:** Lập nhanh
- **Mô tả:** budget.save, month.copyBudget
- **File liên quan:** BudgetService.gs, pages/budget.js
- **Phụ thuộc:** T-501
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-006, FR-007
- **Acceptance Criteria:** Không sao chép số thực tế; không tạo trùng
- **Test Cases:** Sao chép hai lần; tháng đích có sẵn
- **Trạng thái:** `TODO`

#### T-503 — Ghi số tổng chi tiêu
- **Mục tiêu:** Cập nhật bằng một số
- **Mô tả:** SPENT/REMAINING, ESTIMATED/CONFIRMED, NEEDS_REVIEW, xác nhận cố định
- **File liên quan:** BudgetService.gs, pages/budget.js
- **Phụ thuộc:** T-502
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-008, FR-009
- **Acceptance Criteria:** Đúng BR-004..006; nhắc quy tắc thẻ
- **Test Cases:** TC-02, TC-03; đổi planned sau nhập REMAINING
- **Trạng thái:** `TODO`

#### T-504 — Điều chỉnh ngoại lệ
- **Mục tiêu:** Không tính hai lần
- **Mô tả:** ADD, RECLASS, void
- **File liên quan:** BudgetService.gs, pages/budget.js
- **Phụ thuộc:** T-503
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-010
- **Acceptance Criteria:** RECLASS không đổi tổng
- **Test Cases:** TC-07; RECLASS vượt số nguồn
- **Trạng thái:** `TODO`

### Phase 6: Credit Card Management

#### T-601 — Sao kê thẻ
- **Mục tiêu:** Theo dõi nợ
- **Mô tả:** Form sao kê, đối chiếu số in
- **File liên quan:** CreditService.gs, pages/accounts.js
- **Phụ thuộc:** T-401, T-205
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-019
- **Acceptance Criteria:** Khớp BR-021; không sinh chi tiêu
- **Test Cases:** TC-06; ngày chốt 31 ở tháng 2; số in lệch
- **Trạng thái:** `TODO`

#### T-602 — Trả thẻ, trạng thái, nhắc hạn
- **Mục tiêu:** Biết thẻ cần trả
- **Mô tả:** MovementService (CARD_PAYMENT), due, nhắc 7 ngày
- **File liên quan:** MovementService.gs, CreditService.gs
- **Phụ thuộc:** T-601
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-020, phần FR-017
- **Acceptance Criteria:** Tổng chi không đổi
- **Test Cases:** TC-06; trả một phần, trả dư, quá hạn
- **Trạng thái:** `TODO`

### Phase 7: Monthly Closing & Rollover

#### T-701 — Số dư tài khoản cuối tháng
- **Mục tiêu:** Đối soát tiền thật
- **Mô tả:** balance.save, unbilled_amount, cảnh báo cộng đôi
- **File liên quan:** BudgetService.gs, pages/closing.js
- **Phụ thuộc:** T-401, T-601
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-011
- **Acceptance Criteria:** Trống khác 0
- **Test Cases:** TC-13, TC-15
- **Trạng thái:** `TODO`

#### T-702 — Dòng tiền quỹ
- **Mục tiêu:** Một nguồn cho góp/rút
- **Mô tả:** FUND_DEPOSIT/WITHDRAW/TRANSFER, INTERNAL_TRANSFER, cảnh báo trùng
- **File liên quan:** MovementService.gs, pages/savings.js, pages/investments.js
- **Phụ thuộc:** T-602, T-402, T-502
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-017 đầy đủ; thực tế nhóm quỹ
- **Acceptance Criteria:** Không nhập hai nơi
- **Test Cases:** TC-08; gửi tiết kiệm không đổi thu nhập/chi
- **Trạng thái:** `TODO`

#### T-703 — Nguồn từ rút quỹ và khoản giữ lại
- **Mục tiêu:** Hoàn thiện nguồn tiền
- **Mô tả:** SAVINGS_DRAW, RESERVE_DRAW
- **File liên quan:** BudgetService.gs
- **Phụ thuộc:** T-702
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-005 đầy đủ
- **Acceptance Criteria:** Một movement dùng một lần; giữ lại không âm
- **Test Cases:** Rút vượt; dùng trùng movement
- **Trạng thái:** `TODO`

#### T-704 — Xem trước và đóng sổ
- **Mục tiêu:** Đóng an toàn
- **Mô tả:** BR-012..017, previewHash, hai pha
- **File liên quan:** ClosingService.gs
- **Phụ thuộc:** T-703, T-701, T-504, T-206
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** closing.preview/commit
- **Acceptance Criteria:** Không nửa chừng; không trùng; gọi backup
- **Test Cases:** TC-01..05, TC-12; ngắt giữa chừng; gửi lặp
- **Trạng thái:** `TODO`

#### T-705 — Giao diện đóng sổ
- **Mục tiêu:** Thao tác 5 bước
- **Mô tả:** Stepper, bộ chia, xem lại
- **File liên quan:** pages/closing.js
- **Phụ thuộc:** T-704, T-304
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-012, FR-013
- **Acceptance Criteria:** Còn chưa chia phải bằng 0
- **Test Cases:** TC-04, TC-05 trên 375px
- **Trạng thái:** `TODO`

#### T-706 — Mở lại tháng
- **Mục tiêu:** Sửa có kiểm soát
- **Mô tả:** BR-019, BR-020
- **File liên quan:** ClosingService.gs, pages/closing.js
- **Phụ thuộc:** T-705
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-015
- **Acceptance Criteria:** Đúng thứ tự; có audit
- **Test Cases:** TC-12; tháng sau đã đóng; có tiền đã chuyển
- **Trạng thái:** `TODO`

### Phase 8: Savings Management

#### T-801 — Snapshot tiết kiệm
- **Mục tiêu:** Theo dõi biến động
- **Mô tả:** snapshot.save, lãi, điều chỉnh
- **File liên quan:** FundService.gs, pages/savings.js
- **Phụ thuộc:** T-702
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-016
- **Acceptance Criteria:** Khớp BR-023; chờ cập nhật đúng
- **Test Cases:** TC-08; chênh lệch chưa giải thích
- **Trạng thái:** `TODO`

#### T-802 — Xác nhận chuyển từ số dư
- **Mục tiêu:** Liên kết đóng sổ với quỹ
- **Mô tả:** decision.confirmTransfer
- **File liên quan:** ClosingService.gs, pages/savings.js
- **Phụ thuộc:** T-704, T-801
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-014
- **Acceptance Criteria:** Chỉ một movement mỗi quyết định
- **Test Cases:** TC-05; xác nhận hai lần; mở lại sau xác nhận
- **Trạng thái:** `TODO`

### Phase 9: Investment Tracking

#### T-901 — Số chốt đầu tư
- **Mục tiêu:** Ghi đúng kỳ
- **Mô tả:** report_month, as_of_date, entered_at, supersede
- **File liên quan:** FundService.gs, pages/investments.js
- **Phụ thuộc:** T-702, T-801
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-018 phần nhập
- **Acceptance Criteria:** Nhập được lần đầu cho tháng đã đóng
- **Test Cases:** TC-10; sửa số cần lý do
- **Trạng thái:** `TODO`

#### T-902 — Hiệu suất và so sánh quỹ
- **Mục tiêu:** Tách góp và lãi
- **Mô tả:** market_change, pnl, Modified Dietz
- **File liên quan:** DomainCalc.gs, ReportService.gs, pages/investments.js
- **Phụ thuộc:** T-901, T-205
- **Độ ưu tiên:** P1
- **Kết quả cần đạt:** BR-025, BR-026 trên UI
- **Acceptance Criteria:** Nhãn phương pháp đúng; thiếu dữ liệu không hiện %
- **Test Cases:** TC-08, TC-09
- **Trạng thái:** `TODO`

### Phase 10: Dashboard & Reports

#### T-1001 — API Dashboard và tài sản ròng
- **Mục tiêu:** Số đúng, có trạng thái
- **Mô tả:** report.dashboard, report.netWorth
- **File liên quan:** ReportService.gs
- **Phụ thuộc:** T-706, T-802, T-902
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-023, dữ liệu FR-021
- **Acceptance Criteria:** Trạng thái đầy đủ theo BR-027
- **Test Cases:** TC-02, TC-13, TC-15
- **Trạng thái:** `TODO`

#### T-1002 — Giao diện Dashboard
- **Mục tiêu:** Trả lời 14 câu hỏi
- **Mô tả:** Theo DESIGN 10
- **File liên quan:** pages/dashboard.js
- **Phụ thuộc:** T-1001, T-303
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-021
- **Acceptance Criteria:** Bảng truy vết PRD 8.1 đạt đủ
- **Test Cases:** Rà 14 câu; 375px; thiếu dữ liệu
- **Trạng thái:** `TODO`

#### T-1003 — Báo cáo tổng quan, ngân sách, danh mục, thẻ
- **Mục tiêu:** 4 báo cáo
- **Mô tả:** Báo cáo 1–4
- **File liên quan:** ReportService.gs, pages/reports.js
- **Phụ thuộc:** T-1001
- **Độ ưu tiên:** P1
- **Kết quả cần đạt:** 4 tab
- **Acceptance Criteria:** Khớp Dashboard; ghi chú quy tắc thẻ
- **Test Cases:** So số cùng tháng
- **Trạng thái:** `TODO`

#### T-1004 — Báo cáo tiết kiệm, đầu tư, xu hướng
- **Mục tiêu:** 3 báo cáo còn lại
- **Mô tả:** Báo cáo 5–7
- **File liên quan:** ReportService.gs, pages/reports.js
- **Phụ thuộc:** T-1003
- **Độ ưu tiên:** P1
- **Kết quả cần đạt:** FR-022 đủ 7
- **Acceptance Criteria:** Khoảng trống không vẽ 0
- **Test Cases:** Tháng thiếu giữa; theo năm có tháng thiếu
- **Trạng thái:** `TODO`

#### T-1005 — Cài đặt và nhật ký
- **Mục tiêu:** Quản trị app
- **Mô tả:** settings, audit.list, revokeAll
- **File liên quan:** pages/settings.js, AuditService.gs
- **Phụ thuộc:** T-302, T-203
- **Độ ưu tiên:** P1
- **Kết quả cần đạt:** FR-025
- **Acceptance Criteria:** Không trả bí mật
- **Test Cases:** Gửi key lạ bị từ chối; thu hồi phiên
- **Trạng thái:** `TODO`

### Phase 11: Testing & Data Reconciliation

#### T-1101 — Chạy 15 tình huống đầu-cuối
- **Mục tiêu:** Bằng chứng nghiệm thu
- **Mô tả:** TC-01..15 trên DEV
- **File liên quan:** tests/, PROGRESS.md
- **Phụ thuộc:** T-1002, T-1004, T-1005
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Bảng kết quả
- **Acceptance Criteria:** 15/15 đạt có bằng chứng
- **Test Cases:** Toàn bộ TC
- **Trạng thái:** `TODO`

#### T-1102 — Responsive, truy cập, hiệu năng
- **Mục tiêu:** Đạt NFR
- **Mô tả:** DA-01..08, đo thời gian tải
- **File liên quan:** web/, PROGRESS.md
- **Phụ thuộc:** T-1101
- **Độ ưu tiên:** P1
- **Kết quả cần đạt:** Biên bản đo
- **Acceptance Criteria:** Đạt DA; NFR-04 có số đo thật
- **Test Cases:** Chrome, Safari iPhone, bàn phím, thang xám
- **Trạng thái:** `TODO`

#### T-1103 — Đối chiếu tính toàn vẹn
- **Mục tiêu:** Phát hiện sai lệch
- **Mô tả:** checkIntegrity và đối chiếu tay một tháng [TEST]
- **File liên quan:** Setup.gs, tests/
- **Phụ thuộc:** T-1101
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** Báo cáo đối chiếu
- **Acceptance Criteria:** Khớp từng đồng; phát hiện được lỗi cài cắm
- **Test Cases:** Cài lỗi: trùng khóa, closing PENDING, tổng phân bổ lệch
- **Trạng thái:** `TODO`

### Phase 12: Deployment, Backup & Maintenance

#### T-1201 — Sao lưu tự động, xuất, khôi phục
- **Mục tiêu:** Không mất dữ liệu
- **Mô tả:** Trigger tuần, giữ bản, backup.export, diễn tập
- **File liên quan:** BackupService.gs, SETUP_GUIDE.md
- **Phụ thuộc:** T-206, T-1103
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** FR-024
- **Acceptance Criteria:** Khôi phục DEV thành công
- **Test Cases:** Khôi phục từ bản sao; mở file xuất; mô phỏng lỗi
- **Trạng thái:** `TODO`

#### T-1202 — Rà soát bảo mật và triển khai PROD
- **Mục tiêu:** Sẵn sàng dữ liệu thật
- **Mô tả:** Checklist ARCH 13.3, deploy PROD
- **File liên quan:** SETUP_GUIDE.md, PROGRESS.md
- **Phụ thuộc:** T-1102, T-1201
- **Độ ưu tiên:** P0
- **Kết quả cần đạt:** PROD chạy
- **Acceptance Criteria:** Checklist đạt hết và người dùng xác nhận
- **Test Cases:** Toàn bộ checklist trên PROD trước khi nhập dữ liệu
- **Trạng thái:** `TODO`

#### T-1203 — Dùng thật tháng đầu và bàn giao vận hành
- **Mục tiêu:** Xác nhận trên thực tế
- **Mô tả:** Nhập dữ liệu, đối chiếu cuối tháng, lịch bảo trì
- **File liên quan:** PROGRESS.md, SETUP_GUIDE.md
- **Phụ thuộc:** T-1202
- **Độ ưu tiên:** P1
- **Kết quả cần đạt:** AC-06 đạt
- **Acceptance Criteria:** Một tháng khớp từng đồng
- **Test Cases:** Người dùng đối chiếu tay
- **Trạng thái:** `TODO`

## 7. Acceptance Criteria (chung)
Ngoài AC riêng, mọi task phải: không phá test cũ; không vi phạm BR; không lộ bí mật; cập nhật tài liệu.

## 8. Testing Requirements

**Trạng thái hiện tại: cả 15 tình huống mới ở mức ĐÃ MÔ TẢ, CHƯA CHẠY** (chưa có source code).

> Mọi số tiền bên dưới là **DỮ LIỆU KIỂM THỬ GIẢ ĐỊNH**. Chỉ dùng trên DEV, gắn nhãn `[TEST]`.

### TC-01 — Tháng 28, 29, 30, 31 ngày
- **Đầu vào:** Tháng `2027-02`, `2028-02`, `2026-11`, `2026-12`; thẻ có `statement_day = 31`.
- **Mong đợi:** Ngày cuối lần lượt 28, 29, 30, 31; nhắc đóng sổ đúng ngày đó; ngày chốt gợi ý bị kẹp về ngày cuối hợp lệ; không lệch ngày do múi giờ.
- **Rule:** BR-001, BR-012, BR-021.

### TC-02 — Ngân sách chưa có số thực tế
- **Đầu vào:** Hai danh mục planned 3.000.000 và 1.000.000; chỉ danh mục đầu có số đã chi 2.550.000 `CONFIRMED`.
- **Mong đợi:** Danh mục hai: `spent = null`, "Chưa cập nhật". Đã chi 2.550.000; còn lại (đã cập nhật) 450.000; chưa cập nhật 1.000.000; độ phủ 1/2. Không đóng sổ được. Nhập 0 `CONFIRMED` thì hợp lệ và khác trạng thái trống.
- **Rule:** BR-004, BR-006, BR-012.

### TC-03 — Vượt ngân sách
- **Đầu vào:** Tháng 11 planned 3.000.000, nhập `REMAINING = −200.000`; tháng 12 planned 3.000.000.
- **Mong đợi:** `spent = 3.200.000`; hiện "Vượt 200.000 ₫"; khi đóng tạo `DEFICIT_CARRY 200.000`; tháng 12 `available = 2.800.000`, `spent = null`; chi tháng 12 không bị cộng 200.000.
- **Rule:** BR-005, BR-017.

### TC-04 — Chuyển số dư sang tháng sau
- **Đầu vào:** Đóng tháng 11. Nguồn 3.000.000; một danh mục planned 3.000.000, còn 450.000. Chạy hai nhánh: (a) `SAME_CATEGORY 450.000`; (b) `POOL 450.000`.
- **Mong đợi:** (a) `carry_in` danh mục tháng 12 = 450.000, `funding_total` tháng 12 không đổi vì khoản này. (b) `rollover_pool` = 450.000, `carry_in` = 0. Không nhánh nào cộng cả hai nơi. Mở lại tháng 11 thì cả hai về 0.
- **Rule:** BR-002, BR-003, BR-014, BR-015, BR-019.

### TC-05 — Một phần vào tiết kiệm
- **Đầu vào:** Còn 450.000: `SAME_CATEGORY 300.000`, `SAVINGS 150.000` vào quỹ tiền lẻ.
- **Mong đợi:** Chia 300.000 + 100.000 bị chặn. Sau đóng, quỹ chưa tăng, lệnh `PENDING_TRANSFER`. Xác nhận: quỹ tăng 150.000; thu nhập không đổi; chi tiêu không đổi; thực tế danh mục tiết kiệm tháng 11 và 12 không đổi. Xác nhận lần hai bị chặn. Gửi lại `closing.commit` cùng `requestId` không tạo thêm quyết định.
- **Rule:** BR-011, BR-014, BR-015, BR-018.

### TC-06 — Trả thẻ bằng VPBank
- **Đầu vào:** Thẻ [TEST] kỳ chốt 20/11: đầu kỳ 0, chi 2.000.000. Danh mục mua sắm đã xác nhận 2.000.000. Ngày 04/12 trả 2.000.000 từ tài khoản [TEST] đóng vai VPBank.
- **Mong đợi:** `statement_due` từ 2.000.000 về 0, trạng thái `PAID`; tổng chi tháng 11 vẫn 2.000.000; tổng chi tháng 12 không đổi; thu nhập không đổi. Ghi trả được cả khi tháng 11 đã đóng.
- **Rule:** BR-009, BR-020, BR-021, BR-022.

### TC-07 — VIB mua điện máy
- **Đầu vào:** Mua sắm Shopee `SPENT 2.000.000` (đã gồm 800.000 điện máy); Điện máy `SPENT 0`. Tạo `RECLASS 800.000` Shopee → Điện máy.
- **Mong đợi:** Shopee 1.200.000; Điện máy 800.000; tổng vẫn 2.000.000. Nhánh khác: Shopee nhập 1.200.000 (chưa gồm) và `ADD 800.000` vào Điện máy: tổng cũng 2.000.000. Void thì trở về số gốc.
- **Rule:** BR-007, BR-010.

### TC-08 — Tháng không góp thêm
- **Đầu vào:** Đầu tư V0 = 10.000.000, V1 = 10.300.000, không movement. Tiết kiệm V0 = 5.000.000, không gửi/rút, lãi 20.000, số chốt 5.020.000.
- **Mong đợi:** `contributions = 0`; `market_change = +300.000`. Tiết kiệm `difference = 0`. Danh mục đầu tư planned > 0 phải được xác nhận thực tế 0 trước khi đóng sổ.
- **Rule:** BR-013, BR-023, BR-025.

### TC-09 — Có góp thêm nhưng giá trị giảm
- **Đầu vào:** V0 = 10.000.000, giá vốn 10.000.000, góp 2.000.000 ngày 15 (kỳ 31/10 → 30/11), V1 = 9.500.000.
- **Mong đợi:** Giá trị giảm 500.000; `market_change = −2.500.000`; `net_invested = 12.000.000`; `pnl = −2.500.000`. `D = 30`, `d = 15`, `w = 0,5`; `R = −2.500.000 / 11.000.000 ≈ −22,73%` gắn "Ước tính". Đổi movement sang `date_precision = MONTH` → không hiện %.
- **Rule:** BR-025, BR-026, BR-028.

### TC-10 — Nhập số tháng trước vào tháng sau
- **Đầu vào:** Tháng 11 đã đóng. Ngày 06/12/2026 nhập `report_month = 2026-11`, `as_of_date = 2026-11-30`.
- **Mong đợi:** Lưu được lần đầu; thuộc tháng 11; `entered_at` là 06/12; tháng 12 vẫn "Chờ cập nhật"; trước khi nhập, tài sản ròng tháng 11 là `PROVISIONAL` hoặc `INCOMPLETE`; sau nhập được tính lại. Sửa lại số này cần lý do. Góp có `budget_month = 2026-11`, `effective_date = 2026-12-02` không nằm trong dòng tiền của snapshot 30/11.
- **Rule:** BR-020, BR-024, BR-027.

### TC-11 — Đổi tên ngân hàng hoặc danh mục
- **Đầu vào:** Tài khoản và danh mục đã có số 2 tháng; đổi tên cả hai; sau đó đổi nhóm danh mục ở tháng đang mở.
- **Mong đợi:** ID không đổi; số liệu và tổng không đổi; tháng đã đóng giữ `group_snapshot`; AuditLog có tên cũ và mới; không có trường tên nào dùng làm khóa.
- **Rule:** BR-029.

### TC-12 — Sửa tháng đã đóng
- **Đầu vào:** Tháng 11 đã đóng. Gửi thẳng `actual.save` tới API; sau đó mở lại có lý do. Biến thể: tháng 12 cũng đã đóng.
- **Mong đợi:** Lệnh thẳng trả `MONTH_LOCKED`. Mở lại thiếu lý do bị từ chối. Mở lại hợp lệ: closing và quyết định `VOIDED` còn trong lịch sử; số dẫn xuất tháng 12 tính lại. Biến thể: phải mở tháng 12 trước. Đóng lại không nhân đôi `carry_in`.
- **Rule:** BR-019, BR-020, BR-029.

### TC-13 — Tài khoản không có số dư
- **Đầu vào:** Tài khoản A nhập `0`; tài khoản B không nhập.
- **Mong đợi:** A hợp lệ, hiện "0 ₫". B hiện "Chưa cập nhật"; tài sản ròng `INCOMPLETE`, nêu tên B; đóng sổ đòi xác nhận bỏ qua.
- **Rule:** BR-004, BR-012, BR-027.

### TC-14 — Dữ liệu sai định dạng
- **Đầu vào:** Tiền: `abc`, `3tr`, `1,5`, `1000.5`, `NaN`, `9007199254740993`, số âm ở planned; ngày `2026-02-30`; tháng `2026-13`; chuỗi `=1+1`; thiếu trường; gửi thẳng API bỏ qua UI.
- **Mong đợi:** Số, ngày, tháng sai trả `VALIDATION_ERROR`, không ghi gì. `3.000.000` ở UI được chuyển thành số nguyên 3000000. `=1+1` ở ô ghi chú được lưu dạng văn bản, không thực thi.
- **Rule:** BR-001; ARCHITECTURE 8.1, 14.

### TC-15 — Nguy cơ tính trùng tài sản ròng
- **Đầu vào:** Tiền: A 5.000.000; quỹ tiết kiệm 3.000.000; quỹ đầu tư 10.000.000; sao kê dư 2.000.000 chưa trả, chưa sao kê 500.000; ngân sách còn 450.000; khoản giữ lại 100.000. Sau đó chuyển 1.000.000 từ A vào tiết kiệm (cập nhật snapshot A = 4.000.000, quỹ = 4.000.000).
- **Mong đợi:** Trước: 5 + 3 + 10 − 2,5 = **15.500.000**. Sau: vẫn **15.500.000**. Không cộng 450.000 và 100.000. Không có cách tạo tài khoản loại tiết kiệm/đầu tư trong Accounts. Nếu chỉ có quỹ tăng mà snapshot A chưa loại phần tiền đó thì UI có cảnh báo hướng dẫn (hệ thống không tự phát hiện chắc chắn được).
- **Rule:** BR-011, BR-016, BR-022, BR-027.

### 8.1. Kiểm thử bảo mật bắt buộc
Theo ARCHITECTURE.md 13.3 (đã mô tả, chưa chạy).

## 9. Definition of Done
Theo RULES.md mục 14. Task chuyển `DONE` phải thêm dòng **Bằng chứng** (lệnh/bước kiểm, ngày, kết quả, commit nếu có) ngay dưới Trạng thái.
