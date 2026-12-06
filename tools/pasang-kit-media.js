// Menyisipkan kit panduan (tools/media-kit/kit.css + kit.js) dan panduan per media
// (tools/media-kit/panduan.js) ke setiap berkas seed/media/*.html.
// Jalankan ulang setelah mengubah kit atau panduan:  node tools/pasang-kit-media.js
// Kit disisipkan langsung ke dalam berkas (bukan berkas terpisah) agar media tetap berfungsi
// walau diunduh, diekspor, atau dibuka sendiri tanpa server LMS.
'use strict';
const fs = require('fs');
const path = require('path');

const AKAR = path.join(__dirname, '..');
const DIR = path.join(AKAR, 'seed', 'media');
const KIT = path.join(__dirname, 'media-kit');
const MULAI = '<!--kit:mulai-->', SELESAI = '<!--kit:selesai-->';

const css = fs.readFileSync(path.join(KIT, 'kit.css'), 'utf8');
const js = fs.readFileSync(path.join(KIT, 'kit.js'), 'utf8');
const panduan = require(path.join(KIT, 'panduan.js'));
const aman = (s) => s.replace(/<\/(script|style)/gi, '<\\/$1');

let jumlah = 0;
const berkas = fs.readdirSync(DIR).filter((f) => f.endsWith('.html'));
const tanpa = berkas.filter((f) => !panduan[f]);
const lebih = Object.keys(panduan).filter((f) => !berkas.includes(f));
if (tanpa.length || lebih.length) {
  if (tanpa.length) console.error('Belum ada panduan untuk: ' + tanpa.join(', '));
  if (lebih.length) console.error('Panduan tanpa berkas: ' + lebih.join(', '));
  process.exit(1);
}
for (const f of berkas) {
  const p = path.join(DIR, f);
  let s = fs.readFileSync(p, 'utf8');
  const a = s.indexOf(MULAI);
  if (a >= 0) s = s.slice(0, a) + s.slice(s.indexOf(SELESAI) + SELESAI.length);
  const blok = `${MULAI}<style>\n${css}</style>\n<script>window.KIT = ${aman(JSON.stringify(panduan[f]))};</script>\n<script>\n${aman(js)}</script>${SELESAI}`;
  const b = s.lastIndexOf('</body>');
  if (b < 0) { console.error('Tidak ada </body> di ' + f); process.exit(1); }
  s = s.slice(0, b) + blok + s.slice(b);
  fs.writeFileSync(p, s);
  jumlah++;
}
console.log(`Kit panduan dipasang pada ${jumlah} media.`);
