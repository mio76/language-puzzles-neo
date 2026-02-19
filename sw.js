// sw.js
const CACHE_NAME = 'language-puzzles-neo-cache-v1';

const urlsToCache = [
  '/language-puzzles-neo/',
  '/language-puzzles-neo/index.html',
  '/language-puzzles-neo/english.html',
  '/language-puzzles-neo/french.html',
  '/language-puzzles-neo/german.html',
  '/language-puzzles-neo/polish.html',
  '/language-puzzles-neo/icon-192.png',
  '/language-puzzles-neo/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});