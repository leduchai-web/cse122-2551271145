# Bài 08: Cổng thông tin chuyên mục "Ai? Cái gì? Ở đâu?"

## Mô tả
Cổng thông tin nhiều chuyên mục: dải tiêu đề xanh `#1668C1`, menu dọc bên trái (210px),
các chuyên mục Tình yêu – Sức khỏe – Du lịch – Ẩm thực – Âm nhạc với bài viết ảnh nổi 140px,
link "Về đầu trang" dùng neo. Có skip-link, `aria-label`/`aria-current`, footer,
responsive (về 1 cột dưới 768px) và dark mode.

## Cấu trúc thư mục
```
ex08/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── tra-cau.jpg
│   ├── com-trua.jpg
│   ├── suc-khoe-03.jpg
│   ├── no-smoke.jpg
│   ├── am-thuc.jpg
│   ├── nhac-thieu-nhi.jpg
│   └── nhac-dan-ca.jpg
└── README.md
```

## Cách chạy
- Mở trực tiếp `index.html` bằng trình duyệt, hoặc
- Dùng Live Server (VS Code) → Open with Live Server.

## Cách sử dụng
Bấm mục trong menu dọc để cuộn tới chuyên mục tương ứng; mỗi chuyên mục có link
"Về đầu trang". Ảnh chuyên mục Du lịch không có trong danh sách tài nguyên của đề nên
các tin du lịch hiển thị dạng chữ.

## Tác giả
Lê Đức Hải — MSSV 2551271145 — CSE122 — Đại học Thăng Long
