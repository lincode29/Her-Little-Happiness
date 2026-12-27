(()=>{
const $=id=>document.getElementById(id),C=window.HLH_SUPABASE||{};
let token=sessionStorage.getItem('hlh_admin');
const say=s=>$('msg').textContent=s;
const show=on=>{$('login').hidden=on;$('panel').hidden=!on};
const out=m=>{token=null;sessionStorage.removeItem('hlh_admin');$('list').textContent='';show(false);say(m||'')};
async function api(path,opt={}){
 const r=await fetch(C.url+path,{...opt,headers:{apikey:C.anonKey,'Content-Type':'application/json',...(token&&{Authorization:'Bearer '+token}),...opt.headers}});
 if(r.status===401&&token){out('Sesi habis, silakan masuk lagi.');throw new Error('Sesi habis, silakan masuk lagi.')}
 const x=await r.text(),d=x?JSON.parse(x):null;
 if(!r.ok)throw new Error(d?.error_description||d?.msg||d?.message||'Gagal ('+r.status+')');
 return d;
}
async function load(){
 say('Memuat...');
 try{
  if(!await api('/rest/v1/rpc/is_admin',{method:'POST',body:'{}'}))return out('Akun ini bukan admin.');
  const rows=[];let page;
  do{page=await api(`/rest/v1/yearly_letters?select=*&order=created_at.desc,id&limit=500&offset=${rows.length}`);rows.push(...page)}while(page.length);
  show(true);draw(rows);
  say(rows.length?`${rows.length} surat, ${rows.filter(r=>!r.is_read).length} belum dibaca`:'Belum ada surat.');
 }catch(e){say(e.message)}
}
/* Surat dikelompokkan per tanggal diterima; rows datang terbaru dulu. */
let byId=new Map();
function draw(rows){
 const X=window.HLHHist;byId=new Map(rows.map(r=>[String(r.id),r]));
 $('list').innerHTML=X.html({scope:'admin',unit:'surat',empty:'Belum ada surat.',items:[...rows].reverse().map(r=>({
  key:r.id,date:r.created_at,at:Date.parse(r.created_at)||null,
  title:n=>`Surat ke-${n} · ${X.esc(r.is_anonymous?'Anonim':r.name)}${r.is_read?'':' <strong class="baru">(belum dibaca)</strong>'}`,
  body:`<p class="hx-teks">${X.esc(r.content)}</p><div class="hx-aksi"><button type="button" data-aksi="baca" data-id="${X.esc(r.id)}">${r.is_read?'Tandai belum dibaca':'Tandai sudah dibaca'}</button><button type="button" data-aksi="hapus" data-id="${X.esc(r.id)}">Hapus</button></div>`
 }))});
}
$('list').onclick=async e=>{
 const b=e.target.closest('[data-aksi]'),r=b&&byId.get(b.dataset.id);if(!r)return;
 if(b.dataset.aksi==='hapus'&&!confirm('Hapus surat ini secara permanen?'))return;
 const opt=b.dataset.aksi==='hapus'?{method:'DELETE'}:{method:'PATCH',body:JSON.stringify({is_read:!r.is_read})};
 try{const x=await api('/rest/v1/yearly_letters?id=eq.'+r.id,{...opt,headers:{Prefer:'return=representation'}});if(!x.length)throw new Error('Tidak ada data yang berubah.');await load()}catch(x){say(x.message)}
};
$('login').onsubmit=async e=>{e.preventDefault();say('Masuk...');
 try{if(!C.url||!C.anonKey)throw new Error('config.js belum diisi.');
  const d=await api('/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email:$('email').value,password:$('pass').value})});
  token=d.access_token;sessionStorage.setItem('hlh_admin',token);$('pass').value='';await load();
 }catch(x){say(x.message)}};
$('refresh').onclick=load;$('logout').onclick=()=>out('Sudah keluar.');
if(token)load();
})();
