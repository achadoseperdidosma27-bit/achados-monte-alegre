// Service worker mínimo: só permite "Instalar" o app. Não guarda nada em cache,
// então os dados sempre vêm atualizados da planilha.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { e.respondWith(fetch(e.request)); });
