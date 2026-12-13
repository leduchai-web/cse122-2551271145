(function () {
    "use strict";

    const elGioChuc = document.getElementById("gio-chuc");
    const elGioDv = document.getElementById("gio-dv");
    const elPhutChuc = document.getElementById("phut-chuc");
    const elPhutDv = document.getElementById("phut-dv");
    const elGiayChuc = document.getElementById("giay-chuc");
    const elGiayDv = document.getElementById("giay-dv");
    const elLoiChao = document.getElementById("loi-chao");

    // Ánh xạ 1 chữ số (0–9) sang ảnh images/00.gif … images/09.gif
    function ganAnh(el, so) {
        el.src = "images/0" + so + ".gif";
    }

    function capNhat() {
        const bayGio = new Date();
        const gio = bayGio.getHours();
        const phut = bayGio.getMinutes();
        const giay = bayGio.getSeconds();

        // Tách hàng chục và hàng đơn vị
        ganAnh(elGioChuc, Math.floor(gio / 10));
        ganAnh(elGioDv, gio % 10);
        ganAnh(elPhutChuc, Math.floor(phut / 10));
        ganAnh(elPhutDv, phut % 10);
        ganAnh(elGiayChuc, Math.floor(giay / 10));
        ganAnh(elGiayDv, giay % 10);

        // Lời chào theo giờ hệ thống
        if (gio < 12) {
            elLoiChao.textContent = "Chào buổi sáng";
        } else if (gio < 18) {
            elLoiChao.textContent = "Chào buổi chiều";
        } else {
            elLoiChao.textContent = "Chào buổi tối";
        }
    }

    capNhat();
    setInterval(capNhat, 1000);
})();
