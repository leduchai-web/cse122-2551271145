# Bài 13 — Đồng hồ số điện tử thời gian thực (setInterval)

Môn: **CSE122 — Lập trình Web** · Trường Đại học Thăng Long

## Description

Đồng hồ điện tử hiển thị **Giờ : Phút : Giây** bằng 6 ảnh GIF chữ số
(`images/00.gif` … `images/09.gif`, kích thước gốc 16×21, phóng lên 84px với
`image-rendering: pixelated` cho phong cách LED) và 2 dấu hai chấm
(`images/haicham.gif`) nhấp nháy mỗi giây.

- Đồng hồ chạy ngay khi mở trang, tự cập nhật mỗi giây.
- JS **tự lập lịch bằng `setTimeout(capNhat, 1000 - Date.now() % 1000)`** nên
  luôn khớp ranh giới giây thật của hệ thống, không trôi nhịp; animation của
  dấu hai chấm được khởi động lại đúng mốc giây để chớp đồng bộ với số nhảy.
- **Lời chào theo thời điểm** trong hộp trắng chữ đỏ: *Chào buổi sáng!*
  (< 12h), *Chào buổi chiều!* (12–18h), *Chào buổi tối!* (≥ 18h).
- HTML ngữ nghĩa: `<main>`, `<section aria-label="Đồng hồ điện tử">`,
  `<section aria-label="Lời chào…">`; mọi `<img>` khai báo `width/height`
  chống nhảy layout; script nạp bằng `defer` trong `<head>`.
- CSS dùng biến `:root` (`--nen-dong-ho`, `--nen-loi-chao`, `--mau-loi-chao`),
  font monospace theo phong cách đồng hồ số, `@media (max-width: 700px)` thu
  nhỏ chữ số cho màn hình điện thoại.
- JavaScript ES6: arrow function, template literal, destructuring, `Array.map`.

## Installation

```bash
git clone https://github.com/leduchai-web/cse122-2551271145.git
cd cse122-2551271145/ex13
```

Không cần build hay cài dependency.

## Usage

```bash
# Cách 1: mở file trực tiếp
start index.html        # Windows
open index.html         # macOS

# Cách 2: web server tĩnh
npx serve .
```

1. Trang tự động hiển thị giờ hiện tại và nhấp nháy dấu hai chấm mỗi giây.
2. Lời chào bên dưới đổi theo giờ máy: sáng / chiều / tối.
3. Thu hẹp cửa sổ dưới 700px — đồng hồ tự co nhỏ, không tràn ngang.

## Cấu trúc

```
ex13/
├── index.html
├── css/style.css
├── js/script.js
├── images/
│   ├── 00.gif … 09.gif      # 10 chữ số LED
│   ├── haicham.gif          # dấu hai chấm nhấp nháy
│   └── screenshot.png       # ảnh minh họa
└── README.md
```

## Ảnh chụp màn hình

![Đồng hồ số điện tử](images/screenshot.png)

## Author

- **Lê Đức Hải** — MSSV 2551271145
- <https://github.com/leduchai-web/cse122-2551271145>
