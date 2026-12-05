const TEN_THU = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

function tinhTenThu(ngay, thang, nam) {
  return TEN_THU[new Date(nam, thang - 1, ngay).getDay()];
}

function tinhLoiChao(gio) {
  if (gio < 12) return "Chào buổi sáng!";
  if (gio <= 17) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}

function soNgayCuaThang(thang, nam) {
  return new Date(nam, thang, 0).getDate();
}

function veToLich(ngay, thang, nam) {
  document.getElementById("hien-nam").textContent = nam;
  document.getElementById("hien-thang").textContent = "Tháng " + thang;
  document.getElementById("hien-ngay").textContent = ngay;
  document.getElementById("hien-thu").textContent = tinhTenThu(ngay, thang, nam);
  document.getElementById("loi-chao").textContent = tinhLoiChao(new Date().getHours());
}

function inLich() {
  const giaTri = [
    document.getElementById("nhap-ngay").value,
    document.getElementById("nhap-thang").value,
    document.getElementById("nhap-nam").value
  ];
  const ngay = Number(giaTri[0]);
  const thang = Number(giaTri[1]);
  const nam = Number(giaTri[2]);
  const baoLoi = document.getElementById("bao-loi");

  if (giaTri.some(function (gt) { return gt.trim() === ""; })) {
    baoLoi.textContent = "Vui lòng nhập đủ Ngày, Tháng, Năm.";
    return;
  }
  if (!Number.isInteger(ngay) || !Number.isInteger(thang) || !Number.isInteger(nam)) {
    baoLoi.textContent = "Ngày, Tháng, Năm phải là số nguyên.";
    return;
  }
  if (thang < 1 || thang > 12) {
    baoLoi.textContent = "Tháng phải từ 1 đến 12.";
    return;
  }
  if (nam < 1900 || nam > 2200) {
    baoLoi.textContent = "Năm phải từ 1900 đến 2200.";
    return;
  }

  const soNgayToiDa = soNgayCuaThang(thang, nam);
  if (ngay < 1 || ngay > soNgayToiDa) {
    baoLoi.textContent = "Tháng " + thang + " năm " + nam + " chỉ có từ 1 đến " + soNgayToiDa + " ngày.";
    return;
  }

  baoLoi.textContent = "";
  veToLich(ngay, thang, nam);
}

document.getElementById("formlich").addEventListener("submit", function (suKien) {
  suKien.preventDefault();
  inLich();
});

const homNay = new Date();
veToLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
