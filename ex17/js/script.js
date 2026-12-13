var form = document.getElementById("form-dang-ky");
var hoTen = document.getElementById("ho-ten");
var email = document.getElementById("email");
var matKhau = document.getElementById("mat-khau");
var xacNhan = document.getElementById("xac-nhan");
var tbKetQua = document.getElementById("tb-ket-qua");

// Các hàm kiểm tra: trả về rỗng nếu hợp lệ, ngược lại là lý do lỗi
var kiemTra = {
    "ho-ten": function (giatri) {
        var g = giatri.trim();
        if (g === "") {
            return "Họ và tên không được để trống";
        }
        if (g.length < 2) {
            return "Họ và tên phải có ít nhất 2 ký tự";
        }
        return "";
    },
    "email": function (giatri) {
        var g = giatri.trim();
        if (g === "") {
            return "Email không được để trống";
        }
        if (g.indexOf("@") === -1) {
            return "Email không hợp lệ (thiếu ký tự @)";
        }
        var parts = g.split("@");
        if (parts[0] === "" || parts[1] === "") {
            return "Email không hợp lệ (thiếu tên miền)";
        }
        if (parts[1].indexOf(".") === -1) {
            return "Email không hợp lệ (tên miền không hợp lệ)";
        }
        var regex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
        if (!regex.test(g)) {
            return "Email không hợp lệ (thiếu tên miền)";
        }
        return "";
    },
    "mat-khau": function (giatri) {
        if (giatri === "") {
            return "Mật khẩu không được để trống";
        }
        if (giatri.length < 6) {
            return "Mật khẩu phải có ít nhất 6 ký tự";
        }
        return "";
    },
    "xac-nhan": function (giatri) {
        if (giatri === "") {
            return "Xác nhận mật khẩu không được để trống";
        }
        if (giatri !== matKhau.value) {
            return "Mật khẩu nhập lại không khớp";
        }
        return "";
    }
};

// Cập nhật giao diện một trường: viền đỏ/xanh + thông báo ✗/✓
function kiemTraTruong(id) {
    var input = document.getElementById(id);
    var tb = document.getElementById("tb-" + id);
    var loi = kiemTra[id](input.value);

    if (loi === "") {
        input.classList.remove("loi");
        input.classList.add("ok");
        tb.classList.remove("loi");
        tb.classList.add("ok");
        tb.textContent = "✓ Hợp lệ";
        return true;
    }
    input.classList.remove("ok");
    input.classList.add("loi");
    tb.classList.remove("ok");
    tb.classList.add("loi");
    tb.textContent = "✗ " + loi;
    return false;
}

var danhSachTruong = ["ho-ten", "email", "mat-khau", "xac-nhan"];

// Kiểm tra ngay khi người dùng gõ sửa
danhSachTruong.forEach(function (id) {
    var input = document.getElementById(id);
    input.addEventListener("input", function () {
        kiemTraTruong(id);
        if (id === "mat-khau" && xacNhan.value !== "") {
            kiemTraTruong("xac-nhan");
        }
        tbKetQua.textContent = "";
        tbKetQua.className = "tb";
    });
});

// Kiểm tra toàn bộ khi bấm nút Đăng ký
form.addEventListener("submit", function (event) {
    event.preventDefault();

    var tatCaHopLe = true;
    danhSachTruong.forEach(function (id) {
        if (!kiemTraTruong(id)) {
            tatCaHopLe = false;
        }
    });

    if (tatCaHopLe) {
        tbKetQua.className = "tb ok";
        tbKetQua.textContent = "✓ Đăng ký thành công";
    } else {
        tbKetQua.className = "tb loi";
        tbKetQua.textContent = "✗ Vui lòng sửa các trường bị lỗi";
    }
});
