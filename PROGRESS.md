# PROGRESS.md — Nhật ký tiến độ

## 1. Project Status
**Documentation / Not Implemented.** Chưa có source code, chưa có database, chưa deploy. Chưa tính năng nào hoàn thành.

## 2. Current Phase
Phase 0: Documentation & Requirement Validation. Tài liệu đã soạn, **chờ người dùng duyệt**.

## 3. Last Updated
30/11/2026

## 4. Completed Tasks

| Task | Ngày | Bằng chứng |
|---|---|---|
| T-001 Soạn bộ tài liệu | 30/11/2026 | 7 file; kết quả kiểm tự động ở mục 10. "Hoàn thành" nghĩa là đã soạn và kiểm cấu trúc, **chưa phải đã được duyệt** |

## 5. In-Progress Tasks
Không có.

## 6. Blocked Tasks
Không có. Các task sau T-002 đang chờ phụ thuộc.

## 7. Known Issues và điểm cần chú ý

| Mã | Nội dung | Xử lý |
|---|---|---|
| KI-01 | Chưa chứng minh gọi được Apps Script từ GitHub Pages | T-103 |
| KI-02 | Endpoint phải mở cho request ẩn danh; an toàn phụ thuộc code xác thực | ADR-003, checklist 13.3 |
| KI-03 | `tokeninfo` được Google ghi là dành cho phát triển, gỡ lỗi | OQ-04, ADR-004 |
| KI-04 | Chi thẻ theo tháng chốt sao kê nên lệch tháng dương lịch; tài sản ròng cần nhập khoản chưa sao kê | BR-008, BR-027 |
| KI-05 | Người dùng tự cộng số theo danh mục; hệ thống không kiểm chứng được độ đúng của số tổng | BR-030 |
| KI-06 | Giới hạn Supabase/Firebase/GitHub/Apps Script có thể đổi; một số mục còn `VERIFY` | ARCHITECTURE 3 |
| KI-07 | Màu, font là PROPOSED; mã màu Amazon lấy từ nguồn bên thứ ba | OQ-06 |
| KI-08 | SETUP_GUIDE chưa được chạy thử | Cập nhật trong T-101 đến T-201 |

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

Chưa duyệt: A-01…A-09, ADR-003…ADR-010, mọi design token (PRD mục 16, ARCHITECTURE 19, DESIGN).

## 9. Files Changed

| Ngày | File | Thay đổi |
|---|---|---|
| 30/11/2026 | PRD.md, ARCHITECTURE.md, DESIGN.md, RULES.md, TASKS.md, PROGRESS.md, SETUP_GUIDE.md | Tạo mới, phiên bản 0.1 |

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
**T-002:** bạn đọc và duyệt tài liệu. Ưu tiên trả lời OQ-02 (tháng bắt đầu), OQ-04 (cách xác thực), OQ-05 (tên repo, có để tài liệu public không), OQ-07 (các giả định). Sau đó là T-101.

## 12. Session Handoff Notes
- Đọc theo thứ tự: RULES → PROGRESS → TASKS → PRD → ARCHITECTURE/DESIGN.
- Không viết code khi T-002 chưa xong.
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
