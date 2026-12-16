const UU_TIEN = { "+": 2, "-": 2, "*": 3, "/": 3, "n": 4 };
const KY_TU_TOAN = "+-*/%()";

let bieuThuc = "";
let ketQua = "0";
let vuaTinhXong = false;

const oBieuThuc = document.getElementById("phep-tinh");
const oKetQua = document.getElementById("ket-qua");

function mangToanTu(chuoi) {
  return chuoi
    .replace(/\*/g, "×")
    .replace(/\//g, "÷")
    .replace(/-/g, "−");
}

function soDangCuoi() {
  let viTri = bieuThuc.length - 1;
  while (viTri >= 0 && /[0-9.]/.test(bieuThuc[viTri])) viTri--;
  return bieuThuc.slice(viTri + 1);
}

function themChuSo(chuSo) {
  if (vuaTinhXong) {
    bieuThuc = "";
    vuaTinhXong = false;
  }
  if (chuSo === "." && soDangCuoi().indexOf(".") !== -1) return;
  if (soDangCuoi() === "0" && chuSo !== ".") bieuThuc = bieuThuc.slice(0, -1);
  bieuThuc += chuSo;
}

function themToanTu(toanTu) {
  const kyTuCuoi = bieuThuc.slice(-1);

  if (toanTu === "%") {
    if (/[0-9.)]/.test(kyTuCuoi)) bieuThuc += toanTu;
    return;
  }

  if ((kyTuCuoi === "" || kyTuCuoi === "(") && (toanTu === "*" || toanTu === "/")) return;

  if (/[+\-*/]/.test(toanTu) && /[+\-*/]/.test(kyTuCuoi)) {
    bieuThuc = bieuThuc.slice(0, -1) + toanTu;
    return;
  }

  bieuThuc += toanTu;
}

function themDauNgoac() {
  if (vuaTinhXong) {
    bieuThuc = "";
    vuaTinhXong = false;
  }

  const kyTuCuoi = bieuThuc.slice(-1);
  const soNgoacMo = (bieuThuc.match(/\(/g) || []).length;
  const soNgoacDong = (bieuThuc.match(/\)/g) || []).length;
  const canDongNgoac = kyTuCuoi === "(" || (soNgoacMo > soNgoacDong && /[0-9.)%]/.test(kyTuCuoi));

  bieuThuc += canDongNgoac ? ")" : "(";
}

function bamPhim(phim) {
  if (phim === "C") {
    bieuThuc = "";
    ketQua = "0";
    vuaTinhXong = false;
  } else if (phim === "=") {
    tinhKetQua();
  } else if (phim === "()") {
    themDauNgoac();
  } else if (/[0-9.]/.test(phim)) {
    themChuSo(phim);
  } else {
    if (vuaTinhXong) bieuThuc = ketQua;
    vuaTinhXong = false;
    themToanTu(phim);
  }

  veManHinh();
}

function tinhKetQua() {
  if (bieuThuc === "") return;
  try {
    ketQua = dinhDangSo(tinhRPN(chuyenRPN(docBieuThuc(bieuThuc))));
    vuaTinhXong = true;
  } catch (loi) {
    ketQua = "Lỗi";
    vuaTinhXong = false;
  }
}

function veManHinh() {
  oBieuThuc.textContent = vuaTinhXong ? mangToanTu(bieuThuc) + " =" : mangToanTu(bieuThuc);
  oKetQua.textContent = ketQua;
  oKetQua.setAttribute("aria-label", ketQua);
}

/* Bước 1: tách biểu thức thành số và phép toán, dấu trừ đầu chuỗi là phép trừ một ngôi */
function docBieuThuc(chuoi) {
  const danhSach = [];
  let i = 0;

  while (i < chuoi.length) {
    const kyTu = chuoi[i];

    if (/[0-9.]/.test(kyTu)) {
      let j = i;
      while (j < chuoi.length && /[0-9.]/.test(chuoi[j])) j++;
      const so = chuoi.slice(i, j);
      if (!Number.isFinite(Number(so))) throw new Error("Sai dinh dang so");
      danhSach.push(Number(so));
      i = j;
      continue;
    }

    if (KY_TU_TOAN.indexOf(kyTu) === -1) throw new Error("Ky tu khong ho tro");

    const truocDo = danhSach[danhSach.length - 1];
    const canDonNgoi = !(typeof truocDo === "number" || truocDo === ")" || truocDo === "%");

    if (canDonNgoi && kyTu === "-") danhSach.push("n");
    else if (!(canDonNgoi && kyTu === "+")) danhSach.push(kyTu);

    i++;
  }

  return danhSach;
}

/* Bước 2: đổi sang dạng RPN để không phải dùng eval */
function chuyenRPN(danhSach) {
  const kq = [];
  const nganXep = [];

  for (const phanTu of danhSach) {
    if (typeof phanTu === "number") {
      kq.push(phanTu);
    } else if (phanTu === "(") {
      nganXep.push(phanTu);
    } else if (phanTu === ")") {
      while (nganXep.length && nganXep[nganXep.length - 1] !== "(") kq.push(nganXep.pop());
      if (!nganXep.length) throw new Error("Thieu dau ngo");
      nganXep.pop();
    } else if (phanTu === "%") {
      kq.push(phanTu);
    } else {
      while (nganXep.length && nganXep[nganXep.length - 1] !== "(" &&
        (UU_TIEN[nganXep[nganXep.length - 1]] > UU_TIEN[phanTu] ||
          (UU_TIEN[nganXep[nganXep.length - 1]] === UU_TIEN[phanTu] && phanTu !== "n"))) {
        kq.push(nganXep.pop());
      }
      nganXep.push(phanTu);
    }
  }

  while (nganXep.length) {
    const dinh = nganXep.pop();
    if (dinh === "(") throw new Error("Thieu dau ngo");
    kq.push(dinh);
  }

  return kq;
}

/* Bước 3: tính RPN theo ngăn xếp */
function tinhRPN(rpn) {
  const ngan = [];

  for (const phanTu of rpn) {
    if (typeof phanTu === "number") {
      ngan.push(phanTu);
    } else if (phanTu === "%") {
      if (!ngan.length) throw new Error("Bieu thuc khong hop le");
      ngan.push(ngan.pop() / 100);
    } else if (phanTu === "n") {
      if (!ngan.length) throw new Error("Bieu thuc khong hop le");
      ngan.push(-ngan.pop());
    } else {
      if (ngan.length < 2) throw new Error("Bieu thuc khong hop le");
      const b = ngan.pop();
      const a = ngan.pop();
      if (phanTu === "+") ngan.push(a + b);
      else if (phanTu === "-") ngan.push(a - b);
      else if (phanTu === "*") ngan.push(a * b);
      else {
        if (b === 0) throw new Error("Khong chia duoc cho 0");
        ngan.push(a / b);
      }
    }
  }

  if (ngan.length !== 1) throw new Error("Bieu thuc khong hop le");
  return ngan[0];
}

function dinhDangSo(giaTri) {
  if (!Number.isFinite(giaTri)) throw new Error("Ket qua vo cung");
  return String(Number(giaTri.toPrecision(12)));
}

document.getElementById("ban-phim").addEventListener("click", function (suKien) {
  const nut = suKien.target.closest("[data-phim]");
  if (nut) bamPhim(nut.dataset.phim);
});

veManHinh();
