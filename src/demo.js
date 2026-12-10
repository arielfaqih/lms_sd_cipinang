// Mode demo (LMS_DEMO=1): untuk versi online yang dicoba orang lain lewat satu link, misalnya di Render.com.
// - Akun admin/admin123 dan guru/guru123 siap pakai (tanpa wajib ganti sandi) dan tidak bisa dikunci pengunjung.
// - Halaman masuk punya tombol "Coba sebagai Guru/Admin" (sekali klik).
// - Fitur yang bisa merusak demo untuk pengunjung lain dinonaktifkan.
'use strict';
const db = require('./db');

const AKTIF = process.env.LMS_DEMO === '1';
const AKUN = { guru: 'guru123', admin: 'admin123' };

// Dijalankan sekali saat server mulai: kembalikan akun demo ke keadaan siap pakai
function siapkan() {
  if (!AKTIF) return;
  for (const [u, s] of Object.entries(AKUN)) {
    db.run('UPDATE users SET pass_hash = ?, harus_ganti = 0, aktif = 1 WHERE username = ?', db.hashPassword(s), u);
  }
  db.setSetting('hanya_jaringan_lokal', '0');
  console.log('  MODE DEMO aktif: akun guru/guru123 dan admin/admin123 siap dipakai.');
}

// Aksi yang dinonaktifkan pada mode demo (metode POST)
const DIKUNCI = [
  [/^\/akun\/sandi$/, 'Mengganti kata sandi'],
  [/^\/admin\/pengguna\/\d+\/(status|reset)$/, 'Menonaktifkan atau mereset akun'],
  [/^\/admin\/restore$/, 'Memulihkan cadangan'],
  [/^\/admin\/pengaturan\/(ai|tes|pasang-libreoffice)$/, 'Mengubah kunci AI dan memasang LibreOffice'],
];

function lindungi(req, res, next) {
  if (!AKTIF || req.method !== 'POST') return next();
  if (req.path === '/admin/pengaturan' && req.body) delete req.body.hanya_jaringan_lokal;
  const k = DIKUNCI.find(([re]) => re.test(req.path));
  if (!k) return next();
  const { page, html } = require('./html');
  const pesan = `${k[1]} dinonaktifkan pada versi demo online. Di versi yang dipasang di sekolah, fitur ini berfungsi normal.`;
  res.status(403).send(page({ title: 'Mode demo', user: req.user, galat: pesan,
    body: html`<div class="card"><h1>Fitur ini dikunci di versi demo</h1><p>${pesan}</p><p><a class="btn" href="javascript:history.back()">Kembali</a></p></div>` }));
}

module.exports = { AKTIF, AKUN, siapkan, lindungi };
