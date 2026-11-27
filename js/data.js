/* =========================================================
   Data kasus kontekstual
   Model sudah disederhanakan (dibagi FPB) agar mudah digambar.
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';

  M.CASES = {
    /* Kasus utama: Usaha Kue Kak Nara
       Bolu   : 500 g tepung, 60 menit oven
       Brownies: 250 g tepung, 90 menit oven
       Stok   : 4 kg tepung, oven 12 jam
       500x + 250y ≤ 4000  →  2x + y ≤ 16
       60x + 90y  ≤ 720    →  2x + 3y ≤ 24          */
    kue: {
      id: 'kue',
      title: 'Usaha Kue Kak Nara',
      xName: 'Bolu (x)', yName: 'Brownies (y)',
      xItem: 'loyang bolu', yItem: 'loyang brownies', xEmo: '🍰', yEmo: '🍫',
      view: { xmin: -1, xmax: 14, ymin: -1, ymax: 18, label: 2 },
      cons: [
        {
          id: 'tepung', name: 'Tepung', icon: '🌾', a: 2, b: 1, c: 16, op: '<=', color: '#2F6FEB', dir: 0,
          orig: '500<i>x</i> + 250<i>y</i> ≤ 4.000',
          use: (x, y) => `${(500 * x + 250 * y).toLocaleString('id-ID')} g dari 4.000 g tepung`,
          fail: 'tepungnya tidak cukup',
          slider: { label: 'Stok tepung', unit: 'kg', min: 2, max: 6, step: 0.5, value: 4, toC: v => v * 4 }
        },
        {
          id: 'oven', name: 'Waktu oven', icon: '⏲️', a: 2, b: 3, c: 24, op: '<=', color: '#D63384', dir: 1,
          orig: '60<i>x</i> + 90<i>y</i> ≤ 720',
          use: (x, y) => `${60 * x + 90 * y} menit dari 720 menit oven`,
          fail: 'waktu ovennya tidak cukup',
          slider: { label: 'Waktu oven', unit: 'jam', min: 6, max: 16, step: 1, value: 12, toC: v => v * 2 }
        }
      ],
      corner: [6, 4]
    },

    /* ---------- Kasus LKPD kelompok ---------- */
    bengkel: {
      id: 'bengkel',
      title: 'Bengkel Motor "Maju Jaya"',
      xName: 'Ringan (x)', yName: 'Berat (y)',
      xItem: 'servis ringan', yItem: 'servis berat', xEmo: '🛵', yEmo: '🔧',
      story: 'Bengkel "Maju Jaya" menerima servis ringan dan servis berat. Karena tempat terbatas, dalam sehari bengkel <b>paling banyak menerima 10 motor</b>. Servis ringan membutuhkan <b>1 jam</b> kerja mekanik, sedangkan servis berat <b>2 jam</b>. Total jam kerja mekanik dalam sehari <b>tidak lebih dari 16 jam</b>.',
      vars: ['banyak motor servis ringan', 'banyak motor servis berat'],
      view: { xmin: -1, xmax: 17, ymin: -1, ymax: 12, label: 2 },
      cons: [
        { id: 'tempat', name: 'Tempat', icon: '🅿️', a: 1, b: 1, c: 10, op: '<=', color: '#2F6FEB', dir: 0, fail: 'tempatnya tidak cukup' },
        { id: 'jam', name: 'Jam mekanik', icon: '⏱️', a: 1, b: 2, c: 16, op: '<=', color: '#D63384', dir: 1, fail: 'jam kerja mekaniknya tidak cukup' }
      ],
      corner: [4, 6],
      ask: { q: 'Hari ini datang 3 motor servis ringan dan 7 motor servis berat. Apakah semuanya bisa dilayani?', pt: [3, 7] }
    },
    konveksi: {
      id: 'konveksi',
      title: 'Konveksi "Rapi Busana"',
      xName: 'Kemeja (x)', yName: 'Celana (y)',
      xItem: 'kemeja', yItem: 'celana', xEmo: '👔', yEmo: '👖',
      story: 'Konveksi "Rapi Busana" membuat kemeja dan celana. Satu kemeja membutuhkan <b>2 m kain</b> dan satu celana <b>3 m kain</b>. Kain yang tersedia <b>30 m</b>. Menjahit satu kemeja membutuhkan <b>2 jam</b> dan satu celana <b>1 jam</b>, dengan waktu jahit <b>paling lama 18 jam</b>.',
      vars: ['banyak kemeja', 'banyak celana'],
      view: { xmin: -1, xmax: 16, ymin: -1, ymax: 19, label: 2 },
      cons: [
        { id: 'kain', name: 'Kain', icon: '🧵', a: 2, b: 3, c: 30, op: '<=', color: '#2F6FEB', dir: 0, fail: 'kainnya tidak cukup' },
        { id: 'jahit', name: 'Waktu jahit', icon: '🪡', a: 2, b: 1, c: 18, op: '<=', color: '#D63384', dir: 1, fail: 'waktu jahitnya tidak cukup' }
      ],
      corner: [6, 6],
      ask: { q: 'Ada pesanan 8 kemeja dan 4 celana. Apakah pesanan ini bisa dipenuhi?', pt: [8, 4] }
    },
    logistik: {
      id: 'logistik',
      title: 'Ekspedisi "Kilat Kirim"',
      xName: 'Kecil (x)', yName: 'Besar (y)',
      xItem: 'paket kecil', yItem: 'paket besar', xEmo: '📦', yEmo: '🚚',
      story: 'Sebuah mobil boks "Kilat Kirim" mengangkut paket kecil dan paket besar. Paket kecil beratnya <b>20 kg</b> dan paket besar <b>40 kg</b>. Muatan mobil <b>tidak boleh lebih dari 400 kg</b>. Ruang mobil <b>hanya muat 15 paket</b>.',
      vars: ['banyak paket kecil', 'banyak paket besar'],
      view: { xmin: -1, xmax: 21, ymin: -1, ymax: 16, label: 2 },
      cons: [
        { id: 'berat', name: 'Berat muatan', icon: '⚖️', a: 1, b: 2, c: 20, op: '<=', color: '#2F6FEB', dir: 0, orig: '20<i>x</i> + 40<i>y</i> ≤ 400', fail: 'muatannya terlalu berat' },
        { id: 'ruang', name: 'Ruang', icon: '📐', a: 1, b: 1, c: 15, op: '<=', color: '#D63384', dir: 1, fail: 'ruangnya tidak cukup' }
      ],
      corner: [10, 5],
      ask: { q: 'Gudang meminta mobil membawa 8 paket kecil dan 6 paket besar. Apakah bisa diangkut sekaligus?', pt: [8, 6] }
    }
  };

  M.NONNEG = [
    { id: 'x0', a: 1, b: 0, c: 0, op: '>=' },
    { id: 'y0', a: 0, b: 1, c: 0, op: '>=' }
  ];

  M.OPS = [
    { v: '<', t: '<' }, { v: '<=', t: '≤' }, { v: '>', t: '>' }, { v: '>=', t: '≥' }
  ];
  M.opSym = op => ({ '<=': '≤', '<': '<', '>=': '≥', '>': '>', '=': '=' }[op]);
})(window.MPI);
