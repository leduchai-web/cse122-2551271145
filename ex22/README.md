# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

Môn: CSE122 — Phát triển web cơ bản · ĐH Thăng Long
Học viên: Lê Đức Hải — MSSV 2551271145

## Mô tả

Trang demo chủ đề Sáng/Tối:

- Toàn bộ màu sắc là biến CSS khai báo trong `:root` (chế độ Sáng) và được ghi đè bởi class `.toi` trên `<body>` (chế độ Tối).
- Nút gạt viên thuốc 64×32 (HTML `<button role="switch">`) thêm/bỏ class `.toi`; viên tròn trượt mượt nhờ `transform` + `transition`.
- `transition` trên nền/chữ/viền giúp đổi màu không giật.
- Lựa chọn được **ghi nhớ vào `localStorage`** (khóa `theme`); lần đầu truy cập lấy mặc định từ `prefers-color-scheme` của hệ thống.
- Dòng trạng thái cập nhật "chế độ SÁNG/TỐI (đang bật)" với `role="status"`.

## Cấu trúc thư mục

```
ex22/
├── index.html      # header.thanh-dau + main > 3 section.the + dòng trạng thái
├── css/
│   └── style.css   # :root / body.toi, transition, @media 600px, focus-visible
├── js/
│   └── script.js   # ES6: toggle .toi, localStorage + matchMedia, aria-checked
└── README.md
```

## Cách chạy

Mở `index.html` bằng trình duyệt (cần bật JavaScript). Vì dùng `localStorage`, nên mở qua server tĩnh để giống môi trường thật:

```bash
npx serve ex22
```

## Cách sử dụng

1. Bấm nút gạt góc phải trên để chuyển Sáng ↔ Tối.
2. Tải lại trang — giao diện giữ nguyên lựa chọn đã lưu.
3. Mở lần đầu trên máy đang dùng hệ thống tối — trang tự bật chế độ Tối.
4. Thu cửa sổ dưới 600px: padding và cỡ chữ tự giảm.

## Công nghệ & kỹ thuật

- HTML ngữ nghĩa: `header`, `main`, `section` (thẻ tiêu đề h2 đúng cấp bậc); `role="switch"` + `aria-checked`, `role="status"`/`aria-live`, `meta description`.
- CSS: đổi tên biến `:root` sang tiếng Anh (`--page-bg`, `--text-main`, `--card-bg`, `--border-soft`, `--accent-blue`), `:focus-visible`, `@media (max-width: 600px)`.
- JavaScript (ES6): IIFE strict, `const`/arrow, `localStorage.getItem/setItem`, `window.matchMedia`, cập nhật ARIA.
