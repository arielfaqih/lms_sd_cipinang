// Isi lengkap Kelas 3 (Fase B) sesuai CP IPAS bagian IPA, Keputusan Kepala BSKAP
// No. 046/H/KR/2025. CP Fase B berlaku untuk kelas 3 dan 4; pembagian topik per kelas
// mengikuti ATP sekolah. Topik kelas 3 di sini melengkapi topik kelas 4 (tidak tumpang tindih):
// ciri makhluk hidup, bagian tubuh tumbuhan dan hewan, sifat benda, serta cuaca.
// Bahasa dibuat lebih sederhana dan kalimat lebih pendek untuk siswa usia 8–9 tahun.
'use strict';

const I = (t, arti) => `<span class="istilah">${t}</span>${arti ? ` (${arti})` : ''}`;
const L = (arr) => `<ul><li>${arr.join('</li><li>')}</li></ul>`;
const T = (teks, petunjuk, kunci) => ({ teks, petunjuk, kunci });
const KEG = (prediksi, langkah, catat, pertanyaan) => ({ prediksi, langkah, catat, pertanyaan });
const DISKUSI = (pertanyaan) => ({ prediksi: '', langkah: [], catat: '', pertanyaan });
const PENUTUP = '<p>Tulis jawabanmu di buku, lalu ceritakan kepada teman sebangku.</p>';
const BINGUNG = 'Bagian mana yang masih membingungkan? Tuliskan agar bisa ditanyakan kepada guru.';

function layar(o) {
  return [
    { jenis: 'pemantik', judul: o.pemantik[0], isi: o.pemantik[1] },
    { jenis: 'tujuan', judul: 'Hari ini kita akan belajar', isi: L(o.tujuan) },
    { jenis: 'pengamatan', judul: o.amati[0], isi: o.amati[1], keg: o.amati[2] },
    { jenis: 'penjelasan', judul: o.jelas1[0], isi: o.jelas1[1], media: 'INTERAKTIF' },
    { jenis: 'penjelasan', judul: o.jelas2[0], isi: o.jelas2[1] },
    { jenis: 'contoh', judul: o.contoh[0], isi: L(o.contoh[1]) },
    { jenis: 'latihan', judul: 'Ayo berdiskusi', isi: '<p>Diskusikan bersama kelompokmu. Buka petunjuk satu per satu jika perlu.</p>', keg: DISKUSI(o.diskusi) },
    { jenis: 'rangkuman', judul: 'Rangkuman', isi: L(o.rangkuman) },
    { jenis: 'refleksi', judul: 'Ayo merefleksi', isi: L(o.refleksi.concat([BINGUNG])) + PENUTUP },
    { jenis: 'penilaian', judul: 'Ayo menjawab' },
  ];
}

// Struktur bab dan tujuan pembelajaran kelas 3
const BAB_KELAS3 = [
  { judul: 'Makhluk Hidup di Sekitarku', subbab: [
    ['Ciri-ciri Makhluk Hidup', 'Siswa dapat membedakan makhluk hidup dan benda tak hidup berdasarkan ciri-cirinya (bernapas, makan dan minum, tumbuh, bergerak, berkembang biak, dan peka terhadap rangsang) melalui pengamatan di sekitar sekolah.'],
    ['Bagian Tubuh Tumbuhan dan Fungsinya', 'Siswa dapat mengidentifikasi bagian tubuh tumbuhan (akar, batang, daun, bunga, buah, dan biji) beserta fungsinya melalui pengamatan tanaman di sekitar.'],
    ['Bagian Tubuh Hewan dan Fungsinya', 'Siswa dapat menghubungkan bentuk bagian tubuh hewan (kaki, sayap, sirip, paruh, ekor, dan penutup tubuh) dengan fungsinya untuk bergerak, makan, dan melindungi diri.'],
  ] },
  { judul: 'Benda di Sekitarku', subbab: [
    ['Sifat Benda dan Bahan Penyusunnya', 'Siswa dapat menyelidiki sifat benda (keras atau lunak, lentur atau kaku, tembus pandang atau tidak, menyerap air atau tidak) dan memilih bahan yang tepat untuk membuat benda sehari-hari.'],
  ] },
  { judul: 'Cuaca di Sekitarku', subbab: [
    ['Cuaca dan Pengaruhnya bagi Kehidupan', 'Siswa dapat mengamati dan mencatat keadaan cuaca harian (cerah, berawan, hujan, dan berangin), serta menjelaskan pengaruh cuaca terhadap kegiatan manusia, hewan, dan tumbuhan.'],
  ] },
];

const MATERI_KELAS3 = [
  // ------------------------------------------------------------------ 1
  { kelas: 3, judul: 'Ciri-ciri Makhluk Hidup', komps: layar({
    pemantik: ['Robot mainan bisa berjalan', '<p>Adik punya robot mainan. Robot itu bisa berjalan dan menyala.</p><p>Kucing di rumah juga bisa berjalan.</p><h3>Apakah robot mainan itu makhluk hidup seperti kucing?</h3>'],
    tujuan: ['Menyebutkan ciri-ciri makhluk hidup.', 'Membedakan makhluk hidup dan benda tak hidup.', 'Memberi contoh makhluk hidup dan benda tak hidup di sekitar sekolah.'],
    amati: ['Ayo menjelajah halaman sekolah', '<p>Bekerja berkelompok. Bawa buku catatan dan pensil.</p>',
      KEG('Menurutmu, apa saja yang akan kamu temukan di halaman sekolah? Mana yang hidup dan mana yang tidak hidup?',
        ['Berjalan pelan-pelan di halaman sekolah bersama kelompokmu.', 'Catat 5 benda atau makhluk yang kamu lihat.', 'Amati: apakah ia bernapas, makan, tumbuh, atau bergerak sendiri?', 'Jangan memetik tanaman atau mengganggu hewan.'],
        'Buat tabel: Nama yang ditemukan | Hidup atau tidak hidup | Alasannya.',
        [T('Sebutkan makhluk hidup yang kamu temukan. Apa buktinya bahwa ia hidup?', ['Apakah ia bergerak sendiri?', 'Apakah ia butuh makan atau minum?'], 'Jawaban bervariasi, misalnya semut, burung, rumput, dan pohon. Buktinya: semut bergerak dan mencari makan, pohon tumbuh dan butuh air.'),
          T('Batu tidak bergerak dan tidak tumbuh. Termasuk apa batu?', ['Apakah batu bernapas atau makan?'], 'Batu termasuk benda tak hidup karena tidak bernapas, tidak makan, tidak tumbuh, dan tidak berkembang biak.')])],
    jelas1: ['Hidup atau tidak hidup?', `<p>Mainkan permainan pada media. Pilih apakah setiap gambar termasuk makhluk hidup atau benda tak hidup.</p>${L([`${I('Makhluk hidup')}: manusia, hewan, dan tumbuhan.`, `${I('Benda tak hidup')}: batu, meja, sepatu, mainan, dan air.`, 'Makhluk hidup memiliki semua ciri kehidupan. Benda tak hidup tidak memilikinya.'])}`],
    jelas2: ['Ciri-ciri makhluk hidup', L(['<b>Bernapas</b> serta <b>makan dan minum</b>: ikan bernapas dengan insang, tumbuhan menyerap air lewat akar.', '<b>Tumbuh</b> dari kecil menjadi besar dan <b>berkembang biak</b> agar tidak punah.', '<b>Bergerak</b>: hewan berpindah tempat, tumbuhan bergerak ke arah cahaya.', `<b>Peka terhadap ${I('rangsang', 'sesuatu dari luar')}</b>: daun putri malu menutup jika disentuh.`])],
    contoh: ['Ciri makhluk hidup di sekitar kita', ['Ayam bertelur, lalu telurnya menetas menjadi anak ayam (berkembang biak).', 'Tanaman cabai di pot tumbuh makin tinggi setiap minggu.', 'Kucing lari menjauh saat mendengar suara keras (peka terhadap rangsang).', 'Robot mainan bisa bergerak, tetapi tidak makan, tidak tumbuh, dan tidak berkembang biak. Jadi robot bukan makhluk hidup.']],
    diskusi: [
      T('Api bisa membesar dan "membutuhkan" kayu. Apakah api makhluk hidup?', ['Cocokkan dengan semua ciri makhluk hidup.', 'Apakah api bernapas dan berkembang biak seperti hewan?'], 'Bukan. Api tidak memiliki semua ciri makhluk hidup. Api tidak bernapas, tidak tumbuh seperti makhluk hidup, dan tidak berkembang biak.'),
      T('Mengapa tanaman dikatakan bergerak, padahal tidak berjalan?', ['Ingat daun putri malu.', 'Ke mana arah batang tanaman di dekat jendela?'], 'Tumbuhan bergerak tanpa berpindah tempat, misalnya daun putri malu menutup saat disentuh dan batang tumbuh ke arah cahaya.'),
      T('Apa yang terjadi jika ikan di akuarium tidak diberi makan berhari-hari?', ['Ciri makhluk hidup apa yang berhubungan dengan makan?'], 'Ikan akan lemas dan bisa mati, karena makhluk hidup membutuhkan makanan untuk bertahan hidup.')],
    rangkuman: ['Makhluk hidup terdiri atas manusia, hewan, dan tumbuhan.', 'Ciri makhluk hidup: bernapas, makan dan minum, tumbuh, bergerak, berkembang biak, dan peka terhadap rangsang.', 'Benda tak hidup tidak memiliki ciri-ciri tersebut.', 'Benda yang bisa bergerak belum tentu makhluk hidup.'],
    refleksi: ['Sebutkan tiga makhluk hidup yang ada di rumahmu.', 'Apa yang kamu lakukan agar tanaman atau hewan peliharaan di rumah tetap hidup?'],
  }), soal: [
    ['pg', 'Berikut ini yang termasuk makhluk hidup adalah …', ['batu', 'sepatu', 'pohon mangga', 'meja'], 'C', 'Pohon mangga bernapas, tumbuh, dan berkembang biak.', 'mudah'],
    ['pg', 'Ayam bertelur dan telurnya menetas. Ini menunjukkan ciri makhluk hidup, yaitu …', ['bernapas', 'berkembang biak', 'bergerak', 'peka terhadap rangsang'], 'B', 'Ayam menghasilkan keturunan, yaitu anak ayam.', 'mudah'],
    ['pg', 'Daun putri malu menutup ketika disentuh. Ini menunjukkan bahwa tumbuhan …', ['butuh makan', 'tumbuh', 'peka terhadap rangsang', 'berkembang biak'], 'C', 'Sentuhan adalah rangsang dari luar.', 'sedang'],
    ['bs', 'Robot mainan yang bisa berjalan termasuk makhluk hidup.', [], 'Salah', 'Robot tidak bernapas, tidak makan, tidak tumbuh, dan tidak berkembang biak.', 'mudah'],
    ['isian', 'Ikan bernapas menggunakan …', [], 'insang', 'Insang menyerap oksigen dari air.', 'sedang'],
    ['uraian', 'Sebutkan dua ciri makhluk hidup yang dimiliki kucing! Beri contohnya!', [], 'Contoh: kucing makan (memakan ikan), kucing bergerak (berlari), kucing tumbuh (dari anak kucing menjadi besar), kucing berkembang biak (melahirkan anak).', 'Makhluk hidup memiliki semua ciri kehidupan.', 'sedang'],
  ] },

  // ------------------------------------------------------------------ 2
  { kelas: 3, judul: 'Bagian Tubuh Tumbuhan dan Fungsinya', komps: layar({
    pemantik: ['Tanaman yang layu', '<p>Rina lupa menyiram tanaman bayam di pot selama seminggu. Daunnya menjadi layu dan lemas.</p><p>Setelah disiram, besok paginya tanaman itu segar kembali.</p><h3>Lewat bagian mana air masuk ke tubuh tanaman?</h3>'],
    tujuan: ['Menyebutkan bagian-bagian tubuh tumbuhan.', 'Menjelaskan fungsi akar, batang, daun, bunga, buah, dan biji.', 'Merawat tanaman di sekitar dengan benar.'],
    amati: ['Ayo mengamati tanaman', '<p>Bekerja berkelompok. Siapkan satu tanaman kecil yang dicabut bersama akarnya (misalnya rumput liar atau kangkung), kaca pembesar, dan kertas.</p>',
      KEG('Menurutmu, bagian apa saja yang dimiliki tanaman itu?',
        ['Letakkan tanaman di atas kertas.', 'Amati akarnya dengan kaca pembesar. Seperti apa bentuknya?', 'Raba batangnya. Keras atau lunak?', 'Amati daunnya: warna, bentuk, dan garis-garis tulang daun.', 'Gambar tanaman itu dan tulis nama setiap bagian.'],
        'Buat tabel: Bagian tanaman | Warna | Bentuk | Letaknya (di dalam tanah atau di atas tanah).',
        [T('Bagian mana yang berada di dalam tanah? Untuk apa?', ['Bagian ini mencengkeram tanah.', 'Tanaman layu jika bagian ini tidak mendapat air.'], 'Akar. Akar menyerap air dari tanah dan membuat tanaman berdiri kuat.'),
          T('Mengapa sebagian besar daun berwarna hijau?', ['Daun adalah tempat tumbuhan membuat makanan.'], 'Daun mengandung zat hijau daun. Zat ini membantu tumbuhan membuat makanan dengan bantuan cahaya matahari.')])],
    jelas1: ['Bagian tubuh tumbuhan', `<p>Ketuk setiap bagian tanaman pada media untuk melihat fungsinya, lalu bantu tanaman tumbuh dengan memberi air dan cahaya.</p>${L([`${I('Akar')}: menyerap air dari tanah dan menguatkan tanaman.`, `${I('Batang')}: menopang tanaman dan mengalirkan air ke daun.`, `${I('Daun')}: tempat membuat makanan.`, `${I('Bunga')}, ${I('buah')}, dan ${I('biji')}: untuk berkembang biak.`])}`],
    jelas2: ['Bagaimana tumbuhan membuat makanan?', L(['Akar menyerap air dari tanah, lalu air naik melalui batang menuju daun.', 'Daun menangkap cahaya matahari dan udara.', 'Di daun, air, udara, dan cahaya diolah menjadi makanan. Proses ini disebut <b>fotosintesis</b>.', 'Sisa makanan disimpan di umbi, batang, buah, atau biji, misalnya pada singkong, tebu, mangga, dan jagung.'])],
    contoh: ['Bagian tumbuhan yang kita manfaatkan', ['Akar: wortel dan lobak yang kita makan.', 'Batang dan daun: tebu yang manis, kayu untuk meja, serta bayam dan kangkung untuk sayur.', 'Bunga: bunga melati untuk hiasan, bunga pepaya untuk sayur.', 'Buah dan biji: mangga, padi, jagung, dan kacang tanah.']],
    diskusi: [
      T('Mengapa tanaman di dalam rumah yang gelap lama-lama menjadi pucat dan lemah?', ['Apa yang dibutuhkan daun untuk membuat makanan?'], 'Tanaman kurang mendapat cahaya matahari, sehingga tidak dapat membuat makanan dengan baik.'),
      T('Saat menanam pohon, mengapa kita harus menimbun akarnya dengan tanah?', ['Apa fungsi akar?'], 'Akar perlu berada di dalam tanah agar dapat menyerap air dan membuat pohon berdiri kuat.'),
      T('Biji mangga yang ditanam dapat tumbuh menjadi pohon mangga baru. Apa fungsi biji?', ['Ingat ciri makhluk hidup: berkembang biak.'], 'Biji berfungsi untuk berkembang biak, yaitu menghasilkan tumbuhan baru.')],
    rangkuman: ['Bagian tubuh tumbuhan: akar, batang, daun, bunga, buah, dan biji.', 'Akar menyerap air; batang menopang dan mengalirkan air; daun membuat makanan.', 'Bunga, buah, dan biji berguna untuk berkembang biak.', 'Tumbuhan membutuhkan air, udara, tanah, dan cahaya matahari.'],
    refleksi: ['Bagian tumbuhan apa yang paling sering kamu makan?', 'Tanaman apa di rumah atau sekolah yang akan kamu rawat? Bagaimana caranya?'],
  }), soal: [
    ['pg', 'Bagian tumbuhan yang berfungsi menyerap air dari tanah adalah …', ['daun', 'akar', 'bunga', 'buah'], 'B', 'Akar menyerap air dan menguatkan tumbuhan.', 'mudah'],
    ['pg', 'Tempat tumbuhan membuat makanan adalah …', ['akar', 'batang', 'daun', 'biji'], 'C', 'Daun membuat makanan dengan bantuan cahaya matahari.', 'mudah'],
    ['pg', 'Wortel yang kita makan sebenarnya adalah bagian …', ['batang', 'daun', 'akar', 'bunga'], 'C', 'Wortel adalah akar yang menyimpan cadangan makanan.', 'sedang'],
    ['bs', 'Batang tumbuhan berfungsi mengalirkan air dari akar ke daun.', [], 'Benar', 'Batang juga menopang tumbuhan agar dapat berdiri.', 'mudah'],
    ['isian', 'Bagian tumbuhan yang dapat ditanam dan tumbuh menjadi tumbuhan baru adalah …', [], 'biji', 'Contoh: biji jagung dan biji mangga.', 'sedang'],
    ['uraian', 'Mengapa tanaman yang tidak disiram akan layu? Jelaskan!', [], 'Akar tidak mendapat air untuk diserap, sehingga batang dan daun kekurangan air. Daun tidak dapat membuat makanan dan menjadi layu.', 'Tumbuhan membutuhkan air untuk hidup.', 'sulit'],
  ] },

  // ------------------------------------------------------------------ 3
  { kelas: 3, judul: 'Bagian Tubuh Hewan dan Fungsinya', komps: layar({
    pemantik: ['Bebek berenang, ayam tidak', '<p>Bebek dan ayam sama-sama unggas. Bebek senang berenang di kolam.</p><p>Ayam justru menjauhi air.</p><h3>Bagian tubuh apa yang membuat bebek pandai berenang?</h3>'],
    tujuan: ['Menyebutkan bagian tubuh hewan.', 'Menjelaskan fungsi bagian tubuh hewan untuk bergerak, makan, dan melindungi diri.', 'Menghubungkan bentuk tubuh hewan dengan tempat hidupnya.'],
    amati: ['Ayo membandingkan kaki unggas', '<p>Amati gambar atau hewan asli: ayam, bebek, dan burung. Bisa juga dari buku atau poster.</p>',
      KEG('Apakah bentuk kaki ayam dan bebek sama? Coba tebak sebelum mengamati!',
        ['Amati kaki ayam. Apakah jarinya terpisah?', 'Amati kaki bebek. Apa yang ada di antara jari-jarinya?', 'Amati paruh ayam dan paruh bebek. Bandingkan bentuknya.', 'Gambar kedua kaki dan kedua paruh itu.'],
        'Buat tabel: Nama hewan | Bentuk kaki | Bentuk paruh | Tempat mencari makan.',
        [T('Apa yang ada di antara jari-jari kaki bebek? Apa gunanya?', ['Bagian ini mirip kipas.', 'Bebek mendayung di air dengan kakinya.'], 'Ada selaput. Selaput membantu bebek mendayung saat berenang.'),
          T('Mengapa paruh bebek pipih dan lebar, sedangkan paruh ayam runcing?', ['Di mana bebek mencari makan?', 'Ayam mematuk biji di tanah.'], 'Paruh bebek pipih untuk menyaring makanan di lumpur dan air. Paruh ayam runcing untuk mematuk biji-bijian di tanah.')])],
    jelas1: ['Kenali tubuh hewan', `<p>Ketuk bagian tubuh hewan pada media untuk melihat fungsinya, lalu jawab teka-tekinya.</p>${L([`Alat gerak: ${I('kaki')} untuk berjalan, ${I('sayap')} untuk terbang, ${I('sirip')} untuk berenang.`, `${I('Paruh')} dan mulut untuk mengambil makanan.`, `${I('Ekor')} untuk menjaga keseimbangan dan mengusir lalat.`])}`],
    jelas2: ['Penutup tubuh hewan', L(['<b>Rambut</b> dan <b>bulu</b>: menghangatkan tubuh, misalnya kucing, kambing, dan ayam.', '<b>Sisik</b>: melindungi tubuh di air, misalnya ikan.', '<b>Cangkang</b>: tempat bersembunyi dan melindungi diri, misalnya kura-kura dan siput.', 'Penutup tubuh disesuaikan dengan tempat hidup hewan.'])],
    contoh: ['Bagian tubuh hewan di sekitar kita', ['Cicak di dinding tidak jatuh karena telapak kakinya dapat menempel.', 'Kucing punya kumis untuk merasakan lebar lubang yang akan dilewati.', 'Sapi mengibaskan ekornya untuk mengusir lalat.', 'Siput masuk ke dalam cangkangnya jika disentuh.']],
    diskusi: [
      T('Ikan tidak punya kaki. Bagaimana ikan bergerak di air?', ['Bagian tubuh apa yang ada di punggung, perut, dan ekor ikan?'], 'Ikan bergerak dengan sirip dan ekornya. Ekor mendorong tubuh ikan, sirip menjaga arah dan keseimbangan.'),
      T('Mengapa burung elang punya kuku yang tajam dan paruh bengkok?', ['Apa makanan elang?'], 'Elang memangsa hewan lain. Kuku tajam untuk mencengkeram mangsa dan paruh bengkok untuk merobek daging.'),
      T('Kura-kura berjalan sangat lambat. Bagaimana kura-kura melindungi diri dari musuh?', ['Bagian tubuh apa yang keras pada kura-kura?'], 'Kura-kura memasukkan kepala dan kakinya ke dalam cangkang yang keras sehingga musuh tidak dapat melukainya.')],
    rangkuman: ['Hewan bergerak dengan kaki, sayap, atau sirip sesuai tempat hidupnya.', 'Paruh dan mulut hewan sesuai dengan jenis makanannya.', 'Penutup tubuh hewan: rambut, bulu, sisik, dan cangkang.', 'Bentuk tubuh hewan membantu hewan bertahan hidup.'],
    refleksi: ['Hewan apa yang paling kamu sukai? Bagian tubuh apa yang membantunya hidup?', 'Bagaimana cara menyayangi hewan di sekitarmu?'],
  }), soal: [
    ['pg', 'Bagian tubuh burung yang digunakan untuk terbang adalah …', ['ekor', 'paruh', 'sayap', 'kaki'], 'C', 'Sayap adalah alat gerak burung di udara.', 'mudah'],
    ['pg', 'Ikan bergerak di dalam air menggunakan …', ['kaki', 'sirip', 'sayap', 'paruh'], 'B', 'Sirip dan ekor membantu ikan berenang.', 'mudah'],
    ['pg', 'Kaki bebek memiliki selaput di antara jari-jarinya. Fungsinya untuk …', ['memanjat pohon', 'berenang', 'menggali tanah', 'mencengkeram mangsa'], 'B', 'Selaput membantu bebek mendayung di air.', 'sedang'],
    ['bs', 'Tubuh ikan ditutupi oleh bulu.', [], 'Salah', 'Tubuh ikan ditutupi sisik.', 'mudah'],
    ['isian', 'Kura-kura melindungi dirinya dengan masuk ke dalam …', [], 'cangkang', 'Cangkang kura-kura keras dan kuat.', 'mudah'],
    ['uraian', 'Mengapa paruh ayam runcing? Hubungkan dengan makanannya!', [], 'Ayam memakan biji-bijian dan cacing di tanah. Paruh yang runcing memudahkan ayam mematuk makanan kecil di tanah.', 'Bentuk paruh sesuai dengan jenis makanan hewan.', 'sulit'],
  ] },

  // ------------------------------------------------------------------ 4
  { kelas: 3, judul: 'Sifat Benda dan Bahan Penyusunnya', komps: layar({
    pemantik: ['Payung dari kertas?', '<p>Budi ingin membuat payung dari kertas koran supaya ringan.</p><h3>Apa yang akan terjadi jika payung kertas itu dipakai saat hujan?</h3>'],
    tujuan: ['Menyebutkan sifat-sifat benda.', 'Menyelidiki sifat benda melalui percobaan sederhana.', 'Memilih bahan yang tepat untuk membuat benda sehari-hari.'],
    amati: ['Ayo menguji benda', '<p>Bekerja berkelompok. Siapkan: kertas, plastik bening, kain, karet gelang, sendok logam, penggaris kayu, dan segelas air.</p>',
      KEG('Menurutmu, benda mana yang dapat menyerap air? Benda mana yang lentur?',
        ['Tekan setiap benda. Keras atau lunak?', 'Coba tekuk pelan-pelan. Lentur atau kaku? Jangan sampai patah.', 'Lihat cahaya melalui benda itu. Tembus pandang atau tidak?', 'Teteskan sedikit air pada setiap benda. Airnya meresap atau tidak?'],
        'Buat tabel: Nama benda | Keras/lunak | Lentur/kaku | Tembus pandang/tidak | Menyerap air/tidak.',
        [T('Benda mana yang menyerap air? Benda mana yang tidak?', ['Lihat apakah air masuk ke dalam benda atau tetap di permukaan.'], 'Kertas dan kain menyerap air. Plastik dan sendok logam tidak menyerap air.'),
          T('Bahan apa yang cocok untuk membuat payung? Mengapa?', ['Payung harus melindungi kita dari air hujan.'], 'Plastik atau kain yang dilapisi, karena tidak menyerap air (kedap air) dan lentur.')])],
    jelas1: ['Laboratorium uji benda', `<p>Pilih sebuah benda pada media, lalu uji dengan tombol: tekan, tekuk, sinari, dan tetesi air.</p>${L([`${I('Keras')} atau ${I('lunak')}: batu keras, spons lunak.`, `${I('Lentur')} atau ${I('kaku')}: karet lentur, kayu kaku.`, `${I('Tembus pandang')} atau tidak: kaca bening tembus pandang, kayu tidak.`, `${I('Menyerap air')} atau tidak: kain menyerap air, plastik tidak.`])}`],
    jelas2: ['Bahan penyusun benda', L(['Benda dibuat dari bahan tertentu, misalnya kayu, plastik, logam, kain, kaca, dan karet.', 'Setiap bahan punya sifat yang berbeda.', 'Bahan dipilih sesuai kegunaan benda.', 'Contoh: panci dari logam karena kuat dan tahan panas; jendela dari kaca agar cahaya dapat masuk; handuk dari kain karena menyerap air.'])],
    contoh: ['Memilih bahan yang tepat', ['Jas hujan dibuat dari plastik agar tubuh tidak basah.', 'Ban sepeda dibuat dari karet karena lentur dan kuat.', 'Gelas minum dibuat dari kaca atau plastik bening agar isinya terlihat.', 'Kursi dibuat dari kayu atau logam karena kuat dan kaku.']],
    diskusi: [
      T('Mengapa gagang panci dibuat dari kayu atau plastik, bukan logam?', ['Apa yang terjadi pada logam saat panci dipanaskan?'], 'Logam mudah menjadi panas, sedangkan kayu atau plastik tidak. Gagang dari kayu atau plastik membuat tangan tidak kepanasan.'),
      T('Apa yang terjadi jika handuk dibuat dari plastik?', ['Apa fungsi handuk?', 'Apakah plastik dapat menyerap air?'], 'Handuk plastik tidak dapat mengeringkan tubuh karena plastik tidak menyerap air.'),
      T('Sebutkan satu benda di kelas dan bahan penyusunnya. Mengapa bahan itu dipilih?', ['Lihat meja, papan tulis, atau jendela di kelasmu.'], 'Jawaban bervariasi. Contoh: meja dari kayu karena kuat dan kaku; jendela dari kaca karena tembus pandang.')],
    rangkuman: ['Sifat benda: keras atau lunak, lentur atau kaku, tembus pandang atau tidak, menyerap air atau tidak.', 'Benda dibuat dari bahan seperti kayu, plastik, logam, kain, kaca, dan karet.', 'Setiap bahan punya sifat yang berbeda.', 'Bahan dipilih sesuai dengan kegunaan benda.'],
    refleksi: ['Benda apa di rumahmu yang bahannya kurang tepat? Bagaimana memperbaikinya?', 'Percobaan mana yang paling menarik bagimu? Mengapa?'],
  }), soal: [
    ['pg', 'Benda berikut yang tembus pandang adalah …', ['kayu', 'kaca bening', 'batu', 'kardus'], 'B', 'Cahaya dapat melewati kaca bening.', 'mudah'],
    ['pg', 'Bahan yang paling cocok untuk membuat jas hujan adalah …', ['kertas', 'plastik', 'kain katun', 'kardus'], 'B', 'Plastik tidak menyerap air sehingga tubuh tetap kering.', 'mudah'],
    ['pg', 'Karet gelang dapat ditarik lalu kembali ke bentuk semula. Sifat ini disebut …', ['keras', 'kaku', 'lentur', 'tembus pandang'], 'C', 'Benda lentur dapat ditekuk atau ditarik tanpa patah.', 'sedang'],
    ['bs', 'Kain dapat menyerap air, sehingga cocok dipakai untuk membuat handuk.', [], 'Benar', 'Handuk berfungsi mengeringkan tubuh.', 'mudah'],
    ['isian', 'Panci dibuat dari logam karena logam kuat dan tahan …', [], 'panas', 'Logam tidak meleleh saat dipakai memasak.', 'sedang'],
    ['uraian', 'Budi ingin membuat payung dari kertas koran. Apakah itu tepat? Jelaskan alasanmu!', [], 'Tidak tepat. Kertas koran menyerap air dan mudah sobek saat basah. Sebaiknya payung dibuat dari plastik atau kain yang dilapisi agar tidak menyerap air.', 'Bahan dipilih sesuai kegunaan benda.', 'sulit'],
  ] },

  // ------------------------------------------------------------------ 5
  { kelas: 3, judul: 'Cuaca dan Pengaruhnya bagi Kehidupan', komps: layar({
    pemantik: ['Jemuran Ibu', '<p>Pagi hari langit cerah. Ibu menjemur pakaian di halaman.</p><p>Siang harinya langit tiba-tiba gelap dan angin bertiup kencang.</p><h3>Apa yang sebaiknya segera dilakukan Ibu? Mengapa?</h3>'],
    tujuan: ['Menyebutkan macam-macam keadaan cuaca.', 'Mengamati dan mencatat cuaca setiap hari.', 'Menjelaskan pengaruh cuaca bagi manusia, hewan, dan tumbuhan.'],
    amati: ['Ayo menjadi pengamat cuaca', '<p>Lakukan setiap hari selama satu minggu, pada pagi dan siang hari. Siapkan buku catatan dan pita kain kecil.</p>',
      KEG('Menurutmu, apakah cuaca hari ini akan sama dari pagi sampai siang?',
        ['Pergi ke halaman sekolah. Jangan menatap Matahari secara langsung.', 'Lihat langit: cerah, berawan, atau hujan?', 'Pegang pita kain di tangan. Apakah pita bergerak karena angin? Pelan atau kencang?', 'Rasakan udaranya: panas, sejuk, atau dingin?', 'Gambar simbol cuaca di buku catatanmu.'],
        'Buat tabel: Hari | Pagi (simbol cuaca) | Siang (simbol cuaca) | Angin (tenang/pelan/kencang) | Udara (panas/sejuk).',
        [T('Apakah cuaca pada pagi dan siang hari selalu sama?', ['Bandingkan catatan pagi dan siang.'], 'Tidak selalu. Cuaca dapat berubah dalam satu hari, misalnya pagi cerah lalu siang hujan.'),
          T('Ciri apa yang menunjukkan akan turun hujan?', ['Lihat warna awan sebelum hujan.'], 'Langit menjadi gelap karena awan tebal berwarna kelabu, angin bertiup kencang, dan udara terasa lebih sejuk.')])],
    jelas1: ['Cuaca hari ini', `<p>Pilih cuaca pada media dan lihat perubahannya. Lalu bantu si Adik memilih pakaian dan barang yang tepat.</p>${L([`${I('Cuaca')}: keadaan udara di suatu tempat dalam waktu singkat.`, '<b>Cerah</b> atau <b>berawan</b>: Matahari bersinar atau tertutup awan.', '<b>Hujan</b>: air turun dari awan.', '<b>Berangin</b>: angin bertiup kencang.'])}`],
    jelas2: ['Pengaruh cuaca', L(['<b>Manusia</b>: memakai payung atau jas hujan saat hujan, memakai topi saat terik, petani menanam padi saat musim hujan.', '<b>Hewan</b>: semut dan burung berlindung saat hujan, kodok bersuara ramai setelah hujan.', '<b>Tumbuhan</b>: tumbuh segar setelah hujan, bisa layu jika cuaca panas terus-menerus.', 'Petugas BMKG mengamati cuaca dan memberi tahu ramalan cuaca kepada masyarakat.'])],
    contoh: ['Cuaca dalam kehidupan sehari-hari', ['Saat cuaca cerah, ibu menjemur pakaian dan petani menjemur gabah.', 'Saat hujan deras, upacara bendera di sekolah dipindah ke dalam kelas.', 'Saat angin kencang, nelayan tidak berangkat melaut agar tetap selamat.', 'Saat cuaca panas, kita perlu banyak minum air putih.']],
    diskusi: [
      T('Mengapa nelayan tidak melaut saat angin bertiup sangat kencang?', ['Apa yang terjadi pada ombak saat angin kencang?'], 'Angin kencang membuat ombak tinggi sehingga perahu bisa terbalik. Nelayan tidak melaut demi keselamatan.'),
      T('Benda apa yang perlu kamu bawa ke sekolah jika langit mendung?', ['Apa yang mungkin terjadi jika langit mendung?'], 'Payung atau jas hujan, karena mendung menandakan hujan mungkin turun.'),
      T('Mengapa tanaman di halaman tampak segar setelah hujan?', ['Apa yang dibutuhkan akar tanaman?'], 'Hujan memberi air bagi tanah. Akar menyerap air itu sehingga tanaman menjadi segar.')],
    rangkuman: ['Cuaca adalah keadaan udara di suatu tempat dalam waktu singkat.', 'Macam-macam cuaca: cerah, berawan, hujan, dan berangin.', 'Cuaca dapat berubah dalam satu hari.', 'Cuaca memengaruhi kegiatan manusia, hewan, dan tumbuhan.'],
    refleksi: ['Cuaca apa yang paling kamu sukai? Apa kegiatanmu saat cuaca seperti itu?', 'Apa yang kamu siapkan sebelum berangkat sekolah jika cuaca mendung?'],
  }), soal: [
    ['pg', 'Keadaan udara di suatu tempat dalam waktu singkat disebut …', ['iklim', 'cuaca', 'musim', 'angin'], 'B', 'Cuaca dapat berubah dalam satu hari.', 'mudah'],
    ['pg', 'Langit gelap dan awan berwarna kelabu menandakan akan terjadi …', ['cuaca cerah', 'hujan', 'pelangi', 'gerhana'], 'B', 'Awan tebal kelabu membawa banyak air.', 'mudah'],
    ['pg', 'Benda yang tepat dibawa saat cuaca sangat terik adalah …', ['jas hujan', 'jaket tebal', 'topi dan air minum', 'sepatu bot'], 'C', 'Topi melindungi dari panas dan air minum mencegah haus.', 'mudah'],
    ['bs', 'Cuaca selalu sama dari pagi sampai malam.', [], 'Salah', 'Cuaca dapat berubah, misalnya pagi cerah lalu sore hujan.', 'mudah'],
    ['isian', 'Lembaga yang mengamati dan meramalkan cuaca di Indonesia adalah …', [], 'BMKG', 'Badan Meteorologi, Klimatologi, dan Geofisika.', 'sedang'],
    ['uraian', 'Sebutkan satu pengaruh cuaca hujan bagi manusia dan satu bagi tumbuhan!', [], 'Bagi manusia: kita memakai payung atau jas hujan, petani mulai menanam padi. Bagi tumbuhan: tanah menjadi basah sehingga tumbuhan mendapat air dan tumbuh segar.', 'Cuaca memengaruhi kehidupan makhluk hidup.', 'sedang'],
  ] },
];

module.exports = { MATERI_KELAS3, BAB_KELAS3 };
