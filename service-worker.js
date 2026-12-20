const CACHE_NAME = 'karak-ghori-customer-v11';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './styles.css',
  './workflow.css',
  './menu-data.js',
  './menu-image-data.js',
  './catalog.js',
  './i18n.js',
  './order.js',
  './staff-orders.js',
  './cloud-config.js',
  './cloud-orders.js',
  './renderer-app.js',
  './brand-reveal.js',
  './renderer.js',
  './pwa.js',
  './privacy-policy.html',
  './terms-conditions.html',
  './assets/karak-ghori-app-192.png',
  './assets/karak-ghori-app-512.png',
  './assets/karak-ghori-app-180.png',
  './assets/karak-ghori-logo.png',
  './assets/karak-ghori-mark.png',
  './assets/karak-ghori-watermark.png',
  './assets/karak-ghori-emblem-cropped.png',
  './assets/restaurant-media/ramadan-samosa-ksa-hero.webp',
  './assets/restaurant-media/ramadan-samosa-ksa-mobile.webp',
  './assets/restaurant-media/snack-pack-promo-web.mp4',
];
const MAX_CACHED_IMAGES = 24;
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const IMAGE_PATH = /\.(?:avif|gif|jpe?g|png|svg|webp)$/i;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key.startsWith('karak-ghori-customer-') && key !== CACHE_NAME)
      .map((key) => caches.delete(key)),
  )));
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  event.respondWith(fetch(request).then((response) => {
    if (!response.ok) return response;

    const isImage = request.destination === 'image' && IMAGE_PATH.test(url.pathname);
    if (isImage && Number(response.headers.get('content-length')) > MAX_IMAGE_BYTES) return response;
    if (!isImage && !['document', 'script', 'style', 'font'].includes(request.destination)) return response;

    const copy = response.clone();
    event.waitUntil(caches.open(CACHE_NAME).then(async (cache) => {
      await cache.put(request, copy);
      if (isImage) {
        const images = (await cache.keys()).filter((entry) => IMAGE_PATH.test(new URL(entry.url).pathname));
        for (const oldest of images.slice(0, Math.max(0, images.length - MAX_CACHED_IMAGES))) {
          await cache.delete(oldest);
        }
      }
    }));
    return response;
  }).catch(async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    if (request.mode === 'navigate') return cache.match('./index.html');
    throw new Error(`Karak Ghori resource is unavailable offline: ${url.pathname}`);
  }));
});
