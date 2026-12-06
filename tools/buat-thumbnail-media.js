// Membuat gambar cuplikan (thumbnail) untuk setiap media interaktif bawaan: seed/media/thumb/<nama>.jpg
// Dipakai sebagai gambar kartu di Pustaka Media agar guru mudah mengenali dan mencari media.
// Jalankan ulang setelah mengubah tampilan media:  node tools/buat-thumbnail-media.js [kata-kunci-nama-berkas]
// Butuh: playwright-core (devDependency) dan Microsoft Edge / Google Chrome.
'use strict';
const fs = require('fs');
const path = require('path');
const url = require('url');
const { cariBrowser } = require('../test/bantu');

const DIR = path.join(__dirname, '..', 'seed', 'media');
const OUT = path.join(DIR, 'thumb');

(async () => {
  const B = cariBrowser();
  if (!B) { console.error('Butuh playwright-core dan Edge/Chrome terpasang.'); process.exit(1); }
  fs.mkdirSync(OUT, { recursive: true });
  const saring = process.argv[2] || '';
  const berkas = fs.readdirSync(DIR).filter((f) => f.endsWith('.html') && f.includes(saring));
  const br = await B.chromium.launch({ executablePath: B.executablePath });
  const page = await br.newPage({ viewport: { width: 800, height: 500 } });
  for (const f of berkas) {
    await page.goto(url.pathToFileURL(path.join(DIR, f)).href);
    // Bilah misi disembunyikan agar cuplikan menampilkan isi media sepenuhnya
    await page.addStyleTag({ content: '.kit-bar,.kit-toast{display:none!important}' });
    await page.evaluate(() => window.dispatchEvent(new Event('resize')));
    await page.waitForTimeout(900);
    await page.screenshot({ path: path.join(OUT, f.replace(/\.html$/, '.jpg')), type: 'jpeg', quality: 70 });
  }
  await br.close();
  const total = berkas.reduce((n, f) => n + fs.statSync(path.join(OUT, f.replace(/\.html$/, '.jpg'))).size, 0);
  console.log(`${berkas.length} thumbnail dibuat di seed/media/thumb (${Math.round(total / 1024)} KB).`);
})();
