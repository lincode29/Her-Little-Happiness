(()=>{
const $=id=>document.getElementById(id),C=window.HLH_SUPABASE,F=$('song');
const KIND={category:'Kategori',mood:'Mood',activity:'Aktivitas'},TYPE={mp3:'audio/mpeg',wav:'audio/wav',ogg:'audio/ogg'};
const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),say=t=>$('msg').textContent=t;
let token=sessionStorage.getItem('hlh_admin'),songs=[],tags=[],edit=null,ok=false,busy=false;
const head=()=>({apikey:C.anonKey,...(token&&{Authorization:'Bearer '+token})});
async function api(path,method='GET',body){
 const r=await fetch(C.url+path,{method,headers:{...head(),'Content-Type':'application/json',Prefer:'return=representation'},body:body&&JSON.stringify(body)});
 const x=await r.text(),d=x?JSON.parse(x):null;
 if(r.status===401){token=null;sessionStorage.removeItem('hlh_admin');show(false)}
 if(!r.ok)throw new Error(d?.message||d?.msg||d?.error_description||'Gagal ('+r.status+')');return d}
const show=on=>{$('login').hidden=on;$('panel').hidden=!on};
const upload=(path,file,type)=>new Promise((done,no)=>{const x=new XMLHttpRequest();x.open('POST',C.url+'/storage/v1/object/music/'+path);
 Object.entries({...head(),'Content-Type':type}).forEach(h=>x.setRequestHeader(...h));
 x.upload.onprogress=e=>$('bar').value=e.loaded/e.total*100;
 x.onload=()=>x.status<300?done(path):no(new Error('Upload gagal: '+x.responseText));x.onerror=()=>no(new Error('Koneksi terputus saat upload.'));x.send(file)});
const remove=p=>p?api('/storage/v1/object/music/'+p,'DELETE').catch(e=>say('File lama belum terhapus: '+p)):null;
function drawTags(sel=[]){$('tags').innerHTML=Object.entries(KIND).map(([k,v])=>`<fieldset><legend>${v}</legend>${tags.filter(t=>t.kind===k).map(t=>`<span><label><input type="checkbox" value="${t.id}"${sel.includes(t.id)?' checked':''}> ${E(t.name)}</label><button type="button" data-a="ren" data-id="${t.id}" aria-label="Ganti nama">✎</button><button type="button" data-a="deltag" data-id="${t.id}" aria-label="Hapus">×</button></span> `).join('')}<button type="button" data-a="addtag" data-id="${k}">+ Tambah ${v}</button></fieldset>`).join('')}
const checked=()=>[...$('tags').querySelectorAll(':checked')].map(x=>x.value);
async function load(){
 if(!await api('/rest/v1/rpc/is_admin','POST',{})){show(false);return say('Akun ini bukan admin.')}
 [tags,songs]=await Promise.all([api('/rest/v1/music_tags?select=*&order=name'),(async()=>{const o=[];let p;do{p=await api('/rest/v1/music_songs?select=*,music_song_tags(tag_id)&order=created_at.desc,id&limit=1000&offset='+o.length);o.push(...p)}while(p.length);return o})()]);
 show(true);drawTags(checked());
 $('list').innerHTML=songs.map(s=>`<li><b>${E(s.title)}</b> · ${E(s.artist)} (${s.published?'terbit':'draf'})<br><button data-a="edit" data-id="${s.id}">Edit</button> <button data-a="del" data-id="${s.id}">Hapus</button></li>`).join('')||'<li>Belum ada lagu.</li>'}
function reset(){edit=null;ok=false;F.reset();drawTags();$('prev').hidden=true;$('prev').removeAttribute('src');$('judul').textContent='Add Local Song'}
$('batal').onclick=()=>reset();
F.audio.onchange=()=>{const f=F.audio.files[0],a=$('prev');ok=false;if(!f)return;URL.revokeObjectURL(a.src);a.hidden=false;
 a.onloadedmetadata=()=>{ok=true;say('Audio bisa diputar. Dengarkan dulu sebelum publikasi.')};a.onerror=()=>say('Audio tidak bisa diputar.');a.src=URL.createObjectURL(f)};
async function save(){
 const v=F.elements,f=v.audio.files[0],img=v.cover.files[0],id=edit?.id||crypto.randomUUID(),t=checked();
 const title=v.title.value.trim(),artist=v.artist.value.trim(),ext=f?.name.split('.').pop().toLowerCase();
 if(!title||!artist)throw new Error('Judul dan artis wajib diisi.');
 if(!edit&&!f)throw new Error('Pilih file audio.');
 if(f&&(!TYPE[ext]||f.size>20971520||!ok))throw new Error('Audio harus MP3/WAV/OGG, maks. 20 MB, dan bisa diputar.');
 if(img&&(!/^image\/(jpeg|png|webp)$/.test(img.type)||img.size>2097152))throw new Error('Sampul harus JPG/PNG/WEBP, maks. 2 MB.');
 if(v.published.checked&&new Set(tags.filter(x=>t.includes(x.id)).map(x=>x.kind)).size<3)throw new Error('Pilih minimal 1 kategori, 1 mood, dan 1 aktivitas.');
 if(songs.some(s=>s.id!==id&&s.title.toLowerCase()===title.toLowerCase()&&s.artist.toLowerCase()===artist.toLowerCase()))throw new Error('Lagu ini sudah ada.');
 const made=[];say('Menyimpan...');$('bar').hidden=false;$('bar').value=0;
 try{
  let audio=edit?.audio_path,cover=edit?.cover_path||null;
  if(f){audio=await upload(`${id}/${Date.now()}.${ext}`,f,TYPE[ext]);made.push(audio)}
  if(img){cover=await upload(`${id}/c${Date.now()}.${img.type.split('/')[1]}`,img,img.type);made.push(cover)}
  await api('/rest/v1/rpc/save_song','POST',{s:{id,title,artist,album:v.album.value.trim(),description:v.description.value.trim(),audio_path:audio,cover_path:cover,published:v.published.checked},tags:t});
  if(f)await remove(edit?.audio_path);if(img)await remove(edit?.cover_path);
 }catch(e){for(const p of made)await remove(p);throw e}finally{$('bar').hidden=true}
 reset();await load();say('Lagu berhasil disimpan ♡')}
async function act(a,id){const s=songs.find(x=>x.id===id),t=tags.find(x=>x.id===id);
 if(a==='edit'){reset();edit=s;for(const k of['title','artist','album','description'])F.elements[k].value=s[k]||'';F.published.checked=s.published;drawTags(s.music_song_tags.map(x=>x.tag_id));
  $('prev').src=C.url+'/storage/v1/object/public/music/'+s.audio_path;$('prev').hidden=false;$('judul').textContent='Edit: '+s.title;return $('judul').scrollIntoView()}
 if(a==='del'){if(!confirm(`Hapus "${s.title}" permanen?`))return;const r=await api('/rest/v1/music_songs?id=eq.'+id,'DELETE');if(!r.length)throw new Error('Tidak ada yang terhapus.');await remove(s.audio_path);await remove(s.cover_path);if(edit?.id===id)reset();say('Lagu dihapus.')}
 if(a==='addtag'){const name=prompt('Nama baru:')?.trim();if(!name)return;await api('/rest/v1/music_tags','POST',{kind:id,name})}
 if(a==='ren'){const name=prompt('Ganti nama:',t.name)?.trim();if(!name)return;await api('/rest/v1/music_tags?id=eq.'+id,'PATCH',{name})}
 if(a==='deltag'){if(!confirm(`Hapus "${t.name}"? Ditolak jika masih dipakai lagu.`))return;await api('/rest/v1/music_tags?id=eq.'+id,'DELETE')}
 await load()}
const run=async fn=>{if(busy)return;busy=true;try{await fn()}catch(e){say(e.message)}finally{busy=false}};
$('panel').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)run(()=>act(b.dataset.a,b.dataset.id))});
F.onsubmit=e=>{e.preventDefault();run(save)};
$('login').onsubmit=e=>{e.preventDefault();run(async()=>{const v=e.target.elements;token=null;const d=await api('/auth/v1/token?grant_type=password','POST',{email:v.email.value,password:v.pass.value});token=d.access_token;sessionStorage.setItem('hlh_admin',token);v.pass.value='';await load()})};
$('logout').onclick=()=>{token=null;sessionStorage.removeItem('hlh_admin');show(false);say('Sudah keluar.')};
/* Foto beranda: dua slot terpisah di bucket yang sama (hero/main, hero/bg). */
const HERO={main:'Foto utama, di dalam bingkai',bg:'Foto latar, di belakang bingkai'};
$('hero').innerHTML=Object.entries(HERO).map(([k,t])=>`<fieldset data-h="${k}"><legend>${t}</legend><img class="hp ${k}" alt="Pratinjau ${t}" hidden><p role="status"></p><input type="file" accept="image/jpeg,image/png,image/webp" aria-label="${t}"><button type="button" data-ha="save" disabled>Simpan</button> <button type="button" data-ha="del">Hapus</button></fieldset>`).join('');
const slot=k=>{const f=$('hero').querySelector(`[data-h="${k}"]`);return{f,img:f.querySelector('img'),p:f.querySelector('p'),in:f.querySelector('input'),save:f.querySelector('[data-ha=save]')}};
const current=k=>{const s=slot(k);s.img.onload=()=>{s.img.hidden=false;s.p.textContent='Terpasang di beranda.'};s.img.onerror=()=>{s.img.hidden=true;s.p.textContent='Belum ada foto.'};s.img.src=C.url+'/storage/v1/object/public/music/hero/'+k+'?v='+Date.now()};
const shrink=async file=>{const b=await createImageBitmap(file),r=Math.min(1,1600/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*r);c.height=Math.round(b.height*r);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0,c.width,c.height);return new Promise((ok,no)=>c.toBlob(v=>v?ok(v):no(new Error('Foto tidak bisa diproses.')),'image/jpeg',.85))};
const obj=k=>C.url+'/storage/v1/object/music/hero/'+k;
const send=(k,blob,upsert)=>fetch(obj(k),{method:'POST',headers:{...head(),'Content-Type':'image/jpeg',...(upsert&&{'x-upsert':'true'})},body:blob});
$('hero').onchange=e=>{const k=e.target.closest('[data-h]').dataset.h,s=slot(k),file=e.target.files[0];if(!file)return;s.img.onload=()=>{s.img.hidden=false;s.p.textContent='Pratinjau, belum disimpan.';s.save.disabled=false};s.img.onerror=()=>{s.img.hidden=true;s.p.textContent='Berkas ini bukan foto yang bisa dibuka.';s.save.disabled=true};s.img.src=URL.createObjectURL(file)};
$('hero').onclick=e=>{const b=e.target.closest('[data-ha]');if(!b)return;const k=b.closest('[data-h]').dataset.h,s=slot(k);run(async()=>{
 if(b.dataset.ha==='del'){if(!confirm('Hapus '+HERO[k].toLowerCase()+'?'))return;const r=await fetch(obj(k),{method:'DELETE',headers:head()});if(!r.ok)throw new Error('Gagal menghapus foto ('+r.status+').');s.in.value='';s.save.disabled=true;current(k);return say('Foto dihapus.')}
 s.save.disabled=true;s.p.textContent='Menyimpan...';
 try{const blob=await shrink(s.in.files[0]);let r=await send(k,blob,true);
  if(!r.ok){await fetch(obj(k),{method:'DELETE',headers:head()});r=await send(k,blob)}
  if(!r.ok)throw new Error((await r.json().catch(()=>({}))).message||'Upload ditolak ('+r.status+').');
  s.in.value='';current(k);say('Foto tersimpan.')}
 catch(x){s.p.textContent='Gagal: '+x.message;s.save.disabled=false;throw x}})};
for(const k in HERO)current(k);
if(token)run(load);
})();
