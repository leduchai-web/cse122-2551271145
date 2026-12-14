# Bài 11: Thư viện ảnh danh thắng Việt Nam (figure / figcaption)

## Mô tả
Thư viện ảnh nền tối: thẻ ngữ nghĩa `<figure>`/`<figcaption>` với chú thích "Hình 1." tới
"Hình 6.", lưới CSS Grid 3 cột gap 18px, ảnh cao 170px `object-fit: cover` không méo,
hover zoom nhẹ. Class/biến CSS đặt tên tiếng Anh, ảnh có `width/height` và `loading="lazy"`,
responsive 2 cột (≤768px) và 1 cột (≤480px).

## Cấu trúc thư mục
```
ex11/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── README.md
```

## Cách chạy
- Mở trực tiếp `index.html` bằng trình duyệt, hoặc
- Dùng Live Server (VS Code) → Open with Live Server.

## Cách sử dụng
Di chuột vào ảnh để xem hiệu ứng phóng nhẹ; lưới tự giảm số cột theo bề ngang màn hình.

## Tác giả
Lê Đức Hải — MSSV 2551271145 — CSE122 — Đại học Thăng Long
