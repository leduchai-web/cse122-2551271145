var congGat = document.getElementById("cong-gat");
var trangThai = document.getElementById("trang-thai");

congGat.addEventListener("click", function () {
    // Thêm/bỏ class .toi trên <body> — biến CSS tự đổi theo
    document.body.classList.toggle("toi");

    var dangToi = document.body.classList.contains("toi");
    trangThai.textContent = "Đây là giao diện ở chế độ " + (dangToi ? "TỐI" : "SÁNG") + " (đang bật).";
});
