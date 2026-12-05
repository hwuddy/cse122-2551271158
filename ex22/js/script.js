/* ============================================================
   BÀI 22 - JavaScript: bật/tắt class "toi" và ghi nhớ lựa chọn
   ============================================================ */

(function () {
  'use strict';

  var KEY = 'ex22-giao-dien';

  var body = document.body;
  var gat = document.getElementById('cong-gat');
  var trangThai = document.getElementById('trang-thai');
  var nutDoi = document.getElementById('nut-doi');
  var nutHeThong = document.getElementById('nut-he-thong');
  var oBien = document.querySelectorAll('[data-bien]');
  var heThich = window.matchMedia('(prefers-color-scheme: dark)');

  /* Đọc giá trị thật của biến CSS ngay lúc đó để tô bảng "Hiện tại" */
  function capNhatBangBien() {
    var tinh = getComputedStyle(body);
    for (var i = 0; i < oBien.length; i++) {
      var ten = oBien[i].getAttribute('data-bien');
      var giaTri = tinh.getPropertyValue(ten).trim();
      oBien[i].querySelector('b').textContent = giaTri;
      oBien[i].querySelector('.song__o').style.backgroundColor = giaTri;
    }
  }

  /* Một lần bật class là cả trang đổi màu theo var() */
  function dat(giaoDienToi, luu) {
    body.classList.toggle('toi', giaoDienToi);

    gat.setAttribute('aria-checked', String(giaoDienToi));
    gat.setAttribute('aria-label', giaoDienToi ? 'Bật giao diện sáng' : 'Bật giao diện tối');
    trangThai.textContent = giaoDienToi ? 'Tối' : 'Sáng';

    if (luu) {
      localStorage.setItem(KEY, giaoDienToi ? 'toi' : 'sang');
    }

    capNhatBangBien();
  }

  function dangToi() {
    return body.classList.contains('toi');
  }

  function daoChieu() {
    dat(!dangToi(), true);
  }

  /* --- Lựa chọn ban đầu: đã lưu > theo hệ thống > sáng --- */
  var daLuu = localStorage.getItem(KEY);
  dat(daLuu === null ? heThich.matches : daLuu === 'toi', false);

  /* --- Kích hoạt --- */
  gat.addEventListener('click', daoChieu);
  if (nutDoi) nutDoi.addEventListener('click', daoChieu);

  if (nutHeThong) {
    nutHeThong.addEventListener('click', function () {
      localStorage.removeItem(KEY);
      dat(heThich.matches, false);
    });
  }

  document.addEventListener('keydown', function (ev) {
    var dangGochu = /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName);
    if (!dangGochu && !ev.ctrlKey && !ev.altKey && !ev.metaKey && ev.key.toLowerCase() === 't') {
      daoChieu();
    }
  });

  /* Người dùng chưa tự chọn thì đi theo hệ thống */
  var theoHeThong = function () {
    if (localStorage.getItem(KEY) === null) dat(heThich.matches, false);
  };
  if (heThich.addEventListener) heThich.addEventListener('change', theoHeThong);
  else if (heThich.addListener) heThich.addListener(theoHeThong);

  /* Bật hiệu ứng chuyển màu sau khi đã vẽ khung hình đầu tiên */
  requestAnimationFrame(function () {
    body.classList.add('da-san');
  });
})();
