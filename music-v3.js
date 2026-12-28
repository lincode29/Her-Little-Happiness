/* Navigasi bawah, pemutar mini global, pemutar penuh. Tetap satu audio (HLHM). */
(()=>{
const $=s=>document.querySelector(s),P=window.HLHM,nav=$('.ms-tabs'),mini=$('.ms-mini'),m=$('#music'),now=$('.ms-now'),mx=$('.mx');if(!P||!nav||!mini)return;
const btn=(t,label,fn)=>{const b=document.createElement('button');b.type='button';b.className='btn ghost sm';b.textContent=t;b.setAttribute('aria-label',label);b.onclick=fn;return b};
const id=x=>x&&(x.sid||x.id||x.judul),cur=()=>P.items()[P.pos().i];
const rows=()=>Object.values(P.src).flatMap(f=>f()).filter(r=>r.track);
const row=()=>cur()&&rows().find(r=>r.toggle&&id(r.track)===id(cur()));
document.body.append(nav);const vis=()=>nav.hidden=m.hidden;new MutationObserver(vis).observe(m,{attributes:true,attributeFilter:['hidden']});vis();
const fav=async()=>{await row()?.toggle();paint()};
/* Mini player: sebelumnya, putar/jeda, berikutnya, menu ⋮ */
const pm=btn('⏮','Lagu sebelumnya',()=>$('#mPrev').click());mini.querySelector('button').before(pm);
const dots=btn('⋮','Opsi lainnya',()=>menu.hidden?openMenu():closeMenu());dots.setAttribute('aria-haspopup','true');dots.setAttribute('aria-expanded','false');mini.append(dots);
const menu=document.createElement('div');menu.className='ms-menu';menu.hidden=true;menu.setAttribute('role','dialog');menu.setAttribute('aria-label','Opsi lagu');document.body.append(menu);
const E=v=>String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),say=t=>P.toast?.(t),sid=()=>cur()&&(cur().sid||cur().id);
const item=(a,t,extra='')=>`<button type="button" data-a="${a}" ${extra}>${t}</button>`;
function view(v){const[rep,shuf]=P.mode(),r=row(),names=Object.keys(P.lists?.()||{});
 menu.innerHTML=v==='pl'?item('main','‹ Tambahkan ke playlist')+names.map((n,k)=>item('put',((P.lists()[n]||[]).includes(sid())?'✓ ':'🎵 ')+E(n),`data-k="${k}"`)).join('')+(names.length?'':'<p>Belum ada playlist.</p>')+item('new','＋ Buat Playlist Baru')
 :v==='new'?`<form><label>Nama playlist<input maxlength="40" required></label><button type="submit">Buat dan tambahkan</button>${item('pl','Batal')}</form>`
 :item('fav',r?.fav?'❤️ Hapus dari Favorit':'🤍 Tambah ke Favorit',r?'':'disabled')+item('shuf','🔀 Acak: '+(shuf?'aktif':'mati'),`aria-pressed="${shuf}"`)+item('rep',['➡️ Ulangi: mati','🔁 Ulangi semua','🔂 Ulangi satu'][rep],`aria-pressed="${rep>0}"`)+item('pl','＋ Tambahkan ke Playlist',sid()?'':'disabled');
 menu.classList.toggle('form',v==='new');place2();menu.querySelector('input,button:not([disabled])')?.focus()}
function place2(){const b=mini.getBoundingClientRect(),top=menu.classList.contains('form');menu.style.top=top?'12px':'auto';menu.style.bottom=top?'auto':innerHeight-b.top+8+'px';menu.style.right=Math.max(8,innerWidth-b.right)+'px';menu.style.maxHeight=(top?innerHeight-24:Math.max(120,b.top-16))+'px'}
function openMenu(){menu.hidden=false;dots.setAttribute('aria-expanded','true');view('main')}
function closeMenu(focus){if(menu.hidden)return;menu.hidden=true;dots.setAttribute('aria-expanded','false');if(focus)dots.focus()}
function add(n){const l=P.lists()[n]||[],k=sid();if(!k)return say('Pilih lagu dulu.');if(l.includes(k))return say('Lagu sudah ada di '+n);P.setList(n,[...l,k]);P.plSet?.(n,'at',Date.now());say('Masuk playlist '+n+' ♡')}
menu.onclick=async e=>{const b=e.target.closest('button[data-a]');if(!b)return;const a=b.dataset.a;
 if(a==='pl'||a==='new'||a==='main')return view(a);
 if(a==='put')add(Object.keys(P.lists())[b.dataset.k]);
 if(a==='fav'){const was=row()?.fav;await fav();say(was?'Dihapus dari Favorit':'Masuk Favorit ♡')}
 if(a==='shuf'){$('#mShuf').click();say(P.mode()[1]?'Acak aktif':'Acak mati')}
 if(a==='rep'){$('#mRep').click();say(['Ulangi mati','Ulangi semua','Ulangi satu'][P.mode()[0]])}
 closeMenu(true);paint()};
menu.onsubmit=e=>{e.preventDefault();const k=sid(),n=k&&P.plNew(menu.querySelector('input').value);if(n){add(n);closeMenu(true)}};
menu.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')return closeMenu(true);const d={ArrowDown:1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const l=[...menu.querySelectorAll('button:not([disabled]),input')];l[(l.indexOf(document.activeElement)+d+l.length)%l.length]?.focus()};
document.addEventListener('pointerdown',e=>{if(!menu.contains(e.target)&&!dots.contains(e.target))closeMenu()},true);
addEventListener('resize',()=>menu.hidden||place2());addEventListener('hashchange',()=>closeMenu());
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
function paint(){const r=row(),on=$('#mPlay').textContent.includes('⏸');ff.disabled=!r;ff.title=r?'':'Favorit tidak tersedia untuk lagu ini';
ff.textContent=(r?.fav?'❤️':'🤍')+' Favorit';const[rp,sf]=P.mode();dots.classList.toggle('on',!!(rp||sf));if(mini.hidden)closeMenu();mini.style.setProperty('--p',$('#mSeek').value);
for(const b of document.querySelectorAll('[data-a=play][data-id]')){const t=on&&cur()&&b.dataset.id===String(id(cur()))?'⏸':'▶';if(b.textContent.length<3&&b.textContent!==t)b.textContent=t}}
setInterval(paint,500);document.addEventListener('hlh:playstate',paint);
let q='';const pub=$('[data-pub]'),s=document.createElement('input');s.type='search';s.className='ms-q';s.placeholder='Cari musik publik';s.setAttribute('aria-label',s.placeholder);
const place=()=>{const t=pub.querySelector('[data-qslot]');if(t&&s.parentNode!==t)t.append(s)};
const find=()=>{for(const li of pub.querySelectorAll('li.ms-row'))li.hidden=!li.querySelector('span').textContent.toLowerCase().includes(q)};
s.oninput=()=>{q=s.value.toLowerCase().trim();find()};place();new MutationObserver(()=>{place();find()}).observe(pub,{childList:true,subtree:true});
})();
