# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (Todo List)

Môn: CSE122 — Phát triển web cơ bản · ĐH Thăng Long
Học viên: Lê Đức Hải — MSSV 2551271145

## Mô tả

Ứng dụng To-do List viết bằng HTML/CSS/JavaScript thuần:

- Thêm công việc mới (nút **Thêm** hoặc phím **Enter** trong ô nhập).
- Nhấn vào một dòng (hoặc phím Enter/Space khi dòng được focus) để đánh dấu/bỏ đánh dấu hoàn thành.
- Nút **Xoá** loại bỏ công việc khỏi danh sách.
- Bộ đếm tự động ở chân trang: "Còn N việc chưa hoàn thành".
- Danh sách rỗng hiển thị dòng "Chưa có công việc nào — hãy thêm việc mới!".
- Nhập rỗng rồi bấm Thêm: hiện thông báo lỗi "Vui lòng nhập nội dung công việc!" và viền đỏ trên ô nhập.

## Cấu trúc thư mục

```
ex16/
├── index.html      # Khung trang: header, form nhập, ul#danh-sach, bộ đếm
├── css/
│   └── style.css   # Biến CSS (:root), giao diện tím, responsive, dark mode
├── js/
│   └── script.js   # Mảng trạng thái congViec + render DOM bằng ES6
└── README.md
```

## Cách chạy

Không cần build. Mở `index.html` bằng trình duyệt, hoặc:

```bash
# tuỳ chọn: chạy web tĩnh cục bộ
npx serve ex16
```

## Cách sử dụng

1. Gõ nội dung vào ô "Nhập công việc mới..." rồi bấm **Thêm** hoặc **Enter**.
2. Bấm vào một công việc để đổi trạng thái hoàn thành (gạch ngang + ô vuông tô tím).
3. Bấm **Xoá** để loại bỏ công việc.
4. Theo dõi bộ đếm ở chân danh sách.

## Công nghệ & kỹ thuật

- HTML ngữ nghĩa: `main`, `header`, `form`, `ul/li`; `label` ẩn thị giác (`.visually-hidden`), `role="alert"`, `aria-pressed`, `aria-label`, `tabindex`.
- CSS: biến `:root` (tên tiếng Anh), `@media (max-width: 640px)`, `@media (prefers-color-scheme: dark)`, `:focus-visible`, transition.
- JavaScript (ES6): IIFE + `"use strict"`, `const/let`, arrow functions, render lại danh sách từ mảng trạng thái, event delegation không cần thiết vì gắn listener trực tiếp khi render.
