const CACHE_NAME = 'tanzilat-notes-v2';

// استراتيجية: ابحث في الذاكرة أولاً، وإذا لم تجد، حمل من الإنترنت وخزنها
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request).then(fetchResponse => {
                return caches.open(CACHE_NAME).then(cache => {
                    // تخزين نسخة من الملفات والصور التي يتم فتحها
                    if (event.request.url.includes('images/') || event.request.url.includes('fonts/')) {
                        cache.put(event.request, fetchResponse.clone());
                    }
                    return fetchResponse;
                });
            });
        })
    );
});