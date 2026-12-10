# LMS Offline IPAS (bagian IPA) Kelas 3–6 · SDN Nyalindung 3

LMS lokal untuk guru IPAS. Guru bisa menyajikan materi di kelas tanpa internet, memakai 55 media interaktif, mengadakan kuis, dan membuat soal dengan AI (Gemini).

Di SD kelas 3–6, mata pelajarannya adalah **IPAS** (IPA dan IPS digabung). LMS ini memuat **bagian IPA** dari CP IPAS (Keputusan Kepala BSKAP No. 046/H/KR/2025). Topik IPS dari CP belum disertakan.

## Coba langsung (demo online)

**Link demo:** _diisi setelah deploy_

Buka link tersebut, lalu klik **Coba sebagai Guru** atau **Coba sebagai Admin**. Tidak perlu mendaftar.

- Akun manual: `guru` / `guru123` atau `admin` / `admin123`.
- Demo berjalan di layanan gratis. Kalau sudah lama tidak dibuka, pemuatan pertama bisa memakan waktu sekitar 1 menit.
- Data demo kembali ke isi awal setiap server dimulai ulang. Beberapa fitur admin (ganti sandi, pulihkan cadangan, kunci AI) dikunci khusus di versi demo.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/arielfaqih/lms_sd_cipinang)

![Halaman masuk versi demo](docs/readme/demo-masuk.jpg)

## Fitur utama

- **Materi Kelas 3–6** per bab dan subbab, siap disajikan di layar kelas atau smartboard.
- **55 media interaktif** yang bisa dimainkan siswa. Setiap media punya misi langkah demi langkah, kesimpulan, dan panduan guru.
- **Pustaka Media** dengan gambar cuplikan untuk setiap media.
- **Remote presentasi dari HP** dengan memindai kode QR.
- **Bank soal, kuis kelas, cetak soal, dan LKPD.**
- **Buat soal dengan AI** (Google Gemini). Hanya fitur ini yang memerlukan internet.
- **Admin:** kelola pengguna, cadangan dan pemulihan data, serta pengaturan.

![Pustaka Media](docs/readme/pustaka-media.jpg)

![Beranda guru](docs/panduan-guru/gambar/03-beranda.jpg)

![Menyajikan materi di kelas](docs/panduan-guru/gambar/05-sajikan-pemantik.jpg)

## Teknologi

- **Node.js 22** dan **Express**: server web
- **SQLite** (modul `node:sqlite` bawaan Node.js): basis data dalam satu berkas `data/lms.db`
- **HTML, CSS, dan JavaScript** tanpa CDN, sehingga berjalan penuh tanpa internet
- **Playwright**: tes tampilan otomatis (`npm test`)
- Installer Windows dibuat dengan **PowerShell** dan **.NET Framework (C#)** (`tools/buat-installer.ps1`)

## Menjalankan di komputer sendiri

```bash
node server.js          # butuh Node.js 22.13 atau lebih baru
# buka http://localhost:3000, masuk dengan admin / admin123
```

Untuk sekolah tersedia installer Windows yang sudah membawa Node.js, sehingga guru cukup klik dua kali. Panduan lengkap ada di **[PANDUAN.md](PANDUAN.md)**.
