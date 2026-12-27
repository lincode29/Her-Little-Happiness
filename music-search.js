/* Jelajah: satu pencarian untuk semua sumber lagu. Membaca data langsung dari modulnya, tanpa salinan. */
(()=>{
const P=window.HLHM,box=document.querySelector('#mFind');if(!P||!box)return;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const norm=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/\s+/g,' ').trim();
box.innerHTML='<h3>Jelajah</h3><p>Temukan lagu yang pas untuk harimu ♡</p><input type="search" class="ms-q" placeholder="Search songs, artists, categories, moods, or activities..." aria-label="Cari lagu"><p role="status"></p><div class="ms-grid"></div>';
const input=box.querySelector('input'),status=box.querySelector('[role=status]'),grid=box.querySelector('.ms-grid');
let timer,shown=[],loading=false;
const chips=(label,a)=>a.length?`<small>${label}: ${E([...new Set(a)].join(', '))}</small>`:'';
function render(){
 const words=norm(input.value).split(' ').filter(w=>/[\p{L}\p{N}]/u.test(w));
 if(!words.length){shown=[];grid.innerHTML='';status.textContent='';return}
 shown=Object.values(P.src).flatMap(f=>f()).filter(r=>{const all=norm([r.title,r.artist,...r.cats,...r.moods,...r.acts].join(' | '));return words.every(w=>all.includes(w))});
 status.textContent=loading?'Memuat...':P.sharedError?.()||(shown.length?shown.length+' lagu ditemukan':'');
 grid.innerHTML=shown.map((r,n)=>`<article class="ms-res">${r.cover?`<img src="${E(r.cover)}" alt="" loading="lazy">`:'<span aria-hidden="true">🎵</span>'}<div><b>${E(r.title)}</b><small>${E(r.artist)} (${r.from})</small>${chips('Kategori',r.cats)}${chips('Mood',r.moods)}${chips('Aktivitas',r.acts)}${r.link?`<a class="btn ghost sm" href="${E(r.link)}" target="_blank" rel="noopener noreferrer">Buka link</a>`:`<button type="button" class="btn sm" data-play="${n}">▶ Putar</button>`} ${'fav'in r?`<button type="button" class="btn ghost sm" data-fav="${n}" aria-pressed="${r.fav}" aria-label="Favorit">${r.fav?'❤️':'🤍'}</button>`:''}</div></article>`).join('')||(loading?'':'<p><b>No music found ♡</b><br>Try another song title, artist, category, mood, or activity.</p>')}
grid.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const{play,fav}=b.dataset;
 if(play){const l=shown.filter(r=>r.track);P.play('Hasil pencarian',l.map(r=>r.track),l.indexOf(shown[play]))}
 else{await shown[fav].toggle();render()}};
input.oninput=()=>{clearTimeout(timer);timer=setTimeout(render,200)};
P.findOpen=()=>{loading=true;render();P.reload?.().finally(()=>{loading=false;render()})};
})();
