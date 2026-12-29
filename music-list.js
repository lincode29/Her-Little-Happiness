/* Urutan, filter, dan aksi baris lagu yang dipakai bersama. */
(()=>{
const P=window.HLHM,E=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const t=(x,k)=>String(x[k]||''),by=(k,d=1)=>(a,b)=>d*t(a,k).localeCompare(t(b,k))||t(a,'title').localeCompare(t(b,'title'));
const SORTS={new:['Terbaru',(a,b)=>(b.added||0)-(a.added||0)],old:['Terlama',(a,b)=>(a.added||0)-(b.added||0)],az:['Judul A–Z',by('title')],za:['Judul Z–A',by('title',-1)],aa:['Artis A–Z',by('artist')],ad:['Artis Z–A',by('artist',-1)]};
const svg=d=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON=svg('<path d="M8 4v16M4 8l4-4 4 4M16 20V4M12 16l4 4 4-4"/>');
const opt=(v,l,c)=>`<option value="${E(v)}"${v===c?' selected':''}>${E(l)}</option>`;
const LISTS={genres:['Kategori','Pop,Indie,R&B,Rock,Jazz,Classical,Acoustic,Instrumental,Other'],moods:['Mood','Happy,Sad,Relaxed,Calm,Romantic,Energetic,Motivational,Focused'],acts:['Aktivitas','Studying,Working,Relaxing,Sleeping,Exercising,Traveling,Reading,Daily Activities']};
const list=(k,extra=[])=>[...new Set([...LISTS[k][1].split(','),...(k==='genres'?[]:P[k]||[]),...extra])];
const ic=(a,label,d,id,attr)=>`<button type="button" ${attr} data-id="${E(id)}" title="${label}" aria-label="${label}">${svg(d)}</button>`;
Object.assign(P,{SORTS,SORTICON:ICON,list,
 sortUI:c=>`<label class="mc-sort" title="Urutkan">${ICON}<select data-sort aria-label="Urutkan">${Object.entries(SORTS).map(([v,[l]])=>opt(v,l,c)).join('')}</select></label>`,
 filterUI:(f,cats)=>`<div class="mc-filters"><span class="hlh-chips mc-all"><button type="button" data-all aria-pressed="${!Object.values(f).some(Boolean)}">Semua</button></span>${Object.entries(LISTS).map(([k,[n]])=>`<select data-f="${k}" aria-label="${n}">${opt('',n,f[k])}${list(k,k==='genres'?cats:[]).map(v=>opt(v,v,f[k])).join('')}</select>`).join('')}<button type="button" class="btn ghost sm" data-clear>Hapus filter</button></div>`,
 acts3:id=>`<span class="mc-3">${ic('add','Antrean','<path d="M4 6h16M4 12h10M4 18h10M18 14v6M15 17h6"/>',id,'data-a="add"')}${ic('next','Putar selanjutnya','<path d="M4 6h16M4 12h7M4 18h7M14 11l7 4.5-7 4.5z"/>',id,'data-a="next"')}${ic('pl','Tambah ke playlist','<path d="M4 6h13M4 12h13M4 18h7"/><path d="M20 9v8"/><circle cx="17.500" cy="17.500" r="2.500"/>',id,`data-plx="${E(id)}"`)}</span>`});
const HEART='<path d="M12 20s-7-4.4-9-9a4.6 4.6 0 0 1 9-4 4.6 4.6 0 0 1 9 4c-2 4.6-9 9-9 9z"/>';
/* Favorit, Antrean, Putar/Jeda, Putar selanjutnya, Playlist */
P.acts5=(id,fav,play)=>{const[add,next,pl]=P.acts3(id).match(/<button.*?<\/button>/g);return`<span class="mc-3 mc-5">${ic('fav',fav?'Hapus dari favorit':'Tambah ke favorit',HEART,id,`data-a="fav" aria-pressed="${!!fav}"`)}${add}${play}${next}${pl}</span>`};
})();
