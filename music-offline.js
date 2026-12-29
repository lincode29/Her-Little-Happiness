/* Satu Download Manager untuk seluruh situs. Berkas di IndexedDB hlh_offline. */
(()=>{
const P=window.HLHM,$=s=>document.querySelector(s);
const DB=new Promise((ok,no)=>{const r=indexedDB.open('hlh_offline',1);r.onupgradeneeded=()=>{r.result.createObjectStore('files');r.result.createObjectStore('meta')};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=(s,m,f)=>DB.then(db=>new Promise((ok,no)=>{const t=db.transaction(s,m),q=f(t.objectStore(s));t.oncomplete=()=>ok(q.result);t.onabort=()=>no(t.error)}));
const have=new Set,busy={},note={},E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),mb=n=>(n/1048576).toFixed(1)+' MB';let last,sig;
const key=t=>t.sid||(t.id?'l'+t.id:'d'+t.audio),mine=t=>t.id&&!t.audio;
const emit=()=>document.dispatchEvent(new Event('hlh:offline'));
const toast=m=>{const d=document.createElement('div');d.className='hlh-toast';d.setAttribute('role','status');d.textContent=m;document.body.append(d);setTimeout(()=>d.remove(),4000)};
const allowed=t=>{const u=new URL(t.audio,location.href);return u.origin===location.origin||u.protocol==='blob:'||u.href.startsWith(window.HLH_SUPABASE.url+'/storage/')};
const check=b=>new Promise((ok,no)=>{const a=new Audio(),u=URL.createObjectURL(b),end=(f,v)=>{URL.revokeObjectURL(u);f(v)};a.onloadedmetadata=()=>end(ok,a.duration);a.onerror=()=>end(no,new Error('Berkas audio rusak atau formatnya tidak didukung.'));a.src=u});
const save=(b,t,src='')=>{const a=document.createElement('a'),u=URL.createObjectURL(b),ext=src.match(/\.(mp3|m4a|wav|ogg|flac|aac)(?=$|\?)/i)?.[0]||'.'+({'audio/wav':'wav','audio/mp4':'m4a','audio/ogg':'ogg'}[b.type]||'mp3');a.href=u;a.download=(t.judul+' - '+t.penyanyi).replace(/[\\/:*?"<>|]+/g,'_')+ext;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)};
const get=k=>tx('files','readonly',o=>o.get(k));
async function download(t){
 const k=key(t);if(busy[k])return;
 try{
  if(mine(t))return save(await P.file(t.id),t);
  let b=await get(k);if(b)return save(b,t,t.audio);
  const c=busy[k]={p:0,size:0,stop:new AbortController};delete note[k];emit();
  const r=await fetch(t.audio,{cache:'no-store',signal:c.stop.signal});if(!r.ok)throw new Error('Berkas tidak tersedia ('+r.status+').');
  const type=r.headers.get('content-type')||'';if(/text|html|json/.test(type))throw new Error('Sumbernya bukan berkas audio.');
  c.size=+r.headers.get('content-length')||0;const q=await navigator.storage?.estimate?.();
  if(q&&q.quota-q.usage<c.size*1.1)throw new DOMException('','QuotaExceededError');
  const rd=r.body.getReader(),parts=[];let n=0;
  for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);n+=value.length;const p=c.size?Math.floor(n/c.size*10)*10:0;if(p!==c.p){c.p=p;emit()}}
  if(!n||n<c.size)throw new Error('Unduhan tidak lengkap.');
  b=new Blob(parts,{type});const dur=await check(b);await tx('files','readwrite',o=>o.put(b,k));
  if((await get(k))?.size!==n)throw new Error('Berkas gagal disimpan.');
  const cover=t.cover?await fetch(t.cover).then(x=>x.ok?x.blob():null).catch(()=>null):null,album=(await load())?.s?.find(s=>s.id===t.sid)?.album||'';
  await tx('meta','readwrite',o=>o.put({k,title:t.judul,artist:t.penyanyi,album,cover,dur,type,size:n,at:Date.now(),status:'downloaded',track:{sid:t.sid,id:t.id,judul:t.judul,penyanyi:t.penyanyi,audio:t.audio,cover:t.cover}},'i:'+k));
  have.add(k);navigator.storage?.persist?.();save(b,t,t.audio);toast('Tersimpan untuk offline ♡')}
 catch(e){const x=e.name==='AbortError';note[k]=x?'cancelled':'failed';toast(x?'Download dibatalkan.':'Download gagal: '+(e.name==='QuotaExceededError'?'penyimpanan perangkat tidak cukup.':e.name==='TypeError'?'koneksi terputus atau sumber tidak mengizinkan.':e.message))}
 finally{delete busy[k];emit()}}
async function remove(k,why){await tx('files','readwrite',o=>o.delete(k));await tx('meta','readwrite',o=>o.delete('i:'+k));have.delete(k);if(why)note[k]='failed';emit();toast(why||'Salinan offline dihapus. Lagu aslinya tetap ada.')}
const load=()=>tx('meta','readonly',o=>o.get('public'));
const status=k=>busy[k]?'Downloading '+busy[k].p+'%':have.has(k)?'✓ Downloaded':note[k]?'Download '+note[k]:'';
window.HLHoff={key,toast,load,status,has:k=>have.has(k),save:v=>tx('meta','readwrite',o=>o.put(v,'public')).catch(()=>{}),
 broken:k=>remove(k,'Berkas offline rusak. Download ulang saat online.'),
 async url(k){const b=await get(k).catch(()=>null);if(!b){have.delete(k);emit();return null}URL.revokeObjectURL(last);return last=URL.createObjectURL(b)}};

/* Tombol Download di dalam menu ⋮ mana pun, diisi saat menu dibuka. */
const owner=new WeakMap,rows=()=>P.allRows?.()||[],now=()=>P.items()[P.pos().i];
function trackFor(li){if(li.id==='mActs')return now();if(owner.has(li))return owner.get(li);
 if(li.closest('#mList'))return P.items()[[...li.parentNode.children].indexOf(li)];
 const k=li.querySelector('[data-m][data-k]')?.dataset.k;if(k)return rows().find(r=>r.k===k)?.track;
 const id=li.querySelector('[data-plx]')?.dataset.plx||li.dataset.id;return rows().find(r=>(r.track.sid||r.track.id)==id)?.track}
function fill(el,t){el.querySelectorAll('[data-off]').forEach(x=>x.remove());if(!t)return;const k=key(t);
 const list=mine(t)?[['get','✓ Downloaded · Save file']]:busy[k]?[['stop',`✕ Cancel ${busy[k].p}%${busy[k].size?' of '+mb(busy[k].size):''}`]]:have.has(k)?[['get','✓ Downloaded · Save file'],['del','🗑 Delete offline copy']]:!t.audio||!allowed(t)?[['no','Download unavailable']]:[['get',note[k]?`⬇️ Download (${note[k]}, retry)`:'⬇️ Download']];
 for(const[a,label]of list){const b=document.createElement('button');b.type='button';b.className='btn ghost sm';b.dataset.off=a;b.textContent=label;b.onclick=e=>{e.stopPropagation();if(a==='get')download(t);if(a==='stop')busy[k]?.stop.abort();if(a==='del')remove(k);if(a==='no')toast('Sumber lagu ini tidak mengizinkan unduhan.')};el.append(b)}}
const open=d=>fill(d.querySelector(':scope>div'),trackFor(d.closest('li,.qrow,[data-row]')));
document.addEventListener('toggle',e=>{if(e.target.matches?.('details.mc-menu')&&e.target.open)open(e.target)},true);
const menuEl=()=>$('.ms-menu');
const mini=()=>{const m=menuEl();if(m&&!m.hidden&&m.querySelector('[data-a=shuf]')&&!m.querySelector('[data-off]'))fill(m,now())};
const dots=()=>'<details class="mc-menu"><summary aria-label="Menu lagu">⋮</summary><div></div></details>';
function extras(){for(const li of document.querySelectorAll('#mList .qrow:not([data-dl]),#mHist .qrow:not([data-dl])')){li.dataset.dl=1;if(!li.querySelector('.mc-menu'))li.insertAdjacentHTML('beforeend',dots())}
 for(const b of document.querySelectorAll('[data-a=rec]:not([data-dl])')){b.dataset.dl=1;const s=document.createElement('span');s.dataset.row=1;s.innerHTML=dots();owner.set(s,rows().find(r=>r.track.sid===b.dataset.id)?.track);b.after(s)}}
/* Daftar unduhan di Pustaka */
const card=document.createElement('div');card.className='card';card.id='mOff';const covers=[],cards=[card];
async function list(){const s=[...have].join();if(s===sig)return;sig=s;
 const meta=new Map((await tx('meta','readonly',o=>o.getAll())).filter(x=>x.k).map(x=>[x.k,x]));covers.splice(0).forEach(URL.revokeObjectURL);
 const l=[...have].map(k=>meta.get(k)||(r=>({k,title:r?.title||k,artist:r?.artist||'',track:r?.track}))(rows().find(r=>key(r.track)===k)));
 const html=`<h3>Downloaded</h3><p>${l.length} lagu · ${mb(l.reduce((n,x)=>n+(x.size||0),0))}</p><ul>${l.map(x=>{const c=x.cover?covers[covers.push(URL.createObjectURL(x.cover))-1]:'';return`<li class="ms-row">${c?`<img class="mc-cv" src="${c}" alt="">`:'<i class="mc-cv">🎵</i>'}<span><b>${E(x.title)}</b><small>${E(x.artist)}${x.dur?' · '+Math.floor(x.dur/60)+':'+String(Math.floor(x.dur%60)).padStart(2,'0'):''}${x.size?' · '+mb(x.size):''}</small></span><div class="mc-act"><button type="button" class="btn ghost sm" data-play aria-label="Putar">▶</button><details class="mc-menu"><summary aria-label="Menu lagu">⋮</summary><div><button type="button" class="btn ghost sm" data-nx>Putar berikutnya</button><button type="button" class="btn ghost sm" data-aq>Tambah ke antrean</button><button type="button" class="btn ghost sm" data-fv>Favorit</button>${x.track?.sid||x.track?.id?`<button type="button" class="btn ghost sm" data-plx="${E(x.track.sid||x.track.id)}">Tambah ke playlist</button>`:''}</div></details></div></li>`}).join('')}</ul>`;
 const items=l.filter(x=>x.track);for(const c of cards){c.innerHTML=html;c.querySelectorAll('li').forEach((li,i)=>{const t=l[i].track,q=n=>li.querySelector(n),fr=()=>rows().find(r=>key(r.track)===l[i].k);owner.set(li,t);
 const play=()=>t&&P.play('Downloaded',items.map(x=>x.track),items.findIndex(x=>x.k===l[i].k));li.onclick=e=>{if(!e.target.closest('button,details'))play()};q('[data-play]').onclick=play;
 q('[data-nx]').onclick=()=>t&&P.queue({...t},true);q('[data-aq]').onclick=()=>t&&P.queue({...t});q('[data-fv]').onclick=()=>fr()?.toggle?.();
 q('details').addEventListener('toggle',()=>{const r=fr();q('[data-fv]').hidden=!r?.toggle;q('[data-fv]').textContent=r?.fav?'Hapus dari favorit':'Tambah ke favorit'})})}}
document.addEventListener('hlh:offline',()=>{document.querySelectorAll('details.mc-menu[open]').forEach(open);const m=menuEl();if(m&&!m.hidden){m.querySelectorAll('[data-off]').forEach(x=>x.remove());mini()}list().catch(()=>{sig=null})});
addEventListener('load',()=>{$('#mLib')?.after(card);
 const pub=$('[data-pub]'),sw=document.createElement('div'),two=document.createElement('div');two.className='card';two.id='mOffPub';two.hidden=true;cards.push(two);sig=null;
 sw.className='mc-chips';sw.id='mPubView';sw.innerHTML='<button type="button" data-v="all" aria-pressed="true">Katalog</button><button type="button" data-v="dl" aria-pressed="false">Downloaded</button>';
 const show=v=>{two.hidden=v!=='dl';pub.hidden=v==='dl';for(const b of sw.children)b.setAttribute('aria-pressed',b.dataset.v===v)};
 sw.onclick=e=>{const b=e.target.closest('[data-v]');if(b)show(b.dataset.v)};pub.before(sw,two);if(!navigator.onLine)show('dl');addEventListener('offline',()=>show('dl'));let w;const run=()=>{if(!w)w=requestAnimationFrame(()=>{w=0;extras();mini()})};new MutationObserver(run).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});run();
 tx('files','readonly',o=>o.getAllKeys()).then(k=>{k.forEach(x=>have.add(x));emit()}).catch(()=>{})});
})();
