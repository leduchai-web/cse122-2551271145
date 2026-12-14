# Bài 18: Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột

Môn: CSE122 — Phát triển web cơ bản · ĐH Thăng Long
Học viên: Lê Đức Hải — MSSV 2551271145

## Mô tả

Trang bài viết tĩnh (không dùng JavaScript) dựng bằng HTML + CSS:

- Tiêu đề chính 2 dòng ("Bông điên điển" / "Món ngon mùa nước nổi") màu cam.
- Bố cục bài viết 2 cột theo tỉ lệ 2fr : 1fr bằng CSS Grid (đoạn văn : ảnh).
- Chữ cái đầu tiên của đoạn mở đầu rơi (drop cap) qua `::first-letter`.
- Hộp phụ "Hương vị miền Nam" viền xanh lá, danh sách món ăn 2 cột qua `columns: 2`, bullet dùng ảnh `arrow.gif` (`list-style-image`).

## Cấu trúc thư mục

```
ex18/
├── index.html      # main > header + article + aside
├── css/
│   └── style.css   # Biến :root, Grid, columns, @media, dark mode
├── images/
│   ├── diendien.jpg  # 180×133
│   └── arrow.gif     # 15×10 (bullet danh sách)
└── README.md
```

## Cách chạy

Mở `index.html` trực tiếp bằng trình duyệt — không cần build hay server.

## Cách sử dụng

- Thu hẹp cửa sổ dưới 768px: bài viết xếp 1 cột, danh sách còn 1 cột.
- Chuyển hệ điều hành sang chủ đề tối: nền nâu đậm, chữ và viền tự đổi màu.

## Công nghệ & kỹ thuật

- HTML ngữ nghĩa: `main`, `header`, `article`, `section`, `figure`, `aside`; `aria-labelledby`, `meta description`, ảnh có `width`/`height`/`loading`/`decoding` và `alt` mô tả.
- CSS: biến `:root` (tên tiếng Anh), `max-width: 960px` canh giữa, `@media (max-width: 768px)`, `@media (prefers-color-scheme: dark)`, `::first-letter`.
