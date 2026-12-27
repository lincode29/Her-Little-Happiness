/* Tata letak Music Corner, mini player, dan timer tidur. */
(()=>{
const $=s=>document.querySelector(s),P=window.HLHM,w=$('#music .wrap');if(!P||!w)return;
const el=(tag,cls,html='')=>Object.assign(document.createElement(tag),{className:cls,innerHTML:html});
const card=s=>$(s)?.closest('.card');
const T=[['Diputar',[card('#mTitle'),card('#mList')]],['Musik Publik',[[...w.querySelectorAll('.card')].find(c=>c.querySelector('h3')?.textContent==='Perpustakaan Bersama')]],['Musikku',[w.querySelector('.mx')]],['Jelajah',[card('#mCat')]],['Timer Tidur',[el('div','card c')]]];
const nav=el('div','ms-tabs');nav.setAttribute('role','tablist');w.append(nav,$('#mMsg'));
const mini=el('div','ms-mini','<span></span><button class="btn sm" aria-label="Putar atau jeda">⏯</button><button class="btn ghost sm" aria-label="Lagu berikutnya">⏭</button>');
let tab=0;
const panels=T.map(([name,kids],k)=>{const p=el('div','ms-p'+(k?'':' ms-now'));p.append(...kids.filter(Boolean));w.append(p);
 const b=el('button','',name);b.type='button';b.setAttribute('role','tab');b.onclick=()=>show(k);nav.append(b);return p});
w.append(mini);
function show(k){tab=k;panels.forEach((p,n)=>{p.hidden=n!==k;nav.children[n].setAttribute('aria-selected',n===k)});paint()}
const [bPlay,bNext]=mini.querySelectorAll('button');bPlay.onclick=()=>$('#mPlay').click();bNext.onclick=()=>$('#mNext').click();
const clr=el('button','btn ghost sm','Kosongkan antrean');clr.onclick=()=>confirm('Kosongkan antrean?')&&P.clear();$('#mList').after(clr);
const mute=el('button','btn ghost sm','Bisukan');mute.onclick=()=>mute.textContent=P.mute()?'Suarakan':'Bisukan';$('#mVol').closest('label').after(mute);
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
 mini.hidden=!tab||$('#mTitle').textContent==='Pilih lagu';mini.firstChild.textContent=$('#mTitle').textContent+(s&&!s.wait?' · 🌙 '+t:'')}
setInterval(paint,1000);document.addEventListener('visibilitychange',paint);
document.addEventListener('keydown',e=>{if($('#music').hidden||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,textarea,select,button,summary,a'))return;
 if(e.code==='Space'){e.preventDefault();$('#mPlay').click()}if(e.key.toLowerCase()==='m')mute.click()});
show(0);
})();
