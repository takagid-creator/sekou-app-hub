// SANEI App Hub - Service Worker
// ・ネット優先：つながるときは常に最新を取りに行き、つながらないときだけ保存した版を使う
// ・HUB本体のファイルだけを扱い、各アプリへの通信には一切手を出さない
const CACHE = 'sanei-hub-v1';
const BASE = new URL('./', self.registration.scope);
const HUB_FILES = ['', 'index.html', 'apps.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png']
  .map(p => new URL(p, BASE).pathname);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(HUB_FILES)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('sanei-hub-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !HUB_FILES.includes(url.pathname)) return;   // 各アプリはそのまま通す

  e.respondWith(
    fetch(req, { cache: 'no-store' })
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(url.pathname, copy)); }
        return res;
      })
      .catch(() => caches.match(url.pathname))
  );
});
