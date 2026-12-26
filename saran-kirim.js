/* Mengirim Saran Lagu ke Supabase. File tambahan: kode lain tidak diubah. */
(()=>{
const C=window.HLH_SUPABASE||{},KEY='hlh_saran_terkirim';
if(!C.url||!C.anonKey)return;
const terkirim=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return[]}};
const info=t=>{const m=document.querySelector('.mx [data-msg]');if(m)m.textContent=t};
const baca=()=>new Promise((ok,no)=>{
 const r=indexedDB.open('hlh_music',1);
 r.onupgradeneeded=()=>['songs','files','cats','sug'].forEach(s=>r.result.createObjectStore(s,{keyPath:'id'}));
 r.onerror=()=>no(r.error);
 r.onsuccess=()=>{const db=r.result,g=db.transaction('sug').objectStore('sug').getAll();
  g.onsuccess=()=>{db.close();ok(g.result)};g.onerror=()=>{db.close();no(g.error)}}});
async function kirim(){
 const sudah=terkirim();let ok=0,gagal=0;
 for(const {id,judul,penyanyi,link} of (await baca()).filter(s=>!sudah.includes(s.id))){
  try{
   const r=await fetch(C.url+'/rest/v1/hlh_saran_lagu',{method:'POST',
    headers:{apikey:C.anonKey,'Content-Type':'application/json',Prefer:'return=minimal'},
    body:JSON.stringify({id,judul,penyanyi,link})});
   if(r.ok||r.status===409){sudah.push(id);localStorage.setItem(KEY,JSON.stringify(sudah));ok++}
   else{gagal++;console.warn('Saran belum terkirim',r.status,await r.text())}
  }catch(e){gagal++;console.warn(e)}
 }
 if(gagal)info('Saran tersimpan, tetapi belum terkirim. Akan dicoba lagi nanti.');
 else if(ok)info('Saran sudah terkirim ♡');
}
let antre=Promise.resolve();
const jalankan=()=>{antre=antre.then(kirim).catch(console.warn)};
document.addEventListener('submit',e=>{if(e.target.dataset?.f==='sug')setTimeout(jalankan,1000)});
addEventListener('online',jalankan);
jalankan();
})();
