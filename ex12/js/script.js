// Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm
(() => {
    "use strict";

    // Bộ định dạng bản địa để lấy Thứ trong tuần (vi-VN, weekday dài)
    const thuFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

    // Các thẻ hiển thị kết quả
    const elNam = document.getElementById("hien-nam");
    const elThang = document.getElementById("hien-thang");
    const elNgay = document.getElementById("hien-ngay");
    const elThu = document.getElementById("hien-thu");
    const elLoiChao = document.getElementById("loi-chao");
    const elLoi = document.getElementById("tb-loi");

    // Biểu mẫu và ô nhập
    const form = document.getElementById("form-lich");
    const [inputNgay, inputThang, inputNam] = ["ngay", "thang", "nam"].map((id) =>
        document.getElementById(id)
    );

    // Viết hoa chữ cái đầu cho đúng kiểu "Thứ hai"
    const vietHoa = (s) => s.charAt(0).toUpperCase() + s.slice(1);

    // Kiểm tra ngày hợp lệ: Date tự trôi tháng khi nhập 31/02 → so sánh ngược lại
    const ngayHopLe = (nam, thang, ngay) => {
        const d = new Date(nam, thang - 1, ngay);
        return (
            d.getFullYear() === nam &&
            d.getMonth() === thang - 1 &&
            d.getDate() === ngay
        );
    };

    // In tờ lịch theo Ngày / Tháng / Năm (Tháng 1–12 -> monthIndex 0–11)
    const inLich = (nam, thang, ngay) => {
        if (!ngayHopLe(nam, thang, ngay)) {
            elLoi.hidden = false;
            return;
        }
        elLoi.hidden = true;

        const date = new Date(nam, thang - 1, ngay);
        elNam.textContent = date.getFullYear();
        elThang.textContent = "Tháng " + (date.getMonth() + 1);
        elNgay.textContent = date.getDate();
        elThu.textContent = vietHoa(thuFormatter.format(date));
    };

    // Lời chào theo giờ thực tế của máy tính
    const hienLoiChao = () => {
        const gio = new Date().getHours();
        const loiChao =
            gio < 12 ? "Chào buổi sáng!" : gio < 18 ? "Chào buổi chiều!" : "Chào buổi tối!";
        elLoiChao.textContent = loiChao;
    };

    // Xử lý sự kiện submit: cập nhật ngay, không tải lại trang
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const [ngay, thang, nam] = [inputNgay.value, inputThang.value, inputNam.value].map((v) =>
            parseInt(v, 10)
        );

        if ([ngay, thang, nam].some(Number.isNaN)) {
            elLoi.hidden = false;
            return;
        }

        inLich(nam, thang, ngay);
    });

    // Khởi động: hiển thị lịch của hôm nay + lời chào hiện tại
    const khoiDong = () => {
        const homNay = new Date();
        [inputNgay.value, inputThang.value, inputNam.value] = [
            homNay.getDate(),
            homNay.getMonth() + 1,
            homNay.getFullYear(),
        ];

        inLich(homNay.getFullYear(), homNay.getMonth() + 1, homNay.getDate());
        hienLoiChao();
    };

    khoiDong();
})();
