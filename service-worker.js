/* POS TOKO service worker: cache cangkang aplikasi agar terbuka instan & tetap tampil saat offline.
   Panggilan API (POST ke Apps Script) TIDAK pernah dicache. Naikkan VERSI setiap kali file aplikasi diperbarui. */
const VERSI = 'pos-v13';
const SHELL = ['./', 'index.html', 'style.css?v=13', 'app.js?v=13', 'config.js', 'manifest.json',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon.svg', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf('pos-') == 0 && k != VERSI).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;                                               // API (POST) langsung ke jaringan
  if (/(^|\.)(script\.google\.com|googleusercontent\.com)$/.test(u.hostname)) return;
  if (r.mode === 'navigate') {                                                  // halaman: jaringan dulu, cadangan dari cache
    e.respondWith(fetch(r).then(x => { const cp = x.clone(); caches.open(VERSI).then(c => c.put('index.html', cp)); return x; })
      .catch(() => caches.match('index.html')));
    return;
  }
  if (u.origin === location.origin && u.pathname.endsWith('config.js')) {       // URL API selalu terbaru
    e.respondWith(fetch(r).then(x => { const cp = x.clone(); caches.open(VERSI).then(c => c.put(r, cp)); return x; }).catch(() => caches.match(r)));
    return;
  }
  e.respondWith(caches.open(VERSI).then(async c => {                           // aset & font: tampil dari cache, diperbarui di belakang layar
    const hit = await c.match(r);
    const net = fetch(r).then(x => { if (x.ok || x.type === 'opaque') c.put(r, x.clone()); return x; }).catch(() => hit);
    return hit || net;
  }));
});

/* Notifikasi: buka / fokuskan aplikasi saat notifikasi diketuk. Handler 'push' siap dipakai bila nanti ada server push (FCM / Cloudflare Worker). */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    const c = cs.find(x => 'focus' in x); return c ? c.focus() : self.clients.openWindow('./');
  }));
});
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'POS TOKO', { body: d.body || '', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: d.tag }));
});
