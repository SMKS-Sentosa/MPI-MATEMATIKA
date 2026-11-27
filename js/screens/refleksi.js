/* Level 9 — Refleksi & Tindak Lanjut (remedial / pengayaan) + rangkuman */
(function (M) {
  'use strict';
  const { h } = M;
  const k = (a, b, c, op = '<=', color) => ({ a, b, c, op, color });
  const NN = [k(1, 0, 0, '>='), k(0, 1, 0, '>=')];
  const STIM_ES = 'Puskesmas menyiapkan <b>paket P3K kecil</b> (<i>x</i>) dan <b>paket P3K besar</b> (<i>y</i>). Satu paket kecil membutuhkan <b>2 gulung</b> perban, satu paket besar <b>3 gulung</b>. Perban tersedia <b>60 gulung</b>. Paket kecil dijual Rp5.000.';
  const STIM_NARA = 'Model Unit Produksi Farmasi: <span class="math">2<i>x</i> + <i>y</i> ≤ 16</span>, <span class="math">2<i>x</i> + 3<i>y</i> ≤ 24</span>, <i>x</i> ≥ 0, <i>y</i> ≥ 0.';

  /* bank soal remedial: 2 soal per indikator, langsung dibahas */
  M.REMED = [
    { id: 'r1', ind: 1, type: 'pg', stim: STIM_ES, stem: 'Informasi manakah yang merupakan <b>persediaan</b> (batas)?', options: [{ id: 'a', t: 'Perban tersedia 60 gulung' }, { id: 'b', t: 'Paket kecil membutuhkan 2 gulung perban' }, { id: 'c', t: 'Paket kecil dijual Rp5.000' }, { id: 'd', t: 'Paket besar membutuhkan 3 gulung perban' }], ans: 'a', exp: 'Persediaan adalah jumlah yang <b>tersedia</b>, yaitu 60 gulung perban. Angka 2 dan 3 gulung adalah kebutuhan per paket.' },
    { id: 'r1b', ind: 1, type: 'pg', stim: STIM_ES, stem: 'Variabel <i>y</i> pada soal ini menyatakan…', options: [{ id: 'a', t: 'banyak paket P3K besar' }, { id: 'b', t: 'banyak perban' }, { id: 'c', t: 'harga paket besar' }, { id: 'd', t: 'banyak paket P3K kecil' }], ans: 'a', exp: 'Variabel menyatakan <b>banyaknya</b> barang yang dibuat. <i>y</i> = banyak paket P3K besar.' },
    { id: 'r2', ind: 2, type: 'pg', stim: STIM_ES, stem: 'Model batasan perbannya adalah…', options: [{ id: 'a', t: '2<i>x</i> + 3<i>y</i> ≤ 60' }, { id: 'b', t: '3<i>x</i> + 2<i>y</i> ≤ 60' }, { id: 'c', t: '2<i>x</i> + 3<i>y</i> ≥ 60' }, { id: 'd', t: '<i>x</i> + <i>y</i> ≤ 60' }], ans: 'a', exp: 'Perban untuk paket kecil 2<i>x</i>, untuk paket besar 3<i>y</i>. Totalnya tidak boleh melebihi 60, jadi 2<i>x</i> + 3<i>y</i> ≤ 60.' },
    { id: 'r2b', ind: 2, type: 'pg', stem: '"Banyak peserta <b>paling sedikit</b> 30 orang" ditulis…', options: [{ id: 'a', t: '<i>x</i> + <i>y</i> ≥ 30' }, { id: 'b', t: '<i>x</i> + <i>y</i> ≤ 30' }, { id: 'c', t: '<i>x</i> + <i>y</i> &gt; 30' }, { id: 'd', t: '<i>x</i> + <i>y</i> &lt; 30' }], ans: 'a', exp: '"Paling sedikit" = boleh 30 atau lebih → ≥.' },
    { id: 'r3', ind: 3, type: 'isian', stem: 'Garis <span class="math"><i>x</i> + 2<i>y</i> = 6</span> memotong sumbu-sumbu di…', fields: [{ pre: 'Sumbu X: (', ans: 6, post: ', 0)' }, { pre: 'Sumbu Y: (0,', ans: 3, post: ')' }], exp: '<i>y</i> = 0 → <i>x</i> = 6. <i>x</i> = 0 → 2<i>y</i> = 6 → <i>y</i> = 3.' },
    { id: 'r3b', ind: 3, type: 'pg', stem: 'Garis batas untuk <span class="math"><i>x</i> + <i>y</i> &gt; 3</span> digambar dengan…', options: [{ id: 'a', t: 'garis putus-putus' }, { id: 'b', t: 'garis penuh' }], ans: 'a', noShuffle: true, exp: 'Tanda &gt; tidak memuat "sama dengan", jadi titik pada garis tidak termasuk → putus-putus.' },
    { id: 'r4', ind: 4, type: 'tap', stem: 'Ketuk satu titik yang berada di daerah penyelesaian <span class="math"><i>x</i> + <i>y</i> ≤ 5</span>, <i>x</i> ≥ 0, <i>y</i> ≥ 0.', graph: { view: { xmin: -1, xmax: 7, ymin: -1, ymax: 7, label: 1 }, lines: [k(1, 1, 5, '<=', '#2F6FEB')] }, region: [k(1, 1, 5)].concat(NN), exp: 'DP-nya segitiga dengan titik pojok (0, 0), (5, 0), dan (0, 5).' },
    { id: 'r4b', ind: 4, type: 'pg', stem: 'Uji titik (0, 0) pada <span class="math">2<i>x</i> + <i>y</i> ≥ 4</span> menghasilkan 0 ≥ 4 (<b>salah</b>). Maka daerah yang memenuhi adalah…', options: [{ id: 'a', t: 'daerah di seberang titik (0, 0)' }, { id: 'b', t: 'daerah yang memuat titik (0, 0)' }, { id: 'c', t: 'hanya titik-titik pada garis' }], ans: 'a', noShuffle: true, exp: 'Jika uji titik bernilai salah, ambil daerah di <b>seberang</b> titik uji.' },
    { id: 'r5', ind: 5, type: 'pg', stim: STIM_NARA, stem: 'Apakah pesanan <b>2 hand sanitizer dan 6 obat kumur</b> bisa dipenuhi?', options: [{ id: 'a', t: 'Bisa, karena (2, 6) memenuhi kedua batasan' }, { id: 'b', t: 'Tidak, karena etanol kurang' }, { id: 'c', t: 'Tidak, karena waktu mesin kurang' }, { id: 'd', t: 'Tidak, karena keduanya kurang' }], ans: 'a', exp: 'Etanol: 4 + 6 = 10 ≤ 16 ✅. Mesin: 4 + 18 = 22 ≤ 24 ✅.' },
    { id: 'r5b', ind: 5, type: 'isian', stim: STIM_NARA, stem: 'Jika unit produksi <b>tidak membuat obat kumur</b>, paling banyak berapa batch hand sanitizer?', fields: [{ pre: '<i>x</i> paling banyak =', ans: 8, post: 'batch' }], exp: 'Dengan <i>y</i> = 0: etanol 2<i>x</i> ≤ 16 → <i>x</i> ≤ 8, mesin 2<i>x</i> ≤ 24 → <i>x</i> ≤ 12. Jadi paling banyak 8.' }
  ];

  /* ---------- pengayaan: tiga batasan + nilai optimum ---------- */
  function pengayaan(host, d, nr) {
    const cons = [
      Object.assign({}, M.CASES.farmasi.cons[0]),
      Object.assign({}, M.CASES.farmasi.cons[1]),
      { id: 'pesan', name: 'Permintaan obat kumur', icon: '📋', a: 0, b: 1, c: 6, op: '<=', color: '#8A5CF6', dir: 0 }
    ];
    const all = cons.concat(M.NONNEG);
    const vs = M.vertices(all).sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    const f = (x, y) => 30000 * x + 25000 * y;
    const rp = v => 'Rp' + v.toLocaleString('id-ID');
    const gw = h('div', { class: 'graph-wrap' });
    const tb = h('tbody');
    const found = new Set(d.found || []);
    const card = M.card('🚀', 'Pengayaan: Mencari Keuntungan Terbesar',
      h('div', { class: 'q-stim', html: 'Apotek mitra hanya memesan obat kumur <b>paling banyak 6 batch</b> (<span class="math"><i>y</i> ≤ 6</span>). Keuntungan hand sanitizer <b>Rp30.000</b> dan obat kumur <b>Rp25.000</b> per batch.<br>Fungsi tujuan: <b class="math">f(<i>x</i>, <i>y</i>) = 30.000<i>x</i> + 25.000<i>y</i></b>' }),
      h('p', { class: 'small', html: '① <b>Ketuk semua titik pojok</b> daerah penyelesaian (DP) pada grafik untuk menghitung keuntungannya.' }),
      gw,
      h('div', { class: 'scroll-x' }, h('table', { class: 'tbl' }, h('thead', null, h('tr', null, h('th', null, 'Titik pojok'), h('th', null, 'Keuntungan'))), tb)));
    host.appendChild(card);
    const g = new M.Graph(gw, Object.assign({}, M.CASES.farmasi.view, { xName: 'Hand sanitizer (x)', yName: 'Obat kumur (y)' }));
    cons.forEach(c => { g.addLine(c.id, c, { color: c.color }); });
    setTimeout(() => g.dp(all), 900);
    const rows = {};
    vs.forEach(p => {
      const key = p.join(',');
      const tdF = h('td', null, '?');
      rows[key] = tdF;
      tb.appendChild(h('tr', null, h('td', null, `(${p[0]}, ${p[1]})`), tdF));
    });
    const reveal = (key, anim) => {
      const [x, y] = key.split(',').map(Number);
      rows[key].innerHTML = `<b>${rp(f(x, y))}</b>`;
      g.point(x, y, { color: '#16A34A', pop: anim });
    };
    found.forEach(kk => reveal(kk, false));
    const step2 = h('div', { class: 'hidden' });
    card.appendChild(step2);
    g.onTap((x, y) => {
      const key = x + ',' + y;
      if (!rows[key]) { g.mark(x, y); nr.say(`(${x}, ${y}) bukan titik pojok DP. Cari <b>sudut-sudut</b> daerah hijau!`, 'pikir'); return; }
      if (found.has(key)) return;
      found.add(key); d.found = [...found]; M.save(); M.buzz(true);
      reveal(key, true);
      nr.say(`f(${x}, ${y}) = 30.000(${x}) + 25.000(${y}) = <b>${rp(f(x, y))}</b>`, 'senang');
      if (found.size === vs.length) showStep2();
    });
    function showStep2() {
      step2.classList.remove('hidden');
      if (step2.childNodes.length) return;
      const best = vs.reduce((a, b) => f(b[0], b[1]) > f(a[0], a[1]) ? b : a);
      const fb = h('div');
      const opts = M.shuffle(vs).map(p => {
        const b = h('button', { class: 'choice' }, h('span', { class: 'key' }, '📍'), `${p[0]} hand sanitizer & ${p[1]} obat kumur`);
        b.onclick = () => {
          if (p === best) {
            b.classList.add('ok'); M.confetti(); M.badge('optimum', '💰', 'Pemburu Untung');
            g.point(best[0], best[1], { color: '#F0643A', ping: true });
            M.feedback(fb, true, `✅ Keuntungan terbesar <b>${rp(f(best[0], best[1]))}</b> diperoleh dengan membuat <b>${best[0]} hand sanitizer dan ${best[1]} obat kumur</b>. Inilah yang disebut <b>nilai optimum</b>; kamu akan mempelajarinya lebih dalam pada materi <b>Program Linear</b>!`);
            d.peng = true; M.save();
          } else { b.classList.add('bad'); M.buzz(false); }
        };
        return b;
      });
      // garis selidik
      const lab = h('b', null, 'Rp0');
      const r = h('input', { type: 'range', min: 0, max: 320, step: 5, value: 0, 'aria-label': 'Nilai keuntungan' });
      r.oninput = () => {
        const v = Number(r.value) * 1000;
        lab.textContent = rp(v);
        g.removeLine('sel');
        if (v > 0) g.addLine('sel', { a: 30000, b: 25000, c: v, op: '<' }, { color: '#F0643A', animate: false, labelText: 'f = ' + rp(v) });
      };
      step2.append(
        h('p', { html: '② Geser <b>garis keuntungan</b>: titik pojok terakhir yang masih tersentuh garis adalah titik keuntungan terbesar.' }),
        h('div', { class: 'meter' }, h('div', { class: 'top' }, h('span', null, '💰 Keuntungan'), lab), r),
        h('p', { html: '③ Kombinasi mana yang <b>paling menguntungkan</b>?' }), h('div', { class: 'choices' }, opts), fb);
      M.reveal(step2);
    }
    if (found.size === vs.length) showStep2();
  }

  /* ---------- rangkuman ---------- */
  function rangkuman() {
    const c = M.card('📒', 'Rangkuman Materi',
      h('ol', { class: 'goal-list', style: { listStyle: 'none' } }, [
        ['1️⃣', 'Tentukan <b>variabel</b> (<i>x</i>, <i>y</i>) dan informasi angka penting. Samakan satuannya.'],
        ['2️⃣', 'Susun <b>model</b>: kebutuhan·<i>x</i> + kebutuhan·<i>y</i> ≤ persediaan, ditambah <i>x</i> ≥ 0 dan <i>y</i> ≥ 0.'],
        ['3️⃣', 'Gambar <b>garis batas</b> dari dua titik potong sumbu. Tanda ≤/≥ → garis penuh; &lt;/&gt; → putus-putus.'],
        ['4️⃣', 'Lakukan <b>uji titik</b>. Benar → ambil daerah titik itu; salah → ambil seberangnya.'],
        ['5️⃣', '<b>Daerah penyelesaian</b> = irisan semua daerah. Titik di dalam DP = rencana yang mungkin; di luar DP = melanggar batasan.']
      ].map(([e, t]) => h('li', null, h('b', null, e), h('span', { html: t })))),
      h('div', { class: 'row no-print', style: { marginTop: '12px' } },
        h('button', { class: 'btn btn-ghost', onclick: () => { document.body.classList.add('print-sum'); window.print(); setTimeout(() => document.body.classList.remove('print-sum'), 500); } }, '🖨️ Cetak / simpan PDF rangkuman')));
    c.id = 'rangkuman';
    return c;
  }

  M.screen({
    id: 'refleksi', order: 90, icon: '🌟', title: 'Refleksi & Tindak Lanjut', desc: 'Remedial / pengayaan & rangkuman',
    render(root, api) {
      const d = api.data;
      const ev = (M.state.data.evaluasi || {}).post;
      root.appendChild(M.head('Level 9 · Penutup', 'Refleksi & Tindak Lanjut 🌟', 'Renungkan proses belajarmu, lalu lanjutkan ke jalur yang sesuai.'));
      const nr = M.nara(root, `Perjalanan kita hampir selesai, ${M.state.profile ? M.state.profile.nama.split(' ')[0] : 'teman'}! Ceritakan bagaimana perasaanmu belajar hari ini. 💭`, 'senang');

      /* refleksi diri */
      const moods = [['senang', '😀', 'Paham & senang'], ['oke', '🙂', 'Cukup paham'], ['bingung', '😕', 'Masih bingung'], ['sulit', '😣', 'Sulit sekali']];
      const mWrap = h('div', { class: 'choices cols-2' }, moods.map(([v, e, t]) => {
        const b = h('button', { class: 'choice center' + (d.mood === v ? ' sel' : '') }, h('span', { class: 'emo' }, e), t);
        b.onclick = () => { d.mood = v; mWrap.querySelectorAll('.choice').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); };
        return b;
      }));
      const hard = h('select', { class: 'input' }, h('option', { value: '' }, '— pilih —'), [1, 2, 3, 4, 5].map(i => h('option', { value: i, selected: String(d.hard) === String(i) ? true : null }, M.IND[i])));
      const ta = h('textarea', { class: 'input', placeholder: 'Contoh: Aku jadi tahu cara menentukan daerah penyelesaian dengan uji titik…' });
      ta.value = d.note || '';
      const bSave = h('button', { class: 'btn btn-primary' }, '💾 Simpan refleksi');
      const cRef = M.card('💭', 'Refleksi Diri',
        h('p', null, h('b', null, 'Bagaimana perasaanmu setelah belajar?')), mWrap,
        h('label', { class: 'f', style: { marginTop: '12px' } }, h('span', null, 'Bagian mana yang paling sulit?'), hard),
        h('label', { class: 'f' }, h('span', null, 'Hal baru yang kamu pelajari hari ini'), ta), bSave);
      root.appendChild(cRef);

      const follow = h('div');
      root.appendChild(follow);
      bSave.onclick = () => {
        if (!d.mood) { M.toast('Pilih perasaanmu dulu ya 🙂'); return; }
        d.hard = hard.value; d.note = ta.value.trim(); api.save();
        M.feedback(cRef, true, '✅ Refleksi tersimpan. Terima kasih sudah jujur!');
        nr.say(d.mood === 'bingung' || d.mood === 'sulit' ? 'Tidak apa-apa merasa bingung. Itu tanda kamu sedang belajar! Ayo latihan lagi di bawah. 🌱' : 'Senang mendengarnya! Lihat langkah berikutnya di bawah. 👇', 'senang', 'ok');
        api.done('🌟 Refleksi tersimpan!');
        buildFollow(true);
      };

      function buildFollow(scroll) {
        follow.innerHTML = '';
        if (!ev) {
          follow.appendChild(M.card('ℹ️', 'Tindak lanjut', h('p', null, 'Kerjakan dulu Evaluasi (Level 8) untuk membuka jalur remedial atau pengayaan.'),
            h('button', { class: 'btn btn-primary', onclick: () => M.goId('evaluasi') }, '🏁 Ke Evaluasi')));
        } else if (ev.score < M.KKM) {
          const weak = [1, 2, 3, 4, 5].filter(i => ev.byInd[i] && ev.byInd[i].c < ev.byInd[i].n);
          const qs = M.REMED.filter(q => weak.includes(q.ind));
          const box = h('div');
          const c = M.card('🔁', 'Jalur Remedial',
            h('p', { html: `Nilai evaluasimu <b>${ev.score}</b> (KKM ${M.KKM}). Kita perkuat indikator yang belum tuntas:` }),
            h('div', { class: 'row', style: { marginBottom: '10px' } }, weak.map(i => h('span', { class: 'tag c2' }, `${i}. ${M.IND[i]}`))), box);
          follow.appendChild(c);
          if (weak.includes(3) || weak.includes(4)) M.pojokIngat(follow);
          M.quiz(box, qs, {
            mode: 'practice',
            onCheck: ok => nr.say(ok ? 'Bagus! 👍' : 'Baca pembahasannya pelan-pelan ya. 🙂', ok ? 'bangga' : 'bingung', ok ? 'ok' : 'bad'),
            onFinish: res => {
              d.remed = { score: res.score, t: Date.now() }; api.save();
              box.innerHTML = '';
              box.appendChild(h('div', { class: 'feedback ' + (res.score >= 70 ? 'ok' : 'info') },
                h('p', { html: `Latihan remedial selesai: benar <b>${res.benar}/${res.total}</b>.` }),
                h('p', null, 'Sudah siap? Kamu bisa menperbanng evaluasi untuk memperbaiki nilai.'),
                h('button', { class: 'btn btn-primary', onclick: () => { const e = M.state.data.evaluasi; e.prev = e.post; delete e.post; M.save(); M.goId('evaluasi'); } }, '🔄 Ulangi Evaluasi')));
            }
          });
        } else {
          pengayaan(follow, d, nr);
        }
        follow.appendChild(rangkuman());
        const bd = M.state.badges || {};
        const ALL = [['simbol', '🔣', 'Jago Simbol'], ['detektif', '🔎', 'Detektif Informasi'], ['model', '✍️', 'Ahli Model'], ['grafik', '📈', 'Master Grafik'], ['tafsir', '💬', 'Penafsir Ulung'], ['tim', '👥', 'Tim Kompak'], ['tuntas', '🏅', 'Tuntas SPtLDV'], ['optimum', '💰', 'Pemburu Untung']];
        follow.appendChild(M.card('🏆', 'Koleksi Lencana', h('div', { class: 'badges' }, ALL.map(([id, ic, n]) => h('div', { class: 'bdg' + (bd[id] ? '' : ' off') }, h('div', { class: 'medal' }, ic), n)))));
        if (ev) follow.appendChild(M.card('📨', 'Kode Hasil (terbaru)', M.resultCode()));
        follow.appendChild(h('section', { class: 'card center' }, h('div', { style: { fontSize: '3rem' } }, '🧪'),
          h('h3', { style: { justifyContent: 'center' } }, 'Terima kasih sudah membantu Unit Produksi Farmasi!'),
          h('p', { class: 'muted' }, 'Tindak lanjut: pada pertemuan berikutnya kita belajar Program Linear, yaitu cara mencari keuntungan terbesar dari daerah penyelesaian.')));
        if (scroll) setTimeout(() => follow.scrollIntoView({ behavior: M.reduce() ? 'auto' : 'smooth' }), 300);
      }
      if (d.mood) buildFollow(false);
    }
  });
})(window.MPI);
