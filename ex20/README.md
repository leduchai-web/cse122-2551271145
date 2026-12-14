# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

Môn: CSE122 — Phát triển web cơ bản · ĐH Thăng Long
Học viên: Lê Đức Hải — MSSV 2551271145

## Mô tả

Trang "phòng thí nghiệm" cho phép áp dụng 13 hiệu ứng lên ảnh hoa hồng bằng bộ lọc CSS3 và một SVG Filter động:

| Nút | Kỹ thuật |
|---|---|
| Gray | `filter: grayscale(1)` |
| Xray | `grayscale + invert + contrast` |
| Invert | `filter: invert(1)` |
| FlipH / FlipV | `transform: scaleX(-1)` / `scaleY(-1)` |
| Glow | 2 lớp `drop-shadow` màu vàng |
| Shadow / Bold Shadow / DropShadow | `drop-shadow` offsets khác nhau |
| Blur | `filter: blur(4px)` |
| Wave | `filter: url(#song)` — SVG `feTurbulence` + `feDisplacementMap` có `<animate>` |
| Mask | `grayscale + opacity + brightness` |
| Alpha | `filter: opacity(0.3)` |

## Cấu trúc thư mục

```
ex20/
├── index.html      # main > figure(khung-anh) + nav.thanh-nut (13 button)
├── css/
│   └── style.css   # Biến :root, 13 class .hieu-ung-*, @media, reduced-motion
├── js/
│   └── script.js   # Event delegation + chonHieuUng(), cập nhật aria-pressed
├── images/
│   └── hoahong.gif # 400×400
└── README.md
```

## Cách chạy

Mở `index.html` bằng trình duyệt (không cần build). Nên dùng trình duyệt hỗ trợ SVG filter (Chrome/Edge/Firefox) để thấy hiệu ứng Wave.

## Cách sử dụng

1. Bấm một trong 13 nút dưới ảnh — ảnh chuyển ngay sang hiệu ứng tương ứng, nút được tô xanh.
2. Thu cửa sổ dưới 768px: khung ảnh và hàng nút tự co giãn.

## Công nghệ & kỹ thuật

- HTML ngữ nghĩa: `main`, `figure`/`figcaption`, `nav` cho cụm nút; `aria-pressed`, `aria-label`; SVG đánh dấu `aria-hidden` + `focusable="false"`; ảnh có `width`/`height`.
- CSS: biến `:root` (tên tiếng Anh), transition `filter/transform/opacity`, `:focus-visible`, `@media (max-width: 768px)`, `@media (prefers-reduced-motion: reduce)`.
- JavaScript (ES6): IIFE strict mode, `const`/arrow function, event delegation qua `closest()`, `dataset`.
- Giao diện vốn theo chủ đề tối nên không cần `prefers-color-scheme` riêng.
