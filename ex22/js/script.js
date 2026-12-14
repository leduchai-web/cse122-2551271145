(() => {
    "use strict";

    const congGat = document.getElementById("cong-gat");
    const trangThai = document.getElementById("trang-thai");

    // Ưu tiên lựa chọn đã lưu; nếu chưa có thì theo hệ thống (prefers-color-scheme)
    const luu = localStorage.getItem("theme");
    const dangToi = luu === "toi" || (luu === null && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.body.classList.toggle("toi", dangToi);
    capNhat(dangToi);

    function capNhat(toi) {
        congGat.setAttribute("aria-checked", String(toi));
        trangThai.textContent = `Đây là giao diện ở chế độ ${toi ? "TỐI" : "SÁNG"} (đang bật).`;
    }

    congGat.addEventListener("click", () => {
        document.body.classList.toggle("toi");
        const dangToiMoi = document.body.classList.contains("toi");
        localStorage.setItem("theme", dangToiMoi ? "toi" : "sang");
        capNhat(dangToiMoi);
    });
})();
