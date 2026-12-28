/* Perpustakaan bersama (Supabase). Memakai pemutar Music Corner yang sudah ada, jadi hanya satu audio berbunyi. */
(()=>{
const C=window.HLH_SUPABASE,P=window.HLHM,card=document.querySelector('#music .card');if(!C||!P||!card)return;
const KIND={category:'Kategori',mood:'Mood',activity:'Aktivitas'},ICON={category:'🎵',mood:'💗',activity:'🌷'},KEY='hlh_shared_music';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const open={};let songs=[],tags=[],pick={},view='all',note='Memuat...',my={fav:[],lists:{}};
try{my={...my,...JSON.parse(localStorage.getItem(KEY))}}catch{}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(my))}catch{note='Penyimpanan perangkat tidak tersedia.'}};
const box=document.createElement('div');box.className='card';card.after(box);box.dataset.pub=1;
let hd={t:'Perpustakaan Bersama',d:'Lagu pilihan dari pemilik website'};try{hd={...hd,...JSON.parse(localStorage.getItem('hlh_pub_head'))}}catch{}
const url=p=>C.url+'/storage/v1/object/public/music/'+p;
const get=async q=>{const r=await fetch(C.url+'/rest/v1/'+q,{headers:{apikey:C.anonKey}});if(!r.ok)throw new Error();return r.json()};
const ids=s=>s.music_song_tags.map(x=>x.tag_id);
const match=()=>songs.filter(s=>Object.values(pick).every(a=>a.some(t=>ids(s).includes(t)))&&(view==='all'||(view==='fav'?my.fav:my.lists[view.slice(2)]||[]).includes(s.id)));
const b=(a,t,id='',on=false)=>`<button type="button" class="btn ghost sm" data-a="${a}" data-id="${E(id)}" aria-pressed="${on}">${t}</button>`;
function draw(){const l=match();
 box.innerHTML=`<div class="mc-head">${l[0]?.cover_path?`<img src="${url(l[0].cover_path)}" alt="">`:'<i>🌸</i>'}<div><h3>${E(hd.t)}</h3><p>${E(hd.d)}, ${l.length} lagu</p><div class="mrow">${l.length?b('play','▶ Putar semua',l[0].id)+b('all','+ Antrean semua'):''}${b('edit','✏️ Edit')}<a class="btn ghost sm" href="admin-music.html">+ Tambah lagu (admin)</a></div></div></div>`+Object.entries(KIND).map(([k,v])=>`<details class="acc" data-acc="${k}"${open[k]?' open':''}><summary>${ICON[k]} ${v}${pick[k]?` <b class="mc-n">${pick[k].length}</b>`:''}</summary><div class="mrow">${tags.filter(t=>t.kind===k).map(t=>{const on=!!pick[k]?.includes(t.id);return b('tag',`${on?'✓ ':''}${E(t.name)} (${songs.filter(s=>ids(s).includes(t.id)).length})`,t.id,on)}).join('')||'Belum ada pilihan.'}</div></details>`).join('')+`<div class="mrow">${b('apply','Terapkan filter')}${b('reset','Reset filter')}${b('clear','Hapus semua pilihan')}</div><div class="mrow">${b('view','Semua','all',view==='all')}${b('view','❤️ Favorit','fav',view==='fav')}${Object.keys(my.lists).map(n=>b('view','📁 '+E(n),'p:'+n,view==='p:'+n)).join('')}${b('new','+ Playlist')}${view.startsWith('p:')?b('ren','Ganti nama')+b('del','Hapus playlist'):''}</div>${recs()}<p role="status">${note||(l.length?'':'Belum ada lagu yang cocok ♡')}</p><ul>`+
 l.map(s=>`<li class="ms-row">${s.cover_path?`<img class="mc-cv" src="${url(s.cover_path)}" alt="">`:'<i class="mc-cv">🎵</i>'}<span><b>${E(s.title)}</b><small>${E(s.artist)}</small></span><div class="mc-act">${b('play','▶',s.id)}${b('fav',my.fav.includes(s.id)?'❤️':'🤍',s.id)}${b('add','＋ Antrean',s.id)}<details class="mc-menu"><summary aria-label="Menu lagu">⋮</summary><div>${b('next','Putar berikutnya',s.id)}${b('info','Detail',s.id)}${Object.keys(my.lists).length?`<select data-add="${s.id}" aria-label="Atur playlist"><option value="">Playlist…</option>${Object.entries(my.lists).map(([n,a])=>`<option value="${E(n)}">${a.includes(s.id)?'Keluarkan dari ':'Tambah ke '}${E(n)}</option>`).join('')}</select>`:''}</div></details></div></li>`).join('')+'</ul>'}
const recs=()=>{const liked=songs.filter(s=>my.fav.includes(s.id)).flatMap(ids),score=s=>ids(s).filter(t=>liked.includes(t)).length;const r=songs.filter(s=>!my.fav.includes(s.id)).sort((a,z)=>score(z)-score(a)||String(z.created_at).localeCompare(String(a.created_at))).slice(0,3);return r.length?`<p>✨ Rekomendasi untukmu</p><div class="mc-f">${r.map(s=>b('rec','▶ '+E(s.title),s.id)).join('')}</div>`:''};
const toggle=(a,id)=>a.includes(id)?a.filter(x=>x!==id):[...a,id];
box.addEventListener('toggle',e=>{const k=e.target.dataset?.acc;if(k)open[k]=e.target.open},true);
box.onclick=e=>{const el=e.target.closest('[data-a]');if(!el)return;const{a,id}=el.dataset,cur=view.slice(2);
 if(a==='tag'){const t=tags.find(x=>x.id===id);const n=toggle(pick[t.kind]||[],id);if(n.length)pick[t.kind]=n;else delete pick[t.kind]}
 if(a==='rec')return P.play('Rekomendasi',[item(songs.find(x=>x.id===id))],0);
 if(a==='apply'){for(const k in open)open[k]=false;draw();return box.querySelector('ul')?.scrollIntoView({block:'center'})}
 if(a==='reset'){pick={};view='all';for(const k in open)open[k]=false}
 if(a==='all')return match().forEach(s=>P.queue(item(s)));
 if(a==='info'){const s=songs.find(x=>x.id===id);note=`${s.title}, ${s.artist}. ${ids(s).map(i=>tags.find(t=>t.id===i)?.name).filter(Boolean).join(', ')}`;draw();note='';return}
 if(a==='edit'){const t=prompt('Nama playlist:',hd.t);if(t===null)return;const d=prompt('Deskripsi:',hd.d);hd={t:t.trim().slice(0,40)||hd.t,d:(d??hd.d).trim().slice(0,200)};try{localStorage.setItem('hlh_pub_head',JSON.stringify(hd))}catch{}}
 if(a==='clear')pick={};if(a==='view')view=id;
 if(a==='play'){const l=match();return P.play('Perpustakaan Bersama',l.map(s=>({sid:s.id,judul:s.title,penyanyi:s.artist,audio:url(s.audio_path),cover:s.cover_path&&url(s.cover_path)})),l.findIndex(s=>s.id===id))}
 if(a==='next'||a==='add'){const s=songs.find(x=>x.id===id);return P.queue({sid:s.id,judul:s.title,penyanyi:s.artist,audio:url(s.audio_path),cover:s.cover_path&&url(s.cover_path)},a==='next')}
 if(a==='fav')my.fav=toggle(my.fav,id);
 if(a==='new'||a==='ren'){const n=prompt('Nama playlist:')?.trim().slice(0,40);if(!n||my.lists[n])return;my.lists[n]=a==='ren'?my.lists[cur]:[];if(a==='ren')delete my.lists[cur];view='p:'+n}
 if(a==='del'){if(!confirm('Hapus playlist ini?'))return;delete my.lists[cur];view='all'}
 keep();draw()};
box.onchange=e=>{const s=e.target.dataset.add,n=e.target.value;if(s&&n){my.lists[n]=toggle(my.lists[n],s);keep();draw()}};
P.tagNames=k=>tags.filter(t=>t.kind==={cats:'category',moods:'mood',acts:'activity'}[k]).map(t=>t.name);
draw();
const item=s=>({sid:s.id,judul:s.title,penyanyi:s.artist,audio:url(s.audio_path),cover:s.cover_path&&url(s.cover_path)});
let seq=0;
const load=()=>{const n=++seq;return Promise.all([get('music_tags?select=*&order=name'),get('music_songs?select=*,music_song_tags(tag_id)&published=is.true&order=title')]).then(([t,s])=>{if(n!==seq)return;tags=t;songs=s;note=''}).catch(()=>{if(n===seq)note='Perpustakaan bersama belum bisa dimuat.'}).finally(()=>{if(n===seq)draw()})};
P.src.publik=()=>songs.map(s=>{const of=k=>tags.filter(t=>t.kind===k&&ids(s).includes(t.id)).map(t=>t.name);return{key:'p'+s.id,title:s.title,artist:s.artist,cover:s.cover_path&&url(s.cover_path),cats:of('category'),moods:of('mood'),acts:of('activity'),from:'Musik Publik',added:Date.parse(s.created_at)||0,fav:my.fav.includes(s.id),track:item(s),toggle:()=>{my.fav=toggle(my.fav,s.id);keep();draw()}}});
P.lists=()=>my.lists;P.setList=(n,a)=>{if(a)my.lists[n]=a;else delete my.lists[n];keep();draw()};
P.reload=load;P.sharedError=()=>note;load();
})();
