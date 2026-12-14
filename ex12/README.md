# Bài 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

Môn: **CSE122 — Lập trình Web** · Trường Đại học Thăng Long

## Mô tả

Ứng dụng web nhỏ hiển thị **tờ lịch bloc** theo ngày người dùng nhập:

- Khung tờ lịch gồm Năm (đỏ), Tháng (xanh), Số ngày (đỏ, cỡ lớn) và Thứ trong tuần (tiếng Việt, sinh bởi `Intl.DateTimeFormat("vi-VN")`).
- Dòng **lời chào tự động** theo giờ hiện tại của máy: *Chào buổi sáng / buổi chiều / buổi tối*.
- Biểu mẫu nhập Ngày – Tháng – Năm, nút **In lịch** cập nhật tức thì không tải lại trang.
- **Kiểm tra ngày không hợp lệ** (ví dụ 31/02): hiển thị thông báo lỗi, không làm "trôi" sang tháng sau.
- CSS dùng **biến trong `:root`**, hỗ trợ **dark mode** (`prefers-color-scheme`), **responsive** (`@media max-width: 480px`), `:focus-visible` cho nút/ô nhập.
- HTML dùng thẻ **ngữ nghĩa** (`main`, `section`, `form`) và thuộc tính **ARIA** (`aria-label`, `aria-live`, `role="alert"`).

## Cấu trúc thư mục

```
ex12/
├── index.html          # Trang chính
├── css/
│   └── style.css       # Toàn bộ CSS (biến màu, dark mode, responsive)
├── js/
│   └── script.js       # Logic tờ lịch, lời chào, validate ngày (ES6)
├── images/
│   ├── background.gif  # Ảnh nền lặp (Nen.gif trong tài liệu cũ)
│   └── screenshot.png  # Ảnh chụp giao diện
└── README.md
```

## Cách chạy

Không cần cài đặt hay build — chỉ cần trình duyệt:

```bash
# Cách 1: mở trực tiếp
start index.html          # Windows
open index.html           # macOS

# Cách 2: chạy web server tĩnh (khuyến nghị)
npx serve .
# hoặc
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000` (nếu dùng web server).

## Cách sử dụng

1. Trang mở ra hiển thị **tờ lịch của hôm nay** kèm lời chào theo giờ.
2. Nhập **Ngày / Tháng / Năm** cần xem vào biểu mẫu bên dưới.
3. Bấm **In lịch** (hoặc phím Enter) — tờ lịch cập nhật ngay.
4. Nếu nhập ngày không tồn tại (31/02, 30/02, 32/01…), ứng dụng hiển thị dòng thông báo đỏ và giữ nguyên tờ lịch cũ.

## Ảnh chụp minh họa

![Giao diện tờ lịch](images/screenshot.png)

## Thông tin tác giả

- Họ tên: **Lê Đức Hải**
- Mã sinh viên: **2551271145**
- Repository: <https://github.com/leduchai-web/cse122-2551271145>
- Lớp/Môn: CSE122 — Lập trình Web, Đại học Thăng Long
