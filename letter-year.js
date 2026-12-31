(()=>{
const $=id=>document.getElementById(id),K='hlh_letter_draft',MAX=50000,C=window.HLH_SUPABASE||{};
const f=$('lyForm'),t=$('lyText'),msg=$('lyMsg'),btn=$('lySend');
let id=null,sig=null,busy=false;
const say=s=>msg.textContent=s;
const H='hlh_letter_history';
/* Bila data rusak, salinan aslinya disimpan dulu supaya tidak tertimpa. */
const cadangkan=k=>{try{const v=localStorage.getItem(k);if(v&&localStorage.getItem(k+'_cadangan')===null)localStorage.setItem(k+'_cadangan',v)}catch(e){}};
const read=()=>{try{const x=JSON.parse(localStorage.getItem(H));if(Array.isArray(x))return x;if(x!==null)cadangkan(H);return[]}catch(e){cadangkan(H);return[]}};
const store=x=>{try{localStorage.setItem(H,JSON.stringify(x));return true}catch(e){return false}};
const el=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e};
function render(list=read()){
 $('lyHist').hidden=false;
 const X=window.HLHHist;
 /* tersimpan terbaru dulu; dibalik supaya urut sesuai waktu dibuat */
 $('lyList').innerHTML=X.html({scope:'surat',unit:'surat',empty:'Belum ada surat tersimpan ♡',items:list.map((r,i)=>({
  key:r.id||'n'+(list.length-i),date:r.date,at:typeof r.date==='number'?r.date:null,title:n=>'Surat ke-'+n,
  body:`<p class="ly-text" data-asli>${X.esc(r.content)}</p><div class="hx-aksi"><button type="button" class="btn ghost sm" data-hapus="${i}">Hapus dari riwayat</button></div>`
 })).reverse()});
}
$('lyList').onclick=e=>{
 const b=e.target.closest('[data-hapus]');if(!b)return;
 const i=+b.dataset.hapus,list=read(),r=list[i];if(!r)return;
 if(!confirm('Hapus salinan ini dari perangkat? Surat yang sudah tersimpan tidak ikut terhapus.'))return;
 const sisa=list.filter((x,n)=>r.id?x.id!==r.id:n!==i);store(sisa);render(sisa);
};
render();
const count=()=>{const v=t.value.trim();$('lyCount').textContent=`${v?v.split(/\s+/).length:0} kata, ${t.value.length}/${MAX} karakter`};
const save=()=>{try{localStorage.setItem(K,JSON.stringify({t:t.value,id,sig}))}catch(e){say('Draf tidak bisa disimpan di browser ini.')}};
try{const d=JSON.parse(localStorage.getItem(K));if(d){t.value=d.t||'';id=d.id;sig=d.sig}}catch(e){}
count();
f.addEventListener('input',e=>{if(e.target.id==='lyNewCat')return;count();save();say('')});
$('lyOpen').onclick=()=>{f.hidden=false;$('lyDone').hidden=true;$('lyOpen').hidden=true;$('lyOpen').setAttribute('aria-expanded','true');t.focus()};
$('lyClose').onclick=()=>{f.hidden=true;$('lyOpen').hidden=false;$('lyOpen').setAttribute('aria-expanded','false');$('lyOpen').focus()};
addEventListener('offline',()=>say('Kamu sedang offline. Draf tersimpan di perangkat ini dan BELUM tersimpan.'));
addEventListener('online',()=>say('Sudah online lagi. simpan kalau suratmu sudah siap.'));
f.onsubmit=async e=>{
 e.preventDefault();if(busy)return;
 const content=t.value;
 if(!content.trim())return say('Suratnya masih kosong. Tulis dulu sedikit, ya.');
 if(content.length>MAX)return say(`Surat melebihi ${MAX} karakter. Persingkat sedikit, tidak ada yang dipotong otomatis.`);
 if(!navigator.onLine){save();return say('Kamu sedang offline. Draf tersimpan, tetapi BELUM tersimpan. Simpan lagi setelah terhubung internet.')}
 if(!C.url||!C.anonKey){save();return say('Pengiriman belum diaktifkan pemilik website. Suratmu tersimpan sebagai draf dan BELUM tersimpan.')}
 const body={name:null,content,is_anonymous:true},s=JSON.stringify(body);
 if(s!==sig){sig=s;id=crypto.randomUUID()} save();
 busy=true;btn.disabled=true;say('Menyimpan suratmu...');
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),20000);
 try{
  const r=await fetch(C.url+'/rest/v1/yearly_letters',{method:'POST',signal:ctl.signal,headers:{apikey:C.anonKey,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({id,...body})});
  // 409 = surat dengan id yang sama sudah tersimpan pada percobaan sebelumnya
  if(!r.ok&&r.status!==409)throw new Error(r.status);
  const kini=Date.now(),list=[{id,content,date:kini},...read().filter(x=>x.id!==id)];window.HLHHist.tampilkan('surat',kini,id);
  const saved=store(list);
  f.reset();id=sig=null;try{localStorage.removeItem(K)}catch(e){}
  count();say('');f.hidden=true;$('lyOpen').hidden=false;$('lyDone').hidden=false;render(saved?list:read());
  $('lyNote').textContent=saved?'':'Surat tersimpan, tetapi salinannya tidak bisa disimpan di perangkat ini.';$('lyDone').focus();
 }catch(x){say('Surat belum bisa dipastikan tersimpan. Drafmu aman, silakan coba simpan lagi.')}
 finally{clearTimeout(timer);busy=false;btn.disabled=false}
};

/* ---------- kategori inspirasi ---------- */
const CATS=[['Kenangan & momen berarti','Momen apa yang paling ingin kamu ingat?'],['Pengalaman & perjalanan','Apa saja yang sudah kamu lalui?'],['Syukur & bahagia','Hal apa yang membuatmu bersyukur?'],['Kecewa & harapan yang belum terwujud','Apa yang belum berjalan sesuai harapan?'],['Sedih & masa sulit','Apa yang terasa paling berat?'],['Penyesalan','Apa yang ingin kamu lakukan dengan cara berbeda?'],['Kehilangan & perubahan','Apa yang hilang atau berubah?'],['Perasaan yang belum terucap','Apa yang belum pernah kamu sampaikan?'],['Memaafkan, menerima, bertumbuh','Apa yang mulai bisa kamu terima?'],['Pencapaian & pelajaran','Apa yang berhasil kamu capai atau pelajari?'],['Harapan & pesan tahun depan','Apa pesanmu untuk tahun depan?']];
const readCats=k=>{try{const v=JSON.parse(localStorage.getItem(k));return Array.isArray(v)?v:[]}catch(e){return []}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const mk=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text||'';if(cls)e.className=cls;if(tag==='button')e.type='button';return e};
const CK='hlh_letter_categories',HK='hlh_letter_history';
let own=readCats(CK),history=readCats(HK);
function use(title){t.value=(t.value.trim()?t.value.trimEnd()+'\n\n':'')+title+':\n';count();save();t.focus()}
function drawCats(){
 const box=$('lyCats');box.textContent='';
 [...CATS,...own.map(c=>[c,'',true])].forEach(([title,hint,mine])=>{
  const d=mk('details'),row=mk('div','','ly-add'),b=mk('button','Tulis tentang ini','btn ghost sm');
  b.onclick=()=>use(title);row.append(b);
  if(mine){const x=mk('button','Hapus kategori','btn ghost sm');x.onclick=()=>{own=own.filter(c=>c!==title);write(CK,own);drawCats()};row.append(x)}
  d.append(mk('summary',title),mk('p',hint||'Kategori buatanmu. Tulis apa saja.'),row);box.append(d);
 });
}
function addCat(){
 const i=$('lyNewCat'),v=i.value.trim();if(!v)return say('Isi dulu nama kategorinya.');
 if(own.includes(v)||CATS.some(c=>c[0]===v))return say('Kategori itu sudah ada.');
 own.push(v);const ok=write(CK,own);i.value='';drawCats();say(ok?'Kategori ditambahkan.':'Kategori ditambahkan, tetapi tidak bisa disimpan di browser ini.');
}
$('lyAddCat').onclick=addCat;
$('lyNewCat').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();addCat()}};
drawCats();
})();
