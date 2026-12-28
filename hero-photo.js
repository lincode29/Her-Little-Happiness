/* Dua foto beranda dari Supabase Storage. Bila tidak ada, huruf "A" tetap tampil. */
(()=>{
const C=window.HLH_SUPABASE,scene=document.querySelector('.h-scene'),arch=scene?.querySelector('.h-arch');if(!C||!arch)return;
const load=(name,cls,flag,parent)=>{const i=new Image();i.className=cls;i.alt='';i.onload=()=>{parent.prepend(i);parent.classList.add(flag)};i.src=C.url+'/storage/v1/object/public/music/hero/'+name+'?v='+Math.floor(Date.now()/6e4)};
load('main','h-foto','has-foto',arch);load('bg','h-bg','has-bg',scene);
})();
