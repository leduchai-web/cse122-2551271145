// Trạng thái danh sách công việc
var congViec = [
    { ten: "Đọc chương HTML5 cơ bản", done: true },
    { ten: "Làm bài tập CSS Grid", done: false },
    { ten: "Quay video OBS nộp bài", done: false }
];

var danhSach = document.getElementById("danh-sach");
var formThem = document.getElementById("form-them");
var oNhap = document.getElementById("o-nhap");
var chanTrang = document.getElementById("chan-trang");

// Kết xuất toàn bộ <li> từ mảng trạng thái
function ketXuat() {
    danhSach.innerHTML = "";

    congViec.forEach(function (viec, i) {
        var li = document.createElement("li");
        if (viec.done) {
            li.className = "done";
        }

        var oKiem = document.createElement("div");
        oKiem.className = "o-kiem";

        var ten = document.createElement("span");
        ten.className = "ten-viec";
        ten.textContent = viec.ten;

        var nutXoa = document.createElement("button");
        nutXoa.className = "nut-xoa";
        nutXoa.textContent = "Xoá";
        nutXoa.addEventListener("click", function (event) {
            event.stopPropagation();
            xoaViec(i);
        });

        li.addEventListener("click", function () {
            daoNgichDone(i);
        });

        li.appendChild(oKiem);
        li.appendChild(ten);
        li.appendChild(nutXoa);
        danhSach.appendChild(li);
    });

    capNhatBoDem();
}

// Đánh dấu hoàn thành / bỏ đánh dấu
function daoNgichDone(i) {
    congViec[i].done = !congViec[i].done;
    ketXuat();
}

// Xoá một công việc
function xoaViec(i) {
    congViec.splice(i, 1);
    ketXuat();
}

// Thêm công việc mới
function themViec() {
    var ten = oNhap.value.trim();
    if (ten === "") {
        return;
    }
    congViec.push({ ten: ten, done: false });
    oNhap.value = "";
    ketXuat();
    oNhap.focus();
}

// Bộ đếm tự động
function capNhatBoDem() {
    var conLai = congViec.filter(function (v) {
        return !v.done;
    }).length;
    chanTrang.textContent = "Còn " + conLai + " việc chưa hoàn thành";
}

// Hỗ trợ cả nút Thêm lẫn phím Enter
formThem.addEventListener("submit", function (event) {
    event.preventDefault();
    themViec();
});

ketXuat();
