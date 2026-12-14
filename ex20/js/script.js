(() => {
    "use strict";

    const anh = document.getElementById("anh");
    const thanhNut = document.getElementById("thanh-nut");
    const cacNut = thanhNut.querySelectorAll("button");

    // Chuyển ảnh sang hiệu ứng tương ứng (định nghĩa trong style.css)
    const chonHieuUng = (ten) => {
        anh.className = `hieu-ung-${ten}`;
    };

    // Gạt nút đang chọn, tô xanh + cập nhật aria-pressed cho nút vừa bấm
    const danhDauNut = (nutDuocChon) => {
        cacNut.forEach((n) => {
            n.classList.remove("chon");
            n.setAttribute("aria-pressed", "false");
        });
        nutDuocChon.classList.add("chon");
        nutDuocChon.setAttribute("aria-pressed", "true");
    };

    // Event delegation cho toàn thanh nút
    thanhNut.addEventListener("click", (event) => {
        const nut = event.target.closest("button[data-hieu-ung]");
        if (!nut) { return; }
        danhDauNut(nut);
        chonHieuUng(nut.dataset.hieuUng);
    });
})();
