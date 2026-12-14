(function () {
    "use strict";

    const elBieuThuc = document.getElementById("phep-tinh");
    const elKetQua = document.getElementById("ket-qua");
    const banPhim = document.getElementById("ban-phim");

    let bieuThuc = "";
    let daBamBang = false;

    // ===== Bộ phân tích biểu thức an toàn (không dùng eval) =====
    // Cú pháp: expr := term (('+'|'−') term)*
    //           term := factor (('×'|'÷') factor)*
    //           factor := '−'? primary ('%')*
    //           primary := number | '(' expr ')'
    function phanTich(chuoi) {
        const tokens = [];
        let i = 0;
        while (i < chuoi.length) {
            const c = chuoi[i];
            if (c === " ") { i++; continue; }
            if (/[0-9.]/.test(c)) {
                let so = "";
                while (i < chuoi.length && /[0-9.]/.test(chuoi[i])) { so += chuoi[i++]; }
                if (!/^(\d+\.?\d*|\.\d+)$/.test(so)) { throw new Error("so khong hop le"); }
                tokens.push({ loai: "so", giaTri: parseFloat(so) });
                continue;
            }
            if ("+−×÷%()".indexOf(c) !== -1) {
                tokens.push({ loai: c });
                i++;
                continue;
            }
            if (c === "-") { tokens.push({ loai: "−" }); i++; continue; }
            throw new Error("ky tu khong ho tro");
        }
        let viTri = 0;
        const layDauTienTe = () => tokens[viTri];
        const an = (loai) => {
            if (!layDauTienTe() || layDauTienTe().loai !== loai) { throw new Error("thieu " + loai); }
            viTri++;
        };

        function bieuThuc() {
            let trai = hangSo();
            while (layDauTienTe() && (layDauTienTe().loai === "+" || layDauTienTe().loai === "−")) {
                const toanTu = layDauTienTe().loai;
                viTri++;
                const phai = hangSo();
                trai = toanTu === "+" ? trai + phai : trai - phai;
            }
            return trai;
        }

        function hangSo() {
            let trai = thuaSo();
            while (layDauTienTe() && (layDauTienTe().loai === "×" || layDauTienTe().loai === "÷")) {
                const toanTu = layDauTienTe().loai;
                viTri++;
                const phai = thuaSo();
                if (toanTu === "÷") {
                    if (phai === 0) { throw new Error("chia cho 0"); }
                    trai = trai / phai;
                } else {
                    trai = trai * phai;
                }
            }
            return trai;
        }

        function thuaSo() {
            let dau = 1;
            if (layDauTienTe() && layDauTienTe().loai === "−") {
                dau = -1;
                viTri++;
            }
            let giaTri;
            if (layDauTienTe() && layDauTienTe().loai === "(") {
                viTri++;
                giaTri = bieuThuc();
                an(")");
            } else if (layDauTienTe() && layDauTienTe().loai === "so") {
                giaTri = layDauTienTe().giaTri;
                viTri++;
            } else {
                throw new Error("thieu so");
            }
            while (layDauTienTe() && layDauTienTe().loai === "%") {
                giaTri = giaTri / 100;
                viTri++;
            }
            return dau * giaTri;
        }

        const ketQua = bieuThuc();
        if (viTri !== tokens.length) { throw new Error("bieu thuc thua"); }
        return ketQua;
    }

    function lamTronSo(n) {
        if (!isFinite(n)) { throw new Error("ket qua vo han"); }
        return parseFloat(n.toPrecision(12));
    }

    function dinhDangSo(n) {
        return String(n).replace("-", "−");
    }

    function hienThi() {
        elBieuThuc.textContent = bieuThuc || "\u00A0";
        if (bieuThuc) {
            try {
                elKetQua.textContent = dinhDangSo(lamTronSo(phanTich(bieuThuc)));
            } catch (e) {
                // biểu thức chưa xong: giữ nguyên kết quả cũ
            }
        } else {
            elKetQua.textContent = "0";
        }
    }

    // ===== Xử lý bấm phím =====
    function themSo(chuoi) {
        if (daBamBang) { bieuThuc = ""; daBamBang = false; }
        bieuThuc += chuoi;
        hienThi();
    }

    function themToanTu(kyTu) {
        if (daBamBang) { daBamBang = false; }
        if (!bieuThuc) {
            if (kyTu === "−") { bieuThuc = "−"; hienThi(); }
            return;
        }
        const kyTuCuoi = bieuThuc.trim().slice(-1);
        if ("+−×÷".indexOf(kyTuCuoi) !== -1) {
            bieuThuc = bieuThuc.replace(/\s*\S$/, " " + kyTu + " ");
        } else {
            bieuThuc += " " + kyTu + " ";
        }
        hienThi();
    }

    function bamDauCham() {
        if (daBamBang) { bieuThuc = ""; daBamBang = false; }
        const phanCuoi = bieuThuc.split(/[+−×÷()%]/).pop();
        if (phanCuoi.indexOf(".") !== -1) { return; }
        bieuThuc += phanCuoi === "" ? "0." : ".";
        hienThi();
    }

    function demDau(s) {
        return (bieuThuc.match(new RegExp("\\" + s, "g")) || []).length;
    }

    function bamDauDonNgoac() {
        if (daBamBang) { bieuThuc = ""; daBamBang = false; }
        const soDauMo = demDau("(");
        const soDauDong = demDau(")");
        const kyTuCuoi = bieuThuc.trim().slice(-1);
        const dangSauSo = (/[0-9.)%]/.test(kyTuCuoi));
        if (soDauMo > soDauDong && dangSauSo) {
            bieuThuc += ")";
        } else {
            if (dangSauSo) { bieuThuc += " × ("; } else { bieuThuc += "("; }
        }
        hienThi();
    }

    function bamPhanTram() {
        if (daBamBang) { daBamBang = false; return; }
        const kyTuCuoi = bieuThuc.trim().slice(-1);
        if (/[0-9)%]/.test(kyTuCuoi)) {
            bieuThuc += "%";
            hienThi();
        }
    }

    function bamBang() {
        if (!bieuThuc) { return; }
        try {
            const giaTri = lamTronSo(phanTich(bieuThuc));
            elBieuThuc.textContent = bieuThuc.replace(/\s+/g, " ").trim() + " =";
            elKetQua.textContent = dinhDangSo(giaTri);
            bieuThuc = String(giaTri).replace("-", "−");
            daBamBang = true;
        } catch (e) {
            elKetQua.textContent = "Lỗi";
        }
    }

    function bamXoa() {
        bieuThuc = "";
        daBamBang = false;
        elBieuThuc.textContent = "\u00A0";
        elKetQua.textContent = "0";
    }

    // ===== Xử lý một phím bấm (dùng chung cho chuột và bàn phím) =====
    const xuLyPhim = (key) => {
        if (/^[0-9]$/.test(key)) {
            themSo(key);
        } else if (key === ".") {
            bamDauCham();
        } else if (key === "C") {
            bamXoa();
        } else if (key === "=") {
            bamBang();
        } else if (key === "()") {
            bamDauDonNgoac();
        } else if (key === "%") {
            bamPhanTram();
        } else {
            themToanTu(key);
        }
    };

    // Lắng nghe sự kiện bấm phím trên lưới (event delegation)
    banPhim.addEventListener("click", (event) => {
        const nut = event.target.closest("button.nut");
        if (!nut) { return; }
        xuLyPhim(nut.getAttribute("data-key"));
    });

    // Hỗ trợ bàn phím vật lý: 0-9 . + - * / % ( ) Enter = =, Escape/Xóa = C
    document.addEventListener("keydown", (event) => {
        const keyMap = {
            "*": "×",
            "x": "×",
            "X": "×",
            "/": "÷",
            "-": "−",
            "Enter": "=",
            "=": "=",
            "%": "%",
            ".": ".",
            "(": "()",
            ")": "()",
            "Escape": "C",
            "Delete": "C",
            "Backspace": "C",
        };
        let key = null;
        if (/^[0-9]$/.test(event.key)) {
            key = event.key;
        } else if (keyMap[event.key] !== undefined) {
            key = keyMap[event.key];
        }
        if (key === null) { return; }
        event.preventDefault();
        xuLyPhim(key);
    });
})();
