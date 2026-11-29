// La PWA di Nòus è stata dismessa (Nòus ora è un'app Android). Chi l'aveva installata ha ancora il
// vecchio service worker: il browser ricontrolla /sw.js (Cache-Control: no-cache in _headers),
// trova questo, lo installa e lui svuota le cache, si disinstalla e ricarica le pagine aperte,
// che così mostrano il rimando all'app. Le idee salvate nella PWA restano nell'IndexedDB del browser.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) await caches.delete(key);
      await self.registration.unregister();
      for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url);
    })(),
  );
});
