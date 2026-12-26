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
const el=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e};
async function load(){
 say('Memuat...');
 try{
  if(!await api('/rest/v1/rpc/is_admin',{method:'POST',body:'{}'}))return out('Akun ini bukan admin.');
  const rows=[];let page;
  do{page=await api(`/rest/v1/yearly_letters?select=*&order=created_at.desc,id&limit=500&offset=${rows.length}`);rows.push(...page)}while(page.length);
  show(true);$('list').textContent='';rows.forEach(card);
  say(rows.length?`${rows.length} surat, ${rows.filter(r=>!r.is_read).length} belum dibaca`:'Belum ada surat.');
 }catch(e){say(e.message)}
}
function card(r){
 const c=document.createElement('article');c.className=r.is_read?'':'new';
 const d=document.createElement('details');d.append(el('summary','Baca surat lengkap'),el('p',r.content));
 const read=el('button',r.is_read?'Tandai belum dibaca':'Tandai sudah dibaca'),del=el('button','Hapus');
 const q='/rest/v1/yearly_letters?id=eq.'+r.id;
 const act=async(opt)=>{try{const x=await api(q,{...opt,headers:{Prefer:'return=representation'}});if(!x.length)throw new Error('Tidak ada data yang berubah.');await load()}catch(e){say(e.message)}};
 read.onclick=()=>act({method:'PATCH',body:JSON.stringify({is_read:!r.is_read})});
 del.onclick=()=>{if(confirm('Hapus surat ini secara permanen?'))act({method:'DELETE'})};
 c.append(el('strong',r.is_anonymous?'Anonim':r.name),el('div',new Date(r.created_at).toLocaleString('id-ID')),d,read,' ',del);
 $('list').append(c);
}
$('login').onsubmit=async e=>{e.preventDefault();say('Masuk...');
 try{if(!C.url||!C.anonKey)throw new Error('config.js belum diisi.');
  const d=await api('/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email:$('email').value,password:$('pass').value})});
  token=d.access_token;sessionStorage.setItem('hlh_admin',token);$('pass').value='';await load();
 }catch(x){say(x.message)}};
$('refresh').onclick=load;$('logout').onclick=()=>out('Sudah keluar.');
if(token)load();
})();
