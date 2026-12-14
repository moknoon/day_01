self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open('v1').then(async c => {
    try { const r = await fetch(e.request); c.put(e.request, r.clone()).catch(() => {}); return r; }
    catch (err) { return (await c.match(e.request)) || Response.error(); }
  }));
});
