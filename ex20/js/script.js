var anh = document.getElementById("anh");
var cacNut = document.querySelectorAll("#thanh-nut button");

cacNut.forEach(function (nut) {
    nut.addEventListener("click", function () {
        // Gạt bỏ nút đang chọn, tô xanh nút vừa bấm
        cacNut.forEach(function (n) {
            n.classList.remove("chon");
        });
        nut.classList.add("chon");

        // Chuyển ảnh sang hiệu ứng tương ứng (định nghĩa trong style.css)
        anh.className = "hieu-ung-" + nut.getAttribute("data-hieu-ung");
    });
});
