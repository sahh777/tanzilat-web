const CACHE_NAME = 'tanzilat-notes-v2';

// القائمة التي سيتم تحميلها مسبقاً فور تثبيت الخدمة لضمان عمل الهيكل الأساسي
const PRE_CACHE = [
    './',
    './index.html',
    './manifest.json'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(PRE_CACHE))
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            // إذا كان الملف موجوداً في الذاكرة، استخرجه
            return response || fetch(event.request).then(fetchResponse => {
                return caches.open(CACHE_NAME).then(cache => {
                    // تخزين نسخة من الصور، الخطوط، والمانيفست عند أول فتح
                    if (
                        event.request.url.includes('images/') || 
                        event.request.url.includes('fonts/') || 
                        event.request.url.includes('manifest.json')
                    ) {
                        cache.put(event.request, fetchResponse.clone());
                    }
                    return fetchResponse;
                });
            });
        })
    );
});