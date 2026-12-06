/* Element offline support.
   - The page itself: network first (so updates show on the next visit), cached copy when offline.
   - Question bank and icons: cache first, refreshed in the background.
   - Day files (days/*.json): network first, cached copy when offline.
   Bump VERSION whenever index.html or questions.js changes. */
const VERSION = 'element-v17';
const CORE = ['./', 'index.html', 'questions.js?v=17', 'favicon.svg', 'apple-touch-icon.png', 'icon-512.png', 'site.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return; // fonts, analytics and Supabase go straight to the network
  if (url.pathname.includes('/days/')){
    e.respondWith(fetch(req).then(r => { if (r.ok){ const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); } return r; })
      .catch(() => caches.match(req).then(r => r || new Response('null', {status:404, headers:{'Content-Type':'application/json'}}))));
    return;
  }
  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html')){
    e.respondWith(fetch(req, {cache:'no-cache'}).then(r => { if (r.ok){ const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); } return r; })
      .catch(() => caches.match(req, {ignoreSearch:true}).then(r => r || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(req, {ignoreSearch:req.mode === 'navigate'}).then(hit => {
    const net = fetch(req).then(r => { if (r.ok){ const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
