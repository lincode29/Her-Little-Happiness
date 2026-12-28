/* Koleksi utama: Semua, Favorit, Playlist. Data dan pemutar memakai modul yang sudah ada. */
(()=>{
const $=s=>document.querySelector(s),P=window.HLHM,w=$('#music .wrap'),box=$('#mCol');if(!P||!box)return;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),low=s=>String(s).toLowerCase();
const S={};for(const n of['Semua','Favorit','Playlist'])S[n]={q:'',sort:'new',open:false,sel:{cats:new Set,moods:new Set,acts:new Set}};
let tab='Semua',pl='',shown=[];
const bar=document.createElement('nav');bar.className='mc-top';bar.setAttribute('aria-label','Koleksi musik');
bar.innerHTML=Object.keys(S).map(n=>`<button type="button" data-t="${n}" aria-pressed="false">${n}</button>`).join('');w.querySelector('h2').after(bar);
const rows=()=>P.allRows?.()||[],rid=r=>r.track.sid||r.track.id,lists=()=>P.lists?.()||{};
const SORT={pl:['Urutan playlist',()=>0],new:['Terbaru',(a,b)=>b.added-a.added],old:['Terlama',(a,b)=>a.added-b.added],az:['A–Z',(a,b)=>a.title.localeCompare(b.title)],last:['Terakhir diputar',(a,b)=>(b.at||0)-(a.at||0)]};
const count=s=>Object.values(s.sel).reduce((t,x)=>t+x.size,0);
const fits=(r,s)=>Object.entries(s.sel).every(([k,v])=>!v.size||r[k].some(x=>v.has(x))),found=(r,q)=>low([r.title,r.artist,...r.cats].join(' ')).includes(low(q));
const inList=n=>{const a=rows();return(lists()[n]||[]).map(i=>a.find(r=>rid(r)===i)).filter(Boolean)};
const B=(c,t,v='',l='')=>`<button type="button" class="btn ghost sm" data-c="${c}" data-v="${E(v)}"${l?` aria-label="${l}"`:''}>${t}</button>`;
const art=(src,i)=>src?`<img class="mc-cv" src="${E(src)}" alt="">`:`<i class="mc-cv">${i}</i>`;
const card=(r,i)=>`<li class="ms-row">${art(r.cover,'🎵')}<span><b>${E(r.title)}</b><small>${E(r.artist)}</small><small>${E([...r.cats,...r.moods,...r.acts].join(' · '))}</small></span><div class="mc-act">${B('play','▶',i,'Putar')}${B('fav',r.fav?'❤️':'🤍',i,'Favorit')}${B('add','＋ Antrean',i)}<details class="mc-menu"><summary aria-label="Menu lagu">⋮</summary><div>${B('next','Putar berikutnya',i)}${B('pl','Tambah ke playlist',i)}${tab==='Playlist'?B('out','Keluarkan',i):''}</div></details></div></li>`;
function results(){const s=S[tab],res=box.querySelector('[data-res]');
 if(tab==='Playlist'&&!pl){const L=Object.keys(lists()).map(n=>({n,songs:inList(n)})).filter(p=>(low(p.n).includes(low(s.q))||p.songs.some(r=>found(r,s.q)))&&(!count(s)||p.songs.some(r=>fits(r,s))));
  if(s.sort==='az')L.sort((a,b)=>a.n.localeCompare(b.n));else if(s.sort==='new')L.reverse();
  res.innerHTML=`<p role="status">${L.length} playlist</p>${B('mk','+ Playlist baru')}<ul>${L.map(p=>`<li class="ms-row">${art(p.songs.find(r=>r.cover)?.cover,'📁')}<span><b>${E(p.n)}</b><small>${p.songs.length} lagu</small></span>${B('open','Buka',p.n)}</li>`).join('')}</ul>${L.length?'':'<p>Belum ada playlist yang cocok ♡</p>'}`;return}
 let a=tab==='Playlist'?inList(pl):rows();if(tab==='Favorit')a=a.filter(r=>r.fav);
 if(tab!=='Playlist')a=a.filter((r,i)=>a.findIndex(x=>low(x.title+'|'+x.artist)===low(r.title+'|'+r.artist))===i);
 shown=a.filter(r=>fits(r,s)&&found(r,s.q)).sort(SORT[s.sort][1]);
 res.innerHTML=`${tab==='Playlist'?`<h3>${E(pl)}</h3><div class="mrow">${B('back','‹ Semua playlist')}${B('all','▶ Putar semua')}${B('ren','Ganti nama')}${B('del','Hapus playlist')}</div>`:''}<p role="status">${shown.length} lagu</p><ul>${shown.map(card).join('')}</ul>${shown.length?'':`<p>${tab==='Favorit'?'Belum ada favorit yang cocok ♡':'Belum ada lagu yang cocok ♡'}</p>`}`}
function render(){const s=S[tab],n=count(s),opts=tab==='Playlist'?(pl?['pl','az','new','old','last']:['new','old','az']):['new','old','az','last'];
 box.innerHTML=`<h3>${tab}</h3><input type="search" class="ms-q" placeholder="Cari judul, artis, kategori, playlist" aria-label="Cari koleksi" value="${E(s.q)}"><label>Urutkan <select>${opts.map(k=>`<option value="${k}"${k===s.sort?' selected':''}>${SORT[k][0]}</option>`).join('')}</select></label> <button type="button" class="btn ghost sm" data-c="flt" aria-expanded="${s.open}">⚙ Filter${n?` (${n})`:''} ${s.open?'▴':'▾'}</button><div class="mc-g"${s.open?'':' hidden'}>${P.filterHTML(rows(),(k,v)=>s.sel[k].has(v))}${n?B('reset','Reset filter'):''}</div><div data-res></div>`;results()}
box.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const{c,v,k}=b.dataset,s=S[tab],r=shown[v],L=lists();
 if(k){if(!s.sel[k].delete(v))s.sel[k].add(v)}
 if(c==='flt')s.open=!s.open;
 if(c==='reset')Object.values(s.sel).forEach(x=>x.clear());
 if(c==='play')return P.play(tab,shown.map(x=>({...x.track})),+v);
 if(c==='all')return shown.length&&P.play(pl,shown.map(x=>({...x.track})),0);
 if(c==='add'||c==='next')return P.queue({...r.track},c==='next');
 if(c==='fav')await r.toggle?.();
 if(c==='open'){pl=v;s.sort='pl'}
 if(c==='back'){pl='';s.sort='new'}
 if(c==='mk'||c==='ren'||c==='pl'){const n=prompt('Nama playlist:')?.trim().slice(0,40);if(!n)return;
  if(c==='pl')P.setList(n,[...new Set([...(L[n]||[]),rid(r)])]);else{if(Object.hasOwn(L,n))return;P.setList(n,c==='ren'?L[pl]:[]);if(c==='ren'){P.setList(pl);pl=n}}}
 if(c==='del'){if(!confirm('Hapus playlist ini?'))return;P.setList(pl);pl='';s.sort='new'}
 if(c==='out')P.setList(pl,L[pl].filter(i=>i!==rid(r)));
 render()};
box.oninput=e=>{if(e.target.type==='search'){S[tab].q=e.target.value;results()}};
box.onchange=e=>{if(e.target.tagName==='SELECT'){S[tab].sort=e.target.value;results()}};
const mark=n=>{for(const b of bar.children)b.setAttribute('aria-pressed',b.dataset.t===n)};
const hist=document.createElement('div');hist.className='card';hist.id='mHist';$('.ms-now').append(hist);
const drawH=()=>{const a=rows().filter(r=>r.at).sort(SORT.last[1]).slice(0,5);hist.innerHTML='<h3>Terakhir diputar</h3>'+(a.map((r,i)=>`<div class="qrow"><span>${E(r.title)}, ${E(r.artist)}</span><button type="button" data-i="${i}" aria-label="Putar lagi">▶</button></div>`).join('')||'<p>Belum ada riwayat.</p>');hist.onclick=e=>{const b=e.target.closest('button');if(b)P.play('Terakhir diputar',a.map(r=>({...r.track})),+b.dataset.i)}};
bar.onclick=e=>{const b=e.target.closest('button');if(!b)return;tab=b.dataset.t;P.showTab(6);mark(tab);render();P.reload?.().then(render)};
P.onTab=k=>{if(k!==6)mark('');if(k===0)drawH()};
const refresh=()=>{drawH();if(box.closest('.ms-p').hidden)return;const f=document.activeElement;f?.type==='search'&&box.contains(f)?results():render()};
for(const q of['[data-pub]','.mx']){const t=$(q);if(t)new MutationObserver(refresh).observe(t,{childList:true,subtree:true})}
drawH();
})();
