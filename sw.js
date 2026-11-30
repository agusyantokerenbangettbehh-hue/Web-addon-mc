self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));

async function check() {
  const c = await caches.open('ah-data'), r = await c.match('/__dl');
  if (!r) return;
  const dl = await r.json(), keys = Object.keys(dl);
  const ids = keys.filter(k => !k.startsWith('gh:')).slice(0, 50), gh = keys.filter(k => k.startsWith('gh:')).slice(0, 10).map(k => k.slice(3));
  if (!ids.length && !gh.length) return;
  const res = await fetch('/api/updates?ids=' + ids.join(',') + '&gh=' + gh.join(','));
  if (!res.ok) return;
  const j = await res.json();
  for (const u of j.items || []) {
    const e = dl[u.id];
    if (e && new Date(u.fileDate) > e.t && u.fileId !== e.s) {
      e.s = u.fileId; e.u = { f: u.fileName, d: u.fileDate };
      await self.registration.showNotification(e.n + ' diperbarui', {
        body: 'File baru: ' + u.fileName, icon: e.l || undefined, tag: 'addon-' + u.id, data: { url: '/' }
      });
    }
  }
  await c.put('/__dl', new Response(JSON.stringify(dl)));
}

self.addEventListener('periodicsync', e => { if (e.tag === 'check-updates') e.waitUntil(check()); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window' }).then(l => l.length ? l[0].focus() : clients.openWindow('/')));
});
