const CACHE_NAME = 'mpd-v16';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith('mpd-') && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Never intercept local live server API
  if (url.pathname.includes('/api/')) return;

  // Navigation / index.html: Network-First so new versions roll out cleanly, with offline cache fallback
  const isHtml =
    req.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('.html');

  if (isHtml) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Immutable versioned static assets (data shards, atlas PNGs, CSS, JS, favicon)
  const isStaticAsset =
    url.pathname.includes('/data/') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.svg') ||
    url.pathname.endsWith('.png') ||
    url.pathname.endsWith('.json');

  if (!isStaticAsset) return;

  // Explicit retry (?v=14&r=1): bypass cache, fetch fresh, and save under clean canonical URL
  const isRetry = url.searchParams.has('r');
  let canonicalUrl = req.url;
  if (isRetry) {
    const clean = new URL(req.url);
    clean.searchParams.delete('r');
    canonicalUrl = clean.toString();
  }

  if (isRetry) {
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(canonicalUrl, copy));
        }
        return res;
      })
    );
    return;
  }

  // Cache-First for permanent local storage
  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
