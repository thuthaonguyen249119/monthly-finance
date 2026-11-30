# SETUP_GUIDE.md — Triển khai cơ sở dữ liệu và web app (phương án A1)

Dành cho người không chuyên lập trình. Phiên bản 0.1 · 30/11/2026

> **Lúc này chưa có source code.** Mỗi phần ghi rõ làm được khi nào. Tên menu của Google và GitHub có thể thay đổi, và các bước dưới đây **chưa được chạy thử** (`VERIFY`). Nếu màn hình khác, nhờ AI tra tài liệu mới rồi cập nhật file này.

**Không gửi vào chat:** `SESSION_SECRET`, mật khẩu, mã 2 bước, số thẻ, số tài khoản, dữ liệu tài chính thật.

## Bức tranh tổng thể

| Thành phần | Vai trò | Nằm ở đâu | Công khai? |
|---|---|---|---|
| Giao diện | Màn hình bạn bấm | GitHub Pages | **Có** |
| API | Kiểm tra đăng nhập, tính toán | Apps Script | URL gọi được công khai, dữ liệu cần đăng nhập |
| Database | Lưu số liệu | Google Sheets | **Không** |
| Backup | Bản sao | Thư mục Drive | **Không** |

## Phần 0. Chuẩn bị (làm được ngay)
1. Tài khoản Google (`@gmail.com`). Khuyên dùng một tài khoản bạn kiểm soát lâu dài. **Bật xác minh 2 bước.**
2. Tài khoản GitHub. **Bật xác thực 2 bước.**
3. Quyết định tên repo (OQ-05).
4. Không cần mua domain, không cần gắn thẻ thanh toán. Nếu một bước nào đòi thông tin thanh toán, **dừng lại**.

## Phần 1. Repo GitHub (task T-101)
1. Tạo repository mới, chọn **Public** (gói Free chỉ publish Pages từ repo public).
2. Public nghĩa là ai cũng đọc được code **và mọi file trong repo, kể cả lịch sử**. Bộ tài liệu này có nhắc tên ngân hàng bạn dùng (không có số tiền thật). Nếu không muốn lộ, giữ tài liệu ngoài repo hoặc thay bằng tên giả trước lần commit đầu.
3. Kiểm tra `.gitignore` theo RULES.md mục 3 trước khi đưa file lên.
4. Không bao giờ tải lên: file Excel/CSV xuất dữ liệu, backup, ảnh chụp có số thật, `.clasprc.json`.

> Đã lỡ commit bí mật: xóa file là **chưa đủ** vì còn trong lịch sử. Hãy đổi bí mật ngay.

## Phần 2. GitHub Pages (task T-102)
1. Trong repo: **Settings → Pages**.
2. Mục nguồn publish chọn **GitHub Actions**. Chế độ publish từ nhánh chỉ chọn được thư mục gốc hoặc `/docs` (`VERIFY`), còn dự án cần publish riêng `web/`.
3. AI tạo `.github/workflows/pages.yml` chỉ đóng gói thư mục `web/`.
4. Sau khi chạy xong, ghi lại địa chỉ dạng `https://<tên-github>.github.io/<tên-repo>/`.
5. Kiểm tra: thêm `PRD.md` vào cuối địa chỉ phải ra lỗi 404 (tài liệu vẫn xem được trên trang repo, đó là bình thường với repo public).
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

## Phần 5. Google OAuth Client ID (task T-104)
Tham chiếu: https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid

1. Mở Google Cloud Console, tạo project `PFH`.
2. Cấu hình màn hình xin quyền (Google Auth platform / OAuth consent screen): tên app, email hỗ trợ, đối tượng **External**. Nếu đang ở chế độ thử nghiệm và có mục Test users, thêm chính email của bạn.
3. Tạo **OAuth client ID**, loại **Web application**.
4. **Authorized JavaScript origins**, chỉ gồm giao thức và tên miền (thêm cổng khi chạy máy mình), **không có đường dẫn**:
   - `https://<tên-github>.github.io`
   - `http://localhost` và `http://localhost:8080` (cho DEV; khuyên tạo client riêng cho DEV)
5. Sao chép **Client ID**. Dự án này không dùng client secret.

## Phần 6. Script Properties
**Project Settings → Script Properties**, thêm:

| Property | Giá trị |
|---|---|
| `SPREADSHEET_ID` | ID ở Phần 3 |
| `BACKUP_FOLDER_ID` | ID thư mục backup |
| `GOOGLE_CLIENT_ID` | Client ID ở Phần 5 |
| `ALLOWED_EMAIL` | Gmail được phép |
| `ALLOWED_SUB` | Để chưa tạo; hệ thống ghi ở lần đăng nhập đúng đầu tiên |
| `SESSION_EPOCH` | `1` |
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
1. AI điền `API_URL` và `GOOGLE_CLIENT_ID` vào `web/config.js`. Hai giá trị này không phải bí mật.
2. Push, chờ Pages cập nhật.
3. Mở trang, đăng nhập bằng đúng Gmail.
4. Nếu lỗi kết nối ở T-103/T-104: gửi AI **mã lỗi và thông báo** (che token, ID). Không đổi sang phương án khác nếu chưa quyết định.

## Phần 10. Kiểm tra bảo mật trước khi dùng thật (task T-1202)
Làm theo checklist ARCHITECTURE.md mục 13.3 trên **PROD** khi database còn trống hoặc chỉ có dữ liệu `[TEST]`. Cách tự kiểm đơn giản:

| Thử | Kết quả đúng |
|---|---|
| Mở URL `/exec` ở cửa sổ ẩn danh | Không thấy dữ liệu |
| Đăng nhập app bằng Gmail khác | Bị từ chối |
| Mở Share của Sheet và thư mục backup | Restricted, chỉ có bạn |
| Tìm trong repo chữ `SECRET`, ID Sheet, email | Không thấy giá trị thật |

Test gửi token giả, hết hạn, sai `aud` do AI chuẩn bị script; bạn chạy và ghi kết quả.

## Phần 11. Tạo môi trường PROD
Lặp Phần 3–8 với tên `PFH-PROD-*`. `SESSION_SECRET` sinh mới. `web/config.js` publish trên Pages trỏ PROD; khi chạy `localhost` dùng DEV. Không chép dữ liệu thật về DEV.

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
| Khi mất thiết bị / nghi lộ | Đăng xuất mọi phiên (tăng `SESSION_EPOCH`), đổi `SESSION_SECRET`, đổi mật khẩu Google |

## Phần 14. Lỗi thường gặp

| Hiện tượng | Hướng kiểm tra |
|---|---|
| Nút đăng nhập báo origin không hợp lệ | Authorized JavaScript origins (không có đường dẫn); chờ cấu hình có hiệu lực |
| Trình duyệt báo lỗi CORS | Body gửi `text/plain`? URL `/exec`? Quyền truy cập deployment? Mã lỗi script trả về? |
| Sửa code mà không đổi | Chưa tạo phiên bản deploy mới |
| `AUTH_DENIED` đúng Gmail | `ALLOWED_EMAIL`, `ALLOWED_SUB`, `GOOGLE_CLIENT_ID` |
| `BUSY` | Chờ vài giây, thử lại |
| Đăng nhập lỗi trong trình duyệt mở từ app chat | Mở bằng Chrome hoặc Safari |
