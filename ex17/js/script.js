const formDangKy = document.querySelector(".thedk");
const ketQua = document.querySelector(".ket-qua");

const oHoTen = document.querySelector("#ho-ten");
const oEmail = document.querySelector("#email");
const oMatKhau = document.querySelector("#mat-khau");
const oXacNhan = document.querySelector("#xac-nhan");

const dinhDangEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function datTrangThai(o, hopLe, lyDo) {
  const tb = o.nextElementSibling;

  o.classList.remove("ok", "loi");
  tb.classList.remove("ok", "loi");

  if (hopLe) {
    o.classList.add("ok");
    tb.classList.add("ok");
    tb.textContent = "✓ Hợp lệ";
  } else {
    o.classList.add("loi");
    tb.classList.add("loi");
    tb.textContent = "✗ " + lyDo;
  }

  return hopLe;
}

function kiemTraHoTen() {
  const hoTen = oHoTen.value.trim();

  if (hoTen === "") return datTrangThai(oHoTen, false, "Họ và tên không được để trống");
  if (hoTen.length < 2) return datTrangThai(oHoTen, false, "Họ và tên phải có ít nhất 2 ký tự");

  return datTrangThai(oHoTen, true);
}

function kiemTraEmail() {
  const email = oEmail.value.trim();

  if (email === "") return datTrangThai(oEmail, false, "Email không được để trống");
  if (!dinhDangEmail.test(email)) {
    return datTrangThai(oEmail, false, "Email phải có dạng an.nv@tlu.edu.vn");
  }

  return datTrangThai(oEmail, true);
}

function kiemTraMatKhau() {
  const matKhau = oMatKhau.value;

  if (matKhau === "") return datTrangThai(oMatKhau, false, "Mật khẩu không được để trống");
  if (matKhau.length < 6) return datTrangThai(oMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");

  return datTrangThai(oMatKhau, true);
}

function kiemTraXacNhan() {
  const xacNhan = oXacNhan.value;

  if (xacNhan === "") return datTrangThai(oXacNhan, false, "Xác nhận mật khẩu không được để trống");
  if (xacNhan !== oMatKhau.value) {
    return datTrangThai(oXacNhan, false, "Xác nhận mật khẩu phải khớp với mật khẩu");
  }

  return datTrangThai(oXacNhan, true);
}

const danhSachTruong = [
  { o: oHoTen, kiemTra: kiemTraHoTen },
  { o: oEmail, kiemTra: kiemTraEmail },
  { o: oMatKhau, kiemTra: kiemTraMatKhau },
  { o: oXacNhan, kiemTra: kiemTraXacNhan },
];

danhSachTruong.forEach(function (truong) {
  truong.o.addEventListener("input", function () {
    ketQua.classList.remove("hien");
    truong.kiemTra();

    // Mật khẩu đổi thì ô xác nhận phải kiểm tra lại, nhưng chỉ khi người dùng đã gõ vào ô đó
    if (truong.o === oMatKhau && oXacNhan.value !== "") kiemTraXacNhan();
  });
});

formDangKy.addEventListener("submit", function (suKien) {
  suKien.preventDefault();

  // Không dùng every() vì nó dừng lại ở trường sai đầu tiên, các ô dưới sẽ thiếu thông báo
  let tatCaHopLe = true;
  danhSachTruong.forEach(function (truong) {
    if (!truong.kiemTra()) tatCaHopLe = false;
  });

  if (!tatCaHopLe) {
    ketQua.classList.remove("hien");
    return;
  }

  ketQua.textContent = "Đăng ký thành công cho " + oHoTen.value.trim() + "!";
  ketQua.classList.add("hien");
});
