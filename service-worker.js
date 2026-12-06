
const CACHE_NAME = 'astre-2026-v2';

self.addEventListener('install', function(event) {
  self.skipWaiting();
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    (async function() {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter(function(key) {
            return key.startsWith('astre-');
          })
          .map(function(key) {
            return caches.delete(key);
          })
      );

      await self.clients.claim();
    })()
  );
});
