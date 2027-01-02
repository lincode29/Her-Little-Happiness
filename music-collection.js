/* Koleksi utama: Semua, Favorit, Playlist. Data dan pemutar memakai modul yang sudah ada. */
(()=>{
const $=s=>document.querySelector(s),P=window.HLHM,w=$('#music .wrap'),box=$('#mCol');if(!P||!box)return;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),low=s=>String(s).toLowerCase();
const bar=document.createElement('nav');bar.className='mc-top';bar.setAttribute('aria-label','Koleksi musik');
bar.innerHTML=['Semua','Favorit','Playlist','Unduhan'].map(n=>`<button type="button" data-t="${n}" aria-pressed="false">${n}</button>`).join('');w.querySelector('h2').after(bar);
const rows=()=>P.allRows?.()||[],rid=r=>r.track.sid||r.track.id,lists=()=>P.lists?.()||{};
const SORT={pl:['Urutan playlist',()=>0],...P.SORTS,last:['Terakhir diputar',(a,b)=>(b.at||0)-(a.at||0)]};
const count=s=>s.sel.size;
const fits=(r,s)=>P.match(r,s.sel),found=(r,q)=>low([r.title,r.artist,...r.cats].join(' ')).includes(low(q));
const inList=n=>{const a=rows();return(lists()[n]||[]).map(i=>a.find(r=>rid(r)===i)).filter(Boolean)};
const B=(c,t,v='',l='')=>`<button type="button" class="btn ghost sm" data-c="${c}" data-v="${E(v)}"${l?` aria-label="${l}"`:''}>${t}</button>`;
const art=(src,i)=>src?`<img class="mc-cv" src="${E(src)}" alt="">`:`<i class="mc-cv">${i}</i>`;
function view(box,tab){let pl='',shown=[],adding=false;const S={};for(const n of['Semua','Favorit','Playlist'])S[n]={q:'',sort:'new',sel:new Set};
/* tombol lagu sama dengan Musik Publik: Favorit, Antrean, Putar, Berikutnya, Playlist */
   const tools=(r,i)=>{const id=rid(r);return P.acts5(id,r.fav,`<button type="button" class="btn sm mc-play" data-a="play" data-id="${E(id)}" aria-label="Putar atau jeda" title="Putar atau jeda">▶</button>`).replace(/data-a="(\w+)"/g,(_,a)=>`data-c="${a}" data-v="${i}"`)};
   const card=(r,i)=>`<li class="ms-row">${art(r.cover,'🎵')}<span><b>${E(r.title)}</b><small>${E(r.artist)}</small><small>${E([...r.cats,...r.moods,...r.acts].join(' · '))}</small></span><div class="mc-act">${tools(r,i)}<details class="mc-menu"><summary aria-label="Menu lagu">⋮</summary><div>${B('next','Putar berikutnya',i)}${B('add','Tambah ke antrean',i)}${B('fav',r.fav?'Hapus dari favorit':'Tambah ke favorit',i)}<button type="button" class="btn ghost sm" data-plx="${E(rid(r))}">Tambah ke playlist</button>${tab==='Playlist'?B('out','Keluarkan',i):''}</div></details></div></li>`;
function results(){const s=S[tab],res=box.querySelector('[data-res]');
 if(tab==='Playlist'&&!pl){const L=Object.keys(lists()).map(n=>({n,songs:inList(n)})).filter(p=>(low(p.n).includes(low(s.q))||p.songs.some(r=>found(r,s.q)))&&(!count(s)||p.songs.some(r=>fits(r,s))));
  if(s.sort==='az')L.sort((a,b)=>a.n.localeCompare(b.n));else if(s.sort==='new')L.reverse();if(s.sort==='za')L.sort((a,b)=>b.n.localeCompare(a.n));
  res.innerHTML=`<p role="status">${L.length} playlist</p>${B('mk','+ Playlist baru')}<ul>${L.map(p=>`<li class="ms-row">${art(p.songs.find(r=>r.cover)?.cover,'📁')}<span><b>${E(p.n)}</b><small>${p.songs.length} lagu</small><small>${E(P.plMeta(p.n).d||'')}</small></span>${B('open','Buka',p.n)}</li>`).join('')}</ul>${L.length?'':'<p>Belum ada playlist yang cocok ♡</p>'}`;return}
 let a=tab==='Playlist'?inList(pl):rows();if(tab==='Favorit')a=a.filter(r=>r.fav);
 if(tab!=='Playlist')a=a.filter((r,i)=>a.findIndex(x=>low(x.title+'|'+x.artist)===low(r.title+'|'+r.artist))===i);
 shown=a.filter(r=>fits(r,s)&&found(r,s.q)).sort(SORT[s.sort][1]);
 res.innerHTML=`${tab==='Playlist'?`<h3>${E(pl)}</h3><div class="mrow">${B('back','‹ Semua playlist')}${B('all','▶ Putar semua')}${B('ren','Ganti nama')}${B('del','Hapus playlist')}${B('desc','Ubah deskripsi')}${B('more',adding?'Selesai menambah':'＋ Tambah lagu')}</div><p>${E(P.plMeta(pl).d||'')}</p>${adding?`<ul>${rows().filter(r=>!(lists()[pl]||[]).includes(rid(r))).map(r=>`<li class="ms-row">${art(r.cover,'🎵')}<span><b>${E(r.title)}</b><small>${E(r.artist)}</small></span>${B('put','＋',rid(r),'Tambah')}</li>`).join('')||'<li>Semua lagu sudah ada.</li>'}</ul>`:''}`:''}<p role="status">${shown.length} lagu</p><ul>${shown.map(card).join('')}</ul>${shown.length?'':`<p>${tab==='Favorit'?'Belum ada favorit yang cocok ♡':'Belum ada lagu yang cocok ♡'}</p>`}`}
function render(){const s=S[tab],opts=tab==='Playlist'?(pl?['pl',...Object.keys(P.SORTS),'last']:['new','old','az','za']):[...Object.keys(P.SORTS),'last'],x=box.querySelector('.hlh-chips')?.scrollLeft||0;
 const base=tab==='Playlist'?(pl?inList(pl):Object.keys(lists()).flatMap(inList)):tab==='Favorit'?rows().filter(r=>r.fav):rows();
 box.innerHTML=`<h3>${tab}</h3>${P.chips(base,s.sel)}<div class="mc-bar"><input type="search" class="ms-q" placeholder="Cari judul, artis, kategori, playlist" aria-label="Cari koleksi" value="${E(s.q)}"><label class="mc-sort" title="Urutkan">${P.SORTICON}<select aria-label="Urutkan">${opts.map(k=>`<option value="${k}"${k===s.sort?' selected':''}>${SORT[k][0]}</option>`).join('')}</select></label></div><div data-res></div>`;box.querySelector('.hlh-chips').scrollLeft=x;results()}
box.onclick=async e=>{const b=e.target.closest('button');if(!b||b.dataset.plx)return;const{c,v,f}=b.dataset,s=S[tab],r=shown[v],L=lists();
 if(f!==undefined)P.pick(s.sel,f);
 if(c==='play')return P.play(tab,shown.map(x=>({...x.track})),+v);
 if(c==='all')return shown.length&&P.play(pl,shown.map(x=>({...x.track})),0);
 if(c==='add'||c==='next')return P.queue({...r.track},c==='next');
 if(c==='fav')await r.toggle?.();
 if(c==='open'){pl=v;s.sort='pl';adding=false}
 if(c==='back'){pl='';s.sort='new'}
 if(c==='more')adding=!adding;
 if(c==='put')P.setList(pl,[...new Set([...L[pl],v])]);
 if(c==='desc'){const d=prompt('Deskripsi playlist:',P.plMeta(pl).d||'');if(d!==null)P.plSet(pl,'d',d.trim().slice(0,200))}
 if(c==='mk'||c==='ren'){const n=prompt('Nama playlist:')?.trim().slice(0,40);if(!n)return;if(Object.hasOwn(L,n))return P.toast('Nama itu sudah dipakai.');P.setList(n,c==='ren'?L[pl]:[]);if(c==='ren'){P.plSet(n,'d',P.plMeta(pl).d||'');P.setList(pl);pl=n}P.plSet(n,'at',Date.now())}
 if(c==='del'){if(!confirm('Hapus playlist ini? Lagunya tidak ikut terhapus.'))return;P.plSet(pl,'d','');P.setList(pl);pl='';s.sort='new'}
 if(c==='out')P.setList(pl,L[pl].filter(i=>i!==rid(r)));
 render()};
box.oninput=e=>{if(e.target.type==='search'){S[tab].q=e.target.value;results()}};
box.onchange=e=>{if(e.target.tagName==='SELECT'){S[tab].sort=e.target.value;results()}};
return{box,render,set:t=>{tab=t;render()}}}
const main=view(box,'Semua'),mine=view(document.createElement('div'),'Playlist');
const mark=n=>{for(const b of bar.children)b.setAttribute('aria-pressed',b.dataset.t===n)};
const hist=document.createElement('div');hist.className='card';hist.id='mHist';$('.ms-now').append(hist);
const drawH=()=>{const a=rows().filter(r=>r.at).sort(SORT.last[1]).slice(0,5);hist.innerHTML='<h3>Terakhir diputar</h3>'+(a.map((r,i)=>`<div class="qrow" data-id="${E(rid(r))}"><span>${E(r.title)}, ${E(r.artist)}</span><button type="button" data-i="${i}" aria-label="Putar lagi">▶</button></div>`).join('')||'<p>Belum ada riwayat.</p>');hist.onclick=e=>{const b=e.target.closest('button[data-i]');if(b)P.play('Terakhir diputar',a.map(r=>({...r.track})),+b.dataset.i)}};
bar.onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t,u=t==='Unduhan',dl=$('#mOffPub');P.showTab(6);mark(t);box.hidden=u;if(dl)dl.hidden=!u;b.scrollIntoView({block:'nearest',inline:'nearest'});if(u)return;main.set(t);P.reload?.().then(main.render)};
P.onTab=k=>{if(k!==6)mark('');if(k===0)drawH()};
const mount=()=>{const h=$('.mx [data-plm]');if(h&&!h.firstChild){h.append(mine.box);mine.render()}};
const refresh=pub=>{drawH();mount();if(pub&&mine.box.isConnected)mine.render();if(box.closest('.ms-p').hidden)return;const f=document.activeElement;f?.type!=='search'&&main.render()};
for(const q of['[data-pub]','.mx']){const t=$(q);if(t)new MutationObserver(()=>refresh(q==='[data-pub]')).observe(t,{childList:true,subtree:true})}
drawH();
/* Sticky tepat di bawah header: jaraknya dihitung dari tinggi header sebenarnya. */
const head=$('.nav'),gbar=$('#gbar');let top=0;
const stick=()=>bar.classList.toggle('stuck',scrollY>0&&!!bar.offsetParent&&bar.getBoundingClientRect().top<=top+1);
const measure=()=>{const g=gbar.hidden?0:(parseFloat(getComputedStyle(gbar).top)||0)+gbar.offsetHeight;top=Math.max(head.offsetHeight,g)+6;bar.style.top=top+'px';stick()};
const ro=new ResizeObserver(measure);ro.observe(head);ro.observe(gbar);
addEventListener('scroll',stick,{passive:true});addEventListener('resize',measure);measure();
/* Ganti tab saat menempel: isi baru mulai tepat di bawah tab. */
bar.addEventListener('click',e=>{if(!e.target.closest('button')||!bar.classList.contains('stuck'))return;const y=scrollY+box.closest('.ms-p').getBoundingClientRect().top-top-bar.offsetHeight-12;if(y<scrollY)scrollTo({top:y,behavior:'instant'})});
})();
