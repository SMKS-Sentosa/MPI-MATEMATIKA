/* =========================================================
   Mode Guru: presentasi, rekap nilai kelas, kunci jawaban
   PIN bawaan: 1234 (ubah konstanta PIN di bawah bila perlu).
   PIN hanya penghalang ringan agar siswa tidak iseng membuka
   kunci jawaban, bukan pengamanan sungguhan.
   ========================================================= */
(function (M) {
  'use strict';
  const { h } = M;
  const PIN = '1234';
  const KEY = 'mpi-guru-v1';
  const root = document.getElementById('guru');
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* */ } };
  const G = load();

  const LEVELS = [
    ['beranda', '🏠', 'Beranda & tujuan'], ['kesiapan', '🩺', 'Cek kesiapan & tes awal'], ['pemantik', '💡', 'Pemantik masalah'],
    ['konsep', '📘', 'Konsep dasar'], ['model', '✍️', 'Dari cerita ke model'], ['lab', '📈', 'Lab grafik'],
    ['tafsir', '💬', 'Tafsirkan hasil'], ['lkpd', '👥', 'LKPD kelompok'], ['evaluasi', '🏁', 'Evaluasi'], ['refleksi', '🌟', 'Refleksi & tindak lanjut']
  ];

  /* jawaban kunci dalam format yang dipakai mesin kuis */
  M.keyAnswer = function (q) {
    switch (q.type) {
      case 'pg': case 'pgk': return q.ans;
      case 'bs': return q.rows.map(r => r.ans);
      case 'jodoh': return q.rows.map(r => r.ans);
      case 'isian': return q.fields.map(f => String(f.ans).replace('.', ','));
      case 'tap': {
        const v = q.graph.view;
        for (let x = 1; x <= v.xmax; x++) for (let y = 1; y <= v.ymax; y++) if (q.region.every(k => M.sat(k, x, y))) return [x, y];
        return [0, 0];
      }
    }
    return null;
  };

  function gate() {
    if (sessionStorage.getItem('mpi-guru-ok') === '1') return app();
    const inp = h('input', { class: 'input', type: 'password', inputmode: 'numeric', maxlength: 8, 'aria-label': 'PIN guru', autocomplete: 'off' });
    const b = h('button', { class: 'btn btn-primary btn-block', style: { marginTop: '12px' } }, 'Masuk');
    const go = () => {
      if (inp.value === PIN) { try { sessionStorage.setItem('mpi-guru-ok', '1'); } catch (e) { /* */ } root.innerHTML = ''; app(); }
      else { M.mark(inp, false); M.toast('PIN salah'); }
    };
    b.onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); };
    root.appendChild(h('div', { class: 'pin-box card' }, h('div', { style: { fontSize: '3rem' } }, '🔐'), h('h2', null, 'Mode Guru'), h('p', { class: 'muted' }, 'Masukkan PIN guru.'), inp, b));
    inp.focus();
  }

  function app() {
    const tabs = [['present', '📽️ Presentasi'], ['rpp', '📑 Keselarasan RPP'], ['rekap', '📊 Rekap Nilai'], ['kunci', '🔑 Kunci & Pembahasan'], ['panduan', '📖 Panduan']];
    const bar = h('div', { class: 'tabs', role: 'tablist' });
    const body = h('div');
    root.append(h('div', { class: 'scr-head' }, h('span', { class: 'kicker' }, 'Mode Guru'), h('h2', null, 'Panel Guru 👩‍🏫'),
      h('p', null, `${M.SEKOLAH.nama} · ${M.SEKOLAH.mapel} · Guru: ${M.SEKOLAH.guru}`)), bar, body);
    const show = id => {
      G.tab = id; save(G);
      bar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.id === id));
      body.innerHTML = '';
      ({ present, rpp, rekap, kunci, panduan })[id](body);
    };
    tabs.forEach(([id, t]) => bar.appendChild(h('button', { 'data-id': id, role: 'tab', onclick: () => show(id) }, t)));
    show(G.tab || 'present');
  }

  /* ---------- presentasi ---------- */
  function present(host) {
    host.appendChild(M.card('📽️', 'Mode Presentasi (proyektor)',
      h('p', null, 'Membuka materi siswa dengan tombol ', h('b', null, 'A+'), ' (perbesar teks) di menu 🗺️. Cocok untuk Pendahuluan, demonstrasi Lab Grafik, dan penguatan.'),
      h('ol', { class: 'map' }, LEVELS.map(([id, ic, t], i) => h('li', null,
        h('a', { class: 'btn btn-ghost', style: { width: '100%', justifyContent: 'flex-start' }, href: `index.html?guru#${id}` },
          h('span', { class: 'ico' }, ic), `${i ? 'Level ' + i + ' · ' : ''}${t}`))))));
    host.appendChild(M.card('🕒', 'Saran alur 2 JP (90 menit)',
      h('div', { class: 'scroll-x' }, h('table', { class: 'tbl' },
        h('thead', null, h('tr', null, h('th', null, 'Kegiatan RPP'), h('th', null, 'Level'), h('th', null, 'Menit'))),
        h('tbody', null, [
          ['Pendahuluan', 'Beranda, Cek Kesiapan, Pemantik', '10'],
          ['Inti: memahami', 'Konsep Dasar', '10'],
          ['Inti: mengaplikasi', 'Dari Cerita ke Model, Lab Grafik', '25'],
          ['Inti: merefleksi', 'Tafsirkan Hasil', '10'],
          ['Inti: kelompok & presentasi', 'LKPD Kelompok', '20'],
          ['Penutup', 'Evaluasi, Refleksi', '15']
        ].map(r => h('tr', null, r.map(c => h('td', null, c)))))))));
  }

  /* ---------- rekap ---------- */
  function rekap(host) {
    const ta = h('textarea', { class: 'input', placeholder: 'Tempel kode hasil siswa di sini (boleh banyak sekaligus, satu per baris)…', style: { minHeight: '140px', fontFamily: 'ui-monospace, monospace', fontSize: '.8rem' } });
    ta.value = G.codes || '';
    const out = h('div');
    const bProc = h('button', { class: 'btn btn-primary' }, '⚙️ Proses');
    const bCsv = h('button', { class: 'btn btn-accent' }, '⬇️ Unduh Excel (CSV)');
    const bClr = h('button', { class: 'btn btn-ghost' }, '🗑️ Kosongkan');
    host.appendChild(M.card('📥', 'Kumpulkan kode hasil siswa',
      h('p', { class: 'small muted' }, 'Siswa mendapat kode hasil setelah Evaluasi (Level 8) dan bisa mengirimnya lewat WhatsApp. Data hanya disimpan di perangkat ini.'),
      ta, h('div', { class: 'row', style: { marginTop: '10px' } }, bProc, bCsv, bClr)));
    host.appendChild(out);
    let rows = [];
    const parse = () => {
      const codes = (ta.value.match(/MPI1\.[A-Za-z0-9+/=]+/g) || []);
      const seen = new Map(); let bad = 0;
      codes.forEach(c => {
        try { const o = M.decodeResult(c); const key = (o.n || '') + '|' + (o.k || ''); const old = seen.get(key); if (!old || old.t < o.t) seen.set(key, o); }
        catch (e) { bad++; }
      });
      rows = [...seen.values()].sort((a, b) => String(a.k).localeCompare(String(b.k)) || String(a.n).localeCompare(String(b.n)));
      G.codes = ta.value; save(G);
      render(bad);
    };
    const render = (bad) => {
      out.innerHTML = '';
      if (!rows.length) { out.appendChild(h('p', { class: 'muted center' }, 'Belum ada data.')); return; }
      const n = rows.length;
      const avg = f => { const v = rows.map(f).filter(x => x != null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; };
      const aPre = avg(r => r.ps), aPost = avg(r => r.po);
      const tuntas = rows.filter(r => r.po != null && r.po >= M.KKM).length;
      out.appendChild(M.card('📈', 'Ringkasan kelas',
        h('div', { class: 'row' },
          h('span', { class: 'tag' }, `👥 ${n} siswa`), h('span', { class: 'tag' }, `Rata-rata tes awal: ${aPre ?? '-'}`),
          h('span', { class: 'tag dp' }, `Rata-rata evaluasi: ${aPost ?? '-'}`),
          aPre != null && aPost != null ? h('span', { class: 'tag ' + (aPost >= aPre ? 'dp' : 'c2') }, `${aPost >= aPre ? '▲' : '▼'} ${Math.abs(aPost - aPre)} poin`) : null,
          h('span', { class: 'tag c1' }, `Tuntas (≥ ${M.KKM}): ${tuntas}/${n}`)),
        bad ? h('p', { class: 'small', style: { color: 'var(--bad)' } }, `⚠️ ${bad} kode tidak bisa dibaca.`) : null,
        h('h4', { style: { marginTop: '14px' } }, 'Capaian per indikator (rata-rata kelas)'),
        indClass()));
      function indClass() {
        const box = h('div', { class: 'ind-bars' });
        [1, 2, 3, 4, 5].forEach(i => {
          const a = avg(r => r.pre ? r.pre[i - 1] / 1 * 100 : null), b = avg(r => r.post ? r.post[i - 1] / 2 * 100 : null);
          const fa = h('div', { class: 'fill pre', style: { width: (a || 0) + '%' } }), fb = h('div', { class: 'fill post', style: { width: (b || 0) + '%' } });
          box.appendChild(h('div', { class: 'ind-bar' }, h('div', { class: 'top' }, h('span', null, `${i}. ${M.IND[i]}`), h('span', null, `${a ?? '-'}% → ${b ?? '-'}%`)), h('div', { class: 'track' }, fa, fb)));
        });
        box.appendChild(h('p', { class: 'small muted' }, 'Abu-abu = tes awal, hijau = evaluasi. Indikator dengan capaian terendah perlu penguatan ulang.'));
        return box;
      }
      const tbl = h('table', { class: 'rekap' },
        h('thead', null, h('tr', null, ['Nama', 'Kelas', 'Kel.', 'Prasyarat', 'Tes awal', 'Evaluasi', 'Naik', 'I1', 'I2', 'I3', 'I4', 'I5', 'Status'].map(t => h('th', null, t)))),
        h('tbody', null, rows.map(r => h('tr', null,
          h('td', null, r.n || '-'), h('td', null, r.k || '-'), h('td', null, r.g || '-'),
          h('td', null, r.d != null ? `${r.d}/4` : '-'), h('td', null, r.ps ?? '-'),
          h('td', { class: r.po == null ? '' : r.po >= M.KKM ? 'hi' : 'lo' }, r.po ?? '-'),
          h('td', null, r.ps != null && r.po != null ? (r.po - r.ps > 0 ? '+' : '') + (r.po - r.ps) : '-'),
          [0, 1, 2, 3, 4].map(i => h('td', { class: r.post && r.post[i] < 1 ? 'lo' : '' }, r.post ? `${r.post[i]}/2` : '-')),
          h('td', null, r.po == null ? '-' : r.po >= M.KKM ? '✅ Tuntas' : '🔁 Remedial')))));
      out.appendChild(M.card('📋', 'Daftar nilai', h('div', { class: 'scroll-x' }, tbl)));
    };
    bProc.onclick = parse;
    bClr.onclick = () => { if (confirm('Hapus semua kode yang tersimpan di perangkat ini?')) { ta.value = ''; parse(); } };
    bCsv.onclick = () => {
      if (!rows.length) { M.toast('Proses kode terlebih dahulu'); return; }
      const head = ['Nama', 'Kelas', 'Kelompok', 'Prasyarat (dari 4)', 'Tes Awal', 'Evaluasi', 'Kenaikan', 'I1 Identifikasi', 'I2 Model', 'I3 Grafik', 'I4 DP', 'I5 Tafsir', 'Status', 'Waktu'];
      const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const lines = [head.map(esc).join(';')].concat(rows.map(r => [
        r.n, r.k, r.g, r.d, r.ps, r.po, r.ps != null && r.po != null ? r.po - r.ps : '',
        ...(r.post ? r.post.map(v => v + '/2') : ['', '', '', '', '']),
        r.po == null ? '' : r.po >= M.KKM ? 'Tuntas' : 'Remedial', new Date(r.t).toLocaleString('id-ID')
      ].map(esc).join(';')));
      const blob = new Blob(['﻿' + 'sep=;\n' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
      const a = h('a', { href: URL.createObjectURL(blob), download: 'rekap-nilai-sptldv.csv' });
      document.body.appendChild(a); a.click(); a.remove();
    };
    if (G.codes) parse();
  }

  /* ---------- kunci ---------- */
  function kunci(host) {
    const sec = (title, qs) => {
      const box = h('div');
      host.appendChild(h('h3', { style: { margin: '18px 0 10px' } }, title));
      host.appendChild(box);
      const ans = {}; qs.forEach(q => { ans[q.id] = M.keyAnswer(q); });
      M.quizReview(box, qs, ans);
      box.querySelectorAll('.q-meta .tag').forEach((t, i) => { t.className = 'tag'; t.textContent = `Indikator ${qs[i].ind}`; });
    };
    host.appendChild(h('p', { class: 'muted' }, 'Jawaban benar ditandai hijau. Soal tes awal dan evaluasi dibuat setara per indikator agar kenaikannya bisa dibandingkan.'));
    sec('📝 Tes Awal (5 soal)', M.PRE);
    sec('🏁 Evaluasi (10 soal)', M.POST);
    if (M.DIAG) sec('🩺 Kuis Prasyarat', M.DIAG);
  }

  /* ---------- keselarasan RPP ---------- */
  function rpp(host) {
    const S = M.SEKOLAH;
    const tbl = (head, rows) => h('div', { class: 'scroll-x' }, h('table', { class: 'tbl rpp-tbl' },
      h('thead', null, h('tr', null, head.map(t => h('th', null, t)))),
      h('tbody', null, rows.map(r => h('tr', null, r.map(c => h('td', { html: c })))))));
    host.appendChild(M.card('🏫', 'Identitas',
      tbl(['Komponen', 'Keterangan'], [
        ['Satuan pendidikan', `${S.nama} (${S.lokasi})`], ['Guru mata pelajaran', `<b>${S.guru}</b>`],
        ['Mata pelajaran', S.mapel], ['Kelas', S.kelas], ['Materi', S.materi], ['Alokasi waktu', S.waktu],
        ['Model pembelajaran', S.model], ['Program', S.program],
        ['Acuan CP', 'Keputusan Kepala BSKAP Nomor 046/H/KR/2025, Matematika Fase E, elemen Aljabar dan Fungsi']
      ])));
    host.appendChild(M.card('🎯', 'Tujuan & Indikator Pembelajaran',
      h('p', { html: '<b>TP:</b> Peserta didik mampu menentukan solusi dari sistem pertidaksamaan linear dua variabel secara grafik serta menggunakannya untuk menyelesaikan permasalahan kontekstual.' }),
      tbl(['Indikator RPP', 'Aktivitas di MPI', 'Soal evaluasi'], [
        ['1. Mengidentifikasi variabel dan informasi numerik', 'Level 4: menandai informasi penting, menentukan variabel, menyusun tabel', 'Soal 1–2'],
        ['2. Mengubah permasalahan menjadi model SPtLDV', 'Level 4: menyusun dan menyederhanakan model', 'Soal 3–4'],
        ['3. Menggambar garis batas pada bidang Kartesius', 'Level 5: titik potong sumbu, mengetuk titik, garis penuh/putus-putus', 'Soal 5–6'],
        ['4. Menentukan daerah penyelesaian secara grafik', 'Level 5: uji titik, arsiran, irisan daerah penyelesaian, titik pojok', 'Soal 7–8'],
        ['5. Menafsirkan daerah penyelesaian sesuai konteks', 'Level 6 dan LKPD: menguji rencana produksi/layanan, menulis kesimpulan', 'Soal 9–10']
      ])));
    host.appendChild(M.card('📚', 'Materi Pembelajaran (Bagian D)',
      tbl(['Materi RPP', 'Di MPI'], [
        ['1. Pengertian SPtLDV', 'Level 3, kartu 1 dan 5'], ['2. Bentuk umum PtLDV', 'Level 3, kartu 2'],
        ['3. Menggambar garis batas', 'Level 3 kartu 3, Level 5 langkah 1–3'],
        ['4. Menentukan daerah penyelesaian dengan metode grafik', 'Level 3 kartu 4–5, Level 5 langkah 4–6'],
        ['5. Penerapan SPtLDV dalam permasalahan kontekstual', 'Level 2, 4, 6, 7 (konteks kesehatan: farmasi, klinik, laboratorium, distribusi obat)']
      ])));
    host.appendChild(M.card('🧩', 'Langkah Pembelajaran PBL (Bagian F)',
      tbl(['Kegiatan RPP', 'Waktu', 'Level MPI'], [
        ['<b>Pendahuluan:</b> kesiapan, tujuan, pertanyaan pemantik tentang bahan dan kapasitas produksi', '10 menit', '0 Beranda · 1 Cek Kesiapan · 2 Pemantik Masalah'],
        ['<b>Inti (memahami):</b> mengamati masalah, konsep variabel, model, dan grafik', '65 menit', '3 Konsep Dasar'],
        ['<b>Inti (mengaplikasi):</b> menyusun model, menggambar garis batas, menentukan DP', '', '4 Dari Cerita ke Model · 5 Lab Grafik'],
        ['<b>Inti (merefleksi):</b> menjelaskan makna DP, kerja kelompok, presentasi, penguatan guru', '', '6 Tafsirkan Hasil · 7 LKPD Kelompok'],
        ['<b>Penutup:</b> kesimpulan, evaluasi singkat, refleksi, tindak lanjut', '15 menit', '8 Evaluasi · 9 Refleksi & Tindak Lanjut']
      ])));
    host.appendChild(M.card('📝', 'Asesmen (Bagian E & H)',
      tbl(['Asesmen RPP', 'Di MPI'], [
        ['<b>Diagnostik:</b> persamaan linear dua variabel, koordinat Kartesius, operasi hitung', 'Level 1: 4 soal prasyarat dengan umpan balik, lalu <i>Pojok Ingat Lagi</i> bila belum siap'],
        ['<b>Formatif:</b> kuis, tanya jawab, pengamatan menyusun model dan menggambar grafik', 'Pemeriksaan langsung di setiap langkah Level 3–7; tanya jawab dan pengamatan oleh guru'],
        ['<b>Sumatif:</b> tes tertulis dan penyelesaian masalah kontekstual', 'Level 8: 10 soal format AKM, nilai per 5 indikator penilaian, kode hasil untuk rekap guru'],
        ['<b>Indikator penilaian</b> (5 butir)', 'Sama dengan 5 indikator; setiap indikator diwakili 2 soal evaluasi']
      ])));
    host.appendChild(M.card('🔁', 'Tindak Lanjut (Bagian I)',
      tbl(['RPP', 'Di MPI'], [
        ['<b>Remedial:</b> koordinat, menggambar garis, daerah penyelesaian sederhana', 'Level 9 otomatis untuk nilai &lt; KKM: latihan khusus indikator yang belum tuntas dan Pojok Ingat Lagi'],
        ['<b>Pengayaan:</b> masalah kontekstual lebih kompleks dengan beberapa batasan', 'Level 9 otomatis untuk nilai ≥ KKM: tiga batasan sekaligus dan titik pojok']
      ])));
    host.appendChild(M.card('🛠️', 'Media & Sumber Belajar (Bagian G)',
      tbl(['RPP', 'Di MPI'], [
        ['Papan tulis dan spidol', 'Mode Presentasi untuk proyektor'],
        ['Lembar Kerja Peserta Didik (LKPD)', 'Level 7: LKPD digital kelompok, bisa diunduh sebagai gambar'],
        ['Kertas grafik / bidang Kartesius', 'Bidang Kartesius interaktif yang bisa disentuh'],
        ['Kalkulator sederhana', 'Tetap boleh dipakai siswa; perhitungan uji titik ditampilkan langsung'],
        ['Permasalahan kontekstual kehidupan sehari-hari dan dunia kerja', 'Konteks dunia kerja bidang kesehatan']
      ])));
    host.appendChild(M.card('ℹ️', 'Catatan Pengembangan',
      h('ul', null,
        h('li', { html: '<b>Tes awal</b> (5 soal) ditambahkan di Level 1 untuk mengukur peningkatan numerasi, sesuai bagian <i>Hasil yang Diharapkan</i>. Soalnya setara dengan soal evaluasi per indikator.' }),
        h('li', { html: '<b>Pengayaan</b> memuat pengantar nilai optimum (keuntungan terbesar) sebagai jembatan ke materi Program Linear.' }),
        h('li', { html: '<b>Konteks</b> disesuaikan dengan jurusan kesehatan di SMKS Sentosa.' }),
        h('li', { html: 'Semua level terbuka. Guru mengarahkan siswa mengikuti urutan Level 1–9 sesuai langkah pembelajaran.' }),
        h('li', { html: 'Tanya jawab, presentasi kelompok, serta penguatan dan koreksi dilakukan langsung oleh guru di kelas.' }))));
  }

  /* ---------- panduan ---------- */
  function panduan(host) {
    host.appendChild(M.card('📖', 'Panduan singkat guru',
      h('ol', null,
        h('li', null, 'Bagikan tautan materi (atau kode QR) kepada siswa. Setelah dibuka sekali, materi tetap bisa dipakai tanpa internet.'),
        h('li', null, 'Siswa mengisi identitas dan kelompok, lalu mengerjakan Level 1–9. Semua level terbuka; urutan yang disarankan adalah 1 sampai 9.'),
        h('li', null, 'Level 7 (LKPD) dikerjakan berkelompok. Kasus dibagi otomatis menurut nomor kelompok: 1/4/7 klinik, 2/5/8 laboratorium klinik, 3/6 distribusi obat. Hasilnya bisa diunduh sebagai gambar untuk presentasi.'),
        h('li', null, 'Setelah Evaluasi (Level 8), siswa mengirim kode hasil. Tempel kode-kode itu di tab Rekap Nilai, lalu unduh CSV untuk Excel.'),
        h('li', null, 'Level 9 otomatis memberi latihan remedial (nilai < KKM) atau pengayaan (nilai ≥ KKM).')),
      h('p', { class: 'small muted' }, `KKM saat ini: ${M.KKM}. PIN guru: ubah konstanta PIN di js/guru.js.`)));
    const bReset = h('button', { class: 'btn btn-ghost' }, '🗑️ Hapus progres siswa di perangkat ini');
    bReset.onclick = () => { if (confirm('Hapus semua progres belajar yang tersimpan di perangkat ini?')) { M.store.clear(); M.toast('Progres dihapus'); } };
    host.appendChild(M.card('🧹', 'Perangkat bersama', h('p', { class: 'small' }, 'Jika satu HP/komputer dipakai bergantian, hapus progres sebelum siswa berikutnya memulai.'), bReset));
  }

  gate();
})(window.MPI);
