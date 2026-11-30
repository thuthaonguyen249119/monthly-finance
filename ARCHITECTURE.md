# ARCHITECTURE.md — Personal Finance Hub

Phiên bản 0.2 · 30/11/2026 (cập nhật theo T-002) · Nghiệp vụ theo [PRD.md](PRD.md). Nếu hai file mâu thuẫn, **PRD.md thắng** và phải báo người dùng.

## 1. Architecture Overview

- **Frontend:** HTML, CSS, JavaScript (ES modules, không bước build) trên **GitHub Pages**, publish từ repo Public `monthly-finance`, chỉ thư mục `web/` (D-15).
- **Backend:** **Google Apps Script** web app, đóng vai API JSON.
- **Database:** một **Google Sheets** riêng tư, mỗi thực thể một sheet.
- **Định danh:** mật khẩu riêng của chủ sở hữu, máy chủ chỉ giữ bản băm; sau đăng nhập dùng phiên HMAC (mục 12, D-12).
- **Sao lưu:** bản sao trên Google Drive và bản xuất JSON.

## 2. Technology Decision

**Chọn A1 (APPROVED, D-02):** GitHub Pages + Apps Script API + Google Sheets.

Lý do: dữ liệu xem và sửa khẩn cấp được trong Sheets, sao lưu đơn giản, không phải vận hành máy chủ, đúng hướng ưu tiên phương án A.

Đánh đổi chấp nhận: endpoint Apps Script phải mở cho request ẩn danh nên **phần xác thực do ta tự viết**; hiệu năng thấp hơn database thật; Sheets không có transaction.

## 3. Technology Comparison

Đánh giá định tính là nhận định, chưa đo. Số liệu giới hạn tra ngày 30/11/2026.

| Tiêu chí | A1 Apps Script API | A2 Sheets API từ trình duyệt | B1 Supabase | B2 Firebase |
|---|---|---|---|---|
| Chi phí khởi đầu | Không trả phí | Không trả phí | Gói Free | Gói Spark |
| Giới hạn miễn phí | Quota Apps Script (3.1) | Quota Sheets API (`VERIFY`) | DB 500 MB, 2 project | Firestore 1 GiB, 50.000 đọc, 20.000 ghi/ngày |
| Độ phức tạp | Trung bình | Trung bình | Trung bình–cao | Trung bình |
| Bảo mật | Tự viết xác thực | Dựa quyền Google, token ở trình duyệt | Auth + RLS | Auth + Security Rules |
| Truy cập | Trình duyệt | Trình duyệt, token ngắn hạn (`VERIFY`) | Bị ảnh hưởng khi tạm dừng | Trình duyệt |
| Sao lưu | Copy Drive theo trigger | Khó tự động | Free không có backup tự động (`VERIFY` lại) | Tự viết bản xuất |
| Hiệu năng | Thấp nhất (dự đoán) | Trung bình | Cao | Cao |
| Bảo trì bằng AI | Dễ, hai nơi deploy | Dễ | Cần quản lý SQL/migration | Cần quản lý Rules |
| Rủi ro đổi chính sách | Có | Có | Có; Free tạm dừng khi ít hoạt động 7 ngày | Có |

**Không dịch vụ nào được coi là miễn phí vĩnh viễn.** Phương án "Apps Script + HtmlService" (giao diện chạy trong Apps Script) bị loại vì D-01 yêu cầu GitHub Pages; vì vậy không có `Index.html`, `Styles.html`, `Scripts.html`.

### 3.1. Giới hạn đã tra từ tài liệu chính thức (30/11/2026)

| Dịch vụ | Giới hạn | Nguồn |
|---|---|---|
| GitHub Pages | Gói Free chỉ dùng với repo public; site ≤ 1 GB; băng thông mềm 100 GB/tháng; deploy quá 10 phút bị hủy | https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits |
| Apps Script (tài khoản consumer) | 6 phút/lần chạy; 30 lần chạy đồng thời/người dùng; URL Fetch 20.000/ngày; 20 trigger/người dùng/script; tổng chạy trigger 90 phút/ngày; Properties đọc/ghi 50.000/ngày; 9 KB/giá trị, 500 KB/store | https://developers.google.com/apps-script/guides/services/quotas |
| Supabase Free | 500 MB database; 2 project; tạm dừng khi ít hoạt động | https://supabase.com/pricing · https://supabase.com/docs/guides/platform/project-pausing |
| Firebase Spark | Không cần thông tin thanh toán để bắt đầu; hạn mức Firestore | https://firebase.google.com/pricing |

`VERIFY`: giới hạn số ô của Google Sheets, dung lượng Drive còn trống, quota Drive khi copy file. Kiểm tra lại toàn bộ bảng trước khi triển khai và mỗi năm một lần.

## 4. System Context

```mermaid
flowchart LR
  U([Chủ sở hữu]) --> B[Trình duyệt]
  B -->|tải file tĩnh| GP[GitHub Pages]
  B -->|POST JSON, đăng nhập bằng mật khẩu| API[Apps Script web app]
  API --> DB[(Google Sheets riêng tư)]
  API --> BK[(Thư mục backup Drive)]
```

Không có kết nối ngân hàng, không bên thứ ba nào nhận dữ liệu tài chính ngoài Google.

## 5. High-Level Architecture

```mermaid
flowchart TB
  subgraph Web["web/ (public)"]
    P[Pages / Views] --> C[Components]
    P --> S[State store trong bộ nhớ]
    S --> AC[API client]
  end
  subgraph GAS["apps-script/"]
    R[Main: router] --> AU[Auth]
    R --> V[Validation]
    R --> SV[Services]
    SV --> DOM[Domain: hàm thuần]
    SV --> REPO[Repository]
  end
  AC --> R
  REPO --> SH[(Sheets)]
```

Quy tắc phụ thuộc: `domain` không gọi dịch vụ Google; chỉ `repository` đụng Sheets; frontend **không tính lại** logic tài chính để lưu, chỉ hiển thị kết quả máy chủ trả về (được phép tính xem trước, gắn nhãn "Xem trước").

## 6. Frontend Architecture

| Chủ đề | Quyết định |
|---|---|
| Công nghệ | Vanilla JS ES modules; không framework, không build (`PROPOSED`) |
| Routing | Hash routing `#/dashboard` (GitHub Pages không rewrite đường dẫn SPA) |
| State | Bộ nhớ; dữ liệu tài chính **không** lưu `localStorage` |
| Phiên | Token phiên trong `sessionStorage`; `localStorage` chỉ cho tùy chọn UI (tháng xem gần nhất, thu gọn sidebar) |
| Biểu đồ | Chart.js, chép bản cố định vào `web/vendor/` (`PROPOSED`, MIT) |
| Icon | Lucide, chỉ nhúng SVG cần dùng (`PROPOSED`) |
| Style | CSS variables theo DESIGN.md mục 6 |
| Chống XSS | Dùng `textContent`; cấm `innerHTML` với dữ liệu người dùng; Content-Security-Policy qua thẻ meta, giới hạn script về chính site |

Không nạp script bên ngoài (đăng nhập bằng mật khẩu nên không cần thư viện Google Identity). Danh sách nguồn CSP chính xác (gồm `connect-src` tới Apps Script và chuyển hướng của Google) phải chốt khi chạy thử (`VERIFY`, T-103, T-104).

### 6.1. API client

```text
POST {API_URL}
Content-Type: text/plain;charset=utf-8
Body: {"action":"month.get","session":"<token>","requestId":"<uuid>","payload":{...}}
Response: {"ok":true,"data":{...}} | {"ok":false,"error":{"code":"MONTH_LOCKED","message":"..."}}
```

- `text/plain` để tránh preflight `OPTIONS`; kinh nghiệm cộng đồng cho thấy web app Apps Script chỉ xử lý GET/POST. **Chưa kiểm chứng bằng tài liệu chính thức** (`VERIFY`).
- **T-103 là cổng quyết định:** chứng minh gọi được từ GitHub Pages tới `/exec` (kể cả chuyển hướng của Google). Nếu không đạt, DỪNG và báo người dùng; phương án lùi là A2 hoặc B2, chỉ đổi khi được duyệt.
- Không đặt token trên URL. Mọi lệnh đọc/ghi dữ liệu đều đi bằng POST.

## 7. Backend Architecture

| Module | Trách nhiệm |
|---|---|
| `Main.gs` | `doPost` định tuyến theo bảng `action`; `doGet` chỉ trả trạng thái sống, không dữ liệu |
| `Config.gs` | Đọc Script Properties, hằng số, phiên bản schema |
| `AuthService.gs` | Kiểm tra mật khẩu, giới hạn số lần sai, cấp và kiểm tra phiên; `setupPassword()`, `setupSessionSecret()` chạy tay |
| `ValidationService.gs` | Kiểm tra kiểu, ràng buộc, khóa tháng |
| `Repository.gs` | Đọc/ghi theo tên cột, cache trong một request |
| `DomainCalc.gs` | **Hàm thuần**: mọi công thức mục 11 |
| `AccountService.gs` | Tài khoản, danh mục |
| `BudgetService.gs` | Tháng, nguồn tiền, ngân sách, chi tiêu, điều chỉnh |
| `ClosingService.gs` | Đóng, mở lại, quyết định phân bổ |
| `CreditService.gs` | Sao kê, nợ thẻ |
| `FundService.gs` | Quỹ tiết kiệm và đầu tư, snapshot (gộp Savings + Investment) |
| `MovementService.gs` | Dòng tiền |
| `ReportService.gs` | Dashboard, báo cáo, tài sản ròng |
| `BackupService.gs` | Sao lưu, xuất, trigger |
| `AuditService.gs` | Nhật ký |
| `Setup.gs` | `initDatabase()`, migration; chỉ chạy tay trong trình soạn thảo |

Mọi `action` (trừ `auth.login`) đi qua: **xác thực → validate → (ghi) khóa → kiểm tra lặp và phiên bản → xử lý → audit → trả kết quả**.

Hàm nội bộ đặt hậu tố `_` để không bị gọi như hàm công khai của dự án.

### 7.1. Danh mục action

| Nhóm | Action |
|---|---|
| auth | `auth.login`, `auth.check`, `auth.revokeAll` |
| bootstrap | `app.bootstrap` |
| accounts | `account.list/save/setStatus`, `category.list/save/reorder/setStatus` |
| month | `month.get`, `month.create`, `month.copyBudget`, `funding.save/void`, `budget.save`, `actual.save/clear`, `actual.confirmFixed`, `adjustment.save/void`, `balance.save` |
| closing | `closing.preview`, `closing.commit`, `closing.reopen`, `decision.confirmTransfer` |
| credit | `statement.list/save` |
| funds | `fund.list/save/setStatus`, `snapshot.save` |
| movement | `movement.list/save/void` |
| report | `report.dashboard`, `report.trend`, `report.netWorth` |
| system | `settings.get/save`, `audit.list`, `backup.run`, `backup.export` |

`actual.clear` và các `void` chỉ đổi trạng thái, không xóa dòng.

## 8. Database Design

```mermaid
erDiagram
  Accounts ||--o{ Categories : "default"
  Categories ||--o{ BudgetLines : has
  MonthPeriods ||--o{ FundingSources : has
  MonthPeriods ||--o{ BudgetLines : has
  MonthPeriods ||--o{ CategoryActuals : has
  MonthPeriods ||--o{ Adjustments : has
  MonthPeriods ||--o{ MonthClosings : closed_by
  MonthClosings ||--o{ AllocationDecisions : contains
  Accounts ||--o{ CardStatements : card
  Accounts ||--o{ BalanceSnapshots : has
  Funds ||--o{ FundSnapshots : has
  Funds ||--o{ Movements : "from/to"
  AllocationDecisions o|--o| Movements : fulfilled_by
```

16 sheet. So với đề xuất ban đầu:

| Đề xuất | Cách xử lý |
|---|---|
| `CategoryAccountRules` | Thay bằng `Categories.default_account_id` (nhiều danh mục trỏ cùng một thẻ được) |
| `SavingsAccounts` + `InvestmentFunds` | Gộp `Funds` (`fund_type`) |
| `SavingsSnapshots` + `InvestmentSnapshots` | Gộp `FundSnapshots` |
| `CreditCardPayments` | Là `Movements` loại `CARD_PAYMENT` |
| `MonthlyActuals` | `CategoryActuals` + `Adjustments` |
| Khoản giữ lại | Không có sheet; tính từ quyết định `RESERVE` và nguồn `RESERVE_DRAW` |

### 8.1. Quy ước chung

| Quy ước | Chi tiết |
|---|---|
| Hàng 1 | Tên cột; code truy cập theo tên, không theo vị trí |
| ID | `<tiền tố>_<UUID>`; ví dụ trong tài liệu viết ngắn |
| Kiểu | `string`, `int` (VND), `bool`, `date` (`YYYY-MM-DD`), `month` (`YYYY-MM`), `datetime` (ISO 8601 +07:00), `enum`, `json` |
| Lưu trữ | Cột ngày, tháng, ID, chuỗi định dạng **Plain text** để Sheets không tự đổi kiểu |
| Cột chung | `created_at`, `updated_at` (datetime), `version` (int ≥ 1). Không lặp lại trong bảng dưới. `AuditLog` chỉ có `at` |
| Rỗng | Ô trống = `null` = chưa có; khác `0` |
| Chống formula injection | Chuỗi bắt đầu bằng `=`, `+`, `-`, `@`, tab, xuống dòng phải được vô hiệu hóa trước khi ghi và khôi phục khi đọc; có test |
| Sửa tay trong Sheets | Chỉ khi khẩn cấp, sao lưu trước, chạy `checkIntegrity()` sau |

## 9. Data Dictionary

Mỗi thực thể: mục đích, khóa, trường, ràng buộc, quan hệ, quy tắc cập nhật, ví dụ. **Mọi ví dụ là dữ liệu giả định.**

### 9.1. Settings
- **Mục đích:** Cấu hình không nhạy cảm. **Khóa:** `key`.

| Trường | Kiểu | Ràng buộc |
|---|---|---|
| key | string | duy nhất, thuộc danh sách cho phép |
| value | json | theo kiểu của key |

- **Key:** `app_name`, `start_month`, `schema_version`, `warn_ratio`, `due_soon_days`, `petty_fund_id`, `last_backup_at`, `last_backup_status`.
- **Quan hệ:** `petty_fund_id` → Funds. **Cập nhật:** ghi đè, có audit; `schema_version` chỉ do migration; `start_month` khóa khi đã có dữ liệu.
- **Ví dụ:** `{"key":"warn_ratio","value":0.8}`

### 9.2. Accounts
- **Mục đích:** Tài khoản tiền và thẻ. **Khóa:** `account_id`.

| Trường | Kiểu | Ràng buộc |
|---|---|---|
| account_id | string | bất biến |
| name | string | bắt buộc, ≤ 60, duy nhất trong tài khoản chưa `CLOSED` |
| type | enum | `DEBIT`,`CASH`,`OTHER_CASH`,`CREDIT_CARD`; khóa khi đã được tham chiếu |
| institution | string | tùy chọn |
| purpose_note | string | tùy chọn |
| status | enum | `ACTIVE`,`HIDDEN`,`CLOSED` |
| opened_month | month | tháng bắt đầu cần snapshot |
| closed_month | month | khi `CLOSED`; từ tháng sau không đòi snapshot |
| sort_order | int | |
| credit_limit | int | chỉ thẻ, ≥ 0 |
| statement_day | int | chỉ thẻ, 1–31 |
| due_day | int | chỉ thẻ, 1–31 |
| default_pay_account_id | string | chỉ thẻ; phải là tài khoản tiền |

- **Quan hệ:** Categories, CardStatements, BalanceSnapshots, Movements. **Cập nhật:** không xóa; đổi tên giữ ID. Đổi `statement_day` không đổi sao kê đã nhập. Không có trường số thẻ/số tài khoản.
- **Ví dụ:** `{"account_id":"acc_01","name":"Thẻ A (ví dụ)","type":"CREDIT_CARD","status":"ACTIVE","opened_month":"2026-12","credit_limit":10000000,"statement_day":20,"due_day":5,"default_pay_account_id":"acc_02"}`

### 9.3. Categories
- **Mục đích:** Danh mục ngân sách. **Khóa:** `category_id`.

| Trường | Kiểu | Ràng buộc |
|---|---|---|
| category_id | string | bất biến |
| name | string | duy nhất trong danh mục `ACTIVE` |
| group | enum | `FIXED`,`VARIABLE`,`SAVINGS`,`INVESTMENT` |
| linked_fund_id | string | bắt buộc với `SAVINGS`/`INVESTMENT`, đúng loại quỹ; trống với nhóm chi. Một quỹ liên kết tối đa một danh mục `ACTIVE` |
| default_account_id | string | tùy chọn |
| sort_order | int | |
| note | string | |
| status | enum | `ACTIVE`,`INACTIVE` |

- **Quan hệ:** BudgetLines, CategoryActuals, Adjustments. **Cập nhật:** chuyển giữa nhóm chi và nhóm quỹ bị chặn nếu đã có dữ liệu (tạo danh mục mới).
- **Ví dụ:** `{"category_id":"cat_01","name":"Ăn uống","group":"VARIABLE","default_account_id":"acc_02","status":"ACTIVE","sort_order":10}`

### 9.4. MonthPeriods
- **Mục đích:** Trạng thái tháng ngân sách. **Khóa:** `month`.

| Trường | Kiểu | Ràng buộc |
|---|---|---|
| month | month | duy nhất, ≥ `start_month` |
| status | enum | `OPEN`,`CLOSED`,`REOPENED` |
| active_closing_id | string | có khi và chỉ khi `CLOSED` |

- **Quan hệ:** 1-n với dữ liệu tháng. **Cập nhật:** chỉ đổi qua ClosingService.
- **Ví dụ:** `{"month":"2026-12","status":"OPEN","active_closing_id":null}`

### 9.5. FundingSources
- **Mục đích:** Nguồn tiền tháng. **Khóa:** `funding_id`.

| Trường | Kiểu | Ràng buộc |
|---|---|---|
| funding_id | string | |
| month | month | tháng chưa `CLOSED` |
| source_type | enum | `SALARY`,`OTHER_INCOME`,`OPENING_BALANCE`,`SAVINGS_DRAW`,`RESERVE_DRAW` |
| label | string | |
| amount | int | > 0 |
| movement_id | string | bắt buộc với `SAVINGS_DRAW`, duy nhất |
| status | enum | `ACTIVE`,`VOIDED` |

- **Quan hệ:** MonthPeriods, Movements. **Cập nhật:** `OPENING_BALANCE` chỉ ở `start_month`. `amount` của `SAVINGS_DRAW` ≤ số tiền movement. `rollover_pool` **không** lưu ở đây.
- **Ví dụ:** `{"funding_id":"fnd_01","month":"2026-12","source_type":"SALARY","label":"Lương (ví dụ)","amount":20000000,"status":"ACTIVE"}`

### 9.6. BudgetLines
- **Mục đích:** Kế hoạch. **Khóa:** `budget_line_id`; duy nhất (`month`,`category_id`).

| Trường | Kiểu | Ràng buộc |
|---|---|---|
| budget_line_id | string | |
| month | month | |
| category_id | string | |
| planned_amount | int | ≥ 0 |
| group_snapshot | enum | chụp nhóm; tháng chưa đóng được đồng bộ khi đổi nhóm sau khi người dùng xác nhận |
| default_account_snapshot | string | tùy chọn |
| note | string | |

- **Quan hệ:** Categories, MonthPeriods. **Cập nhật:** khóa theo tháng. `carry_in`, `available` không lưu.
- **Ví dụ:** `{"budget_line_id":"bl_01","month":"2026-12","category_id":"cat_01","planned_amount":3000000,"group_snapshot":"VARIABLE"}`

### 9.7. CategoryActuals
- **Mục đích:** Số tổng thực tế. **Khóa:** `actual_id`; duy nhất (`month`,`category_id`).

| Trường | Kiểu | Ràng buộc |
|---|---|---|
| actual_id | string | |
| month | month | |
| category_id | string | nhóm `FIXED`/`VARIABLE`; nhóm quỹ chỉ dùng bản ghi này để xác nhận "đã chốt dòng tiền" (`input_mode = FROM_MOVEMENTS`) |
| input_mode | enum | `SPENT`,`REMAINING`,`FROM_MOVEMENTS` |
| input_value | int | `SPENT` ≥ 0; `REMAINING` được âm; trống khi `FROM_MOVEMENTS` |
| basis_available | int | khả dụng lúc nhập; bắt buộc với `REMAINING` |
| confidence | enum | `ESTIMATED`,`CONFIRMED` |
| review_flag | bool | `true` = `NEEDS_REVIEW` |
| entry_source | enum | `MANUAL`,`CONFIRM_FIXED` |
| status | enum | `ACTIVE`,`CLEARED` |
| note | string | |

- **Quan hệ:** BudgetLines. **Cập nhật:** upsert theo khóa duy nhất; giá trị cũ vào AuditLog; `CLEARED` = quay về `NOT_UPDATED`.
- **Ví dụ:** `{"actual_id":"act_01","month":"2026-11","category_id":"cat_01","input_mode":"REMAINING","input_value":450000,"basis_available":3000000,"confidence":"CONFIRMED","status":"ACTIVE"}`

### 9.8. Adjustments
- **Mục đích:** Ngoại lệ. **Khóa:** `adjustment_id`.

| Trường | Kiểu | Ràng buộc |
|---|---|---|
| adjustment_id | string | |
| month | month | |
| type | enum | `ADD`,`RECLASS` |
| from_category_id | string | bắt buộc với `RECLASS`; trống với `ADD` |
| to_category_id | string | bắt buộc; khác `from`; nhóm chi |
| amount | int | `RECLASS` > 0; `ADD` khác 0 |
| account_id | string | tùy chọn |
| reason | string | bắt buộc |
| status | enum | `ACTIVE`,`VOIDED` |

- **Quan hệ:** Categories, Accounts. **Cập nhật:** sửa = void + tạo mới. Danh mục đích chưa có `CategoryActuals` thì vẫn là `NOT_UPDATED` và điều chỉnh hiện là "chờ số gốc"; người dùng phải nhập số gốc (có thể bằng 0).
- **Ví dụ:** `{"adjustment_id":"adj_01","month":"2026-11","type":"RECLASS","from_category_id":"cat_02","to_category_id":"cat_03","amount":800000,"account_id":"acc_01","reason":"Mua điện máy (ví dụ)","status":"ACTIVE"}`

### 9.9. MonthClosings
- **Mục đích:** Lần đóng sổ. **Khóa:** `closing_id`.

| Trường | Kiểu | Ràng buộc |
|---|---|---|
| closing_id | string | |
| month | month | |
| state | enum | `PENDING`,`COMMITTED`,`VOIDED`; tối đa một `COMMITTED` mỗi tháng |
| summary_json | json | ảnh chụp số tại lúc đóng (để đối chứng, không dùng làm nguồn tính) |
| skipped_balance_accounts | json | tài khoản được bỏ qua snapshot |
| closed_at | datetime | |
| reopened_at | datetime | |
| reopen_reason | string | bắt buộc khi `VOIDED` do mở lại |
| request_id | string | duy nhất |

- **Quan hệ:** MonthPeriods, AllocationDecisions. **Cập nhật:** chỉ thêm và đổi `state`.
- **Ví dụ:** `{"closing_id":"cls_01","month":"2026-11","state":"COMMITTED","closed_at":"2026-11-30T21:00:00+07:00","request_id":"req_01"}`

### 9.10. AllocationDecisions
- **Mục đích:** Quyết định số dư. **Khóa:** `decision_id`.

| Trường | Kiểu | Ràng buộc |
|---|---|---|
| decision_id | string | |
| closing_id | string | |
| source_month | month | |
| target_month | month | = `source_month` + 1 |
| line_type | enum | `CATEGORY`,`UNALLOCATED` |
| source_category_id | string | bắt buộc với `CATEGORY` |
| destination | enum | `SAME_CATEGORY`,`POOL`,`SAVINGS`,`RESERVE`,`DEFICIT_CARRY` |
| target_category_id | string | với `SAME_CATEGORY`, `DEFICIT_CARRY` |
| target_fund_id | string | với `SAVINGS`, quỹ loại `SAVINGS` |
| amount | int | > 0 (dấu do `destination` quyết định) |
| transfer_status | enum | `SAVINGS`: `PENDING_TRANSFER`,`COMPLETED`; khác: trống |
| status | enum | `ACTIVE`,`VOIDED` |

- **Quan hệ:** MonthClosings, Movements. **Cập nhật:** bất biến trừ `transfer_status`, `status`. Chỉ có hiệu lực khi `status = ACTIVE` **và** closing `COMMITTED`.
- **Ví dụ:** `{"decision_id":"dec_01","closing_id":"cls_01","source_month":"2026-11","target_month":"2026-12","line_type":"CATEGORY","source_category_id":"cat_01","destination":"SAVINGS","target_fund_id":"fd_01","amount":150000,"transfer_status":"PENDING_TRANSFER","status":"ACTIVE"}`

### 9.11. CardStatements
- **Mục đích:** Kỳ sao kê. **Khóa:** `statement_id`; duy nhất (`card_account_id`,`statement_month`).

| Trường | Kiểu | Ràng buộc |
|---|---|---|
| statement_id | string | |
| card_account_id | string | loại `CREDIT_CARD` |
| statement_month | month | = tháng của `closing_date`; cũng là tháng ngân sách của khoản chi (BR-008) |
| period_start | date | = ngày sau `closing_date` kỳ trước (cảnh báo nếu khác) |
| closing_date | date | > `period_start` |
| due_date | date | ≥ `closing_date` |
| opening_balance | int | được âm |
| charges | int | ≥ 0 |
| fees_interest | int | ≥ 0 |
| refunds | int | ≥ 0 |
| adjustment | int | khác 0 cần `adjustment_reason` |
| adjustment_reason | string | |
| reported_closing_balance | int | số in trên sao kê |
| note | string | |

- **Quan hệ:** Accounts. **Cập nhật:** `paid`, `closing_balance`, `due`, trạng thái là dẫn xuất. Sửa bản ghi đã có ở tháng đóng cần lý do.
- **Ví dụ:** `{"statement_id":"stm_01","card_account_id":"acc_01","statement_month":"2026-11","period_start":"2026-10-21","closing_date":"2026-11-20","due_date":"2026-12-05","opening_balance":0,"charges":2000000,"fees_interest":0,"refunds":0,"adjustment":0,"reported_closing_balance":2000000}`

### 9.12. BalanceSnapshots
- **Mục đích:** Tiền thật cuối tháng và nợ thẻ chưa lên sao kê. **Khóa:** `balance_id`; duy nhất (`account_id`,`month`).

| Trường | Kiểu | Ràng buộc |
|---|---|---|
| balance_id | string | |
| account_id | string | |
| month | month | |
| as_of_date | date | mặc định ngày cuối tháng |
| balance | int | tài khoản tiền: số dư (âm cần xác nhận); thẻ: trống |
| unbilled_amount | int | chỉ thẻ, ≥ 0: đã quẹt sau ngày chốt đến `as_of_date`, trừ hoàn tiền |
| status | enum | `ENTERED`,`RECONCILED` |
| note | string | |

- **Quan hệ:** Accounts. **Cập nhật:** `RECONCILED` khi đóng sổ; mở lại trả về `ENTERED`.
- **Ví dụ:** `{"balance_id":"bal_01","account_id":"acc_02","month":"2026-11","as_of_date":"2026-11-30","balance":0,"status":"ENTERED"}`

### 9.13. Funds
- **Mục đích:** Quỹ tiết kiệm và đầu tư. **Khóa:** `fund_id`.

| Trường | Kiểu | Ràng buộc |
|---|---|---|
| fund_id | string | |
| fund_type | enum | `SAVINGS`,`INVESTMENT`; bất biến |
| name | string | |
| manager | string | đơn vị giữ/quản lý quỹ |
| purpose | string | |
| opening_date | date | mốc bắt đầu theo dõi |
| opening_value | int | ≥ 0 |
| opening_cost_basis | int | chỉ đầu tư; trống = không biết |
| status | enum | `ACTIVE`,`INACTIVE`; chỉ `INACTIVE` khi giá trị bằng 0, nếu không thì cảnh báo và vẫn tính vào tài sản |
| sort_order | int | |

- **Quan hệ:** FundSnapshots, Movements, Categories. **Cập nhật:** sửa số mở đầu sau khi có snapshot cần lý do.
- **Ví dụ:** `{"fund_id":"fd_02","fund_type":"INVESTMENT","name":"Quỹ B (ví dụ)","manager":"Đơn vị X","opening_date":"2026-10-31","opening_value":10000000,"opening_cost_basis":null,"status":"ACTIVE"}`

### 9.14. FundSnapshots
- **Mục đích:** Số chốt kỳ. **Khóa:** `snapshot_id`; duy nhất (`fund_id`,`report_month`) khi `ACTIVE`.

| Trường | Kiểu | Ràng buộc |
|---|---|---|
| snapshot_id | string | |
| fund_id | string | |
| report_month | month | |
| as_of_date | date | ≤ ngày nhập; tăng dần theo `report_month` |
| entered_at | datetime | máy chủ ghi |
| reported_value | int | ≥ 0 |
| interest_amount | int | chỉ tiết kiệm, ≥ 0 |
| adjustment | int | chỉ tiết kiệm; khác 0 cần lý do |
| adjustment_reason | string | |
| status | enum | `ACTIVE`,`SUPERSEDED` |

- **Quan hệ:** Funds. **Cập nhật:** sửa = tạo bản mới, bản cũ `SUPERSEDED`. "Chờ cập nhật" = không có bản `ACTIVE` cho tháng đã qua.
- **Ví dụ:** `{"snapshot_id":"snp_01","fund_id":"fd_02","report_month":"2026-11","as_of_date":"2026-11-30","entered_at":"2026-12-06T09:00:00+07:00","reported_value":11500000,"status":"ACTIVE"}`

### 9.15. Movements (FinancialMovements)
- **Mục đích:** Một nguồn duy nhất cho dòng tiền không phải chi tiêu. **Khóa:** `movement_id`.

| Trường | Kiểu | Ràng buộc |
|---|---|---|
| movement_id | string | |
| type | enum | `CARD_PAYMENT`,`FUND_DEPOSIT`,`FUND_WITHDRAW`,`FUND_TRANSFER`,`INTERNAL_TRANSFER` |
| amount | int | > 0 |
| effective_date | date | ngày tiền có hiệu lực ở đích (trả thẻ: ngày trả; quỹ: ngày quỹ ghi nhận) |
| date_precision | enum | `DAY`,`MONTH` (số gộp cả tháng; `effective_date` đặt ngày cuối tháng) |
| budget_month | month | tháng ngân sách chịu khoản này; với `CARD_PAYMENT` là tháng của ngày trả và chỉ để lọc |
| from_account_id / from_fund_id | string | đúng loại theo `type` |
| to_account_id / to_fund_id | string | đúng loại theo `type` |
| category_id | string | với `FUND_DEPOSIT`/`FUND_WITHDRAW` thuộc kế hoạch; trống nếu ngoài kế hoạch |
| source_decision_id | string | duy nhất trong bản `ACTIVE`; khi có thì `category_id` trống |
| note | string | |
| status | enum | `ACTIVE`,`VOIDED` |

| type | from | to |
|---|---|---|
| CARD_PAYMENT | tài khoản tiền | thẻ |
| FUND_DEPOSIT | tài khoản tiền | quỹ |
| FUND_WITHDRAW | quỹ | tài khoản tiền |
| FUND_TRANSFER | quỹ | quỹ |
| INTERNAL_TRANSFER | tài khoản tiền | tài khoản tiền |

- **Quan hệ:** Accounts, Funds, Categories, AllocationDecisions; `FundingSources.movement_id` trỏ tới.
- **Cập nhật:** không xóa; sửa = void + tạo mới. Ngoại lệ duy nhất: khi đóng lại tháng, `source_decision_id` được chuyển sang quyết định thay thế (cùng quỹ, cùng số tiền, có audit). Khóa theo `budget_month`, trừ `CARD_PAYMENT` và movement xác nhận quyết định (BR-020). Số dư tài khoản **không** được tự cộng trừ từ movements.
- **Ví dụ:** `{"movement_id":"mov_01","type":"CARD_PAYMENT","amount":2000000,"effective_date":"2026-12-04","date_precision":"DAY","budget_month":"2026-12","from_account_id":"acc_02","to_account_id":"acc_01","status":"ACTIVE"}`

### 9.16. AuditLog
- **Mục đích:** Lịch sử thay đổi và chống gửi lặp. **Khóa:** `audit_id`.

| Trường | Kiểu | Ràng buộc |
|---|---|---|
| audit_id | string | |
| at | datetime | |
| action | string | |
| entity | string | |
| entity_id | string | |
| before_json / after_json | json | chỉ trường thay đổi; không token, không email |
| reason | string | |
| request_id | string | |
| result_ref | string | ID kết quả để trả lại khi gửi lặp |

- **Quan hệ:** logic tới mọi thực thể. **Cập nhật:** chỉ thêm; app không có chức năng sửa/xóa. Sheet này chứa số tiền nên được bảo vệ như dữ liệu gốc.
- **Ví dụ:** `{"audit_id":"aud_01","action":"actual.save","entity":"CategoryActuals","entity_id":"act_01","before_json":null,"after_json":{"input_value":450000},"request_id":"req_02"}`

## 10. Data Flow

### 10.1. Ghi dữ liệu
```mermaid
sequenceDiagram
  participant W as Web
  participant A as Apps Script
  participant S as Sheets
  W->>A: POST action + session + requestId + version
  A->>A: kiểm tra phiên và dữ liệu
  A->>A: LockService.getScriptLock()
  A->>S: requestId đã xử lý?
  A->>S: kiểm tra khóa tháng và version
  A->>S: ghi dữ liệu (batch) + AuditLog
  A->>S: SpreadsheetApp.flush()
  A-->>W: kết quả đã tính lại
```

### 10.2. Đóng sổ an toàn khi không có transaction
1. Lấy khóa; tính lại mọi số ở máy chủ; kiểm tra BR-012, BR-014.
2. So `previewHash` từ bước xem trước; khác → `STALE_PREVIEW`.
3. Ghi `MonthClosings` trạng thái `PENDING`.
4. Ghi toàn bộ `AllocationDecisions` bằng một lệnh `setValues`.
5. Đánh dấu snapshot `RECONCILED`.
6. **Đổi closing thành `COMMITTED` và `MonthPeriods` thành `CLOSED`** (điểm xác nhận).
7. Chạy sao lưu; lỗi sao lưu không hủy đóng sổ nhưng phải cảnh báo.

Dữ liệu của closing `PENDING` bị mọi phép tính bỏ qua. Lần gọi sau phát hiện `PENDING` mồ côi thì đổi thành `VOIDED`. `checkIntegrity()` sửa trường hợp `COMMITTED` nhưng `MonthPeriods` chưa `CLOSED`.

### 10.3. Số dư cuối tháng

```mermaid
flowchart LR
  L{leftover} -->|dương| D[Người dùng chia]
  D --> SC[SAME_CATEGORY → carry_in M+1]
  D --> PO[POOL → nguồn tiền M+1]
  D --> SV[SAVINGS → chờ chuyển → Movement → Quỹ]
  D --> RS[RESERVE → giữ lại]
  L -->|âm| DF[DEFICIT_CARRY → trừ M+1]
  L -->|bằng 0| Z[không cần quyết định]
```

## 11. Business Logic Layer

Toàn bộ nằm trong `DomainCalc.gs`, nhận dữ liệu thuần và trả kết quả thuần. `null` nghĩa là chưa đủ dữ liệu và **không được ép thành 0**.

### 11.1. Ngân sách
```text
effective(d)         = d.status == ACTIVE và closing(d).state == COMMITTED
rollover_pool(N)     = Σ d.amount : effective, target_month=N, destination=POOL
carry_in(N,c)        = Σ amount(SAME_CATEGORY → c, N) − Σ amount(DEFICIT_CARRY → c, N)
funding_total(N)     = Σ FundingSources.amount(ACTIVE, N) + rollover_pool(N)
allocated_total(N)   = Σ planned_amount(N)
unallocated(N)       = funding_total(N) − allocated_total(N)
available(N,c)       = planned(N,c) + carry_in(N,c)

base_spent           = input_value                      nếu SPENT
                     = basis_available − input_value    nếu REMAINING
net_adj(c)           = Σ ADD→c + Σ RECLASS→c − Σ RECLASS←c
spent(N,c)           = null nếu không có actual ACTIVE; ngược lại base_spent + net_adj(c)
remaining(N,c)       = null nếu spent null; ngược lại available − spent

spent_confirmed      = Σ spent của dòng CONFIRMED (không review_flag)
spent_estimated      = Σ spent của dòng ESTIMATED
remaining_updated    = Σ remaining của dòng có spent
available_not_updated= Σ available của dòng chi chưa có spent
reserve_balance(N)   = Σ effective RESERVE có source_month < N
                       − Σ RESERVE_DRAW ACTIVE có month ≤ N
net_contribution(N,c)= Σ deposit − Σ withdraw của Movements ACTIVE có category_id=c, budget_month=N,
                       source_decision_id trống
```
`FUND_TRANSFER` không mang `category_id`.

Kiểm tra bất biến: `RESERVE_DRAW` không làm `reserve_balance` âm ở bất kỳ tháng nào.

**Ví dụ giả định:** planned 3.000.000, carry_in 0, nhập còn 450.000 → spent 2.550.000, remaining 450.000. Chia: 300.000 `SAME_CATEGORY` + 150.000 `SAVINGS`. Tháng sau planned 3.000.000 → available 3.300.000; quỹ chỉ tăng 150.000 sau khi xác nhận chuyển.

### 11.2. Thẻ tín dụng
```text
payments(card, a, b)  = Σ CARD_PAYMENT ACTIVE tới thẻ có effective_date trong [a, b]
closing_balance       = opening + charges + fees_interest − refunds + adjustment
                        − payments(period_start, closing_date)
check                 = reported_closing_balance − closing_balance      (phải = 0)
after_end             = closing_date kỳ kế tiếp nếu có, ngược lại hôm nay
paid_after            = payments(closing_date+1, after_end)
statement_due         = max(0, closing_balance − paid_after)
current_debt          = closing_balance(mới nhất) − payments(closing_date+1, hôm nay)
status                = PAID nếu due=0; OVERDUE nếu due>0 và hôm nay>due_date;
                        PARTIAL nếu paid_after>0; còn lại UNPAID
debt_month_end(M)     = closing_balance(sao kê tháng M) − payments(closing_date+1, cuối tháng M)
                        + unbilled_amount(M)
```
Khi đã có sao kê kỳ sau, trạng thái kỳ cũ hiển thị là "Đã chuyển sang kỳ sau" nếu còn dư (số dư đã nằm trong `opening_balance` kỳ sau), để không cộng nợ hai lần. Thiếu sao kê tháng M hoặc thiếu `unbilled_amount` → `debt_month_end = null`.

### 11.3. Quỹ
```text
flows(f, (t0, t1])   = Movements ACTIVE tới/từ quỹ f, kể cả FUND_TRANSFER và movement từ số dư
V0, t0               = snapshot ACTIVE liền trước; nếu chưa có thì opening_value, opening_date
C, W                 = tổng tiền vào, tổng tiền ra trong flows

Tiết kiệm:
expected             = V0 + C − W + interest + adjustment
difference           = reported_value − expected      (phải = 0 khi lưu)
change               = reported_value − V0

Đầu tư:
market_change        = V1 − V0 − C + W
net_invested         = opening_cost_basis + ΣC − ΣW (từ opening_date)   | null nếu không biết giá vốn
pnl                  = V1 − net_invested
pnl_since_tracking   = V1 − opening_value − ΣC + ΣW
R (Modified Dietz)   = (V1 − V0 − ΣF) / (V0 + Σ w_i F_i), w_i = (D − d_i) / D   → theo BR-026
```
Movement có `date_precision = MONTH` được tính vào snapshot nếu tháng của nó ≤ tháng của `as_of_date`; khi đó `R = null`.

**Ví dụ giả định:** V0 = 10.000.000, góp 2.000.000, V1 = 11.500.000 → giá trị tăng 1.500.000 nhưng `market_change = −500.000`.

### 11.4. Tài sản ròng
```text
net_worth(M) = Σ balance(tài khoản tiền) + Σ value(quỹ) − Σ debt_month_end(thẻ)
```
Trạng thái theo BR-027. Quỹ chưa có số kỳ M dùng số gần nhất, gắn "số kỳ cũ" và đặt `PROVISIONAL`; nếu từ mốc đó đã có dòng tiền vào/ra quỹ, cộng trừ dòng tiền đó vào giá trị tạm để tiền vừa rời tài khoản không biến mất khỏi tài sản. Thành phần `null` bị loại khỏi tổng, được liệt kê, trạng thái `INCOMPLETE`.

### 11.5. Ngày cuối tháng
`lastDay(y,m)` tính bằng lịch, xử lý năm nhuận. `clampDay(y,m,d) = min(d, lastDay)`. Chỉ thao tác trên chuỗi `YYYY-MM-DD`, định dạng bằng múi giờ `Asia/Ho_Chi_Minh` (đặt trong `appsscript.json`), không dùng nửa đêm UTC.

## 12. Authentication & Authorization

### 12.1. Triển khai web app
| Thiết lập | Giá trị | Ý nghĩa |
|---|---|---|
| `webapp.executeAs` | `USER_DEPLOYING` | Chạy bằng quyền chủ sở hữu |
| `webapp.access` | `ANYONE_ANONYMOUS` | Ai biết URL đều **gửi được request** |

Tham chiếu: https://developers.google.com/apps-script/manifest/web-app-api-executable

> **Phải hiểu rõ:** endpoint là công khai. Dữ liệu chỉ được bảo vệ bởi lớp kiểm tra trong code. Đây là cách đáp ứng yêu cầu "không công khai dữ liệu cho người ẩn danh": ẩn danh gọi được địa chỉ nhưng không nhận dữ liệu. Chế độ `MYSELF` được kỳ vọng không dùng được cho `fetch` từ GitHub Pages (`VERIFY` ở T-103). Không nạp dữ liệu thật trước khi qua checklist mục 13.3.

### 12.2. Luồng đăng nhập bằng mật khẩu (D-12, ADR-004)
```mermaid
sequenceDiagram
  participant W as Web
  participant A as Apps Script
  W->>A: auth.login {password}
  A->>A: kiểm tra khóa tạm (CacheService)
  A->>A: băm mật khẩu với salt, so với PASSWORD_HASH (không thoát sớm)
  A-->>W: session token (HMAC, có hạn) hoặc AUTH_DENIED
```

- **Lưu mật khẩu:** Script Properties chỉ giữ `PASSWORD_HASH`, `PASSWORD_SALT`, `PASSWORD_ITER`. Hàm băm: SHA-256 lặp nhiều vòng có salt bằng `Utilities` của Apps Script; số vòng `PROPOSED`, chốt ở T-104 sao cho một lần đăng nhập vẫn nhanh (`VERIFY`). Không lưu mật khẩu gốc ở đâu.
- **Đặt / đổi mật khẩu:** người dùng tự thêm Script Property tạm `NEW_PASSWORD` rồi chạy tay `setupPassword()`. Hàm kiểm tra độ dài tối thiểu (`PROPOSED`: 16 ký tự, khuyên cụm 4–5 từ), sinh salt mới, ghi bản băm, **xóa** `NEW_PASSWORD`, tăng `SESSION_EPOCH` (đăng xuất mọi phiên), không in giá trị ra log. Không gửi mật khẩu vào chat.
- **Chưa đặt mật khẩu** (`PASSWORD_HASH` trống): từ chối mọi đăng nhập (fail closed).
- **Giới hạn sai:** đếm lần sai bằng `CacheService`; sai 5 lần trong 15 phút thì khóa đăng nhập 15 phút (`PROPOSED`). Thông báo lỗi chung, không nói còn bao nhiêu lần. Rủi ro được chấp nhận: người lạ đoán sai liên tục có thể làm chủ sở hữu tạm thời không đăng nhập được.
- **Phiên:** `base64url(payload).base64url(HMAC_SHA256(payload, SESSION_SECRET))`, payload `{iat, exp, epoch, jti}`. Hạn 8 giờ (A-06, APPROVED).
- **Thu hồi tất cả:** tăng `SESSION_EPOCH`.
- Mỗi request kiểm tra chữ ký, hạn, `epoch`. So sánh chữ ký và bản băm không thoát sớm.
- **Trình duyệt:** không lưu mật khẩu; token phiên chỉ ở `sessionStorage` (mục 6). Ô mật khẩu dùng `type="password"`.
- **Hạn chế đã biết:** không có xác minh 2 bước cho app; độ an toàn phụ thuộc độ dài mật khẩu và giới hạn sai. Xác minh 2 bước vẫn bắt buộc cho tài khoản Google sở hữu Sheet và tài khoản GitHub.

Lưu ý CSRF: app không dùng cookie; token phiên nằm trong body.

### 12.3. Phân quyền
Một vai trò duy nhất `OWNER`. Không phiên hợp lệ → chỉ trả mã lỗi chung.

## 13. Security Architecture

### 13.1. Bí mật và cấu hình

| Tên | Nơi lưu | Bí mật? |
|---|---|---|
| `SESSION_SECRET` | Script Properties | **Có** |
| `PASSWORD_HASH`, `PASSWORD_SALT` | Script Properties | **Có** |
| `NEW_PASSWORD` | Script Properties, chỉ tạm thời trước khi chạy `setupPassword()` | **Có**; phải bị xóa ngay sau đó |
| `PASSWORD_ITER`, `SPREADSHEET_ID`, `BACKUP_FOLDER_ID`, `SESSION_EPOCH` | Script Properties | Giữ kín |
| `API_URL` | `web/config.js` | Không; coi như ai cũng biết |

Không có OAuth client hay client secret trong dự án này.

### 13.2. Mối đe dọa

| Mối đe dọa | Biện pháp |
|---|---|
| Gọi API trái phép | Kiểm tra phiên ở mọi action; mặc định từ chối |
| Đoán mật khẩu | Cụm mật khẩu dài, bản băm có salt, khóa tạm khi sai nhiều lần |
| Spam endpoint làm cạn quota | Từ chối sớm, kiểm tra kích thước body, đếm lỗi đăng nhập bằng CacheService và khóa tạm (mục 12.2); không băm mật khẩu nếu body sai định dạng hoặc quá dài. Rủi ro còn lại được chấp nhận: bộ đếm toàn cục có thể chặn cả chủ sở hữu tạm thời |
| XSS lấy token | CSP, `textContent`, không script lạ, thư viện chép cố định |
| Formula injection | Mục 8.1 |
| Lộ dữ liệu qua repo | Repo `monthly-finance` là **Public**: ai cũng đọc được code, tài liệu và toàn bộ lịch sử. Không commit bí mật, dữ liệu, xuất, ảnh chụp có số thật, `.clasprc.json`; `.gitignore`; rà trước khi push. Pages chỉ publish `web/` |
| Lộ qua log | Không log body, token, email, số tiền |
| Chia sẻ nhầm Sheet | Sheet và thư mục backup để Restricted; checklist kiểm tra |
| Mất tài khoản Google/GitHub | Bật xác minh 2 bước; giữ bản xuất ngoại tuyến |
| Tên miền dùng chung | Các site `<user>.github.io/*` cùng origin; **không** host site khác không tin cậy trên cùng tài khoản GitHub |

Kiểm tra header `Origin` không được dùng làm biện pháp bảo mật.

### 13.3. Checklist trước khi nhập dữ liệu thật
- [ ] POST không có phiên, phiên giả, phiên hết hạn, phiên sai `epoch`: đều bị từ chối.
- [ ] Mật khẩu sai bị từ chối; sai liên tiếp bị khóa tạm; khi chưa đặt mật khẩu thì mọi đăng nhập bị từ chối.
- [ ] `NEW_PASSWORD` không còn trong Script Properties; log không chứa mật khẩu.
- [ ] `doGet` không trả dữ liệu.
- [ ] Sheet và thư mục backup: Restricted.
- [ ] Quét repo và toàn bộ lịch sử git (cả email tác giả commit): không có bí mật hay dữ liệu.
- [ ] Nhập chuỗi `=1+1` được lưu thành văn bản.
- [ ] Nhập `<img src=x onerror=alert(1)>` hiển thị thành chữ.
- [ ] Xác minh 2 bước đã bật.
- [ ] Khôi phục thử thành công.
- [ ] Người dùng xác nhận bằng văn bản trong PROGRESS.md.

## 14. Error Handling

| Mã | Ý nghĩa | UI |
|---|---|---|
| `AUTH_REQUIRED` / `AUTH_DENIED` | Chưa đăng nhập / không được phép | Về màn đăng nhập |
| `VALIDATION_ERROR` | Dữ liệu sai (kèm `fields`) | Báo tại trường |
| `MONTH_LOCKED` | Tháng đã đóng | Gợi ý mở lại |
| `VERSION_CONFLICT` | Dữ liệu đã đổi ở nơi khác | Tải lại, giữ nội dung đang gõ |
| `STALE_PREVIEW` | Số đã đổi sau khi xem trước | Xem trước lại |
| `BUSY` | Không lấy được khóa | Cho thử lại cùng `requestId` |
| `INTEGRITY_ERROR` | Dữ liệu vi phạm bất biến | Chặn ghi liên quan, hướng dẫn kiểm tra |
| `INTERNAL` | Lỗi khác | Thông báo chung kèm mã tham chiếu |

- Không trả stack trace. Không tự động thử lại lệnh ghi bằng `requestId` mới.
- Mất mạng khi đang ghi: gửi lại **cùng** `requestId`.

## 15. Backup & Recovery

| Loại | Khi nào | Giữ (`PROPOSED`) |
|---|---|---|
| Copy Spreadsheet vào thư mục backup | Hằng tuần (trigger) và sau mỗi đóng sổ | 12 bản gần nhất + bản cuối mỗi năm |
| Xuất JSON đầy đủ | Người dùng bấm | Người dùng tự giữ ngoài Google ít nhất mỗi tháng |
| Trước migration | Bắt buộc | Đến khi xác nhận ổn |

Bản sao cùng tài khoản Google **không** bảo vệ khi mất tài khoản, nên cần bản xuất ngoại tuyến. File xuất chứa dữ liệu tài chính, không đưa vào repo. Xóa bản backup cũ theo chính sách giữ chỉ được bật sau khi người dùng duyệt chính sách (chuyển vào Thùng rác, không xóa vĩnh viễn).

**Khôi phục:** (1) ngừng ghi; (2) giữ nguyên Sheet lỗi; (3) tạo **bản sao mới** từ bản backup; (4) chạy `checkIntegrity()`; (5) đổi `SPREADSHEET_ID`; (6) đối chiếu tổng tháng gần nhất; (7) ghi PROGRESS.md. Không bao giờ ghi đè Sheet cũ.

## 16. Deployment Strategy

| Môi trường | Frontend | Backend | Dữ liệu |
|---|---|---|---|
| DEV | `localhost` | Apps Script DEV | Sheet DEV, **chỉ dữ liệu giả** |
| PROD | GitHub Pages | Apps Script PROD | Sheet PROD |

- Một repo **Public** `monthly-finance` (D-15). Workflow `.github/workflows/pages.yml` chạy khi `main` đổi trong `web/` (hoặc bấm tay): chép `web/` vào gói publish (bỏ `.gitkeep`, thêm `.nojekyll`) rồi deploy bằng các action chính thức của GitHub (`actions/checkout`, `configure-pages`, `upload-pages-artifact`, `deploy-pages`, giấy phép MIT), cố định theo mã commit. Nguồn Pages trong Settings: **GitHub Actions**.
- Apps Script quản lý nguồn trong `apps-script/`, đẩy bằng `clasp` (hoặc dán tay). `.clasp.json` của từng môi trường không commit.
- Cập nhật PROD: tạo phiên bản mới trên **deployment hiện có** để URL `/exec` không đổi.
- URL `/dev` chỉ dành cho người có quyền sửa script.
- Rollback: backend chọn lại phiên bản trước; frontend revert commit.
- Thứ tự phát hành: backup → migration tương thích ngược → backend → frontend → smoke test.
- API trả `apiVersion`; frontend báo "cần tải lại" khi lệch.
- Git: nhánh `main` + nhánh theo task `task/T-xxx`; commit ghi mã task.
- Hướng dẫn từng bước: [SETUP_GUIDE.md](SETUP_GUIDE.md).

## 17. Folder Structure

```text
monthly-finance/              # repo Public (D-15)
├─ PRD.md  ARCHITECTURE.md  DESIGN.md  RULES.md  TASKS.md  PROGRESS.md  SETUP_GUIDE.md
├─ .gitignore
├─ .github/workflows/pages.yml
├─ web/
│  ├─ index.html
│  ├─ config.js                 # API_URL (không bí mật)
│  ├─ css/        tokens.css  base.css  components.css
│  ├─ js/         app.js  router.js  api.js  auth.js  state.js  format.js
│  │  ├─ components/
│  │  └─ pages/
│  └─ vendor/
├─ apps-script/                 # Apps Script không có thư mục thật: giữ file phẳng
│  ├─ appsscript.json
│  └─ *.gs                      # theo bảng mục 7
└─ tests/                       # chạy DomainCalc bằng Node; fixture giả
```


`DomainCalc.gs` viết bằng JavaScript thuần, cuối file có xuất có điều kiện (`if (typeof module !== 'undefined')`) để Node kiểm thử được. Không dùng `import/export` trong file `.gs`.

## 18. Performance Considerations

- Đọc cả vùng dữ liệu bằng một `getValues()`, ghi bằng `setValues()`; không đọc ghi từng ô trong vòng lặp.
- `app.bootstrap` và `month.get` trả gói dữ liệu gộp.
- Cache trong phạm vi request; chỉ cache liên request cho dữ liệu cấu hình và phải xóa khi ghi.
- Ước tính quy mô: vài chục dòng mỗi tháng mỗi sheet; AuditLog lớn nhanh nhất → khi quá lớn thì lưu trữ theo năm (cần duyệt).
- UI hiện skeleton, khóa nút khi đang gửi.
- Đo ở T-1102 trước khi kết luận đạt NFR-04.

## 19. Architecture Decision Records

| ADR | Quyết định | Trạng thái | Hệ quả |
|---|---|---|---|
| ADR-001 | Frontend GitHub Pages | APPROVED | Repo public; cần API riêng |
| ADR-002 | Apps Script + Sheets | APPROVED | Giữ `Repository` tách biệt để có thể đổi database |
| ADR-003 | Web app `ANYONE_ANONYMOUS` + xác thực tự viết | APPROVED 30/11/2026 | Bắt buộc checklist 13.3 |
| ADR-004 | Mật khẩu riêng (bản băm có salt, khóa tạm khi sai) + phiên HMAC; **thay** bản cũ "`tokeninfo` lúc đăng nhập" | APPROVED 30/11/2026 (D-12) | Không phụ thuộc Google Identity/`tokeninfo`; không có xác minh 2 bước cho app |
| ADR-005 | Vanilla JS, không build | APPROVED 30/11/2026 | Ít công cụ, cần kỷ luật module |
| ADR-006 | Số dẫn xuất không lưu | APPROVED 30/11/2026 | Tránh lệch dữ liệu, tính nhiều hơn |
| ADR-007 | Quỹ không nằm trong Accounts | APPROVED 30/11/2026 | Tránh cộng đôi tài sản |
| ADR-008 | Gộp thực thể quỹ, thanh toán thẻ vào Movements | APPROVED 30/11/2026 | 16 sheet |
| ADR-009 | Đóng sổ hai pha bằng `COMMITTED` | APPROVED 30/11/2026 | Chịu được ghi dở |
| ADR-010 | Tách `budget_month` khỏi `effective_date` | APPROVED 30/11/2026 | Báo cáo ngân sách và hiệu suất quỹ dùng mốc khác nhau |
| ADR-011 | Hai repo: `monthly-finance` Private (tài liệu + code) và repo Public chỉ chứa `web/` | **SUPERSEDED** 30/11/2026 bởi D-15 (chưa từng triển khai) | Thay bằng một repo Public, Pages chỉ publish `web/` |

Đổi ADR `APPROVED` phải được người dùng xác nhận trước.

## 20. Technical Risks

| Mã | Rủi ro | Mức | Giảm thiểu |
|---|---|---|---|
| R-01 | CORS/chuyển hướng không hoạt động như dự kiến | Cao | T-103 làm đầu tiên |
| R-02 | Lỗi xác thực làm lộ dữ liệu | Cao | Mặc định từ chối, test âm tính, checklist |
| R-03 | Ghi dở trong Sheets | Trung bình | Khóa, batch, hai pha, `checkIntegrity()` |
| R-04 | Sửa tay Sheet làm hỏng dữ liệu | Trung bình | Bảo vệ sheet, kiểm tra toàn vẹn |
| R-05 | API chậm | Trung bình | Gộp request, đo sớm |
| R-06 | Mật khẩu bị đoán hoặc lộ; khóa tạm chặn nhầm chủ sở hữu | Trung bình | Cụm mật khẩu dài, bản băm có salt, khóa tạm, đổi bằng `setupPassword()` và tăng `SESSION_EPOCH` |
| R-07 | Google/GitHub đổi quota, chính sách | Trung bình | Rà hằng năm, xuất JSON, tách Repository |
| R-08 | Trình duyệt chặn gọi API (CORS, chuyển hướng, in-app browser) | Trung bình | T-103; test Safari và Chrome di động |
| R-10 | Repo Public lệch bản với `web/` trong repo private | Không còn (D-15: một repo) | — |
| R-09 | AI sửa nhầm công thức | Cao | Test tự động cho DomainCalc, RULES.md |
