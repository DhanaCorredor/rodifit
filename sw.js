// Offline: guarda en caché todo lo que se carga (útil en gimnasios con mala cobertura)
const C = 'rodifit-v54';
importScripts('js/data.js');
const used = new Set([...Object.values(DAYS).flatMap(d => d.e), ...Object.values(ALT).flat()].filter(id => PH[id]));
const CORE = ['./', 'index.html', 'css/styles.css?v=54', 'js/data.js?v=54', 'js/app.js?v=54', 'manifest.json', 'assets/icons/icon-192.png', 'assets/logo.svg',
  ...[...new Set([...used].map(id => PH[id]))].flatMap(n => [0, 1].map(f => IMG + n + '/' + f + '.jpg'))];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== C).map(n => caches.delete(n))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(C).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request)));
});
