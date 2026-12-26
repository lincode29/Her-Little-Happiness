(()=>{
const $=id=>document.getElementById(id),K='hlh_letter_draft',MAX=50000,C=window.HLH_SUPABASE||{};
const f=$('lyForm'),t=$('lyText'),n=$('lyName'),a=$('lyAnon'),msg=$('lyMsg'),btn=$('lySend');
let id=null,sig=null,busy=false;
const say=s=>msg.textContent=s;
const count=()=>{const v=t.value.trim();$('lyCount').textContent=`${v?v.split(/\s+/).length:0} kata, ${t.value.length}/${MAX} karakter`};
const save=()=>{try{localStorage.setItem(K,JSON.stringify({t:t.value,n:n.value,a:a.checked,id,sig}))}catch(e){say('Draf tidak bisa disimpan di browser ini.')}};
try{const d=JSON.parse(localStorage.getItem(K));if(d){t.value=d.t||'';n.value=d.n||'';a.checked=!!d.a;id=d.id;sig=d.sig}}catch(e){}
const anon=()=>n.disabled=a.checked;anon();count();
f.addEventListener('input',()=>{anon();count();save();say('')});
$('lyOpen').onclick=()=>{f.hidden=false;$('lyDone').hidden=true;$('lyOpen').hidden=true;$('lyOpen').setAttribute('aria-expanded','true');t.focus()};
$('lyClose').onclick=()=>{f.hidden=true;$('lyOpen').hidden=false;$('lyOpen').setAttribute('aria-expanded','false');$('lyOpen').focus()};
addEventListener('offline',()=>say('Kamu sedang offline. Draf tersimpan di perangkat ini dan BELUM terkirim.'));
addEventListener('online',()=>say('Sudah online lagi. Tekan kirim kalau suratmu sudah siap.'));
f.onsubmit=async e=>{
 e.preventDefault();if(busy)return;
 const content=t.value,name=a.checked?null:(n.value.trim()||null);
 if(!content.trim())return say('Suratnya masih kosong. Tulis dulu sedikit, ya.');
 if(content.length>MAX)return say(`Surat melebihi ${MAX} karakter. Persingkat sedikit, tidak ada yang dipotong otomatis.`);
 if(!navigator.onLine){save();return say('Kamu sedang offline. Draf tersimpan, tetapi BELUM terkirim. Kirim lagi setelah terhubung internet.')}
 if(!C.url||!C.anonKey){save();return say('Pengiriman belum diaktifkan pemilik website. Suratmu tersimpan sebagai draf dan BELUM terkirim.')}
 const body={name,content,is_anonymous:!name},s=JSON.stringify(body);
 if(s!==sig){sig=s;id=crypto.randomUUID()} save();
 busy=true;btn.disabled=true;say('Mengirim suratmu...');
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),20000);
 try{
  const r=await fetch(C.url+'/rest/v1/yearly_letters',{method:'POST',signal:ctl.signal,headers:{apikey:C.anonKey,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({id,...body})});
  // 409 = surat dengan id yang sama sudah tersimpan pada percobaan sebelumnya
  if(!r.ok&&r.status!==409)throw new Error(r.status);
  f.reset();id=sig=null;try{localStorage.removeItem(K)}catch(e){}
  anon();count();say('');f.hidden=true;$('lyOpen').hidden=false;$('lyDone').hidden=false;$('lyDone').focus();
 }catch(x){say('Surat belum bisa dipastikan terkirim. Drafmu aman, silakan coba kirim lagi.')}
 finally{clearTimeout(timer);busy=false;btn.disabled=false}
};
})();
