/* Music Corner: perpustakaan lokal, kategori, favorit, saran lagu. Data di IndexedDB "hlh_music". */
(()=>{
const P=window.HLHM,player=document.querySelector('#music .card');
if(!P||!player)return;
const TABS={lib:'Perpustakaanku',cat:'Kategoriku',fav:'Favorit',fcat:'Kategori Favorit',pl:'Playlist',sug:'Saran Lagu'};
const HOSTS=['youtube.com','youtu.be','spotify.com','spotify.link','music.apple.com','soundcloud.com','deezer.com','joox.com','tidal.com','bandcamp.com'];
const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const low=s=>String(s).trim().toLowerCase();
let db,songs=[],cats=[],sugs=[],tab='lib',q='',cur='',edit=null,busy=false;
const covers=new Map();
const box=document.createElement('div');box.className='card mx';
box.innerHTML='<div class="mrow" data-tabs></div><p data-msg role="status"></p><div data-body></div>';
player.after(box);
const $b=s=>box.querySelector(s),say=t=>$b('[data-msg]').textContent=t;

const ready=new Promise((ok,no)=>{const r=indexedDB.open('hlh_music',1);
 r.onupgradeneeded=()=>['songs','files','cats','sug'].forEach(s=>r.result.createObjectStore(s,{keyPath:'id'}));
 r.onsuccess=()=>ok(db=r.result);r.onerror=()=>no(r.error)});
const write=ops=>new Promise((ok,no)=>{const t=db.transaction([...new Set(ops.map(o=>o[0]))],'readwrite');
 t.oncomplete=ok;t.onabort=()=>no(t.error);ops.forEach(([s,m,v])=>t.objectStore(s)[m](v))});
const read=(s,id)=>ready.then(()=>new Promise((ok,no)=>{const o=db.transaction(s).objectStore(s),r=id?o.get(id):o.getAll();r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
P.file=async id=>{const f=await read('files',id);if(!f?.blob)throw new Error('hilang');return f.blob};

const drop=id=>{if(covers.has(id)){URL.revokeObjectURL(covers.get(id));covers.delete(id)}};
const cover=s=>{if(!s.img)return'';if(!covers.has(s.id))covers.set(s.id,URL.createObjectURL(s.img));return covers.get(s.id)};
const put=({cover,...s})=>['songs','put',s];
P.removeLocal=ids=>run(async()=>{await write(ids.flatMap(id=>[['songs','delete',id],['files','delete',id]]));ids.forEach(drop);await refresh()});
P.importFiles=(files,meta,step)=>run(async()=>{const bad=[];let ok=0;
 for(const[k,f]of files.entries()){step(k,files.length,f.name);
  try{if(!/\.(mp3|m4a|wav|ogg)$/i.test(f.name))throw'format tidak didukung';if(f.size>50e6)throw'lebih dari 50 MB';const dur=await playable(f);if(!dur)throw'tidak bisa diputar';
   const m=await meta(f);if(songs.some(x=>low(x.judul)===low(m.judul)&&low(x.penyanyi)===low(m.penyanyi)))throw'sudah ada';
   const id=uid();await write([put({id,...m,dur,img:null,cats:[],favCats:[],moods:[],acts:[],fav:false}),['files','put',{id,blob:f}]]);ok++;await refresh()}
  catch(e){bad.push(f.name+': '+(e?.name==='QuotaExceededError'?'penyimpanan penuh':typeof e==='string'?e:'gagal disimpan'))}}
 step(files.length,files.length,'',ok,bad)});
P.patchLocal=a=>run(async()=>{const ops=a.flatMap(m=>{const s=songs.find(x=>x.id===m.id);return s?[put({...s,...m})]:[]});if(ops.length)await write(ops)});
P.src.lokal=()=>{const names=a=>(a||[]).map(id=>cats.find(c=>c.id===id)?.nama).filter(Boolean);
 return[...songs.map(s=>({key:'l'+s.id,title:s.judul,artist:s.penyanyi,cover:cover(s),cats:[...names(s.cats),...names(s.favCats),...(s.genres||[])],moods:s.moods||[],acts:s.acts||[],from:'Musikku',dur:s.dur,added:parseInt(s.id.slice(0,8),36),fav:!!s.fav,track:s,toggle:()=>run(()=>act('fav',s.id))})),
 ...sugs.map(x=>({key:'s'+x.id,title:x.judul,artist:x.penyanyi,cats:[],moods:[],acts:[],from:'Saran lagu',link:x.link}))]};
const key=()=>tab==='fcat'?'favCats':'cats';
const kind=()=>tab==='fcat'?'f':'c';
const isCat=()=>tab==='cat'||tab==='fcat';
let msort='new';const mf={};
const catNames=s=>[...(s.cats||[]),...(s.favCats||[])].map(id=>cats.find(c=>c.id===id)?.nama).filter(Boolean).concat(s.genres||[]);
const has=(s,k)=>!mf[k]||(k==='genres'?catNames(s):s[k]||[]).includes(mf[k]);
const sortRow=s=>({title:s.judul,artist:s.penyanyi,added:parseInt(s.id.slice(0,8),36)});
const view=()=>songs.filter(s=>['genres','moods','acts'].every(k=>has(s,k))).filter(s=>(tab==='lib'||(tab==='fav'?s.fav:s[key()].includes(cur)))&&low(s.judul+' '+s.penyanyi).includes(low(q))).sort((a,b)=>P.SORTS[msort][1](sortRow(a),sortRow(b)));
const btn=(a,t,id='',label='')=>`<button type="button" class="btn ghost sm" data-a="${a}" data-id="${E(id)}"${label?` aria-label="${label}" title="${label}"`:''}>${t}</button>`;
const chk=(c,on)=>`<label class="chk"><input type="checkbox" name="kat" value="${E(c.id)}"${on?' checked':''}> ${E(c.nama)}</label>`;
let shownL=100;
const moreBtn=()=>{const n=view().length-shownL;return n>0?`<button type="button" class="btn ghost sm" data-lmore>Muat lagi (${n} lagi)</button>`:''};
const rows=(from=0)=>view().slice(from,shownL).map(s=>`<li class="ms-row">${s.cover?`<img class="mc-cv" src="${s.cover}" alt="">`:'<i class="mc-cv">🎵</i>'}<span><b>${E(s.judul)}</b><small>${E(s.penyanyi)}</small></span><div class="mc-act">${P.acts5(s.id,s.fav,btn('play','▶',s.id,'Putar atau jeda').replace('btn ghost sm','btn sm mc-play'))}<details class="mc-menu"><summary aria-label="Menu lagu">⋮</summary><div>${btn('next','Putar berikutnya',s.id)}<button type="button" class="btn ghost sm" data-plx="${s.id}">Tambah ke playlist</button>${btn('edit','Edit',s.id)}${isCat()?btn('out','Keluarkan dari kategori',s.id):''}${btn('del','Hapus lagu',s.id)}</div></details></div></li>`).join('')||`<li>${q?'Tidak ada lagu yang cocok.':tab==='fav'?'Belum ada favorit ♡':'Belum ada lagu di sini ♡'}</li>`;
const search=()=>`<div class="mc-bar"><input type="search" data-q placeholder="Cari judul atau penyanyi" aria-label="Cari lagu" value="${E(q)}">${P.sortUI(msort)}</div>${P.filterUI(mf,cats.map(c=>c.nama))}<ul data-list>${rows()}</ul><div data-more>${moreBtn()}</div>`;

function songForm(){const s=edit||{judul:'',penyanyi:'',cats:[]};
 return `<details${edit?' open':''}><summary>${edit?'Edit lagu':'+ Tambah lagu dari perangkat'}</summary><form data-f="song">
 <label>File audio (MP3, M4A, WAV, OGG)${edit?', kosongkan bila tidak diganti':''}<input type="file" name="audio" accept=".mp3,.m4a,.wav,.ogg"${edit?'':' required'}></label>
 <label>Judul lagu<input name="judul" required maxlength="100" value="${E(s.judul)}"></label>
 <label>Penyanyi<input name="penyanyi" required maxlength="100" value="${E(s.penyanyi)}"></label>
 <label>Gambar sampul (opsional)<input type="file" name="img" accept="image/*"></label>
 <fieldset data-plf="${edit?.id||''}"></fieldset><fieldset><legend>Kategori</legend><span data-cats>${cats.filter(c=>c.kind==='c').map(c=>chk(c,s.cats.includes(c.id))).join('')}</span><input name="baru" maxlength="50" placeholder="Nama kategori baru" aria-label="Nama kategori baru">${btn('newcat','Buat kategori')}</fieldset>
 ${[['mood','Mood',P.list('moods')],['act','Aktivitas',P.list('acts')],['genre','Kategori musik',P.list('genres')]].map(([n,label,list])=>`<fieldset><legend>${label}</legend>${list.map(v=>`<label class="chk"><input type="checkbox" name="${n}" value="${E(v)}"${s[n+'s']?.includes(v)?' checked':''}> ${E(v)}</label>`).join('')}</fieldset>`).join('')}
 <button class="btn sm">Simpan lagu</button> ${edit?btn('cancel','Batal'):''}</form></details>`}

function catView(){const list=cats.filter(c=>c.kind===kind()),c=list.find(x=>x.id===cur);
 let h=`<form data-f="cat" class="mrow"><input name="nama" required maxlength="50" placeholder="Nama kategori baru" aria-label="Nama kategori baru"><button class="btn sm">Tambah kategori</button></form>
 <div class="mrow">${list.map(x=>btn('open',`${E(x.nama)} (${songs.filter(s=>s[key()].includes(x.id)).length})`,x.id)).join('')||'Belum ada kategori.'}</div>`;
 if(c){const rest=songs.filter(s=>!s[key()].includes(cur)&&(tab==='cat'||s.fav));
  h+=`<h3>${E(c.nama)}</h3><div class="mrow">${btn('ren','Ganti nama',cur)}${btn('delcat','Hapus kategori',cur)}</div>
  <select data-add aria-label="Tambah lagu ke kategori"><option value="">+ Tambah lagu${tab==='fcat'?' favorit':''} ke kategori ini</option>${rest.map(s=>`<option value="${E(s.id)}">${E(s.judul)} · ${E(s.penyanyi)}</option>`).join('')}</select>${search()}`}
 return h}

const sugView=()=>`<form data-f="sug"><label>Judul lagu<input name="judul" required maxlength="100"></label><label>Penyanyi<input name="penyanyi" required maxlength="100"></label><label>Link musik<input name="link" type="url" required placeholder="https://open.spotify.com/..."></label><button class="btn sm">Kirim saran</button></form>
 <ul>${sugs.map(s=>`<li><b>${E(s.judul)}</b><small>${E(s.penyanyi)}</small><a href="${E(s.link)}" target="_blank" rel="noopener noreferrer">${E(s.link)}</a><div class="mrow">${btn('delsug','Hapus',s.id)}</div></li>`).join('')||'<li>Belum ada saran lagu. Tulis yang pertama ♡</li>'}</ul>`;

function render(){
 $b('[data-tabs]').innerHTML=Object.entries(TABS).map(([k,v])=>`<button type="button" class="btn ghost sm" data-a="tab" data-id="${k}" aria-pressed="${k===tab}">${v}</button>`).join('');
 $b('[data-body]').innerHTML=tab==='pl'?'<div data-plm></div>':tab==='sug'?sugView():isCat()?catView():(tab==='lib'?songForm():'')+search()}

async function refresh(){
 const [a,b,c]=await Promise.all(['songs','cats','sug'].map(s=>read(s)));
 songs=a.filter(s=>s?.id&&s.judul).map(s=>({...s,cats:s.cats||[],favCats:s.favCats||[],cover:cover(s)}));
 cats=b.filter(x=>x?.id&&x.nama);sugs=c.filter(x=>x?.link&&/^https:/.test(x.link));
 P.sync(new Map(songs.map(s=>[s.id,s])));render()}

async function addCat(nama,k){nama=nama.trim();
 if(!nama)throw new Error('Isi nama kategori dulu.');
 if(cats.some(c=>c.kind===k&&low(c.nama)===low(nama)))throw new Error('Nama kategori itu sudah ada.');
 const c={id:uid(),nama,kind:k};await write([['cats','put',c]]);cats.push(c);return c}

const playable=f=>new Promise(ok=>{const a=new Audio(),u=URL.createObjectURL(f);
 const end=v=>{if(v===true)v=a.duration||true;clearTimeout(t);a.onloadedmetadata=a.onerror=null;a.removeAttribute('src');URL.revokeObjectURL(u);ok(v)},t=setTimeout(end,8000,false);
 a.preload='metadata';a.onloadedmetadata=()=>end(true);a.onerror=()=>end(false);a.src=u});

async function submit(form){const v=form.elements,type=form.dataset.f;
 if(type==='cat'){cur=(await addCat(v.nama.value,kind())).id;await refresh();return say('Kategori dibuat ♡')}
 const judul=v.judul.value.trim(),penyanyi=v.penyanyi.value.trim();
 if(!judul||!penyanyi)throw new Error('Judul dan penyanyi wajib diisi.');
 const same=x=>low(x.judul)===low(judul)&&low(x.penyanyi)===low(penyanyi);
 if(type==='sug'){let u;try{u=new URL(v.link.value.trim())}catch{throw new Error('Link tidak valid.')}
  if(u.protocol!=='https:'||u.pathname.length<2||!HOSTS.some(h=>u.hostname===h||u.hostname.endsWith('.'+h)))throw new Error('Gunakan link https dari YouTube, Spotify, Apple Music, SoundCloud, Deezer, JOOX, TIDAL, atau Bandcamp.');
  if(sugs.some(x=>x.link===u.href||same(x)))throw new Error('Saran itu sudah ada.');
  await write([['sug','put',{id:uid(),judul,penyanyi,link:u.href}]]);await refresh();return say('Saran tersimpan ♡')}
 const f=v.audio.files[0],img=v.img.files[0],id=edit?.id||uid();
 if(!edit&&!f)throw new Error('Pilih file audio dulu.');
 if(songs.some(x=>x.id!==id&&same(x)))throw new Error('Lagu dengan judul dan penyanyi itu sudah ada.');
 if(img&&!img.type.startsWith('image/'))throw new Error('Sampul harus berupa gambar.');
 say('Menyimpan...');
 let dur;if(f&&f.size>50e6)throw new Error('Ukuran file maksimal 50 MB.');
 if(f&&(!/\.(mp3|m4a|wav|ogg)$/i.test(f.name)||!(dur=await playable(f))))throw new Error('File tidak didukung atau tidak bisa diputar di browser ini.');
 const old=songs.find(x=>x.id===id)||{fav:false,favCats:[]};
 const s={...old,dur:f?dur:old.dur,id,judul,penyanyi,img:img||old.img||null,cats:[...form.querySelectorAll('[name=kat]:checked')].map(x=>x.value),moods:[...form.querySelectorAll('[name=mood]:checked')].map(x=>x.value),acts:[...form.querySelectorAll('[name=act]:checked')].map(x=>x.value),genres:[...form.querySelectorAll('[name=genre]:checked')].map(x=>x.value)};
 await write(f?[put(s),['files','put',{id,blob:f}]]:[put(s)]);
 if(img)drop(id);edit=null;await refresh();P.plSave?.(form,id);say('Lagu tersimpan ♡')}

async function act(a,id){const s=songs.find(x=>x.id===id),c=cats.find(x=>x.id===id);
 if(a==='tab'){tab=id;q=cur='';edit=null;say('');return render()}
 if(a==='open'){cur=id;q='';return render()}
 if(a==='cancel'){edit=null;return render()}
 if(a==='edit'){edit=s;tab='lib';q='';render();return $b('details').scrollIntoView({block:'nearest'})}
 if(a==='next'||a==='add')return P.queue(songs.find(x=>x.id===id),a==='next');
 if(a==='play'){const l=view();return P.play(cats.find(x=>x.id===cur)?.nama||TABS[tab],l,l.findIndex(x=>x.id===id))}
 if(a==='newcat'){const i=$b('[name=baru]'),n=await addCat(i.value,'c');$b('[data-cats]').insertAdjacentHTML('beforeend',chk(n,true));i.value='';return say('Kategori dibuat ♡')}
 if(a==='fav'){const fav=!s.fav;await write([put({...s,fav,favCats:fav?s.favCats:[]})])}
 if(a==='out')await write([put({...s,[key()]:s[key()].filter(x=>x!==cur)})]);
 if(a==='del'){if(!confirm(`Hapus permanen "${s.judul}" beserta filenya?`))return;await write([['songs','delete',id],['files','delete',id]]);drop(id);if(edit?.id===id)edit=null}
 if(a==='ren'){const n=prompt('Nama baru kategori:',c.nama)?.trim();if(!n)return;
  if(cats.some(x=>x.id!==id&&x.kind===c.kind&&low(x.nama)===low(n)))throw new Error('Nama kategori itu sudah ada.');
  await write([['cats','put',{...c,nama:n.slice(0,50)}]])}
 if(a==='delcat'){if(!confirm(`Hapus kategori "${c.nama}"? Lagunya tetap ada.`))return;const k=key();
  await write([['cats','delete',id],...songs.filter(x=>x[k].includes(id)).map(x=>put({...x,[k]:x[k].filter(y=>y!==id)}))]);cur=''}
 if(a==='delsug'){if(!confirm('Hapus saran ini?'))return;await write([['sug','delete',id]])}
 await refresh()}

// satu antrean agar klik ganda tidak menyimpan dua kali
async function run(fn){if(busy)return;busy=true;try{await ready;await fn()}catch(e){say(e?.name==='QuotaExceededError'?'Penyimpanan perangkat penuh. Hapus beberapa lagu lalu coba lagi.':e?.message||'Penyimpanan gagal.')}finally{busy=false}}
box.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){say('');run(()=>act(b.dataset.a,b.dataset.id))}});
box.addEventListener('submit',e=>{e.preventDefault();run(()=>submit(e.target))});
box.addEventListener('input',e=>{if(e.target.matches('[data-q]')){q=e.target.value;shownL=100;$b('[data-list]').innerHTML=rows();$b('[data-more]').innerHTML=moreBtn()}});
const again=()=>{$b('[data-all]')?.setAttribute('aria-pressed',!Object.values(mf).some(Boolean));shownL=100;$b('[data-list]').innerHTML=rows();$b('[data-more]').innerHTML=moreBtn()};
box.addEventListener('change',e=>{const x=e.target;if(x.dataset.f){mf[x.dataset.f]=x.value;again()}else if('sort' in x.dataset){msort=x.value;again()}});
box.addEventListener('click',e=>{if(e.target.closest('[data-clear],[data-all]')){for(const k in mf)delete mf[k];for(const x of box.querySelectorAll('[data-f]'))x.value='';return again()}if(e.target.closest('[data-a=tab],[data-a=open]')){shownL=100;return}if(!e.target.closest('[data-lmore]'))return;const from=shownL;shownL+=100;$b('[data-list]').insertAdjacentHTML('beforeend',rows(from));$b('[data-more]').innerHTML=moreBtn()},true);
box.addEventListener('change',e=>{if(e.target.matches('[data-add]')&&e.target.value)run(async()=>{const s=songs.find(x=>x.id===e.target.value),k=key();await write([put({...s,[k]:[...new Set([...s[k],cur])]})]);await refresh()})});
render();run(refresh);
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
