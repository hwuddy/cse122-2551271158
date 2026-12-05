const cacThe = document.querySelectorAll(".luoiky-quan .the");
const trangThai = document.getElementById("trang-thai");

function hienThi(the) {
  const ten = the.querySelector("h2").textContent.trim();
  const moTa = the.querySelector("p").textContent.trim();
  trangThai.textContent = "Bạn đang xem: " + ten + " - " + moTa;

  for (let i = 0; i < cacThe.length; i++) {
    cacThe[i].classList.toggle("da-chon", cacThe[i] === the);
  }
}

for (let i = 0; i < cacThe.length; i++) {
  cacThe[i].tabIndex = 0;
  cacThe[i].addEventListener("click", function () {
    hienThi(cacThe[i]);
  });
  cacThe[i].addEventListener("keydown", function (suKien) {
    if (suKien.key === "Enter" || suKien.key === " ") {
      suKien.preventDefault();
      hienThi(cacThe[i]);
    }
  });
}
