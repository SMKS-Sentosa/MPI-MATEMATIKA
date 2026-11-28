/* Service worker: membuat materi tetap bisa dibuka tanpa internet
   setelah dibuka sekali. Naikkan VERSION setiap kali file diperbarui. */
const VERSION = 'mpi-sptldv-v11';
const ASSETS = [
  './', './index.html', './guru.html', './manifest.webmanifest',
  './css/style.css',
  './js/ui.js', './js/extras.js', './js/graph.js', './js/data.js', './js/app.js', './js/quiz.js', './js/soal.js', './js/soal-lain.js', './js/lab.js', './js/guru.js',
  './js/screens/beranda.js', './js/screens/kesiapan.js', './js/screens/pemantik.js', './js/screens/konsep.js',
  './js/screens/model.js', './js/screens/lab.js', './js/screens/tafsir.js', './js/screens/lkpd.js', './js/screens/evaluasi.js', './js/screens/refleksi.js',
  './icons/logo.png', './icons/logo-96.png', './icons/icon-192.png', './icons/icon-512.png'
];

self.addEventListener('install', e => {
  // cache: 'reload' agar tidak mengambil salinan lama dari cache HTTP browser
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !isFont) return;
  // file aplikasi: utamakan jaringan agar pembaruan langsung tampil,
  // pakai cache hanya saat offline. Font: utamakan cache.
  e.respondWith(caches.open(VERSION).then(async cache => {
    if (isFont) {
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    }
    try {
      const res = await fetch(req, { cache: 'no-cache' });
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  }));
});
