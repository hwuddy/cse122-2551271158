const formNhap = document.querySelector(".thanh-nhap");
const oNhap = document.querySelector(".o-nhap");
const danhSach = document.querySelector(".danh-sach");
const chanTrang = document.querySelector(".chan-trang");

function themViec(ten, xong) {
  const viec = document.createElement("li");
  if (xong) viec.classList.add("done");

  const oKiem = document.createElement("span");
  oKiem.className = "o-kiem";

  const tenViec = document.createElement("span");
  tenViec.className = "ten-viec";
  tenViec.textContent = ten;

  const nutXoa = document.createElement("button");
  nutXoa.type = "button";
  nutXoa.className = "nut-xoa";
  nutXoa.textContent = "Xoá";

  viec.append(oKiem, tenViec, nutXoa);
  danhSach.appendChild(viec);
  demViec();
}

function demViec() {
  const conLai = danhSach.querySelectorAll("li:not(.done)").length;
  chanTrang.textContent = "Còn " + conLai + " việc chưa hoàn thành";
}

formNhap.addEventListener("submit", function (suKien) {
  suKien.preventDefault();

  const ten = oNhap.value.trim();
  if (ten === "") return;

  themViec(ten, false);
  oNhap.value = "";
  oNhap.focus();
});

danhSach.addEventListener("click", function (suKien) {
  const nutBiBam = suKien.target.closest("button");

  if (nutBiBam) {
    if (nutBiBam.classList.contains("nut-xoa")) nutBiBam.closest("li").remove();
    demViec();
    return;
  }

  const viec = suKien.target.closest("li");
  if (!viec) return;

  viec.classList.toggle("done");
  demViec();
});

themViec("Học bài chương 2", false);
themViec("Nộp bài 16 trên GitHub", false);
themViec("Đọc trước giáo trình chương 2", true);
