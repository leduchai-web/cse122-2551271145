# Bài 14: Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam"

## Mô tả
Trang chuyên đề lưới 3×2 thẻ kỳ quan, các thẻ được JavaScript kết xuất từ mảng đối tượng
dữ liệu bằng template literal (`map().join("")`). Header xanh lá chữ vàng, đoạn dẫn nhập
in nghiêng, ảnh 150px `object-fit: cover` viền đáy xanh. CSS dùng biến, có responsive
(2 cột ≤900px, 1 cột ≤600px) và dark mode; ảnh có `width/height`, `loading="lazy"`.

## Cấu trúc thư mục
```
ex14/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phongnha.jpg
└── README.md
```

## Cách chạy
- Mở trực tiếp `index.html` bằng trình duyệt, hoặc
- Dùng Live Server (VS Code) → Open with Live Server.

## Cách sử dụng
Trang tự render 6 thẻ kỳ quan khi tải (script nạp với `defer`). Không cần tương tác thêm.

## Tác giả
Lê Đức Hải — MSSV 2551271145 — CSE122 — Đại học Thăng Long
