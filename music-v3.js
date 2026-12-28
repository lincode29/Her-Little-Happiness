/* Navigasi bawah, pemutar mini global, pemutar penuh. Tetap satu audio (HLHM). */
(()=>{
const $=s=>document.querySelector(s),P=window.HLHM,nav=$('.ms-tabs'),mini=$('.ms-mini'),m=$('#music'),now=$('.ms-now'),mx=$('.mx');if(!P||!nav||!mini)return;
const btn=(t,label,fn)=>{const b=document.createElement('button');b.type='button';b.className='btn ghost sm';b.textContent=t;b.setAttribute('aria-label',label);b.onclick=fn;return b};
const id=x=>x&&(x.sid||x.id||x.judul),cur=()=>P.items()[P.pos().i];
const rows=()=>Object.values(P.src).flatMap(f=>f()).filter(r=>r.track);
const row=()=>cur()&&rows().find(r=>r.toggle&&id(r.track)===id(cur()));
document.body.append(nav);const vis=()=>nav.hidden=m.hidden;new MutationObserver(vis).observe(m,{attributes:true,attributeFilter:['hidden']});vis();
const fav=async()=>{await row()?.toggle();paint()};
const fm=btn('🤍','Favorit',fav);mini.querySelector('button').before(fm);
const mark=document.createComment('now');let wasHidden;
function full(on){if(on===now.classList.contains('mx-full'))return;if(on){wasHidden=now.hidden;now.before(mark);document.body.append(now);now.hidden=false}else{mark.replaceWith(now);now.hidden=wasHidden}now.classList.toggle('mx-full',on);mini.hidden=on}
for(const e of mini.querySelectorAll('span,img'))e.onclick=()=>full(true);
const tools=document.createElement('div');tools.className='mc-tools';
const ff=btn('🤍 Favorit','Favorit',fav);
tools.append(ff,btn('＋ Antrean','Tambah ke antrean',()=>cur()&&P.queue({...cur()})),btn('☰ Antrean','Buka antrean',()=>$('#mList').scrollIntoView()),btn('ⓘ Detail','Detail lagu',()=>{const r=cur()&&rows().find(r=>id(r.track)===id(cur()));$('#mMsg').textContent=r?[r.title,r.artist,r.from,...r.cats].join(', '):'Pilih lagu dulu.'}));
tools.append(btn('⏭ Berikutnya','Putar lagi setelah ini',()=>cur()&&P.queue({...cur()},true)),btn('📁 Playlist','Tambah ke playlist',()=>{if(!cur())return;const n=prompt('Masukkan ke playlist:')?.trim().slice(0,40);if(!n)return;const l=P.lists()[n]||[];P.setList(n,[...new Set([...l,id(cur())])]);$('#mMsg').textContent='Masuk playlist '+n+' ♡'}));
$('#mVol').closest('label').before(tools);
const x=btn('⌄ Perkecil','Perkecil pemutar',()=>full(false)),ex=btn('⤢ Perbesar','Perbesar pemutar',()=>full(true));x.classList.add('mc-min');ex.classList.add('mc-max');$('#mTitle').closest('.card').prepend(x,ex);
addEventListener('hashchange',()=>full(false));
document.addEventListener('click',e=>{const b=e.target.closest('[data-a=play][data-id]');if(b&&cur()&&b.dataset.id===String(id(cur()))){e.stopPropagation();$('#mPlay').click();setTimeout(paint,100)}},true);
function paint(){const r=row(),on=$('#mPlay').textContent.includes('⏸');for(const b of[fm,ff]){b.disabled=!r;b.title=r?'':'Favorit tidak tersedia untuk lagu ini'}
fm.textContent=r?.fav?'❤️':'🤍';ff.textContent=fm.textContent+' Favorit';mini.style.setProperty('--p',$('#mSeek').value);
for(const b of document.querySelectorAll('[data-a=play][data-id]')){const t=on&&cur()&&b.dataset.id===String(id(cur()))?'⏸':'▶';if(b.textContent.length<3&&b.textContent!==t)b.textContent=t}}
setInterval(paint,500);
let q='';const pub=$('[data-pub]'),s=document.createElement('input');s.type='search';s.className='ms-q';s.placeholder='Cari musik publik';s.setAttribute('aria-label',s.placeholder);
const place=()=>{const t=pub.querySelector('[data-qslot]');if(t&&s.parentNode!==t)t.append(s)};
const find=()=>{for(const li of pub.querySelectorAll('li.ms-row'))li.hidden=!li.querySelector('span').textContent.toLowerCase().includes(q)};
s.oninput=()=>{q=s.value.toLowerCase().trim();find()};place();new MutationObserver(()=>{place();find()}).observe(pub,{childList:true,subtree:true});
})();
