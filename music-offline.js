/* Unduhan Musik Publik: berkas di IndexedDB, terpisah dari data lagu publik. */
(()=>{
const DB=new Promise((ok,no)=>{const r=indexedDB.open('hlh_offline',1);r.onupgradeneeded=()=>{r.result.createObjectStore('files');r.result.createObjectStore('meta')};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=(s,m,f)=>DB.then(db=>new Promise((ok,no)=>{const t=db.transaction(s,m),q=f(t.objectStore(s));t.oncomplete=()=>ok(q.result);t.onabort=()=>no(t.error)}));
const have=new Set,busy={},bad=new Set;let last;
const emit=()=>document.dispatchEvent(new Event('hlh:offline'));
const toast=t=>{const d=document.createElement('div');d.className='hlh-toast';d.setAttribute('role','status');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),4000)};
const check=b=>new Promise((ok,no)=>{const a=new Audio(),u=URL.createObjectURL(b),end=f=>{URL.revokeObjectURL(u);f(new Error('Berkas audio rusak atau tidak didukung.'))};a.onloadedmetadata=()=>end(ok);a.onerror=()=>end(no);a.src=u});
async function download(id,src,name){
 if(id in busy)return;busy[id]=0;bad.delete(id);emit();
 try{let b=await tx('files','readonly',o=>o.get(id));
  if(!b){const r=await fetch(src,{cache:'no-store'});if(!r.ok)throw new Error('Berkas tidak tersedia ('+r.status+').');
   const type=r.headers.get('content-type')||'';if(/text|html|json/.test(type))throw new Error('Sumbernya bukan berkas audio.');
   const total=+r.headers.get('content-length')||0,rd=r.body.getReader(),parts=[];let n=0;
   for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);n+=value.length;const p=total?Math.floor(n/total*10)*10:0;if(p!==busy[id]){busy[id]=p;emit()}}
   if(!n||n<total)throw new Error('Unduhan tidak lengkap.');
   b=new Blob(parts,{type});await check(b);await tx('files','readwrite',o=>o.put(b,id));navigator.storage?.persist?.()}
  have.add(id);const a=document.createElement('a'),u=URL.createObjectURL(b);a.href=u;a.download=name.replace(/[\\/:*?"<>|]+/g,'_');document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);
  toast('Tersimpan untuk offline ♡ Berkas dikirim ke Unduhan.')}
 catch(e){bad.add(id);toast('Unduhan gagal: '+(e.name==='QuotaExceededError'?'penyimpanan perangkat penuh.':e.name==='TypeError'?'koneksi terputus atau sumber tidak bisa diakses.':e.message))}
 finally{delete busy[id];emit()}}
window.HLHoff={download,toast,has:id=>have.has(id),
 status:id=>id in busy?'Mengunduh '+busy[id]+'%':have.has(id)?'✓ Tersimpan offline':bad.has(id)?'Unduhan gagal':'',
 async url(id){const b=await tx('files','readonly',o=>o.get(id)).catch(()=>null);if(!b){have.delete(id);emit();return null}URL.revokeObjectURL(last);return last=URL.createObjectURL(b)},
 async remove(id){await tx('files','readwrite',o=>o.delete(id));have.delete(id);emit();toast('Unduhan dihapus. Lagunya tetap ada di Musik Publik.')},
 save:v=>tx('meta','readwrite',o=>o.put(v,'public')).catch(()=>{}),load:()=>tx('meta','readonly',o=>o.get('public'))};
tx('files','readonly',o=>o.getAllKeys()).then(k=>{k.forEach(x=>have.add(x));emit()}).catch(()=>{});
})();
