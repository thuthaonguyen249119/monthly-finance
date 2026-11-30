# Personal Finance Hub (monthly-finance)

Web app quản lý tài chính cá nhân theo ngân sách tháng, cho một người dùng. Repo này để **Private** và chứa tài liệu cùng mã nguồn. Giao diện (`web/`) được publish qua một repo Public riêng (ADR-011).

**Trạng thái:** đang dựng khung. Xem tiến độ ở [PROGRESS.md](PROGRESS.md).

## Tài liệu
Đọc theo thứ tự: [RULES.md](RULES.md) → [PROGRESS.md](PROGRESS.md) → [TASKS.md](TASKS.md) → [PRD.md](PRD.md) → [ARCHITECTURE.md](ARCHITECTURE.md) / [DESIGN.md](DESIGN.md). Hướng dẫn triển khai: [SETUP_GUIDE.md](SETUP_GUIDE.md).

## Cấu trúc
| Thư mục | Nội dung |
|---|---|
| `web/` | Giao diện tĩnh (HTML, CSS, JS module) |
| `apps-script/` | Backend Google Apps Script (file `.gs` phẳng) |
| `tests/` | Kiểm thử công thức bằng Node, chỉ dùng dữ liệu giả `[TEST]` |

## Không bao giờ đưa vào repo
Bí mật, mật khẩu, ID Sheet/thư mục, email, dữ liệu tài chính thật, file xuất, bản sao lưu, `.clasprc.json`. Xem `.gitignore` và RULES.md mục 3, 8.
