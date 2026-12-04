// Replaces the old Orbis service worker: drops its caches, unregisters itself and reloads open tabs (-> redirect page).
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // caches are per origin (shared with other sites on maltee.dev): only remove the old app's own
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith('orbis-')).map((k) => caches.delete(k)));
      await self.clients.claim();
      const tabs = await self.clients.matchAll({ type: 'window' });
      await self.registration.unregister();
      await Promise.all(tabs.map((c) => c.navigate(c.url).catch(() => {})));
    })(),
  );
});
