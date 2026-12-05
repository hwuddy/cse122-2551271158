const DANH_SACH_O = ["gio-chuc", "gio-hang", "phut-chuc", "phut-hang", "giay-chuc", "giay-hang"];

function haiChuSo(so) {
  return so < 10 ? "0" + so : String(so);
}

function duongDanAnh(chuSo) {
  return "images/0" + chuSo + ".gif";
}

function tinhLoiChao(gio) {
  if (gio < 12) return "Chào buổi sáng!";
  if (gio <= 17) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}

function veDongHo() {
  const bayGio = new Date();
  const chuoiGio = haiChuSo(bayGio.getHours()) + haiChuSo(bayGio.getMinutes()) + haiChuSo(bayGio.getSeconds());

  for (let i = 0; i < DANH_SACH_O.length; i++) {
    document.getElementById(DANH_SACH_O[i]).src = duongDanAnh(chuoiGio[i]);
  }

  document.getElementById("dong-ho").setAttribute("aria-label", chuoiGio.slice(0, 2) + ":" + chuoiGio.slice(2, 4) + ":" + chuoiGio.slice(4, 6));
  document.getElementById("loi-chao").textContent = tinhLoiChao(bayGio.getHours());
}

veDongHo();
setInterval(veDongHo, 1000);
