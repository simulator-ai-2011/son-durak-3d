// Son Durak 3D: telefona uygulama olarak kurulabilsin diye basit hizmet çalışanı.
// Hiçbir şeyi önbelleğe almaz; oyun her açılışta en yeni sürümüyle internetten gelir.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request)); });
