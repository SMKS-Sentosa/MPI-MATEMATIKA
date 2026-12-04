/* =========================================================
   Kode QR menuju alamat MPI (tanpa pustaka luar, bisa offline)
   Pembuat QR ringkas sesuai ISO/IEC 18004: mode byte,
   koreksi galat level M, versi 1–6 (cukup untuk alamat web).
   ========================================================= */
(function (M) {
  'use strict';
  const { h } = M;

  // alamat resmi bila halaman tidak dibuka lewat https (mis. file lokal)
  const URL_RESMI = 'https://smks-sentosa.github.io/MPI-MATEMATIKA/';

  /* ---------- aritmetika GF(256) & Reed-Solomon ---------- */
  function gfMul(x, y) {
    let z = 0;
    for (let i = 7; i >= 0; i--) {
      z = (z << 1) ^ ((z >>> 7) * 0x11D);
      z ^= ((y >>> i) & 1) * x;
    }
    return z & 0xFF;
  }
  function rsDivisor(degree) {
    const r = new Array(degree).fill(0); r[degree - 1] = 1;
    let root = 1;
    for (let i = 0; i < degree; i++) {
      for (let j = 0; j < degree; j++) { r[j] = gfMul(r[j], root); if (j + 1 < degree) r[j] ^= r[j + 1]; }
      root = gfMul(root, 0x02);
    }
    return r;
  }
  function rsRemainder(data, divisor) {
    const r = divisor.map(() => 0);
    for (const b of data) {
      const f = b ^ r.shift(); r.push(0);
      divisor.forEach((c, i) => { r[i] ^= gfMul(c, f); });
    }
    return r;
  }

  /* level M: [total codeword, codeword koreksi per blok, jumlah blok] untuk versi 1–6 */
  const TABEL_M = [null, [26, 10, 1], [44, 16, 1], [70, 26, 1], [100, 18, 2], [134, 24, 2], [172, 16, 4]];
  const ALIGN = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34]];

  function formatBits(mask) {
    const data = (0 << 3) | mask; // level M = 00
    let rem = data;
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    return ((data << 10) | rem) ^ 0x5412;
  }

  function encode(text) {
    const bytes = Array.from(new TextEncoder().encode(text));
    let ver = 1;
    while (ver <= 6) {
      const [tot, ec, nb] = TABEL_M[ver];
      if (4 + 8 + bytes.length * 8 <= (tot - ec * nb) * 8) break;
      ver++;
    }
    if (ver > 6) throw new Error('Teks terlalu panjang untuk QR');
    const [tot, ecLen, nBlok] = TABEL_M[ver];
    const nData = tot - ecLen * nBlok;

    // aliran bit: mode byte (0100) + panjang 8 bit + data + terminator + padding
    const bits = [];
    const push = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push((v >>> i) & 1); };
    push(0b0100, 4); push(bytes.length, 8); bytes.forEach(b => push(b, 8));
    push(0, Math.min(4, nData * 8 - bits.length));
    while (bits.length % 8) bits.push(0);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));
    for (let p = 0xEC; data.length < nData; p ^= 0xEC ^ 0x11) data.push(p);

    // bagi blok, hitung koreksi, susun berselang
    const per = nData / nBlok, div = rsDivisor(ecLen), blok = [], ecb = [];
    for (let i = 0; i < nBlok; i++) { const d = data.slice(i * per, (i + 1) * per); blok.push(d); ecb.push(rsRemainder(d, div)); }
    const cw = [];
    for (let i = 0; i < per; i++) blok.forEach(b => cw.push(b[i]));
    for (let i = 0; i < ecLen; i++) ecb.forEach(b => cw.push(b[i]));

    return matrix(ver, cw);
  }

  function matrix(ver, cw) {
    const n = ver * 4 + 17;
    const mod = Array.from({ length: n }, () => new Array(n).fill(false));
    const fn = Array.from({ length: n }, () => new Array(n).fill(false));
    const set = (x, y, d) => { mod[y][x] = d; fn[y][x] = true; };

    // pola waktu
    for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    // pola pencari + pemisah
    [[3, 3], [n - 4, 3], [3, n - 4]].forEach(([cx, cy]) => {
      for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
        const x = cx + dx, y = cy + dy, d = Math.max(Math.abs(dx), Math.abs(dy));
        if (x >= 0 && x < n && y >= 0 && y < n) set(x, y, d !== 2 && d !== 4);
      }
    });
    // pola penyelaras
    const al = ALIGN[ver];
    al.forEach((ay, i) => al.forEach((ax, j) => {
      if ((i === 0 && j === 0) || (i === 0 && j === al.length - 1) || (i === al.length - 1 && j === 0)) return;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }));
    // cadangkan area format (diisi setelah memilih mask)
    drawFormat(mod, fn, n, 0);

    // letakkan codeword secara zig-zag
    let k = 0;
    for (let right = n - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let v = 0; v < n; v++) for (let j = 0; j < 2; j++) {
        const x = right - j, up = ((right + 1) & 2) === 0, y = up ? n - 1 - v : v;
        if (!fn[y][x] && k < cw.length * 8) { mod[y][x] = ((cw[k >>> 3] >>> (7 - (k & 7))) & 1) === 1; k++; }
      }
    }

    // pilih mask dengan penalti terkecil
    let best = null, bestScore = Infinity;
    for (let m = 0; m < 8; m++) {
      const t = mod.map(r => r.slice());
      applyMask(t, fn, n, m); drawFormat(t, fn, n, m);
      const s = penalty(t, n);
      if (s < bestScore) { bestScore = s; best = t; }
    }
    return best;
  }

  function drawFormat(mod, fn, n, mask) {
    const b = formatBits(mask), bit = i => ((b >>> i) & 1) === 1;
    const set = (x, y, d) => { mod[y][x] = d; fn[y][x] = true; };
    for (let i = 0; i <= 5; i++) set(8, i, bit(i));
    set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) set(n - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) set(8, n - 15 + i, bit(i));
    set(8, n - 8, true); // modul gelap tetap
  }

  const MASK = [
    (x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x, y) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
    (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => (x * y) % 2 + (x * y) % 3 === 0,
    (x, y) => ((x * y) % 2 + (x * y) % 3) % 2 === 0, (x, y) => ((x + y) % 2 + (x * y) % 3) % 2 === 0
  ];
  function applyMask(mod, fn, n, m) {
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fn[y][x] && MASK[m](x, y)) mod[y][x] = !mod[y][x];
  }

  function penalty(mod, n) {
    let s = 0, dark = 0;
    const lines = [];
    for (let i = 0; i < n; i++) { lines.push(mod[i]); lines.push(mod.map(r => r[i])); }
    const finder = [true, false, true, true, true, false, true];
    lines.forEach(l => {
      let run = 1;
      for (let i = 1; i <= n; i++) {
        if (i < n && l[i] === l[i - 1]) run++;
        else { if (run >= 5) s += run - 2; run = 1; }
      }
      for (let i = 0; i + 7 <= n; i++) {
        if (!finder.every((f, j) => l[i + j] === f)) continue;
        const before = i >= 4 && [1, 2, 3, 4].every(d => !l[i - d]);
        const after = i + 11 <= n && [7, 8, 9, 10].every(d => !l[i + d]);
        if (before || after) s += 40;
      }
    });
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if (mod[y][x]) dark++;
      if (x < n - 1 && y < n - 1 && mod[y][x] === mod[y][x + 1] && mod[y][x] === mod[y + 1][x] && mod[y][x] === mod[y + 1][x + 1]) s += 3;
    }
    s += Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n)) * 10;
    return s;
  }

  /* ---------- gambar SVG ---------- */
  function svg(text, opt = {}) {
    const m = encode(text), n = m.length, q = 4, size = n + q * 2;
    let d = '';
    m.forEach((row, y) => row.forEach((on, x) => { if (on) d += `M${x + q},${y + q}h1v1h-1z`; }));
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" role="img" aria-label="${opt.label || 'Kode QR'}"><rect width="${size}" height="${size}" fill="#fff"/><path d="${d}" fill="#111827"/></svg>`;
  }

  /* alamat MPI: pakai alamat halaman saat ini bila dibuka lewat https */
  function alamat() {
    if (location.protocol === 'https:') return location.origin + location.pathname.replace(/index\.html$/, '');
    return URL_RESMI;
  }

  M.qr = { encode, svg, alamat, _uji: { gfMul, rsDivisor, rsRemainder, formatBits } };

  /* ---------- tombol & tampilan besar ---------- */
  M.qrButton = function () {
    const b = h('button', { type: 'button', class: 'qr-btn', 'aria-label': 'Tampilkan kode QR untuk membuka MPI' },
      h('span', { class: 'qr-mini', html: svg(alamat()) }),
      h('span', { class: 'qr-txt' }, h('b', null, 'Scan QR'), h('small', null, 'Buka MPI di HP')));
    b.onclick = M.showQR;
    return b;
  };

  M.showQR = function () {
    const url = alamat();
    const close = () => { bg.classList.remove('open'); document.removeEventListener('keydown', onKey); setTimeout(() => bg.remove(), 200); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    const copy = h('button', { type: 'button', class: 'btn btn-ghost btn-sm' }, '📋 Salin link');
    copy.onclick = async () => {
      try { await navigator.clipboard.writeText(url); M.toast('✅ Link disalin'); }
      catch (e) { M.toast('Salin manual: ' + url); }
    };
    const shut = h('button', { type: 'button', class: 'btn btn-primary btn-sm' }, 'Tutup');
    shut.onclick = close;
    const box = h('div', { class: 'qr-modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Kode QR MPI' },
      h('h3', null, '📱 Scan untuk membuka MPI'),
      h('div', { class: 'qr-big', html: svg(url, { label: 'Kode QR menuju ' + url }) }),
      h('p', { class: 'qr-url' }, url),
      h('p', { class: 'small muted' }, 'Arahkan kamera HP atau aplikasi pemindai QR ke kode ini.'),
      h('div', { class: 'row', style: { justifyContent: 'center' } }, copy, shut));
    const bg = h('div', { class: 'qr-bg' }, box);
    bg.onclick = e => { if (e.target === bg) close(); };
    document.addEventListener('keydown', onKey);
    document.body.appendChild(bg);
    requestAnimationFrame(() => bg.classList.add('open'));
    shut.focus();
  };
})(window.MPI);
