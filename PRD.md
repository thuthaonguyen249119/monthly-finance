# PRD.md — Personal Finance Hub

| Thuộc tính | Giá trị |
|---|---|
| Phiên bản | 0.2 (đã duyệt ở T-002, 30/11/2026) |
| Ngày soạn | 30/11/2026 |
| Trạng thái dự án | Documentation / Not Implemented |
| Tên app | Personal Finance Hub (**PROPOSED**, tên tạm) |

**Nhãn quyết định dùng chung trong cả bộ tài liệu**

- `APPROVED`: chủ sản phẩm đã chốt.
- `PROPOSED`: đề xuất, chưa được duyệt. AI được dùng làm mặc định khi triển khai nhưng phải để cấu hình được và không coi là quyết định cuối.
- `VERIFY`: thông tin kỹ thuật cần kiểm chứng trước khi dựa vào.
- `OQ-xx`: câu hỏi mở (mục 16).

> Mọi số tiền trong tài liệu này là **ví dụ giả định** để minh họa công thức, không phải dữ liệu thật của người dùng. NEVER nạp chúng vào dữ liệu thật.

---

## 1. Product Overview

Web app quản lý tài chính cá nhân cho một người dùng, quản lý theo **ngân sách tháng và số tổng hợp**, không theo từng giao dịch.

Vòng đời một tháng:

**Khai nguồn tiền → Lập ngân sách → Chi trong ngân sách → Đối soát cuối tháng → Đóng sổ và phân bổ số dư → Cập nhật tiết kiệm/đầu tư → Xem xu hướng.**

### 1.1. Quyết định đã chốt (APPROVED, 30/11/2026)

| Mã | Quyết định |
|---|---|
| D-01 | Frontend publish bằng GitHub Pages |
| D-02 | Phương án A1: Google Apps Script làm API, Google Sheets làm database |
| D-03 | Nguồn tiền tháng = **cộng theo từng nguồn** (lương, thu khác, tiền dư chuyển sang...) |
| D-04 | Đích của số dư chuyển kỳ được **chọn mỗi lần đóng sổ** |
| D-05 | Danh mục vượt ngân sách: **trừ vào ngân sách cùng danh mục tháng sau** |
| D-06 | Chi qua thẻ tín dụng tính vào **tháng chốt sao kê** |
| D-07 | Người dùng nhập số dư thực của các tài khoản tiền **mỗi cuối tháng** |
| D-08 | Bộ tài liệu gồm 6 file chuẩn và thêm `SETUP_GUIDE.md` |
| D-09 | Hướng màu: theo bảng màu website Amazon (mã màu cụ thể vẫn `PROPOSED`, xem DESIGN.md) |
| D-10 | Tên repo `monthly-finance`; repo này để **Private**, chứa tài liệu và code (OQ-05). *Phần "Private" đã được thay bởi D-15* |
| D-11 | Frontend publish từ **một repo Public riêng chỉ chứa `web/`** (ADR-011). *Đã được thay bởi D-15, chưa từng triển khai* |
| D-12 | Đăng nhập bằng **mật khẩu riêng** do chủ sở hữu đặt, không dùng Sign in with Google (thay OQ-04, ADR-004 bản mới) |
| D-13 | `start_month` do người dùng chọn trong Cài đặt, mặc định `2026-12`; không nhập dữ liệu lịch sử (OQ-02, A-03) |
| D-14 | Duyệt giả định A-01…A-09 (A-01 bản sửa) và ADR-003…ADR-011 (OQ-07) |
| D-15 | Repo `monthly-finance` chuyển **Public**; mọi thứ ở một repo. GitHub Pages publish trực tiếp từ repo này bằng GitHub Actions, **chỉ đóng gói `web/`**. Chấp nhận tài liệu công khai. Thay D-10 (phần Private), D-11; ADR-011 hết hiệu lực; OQ-09 không còn áp dụng (người dùng, 30/11/2026, T-102) |

## 2. Problem Statement

- App chi tiêu phổ biến bắt nhập từng giao dịch, tốn công và dễ bỏ dở.
- Người dùng đã có cách làm riêng: chốt ngân sách đầu tháng, chi qua nhiều tài khoản/thẻ, cuối tháng xem số dư.
- Rủi ro khi tự quản lý: tính hai lần (mua bằng thẻ rồi trả nợ thẻ), nhầm chuyển khoản thành thu nhập, nhầm tiền góp đầu tư thành lãi, phân bổ trùng số dư cuối tháng.

## 3. Product Vision

Mỗi tháng chỉ cần vài lần thao tác ngắn (lập ngân sách, cập nhật tổng, đóng sổ, nhập số chốt đầu tư) mà vẫn trả lời được: còn bao nhiêu, đã tiêu vào đâu, tiết kiệm và đầu tư đi lên hay đi xuống, đang nợ thẻ bao nhiêu.

## 4. Target Users

| Persona | Mô tả |
|---|---|
| Chủ sở hữu (duy nhất ở MVP) | Không chuyên lập trình, dùng cả điện thoại và máy tính, dựa vào AI để phát triển và bảo trì |

Mở rộng nhiều người dùng không thuộc MVP. Dữ liệu dùng khóa định danh ổn định để sau này có thể thêm `owner_id`.

## 5. Product Principles

| Nguyên tắc | Nghĩa trong sản phẩm |
|---|---|
| Budget-First | Lập kế hoạch trước, theo dõi so với kế hoạch |
| Transaction-Light | Không màn hình nào bắt buộc nhập giao dịch lẻ |
| Snapshot-Based | Lưu số tổng và số dư theo kỳ |
| Monthly Review | Đóng sổ tháng là luồng trung tâm |
| Manual Control | Hệ thống gợi ý, người dùng quyết định |
| Financial Clarity | Phân biệt kế hoạch / ước tính / xác nhận / đối soát / chưa cập nhật; phân biệt chi tiêu / chuyển khoản / trả nợ / đầu tư |

## 6. Goals & Non-Goals

**Goals**
- G-1: Lập ngân sách tháng mới bằng cách sao chép tháng trước.
- G-2: Cập nhật chi tiêu bằng một số cho mỗi danh mục.
- G-3: Đóng sổ có phân bổ số dư, có lịch sử, có khóa dữ liệu.
- G-4: Theo dõi tiết kiệm, chứng chỉ quỹ, nợ thẻ, tài sản ròng.
- G-5: Chạy bằng dịch vụ có gói miễn phí tại thời điểm soạn (không cam kết miễn phí vĩnh viễn).

**Non-Goals**
- NG-1: Không kết nối ngân hàng, không đọc SMS/email ngân hàng, không crawl sao kê.
- NG-2: Không sổ giao dịch chi tiết, không kế toán bút toán kép.
- NG-3: Không nhiều người dùng, không chia sẻ gia đình.
- NG-4: Không đa tiền tệ (chỉ VND).
- NG-5: Không tư vấn đầu tư, không lấy giá chứng chỉ quỹ tự động.
- NG-6: Không lưu số thẻ, số tài khoản, mật khẩu, OTP.

## 7. User Journey

### 7.1. Thiết lập lần đầu
1. Đăng nhập bằng mật khẩu.
2. Tạo tài khoản tiền và thẻ (hiện tại: MBBank, VPBank, VIB, HSBC là **dữ liệu do người dùng nhập**, không nằm trong code).
3. Tạo nhóm/danh mục, gán tài khoản mặc định.
4. Tạo quỹ tiết kiệm (có một quỹ đánh dấu "tiền lẻ") và quỹ đầu tư, nhập giá trị mở đầu.
5. Chọn tháng bắt đầu.

### 7.2. Đầu tháng
Nhập các nguồn tiền → sao chép ngân sách tháng trước → chỉnh số → kiểm tra "Chưa phân bổ" ≥ 0.

### 7.3. Trong tháng (không bắt buộc)
Cập nhật tạm một số danh mục (`ESTIMATED`), ghi điều chỉnh ngoại lệ, ghi trả thẻ, gửi tiết kiệm, góp đầu tư (số tổng).

### 7.4. Cuối tháng (ngày cuối tháng)
Nhập sao kê thẻ chốt trong tháng → xác nhận chi tiêu từng danh mục → nhập số dư thực các tài khoản → đóng sổ → phân bổ số dư.

### 7.5. Ngày 1–10 tháng sau
Nhập giá trị chốt chứng chỉ quỹ (và tiết kiệm nếu chưa có) cho **tháng trước**.

---

## 8. Functional Requirements

Ưu tiên: **P0** bắt buộc cho MVP; **P1** nên có trong MVP; **P2** sau MVP.

### FR-001 — Đăng nhập một chủ sở hữu (P0)
- **Mô tả:** Chỉ người biết mật khẩu của chủ sở hữu mới đọc/ghi được dữ liệu (D-12).
- **Đầu vào:** Mật khẩu (cụm mật khẩu dài) nhập ở màn đăng nhập; không lưu trên trình duyệt.
- **Xử lý:** Máy chủ so bản băm mật khẩu (lưu trong Script Properties), giới hạn số lần sai, cấp phiên có hạn (ARCHITECTURE 12).
- **Kết quả:** Vào app hoặc bị từ chối.
- **Ngoại lệ:** Sai mật khẩu; bị khóa tạm do sai nhiều lần; phiên hết hạn hoặc bị thu hồi; chưa đặt mật khẩu trên máy chủ (từ chối mọi đăng nhập).
- **Nghiệm thu:** Request không có phiên hợp lệ không nhận được bất kỳ dữ liệu tài chính nào; mật khẩu sai bị từ chối; sai liên tiếp bị khóa tạm.

### FR-002 — Quản lý tài khoản tiền và thẻ (P0)
- **Mô tả:** Tạo, sửa, ẩn, ngừng dùng tài khoản loại `DEBIT`, `CASH`, `OTHER_CASH`, `CREDIT_CARD`. Tài khoản tiết kiệm và đầu tư được quản lý ở module Quỹ (FR-016, FR-018) để không bị cộng hai lần.
- **Đầu vào:** Tên gợi nhớ, loại, ngân hàng/đơn vị, ghi chú; với thẻ: hạn mức, ngày chốt sao kê, ngày đến hạn, tài khoản thanh toán mặc định.
- **Xử lý:** Gán `account_id` bất biến; đổi tên không đổi ID.
- **Kết quả:** Danh sách tài khoản có trạng thái `ACTIVE` / `HIDDEN` / `CLOSED`.
- **Ngoại lệ:** Tên trùng trong các tài khoản đang dùng; đổi loại khi đã có dữ liệu (bị chặn); đóng thẻ còn dư nợ (cảnh báo, yêu cầu xác nhận, vẫn hiện nợ).
- **Nghiệm thu:** Đổi tên/ngừng dùng không làm đổi số liệu lịch sử; không tên ngân hàng nào xuất hiện trong logic code.

### FR-003 — Quản lý nhóm và danh mục (P0)
- **Mô tả:** Tạo, đổi tên, đổi nhóm, sắp xếp, ngừng dùng danh mục thuộc 4 nhóm: `FIXED`, `VARIABLE`, `SAVINGS`, `INVESTMENT`.
- **Đầu vào:** Tên, nhóm, thứ tự, tài khoản mặc định (tùy chọn), quỹ liên kết (bắt buộc với `SAVINGS`/`INVESTMENT`), ghi chú.
- **Xử lý:** Mỗi dòng ngân sách tháng chụp lại `group_snapshot` để đổi nhóm không viết lại lịch sử.
- **Kết quả:** Danh mục dùng được ở các tháng đang mở.
- **Ngoại lệ:** Danh mục còn số chuyển kỳ chờ nhận thì không ngừng dùng được cho đến khi chọn danh mục nhận.
- **Nghiệm thu:** Đổi nhóm danh mục ở tháng 12 không đổi báo cáo nhóm của tháng 11 đã có.

### FR-004 — Tài khoản mặc định cho danh mục (P1)
- **Mô tả:** Một thẻ có thể là mặc định của nhiều danh mục. Khoản ngoại lệ được phép dùng tài khoản khác.
- **Đầu vào:** `default_account_id` trên danh mục.
- **Xử lý:** Chỉ dùng để gợi ý và nhóm hiển thị; không tự phân bổ tiền.
- **Kết quả:** Màn hình thẻ liệt kê danh mục mặc định.
- **Ngoại lệ:** Tài khoản mặc định đã đóng: hiện cảnh báo, không tự thay.
- **Nghiệm thu:** Đổi mặc định không đổi số chi đã ghi.

### FR-005 — Nguồn tiền trong tháng (P0)
- **Mô tả:** Tổng tiền phân bổ = tổng các nguồn.
- **Đầu vào:** Dòng nguồn gồm loại `SALARY`, `OTHER_INCOME`, `OPENING_BALANCE`, `SAVINGS_DRAW`, `RESERVE_DRAW`; số tiền > 0; ghi chú.
- **Xử lý:** Cộng với phần chuyển kỳ vào quỹ chung (`rollover_pool`, hệ thống tự tính, không nhập tay).
- **Kết quả:** `funding_total`, `allocated_total`, `unallocated`.
- **Ngoại lệ:** `SAVINGS_DRAW` phải liên kết một lần rút quỹ; `RESERVE_DRAW` không vượt số dư khoản giữ lại.
- **Nghiệm thu:** Báo cáo thu nhập chỉ gồm `SALARY` và `OTHER_INCOME`.

### FR-006 — Ngân sách tháng (P0)
- **Mô tả:** Mỗi tháng có một dòng ngân sách cho mỗi danh mục được dùng.
- **Đầu vào:** `planned_amount` ≥ 0, ghi chú.
- **Xử lý:** `available = planned + carry_in` (`carry_in` tự tính, có thể âm).
- **Kết quả:** Bảng ngân sách và số chưa phân bổ.
- **Ngoại lệ:** Phân bổ vượt nguồn tiền: cho lưu nháp, cảnh báo, chặn đóng sổ.
- **Nghiệm thu:** Dòng chưa có số thực tế hiện "Chưa cập nhật", không hiện 0 hay số kế hoạch ở cột đã chi.

### FR-007 — Sao chép ngân sách tháng trước (P0)
- **Mô tả:** Tạo nhanh ngân sách tháng mới.
- **Đầu vào:** Tháng nguồn, tháng đích.
- **Xử lý:** Chỉ sao chép `planned_amount`, ghi chú kế hoạch (tùy chọn) và danh mục còn hoạt động. KHÔNG sao chép số thực tế, điều chỉnh, nguồn tiền (trừ khi chọn "sao chép tên nguồn, để trống số"), quyết định phân bổ.
- **Kết quả:** Dòng ngân sách mới.
- **Ngoại lệ:** Tháng đích đã có dòng: hỏi "chỉ thêm dòng thiếu" (mặc định) hay "ghi đè số kế hoạch" (cần xác nhận).
- **Nghiệm thu:** Bấm hai lần không tạo dòng trùng.

### FR-008 — Ghi nhận chi tiêu tổng hợp (P0)
- **Mô tả:** Mỗi danh mục chi (`FIXED`, `VARIABLE`) mỗi tháng có **tối đa một** bản ghi số tổng.
- **Đầu vào:** Cách nhập `SPENT` (đã chi) hoặc `REMAINING` (còn lại); giá trị; độ tin cậy `ESTIMATED` hoặc `CONFIRMED`.
- **Xử lý:** Theo BR-005. Nhập lại sẽ **thay thế** bản ghi, không cộng thêm.
- **Kết quả:** `spent` và `remaining` nhất quán.
- **Ngoại lệ:** `REMAINING` > `available` làm `base_spent` âm → chặn và gợi ý ghi điều chỉnh/hoàn tiền; `REMAINING` âm được phép (vượt ngân sách); `SPENT` âm bị chặn.
- **Nghiệm thu:** Nhập "còn 450.000" trên 3.000.000 cho cùng kết quả với nhập "đã chi 2.550.000".

### FR-009 — Xác nhận nhanh khoản cố định (P1)
- **Mô tả:** Nút "Đã trả đúng kế hoạch" cho danh mục `FIXED`.
- **Đầu vào:** Chọn một hoặc nhiều dòng, xác nhận.
- **Xử lý:** Tạo bản ghi `SPENT = available`, `CONFIRMED`.
- **Kết quả:** Có dấu vết là người dùng chủ động xác nhận.
- **Ngoại lệ:** Dòng đã có số: không ghi đè khi chọn hàng loạt.
- **Nghiệm thu:** Không bao giờ tự xác nhận nếu người dùng không bấm.

### FR-010 — Điều chỉnh ngoại lệ (P0)
- **Mô tả:** Ghi số tổng ngoại lệ mà không cần giao dịch chi tiết.
- **Đầu vào:** Kiểu `RECLASS` (số đã nằm trong tổng của danh mục A, chuyển sang B) hoặc `ADD` (chưa nằm trong tổng nào; cho phép âm để ghi giảm/hoàn tiền); số tiền; tài khoản (tùy chọn); lý do.
- **Xử lý:** Theo BR-007. Form bắt buộc hỏi: "Số này đã nằm trong số tổng bạn nhập chưa?"
- **Kết quả:** Chi tiêu danh mục được cập nhật, có lịch sử.
- **Ngoại lệ:** `RECLASS` khi danh mục nguồn chưa có số hoặc số chuyển lớn hơn số chi của nguồn → chặn. `ADD` âm làm chi tiêu < 0 → chặn.
- **Nghiệm thu:** `RECLASS` không làm đổi tổng chi tiêu tháng.

### FR-011 — Số dư thực tài khoản (P0)
- **Mô tả:** Mỗi cuối tháng nhập số dư thực của từng tài khoản tiền đang hoạt động; với thẻ nhập thêm "đã quẹt nhưng chưa lên sao kê".
- **Đầu vào:** Tài khoản, tháng, ngày hiệu lực, số dư (cho phép 0).
- **Xử lý:** Một snapshot hiệu lực cho mỗi (tài khoản, tháng); đánh dấu `RECONCILED` khi đóng sổ.
- **Kết quả:** Dữ liệu cho tài sản ròng.
- **Ngoại lệ:** Chưa nhập ≠ 0. Số dư âm phải xác nhận.
- **Nghiệm thu:** Nhập số dư không làm đổi chi tiêu.

### FR-012 — Đóng sổ tháng (P0)
- **Mô tả:** Kiểm tra, phân bổ số dư, khóa tháng.
- **Đầu vào:** Số liệu tháng, quyết định phân bổ.
- **Xử lý:** Kiểm tra điều kiện BR-012; xem trước; ghi quyết định; ghi dấu `COMMITTED` sau cùng.
- **Kết quả:** Tháng `CLOSED`.
- **Ngoại lệ:** Còn danh mục chưa xác nhận; chưa phân bổ âm; tổng phân bổ lệch; tháng trước chưa đóng. Thiếu số dư tài khoản: được bỏ qua bằng xác nhận riêng, tài sản ròng tháng đó thành `INCOMPLETE`.
- **Nghiệm thu:** Không thể đóng nửa chừng; gửi lặp cùng yêu cầu không tạo quyết định trùng.

### FR-013 — Phân bổ số dư và xử lý vượt mức (P0)
- **Mô tả:** Mỗi dòng dương chia cho một hoặc nhiều đích; mỗi dòng âm chuyển thành khoản trừ tháng sau.
- **Đầu vào:** Đích `SAME_CATEGORY`, `POOL`, `SAVINGS` (chọn quỹ), `RESERVE`; số tiền từng đích.
- **Xử lý:** BR-013 đến BR-017.
- **Kết quả:** Lịch sử quyết định; `carry_in` và `rollover_pool` tháng sau tự cập nhật.
- **Ngoại lệ:** Danh mục nhận đã ngừng dùng → phải chọn danh mục nhận khác.
- **Nghiệm thu:** Tổng các đích = đúng số dư dòng, từng đồng.

### FR-014 — Xác nhận chuyển tiền tiết kiệm từ số dư (P0)
- **Mô tả:** Quyết định `SAVINGS` ở trạng thái `PENDING_TRANSFER` cho đến khi người dùng xác nhận tiền đã chuyển thật.
- **Đầu vào:** Quyết định, ngày chuyển thực tế, tài khoản nguồn.
- **Xử lý:** Tạo một `FinancialMovement` liên kết duy nhất với quyết định.
- **Kết quả:** Quỹ tăng; quyết định `COMPLETED`.
- **Ngoại lệ:** Xác nhận lần hai bị chặn. Cho xác nhận dù tháng nguồn đã đóng.
- **Nghiệm thu:** Chưa xác nhận thì số dư quỹ không tăng.

### FR-015 — Mở lại tháng (P0)
- **Mô tả:** Sửa lịch sử có kiểm soát.
- **Đầu vào:** Tháng, lý do (bắt buộc), xác nhận hai bước.
- **Xử lý:** BR-019.
- **Kết quả:** Tháng `REOPENED`; quyết định cũ `VOIDED`, vẫn lưu.
- **Ngoại lệ:** Tháng sau đã đóng → phải mở lại từ tháng mới nhất trở về.
- **Nghiệm thu:** Có giá trị trước/sau trong AuditLog.

### FR-016 — Quỹ tiết kiệm (P0)
- **Mô tả:** Nhiều quỹ, có mục đích, có thể đánh dấu một quỹ "tiền lẻ".
- **Đầu vào:** Tên, mục đích, đơn vị giữ, giá trị mở đầu và ngày.
- **Xử lý:** Gửi/rút lấy từ `FinancialMovements`; số chốt và lãi lấy từ `FundSnapshots`.
- **Kết quả:** Đầu kỳ, gửi, rút, lãi, cuối kỳ, tăng giảm, tổng tích lũy.
- **Ngoại lệ:** Số chốt lệch công thức → hiện chênh lệch, người dùng gán là lãi hoặc điều chỉnh có lý do.
- **Nghiệm thu:** Gửi tiết kiệm không làm tăng thu nhập hay chi tiêu tiêu dùng.

### FR-017 — Ghi dòng tiền tổng hợp (P0)
- **Mô tả:** Ghi gửi/rút/góp quỹ, chuyển giữa quỹ, chuyển nội bộ, trả thẻ. Có thể ghi một số tổng cho cả tháng.
- **Đầu vào:** Loại, số tiền > 0, ngày hiệu lực, tháng ngân sách, nguồn, đích.
- **Xử lý:** Không loại nào tính là thu nhập hay chi tiêu. Dòng góp vào quỹ gắn với danh mục `SAVINGS`/`INVESTMENT` tạo thành "thực tế" của danh mục đó.
- **Kết quả:** Số quỹ, nợ thẻ, thực tế tiết kiệm/đầu tư cập nhật từ **một** nguồn.
- **Ngoại lệ:** Nguồn trùng đích; trả thẻ có đích không phải thẻ; cảnh báo khi có bản ghi cùng loại, đích, số tiền, ngày.
- **Nghiệm thu:** Không màn hình nào bắt nhập cùng một khoản góp hai lần.

### FR-018 — Quỹ đầu tư và số chốt (P0)
- **Mô tả:** Danh sách chứng chỉ quỹ, đơn vị quản lý, góp, rút, giá trị chốt.
- **Đầu vào:** `report_month`, `as_of_date`, `market_value`; `entered_at` do hệ thống ghi.
- **Xử lý:** BR-024, BR-025, BR-026.
- **Kết quả:** Vốn góp ròng, giá trị, biến động do thị trường, lãi/lỗ bằng tiền, tỷ suất ước tính khi đủ dữ liệu, so sánh quỹ.
- **Ngoại lệ:** Chưa có số → "Chờ cập nhật". `as_of_date` không thuộc `report_month` → cảnh báo và yêu cầu xác nhận.
- **Nghiệm thu:** Nhập ngày 06/12 số chốt 30/11 được ghi vào tháng 11.

### FR-019 — Sao kê thẻ tín dụng (P0)
- **Mô tả:** Theo dõi từng kỳ sao kê.
- **Đầu vào:** Thẻ, tháng sao kê, ngày bắt đầu, ngày chốt, ngày đến hạn, dư nợ đầu kỳ, tổng chi, phí/lãi, hoàn tiền, điều chỉnh.
- **Xử lý:** BR-021, BR-022. "Đã thanh toán" tự tính từ dòng tiền trả thẻ.
- **Kết quả:** Dư nợ cuối kỳ, còn phải trả, hạn, trạng thái `UNPAID` / `PARTIAL` / `PAID` / `OVERDUE`.
- **Ngoại lệ:** Dư nợ đầu kỳ khác cuối kỳ trước → yêu cầu lý do. Trả dư → dư nợ âm (dư có).
- **Nghiệm thu:** Sao kê không tự tạo chi tiêu cho danh mục nào.

### FR-020 — Nhắc thanh toán thẻ (P1)
- **Mô tả:** Liệt kê thẻ cần trả trong app.
- **Đầu vào:** Sao kê còn phải trả, ngày đến hạn.
- **Xử lý:** Sắp theo hạn; "sắp đến hạn" khi ≤ 7 ngày (`PROPOSED`, cấu hình được).
- **Kết quả:** Khối cảnh báo trên Dashboard.
- **Ngoại lệ:** Chưa nhập sao kê tháng → "Chưa có sao kê", không suy ra là không nợ.
- **Nghiệm thu:** Không gửi email/SMS ở MVP.

### FR-021 — Dashboard tháng (P0)
- **Mô tả:** Trả lời 14 câu hỏi ở mục 8.1.
- **Đầu vào:** Tháng đang chọn.
- **Xử lý:** Công thức trong ARCHITECTURE.md mục 11.
- **Kết quả:** KPI kèm trạng thái dữ liệu và độ phủ ("x/y danh mục đã cập nhật").
- **Ngoại lệ:** Thiếu dữ liệu → hiện "Chưa cập nhật"/"Chờ cập nhật".
- **Nghiệm thu:** Không KPI "thực tế" nào lấy số kế hoạch để lấp chỗ trống.

### FR-022 — Báo cáo (P1)
- **Mô tả:** Monthly Financial Overview; Budget Allocation & Usage; Expense Category Analysis; Credit Card Overview; Savings Tracker; Investment Performance; Financial Trend (tháng, năm).
- **Đầu vào:** Khoảng tháng, bộ lọc nhóm/quỹ/thẻ.
- **Xử lý:** Tổng hợp từ dữ liệu gốc, không lưu số dẫn xuất thành nguồn thứ hai.
- **Kết quả:** Biểu đồ kèm bảng số.
- **Ngoại lệ:** Tháng thiếu dữ liệu hiện khoảng trống, không vẽ thành 0.
- **Nghiệm thu:** Số báo cáo khớp Dashboard cùng tháng.

### FR-023 — Tài sản ròng ước tính (P0)
- **Mô tả:** Tiền + tiết kiệm + đầu tư − nợ thẻ.
- **Đầu vào:** Snapshot tài khoản, quỹ, thẻ.
- **Xử lý:** BR-027, BR-028.
- **Kết quả:** Số kèm trạng thái `COMPLETE` / `PROVISIONAL` / `INCOMPLETE` và danh sách phần thiếu hoặc cũ.
- **Ngoại lệ:** Chỉ so sánh trực tiếp khi hai tháng đều `COMPLETE`; còn lại phải gắn nhãn.
- **Nghiệm thu:** Không khoản nào được cộng ở hai nguồn.

### FR-024 — Sao lưu, xuất dữ liệu, khôi phục (P0)
- **Mô tả:** Sao lưu tự động và thủ công; tải bản xuất JSON.
- **Đầu vào:** Lịch hoặc nút bấm.
- **Xử lý:** ARCHITECTURE.md mục 15.
- **Kết quả:** Bản sao trên Drive, ngày sao lưu gần nhất hiện trong Settings.
- **Ngoại lệ:** Sao lưu lỗi → cảnh báo trong app.
- **Nghiệm thu:** Đã diễn tập khôi phục thành công trên môi trường DEV.

### FR-025 — Cài đặt và nhật ký (P1)
- **Mô tả:** Cấu hình tên app, tháng bắt đầu, ngưỡng cảnh báo, quỹ tiền lẻ; xem AuditLog; đăng xuất mọi phiên.
- **Đầu vào:** Giá trị cấu hình.
- **Xử lý:** Chỉ khóa nằm trong danh sách cho phép; bí mật không hiển thị và không sửa qua app.
- **Kết quả:** Cấu hình có hiệu lực.
- **Ngoại lệ:** Đổi tháng bắt đầu khi đã có dữ liệu → chặn.
- **Nghiệm thu:** Không bí mật nào được trả về frontend.

### 8.1. Truy vết câu hỏi Dashboard

| Câu hỏi | Chỉ số | Liên quan |
|---|---|---|
| Có bao nhiêu tiền để phân bổ? | `funding_total` | BR-002 |
| Tổng ngân sách chi tiêu? | `expense_planned`, `expense_available` | BR-003 |
| Đã dùng bao nhiêu? | `spent_confirmed`, `spent_estimated` (tách riêng) | BR-004 |
| Còn bao nhiêu? | `remaining_updated` và `available_not_updated` (tách riêng) | BR-006 |
| Danh mục chiếm ngân sách lớn nhất? | Xếp hạng theo `planned` | FR-022 |
| Danh mục vượt ngân sách? | `remaining < 0` | BR-017 |
| Bao nhiêu khoản cố định? | Số dòng `FIXED` và tổng `planned` | BR-003 |
| Tiết kiệm trong tháng? | Gửi − rút; tách phần từ số dư | BR-018 |
| Đầu tư thêm? | Góp − rút | BR-024 |
| Đầu tư tăng hay giảm? | `market_change` | BR-025 |
| Dư nợ mỗi thẻ? | `current_debt` | BR-022 |
| Cần trả thẻ nào? | Danh sách theo hạn | FR-020 |
| Tài sản ròng? | `net_worth` kèm trạng thái | BR-027 |
| So với tháng trước? | Chênh lệch có nhãn độ đầy đủ | BR-028 |

---

## 9. Business Rules

Định dạng mỗi rule: Mô tả · Ưu tiên · Đầu vào · Xử lý · Kết quả · Ngoại lệ · Nghiệm thu.

### BR-001 — Đơn vị tiền và tháng
- **Mô tả:** Chỉ VND, lưu số nguyên đồng. Tháng dạng `YYYY-MM`, múi giờ `Asia/Ho_Chi_Minh`.
- **Ưu tiên:** P0. **Đầu vào:** Số, ngày.
- **Xử lý:** Parse định dạng Việt Nam ở frontend, máy chủ chỉ nhận số nguyên và ngày `YYYY-MM-DD`.
- **Kết quả:** Không sai số thập phân. **Ngoại lệ:** Chuỗi, số lẻ, `NaN`, vượt `Number.MAX_SAFE_INTEGER` bị từ chối.
- **Nghiệm thu:** TC-14.

### BR-002 — Công thức nguồn tiền
- **Mô tả:** `funding_total = Σ FundingSources(month) + rollover_pool(month)`.
- **Ưu tiên:** P0. **Đầu vào:** Dòng nguồn, quyết định `POOL` của tháng trước.
- **Xử lý:** `rollover_pool` chỉ lấy quyết định thuộc lần đóng sổ `COMMITTED`.
- **Kết quả:** `unallocated = funding_total − Σ planned (mọi nhóm)`.
- **Ngoại lệ:** Tiền người khác chuyển vào VPBank **không tự thành nguồn tiền**; người dùng quyết định có thêm hay không.
- **Nghiệm thu:** Không chuyển khoản nội bộ nào tự xuất hiện trong nguồn.

### BR-003 — Ngân sách khả dụng
- **Mô tả:** `available = planned + carry_in`.
- **Ưu tiên:** P0. **Đầu vào:** `planned`, quyết định `SAME_CATEGORY` và `DEFICIT_CARRY` nhắm vào tháng.
- **Xử lý:** `carry_in` luôn được tính lại, không lưu tay; không nằm trong `funding_total`.
- **Kết quả:** `available` có thể âm. **Ngoại lệ:** Chưa có dòng ngân sách tháng đích nhưng có `carry_in` → tự hiện dòng `planned = 0` kèm nhãn.
- **Nghiệm thu:** TC-04.

### BR-004 — Trạng thái dữ liệu chi tiêu
- **Mô tả:** Năm khái niệm tách biệt.

| Khái niệm | Biểu diễn |
|---|---|
| Ngân sách kế hoạch | `planned` |
| Chi tiêu ước tính | bản ghi `ESTIMATED` |
| Chi tiêu đã xác nhận | bản ghi `CONFIRMED` |
| Số dư đã đối soát | `BalanceSnapshot` trạng thái `RECONCILED` (tiền thật), khác với `remaining` (ngân sách) |
| Khoản điều chỉnh | `Adjustments` |

- **Ưu tiên:** P0. **Đầu vào:** Bản ghi chi tiêu. **Xử lý:** Không có bản ghi = `NOT_UPDATED`, `spent = null`.
- **Kết quả:** Tổng luôn tách theo trạng thái. **Ngoại lệ:** Chi bằng 0 phải được nhập rõ.
- **Nghiệm thu:** TC-02.

### BR-005 — Hai cách nhập
- **Mô tả:** `SPENT`: `base_spent = input`. `REMAINING`: `base_spent = basis_available − input`.
- **Ưu tiên:** P0. **Đầu vào:** `input_mode`, `input_value`, `basis_available` (khả dụng tại lúc nhập).
- **Xử lý:** Chỉ lưu một bản ghi mỗi (tháng, danh mục). "Còn lại" nhập vào là số **trước điều chỉnh**.
- **Kết quả:** `spent = base_spent + Σ điều chỉnh ròng`; `remaining = available − spent`.
- **Ngoại lệ:** Nếu `available` đổi sau khi nhập kiểu `REMAINING`, dòng chuyển `NEEDS_REVIEW` và phải xác nhận lại.
- **Nghiệm thu:** Hai cách nhập tương đương cho cùng `spent`.

### BR-006 — Tổng hợp khi dữ liệu chưa đủ
- **Mô tả:** `remaining_updated` chỉ cộng dòng đã có số; dòng chưa cập nhật hiện riêng bằng `available_not_updated`.
- **Ưu tiên:** P0. **Đầu vào:** Dòng chi. **Xử lý:** Không coi `spent = 0`.
- **Kết quả:** Có độ phủ `x/y`. **Ngoại lệ:** Không dòng nào cập nhật → tổng đã chi là "Chưa cập nhật".
- **Nghiệm thu:** TC-02.

### BR-007 — Điều chỉnh không tính hai lần
- **Mô tả:** `net_adj(c) = Σ ADD(c) + Σ RECLASS vào c − Σ RECLASS ra khỏi c`.
- **Ưu tiên:** P0. **Đầu vào:** `Adjustments` trạng thái `ACTIVE`.
- **Xử lý:** `RECLASS` là **một bản ghi** có cả nguồn và đích.
- **Kết quả:** `Σ RECLASS` toàn tháng = 0. **Ngoại lệ:** Hủy bằng `VOIDED`, không xóa.
- **Nghiệm thu:** TC-07.

### BR-008 — Tính tháng cho chi tiêu thẻ (D-06)
- **Mô tả:** Mọi khoản chi nằm trên sao kê có **ngày chốt thuộc tháng M** tính vào ngân sách tháng M. Chi bằng debit/tiền mặt tính theo ngày chi trong tháng dương lịch.
- **Ưu tiên:** P0. **Đầu vào:** Sao kê chốt trong tháng M.
- **Xử lý:** Người dùng cộng số cho danh mục theo quy tắc này; app nhắc ngay trên form và hiện khoảng ngày của sao kê.
- **Kết quả:** Ngân sách tháng, kỳ sao kê và ngày trả là ba trường riêng.
- **Ngoại lệ:** Quẹt sau ngày chốt của tháng M → thuộc tháng M+1. Sao kê chưa phát hành lúc đóng sổ → để `ESTIMATED` và hoãn đóng sổ cho đến khi có.
- **Nghiệm thu:** Chu kỳ 21/10–20/11 thuộc ngân sách tháng 11; khoản quẹt 28/11 thuộc tháng 12 (ví dụ giả định với ngày chốt 20).
- **Lưu ý:** Ngân sách tháng của thẻ lệch với tháng dương lịch; báo cáo phải ghi chú điều này.

### BR-009 — Trả nợ thẻ không phải chi tiêu
- **Mô tả:** `CARD_PAYMENT` chỉ giảm nợ thẻ (và tiền ở tài khoản trả, thể hiện qua snapshot).
- **Ưu tiên:** P0. **Đầu vào:** Movement trả thẻ. **Xử lý:** Không vào `spent`, không vào thu nhập.
- **Kết quả:** Tổng chi không đổi. **Ngoại lệ:** Phí, lãi thẻ là chi phí thật: người dùng đưa vào một danh mục bằng số tổng hoặc `ADD`.
- **Nghiệm thu:** TC-06.

### BR-010 — Dư nợ không tự thành chi tiêu
- **Mô tả:** Tổng chi trên sao kê không tự chia vào danh mục.
- **Ưu tiên:** P0. **Đầu vào:** Sao kê. **Xử lý:** Chỉ hiện đối chiếu tham khảo.
- **Kết quả:** Chi tiêu chỉ đến từ `CategoryActuals` và `Adjustments`.
- **Ngoại lệ:** Dư nợ mang từ trước tháng bắt đầu dùng app không được tính là chi.
- **Nghiệm thu:** Nhập sao kê không đổi KPI chi tiêu.

### BR-011 — Chuyển tiền không phải thu nhập hay chi tiêu
- **Mô tả:** `INTERNAL_TRANSFER`, `FUND_DEPOSIT`, `FUND_WITHDRAW`, `FUND_TRANSFER`, `CARD_PAYMENT` không vào thu nhập và không vào chi tiêu tiêu dùng.
- **Ưu tiên:** P0. **Đầu vào:** Movements. **Xử lý:** Báo cáo tiêu dùng chỉ lấy nhóm `FIXED`, `VARIABLE`.
- **Kết quả:** Tiết kiệm và đầu tư hiển thị ở mục riêng. **Ngoại lệ:** Rút tiết kiệm để chi → `SAVINGS_DRAW` trong nguồn tiền, không tính là thu nhập.
- **Nghiệm thu:** TC-05, TC-15.

### BR-012 — Điều kiện đóng sổ
- **Mô tả:** (a) Tháng trước đã đóng (trừ tháng đầu); (b) mọi dòng chi có khả dụng khác 0 hoặc đã có số đều `CONFIRMED`, không `NEEDS_REVIEW`; (c) `unallocated ≥ 0`; (d) mọi số dư khác 0 đã có quyết định; (e) đủ snapshot tài khoản hoặc đã xác nhận bỏ qua.
- **Ưu tiên:** P0. **Đầu vào:** Trạng thái tháng. **Xử lý:** Kiểm tra ở máy chủ.
- **Kết quả:** Cho hoặc chặn kèm danh sách lỗi.
- **Ngoại lệ:** Số chốt quỹ (về ngày 1–10) **không** là điều kiện đóng sổ. Đóng trước ngày cuối tháng cần xác nhận thêm.
- **Nghiệm thu:** TC-01, TC-02.

### BR-013 — Dòng số dư tại đóng sổ
- **Mô tả:** Với nhóm chi: `leftover = available − spent`. Với `SAVINGS`/`INVESTMENT`: `leftover = available − net_contribution`. Có thêm một dòng "Chưa phân bổ" = `unallocated`.
- **Ưu tiên:** P0. **Đầu vào:** Số tháng. **Xử lý:** Tính ở máy chủ tại thời điểm đóng.
- **Kết quả:** Mỗi dòng được xử lý đúng một lần.
- **Ngoại lệ:** Dòng `unallocated` chỉ được chọn `POOL`, `RESERVE`, `SAVINGS`. Dòng tiết kiệm/đầu tư chưa góp phải được người dùng xác nhận số thực tế (kể cả 0) trước khi đóng.
- **Nghiệm thu:** TC-04.

### BR-014 — Phân bổ đủ và không trùng
- **Mô tả:** `Σ amount(đích) = leftover` với `leftover > 0`.
- **Ưu tiên:** P0. **Đầu vào:** Quyết định. **Xử lý:** Chỉ một lần đóng sổ `COMMITTED` đang hiệu lực mỗi tháng.
- **Kết quả:** Không đồng nào được phân bổ hai lần. **Ngoại lệ:** Gửi lặp trả về kết quả cũ (`request_id`).
- **Nghiệm thu:** TC-05.

### BR-015 — Ý nghĩa bốn đích
- **Mô tả:** Mỗi đích của số dư dương có tác động riêng theo bảng dưới.

| Đích | Tác động |
|---|---|
| `SAME_CATEGORY` | Cộng vào `carry_in` của danh mục (hoặc danh mục nhận được chọn) tháng sau |
| `POOL` | Vào `rollover_pool`, tức là một phần nguồn tiền tháng sau để chia lại |
| `SAVINGS` | Tạo lệnh chờ chuyển vào quỹ đã chọn (mặc định gợi ý quỹ tiền lẻ) |
| `RESERVE` | Vào "khoản giữ lại chưa phân bổ"; không tự vào tháng nào cho đến khi dùng `RESERVE_DRAW` |

- **Ưu tiên:** P0. **Đầu vào:** Lựa chọn người dùng. **Xử lý:** Mỗi quyết định có đúng một đích. **Kết quả:** Truy vết được. **Ngoại lệ:** `reserve_balance` không được âm. **Nghiệm thu:** TC-04, TC-05.

### BR-016 — Ngân sách dư không phải tiền mặt
- **Mô tả:** `remaining`, `carry_in`, `reserve_balance` là con số ngân sách. Không cộng vào tài sản ròng.
- **Ưu tiên:** P0. **Đầu vào:** Số ngân sách, snapshot. **Xử lý:** Màn đóng sổ hiện đối chiếu tham khảo giữa tổng tiền thật và tổng số dư định phân bổ, không ép bằng nhau.
- **Kết quả:** Cảnh báo khi số định chuyển tiết kiệm lớn hơn tiền thật đã nhập. **Ngoại lệ:** Thiếu snapshot → không đối chiếu.
- **Nghiệm thu:** TC-15.

### BR-017 — Vượt ngân sách (D-05)
- **Mô tả:** `leftover < 0` tạo quyết định `DEFICIT_CARRY` bằng đúng `|leftover|`, trừ vào cùng danh mục tháng sau.
- **Ưu tiên:** P0. **Đầu vào:** Dòng âm. **Xử lý:** Chi tiêu vẫn thuộc tháng M; tháng M+1 chỉ giảm `available`, không tăng `spent`.
- **Kết quả:** Số âm và cảnh báo rõ. **Ngoại lệ:** Khoản trừ lớn hơn `planned` tháng sau → `available` âm, tiếp tục chuyển nếu vẫn âm lúc đóng. Danh mục ngừng dùng → chọn danh mục nhận. Không bù trừ ngầm giữa các danh mục.
- **Nghiệm thu:** TC-03.

### BR-018 — Chuyển số dư sang tiết kiệm
- **Mô tả:** Quỹ chỉ tăng khi có movement xác nhận (FR-014). Movement này **không** tính vào "thực tế" của danh mục tiết kiệm trong bất kỳ tháng nào; báo cáo ghi ở dòng "Tiết kiệm từ số dư".
- **Ưu tiên:** P0. **Đầu vào:** Quyết định `PENDING_TRANSFER`. **Xử lý:** `source_decision_id` duy nhất. **Kết quả:** Không đếm đôi.
- **Ngoại lệ:** Số chuyển thật phải bằng số quyết định ở MVP; muốn khác thì mở lại tháng.
- **Nghiệm thu:** TC-05.

### BR-019 — Mở lại tháng
- **Mô tả:** Mở theo thứ tự từ tháng đóng mới nhất về trước.
- **Ưu tiên:** P0. **Đầu vào:** Lý do, xác nhận. **Xử lý:** Lần đóng thành `VOIDED`; quyết định thành `VOIDED`; số dẫn xuất tháng sau tự tính lại; dòng `REMAINING` bị ảnh hưởng thành `NEEDS_REVIEW`. `RESERVE_DRAW` làm khoản giữ lại âm → chặn cho đến khi sửa.
- **Kết quả:** Lịch sử còn nguyên. **Ngoại lệ:** Movement đã xác nhận từ số dư vẫn giữ (tiền đã chuyển thật). Khi đóng lại, phần `SAVINGS` mới phải bằng hoặc lớn hơn số đã chuyển; phần đã chuyển thành một quyết định `COMPLETED` cùng số tiền, gắn lại với movement cũ (cùng quỹ), phần thêm tạo lệnh chờ mới. Nếu thực tế chưa chuyển, người dùng hủy movement kèm lý do trước.
- **Nghiệm thu:** TC-12.

### BR-020 — Bảo vệ tháng đã đóng
- **Mô tả:** Không sửa nguồn tiền, ngân sách, chi tiêu, điều chỉnh, snapshot tài khoản, dòng tiền có `budget_month` đã đóng.
- **Ưu tiên:** P0. **Đầu vào:** Lệnh ghi. **Xử lý:** Máy chủ từ chối. **Kết quả:** Lỗi `MONTH_LOCKED`.
- **Ngoại lệ được phép:** Nhập **lần đầu** số chốt quỹ hoặc sao kê còn thiếu; ghi trả thẻ (`CARD_PAYMENT`) theo ngày trả thực; xác nhận chuyển tiết kiệm đang chờ. Sửa số chốt/sao kê đã có cần lý do và ghi AuditLog.
- **Nghiệm thu:** TC-10, TC-12.

### BR-021 — Công thức sao kê
- **Mô tả:** `closing_balance = opening_balance + charges + fees_interest − refunds + adjustment − payments_in_cycle`.
- **Ưu tiên:** P0. **Đầu vào:** Sao kê; `payments_in_cycle` = trả thẻ có ngày trong `[period_start, closing_date]`.
- **Xử lý:** `charges` không gồm phí/lãi.
- **Kết quả:** Có thể đối chiếu với số trên sao kê (`reported_closing_balance`).
- **Ngoại lệ:** Lệch → yêu cầu sửa số hoặc nhập `adjustment` kèm lý do. Ngày chốt 29–31 ở tháng ngắn dùng ngày cuối tháng.
- **Nghiệm thu:** Khớp số sao kê từng đồng.

### BR-022 — Còn phải trả và dư nợ hiện tại
- **Mô tả:** `statement_due = max(0, closing_balance − payments_after_closing)` (đến hết ngày chốt kế tiếp). `current_debt = closing_balance (sao kê mới nhất) − payments_after_closing`.
- **Ưu tiên:** P0. **Đầu vào:** Sao kê, movements. **Xử lý:** Mỗi lần trả được xếp theo ngày, không gắn tay vào hai kỳ.
- **Kết quả:** `current_debt` chưa gồm khoản quẹt sau ngày chốt.
- **Ngoại lệ:** Chưa có sao kê nào → "Chưa cập nhật".
- **Nghiệm thu:** TC-06.

### BR-023 — Công thức quỹ tiết kiệm
- **Mô tả:** `expected = opening + deposits − withdrawals + interest + adjustment`.
- **Ưu tiên:** P0. **Đầu vào:** Snapshot trước, movements trong khoảng `(prev_as_of, as_of]`.
- **Xử lý:** `difference = reported_value − expected`.
- **Kết quả:** `reported_value` là số dư cuối kỳ; `difference` phải bằng 0 sau khi gán lãi/điều chỉnh.
- **Ngoại lệ:** Chưa có snapshot → "Chờ cập nhật"; chỉ hiện "Số tạm tính từ dòng tiền" có nhãn riêng.
- **Nghiệm thu:** TC-08.

### BR-024 — Ba mốc thời gian của dữ liệu quỹ
- **Mô tả:** `report_month`, `as_of_date`, `entered_at` độc lập. Báo cáo dùng `report_month`; tính dòng tiền dùng `effective_date` so với `as_of_date`.
- **Ưu tiên:** P0. **Đầu vào:** Snapshot, movements.
- **Xử lý:** Gợi ý `report_month` = tháng của `as_of_date`.
- **Kết quả:** Một snapshot hiệu lực mỗi (quỹ, tháng). Movement có `effective_date` (ngày quỹ ghi nhận tiền) khác với `budget_month` (tháng ngân sách chịu khoản góp).
- **Ngoại lệ:** Tiền chuyển đi cuối tháng 11 nhưng quỹ ghi nhận đầu tháng 12 → `budget_month = 2026-11`, `effective_date` trong tháng 12.
- **Nghiệm thu:** TC-10.

### BR-025 — Biến động đầu tư
- **Mô tả:** `market_change = V1 − V0 − contributions + withdrawals`.
- **Ưu tiên:** P0. **Đầu vào:** Hai snapshot, dòng tiền giữa hai `as_of_date`.
- **Xử lý:** Tiền góp thêm không bao giờ là lãi.
- **Kết quả:** `net_invested = opening_cost_basis + Σ góp − Σ rút`; `pnl = V − net_invested`. Chưa từng rút thì nhãn "Lãi/lỗ chưa thực hiện"; đã từng rút thì nhãn "Lãi/lỗ ròng theo dòng tiền" (không tách được phần đã thực hiện).
- **Ngoại lệ:** Không biết `opening_cost_basis` → chỉ hiện "Lãi/lỗ từ khi theo dõi" = `V − opening_value − Σ góp + Σ rút`. Thiếu tháng giữa → biến động ghi rõ "gộp nhiều tháng".
- **Nghiệm thu:** TC-08, TC-09.

### BR-026 — Tỷ suất ước tính
- **Mô tả:** Modified Dietz cho một kỳ: `R = (V1 − V0 − F) / (V0 + Σ w_i·F_i)`, `F_i` góp dương rút âm, `w_i = (D − d_i)/D`.
- **Ưu tiên:** P1. **Đầu vào:** `D` = số ngày giữa hai `as_of_date`, `d_i` = số ngày từ đầu kỳ đến dòng tiền.
- **Xử lý:** Gắn nhãn "Ước tính (Modified Dietz)".
- **Kết quả:** Phần trăm làm tròn 2 chữ số khi hiển thị.
- **Ngoại lệ:** Không hiện % nếu thiếu `V0`, `D ≤ 0`, mẫu số ≤ 0, dòng tiền là số gộp không rõ ngày (`date_precision = MONTH`) hoặc thiếu snapshot giữa kỳ. Khi đó chỉ hiện bằng tiền. Không nối chuỗi thành tỷ suất năm ở MVP.
- **Nghiệm thu:** TC-09.

### BR-027 — Tài sản ròng
- **Mô tả:** `net_worth = Σ số dư tài khoản tiền + Σ giá trị quỹ tiết kiệm + Σ giá trị quỹ đầu tư − Σ nợ thẻ`, với nợ thẻ tại cuối tháng = `closing_balance − trả sau chốt đến cuối tháng + unbilled_amount`.
- **Ưu tiên:** P0. **Đầu vào:** `BalanceSnapshots`, `FundSnapshots`, sao kê.
- **Xử lý:** Mỗi đồng chỉ nằm ở một nơi. Tiền đã ghi trong quỹ phải **loại khỏi** số dư tài khoản khi nhập snapshot (form có cảnh báo).
- **Kết quả:** `COMPLETE`: đủ và đúng kỳ. `PROVISIONAL`: có quỹ đang dùng số kỳ cũ hoặc đang chờ. `INCOMPLETE`: thiếu snapshot tài khoản, thiếu sao kê, hoặc thiếu `unbilled_amount`.
- **Ngoại lệ:** Quỹ dùng số kỳ cũ được cộng/trừ dòng tiền phát sinh sau mốc đó và vẫn gắn nhãn tạm tính. Thiếu thành phần thì liệt kê tên phần thiếu, không thay bằng 0 một cách im lặng. Ngân sách dư và khoản giữ lại không được cộng.
- **Nghiệm thu:** TC-13, TC-15.

### BR-028 — So sánh theo tháng
- **Mô tả:** Chênh lệch chỉ gọi là so sánh đầy đủ khi cả hai tháng đủ dữ liệu.
- **Ưu tiên:** P1. **Đầu vào:** Chỉ số hai tháng. **Xử lý:** Gắn nhãn độ đầy đủ.
- **Kết quả:** Số tiền chênh; % khi mẫu số > 0.
- **Ngoại lệ:** Mẫu số 0 hoặc âm → không hiện %. Thay đổi tài sản ròng không được gọi là "lợi nhuận".
- **Nghiệm thu:** TC-02, TC-09.

### BR-029 — Bảo toàn lịch sử
- **Mô tả:** Không xóa cứng dữ liệu tài chính. Dùng `status` và AuditLog.
- **Ưu tiên:** P0. **Đầu vào:** Lệnh sửa/hủy. **Xử lý:** Tham chiếu bằng ID. **Kết quả:** Đổi tên không phá liên kết.
- **Ngoại lệ:** Xóa cứng chỉ cho bản ghi cấu hình chưa từng được tham chiếu, có xác nhận.
- **Nghiệm thu:** TC-11.

### BR-030 — Độ chính xác của số tổng hợp
- **Mô tả:** Số tổng do người dùng nhập không có độ chính xác như sổ giao dịch.
- **Ưu tiên:** P0. **Đầu vào:** Mọi báo cáo. **Xử lý:** Không phân tích theo ngày, theo cửa hàng; không phân bổ chi theo tài khoản từ số danh mục.
- **Kết quả:** Báo cáo "chi theo tài khoản mặc định" phải ghi "theo cấu hình, không phải số thực theo tài khoản".
- **Ngoại lệ:** Không có.
- **Nghiệm thu:** Không báo cáo nào tuyên bố tổng chi thật theo từng tài khoản.

---

## 10. Data Requirements

- Thực thể, trường, ràng buộc, ví dụ bản ghi: **ARCHITECTURE.md mục 8–9** (nguồn duy nhất).
- Chỉ lưu dữ liệu đầu vào và quyết định; số dẫn xuất được tính lại.
- Mọi bản ghi có ID bất biến, `created_at`, `updated_at`, `version`.
- Không lưu số thẻ, số tài khoản ngân hàng, mật khẩu, OTP.

### 10.1. Mười vấn đề dữ liệu bắt buộc

| # | Vấn đề | Cơ chế |
|---|---|---|
| 1 | Tính hai lần khi trả thẻ | BR-009: `CARD_PAYMENT` không vào chi tiêu |
| 2 | Chuyển nội bộ thành thu nhập | BR-011; thu nhập chỉ từ `SALARY`, `OTHER_INCOME` |
| 3 | Gửi tiết kiệm thành chi tiêu | Nhóm `SAVINGS` ngoài tổng tiêu dùng |
| 4 | Tiền góp thành lợi nhuận | BR-025 |
| 5 | Phân bổ trùng số dư | BR-014, BR-018, `request_id`, `COMMITTED` |
| 6 | Chi tiêu khác số dư thật | `remaining` và `BalanceSnapshot` là hai thực thể (BR-016) |
| 7 | Tháng ngân sách khác kỳ sao kê | BR-008, BR-021: trường riêng |
| 8 | Sửa lịch sử có kiểm soát | BR-019, BR-020, AuditLog |
| 9 | Đổi danh mục/tài khoản | BR-029 |
| 10 | Giả định quá độ chính xác | BR-026, BR-030 |

## 11. Non-Functional Requirements

| Mã | Yêu cầu | Mục tiêu |
|---|---|---|
| NFR-01 | Chi phí | Không dịch vụ trả phí khi chưa được duyệt |
| NFR-02 | Thiết bị | Dùng được ở 375, 768, 1440 px |
| NFR-03 | Trình duyệt | 2 phiên bản mới nhất của Chrome, Safari, Edge (`PROPOSED`) |
| NFR-04 | Hiệu năng | Tải dữ liệu một tháng bằng một request gộp; mục tiêu ≤ 5 giây ở mạng bình thường (`PROPOSED`, phải đo) |
| NFR-05 | Bảo mật | ARCHITECTURE.md mục 12–13; qua checklist trước khi nhập dữ liệu thật |
| NFR-06 | Toàn vẹn | Ghi có khóa, chống gửi lặp, kiểm tra phiên bản |
| NFR-07 | Sao lưu | Tự động hằng tuần và sau mỗi lần đóng sổ (`PROPOSED`) |
| NFR-08 | Ngôn ngữ | Giao diện tiếng Việt; `1.000.000 ₫`; `dd/mm/yyyy` |
| NFR-09 | Truy cập | Theo DESIGN.md mục 16 |
| NFR-10 | Bảo trì | Logic tài chính là hàm thuần, có kiểm thử tự động |
| NFR-11 | Ngoại tuyến | Không hỗ trợ ghi ngoại tuyến ở MVP; báo lỗi rõ |

## 12. User Stories

| Mã | Story | FR |
|---|---|---|
| US-01 | Tôi muốn chỉ mình tôi xem được dữ liệu | FR-001 |
| US-02 | Tôi muốn thêm, đổi, ngừng thẻ mà không mất lịch sử | FR-002, FR-004 |
| US-03 | Tôi muốn tự tổ chức danh mục | FR-003 |
| US-04 | Đầu tháng tôi muốn cộng các nguồn tiền rồi chia | FR-005, FR-006 |
| US-05 | Tôi muốn sao chép ngân sách tháng trước | FR-007 |
| US-06 | Tôi chỉ muốn nhập số còn lại hoặc số đã chi | FR-008, FR-009 |
| US-07 | Khi thẻ VIB mua điện máy, tôi muốn chuyển số đó đúng danh mục | FR-010 |
| US-08 | Cuối tháng tôi muốn đối soát và đóng sổ | FR-011, FR-012 |
| US-09 | Tôi muốn tự chia số dư | FR-013, FR-014 |
| US-10 | Tôi muốn sửa sai tháng cũ một cách có dấu vết | FR-015 |
| US-11 | Tôi muốn biết nợ thẻ và hạn trả | FR-019, FR-020 |
| US-12 | Tôi muốn thấy tiết kiệm tăng giảm | FR-016, FR-017 |
| US-13 | Tôi muốn biết quỹ lãi hay lỗ, không lẫn tiền góp | FR-018 |
| US-14 | Tôi muốn một Dashboard trả lời nhanh | FR-021, FR-022, FR-023 |
| US-15 | Tôi muốn sao lưu và khôi phục được | FR-024, FR-025 |

## 13. Acceptance Criteria

Tiêu chí từng yêu cầu nằm ở mục 8 và 9. Tiêu chí nghiệm thu sản phẩm:

- AC-01: Chạy trọn một tháng (lập → cập nhật → đóng sổ → tháng sau) **không nhập giao dịch lẻ nào bắt buộc**.
- AC-02: 15 tình huống TC-01…TC-15 (TASKS.md mục 8) đạt, có bằng chứng chạy thật.
- AC-03: Request không xác thực không lấy được dữ liệu.
- AC-04: Khôi phục được từ bản sao lưu trên DEV.
- AC-05: Dùng được trên 375 px.
- AC-06: Đối chiếu tay một tháng dữ liệu thật khớp từng đồng với app.

## 14. MVP Scope

**Trong MVP:** mọi FR P0 và P1 (FR-001 đến FR-025).
**Thứ tự cắt giảm nếu cần (phải được duyệt):** báo cáo xu hướng theo năm trong FR-022, rồi tỷ suất Modified Dietz (BR-026).
**Ngoài MVP:** giao dịch chi tiết, nhập file sao kê, đa tiền tệ, nhiều người dùng, thông báo đẩy/email, dark mode, PWA ngoại tuyến.

## 15. Future Enhancements

| Mã | Ý tưởng |
|---|---|
| FE-01 | Nhập lịch sử từ CSV/Excel có xem trước |
| FE-02 | Email nhắc hạn thẻ bằng trigger |
| FE-03 | Mục tiêu tiết kiệm có tiến độ |
| FE-04 | XIRR khi dữ liệu dòng tiền đủ ngày |
| FE-05 | Dark mode, PWA |
| FE-06 | Ghi chú giao dịch lẻ **tùy chọn**, không ảnh hưởng số tổng |
| FE-07 | Chuyển sang database khác (xem ADR-002) |

## 16. Assumptions & Open Questions

### 16.1. Giả định

Cả 9 giả định được người dùng duyệt ở T-002 ngày 30/11/2026. Muốn đổi phải được người dùng xác nhận lại.

| Mã | Giả định | Trạng thái |
|---|---|---|
| A-01 | Một người dùng; đăng nhập bằng một mật khẩu riêng (sửa từ "một tài khoản Google `@gmail.com`" theo D-12) | APPROVED |
| A-02 | Quỹ tiết kiệm và đầu tư quản lý ở module Quỹ, không tạo thêm trong Accounts | APPROVED |
| A-03 | Không nhập dữ liệu lịch sử trước tháng bắt đầu; chỉ nhập giá trị mở đầu | APPROVED |
| A-04 | Ngưỡng "gần chạm ngân sách" = đã chi ≥ 80% khả dụng (giá trị mặc định, đổi được trong Cài đặt) | APPROVED |
| A-05 | Ngưỡng "sắp đến hạn thẻ" = 7 ngày (giá trị mặc định, đổi được trong Cài đặt) | APPROVED |
| A-06 | Phiên đăng nhập 8 giờ | APPROVED |
| A-07 | Giữ 12 bản sao lưu gần nhất, thêm bản cuối mỗi năm | APPROVED |
| A-08 | Đóng sổ yêu cầu mọi dòng chi `CONFIRMED` | APPROVED |
| A-09 | Số chuyển tiết kiệm thật bằng đúng số quyết định (BR-018) | APPROVED |

### 16.2. Câu hỏi mở

| Mã | Câu hỏi | Cần trước task | Trạng thái |
|---|---|---|---|
| OQ-01 | Tên app chính thức? | T-301 | Mở |
| OQ-02 | Tháng bắt đầu dùng app? Có cần nhập lịch sử không? | T-501 | **Đã trả lời 30/11/2026:** người dùng chọn trong Cài đặt, mặc định `2026-12`; không nhập lịch sử (D-13) |
| OQ-03 | Ngày chốt sao kê và ngày đến hạn của từng thẻ (nhập trong app, không đưa vào repo) | Khi nhập dữ liệu thật | Mở |
| OQ-04 | Chấp nhận cách xác thực dùng `tokeninfo` lúc đăng nhập (ADR-004) hay yêu cầu xác minh chữ ký trong code? | T-104 | **Không còn áp dụng 30/11/2026:** đổi sang mật khẩu riêng (D-12) |
| OQ-05 | Tên repo? Có chấp nhận để bộ tài liệu này trong repo public không? | T-101 | **Đã trả lời 30/11/2026:** tên `monthly-finance` (D-10). Ban đầu chọn Private; sau đó (T-102) người dùng chuyển repo sang **Public** và chấp nhận tài liệu công khai (D-15) |
| OQ-06 | Duyệt các mã màu, font, icon trong DESIGN.md? | T-301 | Mở |
| OQ-07 | Duyệt các giả định A-04 đến A-09? | T-501, T-701, T-1202 | **Đã trả lời 30/11/2026:** duyệt A-01…A-09 và ADR-003…ADR-011 (D-14) |
| OQ-08 | Phí và lãi thẻ ghi vào danh mục nào? | T-601 | Mở |
| OQ-09 | Tên repo Public chứa `web/` và cách đồng bộ `web/` từ repo private sang đó? | T-102 | **Không còn áp dụng 30/11/2026:** chỉ dùng một repo Public (D-15) |
