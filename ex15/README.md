# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Mô tả
Máy tính bỏ túi: màn hình hai dòng (biểu thức + kết quả), bàn phím lưới 4 cột × 5 hàng.
Biểu thức được tính bằng **parser tự viết** (recursive descent, không dùng `eval`),
hỗ trợ `+ − × ÷ % ( )` và số thập phân. Nạp bằng `defer`, dùng event delegation,
hỗ trợ bàn phím vật lý (số, `+ - * / % ( ) .`, Enter = `=`, Escape/Backspace = `C`).
CSS dùng biến, có `:active`/`:focus-visible` và responsive ≤360px.

## Cấu trúc thư mục
```
ex15/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Cách chạy
- Mở trực tiếp `index.html` bằng trình duyệt, hoặc
- Dùng Live Server (VS Code) → Open with Live Server.

## Cách sử dụng
Bấm nút trên màn hình hoặc gõ bàn phím vật lý; kết quả cập nhật ngay khi nhập,
bấm `=` để chốt kết quả, `C` để xóa. Chia cho 0 hiển thị "Lỗi".

## Tác giả
Lê Đức Hải — MSSV 2551271145 — CSE122 — Đại học Thăng Long
