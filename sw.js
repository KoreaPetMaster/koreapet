const CACHE_NAME = 'koreapet-pwa-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // 네트워크 우선 처리 (데이터 동기화 충돌 방지)
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
