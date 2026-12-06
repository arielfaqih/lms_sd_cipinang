/* Kit panduan media interaktif (lihat kit.css). Membaca window.KIT:
   { judul, warna:[a,b], latar, poles, sembunyi, tujuan,
     langkah:[{ t:'teks langkah', klik:'selektor', ubah:'selektor', acara:'nama', kali:n, sorot:'selektor' }],
     inti:'kesimpulan (HTML)', tanya:['pertanyaan untuk siswa'],
     guru:{ cara:['langkah memakai di kelas'], tanya:['pertanyaan pemandu'], catatan:'...' } }
   Media dapat menandai langkah dari kodenya sendiri dengan kitLangkah('nama'). */
(function () {
  var K = window.KIT; if (!K) return;
  var L = K.langkah || [], hitung = L.map(function () { return 0; }), beres = L.map(function () { return false; });
  var root = document.documentElement, bar, toastEl, lapisan, sudahHore = false, tToast;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function kini() { for (var i = 0; i < L.length; i++) if (!beres[i]) return i; return -1; }
  function selesaiSemua() { return L.length && kini() === -1; }

  function bangun() {
    root.classList.add('kit'); if (K.poles) root.classList.add('kit-poles');
    if (K.warna) { root.style.setProperty('--kit-a', K.warna[0]); root.style.setProperty('--kit-b', K.warna[1]); }
    if (K.latar) root.style.setProperty('--kit-latar', K.latar);
    if (K.sembunyi) Array.prototype.forEach.call(document.querySelectorAll(K.sembunyi), function (e) { e.hidden = true; });
    var isi = document.createElement('div'); isi.className = 'kit-isi';
    Array.prototype.slice.call(document.body.childNodes).forEach(function (n) { if (n.nodeName !== 'SCRIPT' && n.nodeName !== 'STYLE') isi.appendChild(n); });
    bar = document.createElement('div'); bar.className = 'kit-bar';
    bar.innerHTML = '<div class="kit-misi"><span class="kit-no"></span><span class="kit-teks"></span></div>' +
      '<div class="kit-titik">' + L.map(function () { return '<i></i>'; }).join('') + '</div>' +
      '<button type="button" class="kit-tb" data-kit="inti" title="Kesimpulan">💡<span class="kit-lbl"> Kesimpulan</span></button>' +
      '<button type="button" class="kit-tb" data-kit="guru" title="Panduan guru">👩‍🏫<span class="kit-lbl"> Guru</span></button>';
    document.body.insertBefore(isi, document.body.firstChild);
    document.body.insertBefore(bar, isi);
    toastEl = document.createElement('div'); toastEl.className = 'kit-toast'; document.body.appendChild(toastEl);
    lapisan = document.createElement('div'); lapisan.className = 'kit-lapis'; lapisan.hidden = true; document.body.appendChild(lapisan);
    bar.addEventListener('click', function (e) { var b = e.target.closest('[data-kit]'); if (b) buka(b.dataset.kit); });
    lapisan.addEventListener('click', function (e) {
      if (e.target === lapisan || e.target.closest('.kit-tutup')) tutup();
      var b = e.target.closest('[data-kit]'); if (b) { if (b.dataset.kit === 'ulang') location.reload(); else buka(b.dataset.kit); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') tutup(); });
    // Kotak umpan balik berkedip setiap kali isinya berubah, agar siswa tahu ada penjelasan baru
    Array.prototype.forEach.call(document.querySelectorAll('.info'), function (el) {
      var lama = el.textContent;
      new MutationObserver(function () { if (el.textContent === lama) return; lama = el.textContent; el.classList.remove('kit-baru'); void el.offsetWidth; el.classList.add('kit-baru'); }).observe(el, { childList: true, characterData: true, subtree: true });
    });
    perbarui();
    setInterval(sorot, 700);
    // Ukuran area media berubah karena bilah misi: minta kanvas menghitung ulang ukurannya
    window.dispatchEvent(new Event('resize'));
  }

  function perbarui() {
    var i = kini();
    bar.querySelector('.kit-no').textContent = i === -1 ? '🎉 Selesai' : '🎯 Langkah ' + (i + 1) + '/' + L.length;
    bar.querySelector('.kit-teks').textContent = i === -1 ? 'Hebat! Sekarang buka 💡 Kesimpulan.' : L[i].t;
    Array.prototype.forEach.call(bar.querySelectorAll('.kit-titik i'), function (d, j) { d.className = beres[j] ? 'ok' : j === i ? 'kini' : ''; });
    bar.querySelector('[data-kit="inti"]').classList.toggle('denyut', selesaiSemua());
    sorot();
  }

  function terlihat(el) { var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !el.closest('[hidden]'); }
  function sorot() {
    Array.prototype.forEach.call(document.querySelectorAll('.kit-sorot'), function (e) { e.classList.remove('kit-sorot'); });
    var i = kini(); if (i === -1 || !lapisan.hidden) return;
    var sel = L[i].sorot || L[i].klik || L[i].ubah; if (!sel) return;
    var el = Array.prototype.find.call(document.querySelectorAll(sel), terlihat);
    if (el && el.tagName !== 'svg' && el.tagName !== 'CANVAS') el.classList.add('kit-sorot');
  }

  function toast(t) { toastEl.textContent = t; toastEl.classList.add('on'); clearTimeout(tToast); tToast = setTimeout(function () { toastEl.classList.remove('on'); }, 2200); }

  function tandai(i) {
    if (beres[i]) return;
    hitung[i]++;
    if (hitung[i] < (L[i].kali || 1)) { toast('👍 ' + hitung[i] + ' dari ' + L[i].kali + ' — lanjutkan!'); return; }
    beres[i] = true;
    if (selesaiSemua()) { hore(); toast('🎉 Semua langkah selesai! Buka 💡 Kesimpulan'); }
    else toast('✔ Langkah ' + (i + 1) + ' selesai!');
    perbarui();
  }
  function hore() {
    if (sudahHore) return; sudahHore = true;
    var h = document.createElement('div'); h.className = 'kit-hore';
    for (var j = 0; j < 26; j++) h.innerHTML += '<span style="left:' + Math.random() * 100 + '%;animation-delay:' + Math.random() * .6 + 's">' + ['⭐', '🎉', '✨', '🌟'][j % 4] + '</span>';
    document.body.appendChild(h); setTimeout(function () { h.remove(); }, 2800);
  }
  function cocok(e, kunci) {
    // Hanya langkah pertama yang belum selesai dan cocok yang dihitung, agar langkah berselektor sama berjalan berurutan
    if (!e.target.closest || e.target.closest('.kit-bar,.kit-lapis')) return;
    for (var i = 0; i < L.length; i++) { var sel = L[i][kunci]; if (!beres[i] && sel && e.target.closest(sel)) { tandai(i); return; } }
  }
  // Ditunda agar penanganan klik milik media berjalan lebih dulu
  document.addEventListener('click', function (e) { setTimeout(function () { cocok(e, 'klik'); }, 0); }, true);
  ['input', 'change'].forEach(function (ev) { document.addEventListener(ev, function (e) { cocok(e, 'ubah'); }, true); });
  window.kitLangkah = function (nama) { for (var i = 0; i < L.length; i++) if (!beres[i] && L[i].acara === nama) { tandai(i); return; } };

  function kepala(judul) { return '<div class="kit-kepala"><h2>' + judul + '</h2><button type="button" class="kit-tutup" aria-label="Tutup">✕</button></div>'; }
  function daftar(arr, tag) { return '<' + tag + '>' + (arr || []).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</' + tag + '>'; }
  function buka(jenis) {
    var h = '';
    if (jenis === 'inti') {
      h = kepala('💡 Kesimpulan') + '<div class="kit-badan">' +
        (selesaiSemua() ? '' : '<p class="kit-catat">Belum semua langkah dicoba. Coba dulu, lalu cocokkan dengan kesimpulan ini.</p>') +
        '<div class="kit-inti">' + (K.inti || '') + '</div>' +
        (K.tanya && K.tanya.length ? '<div class="kit-tanya"><h3>🙋 Ayo jawab</h3>' + daftar(K.tanya, 'ol') + '</div>' : '') +
        '<div class="kit-pita"><button type="button" class="utama kit-tutup">Kembali bermain</button></div></div>';
    } else if (jenis === 'guru') {
      var g = K.guru || {};
      h = kepala('👩‍🏫 Panduan guru' + (K.judul ? ': ' + esc(K.judul) : '')) + '<div class="kit-badan">' +
        '<h3>🎯 Tujuan pembelajaran</h3><div class="kit-tujuan">' + (K.tujuan || '') + '</div>' +
        '<h3>🧭 Langkah siswa (tampil di bilah atas)</h3><ol>' + L.map(function (s, i) { return '<li class="' + (beres[i] ? 'ok' : '') + '">' + esc(s.t) + (beres[i] ? ' ✔' : '') + '</li>'; }).join('') + '</ol>' +
        (g.cara ? '<h3>🏫 Cara memakai di kelas</h3>' + daftar(g.cara, 'ol') : '') +
        (g.tanya ? '<h3>❓ Pertanyaan pemandu untuk siswa</h3>' + daftar(g.tanya, 'ul') : '') +
        '<h3>💡 Kesimpulan yang diharapkan</h3><div class="kit-inti">' + (K.inti || '') + '</div>' +
        (g.catatan ? '<p class="kit-catat">📝 ' + g.catatan + '</p>' : '') +
        '<p class="kit-catat">Tips: tekan tombol layar penuh di LMS agar media tampak besar di proyektor. Bilah oranye menyorot tombol yang perlu ditekan siswa.</p>' +
        '<div class="kit-pita"><button type="button" class="utama kit-tutup">Tutup</button><button type="button" data-kit="inti">💡 Tampilkan kesimpulan</button><button type="button" data-kit="ulang">🔁 Mulai ulang media</button></div></div>';
    }
    lapisan.innerHTML = '<div class="kit-kartu" role="dialog" aria-modal="true">' + h + '</div>';
    lapisan.hidden = false; sorot();
  }
  function tutup() { lapisan.hidden = true; sorot(); }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bangun); else bangun();
})();
