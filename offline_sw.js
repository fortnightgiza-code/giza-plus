// Opens the app without internet. With internet the newest files are always used, as before; the copy is only the fallback.
// Only the app's own files and fonts are kept here, never answers from the database.
const COPY = 'giza-plus-files';
const isAppFile = (url) => url.startsWith(self.registration.scope) || url.startsWith('https://fonts.gstatic.com/');

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !isAppFile(e.request.url)) return;
  e.respondWith((async () => {
    const copy = await caches.open(COPY);
    try {
      const fresh = await fetch(e.request);
      if (fresh.status === 200) e.waitUntil(copy.put(e.request, fresh.clone()).catch(() => {}));
      return fresh;
    } catch (offline) {
      const kept = await copy.match(e.request, { ignoreSearch: true, ignoreVary: true });
      if (kept) return kept;
      throw offline;
    }
  })());
});

self.addEventListener('message', (e) => e.waitUntil((async () => {
  const copy = await caches.open(COPY);
  for (const url of new Set(e.data)) {
    if (isAppFile(url) && !(await copy.match(url))) await copy.add(url).catch(() => {});
  }
})()));
