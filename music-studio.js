/* Tata letak Music Corner, mini player, dan timer tidur. */
(()=>{
const $=s=>document.querySelector(s),P=window.HLHM,w=$('#music .wrap');if(!P||!w)return;
const el=(tag,cls,html='')=>Object.assign(document.createElement(tag),{className:cls,innerHTML:html});
const card=s=>$(s)?.closest('.card');
const T=[['Diputar',[card('#mTitle'),card('#mList')]],['Musik Publik',[w.querySelector('[data-pub]')]],['Musikku',[w.querySelector('.mx')]],['Jelajah',[$('#mFind')]],['Timer Tidur',[el('div','card c')]],['Pustaka',[Object.assign(el('div','card'),{id:'mLib'})]],['Koleksi',[Object.assign(el('div','card'),{id:'mCol'})]]];
const nav=el('div','ms-tabs');nav.setAttribute('role','tablist');w.append(nav,$('#mMsg'));
const mini=el('div','ms-mini','<span></span><button type="button" class="btn sm ms-pp"></button><button class="btn ghost sm" aria-label="Lagu berikutnya">⏭</button>');
let tab=0;
const panels=T.map(([name,kids],k)=>{const p=el('div','ms-p'+(k?'':' ms-now'));p.append(...kids.filter(Boolean));w.append(p);
 const b=el('button','',name);b.type='button';b.setAttribute('role','tab');b.onclick=()=>show(k);nav.append(b);return p});
document.body.append(mini);mini.querySelector('span').onclick=()=>{location.hash='music';document.querySelector('[data-go=music]').click();show(0)};
const im=el('img','');im.alt='';mini.prepend(im);mini.insertBefore(mini.children[1],im.nextSibling);
P.showTab=show;
function show(k){tab=k;P.onTab?.(k);panels.forEach((p,n)=>{p.hidden=n!==k;nav.children[n].setAttribute('aria-selected',n===k)});[...icons.children].forEach((b,n)=>b.setAttribute('aria-pressed',k===[3,5][n]));if(k===3)P.findOpen?.();if(k===5)P.libOpen?.();paint()}
const [bPlay,bNext]=mini.querySelectorAll('button');bPlay.onclick=()=>$('#mPlay').click();
const drawPP=()=>{const on=P.playing(),t=on?'Jeda':'Putar';bPlay.innerHTML=`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="${on?'M6 5h4v14H6zM14 5h4v14h-4z':'M8 5v14l11-7z'}"/></svg>`;bPlay.setAttribute('aria-label',t);bPlay.title=t};
document.addEventListener('hlh:playstate',drawPP);drawPP();
bNext.onclick=()=>$('#mNext').click();
const clr=el('button','btn ghost sm','Kosongkan antrean');clr.onclick=()=>confirm('Kosongkan antrean?')&&P.clear();$('#mList').after(clr);
const mute=el('button','btn ghost sm','Bisukan');mute.onclick=()=>mute.textContent=P.mute()?'Suarakan':'Bisukan';$('#mVol').closest('label').after(mute);
/* Antrean tersimpan: hanya referensi lagu, bukan salinan file. */
const QK='hlh_queues',sq=el('div','ms-saved');clr.after(sq);
const E=v=>String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let qs={};try{qs=JSON.parse(localStorage.getItem(QK))||{}}catch{}
const keep=()=>{try{localStorage.setItem(QK,JSON.stringify(qs));return true}catch{return false}};
function drawQ(msg='',name=''){sq.innerHTML=`<div class="mrow"><input maxlength="40" placeholder="Nama antrean" aria-label="Nama antrean" value="${E(name)}"><button type="button" class="btn sm" data-s>Simpan antrean</button></div><p role="status">${E(msg)}</p>`+Object.keys(qs).map((n,k)=>`<div class="qrow"><span>${E(n)} (${qs[n].length} lagu)</span><button type="button" data-open="${k}">▶ Buka</button><button type="button" data-del="${k}" aria-label="Hapus antrean tersimpan">✕</button></div>`).join('')}
sq.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,names=Object.keys(qs);
 if('s'in d){const n=sq.querySelector('input').value.trim(),items=P.items();if(!n||!items.length)return drawQ('Isi nama dan pastikan antrean tidak kosong.',n);
  if(Object.hasOwn(qs,n)&&!confirm('Ganti antrean "'+n+'"?'))return;
  qs[n]=items.map(x=>x.id?{id:x.id}:{sid:x.sid,judul:x.judul,penyanyi:x.penyanyi,audio:x.audio,cover:x.cover});return drawQ(keep()?'Antrean tersimpan ♡':'Penyimpanan perangkat penuh atau tidak tersedia.',n)}
 if(d.open){const n=names[d.open],mine=new Map((P.src.lokal?.()||[]).filter(r=>r.track).map(r=>[r.track.id,r.track])),l=qs[n].map(x=>x.id?mine.get(x.id):x).filter(Boolean),lost=qs[n].length-l.length;
  if(l.length)P.play(n,l.map(x=>({...x})),0);return drawQ(lost?lost+' lagu sudah tidak ada dan dilewati.':'',n)}
 if(d.del&&confirm('Hapus antrean tersimpan ini?')){delete qs[names[d.del]];keep();drawQ()}};
drawQ();
/* Timer: memakai waktu selesai absolut agar tetap tepat setelah tab tidur atau halaman dimuat ulang. */
const K='hlh_sleep',box=panels[4].firstChild;let s=null;try{s=JSON.parse(localStorage.getItem(K))}catch{}
if(s?.end&&s.end<=Date.now())s=null;
const save=()=>{try{localStorage.setItem(K,JSON.stringify(s))}catch{}};
box.innerHTML=`<h3>Timer Tidur</h3><label>Saat waktu habis <select><option value="pause">Jeda lagu</option><option value="stop">Hentikan lagu</option><option value="finish">Selesaikan lagu ini dulu</option></select></label><div class="mrow">${[5,10,15,20,30,45,60,90].map(m=>`<button class="btn ghost sm" data-m="${m}">${m} mnt</button>`).join('')}</div><div class="mrow"><input type="number" min="1" max="600" placeholder="Menit lain" aria-label="Durasi sendiri dalam menit"><button class="btn sm" data-c>Mulai</button></div><p role="status"></p><div class="mrow"><button class="btn ghost sm" data-p>Jeda timer</button><button class="btn ghost sm" data-x>Batalkan timer</button></div><p class="mini">Di ponsel, browser bisa menunda timer saat layar terkunci atau tab tidak aktif.</p>`;
const sel=box.querySelector('select'),out=box.querySelector('[role=status]'),pb=box.querySelector('[data-p]');if(s)sel.value=s.mode;
const start=m=>{if(!(m>0&&m<=600))return out.textContent='Isi 1 sampai 600 menit.';s={end:Date.now()+m*6e4,mode:sel.value};save();paint()};
const done=()=>{s=null;save()};
sel.onchange=()=>{if(s){s.mode=sel.value;s.wait=false;save();paint()}};
box.onclick=e=>{const d=e.target.dataset;if(d.m)start(+d.m);if('c'in d)start(+box.querySelector('input').value);if('x'in d){done();paint()}
 if('p'in d&&s&&!s.wait){if(s.left){s={mode:s.mode,end:Date.now()+s.left}}else s={mode:s.mode,left:s.end-Date.now()};save();paint()}};
P.ended=()=>{if(!s?.wait)return false;done();paint();return true};
function paint(){let t='';
 if(s?.end&&!s.wait&&Date.now()>=s.end){if(s.mode==='finish'&&P.playing()){s.wait=true;save()}else{P.halt(s.mode==='stop');done();out.textContent='Waktu habis. Selamat beristirahat ♡'}}
 if(s){const ms=s.left??Math.max(0,s.end-Date.now()),v=Math.ceil(ms/1000);t=Math.floor(v/60)+':'+String(v%60).padStart(2,'0');
  out.textContent=s.wait?'Berhenti setelah lagu ini.':s.left?'Timer dijeda, sisa '+t:'Sisa '+t+', selesai pukul '+new Date(s.end).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})}
 else if(!out.textContent.startsWith('Waktu'))out.textContent='Timer belum aktif.';
 pb.textContent=s?.left?'Lanjutkan timer':'Jeda timer';
 mini.hidden=!!document.querySelector('.mx-full')||$('#mTitle').textContent==='Pilih lagu';const c=$('#mCover');im.hidden=c.hidden;if(!c.hidden&&im.src!==c.src)im.src=c.src;
 mini.querySelector('span').textContent=$('#mTitle').textContent+' · '+$('#mArtist').textContent+(s&&!s.wait?' · 🌙 '+t:'')}
setInterval(paint,1000);document.addEventListener('visibilitychange',paint);
document.addEventListener('keydown',e=>{if($('#music').hidden||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,textarea,select,button,summary,a'))return;
 if(e.code==='Space'){e.preventDefault();$('#mPlay').click()}if(e.key.toLowerCase()==='m')mute.click()});
const icons=el('span','ms-icons');
[[3,'Jelajah','<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'],[5,'Pustaka','<path d="m16 6 4 14M12 6v14M8 8v12M4 4v16"/>']].forEach(([k,name,d])=>{const b=el('button','ms-ic',`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">${d}</svg>`);b.type='button';b.title=name;b.setAttribute('aria-label',name);b.onclick=()=>{show(k);nav.scrollIntoView()};nav.children[k].hidden=true;icons.append(b)});
$('#gbar').append(icons);
nav.children[4].hidden=nav.children[6].hidden=true;box.hidden=true;$('#mSleep').closest('.card').append(box);box.classList.remove('card');
$('#mSleep').onclick=e=>{box.hidden=!box.hidden;e.currentTarget.setAttribute('aria-expanded',!box.hidden)};
show(0);
})();
