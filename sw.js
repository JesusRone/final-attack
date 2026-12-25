const NAME = 'choque-85a09d3889';
const FILES = ["./","./assets/blast-TeANOsAU.webp","./assets/bundler-ChNH_J0n.js","./assets/caras-BSK2VKna.webp","./assets/explosion-C2G6eSlN.webp","./assets/fireball-F0RNFChn.webp","./assets/flame-BIP8nSdv.webp","./assets/index-DkMFqbjL.js","./assets/index-_Uc2ItPC.css","./assets/lugares-DkANyEvT.webp","./assets/qrcode-DJw-22Yv.js","./assets/smoke-Ix6FvZyr.webp","./icono-180.png","./icono-192.png","./icono-32.png","./icono-512.png","./icono-mascara-512.png","./manifest.webmanifest"];
// The version before this one stays: a page that was opening while the update arrived still finds its pieces
const mine = (q) => caches.open(NAME).then((c) => c.match(q));
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('choque-') && n !== NAME).slice(0, -1).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.endsWith('/casa.json')) return;
  // The page itself is asked for first, so an update arrives; without network the kept one opens
  // With a bad signal it does not wait: after two seconds and a half the kept one opens
  if (e.request.mode === 'navigate' && !url.pathname.includes('/descargar/')) e.respondWith(mine('./').then((kept) => {
    const net = fetch(e.request);
    if (!kept) return net;
    net.catch(() => {});
    return Promise.race([net.then((r) => (r.ok ? r : kept)), new Promise((ok) => setTimeout(ok, 2500, kept))]).catch(() => kept);
  }));
  else e.respondWith(mine(e.request).then((hit) => hit || caches.match(e.request)).then((hit) => hit || fetch(e.request)));
});
