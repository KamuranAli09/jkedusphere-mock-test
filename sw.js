/* JKEdusphere service worker: makes the site installable.
   It does NOT cache anything, so tests and results are always live. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* pass-through: the browser handles every request normally */ });
