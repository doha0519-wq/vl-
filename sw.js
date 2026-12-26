/* 페이지는 항상 인터넷에서 최신판을 받고, 연결이 끊겼을 때만 안내 화면을 보여줌 (페이지·이미지는 저장하지 않음) */
var C='vl-offline-1',OFF='/offline.html';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.add(new Request(OFF,{cache:'reload'}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('vl-offline-')===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){if(e.request.mode!=='navigate')return;e.respondWith(fetch(e.request).catch(function(){return caches.match(OFF).then(function(r){return r||Response.error()})}))});
