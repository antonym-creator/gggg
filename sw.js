const CACHE_NAME = 'meine-app-v1';
const urlsToCache = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './bild.png',
  './button.jpg',
  './zahlung.jpg',
  './zweiterButton.jpg',
  './zweitesBild.jpg',
  './dritterButton.jpg',
  './animation.mov',
  './icon.svg',
  './manifest.json'
];

// Installation des Service Workers
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        return cache.addAll(urlsToCache);
      })
  );
});

// Aktivierung des Service Workers
self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Fetch-Events abfangen (für Offline-Funktionalität)
self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        // Cache-Hit: Datei gefunden
        if (response) {
          return response;
        }
        // Fallback: Netzwerk-Request
        return fetch(event.request);
      }
    )
  );
});