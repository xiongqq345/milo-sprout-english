// Milo Sprout · offline app shell and a cache of fully fetched voice clips.
const ASSET_VERSION = 12;
const CACHE_NAME = `milo-sprout-v${ASSET_VERSION}`;
const SHELL_ASSETS = [
  './',
  './index.html',
  `./styles.css?v=${ASSET_VERSION}`,
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  `./js/app.js?v=${ASSET_VERSION}`,
  './js/icons.js',
  './js/audio.js',
  './js/curriculum.js',
  './js/curriculum_advanced.js',
  './js/textbook_episodes.js',
  './js/engine.js',
  './js/illustrations.js',
  './js/membership.js',
  './js/plaza_catalog.js',
  './js/storage.js',
  './js/translations_zh.js',
  `./audio/manifest.json?v=${ASSET_VERSION}`,
];
const scope = new URL(self.registration.scope);
const shellUrls = new Set(SHELL_ASSETS.map((path) => new URL(path, scope).href));
const home = new URL('./index.html', scope);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll([...shellUrls].map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys
        .filter((key) => key.startsWith('milo-sprout-') && key !== CACHE_NAME)
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

async function serveAudioRange(cached, range) {
  const blob = await cached.blob();
  const size = blob.size;
  const parts = /^bytes=(\d*)-(\d*)$/i.exec(range.trim());
  const headers = { 'Accept-Ranges': 'bytes', 'Content-Type': 'audio/mpeg' };
  const unsatisfiable = () => new Response(null, {
    status: 416,
    headers: { ...headers, 'Content-Range': `bytes */${size}`, 'Content-Length': '0' },
  });
  if (!size || !parts || (!parts[1] && !parts[2])) return unsatisfiable();
  let start;
  let end;
  if (!parts[1]) {
    const suffix = Number(parts[2]);
    if (suffix === 0) return unsatisfiable();
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = Number(parts[1]);
    end = parts[2] ? Math.min(Number(parts[2]), size - 1) : size - 1;
    if (start >= size || start > end) return unsatisfiable();
  }
  return new Response(blob.slice(start, end + 1, 'audio/mpeg'), {
    status: 206,
    headers: {
      ...headers, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1),
    },
  });
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const audio = url.pathname.endsWith('.mp3') && url.pathname.startsWith(`${scope.pathname}audio/`);
  const navigation = request.mode === 'navigate' &&
    (url.pathname === scope.pathname || url.pathname === home.pathname);
  if (!audio && !navigation && !shellUrls.has(url.href)) return;

  const task = (async () => {
    const cache = await caches.open(CACHE_NAME);
    const range = audio && request.headers.get('Range');
    const cacheKey = navigation ? home.href : url.href;
    const cached = await cache.match(cacheKey);
    if (cached && (!audio || cached.status === 200)) {
      return { response: range ? await serveAudioRange(cached, range) : cached };
    }

    // Safari can request only byte ranges. Cache a full short voice clip on
    // its first play, even if no preload reached it before the learner tapped.
    let networkRequest = request;
    if (range) {
      const headers = new Headers(request.headers);
      headers.delete('Range');
      networkRequest = new Request(request, { headers });
    }
    const response = await fetch(networkRequest);
    const write = response.status === 200 && !response.headers.has('Content-Range')
      ? cache.put(cacheKey, response.clone()).catch(() => {})
      : undefined;
    return { response: range && response.status === 200 ? await serveAudioRange(response, range) : response, write };
  })();
  event.respondWith(task.then(({ response }) => response, () => Response.error()));
  event.waitUntil(task.then(({ write }) => write).catch(() => {}));
});
