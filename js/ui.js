/* =========================================================
   UI helpers: elemen, penyimpanan, Kak Nara, toast, konfeti
   ========================================================= */
window.MPI = window.MPI || {};
(function (M) {
  'use strict';

  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const k of kids.flat(9)) {
      if (k == null || k === false) continue;
      e.appendChild(typeof k === 'string' || typeof k === 'number' ? document.createTextNode(String(k)) : k);
    }
    return e;
  }
  M.h = h;
  M.$ = (s, r = document) => r.querySelector(s);
  M.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- penyimpanan lokal (aman bila diblokir) ---------- */
  const KEY = 'mpi-sptldv-v1';
  M.store = {
    load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } },
    save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* abaikan */ } },
    clear() { try { localStorage.removeItem(KEY); } catch (e) { /* abaikan */ } }
  };

  M.reduce = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  M.buzz = ok => { try { navigator.vibrate && navigator.vibrate(ok ? 25 : [35, 45, 35]); } catch (e) { /* */ } };
  M.shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  M.num = v => {
    if (v == null) return NaN;
    const s = String(v).trim().replace(/\s/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
    return s === '' ? NaN : Number(s);
  };
  M.sleep = ms => new Promise(r => setTimeout(r, ms));

  /* ---------- Kak Nara ---------- */
  const EYES = {
    senang: '<path d="M44 63q5-6 10 0M66 63q5-6 10 0" stroke="#3A2626" stroke-width="3.2" fill="none" stroke-linecap="round"/>',
    bangga: '<path d="M44 63q5-6 10 0M66 63q5-6 10 0" stroke="#3A2626" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M95 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFC531"/><path d="M22 46l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#FFC531"/>',
    bingung: '<circle cx="49" cy="62" r="3.6" fill="#3A2626"/><path d="M66 63h10" stroke="#3A2626" stroke-width="3.2" stroke-linecap="round"/><path d="M64 54l12-3" stroke="#4A2C2A" stroke-width="2.6" stroke-linecap="round"/>',
    pikir: '<circle cx="51" cy="60" r="3.6" fill="#3A2626"/><circle cx="73" cy="60" r="3.6" fill="#3A2626"/><circle cx="98" cy="34" r="3" fill="#C9BFD9"/><circle cx="104" cy="25" r="4.5" fill="#C9BFD9"/>',
    kaget: '<circle cx="49" cy="62" r="5" fill="#fff" stroke="#3A2626" stroke-width="2.5"/><circle cx="71" cy="62" r="5" fill="#fff" stroke="#3A2626" stroke-width="2.5"/><circle cx="49" cy="62" r="2" fill="#3A2626"/><circle cx="71" cy="62" r="2" fill="#3A2626"/>',
    sedih: '<circle cx="49" cy="63" r="3.4" fill="#3A2626"/><circle cx="71" cy="63" r="3.4" fill="#3A2626"/><path d="M42 55l9 3M78 55l-9 3" stroke="#4A2C2A" stroke-width="2.4" stroke-linecap="round"/>'
  };
  const MOUTH = {
    senang: '<path d="M51 76q9 10 18 0z" fill="#8E3B3B"/><path d="M54 79q6 4 12 0" fill="#E77" />',
    bangga: '<path d="M48 74q12 14 24 0z" fill="#8E3B3B"/><path d="M52 78q8 5 16 0" fill="#E77"/>',
    bingung: '<path d="M52 79q4-4 8 0t8 0" stroke="#8E3B3B" stroke-width="3" fill="none" stroke-linecap="round"/>',
    pikir: '<path d="M55 79h10" stroke="#8E3B3B" stroke-width="3" stroke-linecap="round"/>',
    kaget: '<ellipse cx="60" cy="80" rx="5" ry="6" fill="#8E3B3B"/>',
    sedih: '<path d="M52 82q8-7 16 0" stroke="#8E3B3B" stroke-width="3" fill="none" stroke-linecap="round"/>'
  };
  M.naraSVG = (mood = 'senang') => `<svg viewBox="0 0 120 120" aria-hidden="true">
    <circle cx="60" cy="66" r="52" fill="#FFE1D4"/>
    <path d="M18 120q2-26 42-28q40 2 42 28z" fill="#F0643A"/>
    <path d="M46 93l14 10 14-10" fill="#fff"/>
    <rect x="53" y="84" width="14" height="12" rx="5" fill="#EFB98E"/>
    <circle cx="60" cy="64" r="28" fill="#F7CBA4"/>
    <path d="M32 66q-2-32 28-34q30 2 28 34q-4-14-14-18q-12 9-30 7q-8 4-12 11z" fill="#4A2C2A"/>
    <path d="M30 66q-4 16 4 26M90 66q4 16-4 26" stroke="#4A2C2A" stroke-width="6" fill="none" stroke-linecap="round"/>
    <g fill="#fff" stroke="#E5D6C5" stroke-width="2"><rect x="38" y="24" width="44" height="13" rx="4"/><circle cx="45" cy="21" r="10"/><circle cx="60" cy="15" r="12"/><circle cx="75" cy="21" r="10"/></g>
    <rect x="38" y="30" width="44" height="7" fill="#fff"/>
    <ellipse cx="42" cy="73" rx="5" ry="3.2" fill="#F59A9A" opacity=".55"/><ellipse cx="78" cy="73" rx="5" ry="3.2" fill="#F59A9A" opacity=".55"/>
    ${EYES[mood] || EYES.senang}${MOUTH[mood] || MOUTH.senang}
  </svg>`;

  /**
   * Kotak pemandu Kak Nara.
   * nara(container, html, mood) -> { say(html, mood, tone) }
   */
  M.nara = function (container, html, mood, opt = {}) {
    const av = h('div', { class: 'nara-av', html: M.naraSVG(mood) });
    const txt = h('div', { class: 'txt', html });
    const name = h('div', { class: 'name' }, 'Kak Nara');
    const bubble = h('div', { class: 'bubble', 'aria-live': 'polite' }, name, txt);
    if (M.speak) {
      const sb = h('button', { class: 'speak-btn', title: 'Dengarkan', 'aria-label': 'Dengarkan Kak Nara' }, '🔊');
      sb.addEventListener('click', () => M.speak(txt.textContent, sb));
      name.appendChild(sb);
    }
    const box = h('div', { class: 'nara' + (opt.small ? ' sm' : '') }, av, bubble);
    container.appendChild(box);
    const api = {
      el: box,
      say(html2, mood2, tone) {
        av.innerHTML = M.naraSVG(mood2 || 'senang');
        av.classList.remove('pop'); void av.offsetWidth; av.classList.add('pop');
        bubble.classList.remove('ok', 'bad');
        if (tone) bubble.classList.add(tone);
        txt.innerHTML = html2;
        txt.style.animation = 'none'; void txt.offsetWidth; txt.style.animation = '';
        if (M.glossify) M.glossify(txt);
        if (M.autoSpeak && M.speak) M.speak(txt.textContent);
      }
    };
    if (M.glossify) M.glossify(txt);
    return api;
  };

  /* ---------- toast & lencana ---------- */
  M.toast = function (html, opt = {}) {
    const host = document.getElementById('toast');
    if (!host) return;
    const t = h('div', { class: 'toast' + (opt.badge ? ' badge' : ''), html });
    host.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, opt.ms || 2600);
  };

  /* ---------- konfeti ---------- */
  M.confetti = function (n = 120) {
    if (M.reduce()) return;
    let c = document.getElementById('confetti');
    if (!c) { c = h('canvas', { id: 'confetti' }); document.body.appendChild(c); }
    const ctx = c.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    c.width = innerWidth * dpr; c.height = innerHeight * dpr; ctx.scale(dpr, dpr);
    const cols = ['#F0643A', '#1FA89A', '#2F6FEB', '#D63384', '#FFC531', '#16A34A'];
    const ps = Array.from({ length: n }, () => ({
      x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight * .35,
      vx: (Math.random() - .5) * 12, vy: -Math.random() * 12 - 4, r: Math.random() * 6 + 4,
      c: cols[(Math.random() * cols.length) | 0], a: Math.random() * 6, va: (Math.random() - .5) * .3
    }));
    const t0 = performance.now();
    (function f(now) {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ps.forEach(p => {
        p.vy += .35; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.a += p.va;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c;
        ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore();
      });
      if (now - t0 < 2600) requestAnimationFrame(f); else ctx.clearRect(0, 0, innerWidth, innerHeight);
    })(t0);
  };

  /* ---------- feedback ---------- */
  M.feedback = function (host, ok, html) {
    let f = host.querySelector(':scope > .feedback');
    if (f) f.remove();
    f = h('div', { class: 'feedback ' + (ok === true ? 'ok' : ok === false ? 'bad' : 'info'), html });
    host.appendChild(f);
    if (ok === true || ok === false) M.buzz(ok);
    return f;
  };
  M.mark = (inp, ok) => {
    inp.classList.remove('ok', 'bad'); void inp.offsetWidth;
    inp.classList.add(ok ? 'ok' : 'bad');
  };

  /* ---------- kepala layar ---------- */
  M.head = (kicker, title, sub) => h('div', { class: 'scr-head' },
    h('span', { class: 'kicker' }, kicker), h('h2', { html: title }), sub ? h('p', { html: sub }) : null);

  /* ---------- kartu berurutan (membuka satu per satu) ---------- */
  M.card = (num, title, ...kids) => h('section', { class: 'card enter' },
    h('h3', null, num != null ? h('span', { class: 'num' }, num) : null, h('span', { html: title })), ...kids);
  M.lock = (card, locked) => { card.classList.toggle('locked', !!locked); };
  M.reveal = card => {
    card.classList.remove('locked', 'hidden');
    card.classList.remove('enter'); void card.offsetWidth; card.classList.add('enter');
    setTimeout(() => card.scrollIntoView({ behavior: M.reduce() ? 'auto' : 'smooth', block: 'start' }), 120);
  };
})(window.MPI);
