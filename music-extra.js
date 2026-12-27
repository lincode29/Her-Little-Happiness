/* Unggah banyak file, edit playlist, lanjutkan mendengarkan, cadangan data, pintasan. */
(()=>{
const P=window.HLHM,$=s=>document.querySelector(s),lib=$('#mLib'),mx=$('.mx');if(!P||!lib||!mx)return;
const E=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const el=(tag,cls,html)=>Object.assign(document.createElement(tag),{className:cls,innerHTML:html});
/* Judul dan penyanyi dari tag ID3, atau dari nama file "Penyanyi - Judul". */
async function meta(file){const base=file.name.replace(/\.[^.]+$/,''),m=base.match(/^(.+?)\s+-\s+(.+)$/),out={penyanyi:(m?m[1]:'Tidak diketahui').slice(0,100),judul:(m?m[2]:base).slice(0,100)};
 const h=new Uint8Array(await file.slice(0,10).arrayBuffer());if(String.fromCharCode(...h.slice(0,3))!=='ID3'||h[3]<3)return out;
 const num=(a,base)=>a.reduce((n,b)=>n*base+b,0),buf=new Uint8Array(await file.slice(10,10+Math.min(num(h.slice(6,10),128),1e6)).arrayBuffer());
 for(let p=0;p+10<buf.length;){const id=String.fromCharCode(...buf.slice(p,p+4)),n=num(buf.slice(p+4,p+8),h[3]===4?128:256);if(!n||!/^[A-Z0-9]{4}$/.test(id))break;
  const k={TIT2:'judul',TPE1:'penyanyi'}[id];if(k){const d=buf.slice(p+10,p+10+n),enc=d[0]===1?(d[1]===254?'utf-16be':'utf-16le'):['latin1','','utf-16be','utf-8'][d[0]]||'utf-8',v=new TextDecoder(enc).decode(d.slice(1)).replace(/\0+$/,'').trim();if(v)out[k]=v.slice(0,100)}p+=10+n}
 return out}
const up=el('div','card ms-multi','<h3>Unggah banyak lagu</h3><p>Judul dan penyanyi dibaca dari file. Maksimal 50 MB per lagu.</p><input type="file" multiple accept=".mp3,.m4a,.wav,.ogg" aria-label="Pilih beberapa file audio"><progress hidden></progress><p role="status"></p>');mx.before(up);
const pick=up.querySelector('input'),bar=up.querySelector('progress'),out=up.querySelector('[role=status]');
pick.onchange=async()=>{const files=[...pick.files];if(!files.length)return;pick.disabled=true;bar.hidden=false;
 await P.importFiles(files,meta,(k,n,name,ok,bad)=>{bar.max=n;bar.value=k;out.innerText=ok===undefined?`Menyimpan ${k+1} dari ${n}: ${name}`:[`${ok} dari ${n} lagu tersimpan ♡`,...bad].join('\n')});
 pick.disabled=false;pick.value=''};
/* Edit playlist */
const IK='hlh_playlist_info';let info=read(IK)||{};
P.onlib=(f,render,all)=>{const box=lib.querySelector('[data-pl]'),n=f.list,lists=P.lists?.()||{};
 for(const k of Object.keys(info))if(!Object.hasOwn(lists,k))delete info[k];
 if(!n){box.innerHTML='';return}
 const ids=lists[n]||[],v=info[n]||{},names=new Map(all.map(r=>[r.track.id||r.track.sid,r.title]));
 box.innerHTML=`<div class="ms-pl">${v.img?`<img src="${E(v.img)}" alt="Sampul playlist">`:''}<input data-n maxlength="40" value="${E(n)}" aria-label="Nama playlist"><textarea data-t maxlength="200" placeholder="Deskripsi playlist" aria-label="Deskripsi playlist">${E(v.desc)}</textarea><label>Gambar playlist <input type="file" accept="image/*" data-i></label><button type="button" class="btn sm" data-x="save">Simpan playlist</button></div><ol>${ids.map((id,k)=>`<li class="ms-row"><span>${E(names.get(id)||'Lagu tidak tersedia')}</span><button type="button" class="btn ghost sm" data-x="-1" data-k="${k}" aria-label="Naikkan">↑</button><button type="button" class="btn ghost sm" data-x="1" data-k="${k}" aria-label="Turunkan">↓</button></li>`).join('')}</ol>`;
 box.onclick=async e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();const{x,k}=b.dataset,q=s=>box.querySelector(s);
  if(x!=='save'){const a=[...ids],i=+k,j=i+ +x;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];P.setList(n,a);f.sort='pl';return render()}
  const name=q('[data-n]').value.trim()||n,desc=q('[data-t]').value.trim(),file=q('[data-i]').files[0];let img=v.img;
  if(name!==n&&Object.hasOwn(lists,name))return alert('Nama playlist itu sudah dipakai.');
  const bm=file&&await createImageBitmap(file).catch(()=>null);
  if(bm){const c=document.createElement('canvas'),s=Math.min(bm.width,bm.height);c.width=c.height=160;c.getContext('2d').drawImage(bm,(bm.width-s)/2,(bm.height-s)/2,s,s,0,0,160,160);img=c.toDataURL('image/jpeg',.8)}
  delete info[n];info[name]={desc,img};
  if(name!==n){P.setList(name,ids);P.setList(n);f.list=name}
  if(!write(IK,info))alert('Penyimpanan penuh, gambar tidak tersimpan.');render()}};
/* Lanjutkan mendengarkan: tidak pernah memutar otomatis. */
const RK='hlh_resume',saved=read(RK);
const remember=()=>{const{i,t}=P.pos(),items=P.items();if(items[i])write(RK,{i,t,mode:P.mode(),items:items.map(x=>x.id?{id:x.id}:{sid:x.sid,judul:x.judul,penyanyi:x.penyanyi,audio:x.audio,cover:x.cover})})};
setInterval(()=>P.playing()&&remember(),2000);addEventListener('pagehide',remember);
if(saved?.items?.length){const b=el('button','btn sm','⏯ Lanjutkan mendengarkan');b.type='button';$('#mTitle').closest('.card').prepend(b);
 b.onclick=()=>{const mine=new Map((P.src.lokal?.()||[]).filter(r=>r.track).map(r=>[r.track.id,r.track])),copies=saved.items.map(x=>{const s=x.id?mine.get(x.id):x;return s&&{...s}}),list=copies.filter(Boolean);
  if(list.length){const n=list.indexOf(copies[saved.i]);P.play('Terakhir didengarkan',list,Math.max(n,0));if(n>=0)P.seekNext(saved.t);
   if(P.mode()[1]!==saved.mode[1])$('#mShuf').click();for(let k=0;k<3&&P.mode()[0]!==saved.mode[0];k++)$('#mRep').click()}
  b.remove()}}
/* Cadangan data (tanpa file audio). */
const KEYS=['hlh_shared_music','hlh_queues','hlh_history',IK];
const bk=el('details','','<summary>Cadangan data</summary><p>Berisi playlist, favorit, antrean, riwayat, dan data lagu. File audio tidak ikut.</p><button type="button" class="btn sm">Unduh cadangan</button> <label>Pulihkan <input type="file" accept=".json"></label>');lib.append(bk);
bk.onclick=e=>{e.stopPropagation();if(!e.target.closest('button'))return;
 const data={app:'hlh-music',keys:Object.fromEntries(KEYS.map(k=>[k,localStorage.getItem(k)])),songs:(P.src.lokal?.()||[]).filter(r=>r.track).map(r=>({id:r.track.id,judul:r.title,penyanyi:r.artist,fav:r.fav,moods:r.moods,acts:r.acts}))};
 const a=el('a','','');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download='cadangan-musik.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
bk.querySelector('input').onchange=async e=>{e.stopPropagation();let d;try{d=JSON.parse(await e.target.files[0].text())}catch{}
 if(d?.app!=='hlh-music')return alert('File cadangan tidak dikenali.');if(!confirm('Ganti playlist, favorit, antrean, dan riwayat dengan isi cadangan?'))return;
 P.restoring=true;for(const k of KEYS){const v=d.keys?.[k];try{if(typeof v==='string'&&JSON.parse(v))localStorage.setItem(k,v)}catch{}}
 const str=v=>String(v??'').slice(0,100),arr=v=>Array.isArray(v)?v.map(str):[];
 await P.patchLocal((d.songs||[]).filter(s=>s?.judul&&s.penyanyi).map(s=>({id:s.id,judul:str(s.judul),penyanyi:str(s.penyanyi),fav:!!s.fav,moods:arr(s.moods),acts:arr(s.acts)})));location.reload()};
/* Shift+N dan Shift+P */
document.addEventListener('keydown',e=>{if($('#music').hidden||!e.shiftKey||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,textarea,select'))return;
 const k=e.key.toLowerCase();if(k==='n')$('#mNext').click();if(k==='p')$('#mPrev').click()});
$('#mNext').title='Berikutnya (Shift+N)';$('#mPrev').title='Sebelumnya (Shift+P)';
})();
