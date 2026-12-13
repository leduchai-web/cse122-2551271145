// Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm
(function () {
    "use strict";

    // Bộ định dạng bản địa để lấy Thứ trong tuần (vi-VN, weekday dài)
    const thuFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

    // Các thẻ hiển thị kết quả
    const elNam = document.getElementById("hien-nam");
    const elThang = document.getElementById("hien-thang");
    const elNgay = document.getElementById("hien-ngay");
    const elThu = document.getElementById("hien-thu");
    const elLoiChao = document.getElementById("loi-chao");

    // Biểu mẫu và ô nhập
    const form = document.getElementById("form-lich");
    const inputNgay = document.getElementById("ngay");
    const inputThang = document.getElementById("thang");
    const inputNam = document.getElementById("nam");

    // Viết hoa chữ cái đầu cho đúng kiểu "Thứ hai"
    function vietHoa(s) {
        return s.charAt(0).toUpperCase() + s.slice(1);
    }

    // In tờ lịch theo Ngày / Tháng / Năm (Tháng 1–12 -> monthIndex 0–11)
    function inLich(nam, thang, ngay) {
        const date = new Date(nam, thang - 1, ngay);

        elNam.textContent = date.getFullYear();
        elThang.textContent = "Tháng " + (date.getMonth() + 1);
        elNgay.textContent = date.getDate();
        elThu.textContent = vietHoa(thuFormatter.format(date));
    }

    // Lời chào theo giờ thực tế của máy tính
    function hienLoiChao() {
        const gio = new Date().getHours();
        let loiChao;
        if (gio < 12) {
            loiChao = "Chào buổi sáng!";
        } else if (gio < 18) {
            loiChao = "Chào buổi chiều!";
        } else {
            loiChao = "Chào buổi tối!";
        }
        elLoiChao.textContent = loiChao;
    }

    // Xử lý sự kiện submit: cập nhật ngay, không tải lại trang
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const ngay = parseInt(inputNgay.value, 10);
        const thang = parseInt(inputThang.value, 10);
        const nam = parseInt(inputNam.value, 10);

        if (isNaN(ngay) || isNaN(thang) || isNaN(nam)) {
            return;
        }

        inLich(nam, thang, ngay);
    });

    // Khởi động: hiển thị lịch của hôm nay + lời chào hiện tại
    function khoiDong() {
        const homNay = new Date();
        inputNgay.value = homNay.getDate();
        inputThang.value = homNay.getMonth() + 1;
        inputNam.value = homNay.getFullYear();

        inLich(homNay.getFullYear(), homNay.getMonth() + 1, homNay.getDate());
        hienLoiChao();
    }

    khoiDong();
})();
