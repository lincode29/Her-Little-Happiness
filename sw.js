/* Cache offline: jaringan dulu, cache bila offline. Hanya file situs sendiri. */
const N='hlh-v40',F=['./','index.html','style.css','letter-year.css','script.js','music-plus.js','config.js','letter-year.js','history.js','history.css','welcome.css','saran-kirim.js','music-shared.js','music-studio.js','music-search.js','music-library.js','music-extra.js','music-studio.css','music-offline.js','music-list.js','music-v3.js','music-collection.js','music-playlists.js','hero-photo.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
/* Hapus cache versi lama: tanpa ini, saat offline bisa terpakai berkas lama. */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hlh-')&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const saved=()=>caches.open(N).then(c=>c.match(r,{ignoreSearch:true}));
const net=fetch(r).then(x=>{if(x.status===200){const c=x.clone();caches.open(N).then(k=>k.put(r,c))}return x});
/* Sinyal lemah: setelah 3 detik pakai salinan tersimpan. */
e.respondWith(Promise.race([net,new Promise(ok=>setTimeout(()=>saved().then(x=>x&&ok(x)),3000))]).catch(()=>saved().then(x=>x||Response.error())))});
