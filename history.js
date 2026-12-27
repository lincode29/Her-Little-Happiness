/* Riwayat per tanggal: accordion bersarang yang dipakai semua halaman riwayat.
   Hanya untuk tampilan: tidak membaca atau menulis penyimpanan apa pun. */
window.HLHHist=(()=>{
'use strict';
const status=new Map();   // kunci -> terbuka/tertutup, bertahan saat daftar digambar ulang
const sudah=new Set();    // daftar yang sudah pernah diberi keadaan awal
let urut=0;
const pad=n=>String(n).padStart(2,'0');
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const buatTgl=(y,m,d)=>{const x=new Date(+y,m-1,+d);return x.getMonth()===m-1&&x.getDate()===+d?x:null};
/* Menerima angka waktu (ms), 'YYYY-MM-DD', 'DD/MM/YYYY', atau ISO. Data asli tidak diubah. */
function baca(v){
  if(typeof v==='number'){const d=new Date(v);return isNaN(d)?null:d}
  if(typeof v!=='string')return null;
  let m=v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);if(m)return buatTgl(m[1],+m[2],m[3]);
  m=v.match(/^(\d{1,2})[\/.](\d{1,2})[\/.](\d{4})$/);if(m)return buatTgl(m[3],+m[2],m[1]);
  if(/^\d{4}-\d{2}-\d{2}[T ]/.test(v)){const d=new Date(v);return isNaN(d)?null:d}
  return null;
}
const hari=v=>{const d=baca(v);return d?`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`:''};
const label=k=>k?baca(k).toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'Tanpa tanggal';
const jam=at=>{const d=baca(at);return d?pad(d.getHours())+'.'+pad(d.getMinutes()):''};
const tglJam=at=>label(hari(at))+', pukul '+jam(at);

function blok(kelas,kunci,judul,samping,isi,buka){
  const id='hx'+(++urut);
  return `<div class="${kelas}${buka?' buka':''}" data-k="${esc(kunci)}"><button type="button" class="hx-h" id="${id}h" aria-expanded="${buka}" aria-controls="${id}"><span class="hx-i" aria-hidden="true">▸</span><span class="hx-j">${judul}</span>${samping?`<span class="hx-n">${samping}</span>`:''}</button><div class="hx-p" id="${id}"><div><div class="hx-b">${isi}</div></div></div></div>`;
}

/* items diberikan dari yang paling lama ke paling baru:
   {key, date, at?, title?, body}  — title & body berupa HTML yang SUDAH di-escape.
   Tanpa title = baris biasa (tidak perlu dibuka lagi). at = waktu dibuat (ms), bila ada. */
function html({scope,unit='catatan',empty='Belum ada kenangan di sini ♡',items,bukaSemua=false}){
  if(!items.length)return `<p class="hx-kosong">${esc(empty)}</p>`;
  const grup=new Map();
  items.forEach(it=>{const k=hari(it.date);if(!grup.has(k))grup.set(k,[]);grup.get(k).push(it)});
  const awal=!sudah.has(scope);sudah.add(scope);
  const keys=[...grup.keys()].sort((a,b)=>b.localeCompare(a));   // terbaru dulu, tanpa tanggal paling bawah
  return '<div class="hx">'+keys.map((k,g)=>{
    let l=grup.get(k);
    if(l.every(x=>x.at))l=[...l].sort((a,b)=>baca(a.at)-baca(b.at));
    const isi=l.map((it,n)=>{
      if(it.title===undefined)return `<div class="hx-row">${it.body}</div>`;
      const kr=`${scope}|${k}|${it.key}`;
      if(awal&&g===0&&n===0)status.set(kr,true);
      const judul=typeof it.title==='function'?it.title(n+1):it.title;
      return blok('hx-r',kr,judul,it.at?jam(it.at):'',it.body,bukaSemua||status.get(kr)===true);
    }).join('');
    const kg=`${scope}|${k}`;
    if(!status.has(kg))status.set(kg,g===0);
    return blok('hx-g',kg,esc(label(k)),`${l.length} ${esc(unit)}`,isi,bukaSemua||status.get(kg));
  }).join('')+'</div>';
}

/* Buka otomatis catatan yang baru disimpan. Panggil sebelum menggambar ulang. */
function tampilkan(scope,date,key){const k=hari(date);status.set(`${scope}|${k}`,true);status.set(`${scope}|${k}|${key}`,true)}

/* Satu pendengar untuk semua accordion. Fase capture + stopPropagation supaya klik judul
   tidak sampai ke tombol hapus/navigasi milik halaman tempat accordion berada. */
document.addEventListener('click',e=>{
  const h=e.target.closest&&e.target.closest('.hx-h');if(!h)return;
  e.stopPropagation();
  const box=h.parentElement,v=!box.classList.contains('buka');
  box.classList.toggle('buka',v);h.setAttribute('aria-expanded',v);status.set(box.dataset.k,v);
},true);

return{html,tampilkan,hari,jam,tglJam,esc};
})();
