const CACHE_NAME = 'tanzilat-v1';
const ASSETS = [
  './',
  './index.html',
  './fonts/kfgqpc uthman taha hafs.ttf',
  // أضف هنا مسارات الصور المهمة أو اجعل السيرفس وركر يخزنها تلقائياً عند أول فتح
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});