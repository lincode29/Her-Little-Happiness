/* Satu Download Manager untuk seluruh situs. Berkas di IndexedDB hlh_offline. */
(()=>{
const P=window.HLHM,$=s=>document.querySelector(s);
const DB=new Promise((ok,no)=>{const r=indexedDB.open('hlh_offline',1);r.onupgradeneeded=()=>{r.result.createObjectStore('files');r.result.createObjectStore('meta')};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=(s,m,f)=>DB.then(db=>new Promise((ok,no)=>{const t=db.transaction(s,m),q=f(t.objectStore(s));t.oncomplete=()=>ok(q.result);t.onabort=()=>no(t.error)}));
const blobs=new Map,have=new Set,busy={},note={},E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),mb=n=>(n/1048576).toFixed(1)+' MB';let last,sig;
const key=t=>t.sid||(t.id?'l'+t.id:'d'+t.audio),mine=t=>t.id&&!t.audio;
const emit=()=>document.dispatchEvent(new Event('hlh:offline'));
const toast=m=>{const d=document.createElement('div');d.className='hlh-toast';d.setAttribute('role','status');d.textContent=m;document.body.append(d);setTimeout(()=>d.remove(),4000)};
const allowed=t=>{const u=new URL(t.audio,location.href);return u.origin===location.origin||u.protocol==='blob:'||u.href.startsWith(window.HLH_SUPABASE.url+'/storage/')};
const check=b=>new Promise((ok,no)=>{const a=new Audio(),u=URL.createObjectURL(b),end=(f,v)=>{URL.revokeObjectURL(u);f(v)};a.onloadedmetadata=()=>end(ok,a.duration);a.onerror=()=>end(no,new Error('Berkas audio rusak atau formatnya tidak didukung.'));a.src=u});
/* Sampul: ditanam ke MP3 (ID3); format lain disertai berkas gambar. */
const u8=s=>Uint8Array.from(s,c=>c.charCodeAt(0)),ss=n=>[n>>21&127,n>>14&127,n>>7&127,n&127],be=n=>[n>>>24,n>>16&255,n>>8&255,n&255],syn=(d,p)=>d[p]<<21|d[p+1]<<14|d[p+2]<<7|d[p+3];
const txt=s=>{const a=new Uint8Array(3+s.length*2);a.set([1,255,254]);for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a[3+i*2]=c&255;a[4+i*2]=c>>8}return a};
async function tag(blob,info,img){
 const d=new Uint8Array(await blob.arrayBuffer()),has=d[0]===73&&d[1]===68&&d[2]===51;
 if(!has&&!(d[0]===255&&(d[1]&224)===224))return null;
 let ver=3,start=0;const keep=[],seen=new Set;
 if(has){ver=d[3];if(ver<3||ver>4||d[5])return null;start=10+syn(d,6);
  for(let p=10;p+10<=start&&d[p];){const n=ver===4?syn(d,p+4):(d[p+4]<<24|d[p+5]<<16|d[p+6]<<8|d[p+7])>>>0,f=String.fromCharCode(...d.subarray(p,p+4));if(p+10+n>start)return null;if(!(f==='APIC'&&img)){keep.push(d.slice(p,p+10+n));seen.add(f)}p+=10+n}}
 const frame=(f,body)=>keep.push(new Uint8Array([...u8(f),...(ver===4?ss:be)(body.length),0,0]),body);
 for(const[f,v]of[['TIT2',info.title],['TPE1',info.artist],['TALB',info.album]])if(v&&!seen.has(f))frame(f,txt(v));
 if(img){const pic=new Uint8Array(await img.arrayBuffer()),head=[0,...u8(img.type),0,3,0],body=new Uint8Array(head.length+pic.length);body.set(head);body.set(pic,head.length);frame('APIC',body)}
 return new Blob([new Uint8Array([73,68,51,ver,0,0,...ss(keep.reduce((n,x)=>n+x.length,0))]),...keep,d.subarray(start)],{type:'audio/mpeg'})}
const jpg=async img=>{if(/jpeg|png/.test(img.type))return img;const m=await createImageBitmap(img),c=Object.assign(document.createElement('canvas'),{width:m.width,height:m.height});c.getContext('2d').drawImage(m,0,0);return new Promise(ok=>c.toBlob(ok,'image/jpeg',.92))};
const image=u=>u?fetch(u).then(r=>r.ok?r.blob():null).then(b=>b?.type.startsWith('image/')?b:null).catch(()=>null):null;
const give=(b,name)=>{const a=document.createElement('a'),u=URL.createObjectURL(b);a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)};
const save=async(b,t,src='')=>{const m=await tx('meta','readonly',o=>o.get('i:'+key(t))).catch(()=>null),img=m?.cover||await image(t.cover),name=(t.judul+' - '+t.penyanyi).replace(/[\\/:*?"<>|]+/g,'_');
 const out=await tag(b,{title:t.judul,artist:t.penyanyi,album:m?.album},img?await jpg(img).catch(()=>null):null).catch(()=>null);
 give(out||b,name+(out?'.mp3':src.match(/\.(m4a|wav|ogg|flac|aac|mp3)(?=$|\?)/i)?.[0]||'.'+({'audio/wav':'wav','audio/mp4':'m4a','audio/ogg':'ogg'}[b.type]||'mp3')));
 if(!out&&img)give(img,name+' - cover.'+img.type.split('/')[1].replace('jpeg','jpg').replace('svg+xml','svg'))};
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
  const cover=await image(t.cover),album=(await load())?.s?.find(s=>s.id===t.sid)?.album||'';
  await tx('meta','readwrite',o=>o.put({k,title:t.judul,artist:t.penyanyi,album,cover,dur,type,size:n,at:Date.now(),status:'downloaded',track:{sid:t.sid,id:t.id,judul:t.judul,penyanyi:t.penyanyi,audio:t.audio,cover:t.cover}},'i:'+k));
  have.add(k);blobs.set(k,b);navigator.storage?.persist?.();save(b,t,t.audio);toast('Tersimpan untuk offline ♡')}
 catch(e){const x=e.name==='AbortError';note[k]=x?'cancelled':'failed';toast(x?'Download dibatalkan.':'Download gagal: '+(e.name==='QuotaExceededError'?'penyimpanan perangkat tidak cukup.':e.name==='TypeError'?'koneksi terputus atau sumber tidak mengizinkan.':e.message))}
 finally{delete busy[k];emit()}}
async function remove(k,why){await tx('files','readwrite',o=>o.delete(k));await tx('meta','readwrite',o=>o.delete('i:'+k));have.delete(k);blobs.delete(k);if(why)note[k]='failed';emit();toast(why||'Salinan offline dihapus. Lagu aslinya tetap ada.')}
const load=()=>tx('meta','readonly',o=>o.get('public'));
const status=k=>busy[k]?'Downloading '+busy[k].p+'%':have.has(k)?'✓ Downloaded':note[k]?'Download '+note[k]:'';
window.HLHoff={key,toast,load,status,has:k=>have.has(k),save:v=>tx('meta','readwrite',o=>o.put(v,'public')).catch(()=>{}),
 broken:k=>remove(k,'Berkas offline rusak. Download ulang saat online.'),
 now(k){const b=blobs.get(k);if(!b)return null;URL.revokeObjectURL(last);return last=URL.createObjectURL(b)},
 async url(k){const b=await get(k).catch(()=>null);if(!b){have.delete(k);emit();return null}URL.revokeObjectURL(last);return last=URL.createObjectURL(b)}};

/* Satu pengelola sampul: gambar lokal dipakai di semua tampilan, per ID lagu. */
const art=new Map,PH='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="8" fill="#f9dbe8"/><text x="24" y="32" font-size="22" text-anchor="middle">🎵</text></svg>');
const swap=()=>{for(const i of document.querySelectorAll('img')){const u=art.get(i.getAttribute('src'));if(u)i.src=u}};
async function sync(){const meta=new Map((await tx('meta','readonly',o=>o.getAll())).filter(x=>x.k).map(x=>[x.k,x]));
 for(const k of have){let m=meta.get(k);if(!m){const r=rows().find(r=>key(r.track)===k);if(!r)continue;m={k,title:r.title,artist:r.artist,track:{...r.track}};await tx('meta','readwrite',o=>o.put(m,'i:'+k)).catch(()=>{})}
  const url=m.track?.cover;if(!m.cover&&url&&navigator.onLine){const c=await image(url);if(c){m.cover=c;await tx('meta','readwrite',o=>o.put(m,'i:'+k));sig=null}}
  if(m.cover&&url&&!art.has(url))art.set(url,URL.createObjectURL(m.cover))}
 swap()}
document.addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&i.closest('#music,.ms-mini,.mx-full')){const u=art.get(i.getAttribute('src'));if(u)i.src=u;else if(i.src!==PH)i.src=PH}},true);
const pic=t=>{const i=document.createElement('img');i.className='mc-th';i.alt='';i.src=art.get(t?.cover)||t?.cover||PH;return i};
const ARROW='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>';
function button(){const b=$('#mDl');if(!b)return;const t=now(),k=t&&key(t),h=busy[k]?'<small>'+busy[k].p+'%</small>':ARROW,done=String(!!t&&have.has(k));
 if(b.disabled===!!t)b.disabled=!t;if(b.getAttribute('aria-pressed')!==done)b.setAttribute('aria-pressed',done);if(b.dataset.h!==h){b.dataset.h=h;b.innerHTML=h}
 b.onclick=()=>{const t=now();if(!t)return;const k=key(t);if(busy[k])return toast('Lagu ini sedang diunduh.');if(have.has(k))return toast('Sudah tersimpan offline ✓ Simpan berkasnya lagi lewat menu ⋮.');download(t)}}
document.addEventListener('hlh:playstate',button);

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
function extras(){for(const li of document.querySelectorAll('#mList .qrow:not([data-dl]),#mHist .qrow:not([data-dl])')){li.dataset.dl=1;io.observe(li)}
 for(const b of document.querySelectorAll('[data-a=rec]:not([data-dl])')){b.dataset.dl=1;const s=document.createElement('span');s.dataset.row=1;s.innerHTML=dots();owner.set(s,rows().find(r=>r.track.sid===b.dataset.id)?.track);b.after(s);b.prepend(pic(rows().find(r=>r.track.sid===b.dataset.id)?.track))}
 for(const a of document.querySelectorAll('.ms-res[data-k]:not([data-dl])')){const t=rows().find(r=>r.key===a.dataset.k)?.track;if(!t)continue;a.dataset.dl=a.dataset.row=1;owner.set(a,t);a.querySelector('div').insertAdjacentHTML('beforeend',dots())}}
/* Antrean dan Terakhir diputar (Diputar): lima aksi yang sama, dipasang saat baris terlihat. */
const rowOf=t=>rows().find(r=>key(r.track)===key(t));
function decorate(li){const t=trackFor(li);if(!t)return;
 if(!li.querySelector('.mc-menu'))li.insertAdjacentHTML('beforeend',dots());if(!li.querySelector('img'))li.prepend(pic(t));
 const main=li.querySelector('button'),id=t.sid||t.id||t.judul,r=rowOf(t);
 li.insertAdjacentHTML('beforeend',P.acts5(id,r?.fav,`<button type="button" class="mc-play" data-a="play" data-id="${E(id)}" aria-label="Putar atau jeda" title="Putar atau jeda">▶</button>`));
 const q=a=>li.querySelector('.mc-5 '+a),f=q('[data-a=fav]'),pl=q('[data-plx]');f.disabled=!r?.toggle;
 if(t.sid||t.id)pl.dataset.plx=t.sid||t.id;else{pl.disabled=true;pl.removeAttribute('data-plx')}
 f.onclick=()=>rowOf(t)?.toggle?.();q('[data-a=add]').onclick=()=>P.queue({...t});q('[data-a=next]').onclick=()=>P.queue({...t},true);
 q('[data-a=play]').onclick=()=>{const c=now();if(c&&key(c)===key(t))$('#mPlay').click();else main?.click()}}
const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){io.unobserve(e.target);decorate(e.target)}},{rootMargin:'200px'});
const favs=()=>{for(const f of document.querySelectorAll('.qrow [data-a=fav]')){const t=trackFor(f.closest('.qrow')),v=String(!!(t&&rowOf(t)?.fav));if(f.getAttribute('aria-pressed')!==v)f.setAttribute('aria-pressed',v)}};
document.addEventListener('click',()=>setTimeout(favs,500));
/* Daftar unduhan di Pustaka */
const card=document.createElement('div');card.className='card';card.id='mOff';const covers=[],cards=[card];
async function list(){const s=[...have].join();if(s===sig)return;sig=s;
 const meta=new Map((await tx('meta','readonly',o=>o.getAll())).filter(x=>x.k).map(x=>[x.k,x]));covers.splice(0).forEach(URL.revokeObjectURL);
 const l=[...have].map(k=>meta.get(k)||(r=>({k,title:r?.title||k,artist:r?.artist||'',track:r?.track}))(rows().find(r=>key(r.track)===k)));
 const html=`<h3>Unduhan</h3>${l.length?'':'<p>Belum ada lagu yang diunduh ♡</p>'}<p>${l.length} lagu · ${mb(l.reduce((n,x)=>n+(x.size||0),0))}</p>${l.length?'<button type="button" class="btn sm" data-all-play>▶ Putar semua</button>':''}<ul>${l.map(x=>{const c=x.cover?covers[covers.push(URL.createObjectURL(x.cover))-1]:'';return`<li class="ms-row">${c?`<img class="mc-cv" src="${c}" alt="">`:'<i class="mc-cv">🎵</i>'}<span><b>${E(x.title)}</b><small>${E(x.artist)}${x.dur?' · '+Math.floor(x.dur/60)+':'+String(Math.floor(x.dur%60)).padStart(2,'0'):''}${x.size?' · '+mb(x.size):''}</small></span><div class="mc-act"><button type="button" class="btn ghost sm" data-play data-a="play" data-id="${E(x.track?.sid||x.track?.id||x.track?.judul||'')}" aria-label="Putar atau jeda">▶</button><details class="mc-menu"><summary aria-label="Menu lagu">⋮</summary><div><button type="button" class="btn ghost sm" data-nx>Putar berikutnya</button><button type="button" class="btn ghost sm" data-aq>Tambah ke antrean</button><button type="button" class="btn ghost sm" data-fv>Favorit</button>${x.track?.sid||x.track?.id?`<button type="button" class="btn ghost sm" data-plx="${E(x.track.sid||x.track.id)}">Tambah ke playlist</button>`:''}</div></details></div></li>`}).join('')}</ul>`;
 const items=l.filter(x=>x.track);for(const c of cards){c.innerHTML=html;const all=c.querySelector('[data-all-play]');if(all)all.onclick=()=>P.play('Unduhan',items.map(x=>x.track),0);c.querySelectorAll('li').forEach((li,i)=>{const t=l[i].track,q=n=>li.querySelector(n),fr=()=>rows().find(r=>key(r.track)===l[i].k);owner.set(li,t);
 const play=()=>t&&P.play('Downloaded',items.map(x=>x.track),items.findIndex(x=>x.k===l[i].k));li.onclick=e=>{if(!e.target.closest('button,details'))play()};q('[data-play]').onclick=play;
 q('[data-nx]').onclick=()=>t&&P.queue({...t},true);q('[data-aq]').onclick=()=>t&&P.queue({...t});q('[data-fv]').onclick=()=>fr()?.toggle?.();
 q('details').addEventListener('toggle',()=>{const r=fr();q('[data-fv]').hidden=!r?.toggle;q('[data-fv]').textContent=r?.fav?'Hapus dari favorit':'Tambah ke favorit'})})}}
document.addEventListener('hlh:offline',()=>{document.querySelectorAll('details.mc-menu[open]').forEach(open);const m=menuEl();if(m&&!m.hidden){m.querySelectorAll('[data-off]').forEach(x=>x.remove());mini()}button();list().catch(()=>{sig=null});sync().then(list).catch(()=>{sig=null})});
const boot=()=>{$('#mLib')?.after(card);
 /* Saat offline, Music Corner langsung membuka daftar Unduhan. */
 let shut=true;const openDl=()=>$('.mc-top [data-t=Unduhan]')?.click(),seen=()=>{const h=$('#music')?.hidden!==false;if(shut&&!h&&!navigator.onLine)openDl();shut=h};addEventListener('offline',()=>{if(!shut)openDl()});
 const two=document.createElement('div');two.className='card';two.id='mOffPub';two.hidden=true;cards.push(two);sig=null;$('#mCol').after(two);let w;const run=()=>{if(!w)w=requestAnimationFrame(()=>{w=0;seen();extras();mini();button();swap()})};new MutationObserver(run).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','src']});run();
 seen();emit()};
document.readyState==='loading'?addEventListener('DOMContentLoaded',boot):boot();
/* Daftar unduhan dibaca segera, tidak menunggu semua gambar halaman selesai. */
tx('files','readonly',o=>o.getAllKeys()).then(async k=>{for(const x of k)have.add(x);emit();for(const x of k){const b=await get(x);if(b)blobs.set(x,b)}}).catch(()=>{});
})();
