(function () {
    "use strict";

    // Mảng dữ liệu đối tượng: 6 kỳ quan thiên nhiên Việt Nam
    const kyQuan = [
        {
            anh: "images/1-vinh-ha-long.jpg",
            ten: "Vịnh Hạ Long",
            moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
        },
        {
            anh: "images/2-son-doong.jpg",
            ten: "Hang Sơn Đoòng",
            moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
        },
        {
            anh: "images/3-thac-ban-gioc.jpg",
            ten: "Thác Bản Giốc",
            moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
        },
        {
            anh: "images/4-fansipan.jpg",
            ten: "Fansipan",
            moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
        },
        {
            anh: "images/5-mekong.jpg",
            ten: "Đồng bằng sông Cửu Long",
            moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
        },
        {
            anh: "images/6-phongnha.jpg",
            ten: "Động Phong Nha",
            moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
        }
    ];

    const luoi = document.getElementById("luoi");

    // Kết xuất lưới thẻ từ mảng dữ liệu bằng template literal
    luoi.innerHTML = kyQuan
        .map(
            (kq, i) => `
        <article class="the">
            <img src="${kq.anh}" alt="${i + 1}. ${kq.ten}" width="400" height="150" loading="lazy" decoding="async">
            <h2>${i + 1}. ${kq.ten}</h2>
            <p>${kq.moTa}</p>
        </article>`
        )
        .join("");
})();
