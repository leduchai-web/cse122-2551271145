# Bài 24: Bảng giá khoá học (Pricing Table)

Môn: CSE122 — Phát triển web cơ bản · ĐH Thăng Long
Học viên: Lê Đức Hải — MSSV 2551271145

## Mô tả

Trang bảng giá tĩnh (không dùng JavaScript) với 3 gói Starter / Pro / Team:

- CSS Grid 3 cột đều nhau; mỗi thẻ gói là Flexbox dọc (`flex-direction: column`) để nút CTA luôn đáy thẻ, danh sách quyền lợi `flex: 1`.
- Gói Pro nổi bật: viền tím `#4f46e5`, nhãn "Phổ biến nhất", nâng `-10px` bằng `translateY`.
- Hover: thẻ nâng lên `-6px`, bóng đậm hơn (`transition`).
- Quyền lợi có bullet "✓" màu tím qua `li::before`.
- CTA là `<button type="button">`.

## Cấu trúc thư mục

```
ex24/
├── index.html      # header + main.bang-gia (3 article.plan) + footer
├── css/
│   └── style.css   # biến :root, Grid+Flexbox, hover, @media 768px, dark mode
└── README.md
```

## Cách chạy

Mở `index.html` trực tiếp bằng trình duyệt — không cần build hay server.

## Cách sử dụng

- Rê chuột từng thẻ: thẻ nâng lên mượt; gói Pro nâng cao hơn.
- Thu cửa sổ ≤768px: 3 gói xếp 1 cột, Pro bỏ offset.
- Bật chủ đề tối hệ thống: thẻ chuyển nền than đậm, chữ tự đảo sáng.

## Công nghệ & kỹ thuật

- HTML ngữ nghĩa: `header`, `main`, `article[aria-label]`, `footer`; `meta description`.
- CSS: biến `:root` (tên tiếng Anh), `:hover`, `:focus-visible` trên nút, `@media (max-width: 768px)`, `@media (prefers-color-scheme: dark)`.
