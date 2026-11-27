/* Level 2 — Pemantik Masalah (PBL: orientasi masalah) */
(function (M) {
  'use strict';
  const { h } = M;

  M.screen({
    id: 'pemantik', order: 20, icon: '💡', title: 'Pemantik Masalah', desc: 'Pesanan untuk Kak Nara',
    render(root, api) {
      const d = api.data;
      root.appendChild(M.head('Level 2 · Orientasi Masalah', 'Pesanan Mendadak! 📦', 'Kak Nara punya bahan dan waktu terbatas. Bantu dia memutuskan.'));
      const nr = M.nara(root, 'Aku membuat <b>bolu</b> 🍰 dan <b>brownies</b> 🍫. Bahan dan waktu oven-ku terbatas. Lihat catatan dapurku dulu ya!', 'senang');

      // ---------- catatan dapur ----------
      root.appendChild(M.card('📋', 'Catatan Dapur Kak Nara',
        h('div', { class: 'prod-grid' },
          h('div', { class: 'prod' }, h('span', { class: 'emo' }, '🍰'), h('b', null, '1 loyang Bolu'), h('div', { class: 'small' }, '🌾 500 g tepung'), h('div', { class: 'small' }, '⏲️ 60 menit oven')),
          h('div', { class: 'prod' }, h('span', { class: 'emo' }, '🍫'), h('b', null, '1 loyang Brownies'), h('div', { class: 'small' }, '🌾 250 g tepung'), h('div', { class: 'small' }, '⏲️ 90 menit oven'))),
        h('div', { class: 'card soft', style: { margin: '12px 0 0' } },
          h('b', null, '📦 Persediaan hari ini'),
          h('div', { class: 'row small', style: { marginTop: '4px' } }, h('span', { class: 'tag c1' }, '🌾 Tepung 4 kg'), h('span', { class: 'tag c2' }, '⏲️ Oven menyala 12 jam')))));

      // ---------- prediksi ----------
      const pred = M.card('🤔', 'Tebak Dulu!',
        h('div', { class: 'q-stim', html: 'Besok ada pesanan <b>7 loyang bolu</b> dan <b>3 loyang brownies</b>. Bisakah Kak Nara memenuhinya dengan persediaan hari ini?' }));
      const opts = [['bisa', '👍', 'Bisa'], ['tidak', '👎', 'Tidak bisa'], ['ragu', '🤷', 'Belum tahu']];
      const ch = h('div', { class: 'choices cols-3' }, opts.map(([v, e, t]) => {
        const b = h('button', { class: 'choice center' + (d.poll === v ? ' sel' : '') }, h('span', { class: 'emo' }, e), h('span', null, t));
        b.onclick = () => {
          d.poll = v; api.save();
          ch.querySelectorAll('.choice').forEach(x => x.classList.remove('sel')); b.classList.add('sel');
          nr.say(v === 'ragu' ? 'Wajar kok! Ayo kita cari tahu lewat simulasi di bawah. 👇' : `Kamu menebak <b>${t.toLowerCase()}</b>. Kita buktikan sama-sama ya! 👇`, 'pikir');
          M.reveal(sim); step();
        };
        return b;
      }));
      pred.appendChild(ch);
      root.appendChild(pred);

      // ---------- simulator produksi ----------
      let x = d.sx || 0, y = d.sy || 0, moves = d.moves || 0;
      const cnt = { x: h('div', { class: 'count' }, x), y: h('div', { class: 'count' }, y) };
      const tray = { x: h('div', { 'aria-hidden': 'true', style: { minHeight: '30px', fontSize: '1.1rem', lineHeight: 1.2 } }), y: h('div', { 'aria-hidden': 'true', style: { minHeight: '30px', fontSize: '1.1rem', lineHeight: 1.2 } }) };
      const stepper = (k) => h('div', { class: 'stepper' },
        h('button', { 'aria-label': 'kurangi', onclick: () => change(k, -1) }, '−'), cnt[k],
        h('button', { 'aria-label': 'tambah', onclick: () => change(k, 1) }, '+'));
      const meter = (lbl, icon) => {
        const fill = h('div', { class: 'fill' }), val = h('b');
        const m = h('div', { class: 'meter' }, h('div', { class: 'top' }, h('span', null, icon + ' ' + lbl), val), h('div', { class: 'track' }, fill));
        return { m, fill, val };
      };
      const mT = meter('Tepung terpakai', '🌾'), mO = meter('Waktu oven terpakai', '⏲️');
      const status = h('div', { class: 'calc center' });
      const sim = M.card('🧪', 'Simulator Dapur',
        h('p', { class: 'small muted' }, 'Tekan + dan − untuk mengatur rencana produksi. Perhatikan bahan dan waktu ovennya!'),
        h('div', { class: 'prod-grid' },
          h('div', { class: 'prod' }, h('b', null, '🍰 Bolu'), tray.x, stepper('x')),
          h('div', { class: 'prod' }, h('b', null, '🍫 Brownies'), tray.y, stepper('y'))),
        mT.m, mO.m, status,
        h('div', { class: 'row center', style: { marginTop: '8px' } },
          h('button', { class: 'btn btn-sm btn-ghost', onclick: () => { x = 7; y = 3; moves++; paint(); step(); } }, '📦 Coba pesanan 7 & 3'),
          h('button', { class: 'btn btn-sm btn-ghost', onclick: () => { x = 0; y = 0; paint(); } }, '↺ Kosongkan')));
      if (!d.poll) sim.classList.add('locked');
      root.appendChild(sim);

      function change(k, dlt) {
        if (k === 'x') x = Math.max(0, Math.min(12, x + dlt)); else y = Math.max(0, Math.min(12, y + dlt));
        moves++; paint(); step();
      }
      function paint() {
        cnt.x.textContent = x; cnt.y.textContent = y;
        tray.x.textContent = '🍰'.repeat(x); tray.y.textContent = '🍫'.repeat(y);
        const t = 500 * x + 250 * y, o = 60 * x + 90 * y;
        mT.fill.style.width = Math.min(100, t / 4000 * 100) + '%';
        mO.fill.style.width = Math.min(100, o / 720 * 100) + '%';
        mT.val.textContent = `${t.toLocaleString('id-ID')} / 4.000 g`;
        mO.val.textContent = `${o} / 720 menit`;
        const overT = t > 4000, overO = o > 720;
        mT.m.classList.toggle('over', overT); mO.m.classList.toggle('over', overO);
        if (!overT && !overO) { status.className = 'calc ok center'; status.innerHTML = `✅ ${x} bolu & ${y} brownies <b>BISA</b> dibuat`; }
        else {
          status.className = 'calc bad center';
          status.innerHTML = `❌ Tidak bisa: ${overT && overO ? 'tepung <b>dan</b> waktu oven kurang' : overT ? '<b>tepung</b> kurang' : '<b>waktu oven</b> kurang'}`;
          if (!M.reduce()) status.animate([{ transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], { duration: 250 });
        }
        d.sx = x; d.sy = y; d.moves = moves; api.save();
        return { overT, overO };
      }
      paint();

      // ---------- refleksi pemantik ----------
      const q2 = M.card('🧩', 'Masalah Sebenarnya',
        h('p', { html: 'Mencoba satu per satu itu melelahkan! Ada <b>banyak sekali</b> kombinasi bolu dan brownies.' }),
        h('div', { class: 'q-stim', html: 'Bagaimana cara melihat <b>SEMUA</b> kombinasi yang mungkin sekaligus, tanpa mencoba satu per satu? 🤔<br><br>Jawabannya: dengan <b>Sistem Pertidaksamaan Linear Dua Variabel</b> dan <b>grafiknya</b>!' }),
        h('button', { class: 'btn btn-primary btn-block', onclick: () => { d.fin = true; api.save(); nr.say('Yuk kita pelajari caranya! Tekan <b>Lanjut →</b>.', 'bangga', 'ok'); api.done(); } }, '🚀 Aku siap belajar caranya!'));
      q2.classList.add('hidden');
      root.appendChild(q2);

      let shownQ2 = false;
      function step() {
        if (d.poll && moves >= 3 && !shownQ2) {
          shownQ2 = true;
          if (x === 7 && y === 3) nr.say('Tuh kan! Pesanan 7 bolu & 3 brownies butuh <b>4.250 g</b> tepung, padahal cuma ada 4.000 g. 😮', 'kaget', 'bad');
          else nr.say('Bagus, terus bereksperimen! Lalu baca pertanyaan di bawah. 👇', 'pikir');
          setTimeout(() => M.reveal(q2), 600);
        } else if (x === 7 && y === 3) {
          nr.say('Pesanan 7 bolu & 3 brownies butuh <b>4.250 g</b> tepung, padahal hanya ada 4.000 g. Tepungnya kurang! 😮', 'kaget', 'bad');
        }
      }
      if (d.poll && moves >= 3) { q2.classList.remove('hidden'); shownQ2 = true; }
    }
  });
})(window.MPI);
