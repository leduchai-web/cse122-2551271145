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

    // Kết xuất lưới thẻ từ mảng dữ liệu
    kyQuan.forEach(function (kq, i) {
        const the = document.createElement("article");
        the.className = "the";

        const img = document.createElement("img");
        img.src = kq.anh;
        img.alt = (i + 1) + ". " + kq.ten;

        const h2 = document.createElement("h2");
        h2.textContent = (i + 1) + ". " + kq.ten;

        const p = document.createElement("p");
        p.textContent = kq.moTa;

        the.appendChild(img);
        the.appendChild(h2);
        the.appendChild(p);
        luoi.appendChild(the);
    });
})();
