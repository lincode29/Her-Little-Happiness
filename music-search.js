/* Jelajah: satu pencarian untuk semua sumber lagu. Membaca data langsung dari modulnya, tanpa salinan. */
(()=>{
const P=window.HLHM,box=document.querySelector('#mFind');if(!P||!box)return;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const norm=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/\s+/g,' ').trim();
box.innerHTML='<h3>Jelajah</h3><p>Temukan lagu yang pas untuk harimu ♡</p><input type="search" class="ms-q" placeholder="Search songs, artists, categories, moods, or activities..." aria-label="Cari lagu"><div class="mc-g"></div><p role="status"></p><div class="ms-grid"></div>';
const input=box.querySelector('input'),status=box.querySelector('[role=status]'),grid=box.querySelector('.ms-grid');
const IC={happy:'😊',sad:'😢',angry:'😠',anxious:'😟',tired:'😴',relaxed:'😌',excited:'🤩','need motivation':'💪',studying:'📖',reading:'📚',sleeping:'🛌',journaling:'📝',relaxing:'🛁','morning routine':'🌅','self-care':'🧴',working:'💻'},ic=v=>/^\p{Extended_Pictographic}/u.test(v)?'':IC[v.toLowerCase()]||'●';const pick={};P.filterHTML=(rows,on)=>{const known={cats:[],moods:P.moods||[],acts:P.acts||[]};return[['cats','🎵 Kategori'],['moods','💗 Mood'],['acts','🌷 Aktivitas']].map(([k,n])=>`<p>${n}</p><div class="mc-f">${[...new Set([...known[k],...(P.tagNames?.(k)||[]),...rows.flatMap(r=>r[k])])].map((v,i)=>`<button type="button" style="--h:${i*47}" data-ic="${ic(v)}" data-k="${k}" data-v="${E(v)}" aria-pressed="${on(k,v)}">${E(v)}</button>`).join('')}</div>`).join('')};
let timer,shown=[],loading=false;
const chips=(label,a)=>a.length?`<small>${label}: ${E([...new Set(a)].join(', '))}</small>`:'';
function render(){
 const words=norm(input.value).split(' ').filter(w=>/[\p{L}\p{N}]/u.test(w));
 const rows=Object.values(P.src).flatMap(f=>f()).filter((r,i,a)=>a.findIndex(x=>norm(x.title+'|'+x.artist)===norm(r.title+'|'+r.artist))===i);
 box.querySelector('.mc-g').innerHTML=P.filterHTML(rows,(k,v)=>pick[k]===v)+(Object.keys(pick).length?'<button type="button" class="btn ghost sm" data-k="">Reset filter</button>':'');
 if(!words.length&&!Object.keys(pick).length){shown=[];grid.innerHTML='';status.textContent='';return}
 shown=rows.filter(r=>{if(!Object.entries(pick).every(([k,v])=>r[k].includes(v)))return false;const all=norm([r.title,r.artist,...r.cats,...r.moods,...r.acts].join(' | '));return words.every(w=>all.includes(w))});
 status.textContent=loading?'Memuat...':P.sharedError?.()||shown.length+' lagu ditemukan';
 grid.innerHTML=shown.map((r,n)=>`<article class="ms-res" data-k="${E(r.key)}">${r.cover?`<img src="${E(r.cover)}" alt="" loading="lazy">`:'<span aria-hidden="true">🎵</span>'}<div><b>${E(r.title)}</b><small>${E(r.artist)} (${r.from})</small>${chips('Kategori',r.cats)}${chips('Mood',r.moods)}${chips('Aktivitas',r.acts)}${r.link?`<a class="btn ghost sm" href="${E(r.link)}" target="_blank" rel="noopener noreferrer">Buka link</a>`:`<button type="button" class="btn sm" data-play="${n}">▶ Putar</button>`} ${'fav'in r?`<button type="button" class="btn ghost sm" data-fav="${n}" aria-pressed="${r.fav}" aria-label="Favorit">${r.fav?'❤️':'🤍'}</button>`:''}</div></article>`).join('')||(loading?'':'<p><b>No music found ♡</b><br>Try another song title, artist, category, mood, or activity.</p>')}
box.querySelector('.mc-g').onclick=e=>{const b=e.target.closest('button');if(!b)return;const{k,v}=b.dataset;if(!k)for(const x in pick)delete pick[x];else if(pick[k]===v)delete pick[k];else pick[k]=v;render()};
grid.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const{play,fav}=b.dataset;
 if(play){const l=shown.filter(r=>r.track);P.play('Hasil pencarian',l.map(r=>r.track),l.indexOf(shown[play]))}
 else{await shown[fav].toggle();render()}};
input.oninput=()=>{clearTimeout(timer);timer=setTimeout(render,200)};
P.findOpen=()=>{loading=true;render();P.reload?.().finally(()=>{loading=false;render()})};
})();
