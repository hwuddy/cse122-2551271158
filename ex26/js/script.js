// ============================================================
// BÀI 26 - Xử lý biểu mẫu đăng ký CLB (Bootstrap 6)
// submit -> kiểm tra checkValidity() -> hiện .alert | reset -> ẩn alert
// ============================================================

const frmClb = document.getElementById('frmClb');
const ketQua = document.getElementById('ketQua');

frmClb.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!frmClb.checkValidity()) return;

  const hoTen = document.getElementById('hoTen').value.trim();
  const maSv = document.getElementById('maSv').value.trim();
  const lop = document.getElementById('lop').value;

  const knChon = frmClb.querySelector('input[name="kn"]:checked');
  const kyNang = knChon
    ? frmClb.querySelector(`label[for="${knChon.id}"]`).textContent.trim()
    : 'Chưa chọn';

  ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
  ketQua.classList.remove('d-none');
});

frmClb.addEventListener('reset', () => {
  ketQua.textContent = '';
  ketQua.classList.add('d-none');
});
