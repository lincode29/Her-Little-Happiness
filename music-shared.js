/* Perpustakaan bersama (Supabase). Memakai pemutar Music Corner yang sudah ada, jadi hanya satu audio berbunyi. */
(()=>{
const C=window.HLH_SUPABASE,P=window.HLHM,card=document.querySelector('#music .card');if(!C||!P||!card)return;
const KIND={category:'Kategori',mood:'Mood',activity:'Aktivitas'},ICON={category:'🎵',mood:'💗',activity:'🌷'},KEY='hlh_shared_music';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let songs=[],tags=[],pick={},view='all',note='Memuat...',my={fav:[],lists:{}};
try{my={...my,...JSON.parse(localStorage.getItem(KEY))}}catch{}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(my))}catch{note='Penyimpanan perangkat tidak tersedia.'}};
const box=document.createElement('div');box.className='card';card.after(box);
const url=p=>C.url+'/storage/v1/object/public/music/'+p;
const get=async q=>{const r=await fetch(C.url+'/rest/v1/'+q,{headers:{apikey:C.anonKey}});if(!r.ok)throw new Error();return r.json()};
const ids=s=>s.music_song_tags.map(x=>x.tag_id);
const match=()=>songs.filter(s=>Object.values(pick).every(t=>ids(s).includes(t))&&(view==='all'||(view==='fav'?my.fav:my.lists[view.slice(2)]||[]).includes(s.id)));
const b=(a,t,id='',on=false)=>`<button type="button" class="btn ghost sm" data-a="${a}" data-id="${E(id)}" aria-pressed="${on}">${t}</button>`;
function draw(){const l=match();
 box.innerHTML=`<h3>Perpustakaan Bersama</h3>`+Object.entries(KIND).map(([k,v])=>`<p>Jelajahi menurut ${v}</p><div class="mrow">${tags.filter(t=>t.kind===k).map(t=>b('tag',`${pick[k]===t.id?'✓ ':''}${ICON[k]} ${E(t.name)} (${songs.filter(s=>ids(s).includes(t.id)).length})`,t.id,pick[k]===t.id)).join('')}</div>`).join('')+
 `<div class="mrow">${b('clear','Hapus filter')}${b('view','Semua','all',view==='all')}${b('view','❤️ Favorit','fav',view==='fav')}${Object.keys(my.lists).map(n=>b('view','📁 '+E(n),'p:'+n,view==='p:'+n)).join('')}${b('new','+ Playlist')}${view.startsWith('p:')?b('ren','Ganti nama')+b('del','Hapus playlist'):''}</div><p role="status">${note||(l.length?'':'Belum ada lagu yang cocok ♡')}</p><ul>`+
 l.map(s=>`<li>${s.cover_path?`<img src="${url(s.cover_path)}" alt="" width="56" height="56">`:''}<b>${E(s.title)}</b><small>${E(s.artist)}</small><div class="mrow">${b('play','▶ Putar',s.id)}${b('next','⏭ Berikutnya',s.id)}${b('add','+ Antrean',s.id)}${b('fav',my.fav.includes(s.id)?'❤️':'🤍',s.id)}${Object.keys(my.lists).length?`<select data-add="${s.id}" aria-label="Atur playlist"><option value="">Playlist…</option>${Object.entries(my.lists).map(([n,a])=>`<option value="${E(n)}">${a.includes(s.id)?'Keluarkan dari ':'Tambah ke '}${E(n)}</option>`).join('')}</select>`:''}</div></li>`).join('')+'</ul>'}
const toggle=(a,id)=>a.includes(id)?a.filter(x=>x!==id):[...a,id];
box.onclick=e=>{const el=e.target.closest('[data-a]');if(!el)return;const{a,id}=el.dataset,cur=view.slice(2);
 if(a==='tag'){const t=tags.find(x=>x.id===id);if(pick[t.kind]===id)delete pick[t.kind];else pick[t.kind]=id}
 if(a==='clear')pick={};if(a==='view')view=id;
 if(a==='play'){const l=match();return P.play('Perpustakaan Bersama',l.map(s=>({sid:s.id,judul:s.title,penyanyi:s.artist,audio:url(s.audio_path),cover:s.cover_path&&url(s.cover_path)})),l.findIndex(s=>s.id===id))}
 if(a==='next'||a==='add'){const s=songs.find(x=>x.id===id);return P.queue({sid:s.id,judul:s.title,penyanyi:s.artist,audio:url(s.audio_path),cover:s.cover_path&&url(s.cover_path)},a==='next')}
 if(a==='fav')my.fav=toggle(my.fav,id);
 if(a==='new'||a==='ren'){const n=prompt('Nama playlist:')?.trim().slice(0,40);if(!n||my.lists[n])return;my.lists[n]=a==='ren'?my.lists[cur]:[];if(a==='ren')delete my.lists[cur];view='p:'+n}
 if(a==='del'){if(!confirm('Hapus playlist ini?'))return;delete my.lists[cur];view='all'}
 keep();draw()};
box.onchange=e=>{const s=e.target.dataset.add,n=e.target.value;if(s&&n){my.lists[n]=toggle(my.lists[n],s);keep();draw()}};
draw();
const item=s=>({sid:s.id,judul:s.title,penyanyi:s.artist,audio:url(s.audio_path),cover:s.cover_path&&url(s.cover_path)});
let seq=0;
const load=()=>{const n=++seq;return Promise.all([get('music_tags?select=*&order=name'),get('music_songs?select=*,music_song_tags(tag_id)&published=is.true&order=title')]).then(([t,s])=>{if(n!==seq)return;tags=t;songs=s;note=''}).catch(()=>{if(n===seq)note='Perpustakaan bersama belum bisa dimuat.'}).finally(()=>{if(n===seq)draw()})};
P.src.publik=()=>songs.map(s=>{const of=k=>tags.filter(t=>t.kind===k&&ids(s).includes(t.id)).map(t=>t.name);return{key:'p'+s.id,title:s.title,artist:s.artist,cover:s.cover_path&&url(s.cover_path),cats:of('category'),moods:of('mood'),acts:of('activity'),from:'Musik Publik',added:Date.parse(s.created_at)||0,fav:my.fav.includes(s.id),track:item(s),toggle:()=>{my.fav=toggle(my.fav,s.id);keep();draw()}}});
P.lists=()=>my.lists;P.setList=(n,a)=>{if(a)my.lists[n]=a;else delete my.lists[n];keep();draw()};
P.reload=load;P.sharedError=()=>note;load();
})();
