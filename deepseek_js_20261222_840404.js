const CACHE = 'calc-nothing-v1';
const ASSETS = ['index.html','manifest.json',
  'https://fonts.googleapis.com/css2?family=Doto:wght@400;700&display=swap'];
self.addEventListener('install', e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('fetch', e=>{
  e.respondWith(caches.match(e.request).then(r=> r || fetch(e.request)));
});