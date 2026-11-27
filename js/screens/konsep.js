/* Level 3 — Konsep Dasar (Memahami) */
(function (M) {
  'use strict';
  const { h } = M;

  const PHRASES = [
    { t: 'paling banyak', s: '<=' }, { t: 'tidak lebih dari', s: '<=' }, { t: 'maksimal', s: '<=' },
    { t: 'minimal', s: '>=' }, { t: 'sekurang-kurangnya', s: '>=' }, { t: 'paling sedikit', s: '>=' },
    { t: 'kurang dari', s: '<' }, { t: 'di bawah', s: '<' },
    { t: 'lebih dari', s: '>' }, { t: 'melebihi', s: '>' }
  ];

  /* permainan seret-lepas (juga bisa ketuk-pilih lalu ketuk-kotak) */
  function sortGame(host, onDone) {
    const pool = h('div', { class: 'pool', 'aria-label': 'Kumpulan frasa' });
    const bins = {};
    const binsEl = h('div', { class: 'bins' }, M.OPS.map(o => {
      const b = h('div', { class: 'bin', 'data-op': o.v }, h('div', { class: 'sym' }, o.t));
      bins[o.v] = b;
      b.addEventListener('click', () => { if (sel) drop(sel, o.v); });
      return b;
    }));
    const info = h('p', { class: 'small muted center' }, '👆 Seret frasa ke simbol yang tepat (atau ketuk frasa, lalu ketuk simbolnya).');
    host.append(info, pool, binsEl);
    let sel = null, left = PHRASES.length, wrong = 0;
    M.shuffle(PHRASES).forEach(p => {
      const c = h('div', { class: 'chip-drag', role: 'button', tabindex: 0 }, p.t);
      c.__p = p;
      pool.appendChild(c);
      c.addEventListener('pointerdown', e => startDrag(e, c));
      c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(c); } });
    });
    function select(c) {
      if (c.classList.contains('placed')) return;
      if (sel) sel.classList.remove('sel');
      sel = sel === c ? null : c;
      if (sel) sel.classList.add('sel');
    }
    function startDrag(e, c) {
      if (c.classList.contains('placed')) return;
      e.preventDefault();
      const sx = e.clientX, sy = e.clientY;
      let ghost = null, over = null;
      const move = ev => {
        if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) {
          ghost = c.cloneNode(true); ghost.classList.add('ghost'); document.body.appendChild(ghost);
          c.style.opacity = .3;
        }
        if (!ghost) return;
        ghost.style.left = (ev.clientX - ghost.offsetWidth / 2) + 'px';
        ghost.style.top = (ev.clientY - ghost.offsetHeight / 2) + 'px';
        const t = document.elementFromPoint(ev.clientX, ev.clientY);
        const b = t && t.closest('.bin');
        if (over && over !== b) over.classList.remove('hover');
        over = b; if (b) b.classList.add('hover');
      };
      const up = () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        if (!ghost) { select(c); return; }
        ghost.remove(); c.style.opacity = '';
        if (over) { over.classList.remove('hover'); drop(c, over.dataset.op); }
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    }
    function drop(c, op) {
      const b = bins[op];
      if (c.__p.s === op) {
        c.classList.remove('sel'); c.classList.add('placed', 'ok');
        b.appendChild(c); sel = null; left--; M.buzz(true);
        if (!left) { M.confetti(); onDone(wrong); }
      } else {
        wrong++;
        b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong');
        M.buzz(false);
        M.toast(`❌ "${c.__p.t}" bukan ${M.opSym(op)}. Coba lagi!`);
      }
    }
  }

  M.screen({
    id: 'konsep', order: 30, icon: '📘', title: 'Konsep Dasar', desc: 'PtLDV, garis batas, uji titik',
    render(root, api) {
      root.appendChild(M.head('Level 3 · Memahami', 'Kenalan dengan SPtLDV 📘', 'Lima kartu konsep singkat, lengkap dengan grafik yang bisa kamu sentuh.'));
      const nr = M.nara(root, 'Baca kartunya satu per satu. Kalau ada kata berwarna ungu, <b>ketuk</b> untuk melihat artinya!', 'senang');

      const cards = [];
      // 1
      cards.push(M.card(1, 'Pertidaksamaan Linear Dua Variabel (PtLDV)',
        h('p', { html: 'Kalimat matematika dengan <b>dua variabel</b> (misalnya <i>x</i> dan <i>y</i>) yang pangkatnya <b>satu</b>, dihubungkan tanda <b>&lt;, ≤, &gt;,</b> atau <b>≥</b>.' }),
        h('div', { class: 'formula', html: '2<i>x</i> + <i>y</i> ≤ 16' }),
        h('p', { class: 'small muted', html: 'Contoh: "etanol yang dipakai <b>tidak boleh lebih dari</b> 4 liter".' })));
      // 2
      cards.push(M.card(2, 'Bentuk Umum',
        h('div', { class: 'formula', html: '<i>ax</i> + <i>by</i> &lt; <i>c</i> &nbsp;·&nbsp; <i>ax</i> + <i>by</i> ≤ <i>c</i><br><i>ax</i> + <i>by</i> &gt; <i>c</i> &nbsp;·&nbsp; <i>ax</i> + <i>by</i> ≥ <i>c</i>' }),
        h('p', { class: 'small', html: '<i>a</i>, <i>b</i>, <i>c</i> bilangan real, dan <i>a</i>, <i>b</i> tidak keduanya nol.' })));
      // 3 – garis penuh / putus-putus
      const gl1 = h('div'), gl2 = h('div');
      cards.push(M.card(3, 'Garis Batas: Penuh atau Putus-putus?',
        h('p', { html: 'Ubah tanda pertidaksamaan menjadi "=" untuk mendapatkan <span class="term" data-term="garis batas">garis batas</span>.' }),
        h('div', { class: 'line-demo' },
          h('div', null, gl1, h('div', { html: '≤ atau ≥<br>━━ <b>garis penuh</b>' }), h('div', { class: 'small muted' }, 'titik di garis ikut memenuhi')),
          h('div', null, gl2, h('div', { html: '&lt; atau &gt;<br>╍╍ <b>putus-putus</b>' }), h('div', { class: 'small muted' }, 'titik di garis tidak memenuhi')))));
      // 4 – uji titik (interaktif)
      const gw = h('div', { class: 'graph-wrap' });
      const live = h('div', { class: 'calc' });
      cards.push(M.card(4, 'Uji Titik untuk Menentukan Daerah',
        h('p', { html: '<b>Pilih satu titik</b> yang tidak terletak pada garis, lalu substitusikan. Jika <b>benar</b>, daerah tempat titik itu berada adalah daerah yang memenuhi. Jika <b>salah</b>, ambil daerah di seberangnya.' }),
        h('p', { class: 'small', html: '👆 <b>Seret titik oranye</b> dan perhatikan hasilnya untuk <span class="math"><i>x</i> + <i>y</i> ≤ 4</span>.' }),
        gw, live));
      // 5 – sistem & DP
      const gw5 = h('div', { class: 'graph-wrap' });
      const b5 = h('button', { class: 'btn btn-accent btn-block' }, '▶️ Tampilkan irisannya');
      cards.push(M.card(5, 'Sistem & Daerah Penyelesaian',
        h('p', { html: '<b>Sistem</b> PtLDV = gabungan dua pertidaksamaan atau lebih. <span class="term" data-term="daerah penyelesaian">Daerah penyelesaian</span> (DP) adalah daerah yang memenuhi <b>SEMUA</b> pertidaksamaan, yaitu <b>irisan</b> dari semua arsiran.' }),
        gw5, b5));

      cards.forEach((c, i) => { if (i) c.classList.add('hidden'); root.appendChild(c); });
      const nextBtn = h('button', { class: 'btn btn-primary btn-block' }, 'Kartu berikutnya ↓');
      root.appendChild(nextBtn);
      let shown = 1;
      nextBtn.onclick = () => {
        if (shown < cards.length) { M.reveal(cards[shown]); shown++; if (shown === 4) initTest(); if (shown === 5) initSys(); }
        if (shown >= cards.length) { nextBtn.remove(); M.reveal(game); nr.say('Sekarang uji pemahamanmu dengan <b>Permainan Simbol</b>! 🎮', 'senang'); }
      };

      // mini grafik kartu 3
      const mini = (host, dashed) => {
        const g = new M.Graph(host, { xmin: -1, xmax: 5, ymin: -1, ymax: 5, label: 2, W: 200, pad: 18 });
        g.addLine('l', { a: 1, b: 1, c: 4, op: dashed ? '<' : '<=' }, { color: dashed ? '#D63384' : '#2F6FEB', label: false });
        g.shade('s', { a: 1, b: 1, c: 4, op: '<=' }, { color: dashed ? '#D63384' : '#2F6FEB', animate: false });
        g.point(2, 2, { color: dashed ? '#D93848' : '#16A34A', label: false });
      };
      mini(gl1, false); mini(gl2, true);

      function initTest() {
        if (gw.childNodes.length) return;
        const k = { a: 1, b: 1, c: 4, op: '<=' };
        const g = new M.Graph(gw, { xmin: -1, xmax: 8, ymin: -1, ymax: 7, label: 1 });
        g.addLine('l', k, { color: '#2F6FEB' });
        let shadedSide = null;
        const upd = (x, y) => {
          const v = x + y, ok = M.sat(k, x, y);
          live.className = 'calc ' + (ok ? 'ok' : 'bad');
          live.innerHTML = `Titik (${x}, ${y}): ${x} + ${y} = ${v} ${ok ? '≤' : '&gt;'} 4 → ${ok ? '✅ <b>memenuhi</b>' : '❌ <b>tidak memenuhi</b>'}`;
          const side = ok ? 'in' : 'out';
          if (v !== 4 && side !== shadedSide) {
            shadedSide = side;
            g.shade('s', ok ? k : { a: 1, b: 1, c: 4, op: '>' }, { color: ok ? '#16A34A' : '#D93848', solid: true, dur: 500 });
          }
        };
        g.point(1, 1, { draggable: true, color: '#F0643A', ping: true, onMove: upd });
        upd(1, 1);
      }
      function initSys() {
        if (gw5.childNodes.length) return;
        const k1 = { a: 1, b: 1, c: 6, op: '<=' }, k2 = { a: 2, b: 1, c: 8, op: '<=' };
        const g = new M.Graph(gw5, { xmin: -1, xmax: 9, ymin: -1, ymax: 9, label: 2 });
        gw5.appendChild(h('div', { class: 'legend' },
          h('span', null, h('i', { class: 'sw', style: { background: '#2F6FEB' } }), 'x + y ≤ 6'),
          h('span', null, h('i', { class: 'sw', style: { background: '#D63384' } }), '2x + y ≤ 8'),
          h('span', null, h('i', { class: 'sw', style: { background: '#16A34A' } }), 'DP (dengan x ≥ 0, y ≥ 0)')));
        b5.onclick = async () => {
          b5.disabled = true;
          g.clearShades(); g.clearDP();
          g.addLine('a', k1, { color: '#2F6FEB' }); await M.sleep(900);
          g.shade('a', k1, { color: '#2F6FEB' }); await M.sleep(900);
          g.addLine('b', k2, { color: '#D63384' }); await M.sleep(900);
          g.shade('b', k2, { color: '#D63384', dir: 1 }); await M.sleep(900);
          g.highlightAxes(); g.fadeShades(.3);
          g.dp([k1, k2].concat(M.NONNEG));
          M.vertices([k1, k2].concat(M.NONNEG)).forEach((p, i) => setTimeout(() => g.point(p[0], p[1], { color: '#16A34A' }), 300 + i * 250));
          b5.textContent = '↺ Putar ulang'; b5.disabled = false;
          nr.say('Lihat! Daerah <b style="color:#16A34A">hijau</b> adalah irisan kedua arsiran, ditambah syarat <i>x</i> ≥ 0 dan <i>y</i> ≥ 0. Itulah <b>daerah penyelesaian</b>.', 'bangga');
        };
      }

      // ---------- permainan ----------
      const gameHost = h('div');
      const game = M.card('🎮', 'Permainan Simbol: Kata → Tanda', gameHost);
      game.classList.add('hidden');
      root.appendChild(game);
      sortGame(gameHost, wrong => {
        nr.say(wrong === 0 ? 'Sempurna, tanpa salah sedikit pun! 🏆' : `Selesai! Kamu sempat salah ${wrong} kali, tapi berhasil membetulkannya. 💪`, 'bangga', 'ok');
        if (wrong <= 1) M.badge('simbol', '🔣', 'Jago Simbol');
        api.data.game = { wrong }; api.save();
        api.done();
      });
      if (api.isDone()) {
        cards.forEach(c => c.classList.remove('hidden'));
        nextBtn.remove(); game.classList.remove('hidden');
        initTest(); initSys();
      }
    }
  });
})(window.MPI);
