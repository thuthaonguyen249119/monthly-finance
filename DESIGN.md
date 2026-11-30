# DESIGN.md — Personal Finance Hub

Phiên bản 0.1 · 30/11/2026

**Trạng thái duyệt**

| Nội dung | Trạng thái |
|---|---|
| Hướng màu theo bảng màu website Amazon (tông than xanh đậm + cam) | **APPROVED** (D-09) |
| Mọi mã hex, font, icon, kích thước, tên app | **PROPOSED** (OQ-06) |

Khi người dùng duyệt một token: đổi cột trạng thái, ghi ngày, ghi vào PROGRESS.md.

Chỉ mượn **bảng màu**. KHÔNG dùng logo, mũi tên cười, tên thương hiệu, font độc quyền hay sao chép bố cục trang Amazon. `#232F3E` và `#FF9900` được nhiều trang tổng hợp màu bên thứ ba ghi nhận (ví dụ https://colorfyi.com/brands/amazon/); đây không phải nguồn chính thức. `#131A22`, `#146EB4` cũng lấy từ nguồn bên thứ ba; các màu còn lại là đề xuất của dự án.

## 1. Design Vision
Bảng điều khiển tài chính rõ ràng: mở ra là biết còn bao nhiêu, cần làm gì tiếp, số nào chắc chắn và số nào chưa có.

## 2. Brand Personality (PROPOSED)

| Tính cách | Thể hiện | Tránh |
|---|---|---|
| Rõ ràng | Nhãn đủ, đơn vị đủ | Thuật ngữ mơ hồ |
| Điềm tĩnh | Cảnh báo có chừng mực | Nhấp nháy, giọng trách móc |
| Đáng tin | Luôn nói dữ liệu thiếu hay cũ | Làm đẹp số |
| Thực dụng | Ít bước | Trang trí thừa |

Giọng văn: tiếng Việt, ngắn, xưng "bạn". Ví dụ: "Ăn uống vượt 200.000 ₫. Khoản này sẽ trừ vào tháng 12."

| Cấu hình thương hiệu | Giá trị |
|---|---|
| App Name | Personal Finance Hub (PROPOSED) |
| Design Style | Modern financial dashboard, tối giản, phẳng (PROPOSED) |
| Logo | Chữ viết tên app, không biểu tượng riêng ở MVP (PROPOSED) |
| Chế độ | Chỉ sáng ở MVP (PROPOSED) |

## 3. Visual Direction
- Điều hướng nền than đậm, nội dung nền xám rất nhạt, thẻ trắng.
- Cam chỉ dành cho **hành động chính** và điểm đang chọn trên nền tối.
- Số là nhân vật chính: lớn, tabular, canh phải trong bảng.
- Không gradient, không glassmorphism, bóng rất nhẹ.
- Card và khoảng trắng thay cho lưới kiểu Excel; bảng chỉ dùng khi cần so cột.

### 3.1. Phân biệt bốn loại số

| Loại | Dấu hiệu (ngoài màu) | Màu nhấn |
|---|---|---|
| Ngân sách (kế hoạch) | Icon `target`, nhãn "Kế hoạch", thanh viền nét đứt | `--data-plan` |
| Chi tiêu (thực tế) | Icon `receipt`, nhãn trạng thái, thanh đặc | `--data-spend` |
| Số dư tiền thật | Icon `wallet`, nhãn "Số dư ngày dd/mm" | `--data-balance` |
| Đầu tư | Icon `trending-up`, nhãn "Chốt ngày dd/mm" | `--data-invest` |
| Tiết kiệm | Icon `piggy-bank` | `--data-savings` |

## 4. Color System

Tỷ lệ tương phản tính bằng công thức độ chói WCAG trên đúng các mã bên dưới (30/11/2026). Chưa kiểm trên giao diện thật.

### 4.1. Màu thương hiệu và nền

| Vai trò | Token | Hex | Dùng cho | Trạng thái |
|---|---|---|---|---|
| Primary | `--color-primary` | `#232F3E` | Sidebar, tiêu đề nhấn | PROPOSED |
| Primary strong | `--color-primary-strong` | `#131A22` | Top bar, hover | PROPOSED |
| Secondary | `--color-secondary` | `#146EB4` | Link, nút phụ, focus | PROPOSED |
| Accent | `--color-accent` | `#FF9900` | Nút chính, mục đang chọn | PROPOSED |
| Accent hover | `--color-accent-hover` | `#E88B00` | Hover nút chính | PROPOSED |
| Background | `--color-bg` | `#F2F3F3` | Nền trang | PROPOSED |
| Surface | `--color-surface` | `#FFFFFF` | Card, modal | PROPOSED |
| Border | `--color-border` | `#D5D9D9` | Viền trang trí | PROPOSED |
| Border control | `--color-border-control` | `#888C8C` | Viền ô nhập | PROPOSED |
| Text | `--color-text` | `#0F1111` | Chữ chính | PROPOSED |
| Text muted | `--color-text-muted` | `#565959` | Chữ phụ | PROPOSED |
| Text inverse | `--color-text-inverse` | `#FFFFFF` | Trên nền tối | PROPOSED |

### 4.2. Trạng thái

| Vai trò | Chữ | Nền | Tương phản chữ/nền | Trạng thái |
|---|---|---|---|---|
| Success | `#067D62` | `#E6F4F0` | 4.51 | PROPOSED |
| Warning | `#7A4F00` | `#FFF4D6` | 6.51 | PROPOSED |
| Error | `#B12704` | `#FCEBE7` | 5.75 | PROPOSED |
| Info | `#146EB4` | `#FFFFFF` | 5.36 | PROPOSED |
| Neutral (chưa cập nhật) | `#565959` | `#F2F3F3` | 6.36 | PROPOSED |

### 4.3. Cặp bắt buộc tuân thủ

| Cặp | Tỷ lệ | Kết luận |
|---|---|---|
| Chữ `#0F1111` trên cam `#FF9900` | 8.85 | Dùng cho nút chính |
| Cam trên trắng | 2.14 | **CẤM** dùng cam làm chữ, icon có nghĩa hay đường biểu đồ duy nhất trên nền sáng |
| Cam trên `#232F3E` | 6.34 | Được dùng cho mục đang chọn |
| Trắng trên `#232F3E` | 13.57 | Được |
| `#565959` trên trắng | 7.07 | Được |
| Viền ô nhập `#888C8C` trên trắng | 3.40 | Đạt mức 3:1 cho viền điều khiển |

Cam thương hiệu **không** mang nghĩa "cảnh báo". Cảnh báo dùng màu Warning kèm icon và chữ.

### 4.4. Quy ước ý nghĩa (thống nhất mọi module)
- Success: trong ngân sách, đã trả, đã đối soát, lãi.
- Warning: gần ngưỡng, sắp đến hạn, cần xem lại, số kỳ cũ.
- Error: vượt ngân sách, quá hạn, lỗi, lỗ.
- Neutral: chưa cập nhật, chờ cập nhật.
- Tiền góp, rút, chuyển, trả nợ: **trung tính**, không xanh/đỏ.
- Dư nợ thẻ bình thường: trung tính; chỉ đỏ khi quá hạn.

### 4.5. Chart Palette (PROPOSED)

| Token | Hex | Chuỗi mặc định |
|---|---|---|
| `--chart-1` | `#232F3E` | Đã chi / giá trị |
| `--chart-2` | `#146EB4` | So sánh / vốn góp |
| `--chart-3` | `#B86E00` | Đầu tư |
| `--chart-4` | `#007185` | Tiết kiệm |
| `--chart-5` | `#6B4C9A` | Chuỗi thứ 5 |
| `--chart-6` | `#8A8F94` | "Khác" |

Phải chạy kiểm tra phân biệt màu (gồm mù màu) ở T-303. Luôn kèm nhãn hoặc kiểu nét.

## 5. Typography (PROPOSED)

- Font: **Inter**, tự lưu trong `web/vendor/`, fallback `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`. Kiểm tra dấu tiếng Việt ở T-301.
- Số tiền: `font-variant-numeric: tabular-nums`.

| Style | Cỡ / dòng | Đậm | Dùng cho |
|---|---|---|---|
| display | 32/40 (mobile 28/36) | 700 | KPI chính |
| h1 | 24/32 | 700 | Tiêu đề trang |
| h2 | 18/28 | 600 | Tiêu đề khối |
| h3 | 16/24 | 600 | Tiêu đề card |
| body | 15/22 | 400 | Nội dung |
| small | 13/18 | 400 | Chú thích |
| label | 12/16 | 600 | Nhãn badge |

Ô nhập trên mobile dùng 16 px để tránh trình duyệt tự phóng to.

## 6. Design Tokens

Chuyển nguyên văn vào `web/css/tokens.css`. **Toàn bộ là PROPOSED.** Component chỉ dùng token, không viết hex hay px tùy ý (trừ 0 và 1px).

```css
:root {
  /* color */
  --color-primary:#232F3E; --color-primary-strong:#131A22;
  --color-secondary:#146EB4; --color-accent:#FF9900; --color-accent-hover:#E88B00;
  --color-bg:#F2F3F3; --color-surface:#FFFFFF;
  --color-border:#D5D9D9; --color-border-control:#888C8C;
  --color-text:#0F1111; --color-text-muted:#565959; --color-text-inverse:#FFFFFF;
  --color-success:#067D62; --color-success-bg:#E6F4F0;
  --color-warning:#7A4F00; --color-warning-bg:#FFF4D6;
  --color-error:#B12704; --color-error-bg:#FCEBE7;
  --color-neutral:#565959; --color-neutral-bg:#F2F3F3;
  --color-focus:#146EB4; --color-overlay:rgba(15,17,17,.5);
  /* data meaning */
  --data-plan:#565959; --data-spend:#232F3E; --data-balance:#146EB4;
  --data-invest:#B86E00; --data-savings:#007185;
  --chart-1:#232F3E; --chart-2:#146EB4; --chart-3:#B86E00;
  --chart-4:#007185; --chart-5:#6B4C9A; --chart-6:#8A8F94;
  /* type */
  --font-family:"Inter",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;
  --font-size-display:2rem; --font-size-h1:1.5rem; --font-size-h2:1.125rem;
  --font-size-h3:1rem; --font-size-body:.9375rem; --font-size-small:.8125rem;
  --font-size-label:.75rem; --font-size-input-mobile:1rem;
  --font-weight-regular:400; --font-weight-semibold:600; --font-weight-bold:700;
  /* space */
  --space-1:4px; --space-2:8px; --space-3:12px; --space-4:16px;
  --space-5:24px; --space-6:32px; --space-7:48px;
  /* shape */
  --radius-sm:4px; --radius-md:8px; --radius-lg:12px; --radius-pill:999px;
  --shadow-1:0 1px 2px rgba(15,17,17,.08);
  --shadow-2:0 8px 24px rgba(15,17,17,.16);
  /* layout */
  --sidebar-width:240px; --sidebar-width-collapsed:72px;
  --topbar-height:56px; --bottomnav-height:64px;
  --content-max:1200px; --touch-target:44px;
  /* motion */
  --duration-fast:120ms; --duration-base:200ms;
}
```

Icon: **Lucide**, nét 2px, cỡ 16/20/24 (PROPOSED). Một bộ icon duy nhất, không emoji trong số liệu.

## 7. Spacing & Grid

| Khoảng | Cột | Gutter | Lề trang |
|---|---|---|---|
| Mobile `<768` (thiết kế ở 375) | 4 | 12 | 16 |
| Tablet `768–1199` | 8 | 16 | 24 |
| Desktop `≥1200` (thiết kế ở 1440) | 12 | 24 | 32 |

Padding card 16 (mobile) / 24 (desktop). Khoảng cách giữa khối 24.

## 8. Component Library

| Component | Quy định sử dụng |
|---|---|
| **App Layout** | Khung duy nhất: navigation + top bar + vùng nội dung ≤ `--content-max`. Mọi trang dùng khung này, trừ đăng nhập |
| **Sidebar Navigation** | Desktop 240px; tablet thu 72px, có tooltip và `aria-label`. Mục chọn: vạch cam + chữ đậm |
| **Top Navigation** | Tiêu đề trang, Monthly Selector, trạng thái tháng, nút hành động chính (tối đa 1) |
| **KPI Card** | Nhãn → giá trị → trạng thái dữ liệu → so sánh. Tối đa 4 một hàng. Không có dữ liệu: chữ "Chưa cập nhật", không hiện "0 ₫" |
| **Budget Card** | Tên, nhóm, khả dụng, đã chi, còn lại, thanh tiến độ, badge, tài khoản mặc định, nút "Cập nhật". Có `carry_in` thì hiện "Kế hoạch X + chuyển sang Y" |
| **Progress Bar** | Luôn kèm số và %. Vượt 100%: thanh đầy, hoa văn sọc, chữ "Vượt X ₫". `ESTIMATED`: sọc nhạt + "Ước tính". `available ≤ 0`: không vẽ %, chỉ hiện chữ |
| **Data Table** | Chữ canh trái, số canh phải, có đơn vị ở tiêu đề hoặc ô; dòng tổng ghi rõ độ phủ; mobile thành danh sách card |
| **Monthly Selector** | Nút trước/sau + bảng chọn; hiện "Tháng 11/2026" và badge `Đang mở` / `Đã đóng` / `Mở lại`. Đổi tháng khi form còn dở phải hỏi |
| **Account Selector** | Nhóm "Tài khoản tiền" và "Thẻ"; ẩn tài khoản `HIDDEN`/`CLOSED` khi tạo mới, vẫn hiện tên trong lịch sử kèm "(đã ngừng)" |
| **Status Badge** | Icon + chữ, không chỉ màu (bảng 8.1) |
| **Charts** | Theo mục 12 |
| **Modal/Dialog** | Cho thao tác ngắn; có tiêu đề, nút đóng, giữ focus, Esc đóng. Mobile thành bottom sheet toàn chiều rộng |
| **Forms** | Theo mục 13 |
| **Toast** | Kết quả ngắn, tự ẩn 4 giây; lỗi không tự ẩn. Không dùng toast làm nơi duy nhất chứa thông tin quan trọng |
| **Empty State** | Nói vì sao trống + một hành động |
| **Loading State** | Skeleton theo hình dạng nội dung; nút đang gửi bị khóa và có chữ "Đang lưu…" |
| **Error State** | Việc gì lỗi, dữ liệu có được lưu không, nút thử lại, mã lỗi |
| **Confirmation Dialog** | Bắt buộc cho: đóng sổ, mở lại, void, ngừng dùng, ghi đè, khôi phục. Nêu tác động bằng số. Nút ghi đúng hành động ("Đóng sổ tháng 11"), không ghi "OK". Mở lại cần ô lý do và ô tích xác nhận |

### 8.1. Status Badges

| Mã | Chữ hiển thị | Màu | Icon |
|---|---|---|---|
| `NOT_UPDATED` | Chưa cập nhật | Neutral | `circle-dashed` |
| `ESTIMATED` | Ước tính | Warning | `circle-help` |
| `CONFIRMED` | Đã xác nhận | Success | `circle-check` |
| `RECONCILED` | Đã đối soát | Success | `shield-check` |
| `NEEDS_REVIEW` | Cần xem lại | Warning | `refresh-cw` |
| Gần ngưỡng | Gần hết | Warning | `alert-triangle` |
| Vượt | Vượt ngân sách | Error | `circle-alert` |
| `PENDING_TRANSFER` | Chờ chuyển tiền | Warning | `clock` |
| Quỹ thiếu số | Chờ cập nhật | Neutral | `clock` |
| `PROVISIONAL` | Tạm tính | Warning | `clock` |
| `INCOMPLETE` | Chưa đầy đủ | Neutral | `circle-dashed` |
| Thẻ | Chưa trả / Trả một phần / Đã trả / Quá hạn | Neutral / Warning / Success / Error | |

## 9. Navigation

| Mục | Route | Mobile |
|---|---|---|
| Tổng quan | `#/dashboard` | Bottom nav |
| Ngân sách | `#/budget` | Bottom nav |
| Đóng sổ | `#/closing` | Bottom nav |
| Tài khoản & Thẻ | `#/accounts` | Trong "Thêm" |
| Tiết kiệm | `#/savings` | Trong "Thêm" |
| Đầu tư | `#/investments` | Bottom nav |
| Báo cáo | `#/reports` | Trong "Thêm" |
| Cài đặt | `#/settings` | Trong "Thêm" |

Mobile: 5 mục ở bottom nav gồm "Thêm". Tháng đang chọn giữ nguyên khi chuyển trang. Số tiền không đưa vào URL.

## 10. Dashboard Layout

Thứ tự ưu tiên:
1. Việc cần làm (đóng sổ, thẻ sắp đến hạn, lệnh chờ chuyển, quỹ chờ cập nhật).
2. KPI hàng 1: Nguồn tiền · Ngân sách chi tiêu · Đã chi (xác nhận, kèm ước tính riêng) · Còn lại (phần đã cập nhật).
3. KPI hàng 2: Tiết kiệm trong tháng · Đầu tư thêm · Biến động đầu tư · Tài sản ròng.
4. Danh mục vượt ngân sách và gần hết.
5. Phân bổ ngân sách + danh mục lớn nhất; số và tổng khoản cố định.
6. Thẻ tín dụng: nợ và hạn.
7. So với tháng trước.

```text
Desktop (12 cột)                         Mobile (375)
[ Việc cần làm ·················· 12 ]   [Tháng ▾ ]
[KPI 3][KPI 3][KPI 3][KPI 3]             [Việc cần làm]
[KPI 3][KPI 3][KPI 3][KPI 3]             [KPI][KPI]
[ Vượt/gần hết 6 ][ Phân bổ 6 ]          [KPI][KPI]  (số dài → 1 cột)
[ Thẻ tín dụng 6 ][ So tháng trước 6 ]   [Vượt] [Phân bổ] [Thẻ] [So sánh]
```

## 11. Page Specifications

### 11.1. Dashboard Overview
| Hạng mục | Nội dung |
|---|---|
| Mục tiêu | Trả lời 14 câu hỏi (PRD 8.1) |
| Thành phần | Monthly Selector, danh sách việc cần làm, KPI, Budget Card rút gọn, biểu đồ thanh ngang, danh sách thẻ |
| Thứ tự | Mục 10 |
| Desktop / Mobile | 12 cột / xếp dọc, KPI 2 cột |
| Tương tác | Bấm KPI hoặc dòng để mở trang chi tiết đúng tháng |
| Dữ liệu vào | Chỉ đọc |
| Empty | Chưa có tháng: "Tạo ngân sách đầu tiên" |
| Loading | Skeleton KPI và danh sách |
| Error | Không hiện số cũ như số mới; nút tải lại |

### 11.2. Monthly Budget
| Hạng mục | Nội dung |
|---|---|
| Mục tiêu | Lập ngân sách và cập nhật số thực tế |
| Thành phần | Thanh nguồn tiền (tổng, đã phân bổ, chưa phân bổ), danh sách nguồn, tab 4 nhóm, Budget Card/bảng, dialog cập nhật, dialog điều chỉnh, nút sao chép |
| Thứ tự | Tóm tắt → nguồn → danh mục theo nhóm → điều chỉnh |
| Desktop / Mobile | Bảng sửa nhanh / card; thanh "Chưa phân bổ" dính trên cùng |
| Tương tác | Cập nhật: chọn "Đã chi" hoặc "Còn lại", xem trước kết quả, chọn Ước tính/Xác nhận. Nhóm quỹ: nút "Ghi tiền đã góp" tạo movement |
| Dữ liệu vào | Nguồn, kế hoạch, số tổng, điều chỉnh |
| Nhắc thẻ | Nếu danh mục có thẻ mặc định: "Số từ thẻ lấy theo sao kê chốt trong tháng này (dd/mm–dd/mm)" |
| Empty | "Sao chép tháng trước" hoặc "Thêm thủ công" |
| Loading | Skeleton card |
| Error | Giữ giá trị đang gõ |

### 11.3. Accounts & Cards
| Hạng mục | Nội dung |
|---|---|
| Mục tiêu | Quản lý tài khoản, sao kê, trả nợ |
| Thành phần | Card tài khoản, card thẻ (hạn mức, nợ, hạn), bảng sao kê, form sao kê, form trả thẻ, liên kết chỉ đọc sang quỹ |
| Thứ tự | Thẻ cần trả → thẻ khác → tài khoản tiền → đã ngừng |
| Desktop / Mobile | Lưới 2–3 cột + bảng / card; sao kê dạng accordion |
| Tương tác | Thêm, sửa, ẩn, ngừng (xác nhận). Form trả thẻ ghi: "Trả nợ không tính thêm chi tiêu" |
| Dữ liệu vào | Thuộc tính tài khoản, sao kê, thanh toán |
| Hiển thị thẻ | Luôn ghi "Dư nợ theo sao kê dd/mm, chưa gồm khoản quẹt sau đó". Phần trăm hạn mức gắn nhãn tương tự |
| Empty | "Thêm tài khoản đầu tiên"; thẻ chưa có sao kê: "Chưa có sao kê" |
| Loading / Error | Skeleton / lỗi theo khối |

### 11.4. Monthly Closing
| Hạng mục | Nội dung |
|---|---|
| Mục tiêu | Đối soát, phân bổ, đóng sổ an toàn |
| Thành phần | Stepper 5 bước: (1) Sao kê và số chi (2) Điều chỉnh (3) Số dư tài khoản và khoản chưa sao kê (4) Phân bổ (5) Xem lại |
| Thứ tự | Đúng stepper; mỗi bước hiện số lỗi còn lại |
| Desktop / Mobile | Nội dung + bảng tóm tắt bên phải / một bước một màn, tóm tắt dính dưới |
| Tương tác | Bộ chia: nút "Tất cả → đích"; chia nhiều đích; ô "còn chưa chia" phải về 0. Dòng âm hiện sẵn "Trừ vào tháng sau" (không sửa được). Xem trước ghi: chuyển sang tháng sau, vào quỹ chung, chờ chuyển tiết kiệm, giữ lại, bị trừ |
| Đối chiếu | Khối "Tham khảo: tiền thật đã nhập so với số dư ngân sách" kèm giải thích không bắt buộc bằng nhau |
| Dữ liệu vào | Xác nhận, snapshot, quyết định |
| Sau đóng | Chỉ đọc, lịch sử quyết định, lệnh chờ chuyển, nút "Mở lại" kiểu phụ |
| Empty / Loading / Error | "Chưa có ngân sách để đóng" / khóa nút / giữ lựa chọn; `STALE_PREVIEW` yêu cầu xem lại |

### 11.5. Savings
| Hạng mục | Nội dung |
|---|---|
| Mục tiêu | Theo dõi tích lũy |
| Thành phần | KPI tổng, card quỹ, bảng tháng (đầu kỳ, gửi, rút, lãi, điều chỉnh, cuối kỳ, tăng giảm), lệnh chờ chuyển, biểu đồ cột |
| Thứ tự | Chờ chuyển → tổng → quỹ → lịch sử |
| Desktop / Mobile | Bảng đầy đủ / card theo tháng |
| Tương tác | Gửi, rút, chuyển quỹ, nhập số chốt, xác nhận chuyển. Gửi và rút không tô xanh/đỏ |
| Dữ liệu vào | Quỹ, movement, snapshot |
| Empty / Loading / Error | "Tạo quỹ tiết kiệm" / skeleton / theo khối |

### 11.6. Investments
| Hạng mục | Nội dung |
|---|---|
| Mục tiêu | Tách tiền góp khỏi biến động |
| Thành phần | KPI: Vốn góp ròng, Giá trị, Lãi/lỗ, Biến động do thị trường; bảng quỹ; biểu đồ hai đường (giá trị và vốn góp ròng); cầu nối đầu kỳ + góp − rút + thị trường = cuối kỳ |
| Thứ tự | Quỹ chờ cập nhật → KPI → so sánh → lịch sử |
| Desktop / Mobile | Bảng so sánh / card quỹ |
| Tương tác | Form số chốt: tháng báo cáo, ngày hiệu lực, giá trị; ngày nhập tự ghi và hiển thị |
| Hiển thị | % luôn kèm "Ước tính (Modified Dietz)"; không đủ dữ liệu: "Chưa đủ dữ liệu để tính %". So sánh quỹ ghi rõ mốc bắt đầu khác nhau |
| Empty / Loading / Error | "Thêm quỹ" / skeleton / theo khối |

### 11.7. Reports
| Hạng mục | Nội dung |
|---|---|
| Mục tiêu | Phân tích xu hướng |
| Thành phần | 7 tab theo FR-022, bộ lọc khoảng tháng |
| Thứ tự | Bộ lọc → tóm tắt → biểu đồ → bảng số → ghi chú phương pháp |
| Desktop / Mobile | Biểu đồ rộng + bảng / tab thành dropdown, bảng thành card |
| Tương tác | Chạm điểm dữ liệu xem số; chuyển biểu đồ/bảng |
| Dữ liệu vào | Bộ lọc |
| Ghi chú bắt buộc | Chi thẻ theo tháng chốt sao kê; số tổng hợp, không phải sổ giao dịch |
| Empty / Loading / Error | "Chưa đủ dữ liệu cho khoảng này" / skeleton / nút thử lại |

### 11.8. Settings
| Hạng mục | Nội dung |
|---|---|
| Mục tiêu | Cấu hình, danh mục, sao lưu, bảo mật |
| Thành phần | Chung, Danh mục (sắp xếp bằng nút lên/xuống và kéo thả), Sao lưu & xuất, Nhật ký, Phiên đăng nhập |
| Thứ tự | Như trên |
| Desktop / Mobile | Menu phụ bên trái / danh sách mục |
| Tương tác | Xác nhận cho ngừng danh mục, đăng xuất mọi phiên |
| Dữ liệu vào | Settings, danh mục |
| Empty / Loading / Error | Nhật ký trống: "Chưa có thay đổi" / skeleton / sao lưu lỗi hiện banner |

Màn đăng nhập: tên app, ô mật khẩu (có nhãn, `type="password"`, nút hiện/ẩn có `aria-label`), một nút chính "Đăng nhập", câu giải thích; lỗi chung khi bị từ chối hoặc bị khóa tạm ("Đăng nhập tạm bị khóa, thử lại sau ít phút"). Không có ô "ghi nhớ mật khẩu" (D-12).

## 12. Charts & Data Visualization

| Câu hỏi | Biểu đồ |
|---|---|
| Kế hoạch so thực tế | Thanh ngang ghép |
| Cơ cấu ngân sách | Thanh ngang xếp hạng (ưu tiên hơn donut) |
| Xu hướng chi | Cột theo tháng |
| Giá trị và vốn đầu tư | Hai đường, khác kiểu nét |
| Tiết kiệm | Cột hoặc đường |
| Tài sản ròng | Đường; điểm chưa đầy đủ là điểm rỗng |

- Trục cột bắt đầu từ 0. Không 3D, không hai trục tung khác đơn vị.
- Thiếu dữ liệu: **đứt đoạn**, không nối, không vẽ 0.
- Trục ghi đơn vị ("triệu ₫"); tooltip và bảng hiện số đầy đủ.
- `ESTIMATED` và `PROVISIONAL` dùng hoa văn hoặc nét đứt, có chú giải.
- Mỗi biểu đồ có bảng số tương đương.

## 13. Forms & Input Patterns

- Nhãn luôn hiện, không dùng placeholder làm nhãn.
- Ô tiền: `inputmode="numeric"`, tự chèn dấu chấm nghìn, hậu tố `₫`. Ô được phép âm có nút đổi dấu (bàn phím số di động có thể thiếu dấu trừ).
- Chấp nhận dán `3.000.000`; từ chối chuỗi không rõ như `3tr`, `1,5`.
- Ô trống khác `0`.
- Ngày hiển thị `dd/mm/yyyy`; dùng date picker.
- Báo lỗi ngay dưới ô, nói cách sửa.
- Xem trước kết quả tính trước khi lưu.
- Cảnh báo form số dư: "Không gộp tiền đã ghi trong quỹ tiết kiệm/đầu tư".
- Không có ô nào hỏi số thẻ, số tài khoản, mật khẩu.

**Định dạng:** `1.000.000 ₫`; số âm `−200.000 ₫` kèm nhãn ("Vượt"); biến động dương có `+`. Không dùng dấu ngoặc để chỉ số âm.

## 14. Interaction States

| Trạng thái | Quy định |
|---|---|
| Hover | Đổi nền nhẹ |
| Focus | Viền 2px `--color-focus`, offset 2px; trên nền tối dùng cam |
| Active | Đậm hơn |
| Disabled | Giảm nổi bật và có lý do bằng chữ (ví dụ "Tháng đã đóng") |
| Loading | Chặn bấm lặp |
| Success | Toast + cập nhật tại chỗ |
| Unsaved | Hỏi trước khi rời |
| Read-only | Banner "Tháng đã đóng" |

Không cập nhật lạc quan số tiền trước khi máy chủ xác nhận. Tôn trọng `prefers-reduced-motion`.

## 15. Responsive Rules

| Thành phần | 375 | 768 | 1440 |
|---|---|---|---|
| Navigation | Bottom nav | Sidebar thu gọn | Sidebar đầy đủ |
| KPI | 2 cột, 1 cột nếu số tràn | 2–4 cột | 4 cột |
| Budget | Card 1 cột | Card 2 cột | Bảng hoặc card 3 cột |
| Data Table | Danh sách card (nhãn: giá trị) | Ẩn cột phụ, mở rộng dòng | Đầy đủ |
| Modal | Bottom sheet | Giữa màn | Giữa màn |
| Biểu đồ | 1 cột, ít nhãn | 1–2 cột | 2 cột |

Không cuộn ngang toàn trang. Không cắt bớt số tiền bằng "…". Vùng chạm ≥ 44px. Chừa safe area dưới bottom nav.

## 16. Accessibility

Mục tiêu: WCAG 2.1 AA (PROPOSED).
- Tương phản chữ ≥ 4.5:1 (chữ lớn ≥ 3:1); thành phần điều khiển ≥ 3:1.
- Dùng được bằng bàn phím; thứ tự focus hợp lý.
- Không dựa vào màu: luôn có chữ hoặc icon.
- `aria-label` cho nút chỉ có icon; toast dùng vùng live.
- Biểu đồ có tóm tắt chữ và bảng số.
- Zoom 200% vẫn dùng được; `lang="vi"`.

## 17. UI Do & Don't

| Do | Don't |
|---|---|
| Ghi "Chưa cập nhật" | Hiện "0 ₫" khi chưa có dữ liệu |
| Tách Ước tính và Đã xác nhận | Cộng chung không nhãn |
| Gọi đúng "Trả nợ thẻ", "Chuyển tiền" | Gọi chung là "Chi" |
| Gọi "Giá trị tăng" và "Lãi do thị trường" riêng | Gọi mức tăng giá trị là lãi |
| Dùng lại component và token | Tạo style riêng từng trang |
| Một nút cam chính mỗi màn | Nhiều nút cam cạnh tranh |
| Ghi ngày của số liệu | Để người dùng đoán số cũ hay mới |

## 18. Design Acceptance Criteria

- DA-01: CSS component không có mã hex ngoài `tokens.css`.
- DA-02: 8 màn đúng ở 375, 768, 1440, không cuộn ngang trang.
- DA-03: Mỗi màn có empty, loading, error.
- DA-04: Xem ở chế độ thang xám vẫn phân biệt được trạng thái.
- DA-05: Kiểm tra tương phản đạt trên giao diện thật.
- DA-06: Không có chữ cam trên nền sáng.
- DA-07: Không dùng logo, tên hay tài sản thương hiệu Amazon.
- DA-08: Điều hướng bằng bàn phím được trên các luồng chính.
