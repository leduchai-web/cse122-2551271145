(() => {
    "use strict";

    // Trạng thái danh sách công việc
    const congViec = [
        { ten: "Đọc chương HTML5 cơ bản", done: true },
        { ten: "Làm bài tập CSS Grid", done: false },
        { ten: "Quay video OBS nộp bài", done: false }
    ];

    const danhSach = document.getElementById("danh-sach");
    const formThem = document.getElementById("form-them");
    const oNhap = document.getElementById("o-nhap");
    const chanTrang = document.getElementById("chan-trang");
    const trangThai = document.getElementById("trang-thai");
    const tbLoi = document.getElementById("tb-loi-nhap");

    // Kết xuất toàn bộ <li> từ mảng trạng thái
    const ketXuat = () => {
        danhSach.innerHTML = "";

        congViec.forEach((viec, i) => {
            const li = document.createElement("li");
            if (viec.done) {
                li.className = "done";
            }
            li.setAttribute("tabindex", "0");
            li.setAttribute("role", "button");
            li.setAttribute("aria-pressed", String(viec.done));
            li.setAttribute("aria-label", `Đánh dấu hoàn thành: ${viec.ten}`);

            const oKiem = document.createElement("div");
            oKiem.className = "o-kiem";
            oKiem.setAttribute("aria-hidden", "true");

            const ten = document.createElement("span");
            ten.className = "ten-viec";
            ten.textContent = viec.ten;

            const nutXoa = document.createElement("button");
            nutXoa.className = "nut-xoa";
            nutXoa.type = "button";
            nutXoa.textContent = "Xoá";
            nutXoa.setAttribute("aria-label", `Xoá công việc: ${viec.ten}`);
            nutXoa.addEventListener("click", (event) => {
                event.stopPropagation();
                xoaViec(i);
            });

            li.addEventListener("click", () => daoNgichDone(i));
            li.addEventListener("keydown", (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    daoNgichDone(i);
                }
            });

            li.appendChild(oKiem);
            li.appendChild(ten);
            li.appendChild(nutXoa);
            danhSach.appendChild(li);
        });

        capNhatBoDem();
    };

    // Đánh dấu hoàn thành / bỏ đánh dấu
    const daoNgichDone = (i) => {
        congViec[i].done = !congViec[i].done;
        ketXuat();
    };

    // Xoá một công việc
    const xoaViec = (i) => {
        congViec.splice(i, 1);
        ketXuat();
    };

    // Thêm công việc mới
    const themViec = () => {
        const ten = oNhap.value.trim();
        if (ten === "") {
            tbLoi.hidden = false;
            oNhap.classList.add("loi");
            oNhap.focus();
            return;
        }
        tbLoi.hidden = true;
        oNhap.classList.remove("loi");
        congViec.push({ ten, done: false });
        oNhap.value = "";
        ketXuat();
        oNhap.focus();
    };

    // Bộ đếm tự động + dòng trạng thái khi danh sách rỗng
    const capNhatBoDem = () => {
        const conLai = congViec.filter((v) => !v.done).length;
        chanTrang.textContent = `Còn ${conLai} việc chưa hoàn thành`;
        trangThai.hidden = congViec.length > 0;
    };

    // Hỗ trợ cả nút Thêm lẫn phím Enter
    formThem.addEventListener("submit", (event) => {
        event.preventDefault();
        themViec();
    });

    oNhap.addEventListener("input", () => {
        if (oNhap.value.trim() !== "") {
            tbLoi.hidden = true;
            oNhap.classList.remove("loi");
        }
    });

    ketXuat();
})();
