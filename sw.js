/* Offline-Cache: App-Dateien zuerst aus dem Cache, sonst Netz (und gleich mitspeichern). */
const CACHE = 'ilarias-zuhause-v103';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './css/01-base-layout.css',
  './css/02-header.css',
  './css/03-scanner.css',
  './css/04-todos-v1.css',
  './css/05-list-swipe.css',
  './css/06-room-picker.css',
  './css/07-stage-cabinet.css',
  './css/08-product-bar-placing.css',
  './css/09-list-views.css',
  './css/10-tabbar-ghost.css',
  './css/11-sheets.css',
  './css/12-scrollbars-components.css',
  './css/13-compact.css',
  './css/14-todos-style.css',
  './js/vector-library.js',
  './js/00-config-themes.js',
  './js/10-icons.js',
  './js/20-state.js',
  './js/30-ui-state.js',
  './js/40-view-overview.js',
  './js/41-view-room-nav.js',
  './js/42-view-list.js',
  './js/50-view-recipes.js',
  './js/60-view-todos.js',
  './js/70-actions.js',
  './js/80-dragdrop.js',
  './js/81-labels-deko.js',
  './js/82-swipe-overview.js',
  './js/90-fab.js',
  './js/91-voice.js',
  './js/92-scanner.js',
  './js/A0-sheet.js',
  './js/A1-catalog.js',
  './js/A2-sheets.js',
  './js/B0-events.js',
  './js/B1-boot.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res && (res.ok || res.type === 'opaque')) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
