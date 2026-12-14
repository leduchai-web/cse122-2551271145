// Bài 13: Đồng hồ số điện tử thời gian thực — tự lập lịch theo mốc giây thật
(() => {
    "use strict";

    const [elGioChuc, elGioDv, elPhutChuc, elPhutDv, elGiayChuc, elGiayDv] = [
        "gio-chuc", "gio-dv", "phut-chuc", "phut-dv", "giay-chuc", "giay-dv",
    ].map((id) => document.getElementById(id));
    const elLoiChao = document.getElementById("loi-chao");
    const cacDauHaiCham = [...document.querySelectorAll(".hai-cham")];

    // Ánh xạ 1 chữ số (0–9) sang ảnh images/00.gif … images/09.gif
    const ganAnh = (el, so) => {
        el.src = `images/0${so}.gif`;
    };

    // Nhảy lại animation để dấu hai chấm chớp đúng mốc giây
    const dongBoNapLai = () => {
        cacDauHaiCham.forEach((el) => {
            el.style.animation = "none";
            void el.offsetWidth; // buộc reflow để animation khởi động lại
            el.style.animation = "";
        });
    };

    const capNhat = () => {
        const now = new Date();
        const [gio, phut, giay] = [now.getHours(), now.getMinutes(), now.getSeconds()];

        // Tách hàng chục và hàng đơn vị
        ganAnh(elGioChuc, Math.floor(gio / 10));
        ganAnh(elGioDv, gio % 10);
        ganAnh(elPhutChuc, Math.floor(phut / 10));
        ganAnh(elPhutDv, phut % 10);
        ganAnh(elGiayChuc, Math.floor(giay / 10));
        ganAnh(elGiayDv, giay % 10);

        // Lời chào theo giờ hệ thống
        elLoiChao.textContent =
            gio < 12 ? "Chào buổi sáng!" : gio < 18 ? "Chào buổi chiều!" : "Chào buổi tối!";

        dongBoNapLai();

        // Tự lập lịch vào đúng ranh giới giây kế tiếp, tránh trôi nhịp
        setTimeout(capNhat, 1000 - (Date.now() % 1000));
    };

    capNhat();
})();
