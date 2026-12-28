/* Pustaka: filter, urutan, pilih banyak, playlist, riwayat, statistik, rekomendasi, duplikat. */
(()=>{
const P=window.HLHM,box=document.querySelector('#mLib'),ml=document.querySelector('#mList');if(!P||!box)return;
const E=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),low=s=>String(s??'').trim().toLowerCase();
const key=x=>x.id?'l'+x.id:x.sid?'p'+x.sid:'d'+x.audio,pid=r=>r.track.id||r.track.sid;
const HK='hlh_history';let h={sec:0,songs:{}};try{h={...h,...JSON.parse(localStorage.getItem(HK))}}catch{}
const save=()=>{if(!P.restoring)try{localStorage.setItem(HK,JSON.stringify(h))}catch{}};
P.onsong=x=>{const k=key(x);h.songs[k]={n:(h.songs[k]?.n||0)+1,at:Date.now()};save()};
setInterval(()=>{if(P.playing()&&++h.sec%5===0)save()},1000);addEventListener('pagehide',save);
const DK='hlh_durations';let D={};try{D=JSON.parse(localStorage.getItem(DK))||{}}catch{}
const order=r=>lists()[f.list]?.indexOf(pid(r))??0,time=d=>d?`, ${Math.floor(d/60)}:${String(Math.floor(d%60)).padStart(2,'0')}`:'';
/* Daftar gabungan dibuat sekali per giliran kerja, bukan per lagu. */
let memo;const all=()=>{if(!memo){memo=Object.values(P.src).flatMap(f=>f()).filter(r=>r.track).map(r=>({added:0,...r,...h.songs[key(r.track)],k:key(r.track),dur:r.dur>0?r.dur:D[key(r.track)]}));queueMicrotask(()=>memo=null)}return memo};
const lists=()=>P.lists?.()||{},tags=r=>[...r.cats,...r.moods,...r.acts];
const f={src:'',tag:'',show:'',list:'',sort:'az'},sel=new Set();
const cmp=(a,b)=>a.localeCompare(b,'id'),by={az:(a,b)=>cmp(a.title,b.title),za:(a,b)=>cmp(b.title,a.title),aa:(a,b)=>cmp(a.artist,b.artist),ab:(a,b)=>cmp(b.artist,a.artist),new:(a,b)=>b.added-a.added,old:(a,b)=>a.added-b.added,last:(a,b)=>(b.at||0)-(a.at||0),top:(a,b)=>(b.n||0)-(a.n||0),pl:(a,b)=>order(a)-order(b),short:(a,b)=>(a.dur||1e9)-(b.dur||1e9),long:(a,b)=>(b.dur||0)-(a.dur||0)};
const view=()=>all().filter(r=>(!f.src||r.from===f.src)&&(!f.tag||tags(r).includes(f.tag))&&(!f.show||(f.show==='fav'?r.fav:f.show==='played'?r.n:!r.n))&&(!f.list||lists()[f.list]?.includes(pid(r)))&&(chip!=='Playlist'||f.list)).sort(by[f.sort]).filter((r,n,a)=>f.src||f.list||a.findIndex(x=>low(x.title+'|'+x.artist)===low(r.title+'|'+r.artist))===n);
let chip='Semua';const CH={Semua:{},Publik:{src:'Musik Publik'},Musikku:{src:'Musikku'},Playlist:{sort:'pl'},Favorit:{show:'fav'},'Terakhir diputar':{show:'played',sort:'last'}};
box.innerHTML='<h3>Pustaka</h3><div class="mc-chips"></div><div class="mc-head"></div><details><summary>Filter dan urutkan</summary><div class="mrow" data-filters></div></details><div data-pl></div><div class="mrow" data-bulk></div><p role="status"></p><ul data-songs></ul>'+[['rec','Rekomendasi untukmu'],['his','Terakhir diputar'],['sta','Statistik'],['dup','Cek duplikat']].map(([k,t])=>`<details data-d="${k}"><summary>${t}</summary><div data-${k}></div></details>`).join('');
const $=s=>box.querySelector(s),say=t=>$('[role=status]').textContent=t;
const btn=(a,t)=>`<button type="button" class="btn ghost sm" data-a="${a}">${t}</button>`;
const pick=(n,label,opts)=>`<select data-f="${n}" aria-label="${label}">${opts.map(([v,t])=>`<option value="${E(v)}"${f[n]===v?' selected':''}>${E(t)}</option>`).join('')}</select>`;
const row=(r,check)=>`<li class="ms-row">${check?`<input type="checkbox" data-k="${E(r.k)}"${sel.has(r.k)?' checked':''} aria-label="Pilih ${E(r.title)}">`:''}${r.cover?`<img class="mc-cv" src="${E(r.cover)}" alt="">`:'<i class="mc-cv">🎵</i>'}<span><b>${E(r.title)}</b><small>${E(r.artist)} (${r.from})${time(r.dur)}</small></span><details class="mc-menu"><summary aria-label="Menu ${E(r.title)}">⋮</summary><div>${[['play','Putar'],['add','Tambah ke antrean'],['next','Putar berikutnya'],['like',r.fav?'Hapus favorit':'Tambah favorit'],['pl','Tambah ke playlist'],['info','Detail']].map(([m,t])=>`<button type="button" data-m="${m}" data-k="${E(r.k)}">${t}</button>`).join('')}</div></details></li>`;
const uniq=a=>[...new Set(a)].map(v=>[v,v]);
function bulk(){$('[data-bulk]').innerHTML=sel.size?`<b>${sel.size} dipilih</b>${btn('queue','+ Antrean')}${btn('fav','❤️ Favorit')}<input list="ms-pl" placeholder="Nama playlist" aria-label="Nama playlist" maxlength="40"><datalist id="ms-pl">${Object.keys(lists()).map(n=>`<option value="${E(n)}">`).join('')}</datalist>${btn('addl','Masukkan ke playlist')}${f.list?btn('outl','Keluarkan dari playlist'):''}${btn('del','Hapus dari Musikku')}${btn('none','Batal pilih')}`:btn('every','Pilih semua')+btn('playall','▶ Putar semua')+(f.list?btn('dell','Hapus playlist'):'')+btn('reset','Reset filter')}
function head(n){$('.mc-chips').innerHTML=Object.keys(CH).map(c=>`<button type="button" data-c="${c}" aria-pressed="${c===chip}">${c}</button>`).join('');
 $('.mc-head').innerHTML=`<i>🌸</i><div><h3>${E(f.list||chip)}</h3><p>${chip==='Publik'?'Lagu pilihan dari pemilik website':chip==='Musikku'?'Tersimpan hanya di perangkat ini':'Koleksi musikmu'}, ${n} lagu</p>${chip==='Musikku'||chip==='Publik'?`<button type="button" class="btn sm" data-go2="${chip}">${chip==='Publik'?'Buka Musik Publik':'+ Tambah lagu'}</button>`:chip==='Playlist'?`<select data-f="list" aria-label="Pilih playlist"><option value="">Pilih playlist</option>${Object.keys(lists()).map(x=>`<option${x===f.list?' selected':''}>${E(x)}</option>`).join('')}</select> <button type="button" class="btn sm" data-new>+ Playlist baru</button>`:''}</div>`}
function render(){const a=all(),l=view();head(l.length);for(const k of sel)if(!a.some(r=>r.k===k))sel.delete(k);
 $('[data-filters]').innerHTML=pick('src','Sumber',[['','Semua sumber'],...uniq(a.map(r=>r.from))])+pick('tag','Kategori, mood, atau aktivitas',[['','Semua label'],...uniq(a.flatMap(tags))])+pick('show','Tampilkan',[['','Semua lagu'],['fav','Favorit'],['played','Pernah diputar'],['new','Belum pernah diputar']])+pick('list','Playlist',[['','Tanpa playlist'],...uniq(Object.keys(lists()))])+pick('sort','Urutkan',[['az','Judul A–Z'],['za','Judul Z–A'],['aa','Penyanyi A–Z'],['ab','Penyanyi Z–A'],['new','Terbaru ditambahkan'],['old','Terlama ditambahkan'],['last','Terakhir diputar'],['top','Paling sering diputar'],['pl','Urutan playlist'],['short','Durasi terpendek'],['long','Durasi terpanjang']]);
 bulk();$('[data-songs]').innerHTML=l.map(r=>row(r,true)).join('')||'<li>Belum ada lagu yang cocok ♡</li>';
 const taste={},words=r=>[r.artist,...tags(r)].map(low);a.filter(r=>r.fav||r.n).forEach(r=>words(r).forEach(w=>taste[w]=(taste[w]||0)+(r.fav?2:1)));
 const rec=a.filter(r=>!r.n).map(r=>[r,words(r).reduce((s,w)=>s+(taste[w]||0),0)]).filter(x=>x[1]).sort((x,y)=>y[1]-x[1]).slice(0,5);
 $('[data-rec]').innerHTML=rec.length?`<ul>${rec.map(x=>row(x[0])).join('')}</ul>`:'<p>Putar atau sukai beberapa lagu dulu supaya ada rekomendasi ♡</p>';
 const his=a.filter(r=>r.at).sort(by.last).slice(0,10);$('[data-his]').innerHTML=his.length?`<ul>${his.map(r=>row(r)).join('')}</ul>${btn('clearh','Hapus riwayat')}`:'<p>Belum ada riwayat.</p>';
 stats(a);P.onlib?.(f,render,a)}
async function size(r){return(await P.file(r.track.id).catch(()=>null))}
async function measure(){say('Menghitung durasi...');for(const r of all().filter(r=>!r.dur)){const b=r.track.id&&await size(r),u=b?URL.createObjectURL(b):r.track.audio;if(!u)continue;
 const d=await new Promise(ok=>{const a=new Audio(),t=setTimeout(ok,8000,0),end=v=>{clearTimeout(t);ok(v)};a.preload='metadata';a.onloadedmetadata=()=>end(a.duration);a.onerror=()=>end(0);a.src=u});
 if(b)URL.revokeObjectURL(u);if(d>0&&d<Infinity)D[r.k]=d}
 try{localStorage.setItem(DK,JSON.stringify(D))}catch{}say('')}
async function stats(a){let bytes=0;for(const r of a.filter(r=>r.from==='Musikku'))bytes+=(await size(r))?.size||0;
 const c=n=>a.filter(r=>r.from===n).length;$('[data-sta]').innerHTML=`<p>Total lagu: ${a.length}<br>Musik Publik: ${c('Musik Publik')}<br>Musikku: ${c('Musikku')}<br>Favorit: ${a.filter(r=>r.fav).length}<br>Playlist: ${Object.keys(lists()).length}<br>Lama mendengarkan: ${Math.floor(h.sec/60)} menit ${h.sec%60} detik<br>File audio di perangkat: ${(bytes/1048576).toFixed(2)} MB</p>`}
async function dupes(){const out=$('[data-dup]');out.textContent='Memeriksa...';const a=all(),g={},sizes={};
 for(const r of a.filter(r=>r.from==='Musikku')){const b=await size(r);if(b)(sizes[b.size]||=[]).push([r,b])}
 for(const s of Object.values(sizes))if(s.length>1)for(const[r,b]of s){const d=new Uint8Array(await crypto.subtle.digest('SHA-256',await b.arrayBuffer()));(g['f'+d.join('.')]||=['Isi file sama',[]])[1].push(r)}
 a.forEach(r=>(g['t'+low(r.title)+'|'+low(r.artist)]||=['Judul dan penyanyi sama',[]])[1].push(r));
 const found=Object.values(g).filter(x=>x[1].length>1);
 out.innerHTML=found.length?'<p>Tidak ada yang dihapus otomatis.</p>'+found.map(([why,l])=>`<p><b>${why}</b></p><ul>${l.map(r=>`<li class="ms-row"><span>${E(r.title)}<small>${E(r.artist)} (${r.from})${r.added?', ditambahkan '+new Date(r.added).toLocaleDateString('id-ID'):''}</small></span>${r.from==='Musikku'?`<button type="button" class="btn ghost sm" data-rm="${E(r.track.id)}">Hapus</button>`:''}</li>`).join('')}</ul>`).join(''):'<p>Tidak ada duplikat ♡</p>'}
$('[data-d=dup]').ontoggle=e=>{if(e.target.open)dupes()};
box.onchange=e=>{const d=e.target.dataset;if(d.f){f[d.f]=e.target.value;if(d.f==='list')f.sort=f.list?'pl':'az';render();if(/short|long/.test(e.target.value))measure().then(render)}if(d.k){e.target.checked?sel.add(d.k):sel.delete(d.k);bulk()}};
box.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const{a,play,rm,m,c,k,go2}=b.dataset;say('');
 if(c){chip=c;Object.assign(f,{src:'',tag:'',show:'',list:'',sort:'az'},CH[c]);sel.clear();return render()}
 if(go2)return [...document.querySelectorAll('.ms-tabs button')].find(x=>x.textContent===(go2==='Publik'?'Musik Publik':go2))?.click();
 if('new'in b.dataset){const n=prompt('Nama playlist:')?.trim().slice(0,40);if(n&&!Object.hasOwn(lists(),n)){P.setList(n,[]);f.list=n}return render()}
 if(m){const l=view(),r=all().find(x=>x.k===k),n=l.findIndex(x=>x.k===k);b.closest('details').open=false;if(!r)return;
  if(m==='play')return P.play('Pustaka',(n<0?[r]:l).map(x=>({...x.track})),Math.max(n,0));
  if(m==='add'||m==='next'){P.queue({...r.track},m==='next');return say('Masuk antrean ♡')}
  if(m==='info')return say(`${r.title}, ${r.artist}. Sumber: ${r.from}. Diputar ${r.n||0} kali.`);
  if(m==='like')await r.toggle?.();
  if(m==='pl'){sel.add(k);render();return say('Isi nama playlist di atas daftar, lalu tekan Masukkan ke playlist.')}
  return render()}
 if(play){const l=b.closest('[data-songs]')?view():all(),n=l.findIndex(r=>r.k===play);return P.play('Pustaka',l.map(r=>({...r.track})),n)}
 if(rm){if(confirm('Hapus lagu ini beserta filenya?')){await P.removeLocal([rm]);render();dupes()}return}
 const chosen=all().filter(r=>sel.has(r.k));
 if(a==='every')view().forEach(r=>sel.add(r.k));
 if(a==='none')sel.clear();
 if(a==='reset')Object.assign(f,{src:'',tag:'',show:'',list:'',sort:'az'});
 if(a==='playall'){const l=view();if(l.length)P.play(f.list||'Pustaka',l.map(r=>({...r.track})),0);return}
 if(a==='queue'){chosen.forEach(r=>P.queue(r.track));say(chosen.length+' lagu masuk antrean ♡');sel.clear()}
 if(a==='fav'){for(const r of chosen)if(!r.fav)await r.toggle?.();sel.clear()}
 if(a==='addl'||a==='outl'){const n=a==='outl'?f.list:$('[data-bulk] input').value.trim(),ids=chosen.map(pid).filter(Boolean);if(!n||!P.setList)return say('Isi nama playlist dulu.');
  const old=Object.hasOwn(lists(),n)?lists()[n]:[];P.setList(n,a==='addl'?[...new Set([...old,...ids])]:old.filter(x=>!ids.includes(x)));say('Playlist diperbarui ♡');sel.clear()}
 if(a==='dell'&&confirm('Hapus playlist ini? Lagunya tetap ada.')){P.setList(f.list);f.list=''}
 if(a==='del'){const ids=chosen.filter(r=>r.from==='Musikku').map(r=>r.track.id);if(!ids.length)return say('Hanya lagu di Musikku yang bisa dihapus.');if(!confirm('Hapus permanen '+ids.length+' lagu beserta filenya?'))return;await P.removeLocal(ids);sel.clear()}
 if(a==='clearh'&&confirm('Hapus riwayat putar?')){h={sec:h.sec,songs:{}};save()}
 render()};
P.allRows=all;
P.libOpen=()=>{render();P.reload?.().then(render)};
/* Geser antrean dengan mouse atau sentuhan. */
let from=null;ml.addEventListener('pointerdown',e=>{const g=e.target.closest('.grip');if(g){from=+g.dataset.g;e.preventDefault()}});
addEventListener('pointerup',e=>{if(from===null)return;const r=document.elementFromPoint(e.clientX,e.clientY)?.closest('#mList .qrow');if(r)P.reorder(from,[...ml.children].indexOf(r));from=null});
addEventListener('pointercancel',()=>from=null);
})();
