/* Cache offline: jaringan dulu, cache bila offline. Hanya file situs sendiri. */
const N='hlh-v19',F=['./','index.html','style.css','letter-year.css','script.js','music-plus.js','config.js','letter-year.js','history.js','history.css','welcome.css','saran-kirim.js','music-shared.js','music-studio.js','music-search.js','music-library.js','music-extra.js','music-studio.css','music-offline.js','music-list.js','music-v3.js','music-collection.js','music-playlists.js','hero-photo.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(x=>{if(x.status===200){const c=x.clone();caches.open(N).then(k=>k.put(r,c))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||Response.error())))});
