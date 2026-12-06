const CACHE = 'projeto80-app-v1';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));});
self.addEventListener('activate', event => {event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('projeto80-app-') && k !== CACHE).map(k => caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch', event => {if (event.request.method !== 'GET') return;
 const url = new URL(event.request.url); if (url.origin !== self.location.origin) return;
 event.respondWith(caches.match(event.request).then(hit => hit || fetch(event.request).then(resp => {
  if (resp.ok) {let clone=resp.clone(); caches.open(CACHE).then(cache=>cache.put(event.request,clone));}
  return resp;
 }).catch(()=>caches.match('./index.html'))));
});
