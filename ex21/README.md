# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

Môn: CSE122 — Phát triển web cơ bản · ĐH Thăng Long
Học viên: Lê Đức Hải — MSSV 2551271145

## Mô tả

Trang tĩnh (không dùng JavaScript) mô phỏng cổng thông tin Trung tâm Tin học bằng CSS Grid `grid-template-areas`, thay thế kỹ thuật `<frameset>` cũ:

- **banner**: nền đỏ trơn `#C62828`, logo + tiêu đề chữ trắng.
- **menu** (trái, 200px): chuyển sắc `#C62828 → #8E0000`, 4 link có hover/focus.
- **main**: tiêu đề đỏ, khối gợi ý nền vàng `#FFE082`, thẻ đề bài viền Bo góc.
- **qc** (phải, 160px): 2 ảnh GIF quảng cáo.

> Ghi chú: theo mockup của đề bài, banner để **nền đỏ trơn**, không chèn ảnh `nen-banner.jpg` làm nền — ảnh vẫn được giữ trong `images/` làm tài nguyên.

## Cấu trúc thư mục

```
ex21/
├── index.html      # .cay-luoi > header.banner + nav.menu + main.main + aside.qc
├── css/
│   └── style.css   # grid-template-areas, biến :root, @media 640px, dark mode
├── images/
│   ├── logo-tt.gif     # 146×145
│   ├── nen-banner.jpg  # 760×96 (tài nguyên đề bài, không dùng làm nền)
│   ├── qcao01.gif      # 130×180
│   └── qcao02.gif      # 136×210
└── README.md
```

## Cách chạy

Mở `index.html` trực tiếp bằng trình duyệt — không cần build hay server.

## Cách sử dụng

- Di chuột/tab qua các link menu: nền sáng hơn và chữ dịch phải; focus có viền trắng.
- Thu cửa sổ dưới 640px: 4 vùng xếp chồng 1 cột, 2 ảnh quảng cáo nằm cạnh nhau.

## Công nghệ & kỹ thuật

- HTML ngữ nghĩa: `header`/`nav`/`main`/`aside` ánh xạ thẳng vào grid areas; `aria-label`, `meta description`, ảnh có `width`/`height`/`loading` và `alt` mô tả.
- CSS: `grid-template-areas`, biến `:root` (tên tiếng Anh), `:hover`/`:focus-visible`, `@media (max-width: 640px)`, `@media (prefers-color-scheme: dark)`.
