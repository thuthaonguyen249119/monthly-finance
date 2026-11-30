# SETUP_GUIDE.md — Triển khai cơ sở dữ liệu và web app (phương án A1)

Dành cho người không chuyên lập trình. Phiên bản 0.2 · 30/11/2026 (cập nhật theo T-002: hai repo, đăng nhập bằng mật khẩu)

> **Lúc này chưa có source code.** Mỗi phần ghi rõ làm được khi nào. Tên menu của Google và GitHub có thể thay đổi, và các bước dưới đây **chưa được chạy thử** (`VERIFY`). Nếu màn hình khác, nhờ AI tra tài liệu mới rồi cập nhật file này.

**Không gửi vào chat:** `SESSION_SECRET`, mật khẩu đăng nhập app, mật khẩu Google, mã 2 bước, số thẻ, số tài khoản, dữ liệu tài chính thật.

## Bức tranh tổng thể

| Thành phần | Vai trò | Nằm ở đâu | Công khai? |
|---|---|---|---|
| Mã nguồn và tài liệu | Repo `monthly-finance` | GitHub | **Không** (Private) |
| Giao diện | Màn hình bạn bấm | GitHub Pages, từ repo Public riêng chỉ chứa `web/` | **Có** |
| API | Kiểm tra đăng nhập, tính toán | Apps Script | URL gọi được công khai, dữ liệu cần đăng nhập |
| Database | Lưu số liệu | Google Sheets | **Không** |
| Backup | Bản sao | Thư mục Drive | **Không** |

## Phần 0. Chuẩn bị (làm được ngay)
1. Tài khoản Google (`@gmail.com`). Khuyên dùng một tài khoản bạn kiểm soát lâu dài. **Bật xác minh 2 bước.**
2. Tài khoản GitHub. **Bật xác thực 2 bước.**
3. Repo chính `monthly-finance` (Private) đã có (D-10). Tên repo Public chứa giao diện chốt ở T-102 (OQ-09).
4. Không cần mua domain, không cần gắn thẻ thanh toán. Nếu một bước nào đòi thông tin thanh toán, **dừng lại**.

## Phần 1. Repo GitHub (task T-101)
1. Repo chính `monthly-finance` để **Private** (D-10). Kiểm tra: **Settings → General → Danger Zone** ghi repo đang Private (`VERIFY` tên menu).
2. Private chỉ là lớp bảo vệ thêm. Vẫn **không** đưa bí mật hay dữ liệu thật vào repo, vì lỡ đổi sang Public hoặc chia sẻ nhầm thì lộ cả lịch sử.
3. Kiểm tra `.gitignore` theo RULES.md mục 3 trước khi đưa file lên.
4. Không bao giờ tải lên: file Excel/CSV xuất dữ liệu, backup, ảnh chụp có số thật, `.clasprc.json`.

> Đã lỡ commit bí mật: xóa file là **chưa đủ** vì còn trong lịch sử. Hãy đổi bí mật ngay.

## Phần 2. GitHub Pages (task T-102)
Gói Free chỉ publish Pages từ repo **Public**, nên giao diện đi qua một repo Public riêng (ADR-011). Các bước chi tiết (tên repo, cách đồng bộ `web/`) sẽ được AI viết lại ở T-102 sau khi chốt OQ-09. Khung dự kiến:
1. Tạo repo **Public** mới (tên chốt ở OQ-09). Repo này **chỉ** chứa nội dung thư mục `web/`.
2. Trong repo Public: **Settings → Pages**, chọn nguồn publish (`VERIFY` ở T-102).
3. Ghi lại địa chỉ dạng `https://<tên-github>.github.io/<tên-repo-public>/`.
4. Kiểm tra: thêm `PRD.md` hoặc `apps-script/` vào cuối địa chỉ phải ra lỗi 404, và danh sách file của repo Public không có tài liệu hay code backend.
6. Không đặt trang khác bạn không tin cậy trên cùng tài khoản GitHub Pages (chung origin).

## Phần 3. Database Google Sheets
Làm **hai bộ**: DEV (dữ liệu giả) trước, PROD sau cùng.

1. Tạo Google Sheet tên `PFH-DEV-DB`.
2. **File → Settings**: Locale Việt Nam, múi giờ GMT+7.
3. Bấm **Share**, xác nhận mức truy cập chung là **Restricted**. Không thêm ai.
4. Sao chép **Spreadsheet ID**: đoạn nằm giữa `/d/` và `/edit` trên địa chỉ.
5. Tạo thư mục Drive `PFH-DEV-Backup`, để Restricted, sao chép **Folder ID** (đoạn sau `/folders/`).
6. **Không tự tạo các tab.** Hàm `initDatabase()` (task T-201) sẽ tạo 16 sheet đúng schema.

## Phần 4. Apps Script (task T-103, T-104)
1. Vào https://script.google.com → **New project** → đặt tên `PFH-DEV-API`.
2. **Project Settings**: đặt múi giờ `Asia/Ho_Chi_Minh`; bật hiển thị file `appsscript.json`.
3. Đưa code vào theo một trong hai cách:
   - **Dán tay (dễ):** tạo từng file `.gs` đúng tên và dán nội dung trong thư mục `apps-script/`.
   - **clasp (ít sai khi cập nhật):** cần cài Node.js trên máy. AI hướng dẫn theo tài liệu clasp hiện hành. Không commit `.clasprc.json`.

## Phần 5. Đặt mật khẩu đăng nhập app (task T-104)
Không cần Google Cloud Console hay OAuth Client ID (đăng nhập bằng mật khẩu, D-12).

1. Nghĩ một **cụm mật khẩu dài** (ít nhất 16 ký tự, khuyên 4–5 từ không liên quan, ví dụ kiểu "ghế xanh mưa trưa sông" nhưng **đừng dùng đúng ví dụ này**). Không dùng lại mật khẩu Google, ngân hàng hay nơi khác.
2. Cất mật khẩu ở nơi an toàn (trình quản lý mật khẩu). Không gửi vào chat.
3. Trong Apps Script: **Project Settings → Script Properties → Add script property**: tên `NEW_PASSWORD`, giá trị là mật khẩu. Lưu.
4. Mở trình soạn thảo, chọn hàm `setupPassword` → **Run**.
5. Đúng khi: log báo đã đặt mật khẩu (không in mật khẩu), và trong Script Properties **không còn** `NEW_PASSWORD`, xuất hiện `PASSWORD_HASH`, `PASSWORD_SALT`, `PASSWORD_ITER`.
6. Nếu `NEW_PASSWORD` vẫn còn: xóa tay ngay và báo AI mã lỗi (không kèm mật khẩu).
7. Đổi mật khẩu về sau: lặp bước 3–5. Mọi thiết bị sẽ bị đăng xuất.

## Phần 6. Script Properties
**Project Settings → Script Properties**, thêm:

| Property | Giá trị |
|---|---|
| `SPREADSHEET_ID` | ID ở Phần 3 |
| `BACKUP_FOLDER_ID` | ID thư mục backup |
| `SESSION_EPOCH` | `1` |
| `PASSWORD_HASH`, `PASSWORD_SALT`, `PASSWORD_ITER` | **Không tự tạo.** Hàm `setupPassword()` ghi (Phần 5) |
| `SESSION_SECRET` | **Không tự nghĩ.** Chạy hàm `setupSessionSecret()` một lần để code tự sinh và lưu; hàm không in giá trị ra log |

Những giá trị này không nằm trong code hay repo.

## Phần 7. Tạo bảng (task T-201)
1. Trong trình soạn thảo, chọn hàm `initDatabase` → **Run**.
2. Google hỏi cấp quyền. Đọc danh sách quyền. Với script tự tạo, có thể có cảnh báo app chưa được xác minh. Chỉ tiếp tục khi đó đúng là project **của bạn** và code bạn đã đưa vào.
3. Mở Sheet: đủ 16 tab theo ARCHITECTURE.md mục 8–9, có hàng tiêu đề.
4. Không đổi tên tab hoặc cột.

## Phần 8. Deploy web app
1. **Deploy → New deployment → Web app**.
2. **Execute as:** Me.
3. **Who has access:** Anyone, tức là gồm cả người không đăng nhập (trong manifest là `ANYONE_ANONYMOUS`).
4. **Hiểu rõ trước khi bấm:** ai biết URL cũng gửi được yêu cầu. Chỉ phần kiểm tra đăng nhập trong code ngăn họ đọc dữ liệu. Vì vậy trên PROD phải xong code xác thực và checklist ở Phần 10 **trước khi nhập dữ liệu thật**.
5. Sao chép URL kết thúc bằng `/exec`.
6. Cập nhật code về sau: **Deploy → Manage deployments → Edit → Version: New version**. Không tạo deployment mới nếu muốn giữ URL.

## Phần 9. Nối giao diện với API
1. AI điền `API_URL` vào `web/config.js`. Giá trị này không phải bí mật.
2. Đồng bộ `web/` sang repo Public (theo cách chốt ở T-102), chờ Pages cập nhật.
3. Mở trang, đăng nhập bằng mật khẩu đã đặt ở Phần 5.
4. Nếu lỗi kết nối ở T-103/T-104: gửi AI **mã lỗi và thông báo** (che token, ID, không gửi mật khẩu). Không đổi sang phương án khác nếu chưa quyết định.

## Phần 10. Kiểm tra bảo mật trước khi dùng thật (task T-1202)
Làm theo checklist ARCHITECTURE.md mục 13.3 trên **PROD** khi database còn trống hoặc chỉ có dữ liệu `[TEST]`. Cách tự kiểm đơn giản:

| Thử | Kết quả đúng |
|---|---|
| Mở URL `/exec` ở cửa sổ ẩn danh | Không thấy dữ liệu |
| Đăng nhập bằng mật khẩu sai | Bị từ chối; sai nhiều lần liên tiếp thì bị khóa tạm |
| Xem Script Properties | Không còn `NEW_PASSWORD` |
| Mở Share của Sheet và thư mục backup | Restricted, chỉ có bạn |
| Tìm trong cả hai repo chữ `SECRET`, `PASSWORD`, ID Sheet, email | Không thấy giá trị thật |

Test gửi phiên giả, phiên hết hạn, sai `epoch` do AI chuẩn bị script; bạn chạy và ghi kết quả.

## Phần 11. Tạo môi trường PROD
Lặp Phần 3–8 với tên `PFH-PROD-*`. `SESSION_SECRET` sinh mới. Mật khẩu PROD đặt lại bằng `setupPassword()` (nên khác mật khẩu DEV). `web/config.js` publish trên Pages trỏ PROD; khi chạy `localhost` dùng DEV. Không chép dữ liệu thật về DEV.

## Phần 12. Sao lưu và khôi phục

**Sao lưu (sau T-206, T-1201)**
- Tự động: chạy hàm cài trigger một lần, kiểm tra ở mục **Triggers**.
- Trong app: Settings → Sao lưu ngay; kiểm tra ngày sao lưu gần nhất.
- Hằng tháng sau khi đóng sổ: **Xuất dữ liệu**, cất ở nơi ngoài tài khoản Google (ổ cứng được mã hóa hoặc nơi lưu trữ bạn tin cậy).

**Khôi phục**
1. Ngừng nhập liệu.
2. **Không xóa, không ghi đè** Sheet đang lỗi.
3. Mở thư mục backup, chọn bản đúng ngày, **Make a copy**, kiểm tra Restricted.
4. Chạy `checkIntegrity()` trên bản sao (đặt tạm `SPREADSHEET_ID` ở DEV để thử trước nếu được).
5. Đổi `SPREADSHEET_ID` của PROD sang bản sao.
6. Đối chiếu tổng tháng gần nhất.
7. Nhập lại phần phát sinh sau thời điểm backup (xem AuditLog của Sheet cũ nếu đọc được).
8. Ghi PROGRESS.md.

Diễn tập trên DEV trước khi dùng thật, rồi mỗi 6 tháng một lần (`PROPOSED`).

## Phần 13. Bảo trì

| Tần suất | Việc |
|---|---|
| Hằng tháng | Xuất dữ liệu; kiểm tra backup |
| 6 tháng | Diễn tập khôi phục; rà quyền chia sẻ và ứng dụng được cấp quyền trong tài khoản Google |
| Hằng năm | Tra lại quota và chính sách (nguồn ở ARCHITECTURE 3.1) |
| Khi mất thiết bị / nghi lộ | Đổi mật khẩu app bằng `setupPassword()` (tự đăng xuất mọi phiên), đổi `SESSION_SECRET`, đổi mật khẩu Google |

## Phần 14. Lỗi thường gặp

| Hiện tượng | Hướng kiểm tra |
|---|---|
| Trình duyệt báo lỗi CORS | Body gửi `text/plain`? URL `/exec`? Quyền truy cập deployment? Mã lỗi script trả về? |
| Sửa code mà không đổi | Chưa tạo phiên bản deploy mới |
| `AUTH_DENIED` dù gõ đúng mật khẩu | Đã chạy `setupPassword()` chưa; đang bị khóa tạm (chờ hết thời gian khóa); gõ nhầm bộ gõ tiếng Việt/Caps Lock |
| `BUSY` | Chờ vài giây, thử lại |
| Lỗi kết nối trong trình duyệt mở từ app chat | Mở bằng Chrome hoặc Safari |
