/* =========================================================
   Bank soal — tes awal (pre-test) & evaluasi (post-test)
   Setiap soal dipetakan ke indikator penilaian RPP (ind 1–5).
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';

  M.IND = {
    1: 'Mengidentifikasi informasi & variabel',
    2: 'Menyusun model pertidaksamaan',
    3: 'Menggambar grafik (garis batas)',
    4: 'Menentukan daerah penyelesaian',
    5: 'Menafsirkan hasil penyelesaian'
  };
  M.KKM = 75;

  const k = (a, b, c, op = '<=', color) => ({ a, b, c, op, color });
  const NN = [k(1, 0, 0, '>='), k(0, 1, 0, '>=')];

  const REGION_A = {
    view: { xmin: -1, xmax: 9, ymin: -1, ymax: 9, label: 2 },
    lines: [k(1, 1, 6, '<=', '#2F6FEB'), k(2, 1, 8, '<=', '#D63384')],
    labels: [{ x: 1.4, y: 1.6, t: 'I' }, { x: 4.6, y: 0.8, t: 'II' }, { x: 0.6, y: 6.7, t: 'III' }, { x: 5.6, y: 5, t: 'IV' }]
  };
  const REGION_B = {
    view: { xmin: -1, xmax: 9, ymin: -1, ymax: 7, label: 2 },
    lines: [k(1, 2, 8, '<=', '#2F6FEB'), k(1, 1, 5, '<=', '#D63384')],
    labels: [{ x: 1.2, y: 1.2, t: 'I' }, { x: 4.6, y: 1.1, t: 'II' }, { x: 0.5, y: 4.4, t: 'III' }, { x: 5.6, y: 4, t: 'IV' }]
  };

  const STIM_CAT = 'Bengkel kayu membuat <b>lemari</b> (<i>x</i>) dan <b>meja</b> (<i>y</i>). Satu lemari membutuhkan <b>4 liter</b> cat dan satu meja <b>2 liter</b> cat. Cat yang tersedia <b>40 liter</b>. Lemari dijual Rp800.000 per buah.';
  const STIM_ROTI = 'Toko roti membuat <b>roti tawar</b> (<i>x</i>) dan <b>roti manis</b> (<i>y</i>). Satu roti tawar membutuhkan <b>300 g</b> tepung dan satu roti manis <b>200 g</b>. Tepung tersedia <b>6 kg</b>. Waktu kerja paling lama <b>8 jam</b>. Roti tawar dijual Rp15.000.';
  const STIM_NARA = 'Model usaha Kak Nara: <span class="math">2<i>x</i> + <i>y</i> ≤ 16</span>, <span class="math">2<i>x</i> + 3<i>y</i> ≤ 24</span>, <i>x</i> ≥ 0, <i>y</i> ≥ 0 (<i>x</i> = bolu, <i>y</i> = brownies).';

  M.PRE = [
    {
      id: 'p1', ind: 1, type: 'pg', stim: STIM_CAT, stem: 'Informasi yang <b>tidak diperlukan</b> untuk menyusun batasan cat adalah…',
      options: [{ id: 'a', t: 'Harga lemari Rp800.000' }, { id: 'b', t: 'Lemari membutuhkan 4 liter cat' }, { id: 'c', t: 'Cat yang tersedia 40 liter' }, { id: 'd', t: 'Meja membutuhkan 2 liter cat' }], ans: 'a',
      exp: 'Batasan cat hanya memerlukan kebutuhan cat tiap barang dan persediaan cat. Harga tidak membatasi pemakaian cat.'
    },
    {
      id: 'p2', ind: 2, type: 'pg', stim: STIM_CAT, stem: 'Model matematika (yang sudah disederhanakan) untuk batasan cat adalah…',
      options: [{ id: 'a', t: '2<i>x</i> + <i>y</i> ≤ 20' }, { id: 'b', t: '2<i>x</i> + <i>y</i> ≥ 20' }, { id: 'c', t: '<i>x</i> + 2<i>y</i> ≤ 20' }, { id: 'd', t: '4<i>x</i> + 2<i>y</i> ≥ 40' }], ans: 'a', cols: 2,
      exp: '4<i>x</i> + 2<i>y</i> ≤ 40, lalu dibagi 2 → 2<i>x</i> + <i>y</i> ≤ 20. Tanda ≤ karena cat yang dipakai tidak boleh melebihi persediaan.'
    },
    {
      id: 'p3', ind: 3, type: 'isian', stem: 'Garis batas <span class="math">3<i>x</i> + 2<i>y</i> = 12</span> memotong sumbu-sumbu koordinat di titik…',
      fields: [{ pre: 'Sumbu X: (', ans: 4, post: ', 0)' }, { pre: 'Sumbu Y: (0,', ans: 6, post: ')' }],
      exp: '<i>y</i> = 0 → 3<i>x</i> = 12 → <i>x</i> = 4. <i>x</i> = 0 → 2<i>y</i> = 12 → <i>y</i> = 6.'
    },
    {
      id: 'p4', ind: 4, type: 'pg', graph: REGION_A,
      stem: 'Daerah penyelesaian dari <span class="math"><i>x</i> + <i>y</i> ≤ 6</span>, <span class="math">2<i>x</i> + <i>y</i> ≤ 8</span>, <i>x</i> ≥ 0, <i>y</i> ≥ 0 adalah daerah…',
      options: [{ id: 'I', t: 'I' }, { id: 'II', t: 'II' }, { id: 'III', t: 'III' }, { id: 'IV', t: 'IV' }], ans: 'I', cols: 2, noShuffle: true,
      exp: 'Uji titik (0, 0): 0 ≤ 6 ✅ dan 0 ≤ 8 ✅. Kedua daerah yang memenuhi berada di bawah garis, dan irisannya adalah daerah I.'
    },
    {
      id: 'p5', ind: 5, type: 'pg', stim: STIM_NARA, stem: 'Pesanan manakah yang <b>dapat dipenuhi</b> Kak Nara?',
      options: [{ id: 'a', t: '5 bolu dan 4 brownies' }, { id: 'b', t: '4 bolu dan 6 brownies' }, { id: 'c', t: '8 bolu dan 2 brownies' }, { id: 'd', t: '2 bolu dan 7 brownies' }], ans: 'a',
      exp: '(5, 4): 2(5) + 4 = 14 ≤ 16 ✅ dan 2(5) + 3(4) = 22 ≤ 24 ✅. Pilihan lain melanggar minimal satu batasan.'
    }
  ];

  M.POST = [
    {
      id: 'e1', ind: 1, type: 'pg', stim: STIM_ROTI, stem: 'Informasi yang <b>tidak diperlukan</b> untuk menyusun batasan tepung adalah…',
      options: [{ id: 'a', t: 'Roti tawar dijual Rp15.000' }, { id: 'b', t: 'Roti tawar membutuhkan 300 g tepung' }, { id: 'c', t: 'Tepung tersedia 6 kg' }, { id: 'd', t: 'Roti manis membutuhkan 200 g tepung' }], ans: 'a',
      exp: 'Harga jual tidak membatasi pemakaian tepung.'
    },
    {
      id: 'e2', ind: 1, type: 'pgk', stim: STIM_ROTI, stem: 'Pilih <b>SEMUA</b> informasi yang merupakan <b>batas persediaan/kapasitas</b>.',
      options: [{ id: 'a', t: 'Tepung tersedia 6 kg' }, { id: 'b', t: 'Waktu kerja paling lama 8 jam' }, { id: 'c', t: 'Roti tawar membutuhkan 300 g tepung' }, { id: 'd', t: 'Roti tawar dijual Rp15.000' }], ans: ['a', 'b'],
      exp: 'Batas persediaan adalah jumlah maksimum yang tersedia: tepung 6 kg dan waktu 8 jam. "300 g per roti" adalah <b>kebutuhan</b> per unit.'
    },
    {
      id: 'e3', ind: 2, type: 'pg', stim: STIM_ROTI, stem: 'Model batasan tepung yang sudah disederhanakan adalah…',
      options: [{ id: 'a', t: '3<i>x</i> + 2<i>y</i> ≤ 60' }, { id: 'b', t: '3<i>x</i> + 2<i>y</i> ≥ 60' }, { id: 'c', t: '2<i>x</i> + 3<i>y</i> ≤ 60' }, { id: 'd', t: '3<i>x</i> + 2<i>y</i> ≤ 6' }], ans: 'a', cols: 2,
      exp: '6 kg = 6.000 g → 300<i>x</i> + 200<i>y</i> ≤ 6.000, lalu dibagi 100 → 3<i>x</i> + 2<i>y</i> ≤ 60.'
    },
    {
      id: 'e4', ind: 2, type: 'jodoh', stem: 'Jodohkan setiap kalimat dengan model matematikanya (<i>x</i> = roti tawar, <i>y</i> = roti manis).',
      rows: [
        { t: 'Total roti <b>paling banyak</b> 20', ans: 'a' },
        { t: 'Total roti <b>minimal</b> 5', ans: 'b' },
        { t: 'Roti manis <b>lebih dari</b> 3', ans: 'c' },
        { t: 'Roti tawar <b>kurang dari</b> 12', ans: 'd' }
      ],
      options: [{ id: 'a', t: 'x + y ≤ 20' }, { id: 'b', t: 'x + y ≥ 5' }, { id: 'c', t: 'y > 3' }, { id: 'd', t: 'x < 12' }, { id: 'e', t: 'x + y > 20' }],
      exp: '"Paling banyak" → ≤, "minimal" → ≥, "lebih dari" → >, "kurang dari" → <.'
    },
    {
      id: 'e5', ind: 3, type: 'isian', stem: 'Garis batas <span class="math">4<i>x</i> + 3<i>y</i> = 24</span> memotong sumbu-sumbu koordinat di titik…',
      fields: [{ pre: 'Sumbu X: (', ans: 6, post: ', 0)' }, { pre: 'Sumbu Y: (0,', ans: 8, post: ')' }],
      exp: '<i>y</i> = 0 → 4<i>x</i> = 24 → <i>x</i> = 6. <i>x</i> = 0 → 3<i>y</i> = 24 → <i>y</i> = 8.'
    },
    {
      id: 'e6', ind: 3, type: 'bs', stem: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan.',
      rows: [
        { t: '<span class="math"><i>x</i> + <i>y</i> &lt; 6</span> digambar dengan garis putus-putus.', ans: true },
        { t: 'Garis <span class="math">2<i>x</i> + <i>y</i> = 8</span> melalui titik (4, 0).', ans: true },
        { t: 'Garis <span class="math"><i>x</i> + <i>y</i> = 5</span> melalui titik (5, 5).', ans: false },
        { t: '<span class="math">3<i>x</i> + 2<i>y</i> ≥ 12</span> digambar dengan garis putus-putus.', ans: false }
      ],
      exp: 'Tanda &lt; / &gt; → putus-putus; ≤ / ≥ → garis penuh. (4, 0): 2(4) + 0 = 8 ✅. (5, 5): 5 + 5 = 10 ≠ 5.'
    },
    {
      id: 'e7', ind: 4, type: 'tap', stem: 'Ketuk <b>satu titik</b> yang berada di daerah penyelesaian sistem <span class="math"><i>x</i> + 2<i>y</i> ≤ 8</span>, <i>x</i> ≥ 0, <i>y</i> ≥ 0.',
      graph: { view: { xmin: -1, xmax: 10, ymin: -1, ymax: 6, label: 2 }, lines: [k(1, 2, 8, '<=', '#2F6FEB')] },
      region: [k(1, 2, 8)].concat(NN),
      exp: 'Daerah penyelesaiannya adalah segitiga dengan titik pojok (0, 0), (8, 0), dan (0, 4).'
    },
    {
      id: 'e8', ind: 4, type: 'pg', graph: REGION_B,
      stem: 'Daerah penyelesaian dari <span class="math"><i>x</i> + 2<i>y</i> ≤ 8</span>, <span class="math"><i>x</i> + <i>y</i> ≥ 5</span>, <i>x</i> ≥ 0, <i>y</i> ≥ 0 adalah daerah…',
      options: [{ id: 'I', t: 'I' }, { id: 'II', t: 'II' }, { id: 'III', t: 'III' }, { id: 'IV', t: 'IV' }], ans: 'II', cols: 2, noShuffle: true,
      exp: '<i>x</i> + 2<i>y</i> ≤ 8 → di bawah garis biru. <i>x</i> + <i>y</i> ≥ 5 → di <b>atas</b> garis merah muda. Irisannya adalah daerah II.'
    },
    {
      id: 'e9', ind: 5, type: 'pg', stim: STIM_NARA, stem: 'Pesanan manakah yang <b>dapat dipenuhi</b> Kak Nara?',
      options: [{ id: 'a', t: '3 bolu dan 6 brownies' }, { id: 'b', t: '6 bolu dan 5 brownies' }, { id: 'c', t: '8 bolu dan 1 brownies' }, { id: 'd', t: '1 bolu dan 8 brownies' }], ans: 'a',
      exp: '(3, 6): 2(3) + 6 = 12 ≤ 16 ✅ dan 2(3) + 3(6) = 24 ≤ 24 ✅. Titik pada garis batas (tanda ≤) tetap memenuhi.'
    },
    {
      id: 'e10', ind: 5, type: 'isian', stim: STIM_NARA, stem: 'Jika Kak Nara membuat <b>3 loyang bolu</b>, berapa loyang brownies <b>paling banyak</b> yang masih bisa dibuat?',
      fields: [{ pre: '<i>y</i> paling banyak =', ans: 6, post: 'loyang' }],
      exp: 'Tepung: 6 + <i>y</i> ≤ 16 → <i>y</i> ≤ 10. Oven: 6 + 3<i>y</i> ≤ 24 → <i>y</i> ≤ 6. Keduanya harus dipenuhi, jadi paling banyak <b>6</b>.'
    }
  ];

  /* kode hasil untuk dikirim ke guru */
  M.encodeResult = function () {
    const S = M.state, ev = (S.data.evaluasi || {}).post, pre = (S.data.kesiapan || {}).pre;
    const pack = r => r ? [1, 2, 3, 4, 5].map(i => (r.byInd[i] || { c: 0 }).c) : null;
    const o = {
      v: 1, n: S.profile && S.profile.nama, k: S.profile && S.profile.kelas, g: S.profile && S.profile.kelompok,
      pre: pack(pre), ps: pre ? pre.score : null, post: pack(ev), po: ev ? ev.score : null,
      d: (S.data.kesiapan || {}).diag ? S.data.kesiapan.diag.benar : null,
      r: (S.data.refleksi || {}).mood || null, t: Date.now()
    };
    return 'MPI1.' + btoa(unescape(encodeURIComponent(JSON.stringify(o))));
  };
  M.decodeResult = function (code) {
    const s = String(code).trim();
    if (!s.startsWith('MPI1.')) throw new Error('Kode tidak dikenali');
    return JSON.parse(decodeURIComponent(escape(atob(s.slice(5)))));
  };
})(window.MPI);
