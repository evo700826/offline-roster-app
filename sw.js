/* v0.5.291: online navigation checks network first; offline keeps cached app. */
const CACHE='roster-phone-v0.5.291';
const ASSETS=['./','./index.html','./manifest.webmanifest','./assets/css/app.css','./assets/js/qr.js','./assets/js/jsQR.js','./assets/js/excel-template.js','./assets/js/temp-change.js','./assets/js/zip-package.js','./assets/js/data-exchange.js','./assets/js/snapshot-validation.js','./assets/js/snapshot-import.js','./assets/js/xlsx-import.js','./assets/js/qr-receiver.js','./assets/js/qr-sender.js','./assets/js/email-transfer.js','./assets/js/history.js','./assets/js/storage.js','./assets/js/roster-data.js','./assets/js/holiday-skills-data.js','./assets/js/people-skills.js','./assets/js/proposal-manager.js','./assets/js/cell-editor.js','./assets/js/app-bootstrap.js','./assets/js/schedule-view.js','./assets/js/app.js','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('roster-phone-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request;if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 if(request.mode==='navigate'){
  event.respondWith(fetch(request,{cache:'no-store'}).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put('./index.html',copy)));}return response;}).catch(()=>caches.match('./index.html')));
  return;
 }
 event.respondWith(fetch(request,{cache:'no-cache'}).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(request,copy)));}return response;}).catch(()=>caches.match(request)));
});
