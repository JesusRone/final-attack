const NAME = 'choque-24ac5a58ff';
const FILES = ["./","./assets/blast-TeANOsAU.webp","./assets/bundler-DxzfjLKg.js","./assets/caras-CVoOj6u7.webp","./assets/explosion-C2G6eSlN.webp","./assets/fireball-F0RNFChn.webp","./assets/flame-BIP8nSdv.webp","./assets/index-CnU6aHpN.css","./assets/index-D9F1H8uK.js","./assets/lugares-yW6Uh7Ii.webp","./assets/qrcode-DJw-22Yv.js","./assets/smoke-Ix6FvZyr.webp","./icono-180.png","./icono-192.png","./icono-32.png","./icono-512.png","./icono-mascara-512.png","./manifest.webmanifest"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('choque-') && n !== NAME).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.endsWith('/casa.json')) return;
  // The page itself is asked for first, so an update arrives; without network the kept one opens
  // With a bad signal it does not wait: after two seconds and a half the kept one opens
  if (e.request.mode === 'navigate' && !url.pathname.includes('/descargar/')) e.respondWith(caches.match('./').then((kept) => {
    const net = fetch(e.request);
    if (!kept) return net;
    net.catch(() => {});
    return Promise.race([net.then((r) => (r.ok ? r : kept)), new Promise((ok) => setTimeout(ok, 2500, kept))]).catch(() => kept);
  }));
  else e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
