// FloodSense PK service worker: makes the app installable and keeps working on a weak network.
//  - App files (HTML, JS, CSS, icons): cached, refreshed in the background.
//  - Voice notes: cached on first play, so the warning plays even offline.
//  - /api/*: always network first; the last good answer is used if offline.
//  - Big map data and tiles: left to the browser's normal cache.
const VERSION = 'fs-v2.0.0';
const SHELL = ['/', '/index.html', '/manifest.webmanifest', '/favicon.svg', '/icons/icon-192.png', '/icons/icon-512.png',
  '/voice/danger_ur.mp3', '/voice/warning_ur.mp3'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (url.pathname.startsWith('/api/')) {
    if (url.pathname.startsWith('/api/ask')) return;
    e.respondWith(fetch(req).then((r) => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
      return r;
    }).catch(() => caches.match(req).then((r) => r || new Response(JSON.stringify({ error: 'You are offline' }), { status: 503, headers: { 'Content-Type': 'application/json' } }))));
    return;
  }
  if (url.pathname.startsWith('/data/') || url.pathname.startsWith('/geo/')) return;

  // Pages: network first so a new version shows up, cache when offline.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('/index.html')));
    return;
  }
  // Static files + voice: cache first, then network (and remember it).
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => {
    if (r.ok && (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/voice/') || url.pathname.startsWith('/icons/'))) {
      const copy = r.clone(); caches.open(VERSION).then((c) => c.put(req, copy));
    }
    return r;
  })));
});
