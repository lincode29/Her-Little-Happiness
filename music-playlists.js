/* Komponen bersama: chip filter, pemilih playlist, kolom playlist di form lagu. */
(()=>{
const P=window.HLHM;if(!P)return;
const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
let meta={};try{meta=JSON.parse(localStorage.getItem('hlh_pl_meta'))||{}}catch{}
const keep=()=>{try{localStorage.setItem('hlh_pl_meta',JSON.stringify(meta))}catch{toast('Gagal menyimpan di perangkat ini.')}};
const lists=()=>P.lists?.()||{};
function toast(m){let t=$('.hlh-toast');if(!t){t=document.createElement('div');t.className='hlh-toast';t.setAttribute('role','status');document.body.append(t)}t.textContent=m;t.classList.add('on');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('on'),2500)}
P.toast=toast;P.plMeta=n=>meta[n]||{};P.plSet=(n,k,v)=>{meta[n]={...meta[n],[k]:v};keep()};
P.plNew=n=>{n=String(n||'').trim().slice(0,40);if(!n){toast('Isi nama playlist dulu.');return''}if(!Object.hasOwn(lists(),n)){P.setList(n,[]);P.plSet(n,'at',Date.now());toast('Playlist dibuat ♡')}return n};
const put=(n,id,want)=>{const a=lists()[n]||[];if(a.includes(id)===want)return;P.setList(n,want?[...a,id]:a.filter(x=>x!==id));P.plSet(n,'at',Date.now())};
const tags=r=>r?['cats','moods','acts'].flatMap(k=>r[k].map(v=>k+':'+v)):[];
P.match=(r,sel)=>['cats','moods','acts'].every(k=>{const w=[...sel].filter(x=>x.startsWith(k+':'));return!w.length||w.some(x=>tags(r).includes(x))});
P.pick=(sel,k)=>{if(!k)sel.clear();else if(!sel.delete(k))sel.add(k)};
P.chips=(rows,sel,extra=[])=>`<div class="hlh-chips" role="group" aria-label="Filter">${[['','Semua'],...extra,...[...new Set([...rows.flatMap(tags),...[...sel].filter(k=>k.includes(':'))])].map(k=>[k,k.slice(k.indexOf(':')+1)])].map(([k,t])=>`<button type="button" data-f="${E(k)}" aria-pressed="${k?sel.has(k):!sel.size}">${E(t)}</button>`).join('')}</div>`;
const dlg=document.createElement('dialog');dlg.className='hlh-dlg';dlg.setAttribute('aria-label','Tambah ke playlist');document.body.append(dlg);
P.picker=id=>{const before=new Set(Object.keys(lists()).filter(n=>lists()[n].includes(id))),sel=new Set(before);
 const chip=n=>`<button type="button" data-p="${E(n)}" aria-pressed="${sel.has(n)}">${E(n)}</button>`;
 const draw=()=>{const names=Object.keys(lists()),rec=[...names].sort((a,b)=>(meta[b]?.at||0)-(meta[a]?.at||0)).slice(0,3),rest=names.filter(n=>!rec.includes(n));
  dlg.innerHTML=`<h3>Tambah ke playlist</h3>${names.length?`<p>Terakhir dipakai</p><div class="hlh-chips">${rec.map(chip).join('')}</div>${rest.length?`<p>Lainnya</p><div class="hlh-chips">${rest.map(chip).join('')}</div>`:''}`:'<p>Belum ada playlist ♡</p>'}<label>Playlist baru<input type="text" maxlength="40"></label><label><input type="checkbox" checked> Langsung pilih untuk lagu ini</label><div class="mrow"><button type="button" class="btn ghost sm" data-x="new">Buat</button><button type="button" class="btn sm" data-x="ok">Simpan</button><button type="button" class="btn ghost sm" data-x="no">Batal</button></div>`};
 dlg.onclick=e=>{const b=e.target.closest('button');if(!b)return;const{p,x}=b.dataset;
  if(p){P.pick(sel,p);b.setAttribute('aria-pressed',sel.has(p));return}
  if(x==='new'){const add=dlg.querySelector('[type=checkbox]').checked,n=P.plNew(dlg.querySelector('[type=text]').value);if(n){if(add)sel.add(n);draw()}return}
  if(x==='ok'){for(const n of Object.keys(lists()))if(sel.has(n)!==before.has(n))put(n,id,sel.has(n));toast('Playlist diperbarui ♡')}
  dlg.close()};
 draw();dlg.showModal()};
const fill=(f,extra='')=>{const id=f.dataset.plf,old=new Map([...f.querySelectorAll('[name=pl]')].map(i=>[i.value,i.checked]));
 f.innerHTML=`<legend>Playlist</legend><div class="hlh-chips">${Object.keys(lists()).map(n=>{const was=!!id&&lists()[n].includes(id),on=n===extra||(old.get(n)??was);return`<label><input type="checkbox" name="pl" value="${E(n)}" data-was="${+was}"${on?' checked':''}>${E(n)}</label>`}).join('')||'Belum ada playlist.'}</div><input name="plnew" maxlength="40" placeholder="Nama playlist baru" aria-label="Nama playlist baru"><button type="button" class="btn ghost sm" data-plmake>Buat playlist</button>`};
P.plSave=(form,id)=>{for(const i of form.querySelectorAll('[name=pl]'))if(i.checked!==(i.dataset.was==='1'))put(i.value,id,i.checked);const n=form.querySelector('[name=plnew]')?.value.trim();if(n)put(P.plNew(n),id,true)};
document.addEventListener('click',e=>{const a=e.target.closest('[data-plx]');if(a){a.closest('details')?.removeAttribute('open');return P.picker(a.dataset.plx)}
 const m=e.target.closest('[data-plmake]');if(m){const f=m.closest('[data-plf]'),n=P.plNew(f.querySelector('[name=plnew]').value);if(n)fill(f,n)}});
document.addEventListener('toggle',e=>{if(e.target.open)e.target.querySelectorAll?.('[data-plf]').forEach(f=>fill(f))},true);
new MutationObserver(()=>all('[data-plf]').forEach(f=>f.firstChild||fill(f))).observe($('#music'),{childList:true,subtree:true});
/* Bar filter untuk daftar yang sudah dirender modul lain (Diputar, Musikku). */
const rows=()=>P.allRows?.()||[],byId=id=>rows().find(r=>(r.track.sid||r.track.id)===id);
const domBar=(el,pairs)=>{const sel=new Set;let html='';const run=()=>{const p=pairs(),shown=p.map(([li,r])=>{const ok=!sel.size||P.match(r,sel);li.hidden=!ok;return ok});
  const h=P.chips(p.map(x=>x[1]).filter(Boolean),sel)+(p.length&&!shown.includes(true)?'<p>Tidak ada lagu yang cocok ♡</p>':'');if(h!==html){const x=el.firstChild?.scrollLeft||0;el.innerHTML=html=h;el.firstChild.scrollLeft=x}};
 el.onclick=e=>{const b=e.target.closest('[data-f]');if(b){P.pick(sel,b.dataset.f);run()}};return run};
let now,mine,seen;setInterval(()=>{const n=$('.ms-now'),body=$('.mx [data-body]');
 if(n&&!now){const d=document.createElement('div');d.className='mc-bar-now';n.prepend(d);now=domBar(d,()=>[...all('#mList .qrow').map((li,i)=>{const t=P.items()[i];return[li,t&&byId(t.sid||t.id)]}),...all('#mHist .qrow').map(li=>[li,byId(li.dataset.id)])])}
 if(body&&!mine){const d=document.createElement('div');d.className='mc-bar-mine';body.before(d);const run=domBar(d,()=>all('.mx li.ms-row [data-a=play]').map(b=>[b.closest('li'),byId(b.dataset.id)]));mine=()=>{d.hidden=!!$('.mx [data-plm]');run()}}
 now?.();mine?.();const a=$(".mx [data-tabs] [aria-pressed=true]");if(a&&a!==seen&&a.offsetParent){seen=a;a.parentNode.scrollLeft+=a.getBoundingClientRect().left-a.parentNode.getBoundingClientRect().left-24}},700);
})();
