# Bài 23: Thư viện ảnh — Hiệu ứng Hover Zoom

Môn: CSE122 — Phát triển web cơ bản · ĐH Thăng Long
Học viên: Lê Đức Hải — MSSV 2551271145

## Mô tả

Thư viện ảnh tĩnh (không dùng JavaScript) gồm 6 địa danh Việt Nam, trình bày bằng CSS Grid 3 cột:

- Rê chuột (hoặc Tab bàn phím) vào ô ảnh: ảnh phóng to mượt `transform: scale(1.12)` với `transition`.
- Lớp phủ chú thích gradient tối trượt lên (`translateY`) và hiện rõ (`opacity: 1`) cùng lúc.
- Ảnh `object-fit: cover` chiều cao cố định 180px nên lưới luôn đều dù ảnh gốc khác tỉ lệ.

## Cấu trúc thư mục

```
ex23/
├── index.html      # header + main.luoi-anh > 6 figure.o-anh (tabindex="0")
├── css/
│   └── style.css   # biến :root, grid, hover/focus-within, @media, dark mode
├── images/         # 6 ảnh JPG kèm kích thước gốc trong HTML
│   ├── 1-vinh-ha-long.jpg   # 1280×855
│   ├── 2-son-doong.jpg      # 768×1024
│   ├── 3-ban-gioc.jpg       # 1280×960
│   ├── 4-fansipan.jpg       # 1280×854
│   ├── 5-cuu-long.jpg       # 1280×853
│   └── 6-phong-nha.jpg      # 1280×763
└── README.md
```

## Cách chạy

Mở `index.html` trực tiếp bằng trình duyệt — không cần build hay server.

## Cách sử dụng

- Rê chuột lên ảnh: zoom + chú thích hiện đầy đủ.
- Dùng bàn phím: Tab tới từng ô ảnh (`tabindex="0"`) — hiệu ứng và viền focus hoạt động như hover.
- Thu cửa sổ: ≤900px còn 2 cột, ≤560px còn 1 cột.

## Công nghệ & kỹ thuật

- HTML ngữ nghĩa: `header`, `main` có `aria-label`, `figure`/`figcaption`; ảnh có `width`/`height` (kích thước gốc chống CLS), `loading="lazy"`, `decoding="async"`, `alt` mô tả.
- CSS: biến `:root` (tên tiếng Anh), `grid-template-columns`, `:hover`/`:focus`/`:focus-within`, `:focus-visible`, `@media (max-width: 900px|560px)`, `@media (prefers-color-scheme: dark)`.
