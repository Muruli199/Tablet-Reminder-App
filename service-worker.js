const CACHE_NAME = 'tablet-reminder-v1';
const FILES = ['./index.html','./manifest.json'];

self.addEventListener('install', evt => {
  evt.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', evt => {
  evt.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k=>{ if(k!==CACHE_NAME) return caches.delete(k); }))));
  self.clients.claim();
});

self.addEventListener('fetch', evt => {
  if(evt.request.method !== 'GET') return;
  evt.respondWith(caches.match(evt.request).then(r => r || fetch(evt.request).then(res => { caches.open(CACHE_NAME).then(c=>c.put(evt.request,res.clone())); return res; })).catch(()=>caches.match('./index.html')));
});

// Optional: handle push (requires server push to trigger)
self.addEventListener('push', function(event) {
  let data = { title: 'Tablet Reminder', body: 'Time to take your medicine.' };
  try{ data = event.data.json(); }catch(e){}
  const options = { body: data.body, vibrate: [200,100,200], tag: 'tablet-reminder' };
  event.waitUntil(self.registration.showNotification(data.title, options));
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(clients.openWindow('./index.html'));
});