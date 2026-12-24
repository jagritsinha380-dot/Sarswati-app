const CACHE_NAME = 'saraswati-edu-v22';
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll([
      './',
      './index.html',
      './manifest.json',
      './saraswati_icon.svg',
      './saraswati_icon.png',
      './saraswati_icon_192.png',
      './saraswati_icon_512.png',
      './saraswati_sg_logo.jpg',
      './saraswati_student_kit.jpg',
      './saraswati_founder_hero.jpg'
    ])).catch(() => {})
  );
  self.skipWaiting();
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
