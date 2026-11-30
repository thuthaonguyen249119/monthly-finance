# SETUP_GUIDE.md — Triển khai cơ sở dữ liệu và web app (phương án A1)

Dành cho người không chuyên lập trình. Phiên bản 0.3 · 30/11/2026 (cập nhật T-102: một repo Public, đăng nhập bằng mật khẩu)

> **Lúc này chưa có source code.** Mỗi phần ghi rõ làm được khi nào. Tên menu của Google và GitHub có thể thay đổi, và các bước dưới đây **chưa được chạy thử** (`VERIFY`). Nếu màn hình khác, nhờ AI tra tài liệu mới rồi cập nhật file này.

**Không gửi vào chat:** `SESSION_SECRET`, mật khẩu đăng nhập app, mật khẩu Google, mã 2 bước, số thẻ, số tài khoản, dữ liệu tài chính thật.

## Bức tranh tổng thể

| Thành phần | Vai trò | Nằm ở đâu | Công khai? |
|---|---|---|---|
| Mã nguồn và tài liệu | Repo `monthly-finance` | GitHub | **Có** (Public) |
| Giao diện | Màn hình bạn bấm | GitHub Pages, chỉ thư mục `web/` của repo `monthly-finance` | **Có** |
| API | Kiểm tra đăng nhập, tính toán | Apps Script | URL gọi được công khai, dữ liệu cần đăng nhập |
| Database | Lưu số liệu | Google Sheets | **Không** |
| Backup | Bản sao | Thư mục Drive | **Không** |

## Phần 0. Chuẩn bị (làm được ngay)
1. Tài khoản Google (`@gmail.com`). Khuyên dùng một tài khoản bạn kiểm soát lâu dài. **Bật xác minh 2 bước.**
2. Tài khoản GitHub. **Bật xác thực 2 bước.**
3. Repo `monthly-finance` (Public) đã có (D-15).
4. Không cần mua domain, không cần gắn thẻ thanh toán. Nếu một bước nào đòi thông tin thanh toán, **dừng lại**.

## Phần 1. Repo GitHub (task T-101)
1. Repo `monthly-finance` để **Public** (D-15; gói Free chỉ publish Pages từ repo public).
2. Public nghĩa là ai cũng đọc được code **và mọi file trong repo, kể cả lịch sử và email tác giả commit**. Không bao giờ đưa bí mật hay dữ liệu thật vào repo. Nên bật **Settings (tài khoản) → Emails → Keep my email addresses private** để các commit sau dùng email ẩn danh của GitHub (`VERIFY` tên menu).
3. Kiểm tra `.gitignore` theo RULES.md mục 3 trước khi đưa file lên.
4. Không bao giờ tải lên: file Excel/CSV xuất dữ liệu, backup, ảnh chụp có số thật, `.clasprc.json`.

> Đã lỡ commit bí mật: xóa file là **chưa đủ** vì còn trong lịch sử. Hãy đổi bí mật ngay.

## Phần 2. GitHub Pages (task T-102)
Pages publish trực tiếp từ repo `monthly-finance`, chỉ thư mục `web/` (D-15). Workflow `.github/workflows/pages.yml` do AI viết. Tên menu có thể khác (`VERIFY`).

1. Repo `monthly-finance` → **Settings → Pages** → mục **Build and deployment → Source**: chọn **GitHub Actions**.
2. Đưa thay đổi lên nhánh `main` (merge pull request). Workflow tự chạy khi `web/` hoặc `pages.yml` đổi; hoặc vào **Actions → Deploy web to Pages → Run workflow**.
3. Đúng khi: lần chạy có dấu ✓ xanh. Trong log bước "Chuẩn bị gói web/" chỉ liệt kê `_site/.nojekyll` và `_site/index.html`.
4. Mở `https://thuthaonguyen249119.github.io/monthly-finance/`. Đúng khi: thấy tiêu đề "Personal Finance Hub" và dòng "Đang xây dựng."
5. Thử thêm `PRD.md` và `apps-script/` vào cuối địa chỉ: phải ra lỗi **404**. (Tài liệu vẫn xem được trên trang repo GitHub, đó là bình thường với repo public.)

**Gửi lại cho AI:** kết quả bước 3, 4, 5 (đạt / không đạt, kèm thông báo lỗi nếu có). Nếu bước 3 báo lỗi, chụp phần lỗi (che thông tin cá nhân).

> Không đặt trang khác bạn không tin cậy trên cùng tài khoản GitHub Pages (chung origin).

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

### Phần 4.1. Spike kết nối (task T-103)
Dùng project `PFH-DEV-API`. Bản thử **không đọc, không ghi dữ liệu nào**, chưa cần Google Sheet.

1. Trong trình soạn thảo Apps Script: **Project Settings** (bánh răng) → tích **Show "appsscript.json" manifest file in editor**.
2. Quay lại **Editor**. Mở `appsscript.json`, xóa hết, dán nội dung file `apps-script/appsscript.json` trong repo. **Save**.
3. Đổi tên file `Code.gs` thành `Main` (hoặc tạo file `Main`), xóa hết, dán nội dung `apps-script/Main.gs`. **Save**.
4. **Deploy → New deployment** → bánh răng **Select type → Web app**.
   - Description: `T-103 spike`
   - Execute as: **Me**
   - Who has access: **Anyone** (gồm cả người không đăng nhập; đây là quyết định ADR-003 đã duyệt). Ai biết URL cũng gửi được yêu cầu, nhưng bản thử chỉ trả lại tin nhắn, không có dữ liệu.
5. **Deploy**. Nếu Google hỏi cấp quyền, chỉ đồng ý khi đúng là project của bạn.
6. Sao chép **Web app URL** (kết thúc bằng `/exec`). URL này không phải bí mật (ARCHITECTURE 13.1) và sẽ nằm trong `web/config.js` công khai.
7. Mở URL đó trong trình duyệt. Đúng khi: thấy dòng JSON có `"status":"alive"`, **không** có dữ liệu nào khác.
8. Gửi URL `/exec` cho AI. AI điền vào `web/config.js`; sau khi merge và Pages cập nhật, mở trang app và bấm:
   - **Kiểm tra kết nối** → phải hiện `ĐẠT: nhận được JSON thành công.`
   - **Thử gửi yêu cầu sai** → phải hiện `ĐẠT: máy chủ trả JSON lỗi đúng cách.` với mã `VALIDATION_ERROR`.
   Làm trên **Chrome máy tính** và **trình duyệt điện thoại** (mở bằng Safari/Chrome, không mở trong app chat). Gửi lại kết quả (chép chữ trong khung kết quả).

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
2. Merge vào nhánh `main`, chờ workflow "Deploy web to Pages" chạy xong (tab **Actions**).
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
| Tìm trong repo chữ `SECRET`, `PASSWORD`, ID Sheet, email | Không thấy giá trị thật |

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
