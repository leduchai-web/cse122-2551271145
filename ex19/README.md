# Bài 19: Trang địa danh "Mũi Né – Huyền bí và quyến rũ"

Môn: CSE122 — Phát triển web cơ bản · ĐH Thăng Long
Học viên: Lê Đức Hải — MSSV 2551271145

## Mô tả

Trang tĩnh giới thiệu địa danh Mũi Né (không dùng JavaScript):

- Bố cục 2 cột CSS Grid: cột trái ảnh đồi cát cố định 300px, cột phải tiêu đề + nội dung.
- Tiêu đề màu vàng đồng `#C9A227` với bóng đổ kép (`text-shadow`).
- Khung nội dung viền nét đứt cam `#E07B00`, Bo góc 8px.
- Từ khóa địa danh (Phan Thiết, Hòn Rơm) tô đỏ đậm, in đậm.

## Cấu trúc thư mục

```
ex19/
├── index.html      # main > figure(ảnh) + section(header h1 + khung nội dung)
├── css/
│   └── style.css   # Biến :root, Grid, @media 700px, dark mode
├── images/
│   └── muine.jpg   # 500×325
└── README.md
```

## Cách chạy

Mở `index.html` trực tiếp bằng trình duyệt — không cần build hay server.

## Cách sử dụng

- Thu hẹp cửa sổ dưới 700px: ảnh và chữ xếp 1 cột, ảnh giới hạn 400px canh giữa.
- Di chuột lên ảnh: phóng nhẹ 1.02 (kèm transition).
- Bật chủ đề tối của hệ điều hành: nền nâu đậm, màu tiêu đề/viền/từ khóa tự sáng hơn.

## Công nghệ & kỹ thuật

- HTML ngữ nghĩa: `main`, `section`, `header`, `figure`; `aria-labelledby`, `meta description`, ảnh có `width`/`height`/`loading`/`decoding` và `alt` mô tả.
- CSS: biến `:root` (tên tiếng Anh), `max-width: 1100px` canh giữa, `@media (max-width: 700px)`, `@media (prefers-color-scheme: dark)`.
