'use strict';
const $=s=>document.querySelector(s);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const fmt=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>fmt(new Date());
const pd=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const add=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return fmt(d)};
const longDate=s=>pd(s).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});

/* ---------- Penyimpanan lokal ---------- */
const K='hlh_v1';
const fresh=()=>({theme:null,moods:[],ch:{},cl:{},kit:{},per:[],jr:[],garden:[],acts:{}});
let S=fresh();
try{Object.assign(S,JSON.parse(localStorage.getItem(K))||{})}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const mark=()=>{S.acts[today()]=1};
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),2300)}

/* ---------- Data konten ---------- */
const AFF=['I am enough.','I deserve kindness.','I am allowed to rest.','I am growing at my own pace.','I can have a bad day and still have a beautiful life.','I am worthy of love and respect.','Be gentle with yourself.','Your feelings are valid.',"You don't have to be perfect to be wonderful.",'You deserve to feel happy.'];
const CHEER=['You deserve to feel happy.',"Take your time, you're doing just fine.",'Be gentle with yourself.',"You don't have to be perfect to be wonderful.",'Your feelings are valid.'];
const HAPPY=['Dengarkan lagu favoritmu 🎧','Minum minuman kesukaanmu ☕','Rapikan tempat tidurmu 🛏️','Tonton video lucu 😂','Baca pesan penyemangat 💌','Gambar sesuatu, apa saja 🎨','Jalan santai 10 menit 🚶‍♀️','Kirim pesan ke temanmu 💬','Nikmati 15 menit tanpa HP 📵','Tulis tiga hal yang kamu syukuri ✍️'];
const JAR=['Kamu sudah melakukan yang terbaik hari ini.','Istirahat juga bagian dari berproses.','Hal kecil yang kamu lakukan tetap berarti.','Kamu boleh pelan-pelan.','Ada orang yang bersyukur kamu ada.','Hari berat pun akan berlalu, dan kamu tidak sendirian.','Kamu pantas diperlakukan lembut, terutama oleh dirimu sendiri.','Bernapas dulu. Satu hal kecil saja sudah cukup.'];
const CHAL=['Smile at yourself 😊','Drink enough water 💧','Take a little walk 🚶‍♀️','Listen to your favorite song 🎵','Say something nice to yourself 💗','Take a break ☁️','Write down one good thing today 📝'];
const M=[
['😊','Happy',['Simpan momen ini: tulis apa yang membuatmu senang','Bagikan senyummu ke seseorang','Dengarkan lagu yang ceria'],'pop ceria atau indie pop yang ringan'],
['🥰','Loved',['Kirim pesan terima kasih ke orang tersayang','Tulis hal yang kamu syukuri','Peluk dirimu sendiri atau boneka favorit'],'lagu manis dan hangat, bossa nova atau soft pop'],
['😔','Sad',['Tuliskan perasaanmu tanpa dinilai','Dengarkan musik yang menenangkan','Bicara dengan orang yang kamu percaya'],'akustik lembut atau piano instrumental'],
['😡','Angry',['Ambil jeda dan tarik napas pelan beberapa kali','Tunda keputusan penting sampai tenang','Jalan sebentar atau minum air dingin'],'lagu bertempo stabil yang menenangkan, atau lo-fi'],
['🥺','Sensitive',['Beri dirimu ruang dan waktu istirahat','Pakai selimut atau pakaian ternyaman','Kurangi hal yang membuat kewalahan hari ini'],'lagu lembut, lo-fi, atau suara hujan'],
['😴','Tired',['Istirahat, tidur siang singkat jika bisa','Tunda hal yang tidak mendesak','Minum air dan makan sesuatu yang bergizi'],'ambient atau instrumental pelan'],
['😰','Anxious',['Tarik napas 4 hitungan, tahan, buang perlahan','Tulis kekhawatiranmu, lalu pisahkan fakta dan kekhawatiran','Fokus pada 5 hal yang kamu lihat sekarang'],'musik instrumental yang tenang atau suara alam'],
['✨','Excited',['Salurkan energimu: gambar, menari, atau jalan','Tulis rencana yang bikin kamu semangat','Ceritakan kabar baik ke temanmu'],'pop upbeat atau lagu yang bikin ingin bergerak']];
const BM=[
['😔','Sedih','Tuliskan perasaanmu, dengarkan musik menenangkan, atau bicara dengan orang yang kamu percaya.'],
['😡','Marah','Ambil jeda, tarik napas perlahan, dan hindari mengambil keputusan saat emosi sedang tinggi.'],
['🌀','Overthinking','Tuliskan apa yang dipikirkan, lalu bedakan mana fakta dan mana kekhawatiran.'],
['😴','Lelah','Istirahat dan kurangi aktivitas yang tidak mendesak.'],
['🫂','Kesepian','Hubungi teman atau keluarga yang kamu percaya, bahkan sekadar menyapa.'],
['🌙','Sensitif saat haid','Beri dirimu waktu dan ruang untuk beristirahat. Perasaanmu tetap valid.']];
const H=[
{k:'Pusing',e:'🌀',tips:['Minum air putih','Istirahat di ruangan tenang','Kompres dahi dengan air dingin','Kurangi paparan layar','Jangan lewatkan waktu makan'],steps:['Duduk atau berbaring dengan nyaman','Minum segelas air perlahan','Tenang 15–20 menit di ruang redup tanpa layar','Makan sesuatu jika sudah lama tidak makan'],avoid:['Bangun tiba-tiba','Menatap layar lama-lama','Melewatkan makan','Kafein berlebihan'],help:'Pusing hebat yang datang mendadak, disertai pingsan, kelemahan satu sisi tubuh, bicara pelo, penglihatan ganda, leher kaku dengan demam, setelah benturan di kepala, atau sering berulang.'},
{k:'Sakit perut',e:'🤍',tips:['Minum air secukupnya','Kompres perut dengan handuk hangat','Makan makanan lembut','Hindari makanan pemicu ketidaknyamanan','Beristirahat'],steps:['Berbaring dengan posisi nyaman','Tempelkan handuk hangat (tidak terlalu panas) di perut sekitar 15–20 menit','Minum air sedikit demi sedikit','Makan porsi kecil yang lembut, misalnya bubur atau nasi tim'],avoid:['Makanan pedas, asam, dan berminyak','Kopi dan minuman bersoda','Makan terlalu banyak sekaligus'],help:'Nyeri hebat atau mendadak, tidak membaik dalam beberapa hari, disertai demam, muntah terus-menerus, BAB berdarah, perut keras, pingsan, atau nyeri haid yang sangat mengganggu aktivitas.'},
{k:'Sakit gigi',e:'🦷',tips:['Kumur air garam hangat','Kompres dingin di bagian luar pipi','Bersihkan gigi perlahan','Hindari makanan terlalu panas, dingin, atau manis','Tahu kapan perlu ke dokter gigi'],steps:['Kumur air garam hangat dengan lembut','Tempelkan kompres dingin terbungkus kain di pipi luar beberapa menit','Sikat gigi pelan dan bersihkan sisa makanan di sela gigi','Makan makanan lunak dan kunyah di sisi yang tidak sakit'],avoid:['Makanan atau minuman yang terlalu panas, dingin, atau manis','Menyikat gigi terlalu keras','Menaruh benda panas atau bahan apa pun langsung di gusi'],help:'Cara di rumah hanya meredakan sementara, jadi sakit gigi sebaiknya tetap diperiksa. Segera ke dokter gigi jika nyeri lebih dari 1–2 hari, pipi bengkak, demam, atau sulit menelan atau membuka mulut.'},
{k:'Sariawan',e:'👄',tips:['Kumur air garam hangat','Minum cukup air','Makan makanan lembut','Hindari makanan pedas dan asam','Jaga kebersihan mulut'],steps:['Kumur air garam hangat dengan lembut','Sikat gigi pakai sikat berbulu lembut','Pilih makanan lembut dan tidak panas','Perbanyak minum air putih'],avoid:['Makanan pedas, asam, dan keras','Menggigit atau menyentuh sariawan','Sikat gigi yang terlalu keras'],help:'Sariawan tidak sembuh dalam 2 minggu, sangat sering muncul, sangat besar atau banyak, disertai demam, atau membuatmu sulit makan dan minum.'}];
const SYM=['Kram perut','Sakit kepala','Lelah','Kembung','Nyeri punggung','Mood naik-turun','Jerawat','Payudara tidak nyaman'];
const KIT=['Pembalut','Celana dalam cadangan','Tisu','Kantong kecil','Air minum','Camilan','Kompres hangat (jika tersedia)'];
const CL=['Membersihkan wajah','Menyikat gigi','Mandi','Minum air putih','Makan teratur','Istirahat cukup','Melakukan aktivitas menyenangkan'];
const IDEAS=[['Journaling','Tulis 5 menit tentang harimu, tanpa perlu rapi.'],['Skincare sederhana','Cuci wajah, pelembap, dan tabir surya di pagi hari sudah cukup.'],['Membaca buku','Baca 10 halaman dengan minuman hangat.'],['Mendengarkan musik','Buat playlist pendek untuk moodmu sekarang.'],['Merapikan kamar','Rapikan satu sudut saja, jangan semuanya.'],['Melakukan hobi','Sisihkan 20 menit untuk hal yang kamu suka.'],['Waktu sendiri','Duduk tenang tanpa tugas, tanpa HP.']];
const JQ=['What made me smile today?','What am I grateful for?','What do I need right now?','What do I want to let go of?','What is one thing I love about myself?'];
const GT=[
['Mengenal siklus menstruasi','<p>Siklus dihitung dari hari pertama haid sampai sehari sebelum haid berikutnya. Panjangnya bervariasi, umumnya 21–35 hari pada dewasa (remaja bisa sedikit lebih panjang), dan haid berlangsung sekitar 2–7 hari. Hormon estrogen dan progesteron naik-turun sepanjang siklus.</p>'],
['Kebersihan saat menstruasi','<ul><li>Ganti pembalut setiap 4–6 jam atau saat sudah penuh</li><li>Cuci tangan sebelum dan sesudah mengganti</li><li>Bersihkan area luar dengan air bersih, tidak perlu sabun pewangi</li><li>Pilih celana dalam yang menyerap keringat, misalnya katun</li></ul>'],
['Menjaga kesehatan organ reproduksi','<ul><li>Cebok dari depan ke belakang lalu keringkan</li><li>Ganti celana dalam saat lembap</li><li>Jangan membilas bagian dalam vagina (douching)</li><li>Periksa jika keputihan berbau menyengat, gatal, atau berubah warna tidak biasa</li></ul>'],
['Pentingnya tidur cukup','<p>Remaja umumnya butuh sekitar 8–10 jam tidur, dewasa 7–9 jam. Jam tidur teratur dan mengurangi layar sebelum tidur membantu tubuh dan suasana hatimu.</p>'],
['Nutrisi untuk perempuan','<p>Variasikan makananmu: sumber zat besi (daging, telur, sayur hijau, kacang-kacangan), kalsium, protein, buah, sayur, dan cukup air. Sarapan dan makan teratur membantu energi dan fokus.</p>'],
['Mengenali perubahan emosi','<p>Namai perasaanmu, misalnya “aku lelah” atau “aku cemas”. Emosi dipengaruhi hormon, tidur, stres, dan hubungan dengan orang lain. Perasaan yang kuat bukan tanda kamu lemah atau berlebihan.</p>'],
['Membangun kepercayaan diri','<ul><li>Fokus pada hal yang bisa kamu kendalikan</li><li>Kurangi membandingkan diri dengan media sosial</li><li>Rayakan kemajuan kecil</li><li>Bicaralah pada dirimu seperti pada sahabat</li></ul>'],
['Batasan pribadi & hubungan sehat','<p>Kamu berhak berkata “tidak” dan berhak atas persetujuanmu sendiri. Hubungan sehat saling menghargai. Waspadai pasangan atau teman yang mengontrol, mengancam, memaksa, atau menjauhkanmu dari orang lain. Ceritakan ke orang dewasa tepercaya, guru BK, atau layanan pengaduan resmi di daerahmu.</p>'],
['Mitos & fakta seputar menstruasi','<div class="mf"><span>❌ Keramas saat haid berbahaya</span><span>✅ Aman dan membantu kebersihan</span><span>❌ Darah haid itu “kotor”</span><span>✅ Campuran darah dan jaringan lapisan rahim</span><span>❌ Olahraga dilarang saat haid</span><span>✅ Gerak ringan boleh jika nyaman</span><span>❌ Siklus harus selalu 28 hari</span><span>✅ Tiap orang berbeda</span><span>❌ Nyeri hebat itu pasti normal</span><span>✅ Nyeri yang mengganggu aktivitas perlu diperiksa</span></div>'],
['Kapan perlu berkonsultasi dengan dokter','<ul><li>Belum haid sampai usia 15 tahun</li><li>Nyeri atau pendarahan sangat hebat</li><li>Siklus sering kurang dari 21 atau lebih dari 45 hari</li><li>Tidak haid 3 bulan berturut-turut padahal biasanya teratur</li><li>Pendarahan di luar waktu haid atau keputihan tidak biasa</li><li>Sedih atau cemas berkepanjangan yang mengganggu hidupmu</li></ul>']];
const QZ=[['Akhir pekan idealmu?',['Rebahan sambil nonton','Membuat sesuatu yang kreatif','Jalan-jalan keluar']],['Cara mengisi energimu?',['Tidur dan tenang','Menggambar atau menulis','Bergerak bersama teman']],['Minuman santai favorit?',['Cokelat hangat','Teh bunga','Jus segar']],['Ruang bahagiamu?',['Kamar yang nyaman','Meja penuh pernak-pernik','Taman terbuka']]];
const QR=[['🛋️ Cozy Homebody','Self-care-mu: selimut lembut, lilin aroma, dan waktu tenang di rumah.'],['🎨 Creative Dreamer','Self-care-mu: jurnal, warna-warni, dan waktu untuk berkarya.'],['☀️ Active Sunshine','Self-care-mu: jalan pagi, musik ceria, dan bertemu orang tersayang.']];
const CMP=['Senyummu bikin harimu lebih cerah ☀️','Kamu lebih kuat dari yang kamu kira 💪','Kamu pendengar yang baik 💗','Kamu sudah berusaha, dan itu keren ✨','Kamu pantas dicintai apa adanya 🌷','Kehadiranmu berarti 🦋'];
const SUR=['🎁 Hari ini, kamu boleh istirahat tanpa rasa bersalah.','🎁 Ada yang bangga padamu, termasuk aku.','🎁 Kamu sudah melewati 100% hari-hari beratmu sampai sekarang.','🎁 Peluk virtual untukmu 🤗'];
const EG=[['🌈☔','Pelangi',['Pelangi','Gempa','Salju']],['🍓🍰','Kue stroberi',['Kue stroberi','Sup panas','Bakso']],['📚☕','Waktu membaca',['Waktu membaca','Olahraga','Naik gunung']],['🌙⭐','Malam hari',['Malam hari','Pagi hari','Siang bolong']],['🎧🎶','Mendengarkan musik',['Mendengarkan musik','Memasak','Berenang']]];
const QUO=['Pelan-pelan juga maju.','Bunga pun mekar di waktunya masing-masing.','Hari ini cukup, dan kamu cukup.','Istirahat bukan menyerah.','Rawat dirimu seperti kamu merawat orang yang kamu sayang.','Hal kecil, bahagia besar.'];
const FL=['🌸','🌷','🌻','🌼','🌹','💐','🪻'];

/* ---------- Tema, navigasi, sapaan ---------- */
const setTheme=t=>{document.documentElement.dataset.theme=t;$('#theme').textContent=t==='dark'?'☀️':'🌙'};
setTheme(S.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
$('#theme').onclick=()=>{S.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(S.theme);save()};
$('#burger').onclick=()=>$('#menu').classList.toggle('open');

$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>{const h=document.documentElement;$('#pbar').style.width=(h.scrollTop/((h.scrollHeight-h.clientHeight)||1)*100)+'%';$('#top').classList.toggle('show',h.scrollTop>500)},{passive:true});
const hr=new Date().getHours();
$('#greet').textContent=(hr<11?'Good morning':hr<15?'Good afternoon':hr<19?'Good evening':'Good night')+', cantik 🌸';
$('#dateLine').textContent=new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const dayNo=Math.floor(Date.now()/864e5);
$('#dailyAff').textContent=AFF[dayNo%AFF.length];
let ci=0;const cheer=()=>{$('#cheer').textContent=CHEER[ci++%CHEER.length]};cheer();
setInterval(cheer,4500);$('#heroNew').onclick=()=>{cheer();toast(pick(AFF))};

/* ---------- Health Corner ---------- */
const li=a=>'<ul>'+a.map(x=>`<li>${x}</li>`).join('')+'</ul>';
function health(i){
  const h=H[i];
  $('#hTabs').innerHTML=H.map((x,j)=>`<button class="${j===i?'on':''}" data-i="${j}">${x.e} ${x.k}</button>`).join('');
  $('#hBox').innerHTML=`<div class="hh"><div class="ill">${h.e}</div><div><h3>Mengatasi ${h.k.toLowerCase()}</h3><h4>Tips praktis</h4>${li(h.tips)}</div></div><h4>Langkah yang bisa dilakukan</h4><ol>${h.steps.map(x=>`<li>${x}</li>`).join('')}</ol><h4>Sebaiknya dihindari</h4>${li(h.avoid)}<h4>🩺 Kapan meminta bantuan tenaga kesehatan</h4><p>${h.help}</p>`;
}
$('#hTabs').onclick=e=>{const b=e.target.closest('button');if(b)health(+b.dataset.i)};
health(0);
/* Keluhan tambahan (tidak selalu terkait haid) */
const L=s=>s.split(';');
H.push(
{k:'Sakit kepala',e:'🤕',t:'Sakit Kepala (Headache)',
c:'Bisa dipicu kurang tidur, kurang minum, telat makan, stres, ketegangan otot leher atau bahu, atau perubahan hormon. Penyebab lain juga mungkin.',
tips:L('Minum air putih secara cukup;Beristirahat di ruangan yang tenang;Kurangi layar jika memperburuk keluhan;Kompres dahi dengan kain sejuk;Makan secara teratur;Jaga jam tidur;Relaksasi ringan, misalnya napas pelan atau meregangkan leher'),
q:[['Di bagian mana sakitnya?',[['Dahi atau kedua sisi','Jika terasa seperti diikat, coba rilekskan leher dan bahu.'],['Satu sisi atau berdenyut','Coba istirahat di ruang redup. Kalau sering berulang, periksakan karena bisa jadi migrain atau hal lain.',1],['Belakang kepala atau tengkuk','Perhatikan posisi duduk dan coba regangkan leher pelan-pelan.']]],
['Seberapa mengganggu?',[['Ringan'],['Sedang','Tunda dulu kegiatan berat dan istirahat.'],['Sangat berat','Sakit kepala yang sangat berat perlu diperiksa secepatnya.',1]]],
['Sudah berapa lama?',[['Kurang dari sehari'],['1–3 hari','Catat pemicunya. Periksa jika tidak membaik.'],['Lebih dari 3 hari atau sering kambuh','Sebaiknya periksa ke dokter.',1]]],
['Ada gejala lain?',[['Tidak ada'],['Mual atau silau','Hindari cahaya terang dan minum sedikit demi sedikit. Periksakan bila berulang.',1],['Demam dengan leher kaku, lemah atau kebas, bicara pelo, bingung, atau pandangan terganggu','Jangan menunggu, segera cari pertolongan medis.',2]]],
['Munculnya bagaimana?',[['Bertahap'],['Mendadak dan sangat hebat','Ini tanda bahaya. Segera ke IGD.',2],['Setelah kepala terbentur','Segera periksa ke IGD.',2]]]],
d:'Sakit kepala mendadak yang sangat hebat, setelah benturan, atau disertai pingsan, kejang, bingung, lemah atau kebas, bicara pelo, gangguan penglihatan, atau demam dengan leher kaku. Periksa juga jika makin berat, sering kambuh, atau kamu sering butuh obat pereda nyeri.'},
{k:'Mata bengkak',e:'👁️',t:'Mata Bengkak (Swollen Eyes)',
c:'Bisa karena menangis, kurang tidur, alergi, iritasi (misalnya dari kosmetik atau lensa kontak), bintitan, atau infeksi.',
tips:L('Kompres dengan kain bersih yang dibasahi air sejuk selama beberapa menit;Jangan menggosok atau menekan mata, dan jangan memencet bintitan;Tidur dan istirahat cukup;Hentikan dulu kosmetik mata jika mengiritasi;Cuci tangan dan jaga kebersihan sekitar mata;Lepas dan hentikan dulu lensa kontak saat mata iritasi'),
q:[['Mata mana yang bengkak?',[['Kedua mata'],['Satu mata','Perhatikan apakah ada benjolan, nyeri, atau kemerahan.']]],
['Muncul setelah bangun tidur?',[['Ya','Coba kompres sejuk dan lihat apakah mengempis.'],['Tidak']]],
['Sebelumnya menangis, kurang tidur, atau kena alergen?',[['Menangis atau kurang tidur','Istirahatkan mata dan kompres sejuk.'],['Mungkin alergi','Jauhi pemicunya. Apoteker bisa membantu memilih obat yang sesuai.'],['Tidak tahu']]],
['Gatal?',[['Tidak'],['Ya','Jangan digosok. Gatal sering terkait alergi atau iritasi, tapi tidak selalu.']]],
['Nyeri?',[['Tidak'],['Ringan atau kelopak terasa sakit','Kelopak bengkak yang nyeri sebaiknya segera diperiksa.',1],['Nyeri hebat atau nyeri di bola mata','Segera cari pertolongan medis.',2]]],
['Ada kemerahan atau demam?',[['Tidak'],['Merah ringan','Periksa jika tidak membaik atau keluar kotoran.'],['Sangat merah, panas, demam, atau merah saat memakai lensa kontak','Segera periksa ke dokter.',2]]],
['Penglihatan berubah?',[['Tidak'],['Ya, buram, silau, ada kilatan, atau berkurang','Segera periksa ke dokter mata atau IGD.',2]]]],
d:'Nyeri hebat, gangguan penglihatan, silau berat, demam, kemerahan berat, kelopak merah dan panas, atau mata sulit dibuka membutuhkan pemeriksaan medis segera. Bengkak di wajah atau bibir disertai sesak adalah keadaan darurat.'},
{k:'Perut terasa panas',e:'🔥',t:'Perut Terasa Panas? Let\'s Feel Better!',
c:'Beberapa kemungkinannya: refluks asam lambung, iritasi lambung atau dispepsia, telat makan, makanan pedas atau asam, kafein, makan terlalu banyak, atau langsung berbaring setelah makan.',
tips:L('Makan porsi kecil tapi teratur;Hindari dulu makanan pemicu seperti yang pedas, asam, dan berlemak;Kurangi kopi, teh berkafein, dan soda jika memperburuk;Minum air putih secukupnya;Duduk tegak setelah makan;Tunggu sekitar 2–3 jam sebelum berbaring;Makan pelan dan kunyah dengan baik;Catat makanan atau minuman pemicu;Pakai pakaian yang tidak menekan perut;Hindari ibuprofen atau aspirin kecuali diresepkan, dan tanya dokter jika sedang rutin meminumnya'),
q:[['Panasnya di perut bagian mana?',[['Atas atau ulu hati'],['Bawah','Keluhan di perut bawah belum tentu dari lambung. Periksakan, apalagi jika perih saat buang air kecil.',1]]],
['Kapan munculnya?',[['Sebelum makan','Coba jangan menunda makan.'],['Sesudah makan','Kecilkan porsi dan tetap duduk tegak.'],['Tidak tentu']]],
['Disertai mual?',[['Tidak'],['Ya','Makan sedikit-sedikit dan pilih yang hambar.'],['Muntah terus-menerus','Segera periksa ke dokter.',1]]],
['Terasa asam naik ke tenggorokan?',[['Tidak'],['Ya','Ini bisa terjadi pada refluks. Jangan langsung berbaring.']]],
['Sering muncul malam hari?',[['Tidak'],['Ya','Beri jarak 2–3 jam antara makan dan tidur, lalu coba tinggikan posisi kepala dan dada.']]],
['Ada makanan yang memperburuk?',[['Belum tahu','Coba catat makananmu beberapa hari.'],['Ada','Hindari dulu makanan itu dan lihat perubahannya.']]],
['Ada tanda ini?',[['Tidak ada'],['Sulit menelan atau berat badan turun tanpa sebab','Segera periksa ke dokter.',2],['Nyeri hebat, muntah darah, BAB hitam, nyeri dada, atau sesak','Segera cari pertolongan medis, jangan menunggu.',2]]]],
d:'Nyeri perut hebat, muntah darah atau seperti bubuk kopi, BAB hitam, nyeri dada, sesak napas, atau sulit menelan butuh pertolongan medis segera. Jika sering berulang atau tidak membaik, periksa ke dokter. Kalau sedang hamil, tanyakan dulu ke tenaga kesehatan.'});
H.forEach(h=>{if(h.q){h.steps=[];h.avoid=[]}});
const health0=health;
health=i=>{const h=H[i];health0(i);if(!h.q)return;
  $('#hBox').innerHTML=`<div class="hh"><div class="ill">${h.e}</div><div><h3>${h.t}</h3><h4>Kemungkinan pemicu</h4><p>${h.c}</p></div></div>
<details><summary>💗 Tips yang bisa dicoba</summary><div>${li(h.tips)}</div></details>
<details><summary>📝 Cek keluhanku</summary><div>${h.q.map((q,n)=>`<label>${q[0]}<select data-n="${n}"><option value="">Pilih jawaban</option>${q[1].map((o,j)=>`<option value="${j}">${o[0]}</option>`).join('')}</select></label>`).join('')}<button class="btn" data-cek="${i}">Lihat saran</button><div id="hRes" aria-live="polite"></div></div></details>
<div class="card warn" style="margin:12px 0 0"><h4 style="margin-top:0">🚨 Tanda bahaya dan kapan periksa</h4><p>${h.d}</p></div>`;};
$('#hBox').addEventListener('click',e=>{const b=e.target.closest('[data-cek]');if(!b)return;const h=H[+b.dataset.cek],a=[];
  $('#hBox').querySelectorAll('select[data-n]').forEach(s=>{if(s.value!=='')a.push(h.q[+s.dataset.n][1][+s.value])});
  if(!a.length){$('#hRes').innerHTML='<p class="result">Pilih minimal satu jawaban dulu, ya.</p>';return}
  const lv=Math.max(...a.map(o=>o[2]||0)),msg=a.filter(o=>o[1]).map(o=>o[1]),all=a.length===h.q.length;
  $('#hRes').innerHTML=`<div class="result"><b>${lv===2?'🚨 Segera cari bantuan medis.':lv===1?'🩺 Sebaiknya periksakan ke tenaga kesehatan.':all?'🌷 Dari jawabanmu, perawatan mandiri bisa dicoba. Periksa jika tidak membaik.':'Jawab semua pertanyaan supaya sarannya lebih lengkap.'}</b>${msg.length?li(msg):''}<p class="mini">Ini saran umum, bukan diagnosis.</p></div>`;});
health(0);

/* ---------- Checklist generik ---------- */
function checks(id,items,obj,key,after){
  const el=$(id),arr=()=>(obj[key]=obj[key]||[]);
  el.innerHTML=items.map((t,i)=>`<label class="chk"><input type="checkbox" data-i="${i}" ${arr().includes(i)?'checked':''}><span>${t}</span></label>`).join('');
  el.onchange=e=>{const i=+e.target.dataset.i,x=arr();if(e.target.checked){if(!x.includes(i))x.push(i)}else x.splice(x.indexOf(i),1);mark();save();if(after)after();progress()};
}
const bar=(id,txtId,n,total,word)=>{$(id).style.width=(n/total*100)+'%';$(txtId).textContent=n?`${n} dari ${total} ${word} hari ini. Hebat, langkah kecil tetap berarti 🌷`:`Belum ada yang ditandai, dan itu tidak apa-apa ♡`};
function barsUpdate(){bar('#chBar','#chTxt',(S.ch[today()]||[]).length,CHAL.length,'tantangan');bar('#clBar','#clTxt',(S.cl[today()]||[]).length,CL.length,'perawatan diri')}
checks('#ch',CHAL,S.ch,today(),barsUpdate);
checks('#cl',CL,S.cl,today(),barsUpdate);
checks('#kit',KIT,S.kit,'a');
barsUpdate();

/* ---------- Mood Booster ---------- */
$('#moods').innerHTML=M.map((m,i)=>`<button data-i="${i}"><b>${m[0]}</b>${m[1]}</button>`).join('');
$('#moods').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,m=M[i];
  document.querySelectorAll('#moods button').forEach(x=>x.classList.toggle('on',x===b));
  $('#moodRes').innerHTML=`<b>${m[0]} Kamu merasa ${m[1]}. Itu valid.</b>${li(m[2])}`;
  S.moods.push({d:today(),m:i});mark();save();progress();toast('Mood tercatat ♡')};
$('#happyBtn').onclick=()=>{$('#happyRes').textContent=pick(HAPPY);mark();save();progress()};
$('#affBtn').onclick=()=>{$('#affRes').textContent=pick(AFF)};
$('#jarBtn').onclick=()=>{const j=$('#jar');j.classList.remove('shake');void j.offsetWidth;j.classList.add('shake');$('#jarRes').textContent=pick(JAR)};

/* ---------- Bad mood ---------- */
$('#bmGrid').innerHTML=BM.map(b=>`<div class="card pk"><h3>${b[0]} ${b[1]}</h3><p>${b[2]}</p></div>`).join('');
$('#nowSel').innerHTML=M.map((m,i)=>`<option value="${i}">${m[0]} ${m[1]}</option>`).join('');
$('#nowBtn').onclick=()=>{$('#nowRes').textContent=pick(M[+$('#nowSel').value][2])+' ♡'};

/* ---------- Self-care ---------- */
$('#ideas').innerHTML=IDEAS.map((x,i)=>`<button data-i="${i}">${x[0]}</button>`).join('');
$('#ideas').onclick=e=>{const b=e.target.closest('button');if(b)$('#ideaRes').textContent=IDEAS[+b.dataset.i][1]};
$('#jForm').innerHTML=JQ.map((q,i)=>`<label>${q}<textarea rows="2" data-q="${i}"></textarea></label>`).join('');
const jClear=()=>document.querySelectorAll('#jForm textarea').forEach(t=>t.value='');
$('#jClear').onclick=jClear;
$('#jSave').onclick=()=>{const a=[...document.querySelectorAll('#jForm textarea')].map(t=>t.value.trim());
  if(!a.some(Boolean)){toast('Tulis satu jawaban dulu ya 🌷');return}
  S.jr.unshift({d:today(),a});mark();save();jClear();jList();progress();toast('Jurnal tersimpan 💌')};
function jList(){$('#jList').innerHTML=S.jr.length?S.jr.map((j,i)=>`<div class="ent"><div><b>${longDate(j.d)}</b>${j.a.map((x,k)=>x?`<br><small>${JQ[k]}</small><br>${esc(x)}`:'').join('')}</div><button data-i="${i}" aria-label="Hapus catatan">🗑️</button></div>`).join(''):'<p class="mini">Belum ada catatan. Halaman ini siap kapan pun kamu mau menulis.</p>'}
$('#jList').onclick=e=>{const b=e.target.closest('button');if(b){S.jr.splice(+b.dataset.i,1);save();jList();progress();toast('Catatan dihapus')}};
jList();

/* ---------- Period care ---------- */
let cm=new Date();cm.setDate(1);
$('#syms').innerHTML=SYM.map(s=>`<label><input type="checkbox" value="${s}"><span>${s}</span></label>`).join('');
$('#syms').classList.add('chips');
$('#pM').innerHTML=M.map((m,i)=>`<option value="${i}">${m[0]} ${m[1]}</option>`).join('');
$('#com').oninput=e=>{$('#comV').textContent=e.target.value};
function predict(){
  const st=S.per.map(p=>p.s).sort();if(!st.length)return null;
  let len=28,note='Belum cukup data, jadi dipakai perkiraan umum 28 hari.';
  if(st.length>1){const df=[];for(let i=1;i<st.length;i++)df.push(Math.round((pd(st[i])-pd(st[i-1]))/864e5));len=Math.round(df.reduce((a,b)=>a+b,0)/df.length);note=`Rata-rata siklusmu sekitar ${len} hari.`}
  return{s:add(st[st.length-1],len),note};
}
function cal(){
  const y=cm.getFullYear(),m=cm.getMonth(),first=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate(),p=predict();
  $('#calT').textContent=cm.toLocaleDateString('id-ID',{month:'long',year:'numeric'});
  let h=['Mg','Sn','Sl','Rb','Km','Jm','Sb'].map(d=>`<b>${d}</b>`).join('');
  for(let i=0;i<first;i++)h+='<span></span>';
  for(let d=1;d<=n;d++){const k=fmt(new Date(y,m,d));let c='day';
    if(S.per.some(x=>k>=x.s&&k<=(x.e||x.s)))c+=' per';else if(p&&k>=p.s&&k<=add(p.s,4))c+=' pred';
    if(k===today())c+=' tod';h+=`<button class="${c}" data-d="${k}">${d}</button>`}
  $('#cal').innerHTML=h;
  $('#pred').textContent=p?`🌙 Perkiraan haid berikutnya mulai sekitar ${longDate(p.s)}. ${p.note} Ini hanya perkiraan, bukan diagnosis.`:'Simpan hari pertama haid di diary untuk melihat perkiraan siklus.';
}
$('#prev').onclick=()=>{cm.setMonth(cm.getMonth()-1);cal()};
$('#next').onclick=()=>{cm.setMonth(cm.getMonth()+1);cal()};
$('#cal').onclick=e=>{const d=e.target.dataset&&e.target.dataset.d;if(d){$('#pS').value=d;toast('Tanggal dipilih di diary 🌷')}};
function perList(){
  const l=[...S.per].sort((a,b)=>b.s.localeCompare(a.s));
  $('#perList').innerHTML=l.length?l.map(p=>`<div class="ent"><div><b>${longDate(p.s)}${p.e?' – '+longDate(p.e):''}</b><br>${M[p.m][0]} ${M[p.m][1]} · Kenyamanan ${p.c}/5${p.sy.length?'<br>Gejala: '+p.sy.join(', '):''}${p.n?'<br><i>'+esc(p.n)+'</i>':''}</div><button data-s="${p.s}" aria-label="Hapus">🗑️</button></div>`).join(''):'<p class="mini">Belum ada catatan haid.</p>';
}
$('#pSave').onclick=()=>{
  const s=$('#pS').value,e=$('#pE').value;
  if(!s){toast('Isi hari pertama dulu ya 🌷');return}
  if(e&&e<s){toast('Hari terakhir tidak boleh sebelum hari pertama');return}
  S.per=S.per.filter(p=>p.s!==s);
  S.per.push({s,e,sy:[...document.querySelectorAll('#syms input:checked')].map(i=>i.value),c:+$('#com').value,m:+$('#pM').value,n:$('#pN').value.trim()});
  mark();save();perList();cal();progress();toast('Catatan haid tersimpan 🌙');
  $('#pN').value='';$('#pE').value='';document.querySelectorAll('#syms input').forEach(i=>i.checked=false);
};
$('#perList').onclick=e=>{const b=e.target.closest('button');if(b){S.per=S.per.filter(p=>p.s!==b.dataset.s);save();perList();cal();toast('Catatan dihapus')}};
$('#perDel').onclick=()=>{if(confirm('Hapus semua data haid dari perangkat ini?')){S.per=[];save();perList();cal();toast('Data haid dihapus')}};
cal();perList();

/* ---------- Fun corner ---------- */
let qi=0,qs=[0,0,0];
function quiz(){
  if(qi>=QZ.length){const r=QR[qs.indexOf(Math.max(...qs))];$('#quiz').innerHTML=`<div class="result"><b>${r[0]}</b>${r[1]}</div><button class="btn ghost" id="qAgain">Ulangi quiz</button>`;$('#qAgain').onclick=()=>{qi=0;qs=[0,0,0];quiz()};return}
  const q=QZ[qi];$('#quiz').innerHTML=`<p class="mini">Pertanyaan ${qi+1} dari ${QZ.length}</p><p><b>${q[0]}</b></p><div class="col">${q[1].map((o,i)=>`<button class="btn ghost sm" data-i="${i}" style="display:block;width:100%;margin:6px 0">${o}</button>`).join('')}</div>`;
}
$('#quiz').onclick=e=>{const b=e.target.closest('button[data-i]');if(b){qs[+b.dataset.i]++;qi++;quiz()}};
quiz();
$('#cmpBtn').onclick=()=>{$('#cmpRes').textContent=pick(CMP)};
$('#surBtn').onclick=()=>{$('#cmpRes').textContent=pick(SUR);mark();save()};
let ei=0,es=0;
function emoji(){
  if(ei>=EG.length){$('#egQ').innerHTML=`Selesai! Skormu ${es}/${EG.length} 🎉`;$('#egOpt').innerHTML='<button class="btn ghost sm" id="egAgain">Main lagi</button>';$('#egAgain').onclick=()=>{ei=0;es=0;emoji()};return}
  const g=EG[ei];$('#egScore').textContent=`Soal ${ei+1}/${EG.length} · Skor ${es}`;$('#egQ').textContent=g[0];
  $('#egOpt').innerHTML=[...g[2]].sort(()=>Math.random()-.5).map(o=>`<button class="btn ghost sm" data-a="${o}">${o}</button>`).join('');
}
$('#egOpt').onclick=e=>{const b=e.target.closest('button[data-a]');if(!b)return;if(b.dataset.a===EG[ei][1]){es++;toast('Benar! 🌸')}else toast('Hampir! Jawabannya: '+EG[ei][1]);ei++;emoji()};
emoji();
let mem;
function memInit(){
  const e=['🌸','🦋','🎀','⭐','🍓','☁️','💗','🌙'],d=[...e,...e].sort(()=>Math.random()-.5);
  mem={a:null,lock:false,moves:0,found:0};
  $('#mem').innerHTML=d.map(x=>`<button class="mc" data-v="${x}" aria-label="Kartu"><span>${x}</span></button>`).join('');
  $('#memInfo').textContent='Cocokkan 8 pasang kartu. Langkah: 0';
}
$('#mem').onclick=e=>{const b=e.target.closest('.mc');if(!b||mem.lock||b.classList.contains('open'))return;
  b.classList.add('open');if(!mem.a){mem.a=b;return}
  mem.moves++;$('#memInfo').textContent='Langkah: '+mem.moves;
  if(mem.a.dataset.v===b.dataset.v){mem.a.classList.add('done');b.classList.add('done');mem.a=null;if(++mem.found===8){toast('Kamu berhasil! 🎉');mark();save()}}
  else{mem.lock=true;const a=mem.a;setTimeout(()=>{a.classList.remove('open');b.classList.remove('open');mem.a=null;mem.lock=false},800)}};
$('#memNew').onclick=memInit;memInit();
const garden=()=>{$('#garden').innerHTML=S.garden.length?S.garden.map(f=>`<span>${f}</span>`).join(''):'<small>Tamanmu masih kosong. Tanam bunga pertamamu 🌱</small>'};
$('#plant').onclick=()=>{if(S.garden.length>=40){toast('Tamanmu sudah penuh dan indah! 🌷');return}S.garden.push(pick(FL));mark();save();garden()};
$('#clearG').onclick=()=>{S.garden=[];save();garden()};garden();
$('#songSel').innerHTML='<option value="">Pilih mood…</option>'+M.map((m,i)=>`<option value="${i}">${m[0]} ${m[1]}</option>`).join('');
$('#songSel').onchange=e=>{$('#songRes').textContent=e.target.value===''?'Pilih mood untuk vibe musik.':'🎵 Coba cari: '+M[+e.target.value][3]};
const quote=()=>{$('#quoteRes').textContent='“'+pick(QUO)+'”'};quote();$('#quoteBtn').onclick=quote;

/* ---------- Progress ---------- */
function progress(){
  const chN=Object.values(S.ch).reduce((a,x)=>a+x.length,0),days=Object.keys(S.acts).length;
  $('#stats').innerHTML=[['🌸',days,'hari merawat diri'],['🏆',chN,'tantangan kecil selesai'],['💌',S.jr.length+(S.dr||[]).length+(S.jn||[]).length,'catatan jurnal & diary']].map(s=>`<div class="card stat"><span>${s[0]}</span><b>${s[1]}</b>${s[2]}</div>`).join('');
  const mh=S.moods.slice(-14).reverse();
  $('#moodHist').innerHTML=mh.length?'<div class="hist">'+mh.map(m=>`<span>${M[m.m][0]} ${M[m.m][1]} · ${pd(m.d).toLocaleDateString('id-ID',{day:'numeric',month:'short'})}</span>`).join('')+'</div>':'<p class="mini">Belum ada mood tercatat. Semua mood diterima di sini 🌷</p>';
  const now=new Date(),y=now.getFullYear(),m=now.getMonth(),f=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate();
  $('#scT').textContent=now.toLocaleDateString('id-ID',{month:'long',year:'numeric'});
  let h=['Mg','Sn','Sl','Rb','Km','Jm','Sb'].map(d=>`<b>${d}</b>`).join('');
  for(let i=0;i<f;i++)h+='<span></span>';
  for(let d=1;d<=n;d++){const k=fmt(new Date(y,m,d));h+=`<div class="day${S.acts[k]?' has':''}${k===today()?' tod':''}">${d}</div>`}
  $('#scCal').innerHTML=h;
  const r=[...S.jr.slice(0,2).map(j=>`💌 ${longDate(j.d)}: ${esc(j.a.find(Boolean)||'')}`),...[...S.per].sort((a,b)=>b.s.localeCompare(a.s)).slice(0,1).map(p=>`🌙 Haid ${longDate(p.s)}`)];
  $('#recent').innerHTML=r.length?r.map(x=>`<p>${x}</p>`).join(''):'<p class="mini">Catatan terbarumu akan muncul di sini.</p>';
}
progress();

/* ---------- Reset & animasi muncul ---------- */
$('#resetAll').onclick=()=>{if(confirm('Hapus SEMUA data (mood, jurnal, haid, tantangan, taman) dari perangkat ini?')){try{localStorage.removeItem(K)}catch(e){}S=fresh();location.reload()}};
const els=document.querySelectorAll('.sec .card,.sec h2,.cl-card');
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:0});els.forEach(e=>{e.classList.add('rv');io.observe(e)})}

/* ===== Intro, grup fitur, dan fitur tambahan ===== */
S.water=S.water||{};S.dr=S.dr||[];S.hc=S.hc||0;
const GN={kesehatan:'🩺 Kesehatan',mood:'💗 Mood & Emosi',selfcare:'🌷 Self-Care & Diary',games:'🎮 Games & Relax',edukasi:'📚 Edukasi & Progress'};
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go,b.dataset.sub)});
$('#back').onclick=()=>go('home');
$('#enter').onclick=()=>{const i=$('#intro');i.classList.add('out');document.body.classList.remove('lock');setTimeout(()=>i.remove(),700)};

/* Saran kesehatan lengkap + water tracker */
const HP=[
['🥗 Pola makan seimbang','<ul><li>Isi piring: separuh sayur dan buah, seperempat karbohidrat, seperempat protein</li><li>Makan teratur 3 kali sehari, tambah camilan sehat bila perlu</li><li>Batasi gula, garam, dan gorengan berlebihan</li><li>Padukan sumber zat besi (daging, telur, sayur hijau, kacang-kacangan) dengan vitamin C (jeruk, jambu)</li><li>Jangan melewatkan sarapan</li></ul>'],
['😴 Tidur berkualitas','<ul><li>Remaja sekitar 8–10 jam, dewasa 7–9 jam</li><li>Tidur dan bangun di jam yang sama</li><li>Kurangi layar 30–60 menit sebelum tidur</li><li>Buat kamar gelap, sejuk, dan tenang</li><li>Batasi kafein di sore dan malam hari</li></ul>'],
['🏃‍♀️ Aktivitas fisik','<ul><li>Dewasa: sekitar 150 menit per minggu aktivitas intensitas sedang; remaja: sekitar 60 menit per hari</li><li>Pilih yang kamu suka: jalan santai, menari, bersepeda, yoga</li><li>Lakukan pemanasan dan peregangan</li><li>Berhenti dan istirahat bila ada nyeri tajam, pusing, atau sesak</li></ul>'],
['🧴 Kulit & wajah','<ul><li>Cuci wajah 2 kali sehari dengan pembersih lembut</li><li>Pakai pelembap dan tabir surya di pagi hari</li><li>Jangan memencet jerawat agar tidak meninggalkan bekas</li><li>Ganti sarung bantal dan bersihkan alat makeup secara rutin</li><li>Jerawat parah, nyeri, atau meninggalkan bekas: konsultasi ke dokter kulit</li></ul>'],
['👀 Mata & layar','<ul><li>Aturan 20-20-20: tiap 20 menit, lihat sesuatu sejauh ±6 meter selama 20 detik</li><li>Atur kecerahan layar dan sering berkedip</li><li>Jaga jarak layar kira-kira sepanjang lengan</li><li>Periksa mata bila sering sakit kepala atau pandangan kabur</li></ul>'],
['🦷 Gigi & mulut','<ul><li>Sikat gigi 2 kali sehari dengan pasta gigi berfluoride</li><li>Gunakan benang gigi atau sikat sela gigi</li><li>Ganti sikat gigi tiap sekitar 3 bulan</li><li>Periksa ke dokter gigi sekitar 6 bulan sekali</li><li>Kurangi minuman dan camilan manis</li></ul>'],
['🧼 Kebersihan diri','<ul><li>Cuci tangan dengan sabun selama 20 detik sebelum makan dan setelah dari toilet</li><li>Mandi teratur dan ganti pakaian bersih</li><li>Potong kuku secara berkala</li><li>Jangan berbagi handuk atau alat pribadi</li></ul>'],
['🪑 Postur & pegal','<ul><li>Duduk dengan punggung tegak dan kaki menapak</li><li>Berdiri dan bergerak tiap 30–60 menit</li><li>Peregangan leher dan bahu secara lembut</li><li>Pegal yang terus memburuk, mati rasa, atau menjalar: periksa ke tenaga kesehatan</li></ul>'],
['🩸 Mudah lelah & zat besi','<p>Lelah, pucat, atau pusing bisa punya banyak penyebab, salah satunya kekurangan zat besi. Perbanyak makanan kaya zat besi bersama vitamin C. Bila keluhan berlanjut, minta pemeriksaan darah. Jangan mengonsumsi suplemen tanpa saran tenaga kesehatan.</p>'.replace('</p>','')+'</p>'],
['🤧 Batuk, pilek & demam ringan','<ul><li>Istirahat cukup dan perbanyak cairan</li><li>Makan makanan hangat dan bergizi</li><li>Obat sebaiknya mengikuti petunjuk kemasan atau saran apoteker/dokter</li><li>Periksa bila demam tinggi lebih dari 3 hari, sesak napas, nyeri dada, atau kondisi memburuk</li></ul>'],
['🧠 Kesehatan mental','<ul><li>Kenali tanda stres: sulit tidur, mudah cemas, sulit fokus</li><li>Batasi media sosial yang membuatmu merasa kurang</li><li>Ceritakan perasaanmu pada orang tepercaya</li><li>Cari psikolog atau dokter bila sedih atau cemas berlangsung lama dan mengganggu aktivitas</li></ul>'],
['🩹 Pertolongan pertama ringan','<ul><li>Luka kecil: cuci dengan air mengalir, lalu tutup dengan plester atau kasa bersih</li><li>Mimisan: duduk condong ke depan, jepit bagian lunak hidung sekitar 10 menit</li><li>Memar: kompres dingin yang dibungkus kain</li><li>Merasa mau pingsan: duduk atau berbaring, tinggikan kaki</li><li>Luka dalam, kotor, atau pendarahan tidak berhenti: segera ke fasilitas kesehatan</li></ul>'],
['📋 Pemeriksaan & skrining','<ul><li>Lakukan pemeriksaan kesehatan berkala sesuai usia dan keluhan</li><li>Tanyakan ke dokter atau bidan soal vaksin HPV dan skrining kesehatan reproduksi (misalnya pap smear atau IVA) yang sesuai untukmu</li><li>Kenali payudaramu; periksakan bila ada benjolan atau perubahan yang tidak biasa</li></ul>']];
$('#hp').innerHTML=HP.map(x=>`<details><summary>${x[0]}</summary><div>${x[1]}</div></details>`).join('');
function water(){const n=S.water[today()]||0;$('#wTxt').textContent=`${n} dari 8 gelas hari ini`;$('#wBar').style.width=Math.min(100,n/8*100)+'%';$('#wCups').textContent='🥛'.repeat(Math.min(n,12))||'—'}
$('#wAdd').onclick=()=>{S.water[today()]=(S.water[today()]||0)+1;mark();save();water();progress()};
$('#wSub').onclick=()=>{S.water[today()]=Math.max(0,(S.water[today()]||0)-1);save();water()};
water();

/* Diary */
let editId=null;
const DI=['Hal kecil apa yang membuatku tenang hari ini?','Apa yang ingin kukatakan pada diriku setahun lagi?','Siapa yang ingin kuucapkan terima kasih?','Apa yang kupelajari minggu ini?','Seperti apa hari yang sempurna menurutku?'];
$('#dM').innerHTML=M.map((m,i)=>`<option value="${i}">${m[0]} ${m[1]}</option>`).join('');
$('#dD').value=today();
const wc=()=>{$('#dWc').textContent='('+$('#dX').value.trim().split(/\s+/).filter(Boolean).length+' kata)'};
$('#dX').oninput=wc;
function dList(){
  const q=$('#dQ').value.toLowerCase();
  const l=[...S.dr].sort((a,b)=>b.d.localeCompare(a.d)||b.id-a.id).filter(x=>(x.t+' '+x.x).toLowerCase().includes(q));
  $('#dList').innerHTML=l.length?l.map(x=>`<details><summary>${M[x.m][0]} ${esc(x.t||'Tanpa judul')} · ${longDate(x.d)}</summary><div><p style="white-space:pre-wrap">${esc(x.x)}</p><div class="row"><button class="btn ghost sm" data-e="${x.id}">✏️ Edit</button><button class="btn ghost sm" data-x="${x.id}">🗑️ Hapus</button></div></div></details>`).join(''):'<p class="mini">Belum ada diary. Halaman kosong ini menunggu ceritamu ♡</p>';
}
function dNew(){editId=null;$('#dT').value='';$('#dX').value='';$('#dD').value=today();wc();$('#dSave').textContent='Simpan diary'}
$('#dNew').onclick=dNew;
$('#dIdea').onclick=()=>{$('#dIdeaTx').textContent='💡 '+pick(DI)};
$('#dSave').onclick=()=>{
  const x=$('#dX').value.trim();if(!x){toast('Tulis dulu ceritamu 🌷');return}
  const e={id:editId||Date.now(),d:$('#dD').value||today(),t:$('#dT').value.trim(),m:+$('#dM').value,x};
  S.dr=S.dr.filter(i=>i.id!==e.id);S.dr.push(e);mark();save();dNew();dList();progress();toast('Diary tersimpan 📔');
};
$('#dList').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.x){S.dr=S.dr.filter(i=>String(i.id)!==b.dataset.x);save();dList();progress();toast('Diary dihapus')}
  if(b.dataset.e){const i=S.dr.find(i=>String(i.id)===b.dataset.e);if(i){editId=i.id;$('#dT').value=i.t;$('#dX').value=i.x;$('#dD').value=i.d;$('#dM').value=i.m;wc();$('#dSave').textContent='Perbarui diary';$('#diary').scrollIntoView({behavior:'smooth'})}}
};
$('#dQ').oninput=dList;
$('#dAll').onclick=()=>{if(confirm('Hapus semua isi diary?')){S.dr=[];save();dList();progress();toast('Diary dihapus')}};
dList();wc();

/* Mood boost games */
let hc={t:null,m:null,s:0,l:0};
$('#hcStart').onclick=()=>{
  clearInterval(hc.t);clearInterval(hc.m);hc.s=0;hc.l=20;
  const a=$('#hcArena');a.innerHTML='<button class="hc" aria-label="Hati">💗</button>';const h=a.firstChild;
  const mv=()=>{h.style.left=Math.random()*80+'%';h.style.top=Math.random()*75+'%'};
  const info=()=>{$('#hcInfo').textContent=`Skor: ${hc.s} · Sisa waktu: ${hc.l} detik`};
  mv();info();h.onclick=()=>{hc.s++;mv();info()};
  hc.m=setInterval(mv,850);
  hc.t=setInterval(()=>{hc.l--;info();if(hc.l<=0){clearInterval(hc.t);clearInterval(hc.m);a.innerHTML=`<p class="end">Kamu menangkap ${hc.s} hati! 💗 Keren sekali.</p>`;if(hc.s>S.hc)S.hc=hc.s;$('#hcInfo').textContent='Rekor terbaikmu: '+S.hc;mark();save()}},1000);
};
const KC=['Kamu sudah cukup, apa adanya.','Hari ini boleh pelan-pelan.','Kamu pantas mendapat istirahat.','Ada kebaikan kecil yang menunggumu hari ini.','Kamu tumbuh lebih banyak dari yang kamu sadari.','Terima kasih sudah bertahan sampai hari ini.'];
function kc(){$('#kcBox').innerHTML=[0,1,2].map(()=>`<button class="kcard" data-m="${esc(pick(KC))}">🎴</button>`).join('')}
$('#kcBox').onclick=e=>{const b=e.target.closest('.kcard');if(b&&!b.classList.contains('open')){b.classList.add('open');b.textContent=b.dataset.m;mark();save()}};
$('#kcNew').onclick=kc;kc();
const PAL=['#ffb6d1','#d9c2ff','#bfe3ff','#ffd9b8','#c9f0d4','#fff3a8'];let pc=PAL[0];
$('#pal').innerHTML=PAL.map((c,i)=>`<button class="sw${i?'':' on'}" style="background:${c}" data-c="${c}" aria-label="Warna ${i+1}"></button>`).join('');
$('#pal').onclick=e=>{const b=e.target.closest('.sw');if(b){pc=b.dataset.c;document.querySelectorAll('.sw').forEach(x=>x.classList.toggle('on',x===b))}};
$('#pix').innerHTML='<button class="px" aria-label="Kotak"></button>'.repeat(64);
$('#pix').onclick=e=>{const b=e.target.closest('.px');if(b){b.style.background=pc;mark();save()}};
$('#pixClr').onclick=()=>document.querySelectorAll('.px').forEach(x=>x.style.background='');
$('#pixRnd').onclick=()=>document.querySelectorAll('.px').forEach(x=>x.style.background=pick(PAL));

/* Stress relief games */
let bp=0;
function bub(){bp=0;$('#bub').innerHTML='<button class="bub" aria-label="Gelembung"></button>'.repeat(30);$('#bubN').textContent='Dipecahkan: 0/30'}
$('#bub').onclick=e=>{const b=e.target.closest('.bub');if(!b||b.classList.contains('pop'))return;b.classList.add('pop');bp++;$('#bubN').textContent=`Dipecahkan: ${bp}/30`;if(bp===30){toast('Semua gelembung pecah, semoga lebih lega 🫧');mark();save()}};
$('#bubNew').onclick=bub;bub();
let br=null,bon=false;
function breathe(on){
  clearTimeout(br);const c=$('#bc');
  if(!on){c.style.transition='transform .6s';c.style.transform='scale(1)';$('#bt').textContent='Siap saat kamu siap';$('#bGo').textContent='Mulai bernapas';return}
  $('#bGo').textContent='Berhenti';let n=0;
  const ph=[['Tarik napas…',4,1.45],['Tahan…',4,1.45],['Hembuskan pelan…',6,1]];
  const step=()=>{const p=ph[n%3];$('#bt').textContent=p[0];$('#bCnt').textContent='Siklus ke-'+(Math.floor(n/3)+1);c.style.transition=`transform ${p[1]}s ease-in-out`;c.style.transform=`scale(${p[2]})`;n++;br=setTimeout(step,p[1]*1000)};
  step();mark();save();
}
$('#bGo').onclick=()=>{bon=!bon;breathe(bon)};
$('#wrGo').onclick=()=>{
  const t=$('#wrT').value.trim();if(!t){toast('Tulis kekhawatiranmu dulu 🌷');return}
  const s=document.createElement('span');s.className='fly';s.textContent='🎈 '+t.slice(0,60);$('#wrSky').appendChild(s);setTimeout(()=>s.remove(),4200);
  $('#wrT').value='';$('#wrMsg').textContent='Sudah dilepaskan. Tulisan ini tidak disimpan di mana pun ♡';mark();save();
};

/* ===== v3: navigasi bertahap, pesan, jurnal, quiz, games ===== */
let rnd=Math.random,cur={g:'home',s:null};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const R=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pk=a=>a[Math.floor(rnd()*a.length)];
S.fav=S.fav||{};S.best=S.best||{};S.gh=S.gh||[];S.jn=S.jn||[];S.scd=S.scd||{};S.scf=S.scf||[];S.vc=S.vc||[];
S.gd=Object.assign({pts:0,pl:[],dc:[],th:'Bahagia'},S.gd||{});
if(S.jr.length&&!S.jm){S.jn=S.jn.concat(S.jr.map((j,i)=>({id:Date.now()+i,d:j.d,m:4,q:'Jurnal lama',x:j.a.map((x,k)=>x?JQ[k]+' '+x:'').filter(Boolean).join('\n')})));S.jm=1;save()}
Object.assign(GN,{pesan:'💌 Pesan & Quotes',selfcare:'🌷 Self-Care & Jurnal'});
const MN={
kesehatan:[['health','🩺','Health Corner','Pusing, sakit perut, gigi, sariawan'],['period','🌙','Period Care','Tracker, diary haid, emergency kit'],['healthplus','🥗','Saran Kesehatan Lengkap','13 topik dan water tracker'],['pgejala','🩺','Cek Gejala Haid','20 gejala, tanya-jawab dan solusi']],
mood:[['mood','😊','Mood Booster','Check-in, generator, tantangan'],['solusi','🌈','Mood Solutions','15 situasi perasaan'],['badmood','☁️','Bye Bye Bad Mood','Panduan cepat'],['quizsec','🎀','Self-Care Girl Quiz','Temukan tipemu']],
selfcare:[['sc','🛁','Self-Care Ideas','Ide, filter, favorit'],['selfcare','✅','Checklist Harian','Rutinitas kecil'],['jurnal','📓','Jurnal Kecilku','Mood tracker dan riwayat'],['diary','📔','My Diary','Cerita bebas']],
pesan:[['gen','✨','Happiness Generator','Pesan per kategori'],['jarsec','🫙','Happiness Jar','Ambil kertas'],['cmp','🎁','Compliments & Surprise','Pujian dan kejutan'],['qt','💬','Quotes Corner','Kutipan estetik'],['kindness','🎴','Kindness Cards','15 kategori kartu']],
games:[['emoji','🔤','Emoji Guessing','Easy, Normal, Hard'],['math','➕','Math Games','5 jenis permainan'],['english','🇬🇧','English Games','Kosakata, grammar, riddles'],['gardensec','🌷','Virtual Garden','Tanam dan rawat'],['moodgames','💗','Mood Boost Games','Heart Catcher dan lainnya'],['stress','🫧','Stress Relief','Bubble, napas, worry'],['fun','🎈','Fun Corner Classic','Game dan quiz klasik']],
edukasi:[['girltalk','📚','Girl Talk','Edukasi perempuan'],['progress','📈','My Happy Progress','Statistik dan kalender']]};
const ach=()=>{const a=[];if(S.gh.length)a.push('🎮 Pemain pertama');if(S.gh.some(x=>x.p))a.push('💯 Ronde sempurna');if(S.gh.length>=10)a.push('🏅 10 permainan');if(S.g2.col.length>0)a.push('🌷 Bunga mekar');if(S.g2.dc.length>=3)a.push('🎀 Taman dihias');return a.join(' · ')||'belum ada, mulai bermain dulu ya ♡'};
function renderMenu(g){
  let h=`<div class="wrap"><h2>${GN[g]}<small>Pilih yang ingin kamu buka</small></h2><div class="hubg">${MN[g].map(m=>`<button class="gcard" data-go="${g}" data-sub="${m[0]}"><span>${m[1]}</span><b>${m[2]}</b><small>${m[3]}</small></button>`).join('')}</div>`;
  if(g==='games')h+=`<div class="card" style="margin-top:22px"><h3>🏆 Skor terbaik</h3><p>${['emoji','math','english'].map(k=>k+': '+(S.best[k]||0)).join(' · ')}</p><p class="mini">Pencapaian: ${ach()}</p></div>`;
  $('#gmenu').innerHTML=h+'</div>';
}
function go(g,s){
  cur={g,s:s||null};
  if(g!=='home'&&!s)renderMenu(g);
  document.querySelectorAll('main section[data-g]').forEach(x=>{const d=x.dataset.g;x.hidden=d==='all'?false:g==='home'?d!=='home':s?x.id!==s:x.id!=='gmenu'});
  $('#gbar').hidden=g==='home';
  const sub=s&&MN[g].find(m=>m[0]===s);
  $('#gTitle').textContent=(GN[g]||'')+(sub?' › '+sub[2]:'');
  $('#menu').classList.remove('open');
  document.querySelectorAll('#menu button').forEach(b=>b.classList.toggle('on',b.dataset.go===g));
  progress();scrollTo({top:0,behavior:'smooth'});
}
$('#back').onclick=()=>cur.s?go(cur.g):go('home');
$('#homeBtn').onclick=()=>go('home');

/* ---------- Deck pesan ---------- */
const GEN={
'Bad Mood':['Bad mood hari ini bukan tanda kamu gagal. Kamu hanya manusia yang butuh jeda.','Boleh kok belum ingin ramah pada dunia hari ini. Ramahlah dulu pada dirimu sendiri.','Tarik napas pelan tiga kali. Kamu tidak harus membereskan semuanya sekarang.'],
'Period Support':['Tubuhmu sedang bekerja keras. Istirahat itu bukan malas, itu merawat diri.','Kalau haid bikin lemas, pilih satu hal penting saja hari ini. Sisanya boleh menunggu.','Siapkan minuman hangat dan tempat yang nyaman. Kamu pantas diperlakukan lembut hari ini.'],
'Self-Love':['Kamu tidak perlu sempurna untuk pantas dicintai, termasuk oleh dirimu sendiri.','Coba bicara pada dirimu seperti kamu bicara pada sahabat yang sedang kesulitan.','Merawat diri bukan egois. Itu cara agar kamu punya tenaga untuk hal yang kamu sayangi.'],
'Happy Thoughts':['Mungkin ada hal kecil yang manis hari ini dan belum kamu sadari. Coba cari satu.','Bayangkan minuman favorit, selimut hangat, dan lagu yang kamu suka. Itu sudah awal yang baik.','Ada dirimu di masa depan yang bersyukur kamu tidak menyerah hari ini.'],
'Sweet Affirmations':['Aku boleh melangkah pelan, yang penting aku tetap berjalan.','Perasaanku valid dan aku boleh merasakannya.','Aku cukup, bahkan di hari ketika belum banyak yang kulakukan.'],
'Motivasi':['Langkah kecil tetap langkah. Kamu tidak harus berlari.','Mulai dari yang paling mudah. Lima menit pertama biasanya yang tersulit.','Kemajuan tidak selalu terlihat. Kadang tumbuh itu diam-diam.'],
'Overthinking':['Tuliskan pikiranmu, lalu tanya: ini fakta atau kekhawatiran? Kepalamu bisa sedikit lebih ringan.','Kamu tidak harus memecahkan semua kemungkinan malam ini. Besok kamu lebih siap berpikir.','Pikiran yang ramai bukan tanda kamu lemah. Mungkin kamu terlalu lama membawa semuanya sendirian.'],
'Emotional Support':['Kamu boleh menangis. Itu tidak membuatmu lemah.','Kalau terasa berat, ceritalah pada orang yang kamu percaya. Kamu tidak harus kuat sendirian.','Apa pun yang kamu rasakan sekarang, kamu tidak salah karena merasakannya.'],
'Hari Kesepian':['Merasa sepi tidak berarti kamu tidak berharga. Mungkin kamu hanya butuh dipeluk, bukan diberi solusi.','Coba kirim pesan sederhana ke seseorang: "Lagi apa?". Kadang itu sudah cukup.','Kamu layak ditemani, dan kamu bisa mulai dengan menemani dirimu sendiri secara lembut.'],
'Tired Girl':['Kalau kamu lelah, tubuhmu sedang jujur. Dengarkan pelan-pelan.','Hari ini cukup dengan yang bisa kamu lakukan. Tidur nyenyak juga pencapaian.','Tidak ada hadiah untuk memaksakan diri sampai habis. Isi ulang energimu dulu.'],
'Confidence':['Kamu tidak harus yakin seratus persen untuk mulai. Berani sedikit saja sudah cukup.','Caramu unik, dan itu bukan kekurangan.','Salah itu bagian dari belajar, bukan bukti bahwa kamu tidak mampu.'],
'Gentle Reminders':['Sudah minum air? Sudah duduk dengan nyaman? Perhatian kecil pada tubuhmu itu berharga.','Bahumu mungkin tegang. Turunkan pelan-pelan, lalu tarik napas.','Kamu boleh berhenti sebentar tanpa merasa bersalah.'],
'Funny Happiness':['Kalau hari ini terasa kacau, anggap saja kamu tokoh utama di episode yang tegang. Besok ada episode baru.','Pengingat: camilan adalah dukungan moral yang sah.','Kalau dunia terasa berat, setidaknya bantal masih setia padamu.'],
'Morning Motivation':['Selamat pagi. Satu hal kecil yang kamu tunggu hari ini sudah cukup untuk memulai.','Hari baru bukan berarti harus langsung sempurna. Mulai dengan segelas air dan senyum kecil.','Pagi ini kamu boleh memilih kecepatanmu sendiri.'],
'Night Reminders':['Hari ini sudah berlalu. Terima kasih sudah bertahan, sekarang saatnya melepas pelan-pelan.','Letakkan bebanmu malam ini. Besok bisa kamu angkat lagi dengan tenaga baru.','Selamat malam. Semoga tubuhmu bisa benar-benar beristirahat.'],
'Alasan Tersenyum':['Hangatnya minuman di tanganmu adalah alasan kecil untuk tersenyum.','Kamu sudah melewati banyak hari sulit. Itu alasan besar untuk bangga.','Bunga mekar tanpa terburu-buru, dan kamu juga boleh.'],
'Hari Sulit':['Hari sulit pun akan berlalu, dan kamu tidak perlu melewatinya dengan sempurna.','Kalau hari ini hanya bisa bertahan, itu sudah hebat.','Kamu tidak sendirian. Meminta tolong adalah keberanian, bukan kelemahan.']};
const JAR2={
'Little Reminders':['Minum air dulu, ya. Tubuhmu pasti berterima kasih.','Duduk tegak sebentar, lemaskan bahu, lalu tarik napas.','Kamu tidak harus membalas semua pesan sekarang.'],
'Reasons to Smile':['Ada hari esok, dan kamu boleh memulainya dengan lebih ringan.','Seseorang pernah merasa terbantu hanya karena kehadiranmu.','Kamu sudah sampai sejauh ini. Itu bukan hal kecil.'],
'Self-Love':['Kamu berhak diperlakukan lembut, terutama oleh dirimu sendiri.','Kamu boleh menyukai dirimu apa adanya.','Perasaanmu layak didengar, termasuk olehmu.'],
'Hari Sulit':['Hari ini berat, dan kamu boleh mengakuinya.','Tidak apa-apa kalau hari ini kamu hanya bertahan.','Setelah malam, biasanya ada pagi yang lebih tenang.'],
"You're Doing Great":['Kamu sedang berusaha, dan itu terlihat.','Proses lambat tetap proses yang berharga.','Kamu lebih berkembang daripada yang kamu kira.'],
'Hal yang Patut Dirayakan':['Kamu bangun dan mencoba lagi. Rayakan itu.','Satu tugas kecil selesai? Itu layak dirayakan.','Kamu pernah melewati hal yang dulu kamu kira tidak sanggup.']};
const CMP2={
'Sweet Compliments':['Senyummu bisa membuat hari orang lain lebih cerah.','Kamu pendengar yang hangat dan menenangkan.','Caramu peduli pada orang lain itu indah.'],
"You're Doing Great":['Kamu sudah berusaha keras, dan itu keren.','Terima kasih sudah tetap mencoba hari ini.','Kamu berkembang dengan caramu sendiri.'],
'Beautiful Soul':['Hatimu lembut dan itu kekuatan, bukan kelemahan.','Kamu membawa suasana yang menenangkan.','Ada kebaikan dalam dirimu yang nyata.'],
'Stronger Than You Think':['Kamu sudah melewati hal-hal yang tidak mudah.','Bertahan di hari berat adalah kekuatan juga.','Kamu lebih tangguh daripada yang kamu sadari.'],
'Messages for Bad Days':['Hari buruk tidak menghapus semua hal baik tentangmu.','Kamu boleh lelah. Kamu tetap luar biasa.','Pelukan hangat untukmu hari ini 🤗'],
'Little Love Notes':['Dear me, terima kasih sudah bertahan.','Dear me, kamu pantas istirahat tanpa rasa bersalah.','Dear me, aku bangga padamu hari ini.']};
const QT={
'Self-Love':['Merawat diri bukan hadiah, tapi kebutuhan.','Kamu bukan proyek yang harus selesai, kamu manusia yang boleh bertumbuh.','Cintai dirimu seperti kamu mencintai sahabatmu.'],
'Healing':['Pulih tidak lurus, kadang naik, kadang turun, tetap maju.','Tidak apa-apa pulih lebih lambat dari yang orang lain kira.','Luka butuh waktu dan kelembutan, bukan tekanan.'],
'Happiness':['Bahagia sering bersembunyi di hal-hal kecil.','Tidak harus selalu bahagia untuk tetap menjalani hidup yang baik.','Senyum kecil hari ini sudah cukup.'],
'Confidence':['Kamu tidak harus sama dengan siapa pun untuk berharga.','Percaya diri tumbuh dari mencoba, bukan menunggu siap.','Suaramu pantas didengar.'],
'Growth':['Tumbuh itu pelan, tapi tidak pernah sia-sia.','Setiap kesalahan adalah guru yang tidak minta bayaran.','Kamu sedang menjadi versi dirimu yang baru.'],
'Rest and Relaxation':['Istirahat adalah bagian dari perjalanan, bukan penundaan.','Berhenti sebentar bukan berarti tertinggal.','Tenang itu juga produktif.'],
'Difficult Days':['Hari yang berat tidak menentukan seluruh hidupmu.','Bertahanlah sebentar lagi, tidak harus sendirian.','Badai tidak bertahan selamanya.'],
'Being Yourself':['Jadilah dirimu, yang lain sudah ada orangnya.','Keunikanmu bukan kekurangan.','Kamu boleh berubah dan tetap menjadi dirimu.']};
const DK={gen:{s:'Pilih kategori pesan yang kamu butuhkan, atau biarkan kejutan memilihkan.',d:GEN},jar:{s:'Ketuk toples untuk mengambil satu kertas, atau pilih kategori.',d:JAR2,jar:1},cmp:{s:'Pilih jenis pesan, lalu buka hadiahnya.',d:CMP2,fx:1},qt:{s:'Pilih kategori kutipan.',d:QT}};
function confetti(el){el.style.position='relative';for(let i=0;i<24;i++){const s=document.createElement('span');s.className='cf';s.textContent=pick(['🎉','✨','💖','🌸','⭐']);s.style.left=Math.random()*100+'%';s.style.animationDelay=Math.random()*.4+'s';el.appendChild(s);setTimeout(()=>s.remove(),2400)}}
function deck(k){
  const o=DK[k],el=$('#dk-'+k),cats=Object.keys(o.d);S.fav[k]=S.fav[k]||[];let hist=[],seen=[],cat=null,now='';
  const menu=()=>{el.innerHTML=`<p class="sub">${o.s}</p>${o.jar?'<div class="jar big" data-c="*" role="button">🫙</div>':''}<div class="chips" style="justify-content:center">${cats.map(c=>`<button data-c="${esc(c)}">${c}</button>`).join('')}<button data-c="*">🎲 Acak kategori</button><button data-c="♥">♥ Favorit (${S.fav[k].length})</button></div>`};
  const show=c=>{
    if(c==='♥'){el.innerHTML=`<h3>♥ Favoritmu</h3>${S.fav[k].length?S.fav[k].map((t,i)=>`<div class="ent"><div>${esc(t)}</div><button data-a="rm" data-i="${i}">🗑️</button></div>`).join(''):'<p class="mini">Belum ada favorit. Ketuk ♡ pada pesan yang kamu suka.</p>'}<button class="btn ghost" data-a="menu">← Kategori</button>`;return}
    cat=c;const ct=c==='*'?pk(cats):c;let pool=o.d[ct].filter(t=>!seen.includes(t));
    if(!pool.length){seen=seen.filter(t=>!o.d[ct].includes(t));pool=o.d[ct]}
    now=pool[Math.floor(Math.random()*pool.length)];seen.push(now);hist.unshift(now);
    el.innerHTML=`<div class="dcard${o.jar?' paper':''}"><small>${o.jar?'📜 ':o.fx?'🎁 ':''}${ct}</small><p>${esc(now)}</p></div><div class="row cen"><button class="btn" data-a="next">Berikutnya</button><button class="btn ghost" data-a="fav">${S.fav[k].includes(now)?'♥':'♡'} Favorit</button><button class="btn ghost" data-a="cp">Salin</button><button class="btn ghost" data-a="menu">← Kategori</button></div><details><summary>Riwayat sesi ini</summary><div>${hist.slice(1,8).map(x=>`<p class="mini">• ${esc(x)}</p>`).join('')||'<p class="mini">Belum ada.</p>'}</div></details>`;
    if(o.fx)confetti(el);mark();save();
  };
  el.onclick=e=>{const b=e.target.closest('[data-c],[data-a]');if(!b)return;const a=b.dataset.a;
    if(b.dataset.c!==undefined)return show(b.dataset.c);
    if(a==='next')show(cat);else if(a==='menu')menu();
    else if(a==='fav'){const f=S.fav[k],i=f.indexOf(now);if(i<0)f.push(now);else f.splice(i,1);save();b.textContent=(i<0?'♥':'♡')+' Favorit'}
    else if(a==='cp'){try{navigator.clipboard.writeText(now).then(()=>toast('Pesan disalin 📋'),()=>toast('Tidak bisa menyalin'))}catch(x){toast('Tidak bisa menyalin')}}
    else if(a==='rm'){S.fav[k].splice(+b.dataset.i,1);save();show('♥')}};
  menu();
}
['gen','jar','cmp','qt'].forEach(deck);

/* ---------- Mood Solutions ---------- */
const SOL={
'Saat bad mood':['Tarik napas 4-6|Tarik napas 4 hitungan, hembuskan 6 hitungan, ulangi beberapa kali. Ini membantu tubuh lebih rileks.','Ubah suasana kecil|Buka jendela atau ganti musik. Perubahan kecil kadang menggeser suasana hati.'],
'Saat haid':['Kompres hangat|Letakkan handuk hangat di perut bila terasa nyaman. Panasnya bisa membuat otot lebih rileks.','Kurangi tuntutan|Pilih satu tugas penting saja. Tubuh yang sedang bekerja ekstra butuh ruang.'],
'Saat mudah marah':['Beri jeda|Menjauh 5 menit dari situasinya sebelum bereaksi supaya kamu tidak menyesal belakangan.','Minum air dingin|Minum perlahan sambil menenangkan napas, cara sederhana untuk menurunkan tegang.'],
'Saat ingin menangis':['Biarkan menangis|Menangis adalah cara tubuh melepas emosi. Cari tempat yang aman dan beri waktu.','Cuci muka lalu minum|Setelah reda, cuci muka dan minum air agar tubuh terasa lebih segar.'],
'Saat cemas':['Grounding 5-4-3-2-1|Sebutkan 5 hal yang kamu lihat, 4 yang bisa disentuh, 3 yang didengar, 2 yang dicium, 1 yang dirasa. Perhatian kembali ke saat ini.','Tulis kekhawatiranmu|Pisahkan mana yang bisa dikendalikan dan tidak, lalu pilih satu langkah kecil.'],
'Saat overthinking':['Fakta vs kekhawatiran|Buat dua kolom di kertas. Banyak kekhawatiran ternyata belum menjadi fakta.','Beri batas waktu|Izinkan dirimu memikirkannya 10 menit, lalu alihkan ke aktivitas lain.'],
'Saat bosan':['Coba hal baru kecil|Resep sederhana atau lagu baru. Hal baru kecil bisa menyegarkan pikiran.','Rapikan satu sudut|Aktivitas ringan yang memberi rasa selesai tanpa melelahkan.'],
'Saat kesepian':['Kirim satu pesan|Sapa teman atau keluarga dengan pesan singkat. Tidak perlu topik besar.','Keluar sebentar|Duduk di tempat yang ada orang, misalnya taman atau kafe. Kehadiran orang lain kadang membantu.'],
'Saat kehilangan motivasi':['Aturan 5 menit|Mulai tugasnya hanya 5 menit. Biasanya setelah mulai, lanjutnya lebih mudah.','Pecah jadi langkah kecil|Tulis langkah pertama yang paling mudah, lalu kerjakan itu saja.'],
'Saat tidak percaya diri':['Catat tiga hal yang sudah kamu bisa|Mengingat kemampuan nyata membantu menyeimbangkan pikiran yang terlalu keras.','Bicara seperti pada sahabat|Ganti kalimat kasar pada diri dengan kalimat yang akan kamu ucapkan pada temanmu.'],
'Saat kelelahan':['Tidur siang singkat|Sekitar 20 menit bisa menyegarkan tanpa membuat terlalu mengantuk.','Tunda yang tidak mendesak|Pilih apa yang benar-benar perlu hari ini; sisanya jadwalkan ulang.'],
'Saat ingin menyendiri':['Waktu sendiri yang berkualitas|Matikan notifikasi 30 menit dan lakukan hal yang kamu suka.','Beri kabar singkat|Katakan pada orang dekat kamu butuh waktu sendiri agar mereka tidak khawatir.'],
'Saat kewalahan':['Brain dump|Tulis semua yang ada di kepala, lalu pilih tiga yang paling penting.','Minta bantuan|Menyampaikan kebutuhan pada orang tepercaya bukan kelemahan.'],
'Saat merasa tidak dihargai':['Sampaikan dengan tenang|Gunakan kalimat "Aku merasa... saat...". Cara ini mengurangi salah paham.','Hargai dirimu dulu|Tulis satu hal yang kamu lakukan dengan baik hari ini, sekecil apa pun.'],
'Saat sedih tanpa tahu alasannya':['Tidak harus tahu alasannya|Perasaan boleh hadir tanpa penjelasan. Cukup akui: "Aku sedang sedih."','Periksa kebutuhan dasar|Sudah makan, minum, dan tidur cukup? Kadang tubuh memengaruhi perasaan.']};
let sl=null;
function sol(){const el=$('#sol');
  if(!sl){el.innerHTML=`<p class="note">Tidak ada cara yang pasti menghilangkan bad mood. Coba satu per satu dan pilih yang terasa cocok. Jika perasaanmu terus berat atau mengganggu aktivitas, bicaralah dengan orang tepercaya atau tenaga profesional.</p><div class="chips">${Object.keys(SOL).map(c=>`<button data-s="${c}">${c}</button>`).join('')}</div>`;return}
  el.innerHTML=`<h3>${sl}</h3>${SOL[sl].map(t=>{const[a,b]=t.split('|');return`<div class="ent"><div><b>${a}</b><br>${b}</div></div>`}).join('')}<button class="btn ghost" data-s="">← Pilih situasi lain</button>`}
$('#sol').onclick=e=>{const b=e.target.closest('[data-s]');if(b){sl=b.dataset.s||null;if(sl){mark();save()}sol()}};
sol();

/* ---------- Self-Care Ideas ---------- */
const SC={
Physical:['Mandi air hangat|15|1|I|Atur suhu air yang nyaman, nikmati pelan-pelan tanpa terburu-buru.','Peregangan ringan|10|1|I|Gerakkan leher, bahu, dan punggung perlahan. Berhenti jika terasa nyeri.','Merawat rambut|20|2|I|Sisir lembut dan pijat kulit kepala sebentar dengan produk yang biasa cocok untukmu.','Jalan santai|20|1|O|Jalan di sekitar rumah sambil memperhatikan hal-hal kecil di sekitarmu.'],
Emotional:['Menulis perasaan|10|1|I|Tulis apa pun tanpa dinilai. Tidak perlu rapi.','Daftar hal yang berhasil dilewati|10|1|I|Catat tiga hal sulit yang sudah kamu lewati bulan ini.','Surat untuk diri sendiri|15|2|I|Tulis surat singkat seperti untuk sahabat yang sedang lelah.','Melepaskan beban di kertas|10|1|I|Tulis satu beban, lalu remas kertasnya sebagai simbol melepaskan.'],
Mental:['Jeda media sosial|30|2|I|Simpan HP satu sesi lalu lakukan hal yang kamu suka.','Membaca buku|20|1|I|Baca beberapa halaman saja, tidak perlu tamat.','Menyusun prioritas|10|1|I|Pilih tiga hal terpenting hari ini; sisanya boleh menunggu.','Duduk di taman|20|1|O|Duduk tenang di luar dan perhatikan suara serta udara sekitarmu.'],
Creative:['Menggambar bebas|20|1|I|Coretan apa saja boleh, nikmati prosesnya.','Mewarnai|20|1|I|Pilih warna yang kamu suka, tidak ada aturan benar atau salah.','Membuat playlist|15|1|I|Kumpulkan lagu yang cocok dengan moodmu hari ini.','Menghias sudut kamar|30|2|I|Tambahkan lampu kecil, foto, atau tanaman di sudut favoritmu.'],
Social:['Menghubungi teman|15|1|I|Kirim pesan atau telepon singkat tanpa perlu topik besar.','Waktu bersama keluarga|30|1|I|Makan atau ngobrol santai tanpa HP.','Bercerita pada orang tepercaya|20|2|I|Sampaikan satu hal yang kamu rasakan, tanpa perlu mencari solusi.','Menetapkan batasan sehat|10|3|I|Latih kalimat sopan seperti "Aku butuh istirahat dulu ya." lalu gunakan saat perlu.'],
Cozy:['Menonton film favorit|90|1|I|Siapkan selimut dan camilan, pilih film yang membuatmu nyaman.','Teh atau cokelat hangat|10|1|I|Seduh pelan-pelan dan nikmati hangatnya di tangan.','Mendengarkan suara hujan|15|1|I|Putar suara hujan atau musik lembut sambil rebahan.','Membaca di sudut nyaman|30|1|I|Pilih tempat ternyaman dan nikmati bacaan ringan.'],
Period:['Kompres hangat|15|1|I|Gunakan handuk hangat (tidak terlalu panas) di perut bila terasa nyaman.','Minum cukup air|5|1|I|Siapkan botol di dekatmu dan minum sedikit demi sedikit.','Pilih aktivitas ringan|20|1|I|Pilih satu hal santai saja hari ini, seperti membaca atau menonton.','Catat kondisi tubuh|5|1|I|Tulis gejala dan perasaanmu. Jika nyeri berat atau mengganggu aktivitas, periksa ke tenaga kesehatan.']};
const MC=[['Creative','Social'],['Social','Emotional'],['Emotional','Cozy'],['Physical','Mental'],['Cozy','Period'],['Physical','Cozy'],['Mental','Emotional'],['Creative','Social']];
let sf={c:'Semua',p:'',m:'',one:null};
function scr(){
  const all=Object.entries(SC).flatMap(([c,l])=>l.map(s=>{const[n,m,lv,p,h]=s.split('|');return{c,n,m,lv:+lv,p,h}}));
  let l=all.filter(x=>(sf.c==='Semua'||sf.c==='♥ Favorit'||x.c===sf.c)&&(!sf.p||x.p===sf.p)&&(sf.m===''||MC[+sf.m].includes(x.c))&&(sf.c!=='♥ Favorit'||S.scf.includes(x.n)));
  if(sf.one)l=l.filter(x=>x.n===sf.one);
  $('#scx').innerHTML=`<div class="chips">${['Semua',...Object.keys(SC),'♥ Favorit'].map(c=>`<button data-sc="${c}" class="${sf.c===c?'on':''}">${c}</button>`).join('')}</div><div class="grid2"><label>Tempat<select id="sp"><option value="">Semua</option><option value="I"${sf.p==='I'?' selected':''}>Indoor</option><option value="O"${sf.p==='O'?' selected':''}>Outdoor</option></select></label><label>Sesuai moodku<select id="sm"><option value="">Semua mood</option>${M.map((m,i)=>`<option value="${i}"${sf.m===String(i)?' selected':''}>${m[0]} ${m[1]}</option>`).join('')}</select></label></div><button class="btn" data-sc="🎲">🎲 Acak satu ide</button><div style="margin-top:14px">${l.length?l.map(x=>`<div class="ent"><div><b>${x.n}</b><br><small>${x.m} menit · ${['Mudah','Sedang','Menantang'][x.lv-1]} · ${x.p==='I'?'Indoor':'Outdoor'} · ${x.c}</small><br>${x.h}</div><div><label class="chk"><input type="checkbox" data-sd="${esc(x.n)}" ${S.scd[x.n]===today()?'checked':''}><span>Sudah</span></label><button data-sf="${esc(x.n)}" aria-label="Favorit">${S.scf.includes(x.n)?'♥':'♡'}</button></div></div>`).join(''):'<p class="mini">Belum ada ide yang cocok dengan filter ini.</p>'}</div>`;
}
$('#scx').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.sc){if(d.sc==='🎲'){const all=Object.values(SC).flat().map(s=>s.split('|')[0]);sf.one=pick(all)}else{sf.c=d.sc;sf.one=null}scr()}
  else if(d.sf){const i=S.scf.indexOf(d.sf);if(i<0)S.scf.push(d.sf);else S.scf.splice(i,1);save();scr()}};
$('#scx').onchange=e=>{const t=e.target;if(t.id==='sp'){sf.p=t.value;sf.one=null;scr()}else if(t.id==='sm'){sf.m=t.value;sf.one=null;scr()}else if(t.dataset.sd){if(t.checked){S.scd[t.dataset.sd]=today();mark()}else delete S.scd[t.dataset.sd];save();progress()}};
scr();

/* ---------- Jurnal Kecilku ---------- */
const JM=[['🤩','Sangat bahagia'],['😊','Bahagia'],['😌','Tenang'],['🙏','Bersyukur'],['😐','Biasa saja'],['🥲','Sedikit sedih'],['😣','Bad mood'],['😤','Kesal'],['😰','Cemas'],['😴','Lelah'],['😕','Bingung'],['🫂','Kesepian'],['🌀','Overthinking'],['🌙','Ingin sendiri'],['🥳','Bersemangat'],['😞','Kecewa']];
const JQ2=['Apa yang paling aku rasakan hari ini?','Apa yang membuatku tersenyum hari ini?','Apakah ada sesuatu yang membuatku sedih?','Apa hal yang paling mengganggu pikiranku?','Apa hal kecil yang patut aku syukuri?','Apa yang ingin aku ceritakan hari ini?','Apakah aku sudah memberikan waktu untuk diriku sendiri?','Apa yang paling aku butuhkan sekarang?','Apa yang ingin aku lepaskan?','Apa pencapaian kecilku hari ini?','Siapa yang membuat hariku lebih baik?','Apa yang ingin aku perbaiki besok?','Apa yang ingin aku katakan kepada diriku sendiri?','Hal apa yang membuatku merasa dihargai?','Apa yang ingin aku lakukan untuk membahagiakan diriku?','Apa yang membuatku merasa aman dan nyaman?','Apa yang sedang aku khawatirkan?','Apa yang ingin aku rayakan dari diriku?','Apa satu hal yang ingin aku maafkan dari diriku?','Jika hari ini bisa diulang, apa yang ingin aku lakukan berbeda?','Siapa teman yang ingin aku ucapkan terima kasih?','Kenangan menyenangkan apa yang teringat hari ini?','Apa yang membuatku merasa dekat dengan keluargaku?','Apa mimpi kecil yang ingin aku wujudkan bulan ini?','Apa yang ingin aku pelajari dalam waktu dekat?','Lagu apa yang cocok dengan perasaanku hari ini?','Apa yang membuatku tertawa baru-baru ini?','Apa kebiasaan baik yang ingin aku mulai?','Apa kebiasaan yang ingin aku kurangi?','Siapa yang ingin aku hubungi, dan kenapa?','Hal apa yang paling aku sukai dari rumahku?','Apa yang membuatku bangga pada diriku minggu ini?','Apa yang tubuhku butuhkan hari ini?','Apa batasan yang ingin aku jaga?','Apa yang membuatku merasa tenang?','Kalau aku punya satu hari bebas, apa yang akan aku lakukan?','Apa harapan terbesarku saat ini?','Apa pelajaran dari hari yang sulit kemarin?','Pujian apa yang pantas aku berikan pada diriku?','Apa hal sederhana yang selalu membuatku senang?','Bagaimana hubunganku dengan sahabat-sahabatku saat ini?','Pengalaman seru apa yang ingin aku coba?','Apa yang ingin aku ingat dari hari ini?','Apa yang membuatku merasa kuat?','Apa yang sedang aku tunggu dengan senang hati?','Apa yang ingin aku sampaikan pada diriku di masa depan?','Siapa yang menjadi inspirasiku, dan kenapa?','Apa yang membuatku merasa terhubung dengan orang lain?','Apa yang ingin aku maafkan dari orang lain agar hatiku ringan?','Bagaimana caraku beristirahat hari ini?','Satu hal baik yang terjadi hari ini apa?'];
let jt='w',jm=-1,jq='',jx='',je=null,jd=today(),jc=new Date();jc.setDate(1);
function jr(){
  const el=$('#jn');let b='';
  const tabs=`<div class="tabs">${[['w','✍️ Tulis'],['h','📅 Riwayat & Kalender'],['s','📊 Ringkasan Mood']].map(t=>`<button data-j="${t[0]}" class="${jt===t[0]?'on':''}">${t[1]}</button>`).join('')}</div>`;
  if(jt==='w')b=`<p class="note">🔒 Jurnalmu hanya tersimpan di perangkat ini (localStorage) dan tidak dikirim ke mana pun.</p><label>Tanggal<input type="date" id="jd" value="${jd}"></label><p><b>Bagaimana perasaanmu hari ini?</b></p><div class="chips">${JM.map((m,i)=>`<button data-m="${i}" class="${jm===i?'on':''}">${m[0]} ${m[1]}</button>`).join('')}</div><div class="result">${jq||'Tekan tombol di bawah untuk mendapat pertanyaan jurnal.'}</div><button class="btn ghost sm" data-j="q">🎲 Pertanyaan random</button><label>Ceritamu<textarea id="jx" rows="7" placeholder="Tulis bebas di sini...">${esc(jx)}</textarea></label><div class="row"><button class="btn" data-j="save">${je?'Perbarui jurnal':'Simpan jurnal'}</button>${je?'<button class="btn ghost" data-j="cancel">Batal edit</button>':''}</div>`;
  else if(jt==='h'){
    const y=jc.getFullYear(),mo=jc.getMonth(),f=new Date(y,mo,1).getDay(),n=new Date(y,mo+1,0).getDate(),map={};S.jn.forEach(x=>map[x.d]=JM[x.m][0]);
    let c=['Mg','Sn','Sl','Rb','Km','Jm','Sb'].map(d=>`<b>${d}</b>`).join('')+'<span></span>'.repeat(f);
    for(let d=1;d<=n;d++){const k=fmt(new Date(y,mo,d));c+=`<div class="day${k===today()?' tod':''}">${map[k]||d}</div>`}
    b=`<div class="calh"><button class="ib" data-j="pm" aria-label="Bulan sebelumnya">‹</button><b>${jc.toLocaleDateString('id-ID',{month:'long',year:'numeric'})}</b><button class="ib" data-j="nm" aria-label="Bulan berikutnya">›</button></div><div class="cal">${c}</div><h4>Riwayat jurnal</h4>`+(S.jn.length?[...S.jn].sort((a,b)=>b.d.localeCompare(a.d)||b.id-a.id).map(x=>`<details><summary>${JM[x.m][0]} ${longDate(x.d)} · ${JM[x.m][1]}</summary><div>${x.q?`<p class="mini">${esc(x.q)}</p>`:''}<p style="white-space:pre-wrap">${esc(x.x)}</p><div class="row"><button class="btn ghost sm" data-ed="${x.id}">✏️ Edit</button><button class="btn ghost sm" data-del="${x.id}">🗑️ Hapus</button></div></div></details>`).join(''):'<p class="mini">Belum ada jurnal. Halaman ini siap kapan pun kamu ingin menulis.</p>');
  }else{
    const cnt=Array(16).fill(0);S.jn.forEach(x=>cnt[x.m]++);const mx=Math.max(1,...cnt);
    b=`<p>Total jurnal: <b>${S.jn.length}</b></p>${JM.map((m,i)=>`<div class="mrow"><span>${m[0]} ${m[1]}</span><div class="bar"><i style="width:${cnt[i]/mx*100}%"></i></div><b>${cnt[i]}</b></div>`).join('')}<h4>Perubahan mood (7 jurnal terakhir)</h4><p style="font-size:1.6rem">${[...S.jn].sort((a,b)=>a.d.localeCompare(b.d)||a.id-b.id).slice(-7).map(x=>JM[x.m][0]).join(' → ')||'—'}</p><p class="mini">Ini hanya gambaran perasaanmu dari waktu ke waktu. Tidak ada mood yang salah.</p>`;
  }
  el.innerHTML=tabs+b;
}
$('#jn').addEventListener('input',e=>{if(e.target.id==='jx')jx=e.target.value;if(e.target.id==='jd')jd=e.target.value});
$('#jn').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.m!==undefined)jm=+d.m;
  else if(d.ed){const x=S.jn.find(i=>String(i.id)===d.ed);if(x){je=x.id;jm=x.m;jx=x.x;jd=x.d;jq=x.q||'';jt='w'}}
  else if(d.del){S.jn=S.jn.filter(i=>String(i.id)!==d.del);save();toast('Jurnal dihapus')}
  else if(d.j==='q')jq=pick(JQ2);
  else if(d.j==='save'){if(jm<0){toast('Pilih mood dulu ya 🌷');return}if(!jx.trim()){toast('Tulis ceritamu dulu 🌷');return}
    const n={id:je||Date.now(),d:jd||today(),m:jm,q:jq,x:jx.trim()};S.jn=S.jn.filter(i=>i.id!==n.id);S.jn.push(n);mark();save();je=null;jm=-1;jx='';jq='';jd=today();toast('Jurnal tersimpan 📓');jt='h';progress()}
  else if(d.j==='cancel'){je=null;jm=-1;jx='';jq='';jd=today()}
  else if(d.j==='pm')jc.setMonth(jc.getMonth()-1);
  else if(d.j==='nm')jc.setMonth(jc.getMonth()+1);
  else if(d.j)jt=d.j;
  jr()};
jr();

/* ---------- Quiz ---------- */
const QZ2=[
['Apa yang biasanya kamu lakukan saat bad mood?','Rebahan berselimut sambil nonton','Menangis atau bercerita pada orang dekat','Menggambar, menulis, atau membuat sesuatu','Diam dan menenangkan diri sendirian'],
['Bagaimana caramu mengembalikan semangat?','Musik ceria dan bergerak','Menyelesaikan satu tugas kecil sendiri','Healing: jalan santai atau menjauh sebentar','Berkhayal tentang hal indah di masa depan'],
['Saat terlalu banyak pikiran, kamu...','Berbicara lembut pada diri sendiri','Mencoba hal baru agar teralihkan','Terus memikirkan semua kemungkinan','Mengobrol dengan teman agar lega'],
['Cara terbaikmu mengisi ulang energi?','Tidur dan bersantai di kamar','Dipeluk dan didengarkan','Mengerjakan hobi kreatif','Menyendiri di tempat tenang'],
['Akhir pekan idealmu?','Keluar bersenang-senang','Mengurus hal pribadi dengan caraku sendiri','Piknik atau ke alam yang menenangkan','Menonton atau membaca dunia fantasi'],
['Cara menghadapi hari yang melelahkan?','Melambat dan lembut pada diri sendiri','Mencari suasana atau tempat baru','Mengulang kejadian hari itu di kepala','Bertemu teman untuk bercerita'],
['Suasana yang paling membuatmu nyaman?','Kamar hangat dengan lampu temaram','Ditemani orang yang peduli','Meja penuh alat gambar atau tulis','Tempat sunyi dengan aroma menenangkan'],
['Ketika menghadapi masalah, kamu...','Mencari sisi cerahnya','Menyelesaikannya sendiri','Memberi waktu agar pulih dulu','Membayangkan jalan keluar yang indah'],
['Saat kesepian, kamu...','Memeluk diri dengan aktivitas lembut','Pergi keluar mencari suasana baru','Mulai menganalisis apa yang salah','Menghubungi banyak teman'],
['Saat sedang haid, apa yang paling kamu inginkan?','Selimut, bantal, dan minuman hangat','Perhatian dan dimengerti','Aktivitas santai yang kreatif','Istirahat tenang tanpa gangguan'],
['Apa yang membuatmu merasa dihargai?','Disambut dengan hangat dan ceria','Dipercaya mampu mandiri','Dipahami tanpa dihakimi','Impianku didengarkan'],
['Bentuk perhatian yang paling kamu suka?','Kata-kata lembut dan sabar','Diajak mencoba hal seru','Dijelaskan dengan jelas agar tenang','Ditemani ramai-ramai'],
['Hadiah yang paling kamu suka?','Selimut atau piyama lembut','Surat atau pesan tulus','Buku sketsa atau alat tulis','Lilin aroma dan teh herbal'],
['Waktu sendiri paling cocok untuk...','Berdansa atau olahraga ringan','Merencanakan tujuan pribadi','Merapikan hati dan beristirahat','Melamun dan membuat daftar impian'],
['Apa yang ingin kamu tingkatkan dalam merawat diri?','Lebih sabar dan lembut pada diri sendiri','Lebih sering mencoba pengalaman baru','Lebih berhenti memikirkan hal berlebihan','Lebih menjaga hubungan dengan orang tersayang']];
const QR2=[
'🛋️ The Cozy Girl|Kamu menemukan bahagia di kehangatan dan kenyamanan.|Betah di kamar, suka selimut, camilan, dan film.|Rasa aman, tempat nyaman, dan waktu istirahat tanpa tuntutan.|Mandi air hangat, teh hangat, maraton film favorit.|Buat sudut cozy dan beri dirimu waktu rebahan tanpa rasa bersalah.|Kamu boleh melambat. Kenyamanan adalah kebutuhan.',
'💗 The Soft-Hearted Girl|Perasaanmu dalam dan peka terhadap sekitar.|Mudah tersentuh, peduli, dan butuh dimengerti.|Didengarkan, divalidasi, dan dipeluk dengan kata-kata hangat.|Menulis surat, bercerita pada orang tepercaya, menonton film mengharukan.|Beri ruang menangis lalu cerita pada orang yang kamu percaya.|Hatimu yang lembut adalah kekuatan.',
'🎨 The Creative Girl|Kamu memproses perasaan lewat karya.|Suka menggambar, menulis, atau mencoba ide baru.|Ruang bebas berekspresi tanpa dinilai.|Menggambar, mewarnai, membuat playlist, menghias kamar.|Tuangkan perasaanmu ke kertas atau musik.|Karyamu tidak harus sempurna untuk berarti.',
'🍃 The Calm Girl|Kamu tenang dan menikmati hening.|Suka suasana damai dan waktu sendiri.|Ketenangan, rutinitas lembut, dan batasan yang dihargai.|Meditasi napas, jalan pelan, membaca di tempat sunyi.|Menyepi sejenak lalu tarik napas dalam beberapa kali.|Tenangmu menenangkan orang lain, jangan lupa menenangkan dirimu juga.',
'☀️ The Sunshine Girl|Energimu ceria dan menular.|Suka musik, bergerak, dan berbagi tawa.|Apresiasi dan ruang untuk tetap boleh sedih.|Menari, olahraga ringan, lagu ceria, jalan pagi.|Gerakkan tubuh dan dengarkan lagu yang kamu suka.|Kamu boleh tidak ceria setiap hari.',
'🌟 The Independent Girl|Kamu mandiri dan senang mengurus diri sendiri.|Suka merencanakan dan menyelesaikan hal sendiri.|Kepercayaan dan kesadaran bahwa meminta bantuan itu tidak apa-apa.|Menyusun prioritas, jurnal tujuan, me time terjadwal.|Tulis prioritas dan pertimbangkan minta bantuan satu hal kecil.|Kamu kuat, dan kamu juga boleh dibantu.',
'🌿 The Healing Girl|Kamu pandai memulihkan diri dengan sabar.|Suka jeda, alam, dan proses pulih pelan-pelan.|Waktu, ruang aman, dan tidak diburu-buru.|Piknik, berjalan di taman, journaling, tidur cukup.|Beri waktu pulih tanpa target dan ke tempat yang menenangkan.|Pulihmu berharga, sekecil apa pun.',
'🌙 The Dreamy Girl|Kamu penuh imajinasi dan harapan.|Suka berkhayal, membaca fantasi, dan membuat rencana indah.|Dukungan untuk menjejakkan mimpi ke langkah nyata.|Membuat vision board, membaca novel, menulis daftar impian.|Tulis mimpimu, lalu pilih satu langkah kecil.|Mimpimu pantas dirayakan dan dikerjakan pelan-pelan.',
'🌸 The Gentle Girl|Kamu lembut pada diri dan sekitar.|Sabar, hati-hati, dan menghindari konflik.|Ruang aman untuk berkata tidak dan menjaga batasan.|Self-talk lembut, aromaterapi, istirahat berkala.|Ucapkan kalimat baik pada dirimu dan ambil waktu istirahat.|Kelembutanmu bukan kelemahan.',
'🧭 The Adventurous Girl|Kamu haus pengalaman baru.|Suka mencoba hal baru, bepergian, dan penasaran.|Ruang bergerak dan variasi aktivitas.|Mengeksplorasi tempat baru, mencoba resep, hiking ringan.|Coba satu hal baru yang aman dan terjangkau.|Petualangan juga bisa kecil dan dekat.',
'🌀 The Overthinking Girl|Pikiranmu aktif dan teliti.|Suka menganalisis dan sering memikirkan banyak kemungkinan.|Cara menyalurkan pikiran dan rasa aman.|Brain dump, grounding, jurnal fakta vs kekhawatiran.|Tulis pikiranmu, pisahkan fakta dan kekhawatiran, lalu rileks.|Kamu tidak harus memecahkan semuanya hari ini.',
'🦋 The Social Butterfly|Kamu bersinar saat bersama orang-orang.|Suka mengobrol dan menjaga hubungan.|Koneksi tulus dan juga waktu sendirian untuk mengisi ulang.|Video call, ngopi bersama, mengirim pesan penyemangat.|Hubungi satu teman dan ceritakan perasaanmu jujur.|Kamu berharga bahkan saat tidak ramai.'];
let qz={i:-1,s:Array(12).fill(0)};
function qzr(){const el=$('#qz');
  if(qz.i<0){el.innerHTML='<p class="sub">15 pertanyaan singkat. Tidak ada jawaban benar atau salah. Hasilnya hanya untuk hiburan dan refleksi diri, bukan diagnosis psikologis.</p><button class="btn" data-q="start">Mulai quiz 🎀</button>';return}
  if(qz.i>=QZ2.length){const r=QR2[qz.s.indexOf(Math.max(...qz.s))].split('|');
    el.innerHTML=`<h3>${r[0]}</h3><p>${r[1]}</p><h4>Kebiasaanmu</h4><p>${r[2]}</p><h4>Kebutuhan emosionalmu</h4><p>${r[3]}</p><h4>Ide self-care dan aktivitas</h4><p>${r[4]}</p><h4>Saat bad mood</h4><p>${r[5]}</p><p class="result">${r[6]}</p><p class="mini">Hasil ini untuk hiburan dan refleksi diri, bukan diagnosis.</p><button class="btn ghost" data-q="start">Ulangi quiz</button>`;mark();save();return}
  const q=QZ2[qz.i];
  el.innerHTML=`<div class="bar"><i style="width:${qz.i/QZ2.length*100}%"></i></div><p class="mini">Pertanyaan ${qz.i+1} dari ${QZ2.length}</p><h3>${q[0]}</h3>${q.slice(1).map((o,j)=>`<button class="btn ghost sm" style="display:block;width:100%;margin:6px 0" data-q="${j}">${o}</button>`).join('')}`}
$('#qz').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const v=b.dataset.q;if(v==='start')qz={i:0,s:Array(12).fill(0)};else{qz.s[(qz.i%3)*4+Number(v)]++;qz.i++}qzr()};
qzr();

/* ---------- Engine permainan ---------- */
const RT=['Yeay! Jawabanmu benar!',"Great job! You're doing amazing!",'Wah, kamu hebat!',"Keep going, you're doing great!"],WR=['Oops! Belum tepat, coba lagi!',"It's okay! Kamu masih bisa belajar."];
const seedR=()=>{let a=dayNo>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
function game(k,title,cats,extra){
  const el=$('#gm-'+k);let c=null,l=null,ST=null,tm=null;
  const menu=()=>{clearInterval(tm);el.innerHTML=`<p class="sub">${title}</p><div class="hubg">${Object.entries(cats).map(([n,o])=>`<button class="gcard" data-c="${esc(n)}"><b>${n}</b><small>${o.d||''}</small></button>`).join('')}</div><p class="mini">Skor terbaik: ${S.best[k]||0}${extra?extra():''}</p>`};
  const lvl=n=>{c=n;el.innerHTML=`<h3>${n}</h3><p class="sub">Pilih tingkat kesulitan</p><div class="row cen">${cats[n].lv.map(x=>`<button class="btn" data-l="${x}">${x[0].toUpperCase()+x.slice(1)}</button>`).join('')}<button class="btn ghost" data-a="menu">← Kembali</button></div>`};
  const start=lv=>{l=lv;const o=cats[c],n=o.n||8;let q=[];
    rnd=o.seed?seedR():Math.random;
    if(o.pool)q=shuf(o.pool(lv)).slice(0,n);else{const sn=new Set();let t=0;while(q.length<n&&t++<300){const x=o.f(lv);if(!sn.has(x.q)){sn.add(x.q);q.push(x)}}}
    rnd=Math.random;ST={q,i:0,sc:0,ok:0,st:0,bs:0,lock:false,sel:null};ask()};
  const ask=()=>{clearInterval(tm);const q=ST.q[ST.i];ST.lock=false;ST.sel=null;
    el.innerHTML=`<div class="bar"><i style="width:${ST.i/ST.q.length*100}%"></i></div><p class="mini">Soal ${ST.i+1}/${ST.q.length} · Skor ${ST.sc}${ST.st>1?' · 🔥 beruntun '+ST.st:''}<span id="tm"></span></p><div class="result q">${q.q}</div>${q.in?'<input id="gi" type="text" inputmode="decimal" autocomplete="off" placeholder="Ketik jawabanmu" style="max-width:240px;margin:auto">':'<div>'+q.o.map((o,j)=>`<button class="btn ghost sm opt" data-o="${j}" style="display:block;width:100%;margin:6px 0">${o}</button>`).join('')+'</div>'}<div id="fb"></div><div class="row cen" id="ac"><button class="btn" data-a="chk">Periksa jawaban</button></div>`;
    const o=cats[c];if(o.tm){let t=o.tm;$('#tm').textContent=' · ⏱ '+t;tm=setInterval(()=>{t--;const x=$('#tm');if(x)x.textContent=' · ⏱ '+t;if(t<=0){clearInterval(tm);chk(true)}},1000)}};
  const chk=auto=>{if(ST.lock)return;const q=ST.q[ST.i];let v='';
    if(q.in)v=($('#gi').value||'').trim().replace(',','.');else if(ST.sel!=null)v=q.o[ST.sel];
    if(!v&&!auto){toast('Pilih atau isi jawabanmu dulu 🌷');return}
    ST.lock=true;clearInterval(tm);const ok=!!v&&v.toLowerCase()===q.a.toLowerCase();let bn='';
    if(ok){ST.ok++;ST.st++;ST.bs=Math.max(ST.bs,ST.st);ST.sc+=10;if(ST.st>=3){ST.sc+=5;bn=' (+5 bonus beruntun!)'}if(q.w&&!S.vc.includes(q.w))S.vc.push(q.w)}else ST.st=0;
    document.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(q.o[j]===q.a)b.classList.add('ok');else if(j===ST.sel)b.classList.add('bad')});
    $('#fb').innerHTML=`<div class="result ${ok?'':'q'}"><b>${ok?pick(RT):pick(WR)}</b><br>${auto&&!v?'Waktu habis. ':''}Jawaban: <b>${esc(q.a)}</b>. ${q.e||''}${bn}</div>`;
    $('#ac').innerHTML=`<button class="btn" data-a="nx">${ST.i+1<ST.q.length?'Soal berikutnya':'Lihat hasil'}</button>`};
  const fin=()=>{const o=cats[c],bonus=o.bn&&ST.ok===ST.q.length?20:0;ST.sc+=bonus;const key=k+':'+c+':'+l,nb=ST.sc>(S.best[key]||0);
    if(nb)S.best[key]=ST.sc;S.best[k]=Math.max(S.best[k]||0,ST.sc);S.gh.unshift({k:key,sc:ST.sc,p:ST.ok===ST.q.length,d:today()});S.gh=S.gh.slice(0,30);mark();save();
    el.innerHTML=`<div class="card c"><h3>Hasil akhir 🎉</h3><p class="big2">${ST.sc} poin</p><p>Benar ${ST.ok} · Belum tepat ${ST.q.length-ST.ok} · Beruntun terbaik ${ST.bs}${bonus?' · Bonus +20':''}</p><p>${nb?'🏆 Rekor baru untuk mode ini!':'Rekor mode ini: '+S.best[key]}</p><p class="mini">${pick(RT)}</p><div class="row cen"><button class="btn" data-l="${l}">Main lagi</button><button class="btn ghost" data-a="menu">Pilih permainan lain</button></div></div>`};
  el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.c)lvl(d.c);else if(d.l)start(d.l);
    else if(d.o!==undefined){if(ST&&!ST.lock){ST.sel=+d.o;document.querySelectorAll('.opt').forEach(x=>x.classList.toggle('on',x===b))}}
    else if(d.a==='menu')menu();else if(d.a==='chk')chk();
    else if(d.a==='nx'){ST.i++;if(ST.i<ST.q.length)ask();else fin()}};
  menu();
}
const L3=['easy','normal','hard'];
/* Emoji */
const EM={easy:['🍕|Pizza|Pizza adalah makanan Italia dengan topping di atas adonan.','🐘|Gajah|Gajah punya belalai panjang.','🌧️☂️|Hujan|Payung dipakai saat hujan.','📚|Buku|📚 adalah tumpukan buku.','🎂|Kue ulang tahun|🎂 identik dengan ulang tahun.','🚗|Mobil|🚗 adalah mobil.','😴|Tidur|😴 adalah wajah yang tertidur.','🦋|Kupu-kupu|🦋 adalah kupu-kupu.'],
normal:['🍣🥢|Sushi|Sushi dimakan dengan sumpit.','🏖️🌊|Pantai|Pasir dan ombak ada di pantai.','🦁👑|The Lion King|Film animasi tentang singa muda bernama Simba.','❄️⛄👸|Frozen|Film animasi tentang Elsa dan Anna.','🎧🎶|Mendengarkan musik|Headphone dipakai untuk mendengarkan musik.','🏃‍♀️💨|Berlari|Berlari cepat.','🕷️🕸️|Laba-laba|Laba-laba membuat sarang jaring.','🌙⭐🛏️|Waktunya tidur|Malam dan tempat tidur.'],
hard:['🐢🏃🐇|Kura-kura dan kelinci|Dongeng klasik tentang perlombaan lari.','🧜‍♀️🌊|Putri duyung|Makhluk setengah manusia setengah ikan.','🧙‍♂️⚡👓|Harry Potter|Penyihir muda berkacamata dengan bekas luka petir.','🚢🧊💔|Titanic|Film tentang kapal yang menabrak gunung es.','🌎✈️🧳|Bepergian|Pesawat dan koper berarti bepergian.','🕰️🐰🍵🎩|Alice in Wonderland|Kisah Alice, kelinci putih, dan pesta teh.','🥶🌬️🧣|Kedinginan|Syal dan angin dingin.','🤯💭|Overthinking|Terlalu banyak pikiran.']};
game('emoji','Tebak arti emoji. 8 soal per tingkat, satu per satu.',{'Tebak Emoji':{lv:L3,d:'Easy · Normal · Hard',pool:lv=>{const it=EM[lv].map(s=>s.split('|'));return it.map(x=>({q:`<span style="font-size:2.6rem">${x[0]}</span>`,o:shuf([x[1],...shuf(it.filter(y=>y[1]!==x[1])).slice(0,3).map(y=>y[1])]),a:x[1],e:x[2]}))}}});
/* Math */
const numQ=(q,x,e,l,inp)=>{const s=new Set([x]);while(s.size<4)s.add(x+R(1,6)*(rnd()<.5?-1:1));return{q,o:shuf([...s]).map(String),a:String(x),e,in:inp===undefined?l==='hard':inp}};
const mBasic=(l,inp)=>{const m=l==='easy'?10:l==='normal'?40:90,t=R(0,l==='easy'?2:4);let a,b,x,s,e;
  if(t===0){a=R(1,m);b=R(1,m);x=a+b;s=`${a} + ${b}`}
  else if(t===1){a=R(Math.max(2,m>>1),m);b=R(1,a);x=a-b;s=`${a} − ${b}`}
  else if(t===2){const u=l==='easy'?5:12;a=R(2,u);b=R(2,u);x=a*b;s=`${a} × ${b}`}
  else if(t===3){const u=l==='hard'?15:9;b=R(2,u);x=R(2,u);a=b*x;s=`${a} ÷ ${b}`}
  else{a=R(2,9);b=R(2,9);const c=R(1,20);x=a*b+c;s=`${a} × ${b} + ${c}`;e=`Kerjakan perkalian dulu: ${a} × ${b} = ${a*b}, lalu + ${c} = ${x}`}
  return numQ(`Berapa hasil ${s}?`,x,e||`${s} = ${x}`,l,inp)};
const uniq4=m=>{const s=new Set();while(s.size<4)s.add(R(1,m*2));return[...s]};
const mNum=l=>{const t=R(0,3),m=l==='easy'?10:l==='normal'?30:80;
  if(t===0){const a=R(1,m),x=R(1,m);return numQ(`${a} + ? = ${a+x}`,x,`${a+x} − ${a} = ${x}`,l)}
  if(t===1){const d=R(2,l==='easy'?3:l==='normal'?7:12),s=R(1,10),g=l==='hard'&&R(0,1)===1,q=[0,1,2,3].map(i=>g?s*2**i:s+d*i),x=g?s*16:s+d*4;return numQ(`Angka berikutnya: ${q.join(', ')}, ?`,x,g?'Pola: dikali 2 setiap langkah.':`Pola: ditambah ${d} setiap langkah.`,l)}
  const a=uniq4(m);
  if(t===2){const mx=R(0,1)===1,x=mx?Math.max(...a):Math.min(...a);return{q:`Mana angka yang paling ${mx?'besar':'kecil'}?`,o:shuf(a).map(String),a:String(x),e:`${x} adalah angka paling ${mx?'besar':'kecil'}.`}}
  const key=[...a].sort((x,y)=>x-y).join(' < '),o=new Set([key]);while(o.size<4)o.add(shuf(a).join(' < '));
  return{q:'Urutan dari terkecil ke terbesar yang benar?',o:shuf([...o]),a:key,e:`Urutan naik: ${key}.`}};
const mPuz=l=>{const t=R(0,3);
  if(t===0){const b=R(2,l==='easy'?5:9),x=R(2,l==='easy'?5:12);return numQ(`? × ${b} = ${b*x}`,x,`${b*x} ÷ ${b} = ${x}`,l)}
  if(t===1){const a=R(2,l==='hard'?9:5),x=R(1,12),b=R(1,15);return l==='easy'?numQ(`x + ${b} = ${x+b}. Berapa x?`,x,`x = ${x+b} − ${b} = ${x}`,l):numQ(`${a}x + ${b} = ${a*x+b}. Berapa x?`,x,`${a*x+b} − ${b} = ${a*x}, lalu ÷ ${a} = ${x}`,l)}
  if(t===2){const x=R(2,12),k=R(2,l==='hard'?9:4),b=R(1,10);return numQ(`Aku sebuah bilangan. Jika aku dikali ${k} lalu ditambah ${b}, hasilnya ${k*x+b}. Siapakah aku?`,x,`(${k*x+b} − ${b}) ÷ ${k} = ${x}`,l)}
  const a=R(2,9),b=R(2,9),c=R(10,30),w=R(0,2),bd=R(1,3),ok=[`${a} × ${b} = ${a*b}`,`${c} + ${a} = ${c+a}`,`${c+a} − ${b} = ${c+a-b}`],bad=[`${a} × ${b} = ${a*b+bd}`,`${c} + ${a} = ${c+a+bd}`,`${c+a} − ${b} = ${c+a-b-bd}`][w],ws=[...ok,`${c} − ${a} = ${c-a}`];ws[w]=bad;
  return{q:'Mana perhitungan yang salah?',o:shuf(ws),a:bad,e:`Perhitungan yang benar: ${ok[w]}.`}};
game('math','Pilih jenis permainan, lalu tingkat kesulitan.',{
'Basic Math':{lv:L3,f:mBasic,d:'Hitung dasar'},'Number Challenge':{lv:L3,f:mNum,d:'Pola, urutan, angka hilang'},'Math Puzzle':{lv:L3,f:mPuz,d:'Teka-teki dan persamaan'},
'Quick Math':{lv:L3,f:l=>mBasic(l,false),tm:12,d:'12 detik per soal'},
'Daily Math Challenge':{lv:['Mulai'],f:()=>pk([mBasic,mNum,mPuz])('normal'),n:5,seed:1,bn:1,d:'5 soal harian, bonus +20'}});
/* English */
const EN={
Vocabulary:{easy:['Apa arti “apple”?|Apel;Jeruk;Pisang|Apple = apel.|apple','Apa arti “blue”?|Biru;Merah;Hijau|Blue = biru.|blue','Apa bahasa Inggris “kucing”?|Cat;Dog;Bird|Kucing = cat.|cat'],normal:['Lawan kata (antonim) dari “happy” adalah...|Sad;Glad;Funny|Happy = senang, lawannya sad = sedih.|happy','Sinonim dari “big” adalah...|Large;Tiny;Thin|Big dan large sama-sama berarti besar.|large','Apa arti “borrow”?|Meminjam;Membeli;Memberi|Borrow = meminjam.|borrow'],hard:['Apa arti “grateful”?|Bersyukur;Marah;Bingung|Grateful = bersyukur.|grateful','She felt ___ after a long day, so she took a nap.|exhausted;delighted;curious|Exhausted = sangat lelah, cocok dengan tidur siang.|exhausted','Sinonim dari “beautiful” adalah...|Gorgeous;Ugly;Common|Beautiful dan gorgeous = cantik.|gorgeous']},
Grammar:{easy:['She ___ a student.|is;am;are|Subjek she memakai is.','I ___ happy today.|am;is;are|Subjek I memakai am.','They ___ my friends.|are;is;am|They memakai are.'],normal:['He ___ to school every day.|goes;go;going|Simple present untuk he/she/it: kata kerja + s/es.','Yesterday, I ___ a cake.|made;make;makes|Bentuk lampau dari make adalah made.','She ___ like spicy food.|does not;do not;is not|Untuk she gunakan does not + kata kerja dasar.'],hard:['We ___ at home last night.|were;was;are|Dengan we pada masa lampau gunakan were.','There is ___ umbrella on the table.|an;a;many|Umbrella berawal bunyi vokal, jadi pakai an.','I go to school ___ bus.|by;in;at|Ungkapan yang benar: by bus.']},
Sentence:{easy:['Pilih kalimat yang benar.|I like milk.;I likes milk.;Me like milk.|Setelah I, kata kerja tanpa s.','Pilih kalimat yang benar.|She has a pen.;She have a pen.;She haves a pen.|Dengan she gunakan has.','Pilih kalimat yang benar.|We are happy.;We is happy.;We am happy.|We memakai are.'],normal:['Susun: always / breakfast / I / eat|I always eat breakfast.;Always I breakfast eat.;I eat always breakfast.|Pola: subjek + always + kata kerja + objek.','Pilih kalimat yang benar.|Does she like tea?;Do she like tea?;Is she like tea?|Pertanyaan dengan she memakai does.','Apa arti “I am hungry”?|Aku lapar.;Aku haus.;Aku lelah.|Hungry = lapar.'],hard:['Pilih kalimat yang benar.|If it rains, I will stay at home.;If it will rain, I stay at home.;If it rains, I stayed at home.|Conditional: if + simple present, will + kata kerja dasar.','Temukan kalimat yang SALAH.|He do not like coffee.;She does not like coffee.;They do not like coffee.|Dengan he gunakan does not, bukan do not.','Pilih kalimat yang benar.|I have lived here since 2020.;I live here since 2020.;I am living here since 2020.|Since + titik waktu memakai present perfect.']},
Spelling:{easy:['Pilih ejaan yang benar.|Friend;Freind;Frend|Ejaan benar: friend.','Pilih ejaan yang benar.|Beautiful;Beutiful;Beatiful|Ejaan benar: beautiful.','Pilih ejaan yang benar.|Because;Becouse;Becuase|Ejaan benar: because.'],normal:['Pilih ejaan yang benar.|Receive;Recieve;Receeve|Aturan i sebelum e kecuali setelah c: receive.','Pilih ejaan yang benar.|Tomorrow;Tomorow;Tommorow|Ejaan benar: tomorrow.','Pilih ejaan yang benar.|Definitely;Definately;Definitly|Ejaan benar: definitely.'],hard:['Pilih ejaan yang benar.|Necessary;Neccessary;Necesary|Ejaan benar: necessary.','Pilih ejaan yang benar.|Embarrass;Embarass;Embarras|Ejaan benar: embarrass.','Pilih ejaan yang benar.|Environment;Enviroment;Envirnment|Ejaan benar: environment.']},
Riddles:{easy:['I have four legs and I say “meow”. What am I?|Cat;Dog;Cow|Meow adalah suara kucing.','I am yellow and I shine in the sky in the day. What am I?|Sun;Moon;Star|Matahari = sun.','You use me to write on paper. What am I?|Pen;Spoon;Shoe|Pen = pulpen.'],normal:['You can read me and I have many pages. What am I?|Book;Door;Chair|Book = buku.','I am cold and white and children make a man out of me. What am I?|Snow;Sand;Salt|Snowman dibuat dari salju (snow).','I tell the time and I have two hands but I cannot clap. What am I?|Clock;Table;Bed|Jam (clock) punya jarum seperti tangan.'],hard:['What has keys but cannot open locks?|Piano;Door;Box|Piano punya tuts (keys).','What has a face and two hands but no arms or legs?|Clock;Doll;Mirror|Jam punya muka dan jarum.','The more you take, the more you leave behind. What are they?|Footsteps;Money;Water|Semakin banyak melangkah, semakin banyak jejak.']}};
const DW=[['serene','tenang'],['cozy','nyaman dan hangat'],['gentle','lembut'],['bloom','mekar'],['grateful','bersyukur'],['breathe','bernapas'],['sparkle','berkilau']];
const enPool=(cat,lv)=>EN[cat][lv].map(s=>{const[p,o,e,w]=s.split('|'),op=o.split(';');return{q:p,o:shuf(op),a:op[0],e,w}});
const enCats={};Object.keys(EN).forEach(n=>enCats[n]={lv:L3,n:3,d:'3 soal per tingkat',pool:lv=>enPool(n,lv)});
enCats['Daily English Challenge']={lv:['Mulai'],n:3,bn:1,d:'3 kata hari ini, bonus +20',pool:()=>{const i=dayNo%7;return[0,1,2].map(j=>{const w=DW[(i+j)%7];return{q:`Apa arti “${w[0]}”?`,o:shuf([w[1],DW[(i+j+2)%7][1],DW[(i+j+4)%7][1]]),a:w[1],e:`${w[0]} = ${w[1]}.`,w:w[0]}})}};
game('english','Belajar bahasa Inggris sambil bermain. Pilih jenis permainan dan tingkat kesulitan.',enCats,()=>` · Koleksi kata: ${S.vc.length?S.vc.join(', '):'belum ada'}`);

/* ---------- Virtual Garden ---------- */
const FLW={'🌸':'Sakura','🌷':'Tulip','🌻':'Matahari','🌹':'Mawar','🪻':'Lavender','🌼':'Daisy'};
const DEC=[['🦋','Kupu-kupu',10],['🧸','Boneka',15],['💡','Lampu',20],['🪑','Bangku',30],['🌈','Pelangi',40],['⛲','Air mancur',50]];
const GTH={Bahagia:['','Tamanmu cerah dan penuh bunga ☀️'],Tenang:['g-calm','Tamanmu tenang dengan nuansa pastel 🌿'],Sedih:['g-sad','Tidak apa-apa merasa sedih. Bunga-bunga ini menemanimu pelan-pelan 💗'],Lelah:['g-tired','Taman cozy untuk beristirahat. Kamu boleh santai 🌙']};
function gardenR(){
  const g=S.gd,t=today(),st=p=>Math.min(3,Math.floor(p.p/2));
  $('#gd').innerHTML=`<div class="card"><div class="row"><b>🌟 Poin: ${g.pts}</b><label style="margin:0">Mood taman <select id="gT" style="max-width:150px">${Object.keys(GTH).map(x=>`<option${x===g.th?' selected':''}>${x}</option>`).join('')}</select></label></div><p class="mini">${GTH[g.th][1]}</p><div class="gdn ${GTH[g.th][0]}">${g.pl.length?g.pl.map((p,i)=>`<div class="pl"><span class="pe">${['🌱','🌿','🪴',p.e][st(p)]}</span><b>${esc(p.n)}</b><br><small>${st(p)===3?'Mekar 🎉':'Tumbuh '+p.p+'/6'}</small><div><button class="btn ghost" data-w="${i}" ${p.w===t||p.p>=6?'disabled':''}>💧 Siram</button><button class="btn ghost" data-f="${i}" ${p.f===t||p.p>=6?'disabled':''}>🧪 Pupuk</button></div></div>`).join(''):'<small>Taman masih kosong. Tanam bunga pertamamu 🌱</small>'}<div class="dec">${g.dc.join(' ')}</div></div><h4>Tanam bunga baru (${g.pl.length}/12)</h4><div class="row"><select id="gF" style="max-width:170px">${Object.entries(FLW).map(([e,n])=>`<option value="${e}">${e} ${n}</option>`).join('')}</select><input type="text" id="gN" maxlength="16" placeholder="Nama tanamanmu" style="max-width:200px"><button class="btn" data-pl="1">🌱 Tanam</button><button class="btn ghost" data-cl="1" ${g.cl===t?'disabled':''}>🧹 Bersihkan taman</button></div><h4>Toko dekorasi (pakai poin)</h4><div class="chips">${DEC.map(d=>`<button data-b="${d[0]}" ${g.dc.includes(d[0])?'disabled':''}>${d[0]} ${d[1]} · ${d[2]}</button>`).join('')}</div><p class="mini">Siram dan pupuk masing-masing sekali per hari untuk tiap tanaman. Bunga yang mekar memberi bonus poin.</p></div>`;
}
$('#gd').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const g=S.gd,t=today(),d=b.dataset;
  const care=(i,k)=>{const p=g.pl[i];if(!p||p[k]===t||p.p>=6)return;p[k]=t;p.p++;g.pts+=5;if(p.p>=6){g.pts+=20;toast('Bunga '+p.n+' mekar! 🎉 +20 poin')}else toast('Tanamanmu tumbuh 🌱 +5 poin')};
  if(d.w!==undefined)care(+d.w,'w');else if(d.f!==undefined)care(+d.f,'f');
  else if(d.pl){if(g.pl.length>=12){toast('Tamanmu sudah penuh dan indah 🌷');return}const fl=$('#gF').value;g.pl.push({e:fl,n:$('#gN').value.trim()||FLW[fl],p:0,w:'',f:''})}
  else if(d.cl){g.cl=t;g.pts+=3;toast('Taman bersih dan segar ✨ +3 poin')}
  else if(d.b){const x=DEC.find(i=>i[0]===d.b);if(!x||g.pts<x[2]){toast('Poinmu belum cukup, rawat tanaman dulu ya 🌿');return}g.pts-=x[2];g.dc.push(x[0])}
  mark();save();gardenR()};
$('#gd').onchange=e=>{if(e.target.id==='gT'){S.gd.th=e.target.value;save();gardenR()}};
gardenR();
go('home');

/* ===== v4: Period check, mood, bad mood, garden, kindness, girl talk ===== */
const mix=(o,c,k)=>o.flatMap(a=>c.flatMap(b=>k.map(x=>a+' '+b+' '+x)));
Object.assign(GEN,{
'Saat Sedih':mix(['Hari ini terasa berat, ya.','Tidak apa-apa kalau kamu sedang sedih.','Sedihmu boleh hadir.'],['Kamu tidak harus langsung baik-baik saja.','Beri dirimu waktu untuk merasakannya pelan-pelan.','Perasaan ini tidak akan tinggal selamanya.'],['Pelukan hangat untukmu.','Semoga kamu bisa beristirahat sebentar.','Kamu tidak sendirian.']),
'Saat Menstruasi':mix(['Tubuhmu sedang bekerja keras hari ini.','Haid memang bisa melelahkan.','Hari-hari haid boleh dijalani dengan pelan.'],['Pilih aktivitas ringan dan menyenangkan saja.','Minum yang hangat dan istirahat tanpa rasa bersalah.','Kamu tidak perlu menyelesaikan semuanya sekaligus.'],['Rawat dirimu dengan lembut.','Kamu hebat sudah bertahan.','Semoga nyamanmu segera kembali.']),
'Saat PMS':mix(['Menjelang haid, perasaan sering naik turun karena hormon.','PMS bisa membuat semuanya terasa lebih besar.','Kalau kamu lebih sensitif akhir-akhir ini, itu bisa terkait siklusmu.'],['Itu bukan salahmu dan bukan tanda kamu berlebihan.','Tidur cukup dan makan teratur bisa membantu.','Tunda keputusan besar sampai kamu lebih tenang.'],['Pelan-pelan ya.','Kamu pantas dimengerti.','Beri dirimu ruang bernapas.']),
'Saat Kesepian':mix(['Rasa sepi memang tidak enak.','Hari ini mungkin terasa sunyi.','Merasa sendirian itu manusiawi.'],['Coba kirim satu pesan sederhana ke seseorang.','Kamu layak ditemani, termasuk oleh dirimu sendiri.','Sapaan kecil bisa membuka hal yang hangat.'],['Kamu berarti.','Semoga ada yang memelukmu hari ini.','Kamu tidak dilupakan.']),
'Saat Merasa Tidak Cukup Baik':mix(['Pikiran bahwa kamu tidak cukup baik sering menipu.','Kamu mungkin sedang terlalu keras pada dirimu.','Kritik di kepalamu belum tentu benar.'],['Lihat usaha dan kemajuan kecil yang sudah kamu lakukan.','Bicaralah pada dirimu seperti pada sahabat.','Kamu tidak harus sempurna untuk dihargai.'],['Kamu sudah cukup.','Kamu layak dihargai.','Percayalah pada prosesmu.']),
'Saat Ingin Memulai Kembali':mix(['Memulai lagi itu butuh keberanian.','Tidak apa-apa kalau kamu perlu mengulang dari awal.','Langkah baru tidak harus besar.'],['Pilih satu langkah kecil yang paling mudah.','Kamu membawa pelajaran yang membuatmu lebih siap.','Mulai dari hari ini, pelan-pelan saja.'],['Kamu bisa.','Semoga langkah kecilmu terasa ringan.','Kamu tidak sendirian di awal ini.'])});
Object.assign(JAR2,{
'Saat Sedih':mix(['Hari ini boleh terasa berat.','Kamu boleh sedih.','Tidak apa-apa menangis.'],['Setelah ini, tarik napas dan minum air.','Perasaan ini akan melewati kamu pelan-pelan.','Kamu sudah berani merasakannya.'],['Peluk dirimu.','Kamu disayang.']),
'Saat Lelah':mix(['Kamu sudah berjuang hari ini.','Tubuhmu minta istirahat.','Lelah bukan tanda kamu lemah.'],['Letakkan satu tugas dan rebahan sebentar.','Hari ini cukup, besok lanjut.','Tidurmu nanti akan menyembuhkan sedikit demi sedikit.'],['Kamu pantas istirahat.','Selamat beristirahat.']),
'Kamu Berharga':mix(['Kamu berharga tanpa syarat.','Hadirmu penting.','Kamu bukan beban.'],['Kamu layak diperlakukan lembut.','Ada orang yang bersyukur kamu ada.','Kamu sudah cukup apa adanya.'],['Ingat ini hari ini.','Simpan kertas ini ya.'])});
Object.assign(CMP2,{
'Saat Menstruasi':mix(['Terima kasih sudah bertahan di hari-hari haid.','Kamu kuat meski sedang tidak nyaman.','Tubuhmu luar biasa bekerja untukmu.'],['Kamu tetap hebat meski hari ini pelan.','Kamu layak dirawat dengan lembut.','Istirahatmu juga bentuk kekuatan.'],['Kamu keren.','Peluk hangat untukmu.']),
'Saat PMS':mix(['Kamu tidak berlebihan.','Perasaanmu valid.','Kamu sudah melakukan yang terbaik.'],['Hormon hanya sebagian cerita, kamu tetap utuh.','Orang yang peduli akan memahamimu.','Beri dirimu pelukan manis hari ini.'],['Kamu manis.','Kamu berharga.']),
'Untukmu yang Hebat':mix(['Kamu sudah sampai sejauh ini.','Usahamu terlihat.','Kamu tumbuh dengan indah.'],['Terima kasih sudah tidak menyerah.','Kamu pantas bangga pada dirimu.','Kamu memberi warna di sekitarmu.'],['Teruslah bersinar.','Kamu luar biasa.'])});
Object.assign(QT,{
'Menstruasi & PMS':mix(['Tubuh perempuan itu rumit dan menakjubkan.','Haid bukan kelemahan.','Naik turun perasaan itu bagian dari siklus.'],['Merawat diri saat haid adalah bentuk kebijaksanaan.','Lembutlah pada tubuh yang bekerja keras.','Istirahat adalah kebutuhan, bukan kemalasan.'],['Hargai dirimu.','Dengarkan tubuhmu.']),
'Mulai Kembali':mix(['Setiap hari adalah halaman baru.','Memulai lagi bukan kegagalan.','Awal yang kecil tetap awal.'],['Langkah kecil membawa jauh.','Keberanian terkadang hanya berupa mencoba lagi.','Kamu boleh memilih ulang arahmu.'],['Mulailah dari sini.','Pelan itu tidak apa-apa.']),
'Kesepian':mix(['Sepi bukan berarti tidak dicintai.','Ada hari ketika kita hanya butuh ditemani.','Kesendirian bisa menjadi ruang untuk mengenal diri.'],['Hubungi satu orang yang kamu percaya.','Jadilah teman bagi dirimu sendiri.','Koneksi kecil pun berharga.'],['Kamu tidak sendirian.','Kamu pantas ditemani.'])});
['gen','jar','cmp','qt'].forEach(deck);

/* Period: cek gejala */
const PG=[
'Kram perut|Rahim berkontraksi dan zat prostaglandin meningkat saat haid|Kompres hangat di perut bawah (tidak terlalu panas);Mandi air hangat;Berbaring miring dengan lutut ditekuk|Peregangan ringan seperti child pose;Pijat perut lembut melingkar;Minum minuman hangat|Memaksakan aktivitas berat dan menahan nyeri tanpa istirahat|Nyeri sangat berat, makin memburuk, tidak membaik dengan cara di rumah, atau mengganggu sekolah dan pekerjaan|Nyeri haid itu umum, tetapi yang sangat mengganggu sebaiknya diperiksa karena bisa punya penyebab lain.',
'Nyeri pinggang|Otot dan ligamen di panggul dan punggung bawah ikut tegang saat haid|Kompres hangat di pinggang;Berbaring dengan bantal di bawah lutut;Peregangan punggung bawah perlahan|Ganti posisi duduk tiap 30-60 menit;Pijat lembut;Mandi air hangat|Mengangkat beban berat dan duduk sangat lama|Nyeri menjalar ke kaki, disertai demam atau nyeri saat buang air kecil, atau sangat berat|Biasanya sejalan dengan kram, tapi nyeri yang berbeda dari biasanya perlu diperhatikan.',
'Sakit kepala|Perubahan hormon, kurang tidur, dan kurang minum bisa memicu sakit kepala|Minum air putih;Istirahat di ruangan tenang dan redup;Kompres dingin di dahi|Kurangi layar;Makan teratur;Tidur cukup|Melewatkan makan, kafein berlebihan, dan layar lama|Sakit kepala hebat mendadak, gangguan penglihatan, lemah satu sisi, muntah terus, atau demam dengan leher kaku|Catat kapan muncul di diary agar polanya terlihat.',
'Migrain|Fluktuasi hormon dapat memicu migrain pada sebagian perempuan|Istirahat di ruangan gelap dan tenang;Kompres dingin di dahi atau tengkuk;Minum air|Kurangi cahaya dan bunyi keras;Jaga jam tidur teratur;Catat pemicunya|Cahaya terang, bau menyengat, melewatkan makan|Migrain sering atau sangat berat, ada kesemutan atau bicara pelo, atau terasa tidak seperti biasanya|Migrain bisa ditangani bersama tenaga kesehatan. Jangan menebak obat sendiri.',
'Perut kembung|Perubahan hormon dapat membuat tubuh menahan cairan dan gas|Minum air putih cukup;Jalan santai;Makan porsi kecil tapi sering|Kurangi makanan terlalu asin;Peregangan ringan;Pakai pakaian longgar|Minuman bersoda dan makan terburu-buru|Kembung disertai nyeri hebat, muntah, atau berlangsung terus di luar masa haid|Biasanya mereda setelah beberapa hari haid.',
'Mual|Hormon dan kram dapat mengganggu pencernaan|Makan makanan hambar dalam porsi kecil;Minum air sedikit demi sedikit;Duduk tegak dan cari udara segar|Teh jahe hangat jika cocok;Hindari bau menyengat;Istirahat|Makanan berminyak dan pedas, serta perut kosong terlalu lama|Muntah terus-menerus, tidak bisa minum, pusing berat, atau demam|Mual ringan cukup umum, tapi jangan sampai membuatmu dehidrasi.',
'Diare|Prostaglandin juga dapat membuat usus lebih aktif|Minum cukup cairan;Makan makanan lembut;Istirahat|Kurangi kafein;Jaga kebersihan tangan;Perhatikan makanan pemicu|Makanan pedas dan berlemak|Diare lebih dari 2 hari, ada darah, demam, atau tanda dehidrasi seperti sangat haus dan urine sedikit|Pastikan cairan tubuh tetap terjaga.',
'Sembelit|Hormon progesteron dapat memperlambat gerak usus sebelum haid|Perbanyak air putih;Makan sayur, buah, dan serat;Jalan kaki ringan|Atur waktu ke toilet tanpa terburu-buru;Gerak ringan;Makan teratur|Menahan BAB dan kurang minum|Sembelit lebih dari seminggu, nyeri perut hebat, atau ada darah di tinja|Naikkan serat bertahap bersama air.',
'Payudara nyeri atau sensitif|Hormon membuat jaringan payudara terasa sensitif|Pakai bra yang nyaman dan menyangga;Kompres hangat atau dingin sesuai kenyamanan;Kurangi kafein jika terasa memperburuk|Peregangan bahu;Istirahat;Perhatikan pola nyerinya|Bra yang terlalu ketat|Ada benjolan yang menetap, perubahan kulit atau puting, cairan tidak biasa, atau nyeri di satu sisi yang menetap|Kenali payudaramu agar cepat tahu bila ada yang berbeda.',
'Jerawat menjelang haid|Perubahan hormon meningkatkan produksi minyak|Cuci wajah 2 kali sehari dengan pembersih lembut;Pakai pelembap ringan;Ganti sarung bantal rutin|Jangan terlalu sering menyentuh wajah;Tidur cukup;Pakai tabir surya|Memencet jerawat dan scrub kasar|Jerawat meradang parah, nyeri, atau meninggalkan bekas|Jerawat saat haid umum dan biasanya mereda.',
'Nafsu makan meningkat|Tubuh membutuhkan sedikit energi ekstra pada fase tertentu siklus|Pilih camilan bergizi seperti buah, yoghurt, atau kacang;Makan teratur agar tidak terlalu lapar;Minum air dulu|Sediakan camilan sehat;Makan perlahan;Nikmati camilan favorit secukupnya|Merasa bersalah karena makan|Perubahan nafsu makan ekstrem yang mengganggu kesehatan|Lapar saat haid itu wajar.',
'Mengidam makanan tertentu|Hormon dan kadar gula darah bisa memicu keinginan makanan tertentu|Penuhi keinginan dalam porsi secukupnya;Padukan dengan makanan bergizi;Minum air|Cari alternatif yang lebih seimbang bila perlu;Makan perlahan;Catat polanya|Makan berlebihan sampai tidak nyaman|Keinginan makan yang terasa tak terkendali dan mengganggu hidup|Mengidam itu wajar dan tidak perlu disalahkan.',
'Sulit tidur|Perubahan hormon dan rasa tidak nyaman dapat mengganggu tidur|Buat rutinitas tidur yang tenang;Kurangi layar sebelum tidur;Kompres hangat di perut|Kamar sejuk dan gelap;Mandi air hangat sebelum tidur;Latihan napas|Kafein di sore hari|Sulit tidur berhari-hari dan mengganggu aktivitas|Tidur cukup membantu mood dan nyeri.',
'Susah berkonsentrasi|Lelah, nyeri, dan hormon dapat mengganggu fokus|Pecah tugas menjadi bagian kecil;Istirahat 5 menit tiap 25 menit;Minum air|Kerjakan hal penting saat energimu terbaik;Kurangi gangguan;Catat daftar tugas|Memaksakan multitasking|Penurunan fokus parah yang berlangsung lama|Fokus naik-turun itu manusiawi.',
'Perubahan suasana hati|Hormon yang naik turun dapat memengaruhi perasaan|Kenali dan namai perasaanmu;Tulis di jurnal;Berikan waktu istirahat|Lakukan aktivitas menyenangkan;Cerita pada orang tepercaya;Jalan santai|Menyalahkan diri dan mengambil keputusan besar saat emosi memuncak|Perasaan sedih atau cemas sangat berat, berlangsung lama, atau muncul pikiran menyakiti diri|Mood berubah bukan kelemahan.',
'Mudah marah|Hormon, lelah, dan nyeri membuat toleransi menurun|Ambil jeda dan tarik napas pelan;Menjauh sebentar;Minum air|Gerak ringan;Sampaikan kebutuhanmu dengan tenang;Tunda pembicaraan penting|Berdebat saat emosi tinggi|Kemarahan sulit dikendalikan atau berulang merusak hubungan|Wajar bila lebih sensitif.',
'Mudah menangis|Perasaan lebih mudah muncul saat hormon berubah|Biarkan dirimu menangis di tempat aman;Minum air dan istirahat;Cerita pada orang tepercaya|Mandi air hangat;Dengarkan musik tenang;Tulis perasaanmu|Menahan atau menghakimi tangisanmu|Tangisan disertai rasa putus asa yang dalam atau berlangsung lama|Menangis adalah cara tubuh melepas emosi.',
'Cemas atau gelisah|Perubahan hormon dan kurang tidur dapat meningkatkan rasa cemas|Latihan napas 4-4-6;Grounding 5-4-3-2-1;Kurangi kafein|Tulis kekhawatiranmu;Jalan pelan;Hubungi orang tepercaya|Mencari informasi menakutkan terus-menerus|Cemas sangat mengganggu, jantung berdebar hebat, sesak, atau serangan panik berulang|Latihan napas ada di Games & Relax.',
'Mudah lelah|Kehilangan darah, kurang tidur, dan hormon dapat membuat cepat lelah|Istirahat cukup;Makan bergizi termasuk sumber zat besi;Minum air cukup|Tidur siang singkat;Jalan ringan;Kurangi aktivitas tidak penting|Memaksakan diri dan begadang|Lelah ekstrem, pucat, jantung berdebar, atau haid sangat banyak|Lelah yang tidak membaik perlu dicek, bisa terkait kekurangan zat besi.',
'Tubuh terasa lemas|Kurang cairan, kurang makan, dan kram dapat membuat lemas|Minum air dan makan sesuatu;Duduk atau berbaring;Bangun perlahan|Makan camilan bergizi;Istirahat;Hindari panas berlebihan|Berdiri mendadak dan melewatkan makan|Hampir pingsan, pusing berat, pucat, atau lemas dengan haid sangat banyak|Pingsan atau hampir pingsan perlu dinilai tenaga kesehatan.'];
const LV=['Tidak mengalami','Ringan','Sedang','Berat','Sangat mengganggu aktivitas'];
let pg={s:null,l:null,v:0,k:0};S.pr=S.pr||[];
function pgr(){
  const el=$('#pg');let h='<p class="note">Saran di sini bersifat umum dan bukan diagnosis. Hasilnya berbeda pada setiap orang, dan tidak semua keluhan bisa hilang sepenuhnya. Jika ragu atau keluhan berat, periksa ke tenaga kesehatan.</p>';
  const btn='<div class="row cen"><button class="btn ghost" data-a="again">Ulangi pertanyaan</button><button class="btn ghost" data-a="all">← Gejala lain</button><button class="btn ghost" data-a="back">Kembali ke Period Care</button></div>';
  if(pg.s===null){
    h+=`<p class="sub">Pilih gejala yang ingin kamu cek:</p><div class="chips">${PG.map((x,i)=>`<button data-s="${i}">${x.split('|')[0]}</button>`).join('')}</div><h4>Keluhan lain (belum tentu karena haid)</h4><div class="chips">${['Sakit kepala','Mata bengkak','Perut terasa panas'].map(n=>`<button data-hc="${H.findIndex(x=>x.k===n)}">${n}</button>`).join('')}</div><h4>Hasil tersimpan</h4>${S.pr.length?S.pr.map((r,i)=>`<div class="ent"><div><b>${esc(r.s)}</b>: ${esc(r.l)}<br><small>${longDate(r.d)}</small></div><button data-a="rm" data-i="${i}" aria-label="Hapus">🗑️</button></div>`).join(''):'<p class="mini">Belum ada hasil tersimpan.</p>'}`;
  }else{
    const x=PG[pg.s].split('|');
    if(pg.l===null)h+=`<h3>Apakah kamu mengalami ${x[0].toLowerCase()} saat menstruasi?</h3>${LV.map((o,i)=>`<button class="btn ghost sm" style="display:block;width:100%;margin:6px 0" data-l="${i}">${o}</button>`).join('')}<button class="btn ghost sm" data-a="all">← Pilih gejala lain</button>`;
    else if(pg.l===0)h+=`<div class="result"><b>${x[0]}: tidak mengalami.</b><br>Syukurlah. Tetap istirahat cukup dan minum air ya.</div>${btn}`;
    else if(!pg.v)h+=`<h3>${x[0]}</h3><div class="result"><b>Tingkat keluhanmu:</b> ${LV[pg.l]}<br><b>Kemungkinan penyebab umum:</b> ${x[1]}.</div><div class="row cen"><button class="btn" data-a="sol">Lihat Solusi</button><button class="btn ghost" data-a="again">Ulangi pertanyaan</button></div>`;
    else{
      const pool=x[2].split(';').concat(pg.l>=2?x[3].split(';'):[]),n=Math.min(3,pool.length),tips=[...Array(n)].map((_,i)=>pool[(pg.k*3+i)%pool.length]);
      h+=`<h3>${x[0]} · ${LV[pg.l]}</h3><div class="result"><b>Penyebab umum:</b> ${x[1]}.</div><h4>Yang bisa kamu coba</h4><ol>${tips.map(t=>`<li>${t}</li>`).join('')}</ol><p class="mini">Ada ${pool.length} alternatif. Tekan "Coba Solusi Lain" untuk melihat yang berbeda.</p><h4>Hal yang sebaiknya dihindari</h4><p>${x[4]}.</p><h4>Kapan perlu bantuan tenaga kesehatan</h4><p>${x[5]}.${pg.l>=3?' <b>Karena keluhanmu terasa berat, pertimbangkan untuk memeriksakan diri.</b>':''}</p><h4>Informasi tambahan</h4><p>${x[6]}</p><div class="row cen"><button class="btn" data-a="alt">Coba Solusi Lain</button><button class="btn ghost" data-a="save">Simpan Hasil</button></div>${btn}`;
    }
  }
  el.innerHTML=h;
}
$('#pg').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.hc!==undefined){go('kesehatan','health');health(+d.hc);return}
  if(d.s!==undefined)pg={s:+d.s,l:null,v:0,k:0};
  else if(d.l!==undefined)pg.l=+d.l;
  else if(d.a==='sol'){pg.v=1;mark();save()}
  else if(d.a==='alt')pg.k++;
  else if(d.a==='again')pg={s:pg.s,l:null,v:0,k:0};
  else if(d.a==='all')pg={s:null,l:null,v:0,k:0};
  else if(d.a==='save'){S.pr.unshift({d:today(),s:PG[pg.s].split('|')[0],l:LV[pg.l]});S.pr=S.pr.slice(0,30);save();toast('Hasil tersimpan 💗')}
  else if(d.a==='rm'){S.pr.splice(+d.i,1);save()}
  else if(d.a==='back'){go('kesehatan','period');return}
  pgr()};
pgr();

/* Mood Solutions 20 kategori */
const ACT=['Journaling|Ambil buku, tulis apa yang kamu rasakan tanpa menilai.|Mengurai isi kepala|10','Napas perlahan|Tarik napas 4 hitungan, tahan 4, hembuskan 6, ulangi 5 kali.|Menenangkan tubuh|3','Musik menenangkan|Pilih lagu yang kamu suka, dengarkan sambil duduk nyaman.|Menggeser suasana hati|10','Peregangan ringan|Rentangkan lengan, putar bahu, dan tekuk leher perlahan.|Melepas ketegangan|5','Jalan santai|Keluar rumah dan jalan pelan sambil memperhatikan sekitar.|Menyegarkan pikiran|15','Hubungi orang tepercaya|Kirim pesan atau telepon, cukup katakan kamu butuh ditemani.|Merasa didukung|15','Minuman hangat|Seduh minuman favorit lalu minum perlahan tanpa HP.|Memberi rasa nyaman|10','Menggambar atau mewarnai|Ambil kertas dan warna, lalu coret bebas.|Menyalurkan perasaan|20','Rapikan satu sudut|Pilih satu sudut kecil dan rapikan.|Memberi rasa tuntas|10','Tiga hal yang disyukuri|Tulis tiga hal kecil yang masih baik hari ini.|Menggeser fokus|5','Istirahat penuh|Rebahan tanpa agenda dan matikan notifikasi.|Memulihkan energi|20','Mandi air hangat|Mandi pelan dan nikmati hangatnya.|Meredakan otot|15','Tonton hal ringan|Pilih tontonan lucu atau hangat.|Hiburan|30','Brain dump|Tulis semua yang ada di kepala, lalu pilih tiga yang penting.|Mengurai beban|10','Grounding 5-4-3-2-1|Sebut 5 hal yang terlihat, 4 tersentuh, 3 terdengar, 2 tercium, 1 terasa.|Kembali ke saat ini|5','Kompres hangat|Letakkan handuk hangat (tidak terlalu panas) di perut atau bahu.|Melemaskan otot|15','Aturan 5 menit|Mulai satu tugas kecil hanya selama 5 menit.|Memulai tanpa beban|5','Kata baik untuk diri|Ucapkan atau tulis satu kalimat lembut untuk dirimu.|Menguatkan diri|3','Waktu tanpa layar|Letakkan HP dan lakukan hal kecil yang menenangkan.|Mengistirahatkan mata dan pikiran|15','Camilan dan air|Makan camilan bergizi dan minum air.|Menstabilkan energi|10','Perawatan diri sederhana|Cuci wajah, ganti baju nyaman, rapikan rambut.|Merasa dirawat|15'];
const SOLC=[['Saat merasa sedih',[0,2,5,6,11,17]],['Saat merasa marah',[1,4,6,3,0,18]],['Saat mudah tersinggung',[1,18,17,4,6,12]],['Saat merasa cemas',[1,14,13,3,6,0]],['Saat overthinking',[13,0,14,4,9,18]],['Saat merasa kesepian',[5,12,2,6,7,9]],['Saat merasa bosan',[7,4,12,8,2,5]],['Saat kehilangan motivasi',[16,8,4,9,2,20]],['Saat merasa kewalahan',[13,1,8,16,10,5]],['Saat merasa kecewa',[0,17,5,4,6,9]],['Saat ingin menangis',[6,5,17,11,0,10]],['Saat merasa tidak percaya diri',[9,17,0,20,4,5]],['Saat lelah secara mental',[10,18,6,1,11,12]],['Saat sulit berkonsentrasi',[16,3,1,19,18,4]],['Saat tidak bersemangat',[2,4,19,16,20,6]],['Saat ingin menenangkan diri',[1,2,6,11,18,14]],['Saat sedang PMS',[15,6,10,0,17,19]],['Saat sedang menstruasi',[15,11,10,6,12,19]],['Saat ingin merasa lebih bahagia',[2,9,7,4,5,12]],['Saat butuh waktu untuk diri sendiri',[6,18,7,20,10,0]]];
const MS=[18,18,0,1,16,12,3,18];let sc2=null;
function sol2(){const el=$('#sol');
  if(sc2===null){el.innerHTML=`<p class="note">Tidak ada cara yang pasti menghilangkan bad mood, dan hasilnya berbeda pada tiap orang. Coba satu per satu yang terasa cocok. Jika perasaanmu terus berat atau mengganggu aktivitas, bicaralah dengan orang tepercaya atau tenaga profesional.</p><p><b>Rekomendasi sesuai mood-mu:</b></p><div class="chips">${M.map((m,i)=>`<button data-m="${i}">${m[0]} ${m[1]}</button>`).join('')}</div><p><b>Atau pilih situasi:</b></p><div class="chips">${SOLC.map((c,i)=>`<button data-s="${i}">${c[0]}</button>`).join('')}</div>`;return}
  const c=SOLC[sc2];el.innerHTML=`<h3>${c[0]}</h3><p class="mini">${c[1].length} alternatif. Pilih yang paling nyaman untukmu, tidak perlu semuanya.</p>${c[1].map(i=>{const a=ACT[i].split('|');return`<details><summary>${a[0]} · ⏱ ${a[3]} menit</summary><div><p><b>Langkah:</b> ${a[1]}</p><p><b>Manfaat:</b> ${a[2]}.</p></div></details>`}).join('')}<button class="btn ghost" data-s="">← Pilihan lain</button>`}
$('#sol').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m!==undefined)sc2=MS[+b.dataset.m];else if(b.dataset.s!==undefined)sc2=b.dataset.s===''?null:+b.dataset.s;else return;if(sc2!==null){mark();save()}sol2()};
sol2();

/* Bye Bye Bad Mood */
const BB=['Bangun tidur dengan mood buruk|Kamu mungkin kurang tidur atau pikiran semalam masih terbawa|Minum segelas air;Buka jendela atau nyalakan lampu;Peregangan 2 menit;Mulai dari satu tugas kecil|Langsung membuka media sosial atau menilai seluruh hari dari pagi ini|Pagi yang berat tidak menentukan seluruh harimu.',
'Kesal tanpa alasan yang jelas|Bisa karena lelah, lapar, kurang tidur, atau menumpuknya hal kecil|Cek dulu: sudah makan, minum, dan tidur?;Tarik napas pelan 5 kali;Tulis apa yang mengganggu;Jalan sebentar|Melampiaskan pada orang di sekitar|Tidak perlu alasan besar untuk merasa kesal.',
'Sedang PMS|Hormon menjelang haid dapat membuat perasaan lebih sensitif|Kurangi tuntutan hari ini;Tidur dan makan teratur;Peregangan ringan;Tulis perasaanmu|Menyalahkan diri atau mengambil keputusan besar saat emosi tinggi|Perasaanmu nyata, dan tubuhmu juga sedang berubah.',
'Sedang menstruasi|Tubuh bekerja ekstra sehingga energi dan mood bisa turun|Kompres hangat bila nyaman;Minum cukup air;Pilih aktivitas ringan;Istirahat bila perlu|Memaksakan jadwal terlalu padat|Beristirahat saat haid itu wajar.',
'Sedih sepanjang hari|Kesedihan bisa datang dari banyak hal, kadang tanpa penyebab jelas|Akui perasaanmu: "Aku sedang sedih";Tulis atau cerita pada orang tepercaya;Lakukan satu hal lembut untukmu;Cari udara segar|Menahan semuanya sendirian|Sedih tidak membuatmu lemah. Jika berlangsung lama dan mengganggu hidup, bicaralah dengan tenaga profesional.',
'Terlalu banyak pikiran|Pikiran berputar saat kita lelah atau cemas tentang hal yang belum pasti|Brain dump di kertas;Pisahkan fakta dan kekhawatiran;Pilih satu langkah kecil;Alihkan dengan jalan atau musik|Mencari jawaban semua kemungkinan sekaligus|Tidak semua pikiran perlu dijawab hari ini.',
'Merasa bosan|Otak sedang butuh sedikit hal baru|Coba resep atau lagu baru;Rapikan satu sudut;Hubungi teman;Menggambar atau mewarnai|Scroll tanpa tujuan terlalu lama|Bosan bisa jadi tanda kamu butuh sesuatu yang segar.',
'Kecewa terhadap seseorang|Harapan yang tidak terpenuhi bisa terasa sakit|Beri waktu menenangkan diri;Tulis apa yang kamu harapkan;Sampaikan dengan tenang saat siap;Jaga batasanmu|Membalas saat emosi memuncak|Kecewa menunjukkan bahwa kamu peduli.',
'Hari yang melelahkan|Energi fisik dan mental terkuras|Mandi air hangat;Makan bergizi;Matikan notifikasi;Tidur lebih awal|Menambah tugas baru di malam hari|Kamu sudah berusaha hari ini.',
'Tidak ingin melakukan apa pun|Tubuh atau pikiran sedang meminta jeda|Lakukan hal paling kecil seperti cuci muka atau minum;Coba aturan 5 menit;Istirahat tanpa rasa bersalah|Menghukum diri karena tidak produktif|Boleh beristirahat tanpa alasan.',
'Merasa kesepian|Kita butuh koneksi, dan ada hari ketika terasa kurang|Kirim pesan sapaan;Keluar ke tempat yang ada orang;Dengarkan podcast hangat;Ikut kegiatan kecil|Membandingkan diri dengan unggahan orang lain|Rasa sepi bisa berlalu.',
'Sedang konflik|Konflik membuat tubuh tegang dan emosi naik|Tenangkan diri sebelum bicara;Tulis poin utama;Gunakan kalimat "Aku merasa...";Minta jeda bila perlu|Menyerang pribadi atau bicara saat emosi tinggi|Menyelesaikan konflik tidak harus sekarang juga.',
'Kehilangan semangat|Kelelahan, rutinitas, atau tujuan yang kabur dapat menurunkan semangat|Tulis satu alasan kecil kenapa kamu mulai;Pecah tujuan jadi langkah kecil;Rayakan hal kecil;Istirahat cukup|Membandingkan progres dengan orang lain|Semangat bisa kembali pelan-pelan.',
'Sulit tidur karena pikiran|Pikiran sering ramai saat suasana sunyi|Tulis isi kepala sebelum tidur;Kurangi layar;Latihan napas 4-4-6;Tenangkan suasana kamar|Mengecek HP berulang di tempat tidur|Besok kamu bisa memikirkannya lagi dengan lebih segar.',
'Merasa tidak dihargai|Usahamu mungkin tidak terlihat dan itu menyakitkan|Tulis hal yang sudah kamu lakukan;Sampaikan kebutuhanmu dengan jelas;Cari orang yang menghargaimu|Menarik diri sepenuhnya|Nilaimu tidak bergantung pada pengakuan orang lain.',
'Ingin menyendiri|Kamu butuh mengisi ulang energi|Beri tahu orang dekat dengan singkat;Matikan notifikasi;Lakukan hal tenang;Kembali saat siap|Merasa bersalah karena menyendiri|Menyendiri itu sehat selama kamu tetap menjaga diri.',
'Ingin kembali produktif|Kamu siap mulai lagi, dan itu bagus|Pilih 3 prioritas;Mulai dari yang paling mudah;Pakai timer 25 menit;Beri hadiah kecil|Menargetkan terlalu banyak sekaligus|Mulai kecil, lalu bangun momentumnya.'];
let bs=null;
function bmr(){const el=$('#bmx');
  if(bs===null){el.innerHTML=`<p class="sub">Pilih situasi yang paling dekat dengan keadaanmu sekarang.</p><div class="chips">${BB.map((x,i)=>`<button data-b="${i}">${x.split('|')[0]}</button>`).join('')}</div>`;return}
  const x=BB[bs].split('|');
  el.innerHTML=`<h3>${x[0]}</h3><div class="ent"><div><b>Situasi:</b> Kamu sedang mengalami "${x[0].toLowerCase()}".</div></div><div class="ent"><div><b>Mengapa bisa terjadi:</b> ${x[1]}.</div></div><div class="ent"><div><b>Yang bisa kamu lakukan:</b><ol>${x[2].split(';').map(t=>`<li>${t}</li>`).join('')}</ol></div></div><div class="ent"><div><b>Hal yang sebaiknya dihindari:</b> ${x[3]}.</div></div><div class="result"><b>Little Reminder:</b> ${x[4]}</div><button class="btn ghost" data-b="">← Situasi lain</button>`}
$('#bmx').onclick=e=>{const b=e.target.closest('button');if(!b)return;bs=b.dataset.b===''?null:+b.dataset.b;if(bs!==null){mark();save()}bmr()};
bmr();

/* Girl Talk */
const GTX=['Self-Love & Self-Worth|Nilaimu Tidak Tergantung Pencapaian|Banyak dari kita merasa berharga hanya ketika berhasil atau diterima. Padahal nilai dirimu sudah ada sebelum kamu membuktikan apa pun.|Catat tiga kualitas dirimu yang bukan prestasi;Ganti kritik keras dengan kalimat yang akan kamu ucapkan pada sahabat;Rayakan usaha, bukan hanya hasil|Self-love bukan berarti tidak pernah salah, tetapi tetap memperlakukan diri dengan baik|Kamu berharga bahkan di hari biasa.',
'Emotional Wellbeing|Perasaan Itu Informasi, Bukan Musuh|Emosi memberi tahu kita tentang kebutuhan. Marah bisa berarti batasmu dilanggar, sedih bisa berarti ada yang berharga bagimu.|Namai perasaanmu dengan satu kata;Tanyakan: aku butuh apa?;Beri waktu sebelum bereaksi|Jika perasaan berat berlangsung lama dan mengganggu aktivitas, bicaralah dengan psikolog atau dokter|Perasaanmu berhak didengar.',
'Period & Menstrual Health|Mengenal Siklusmu|Siklus dihitung dari hari pertama haid sampai sehari sebelum haid berikutnya, umumnya 21–35 hari pada dewasa. Mencatatnya membantu kamu mengenali pola tubuhmu.|Catat tanggal dan gejala di tracker;Ganti pembalut tiap 4–6 jam;Tetap minum cukup air|Periksa bila tidak haid 3 bulan berturut-turut, pendarahan sangat banyak, atau nyeri sangat berat|Tubuh setiap perempuan berbeda.',
'PMS & Mood Changes|Kenapa Mood Berubah Sebelum Haid|PMS adalah kumpulan gejala fisik dan emosi beberapa hari sebelum haid, terkait perubahan hormon. Tidak semua orang merasakannya sama.|Tidur dan makan teratur;Bergerak ringan;Catat pola mood selama 2–3 siklus|Jika sangat mengganggu hubungan atau pekerjaan, konsultasikan ke tenaga kesehatan|Kamu tidak dramatis.',
'Self-Care Habits|Self-Care yang Realistis|Self-care tidak harus mahal. Intinya memenuhi kebutuhan dasar dan memberi dirimu ruang bernapas.|Mulai dari satu kebiasaan kecil;Jadwalkan 10 menit tanpa layar;Siapkan daftar aktivitas favorit|Jangan menjadikan self-care tugas baru yang membebani|Konsisten kecil lebih baik daripada sempurna sebentar.',
'Friendship & Relationships|Hubungan yang Saling Menghargai|Hubungan sehat ditandai saling mendengar, menghargai batas, dan rasa aman menjadi diri sendiri.|Sampaikan kebutuhan dengan jelas;Perhatikan apakah kamu dihargai;Beri ruang untuk perbedaan pendapat|Waspadai kontrol berlebihan, ancaman, atau pemaksaan, dan cari bantuan orang dewasa tepercaya|Kamu layak diperlakukan baik.',
'Personal Growth|Bertumbuh Tanpa Terburu-buru|Pertumbuhan jarang lurus. Ada hari maju dan ada hari berhenti, dua-duanya bagian dari proses.|Tulis satu tujuan kecil per bulan;Evaluasi tiap minggu dengan lembut;Belajar dari kesalahan|Jangan membandingkan bab awalmu dengan bab tengah orang lain|Pelan pun tetap bergerak.',
'Confidence & Boundaries|Berani Berkata Tidak|Batasan adalah cara menjaga energi dan rasa aman. Menolak tidak membuatmu jahat.|Gunakan kalimat sopan: "Maaf, aku belum bisa";Tidak perlu alasan panjang;Konsisten dengan batasanmu|Jika batasanmu terus dilanggar atau kamu merasa tidak aman, hubungi orang dewasa atau layanan bantuan tepercaya|Batasanmu valid.',
'Everyday Girl Problems|Hari-hari Kecil yang Menyebalkan|Dari jerawat yang tiba-tiba muncul, bad hair day, sampai lelah pura-pura baik-baik saja, semua itu normal.|Siapkan emergency kit kecil;Beri izin dirimu untuk lelah;Tertawakan hal kecil bersama teman|Jangan memendam semuanya sendirian|Kamu tidak sendirian.',
'Beauty & Personal Care|Perawatan Sederhana yang Cukup|Perawatan dasar: bersihkan, lembapkan, dan lindungi dari matahari. Produk mahal tidak selalu perlu.|Cuci wajah 2 kali sehari;Pakai tabir surya;Jaga kebersihan rambut dan kuku|Tidak ada standar cantik tunggal. Untuk masalah kulit yang serius, konsultasikan ke dokter kulit|Cantik versi dirimu itu cukup.',
'Healthy Lifestyle|Kebiasaan Sehat yang Mudah|Tidur cukup, makan beragam, bergerak, dan minum air adalah fondasinya.|Mulai dari jalan 10 menit;Tambahkan satu porsi sayur;Tetapkan jam tidur|Hindari diet ekstrem tanpa arahan ahli gizi|Kesehatan adalah perjalanan.',
'Rest & Relaxation|Istirahat Itu Produktif|Tubuh dan pikiran butuh waktu pulih. Istirahat membantu fokus dan suasana hati.|Jadwalkan jeda singkat;Kurangi layar sebelum tidur;Coba pernapasan atau peregangan|Jangan merasa bersalah saat beristirahat|Istirahat bagian dari proses.',
'Understanding Your Feelings|Membaca Perasaan Sendiri|Kadang kita sedih tanpa tahu sebabnya. Cek kebutuhan dasar dulu, lalu amati polanya.|Jurnal singkat tiap malam;Cek tidur, makan, dan stres;Lihat apakah ada kaitan dengan siklus haidmu|Tidak semua mood buruk disebabkan haid. Bila berlangsung lama, cari bantuan profesional|Tidak apa-apa belum tahu alasannya.',
'Little Life Advice|Nasihat Kecil untuk Hari Ini|Mulai dari yang kecil, minta bantuan saat butuh, dan jangan menunda istirahat.|Buat daftar tiga prioritas;Hubungi orang yang kamu sayang;Syukuri hal kecil|Tidak semua nasihat cocok untukmu, ambil yang terasa tepat|Kamu pantas didukung.',
'Things Every Girl Should Know|Hal Penting yang Perlu Kamu Tahu|Tubuhmu milikmu. Kamu berhak atas informasi kesehatan yang benar, persetujuan, dan rasa aman.|Kenali tanda tubuh yang tidak biasa;Tanyakan pada tenaga kesehatan jika ragu;Simpan kontak orang dewasa tepercaya|Waspadai informasi kesehatan dari sumber yang tidak jelas|Bertanya itu keberanian.'];
let gx=null;
function gtr(){const el=$('#gtx');
  if(gx===null){el.innerHTML=`<p class="sub">Ngobrol santai tentang hal-hal dekat dengan hidup perempuan. Pilih topik:</p><div class="chips">${GTX.map((x,i)=>`<button data-g="${i}">${x.split('|')[0]}</button>`).join('')}</div>`;return}
  const x=GTX[gx].split('|');
  el.innerHTML=`<small class="mini">${x[0]}</small><h3>${x[1]}</h3><p>${x[2]}</p><h4>Tips praktis</h4><ul>${x[3].split(';').map(t=>`<li>${t}</li>`).join('')}</ul><h4>Hal yang perlu diperhatikan</h4><p>${x[4]}.</p><div class="result"><b>Little Reminder:</b> ${x[5]}</div><div class="row"><button class="btn" data-g="${(gx+1)%GTX.length}">Topik berikutnya →</button><button class="btn ghost" data-g="">← Semua topik</button></div>`}
$('#gtx').onclick=e=>{const b=e.target.closest('button');if(!b)return;gx=b.dataset.g===''?null:+b.dataset.g;if(gx!==null){mark();save()}gtr();$('#gtx').scrollIntoView({behavior:'smooth',block:'nearest'})};
gtr();

/* Kindness Cards */
const KD={'Self-Love':['Kamu pantas dicintai, mulai dari dirimu sendiri.','Hari ini, lakukan satu hal baik untuk dirimu.','Kamu tidak perlu berubah agar layak disayang.'],'Happiness':['Tersenyumlah pada hal kecil pertama yang kamu lihat.','Putar lagu kesukaanmu dan bergoyang satu menit.','Bahagia bisa sesederhana minuman hangat.'],'Motivation':['Mulai lima menit saja. Sisanya akan mengikuti.','Satu langkah kecil hari ini sudah kemajuan.','Kamu sudah sejauh ini, lanjutkan pelan-pelan.'],'Comfort':['Tarik napas. Kamu aman di saat ini.','Peluk bantal dan biarkan bahumu turun.','Tidak apa-apa kalau hari ini terasa berat.'],'Confidence':['Berdiri tegak, tarik napas, katakan: aku boleh mencoba.','Kamu sudah melakukan hal sulit sebelumnya.','Suaramu penting.'],'Healing':['Pulih tidak harus cepat.','Beri lukamu waktu dan kelembutan.','Hari ini cukup beristirahat dengan baik.'],'Friendship':['Kirim satu pesan manis ke temanmu hari ini.','Ucapkan terima kasih pada teman yang pernah menemanimu.','Pertemanan baik membuat hidup lebih ringan.'],'Gratitude':['Tulis tiga hal yang kamu syukuri hari ini.','Berterima kasihlah pada tubuhmu yang sudah bekerja untukmu.','Cari satu hal kecil yang berjalan baik hari ini.'],'Gentle Reminder':['Sudah minum air?','Turunkan bahu dan rilekskan rahangmu.','Kamu boleh berhenti sebentar.'],'Positive Energy':['Buka jendela dan hirup udara segar.','Rapikan satu sudut kecil dan rasakan leganya.','Energi baik dimulai dari langkah kecil.'],'Period Care Reminder':['Siapkan kompres hangat dan minuman hangat.','Ganti pembalut sesuai kebutuhan dan jaga kebersihan.','Dengarkan tubuhmu dan istirahat bila perlu.'],'Rest & Relax':['Letakkan HP 10 menit dan pejamkan mata.','Mandi air hangat dan nikmati.','Tidur cukup juga bentuk sayang pada diri.'],'You Are Enough':['Kamu sudah cukup hari ini.','Kamu tidak perlu membuktikan apa pun.','Menjadi dirimu sudah berharga.'],'Little Happiness':['Makan sesuatu yang kamu suka dan nikmati perlahan.','Pandangi langit sebentar.','Tertawalah kecil hari ini.'],'Daily Encouragement':['Lakukan yang terbaik versi harimu.','Satu hari, satu langkah.','Percayalah pada dirimu hari ini.']};
const KDC=Object.keys(KD);let kd={c:null,order:[],i:0};S.fav.kd=S.fav.kd||[];
function kdr(){const el=$('#kd');
  if(kd.c===null){el.innerHTML=`<p class="sub">Pilih kategori kartu, atau ambil kartu acak.</p><div class="chips" style="justify-content:center">${KDC.map((c,i)=>`<button data-k="${i}">${c}</button>`).join('')}<button data-k="r">🎲 Kartu acak</button><button data-k="f">♥ Favorit (${S.fav.kd.length})</button></div>`;return}
  if(kd.c==='f'){el.innerHTML=`<h3>♥ Kartu favorit</h3>${S.fav.kd.length?S.fav.kd.map((t,i)=>`<div class="ent"><div>${esc(t)}</div><button data-k="x${i}">🗑️</button></div>`).join(''):'<p class="mini">Belum ada favorit.</p>'}<button class="btn ghost" data-k="m">← Kategori</button>`;return}
  const t=kd.order[kd.i],hue=(kd.c==='r'?kd.i*37:KDC.indexOf(kd.c)*24)%360;
  el.innerHTML=`<small class="mini">${kd.c==='r'?'Kartu acak':kd.c} · ${kd.i+1}/${kd.order.length}</small><div class="kcd" style="background:linear-gradient(135deg,hsl(${hue} 85% 90%),hsl(${(hue+40)%360} 80% 88%));color:#4a3a55">${esc(t)}</div><div class="row cen"><button class="btn ghost" data-k="p">← Sebelumnya</button><button class="btn" data-k="n">Berikutnya →</button></div><div class="row cen"><button class="btn ghost" data-k="v">${S.fav.kd.includes(t)?'♥':'♡'} Favorit</button><button class="btn ghost" data-k="c">Salin</button><button class="btn ghost" data-k="m">← Kategori</button></div>`}
$('#kd').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k,len=()=>kd.order.length;
  if(k==='m')kd={c:null,order:[],i:0};
  else if(k==='r'){kd={c:'r',order:shuf(Object.values(KD).flat()),i:0};mark();save()}
  else if(k==='f')kd={c:'f',order:[],i:0};
  else if(k[0]==='x'){S.fav.kd.splice(+k.slice(1),1);save()}
  else if(k==='n')kd.i=(kd.i+1)%len();
  else if(k==='p')kd.i=(kd.i-1+len())%len();
  else if(k==='v'){const t=kd.order[kd.i],i=S.fav.kd.indexOf(t);if(i<0)S.fav.kd.push(t);else S.fav.kd.splice(i,1);save()}
  else if(k==='c'){try{navigator.clipboard.writeText(kd.order[kd.i]).then(()=>toast('Kartu disalin 📋'),()=>toast('Tidak bisa menyalin'))}catch(x){toast('Tidak bisa menyalin')}return}
  else{kd={c:KDC[+k],order:shuf(KD[KDC[+k]]),i:0};mark();save()}
  kdr()};
kdr();

/* Virtual Garden v2 */
const PT={sun:['Sunflower','🌻',1,0],daisy:['Daisy','🌼',1,0],green:['Small Green Plant','🪴',0,0],tulip:['Tulip','🌷',1,30],rose:['Rose','🌹',1,40],lav:['Lavender','🪻',1,50],cherry:['Cherry Blossom','🌸',1,60],cactus:['Cactus','🌵',0,25]};
const FS=['Seed','Sprout','Growing Plant','Young Plant','Blooming','Fully Grown'],NS=['Seed','Sprout','Growing Plant','Young Plant','Mature Plant','Fully Grown'];
S.g2=Object.assign({pts:0,un:['sun','daisy','green'],pl:[],col:[],th:'Bahagia',dc:[]},S.g2||{});
let gTut=false,gfx=null;
const vis=(t,s)=>{const x=PT[t],f=x[2];return['🌰','🌱','🌿',f?'🌿🍃':x[1],f?x[1]:x[1]+'🌿',x[1]+'✨'][s]};
const day=p=>{const t=today();if(p.d!==t){p.d=t;p.w=0;p.s=0;p.c=0}};
const TUT=['Pilih tanaman yang ingin ditanam','Tekan tombol Tanam (Plant)','Siram tanaman secara berkala 💧','Berikan sinar matahari dan perawatan ☀️🌿','Pantau perkembangan tanaman lewat bar dan tahap tumbuh','Nikmati hasil pertumbuhannya 🌷','Kumpulkan reward, buka tanaman baru, dan coba jenis lainnya'];
function garden2(){
  const g=S.g2;
  const pot=(p,i)=>{day(p);const s=Math.min(5,Math.floor(p.p/2)),full=p.p>=10,dots=(n,m)=>'●'.repeat(n)+'○'.repeat(m-n);
    return`<div class="pl2${gfx&&gfx[0]===i?' fx-'+gfx[1]:''}"><div class="pv st${s}">${vis(p.t,s)}</div><b>${esc(p.n)}</b><br><small>${PT[p.t][0]} · ${(PT[p.t][2]?FS:NS)[s]}</small><div class="bar"><i style="width:${Math.min(100,p.p*10)}%"></i></div><div class="needs">💧${dots(p.w,2)} ☀️${dots(p.s,2)} 🌿${dots(p.c,1)}</div>${full?'<small>Tumbuh sempurna 🎉</small>':`<div><button class="btn ghost" data-a="w" data-i="${i}" ${p.w>=2?'disabled':''}>💧 Siram</button><button class="btn ghost" data-a="s" data-i="${i}" ${p.s>=2?'disabled':''}>☀️ Sinar</button><button class="btn ghost" data-a="c" data-i="${i}" ${p.c>=1?'disabled':''}>🌿 Rawat</button></div>`}<button class="btn ghost" data-a="rm" data-i="${i}">Ganti</button></div>`};
  $('#gd').innerHTML=`<div class="card"><div class="row"><b>🌟 Poin: ${g.pts}</b><button class="btn ghost sm" data-a="tut">How to Play</button><label style="margin:0">Mood taman <select id="gT" style="max-width:150px">${Object.keys(GTH).map(x=>`<option${x===g.th?' selected':''}>${x}</option>`).join('')}</select></label></div>${gTut?`<div class="tut"><b>Tutorial Virtual Garden</b><ol>${TUT.map(t=>`<li>${t}</li>`).join('')}</ol></div>`:''}<p class="mini">${GTH[g.th][1]}</p><div class="gdn ${GTH[g.th][0]}">${g.pl.length?g.pl.map(pot).join(''):'<small>Taman masih kosong. Pilih tanaman lalu tekan Tanam 🌱</small>'}<div class="dec">${g.dc.join(' ')}</div></div><h4>Tanam benih (${g.pl.length}/6)</h4><div class="row"><select id="gF" style="max-width:200px">${g.un.map(t=>`<option value="${t}">${PT[t][1]} ${PT[t][0]}</option>`).join('')}</select><input type="text" id="gN" maxlength="16" placeholder="Nama tanamanmu" style="max-width:200px"><button class="btn" data-a="plant">🌱 Plant</button></div><h4>Buka tanaman baru</h4><div class="chips">${Object.entries(PT).filter(([k])=>!g.un.includes(k)).map(([k,x])=>`<button data-a="un" data-t="${k}">${x[1]} ${x[0]} · ${x[3]} poin</button>`).join('')||'<small>Semua tanaman sudah terbuka 🎉</small>'}</div><h4>Dekorasi</h4><div class="chips">${DEC.map(d=>`<button data-a="buy" data-t="${d[0]}" ${g.dc.includes(d[0])?'disabled':''}>${d[0]} ${d[1]} · ${d[2]}</button>`).join('')}</div><h4>Koleksi (${g.col.length}/${Object.keys(PT).length})</h4><p style="font-size:1.8rem">${Object.entries(PT).map(([k,x])=>g.col.includes(k)?x[1]:'▫️').join(' ')}</p><p class="mini">Siram dan sinar matahari maksimal 2 kali, perawatan 1 kali per tanaman per hari. Setiap perawatan menambah satu langkah pertumbuhan.</p></div>`;
}
$('#gd').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const g=S.g2,d=b.dataset;gfx=null;
  if(d.a==='tut')gTut=!gTut;
  else if(['w','s','c'].includes(d.a)){const p=g.pl[+d.i];if(!p)return;day(p);if(p[d.a]>=({w:2,s:2,c:1})[d.a]||p.p>=10)return;p[d.a]++;p.p++;g.pts+=3;gfx=[+d.i,d.a];
    if(p.p>=10){g.pts+=30;if(!g.col.includes(p.t))g.col.push(p.t);toast(p.n+' tumbuh sempurna! 🎉 +30 poin')}else toast(['Segar sekali! 💧','Hangat dan cerah ☀️','Tanamanmu senang 🌿'][['w','s','c'].indexOf(d.a)])}
  else if(d.a==='plant'){if(g.pl.length>=6){toast('Taman penuh. Maksimal 6 tanaman 🌷');return}const ty=$('#gF').value;g.pl.push({t:ty,n:$('#gN').value.trim()||PT[ty][0],p:0,d:today(),w:0,s:0,c:0})}
  else if(d.a==='rm')g.pl.splice(+d.i,1);
  else if(d.a==='un'){const x=PT[d.t];if(g.pts<x[3]){toast('Poinmu belum cukup, rawat tanaman dulu ya 🌿');return}g.pts-=x[3];g.un.push(d.t);toast(x[0]+' terbuka! 🎉')}
  else if(d.a==='buy'){const x=DEC.find(i=>i[0]===d.t);if(!x||g.pts<x[2]){toast('Poinmu belum cukup 🌿');return}g.pts-=x[2];g.dc.push(x[0])}
  mark();save();garden2()};
$('#gd').onchange=e=>{if(e.target.id==='gT'){S.g2.th=e.target.value;save();garden2()}};
garden2();
$('#clTop').onclick=()=>scrollTo({top:0,behavior:'smooth'});
$('#navClosing').onclick=()=>{go('home');$('#closing').scrollIntoView({behavior:'smooth'})};

/* ===== v5: konten tambahan ===== */
const GTY=['Berbicara pada Diri Sendiri dengan Lembut|Suara keras di kepala sering terbentuk dari kebiasaan lama, bukan kebenaran. Kamu bisa melatih nada yang lebih ramah.|Tangkap kalimat kritis lalu ubah jadi netral;Tanya: apakah aku akan bilang ini pada sahabat?;Tulis satu kalimat dukungan tiap pagi|Perubahan butuh latihan berulang, jangan menghakimi dirimu karena masih sering kritis|Kamu boleh belajar pelan.',
'Saat Perasaan Terlalu Penuh|Perasaan yang menumpuk bisa terasa seperti ombak. Menurunkan intensitasnya dulu membantu kamu berpikir lebih jernih.|Tarik napas 4-4-6;Pindah ruangan atau minum air;Tulis tiga kalimat tentang apa yang terjadi|Hindari mengirim pesan penting saat emosi memuncak|Ombak selalu surut.',
'Kebersihan dan Kenyamanan Saat Haid|Menjaga kebersihan membantu kamu merasa nyaman dan mengurangi risiko iritasi.|Ganti pembalut sesuai kebutuhan, umumnya tiap 4–6 jam;Cuci tangan sebelum dan sesudah;Bersihkan area luar dengan air bersih tanpa sabun pewangi|Jangan membilas bagian dalam vagina. Keputihan berbau menyengat, gatal, atau nyeri perlu diperiksa|Nyaman itu bukan kemewahan.',
'Mengelola PMS dengan Rutinitas Kecil|Pola kecil yang konsisten dapat membuat gejala lebih mudah dihadapi.|Tidur teratur;Bergerak ringan seperti jalan atau peregangan;Kurangi kafein dan makanan sangat asin jika terasa memperburuk|Gejala yang sangat berat atau mengganggu aktivitas perlu dikonsultasikan ke tenaga kesehatan|Kamu bisa menyiapkan dirimu.',
'Rutinitas Pagi dan Malam yang Lembut|Rutinitas tidak harus panjang. Dua momen kecil sudah cukup menjadi jangkar harimu.|Pagi: minum air dan peregangan 2 menit;Malam: matikan layar dan tulis satu hal baik;Sesuaikan dengan energimu|Rutinitas yang kaku bisa jadi beban, boleh dilonggarkan|Konsisten tidak harus sempurna.',
'Menjaga Pertemanan yang Sehat|Teman yang baik membuat kamu merasa aman menjadi diri sendiri, bukan harus berpura-pura.|Jujur tentang perasaanmu;Jadilah pendengar yang baik;Beri ruang saat teman butuh waktu|Hubungan yang membuatmu selalu cemas atau direndahkan layak dievaluasi|Pertemanan baik itu menenangkan.',
'Belajar dari Kegagalan|Gagal memberi informasi tentang apa yang perlu diubah, bukan tentang nilai dirimu.|Tulis apa yang terjadi, apa yang kamu pelajari, dan satu langkah berikutnya;Cerita pada orang yang kamu percaya;Beri jeda sebelum mencoba lagi|Jangan menyimpulkan kamu tidak mampu hanya dari satu kali gagal|Gagal bukan akhir cerita.',
'Menyampaikan Pendapat dengan Tenang|Percaya diri bukan berarti keras. Cukup jelas dan sopan.|Gunakan kalimat "Menurutku...";Tarik napas sebelum bicara;Boleh meminta waktu untuk berpikir|Jika suaramu terus diabaikan atau kamu merasa tidak aman, cari dukungan orang dewasa tepercaya|Suaramu pantas hadir.',
'Saat Semuanya Terasa Menumpuk|Tugas, perasaan, dan harapan orang lain bisa membuat kewalahan.|Tulis semuanya lalu pilih tiga prioritas;Kerjakan yang termudah dulu;Minta bantuan|Jangan merasa harus menyelesaikan semuanya hari ini|Kamu tidak harus membawa semuanya sendirian.',
'Mengenal Kulitmu|Jenis kulit tiap orang berbeda, jadi yang cocok di orang lain belum tentu cocok di kamu.|Coba satu produk baru pada satu waktu;Perhatikan reaksi kulit beberapa hari;Pakai tabir surya setiap pagi|Hentikan produk jika perih, merah, atau bengkak, dan periksa ke dokter bila berlanjut|Kulit sehat tidak harus tanpa cela.',
'Makan Seimbang Tanpa Tekanan|Makan bukan soal benar atau salah. Variasi dan keteraturan lebih penting.|Isi piring dengan sayur, karbohidrat, dan protein;Makan teratur;Nikmati makanan favorit secukupnya|Jangan menghakimi diri soal makanan. Jika makan jadi sumber cemas, bicarakan dengan tenaga kesehatan|Tubuhmu butuh dirawat, bukan dihukum.',
'Tidur yang Membuat Pulih|Tidur memengaruhi mood, fokus, dan rasa nyeri.|Jam tidur dan bangun yang konsisten;Kurangi layar sebelum tidur;Kamar gelap dan sejuk|Sulit tidur berminggu-minggu perlu dikonsultasikan ke tenaga kesehatan|Tidur adalah bentuk perawatan diri.',
'Perbedaan Fakta dan Perasaan|Perasaan itu nyata, tetapi tidak selalu sama dengan fakta. Memisahkannya mengurangi kecemasan.|Tulis tiga kolom: fakta, pikiranku, perasaanku;Tanyakan bukti untuk pikiran yang menakutkan;Cari sudut pandang lain|Jika pikiran negatif terus muncul dan mengganggu, bicaralah dengan psikolog|Pikiran belum tentu kenyataan.',
'Meminta Bantuan Itu Kuat|Banyak orang menunda meminta bantuan karena takut merepotkan.|Sampaikan secara spesifik apa yang kamu butuhkan;Mulai dari orang yang paling kamu percaya;Ucapkan terima kasih|Jika kamu merasa tidak aman atau ingin menyakiti diri, segera hubungi orang terdekat atau layanan darurat setempat|Kamu tidak harus sendirian.',
'Kenali Tanda Tubuh yang Perlu Diperiksa|Mengenali hal yang tidak biasa membuat kamu bisa bertindak lebih cepat.|Catat perubahan siklus dan gejala;Perhatikan benjolan, nyeri hebat, atau pendarahan tidak biasa;Datang ke tenaga kesehatan bila ragu|Jangan mendiagnosis diri sendiri dari internet|Bertanya itu langkah bijak.'];
GTY.forEach((a,i)=>GTX.push(GTX[i].split('|')[0]+'|'+a));
const GC=[...new Set(GTX.map(x=>x.split('|')[0]))];let gs={c:null,a:0};
function gtr2(){const el=$('#gtx');
  if(gs.c===null){el.innerHTML=`<p class="sub">Ngobrol santai tentang hal-hal dekat dengan hidup perempuan. Pilih topik (tiap topik punya beberapa artikel):</p><div class="chips">${GC.map((c,i)=>`<button data-c="${i}">${c}</button>`).join('')}</div>`;return}
  const list=GTX.filter(x=>x.startsWith(GC[gs.c]+'|')),x=list[gs.a%list.length].split('|');
  el.innerHTML=`<small class="mini">${x[0]} · artikel ${gs.a%list.length+1}/${list.length}</small><h3>${x[1]}</h3><p>${x[2]}</p><h4>Tips praktis</h4><ul>${x[3].split(';').map(t=>`<li>${t}</li>`).join('')}</ul><h4>Hal yang perlu diperhatikan</h4><p>${x[4]}.</p><div class="result"><b>Little Reminder:</b> ${x[5]}</div><div class="row"><button class="btn" data-n="1">Artikel berikutnya →</button><button class="btn ghost" data-c="">← Semua topik</button></div>`}
$('#gtx').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.c!==undefined)gs={c:d.c===''?null:+d.c,a:0};else if(d.n)gs.a++;
  if(gs.c!==null){mark();save()}gtr2();$('#gtx').scrollIntoView({behavior:'smooth',block:'nearest'})};
gtr2();
const KDX={'Self-Love':['Bicaralah pada dirimu seperti pada sahabat.','Kamu boleh menyukai dirimu hari ini.','Merawat diri bukan berlebihan.'],'Happiness':['Cari satu warna cerah di sekitarmu dan perhatikan.','Peluk seseorang yang kamu sayang, atau peluk dirimu sendiri.','Kabar baik kecil juga layak dirayakan.'],'Motivation':['Kamu tidak harus siap untuk memulai.','Kemajuan kecil tetap kemajuan.','Istirahat sebentar, lalu lanjut perlahan.'],'Comfort':['Selimut hangat dan lagu lembut bisa jadi awal.','Kamu tidak harus kuat sepanjang waktu.','Semua akan melewatimu pelan-pelan.'],'Confidence':['Ucapkan satu hal yang kamu banggakan dari dirimu.','Coba satu hal yang agak menakutkan, yang kecil saja.','Kamu pantas ada di ruangan itu.'],'Healing':['Hari ini cukup jika kamu hanya bernapas dengan tenang.','Maafkan dirimu yang sedang belajar.','Kamu boleh pulih dengan caramu.'],'Friendship':['Teman yang tulus ada, dan kamu juga bisa menjadi teman yang tulus.','Ajak temanmu minum teh atau kopi sebentar.','Tanyakan kabar temanmu dengan sungguh-sungguh.'],'Gratitude':['Syukuri tempat nyaman yang kamu punya.','Ingat satu orang yang pernah menolongmu.','Hari ini kamu masih punya kesempatan mencoba.'],'Gentle Reminder':['Makan teratur, ya.','Kamu tidak harus membalas semua pesan sekarang.','Regangkan punggungmu sebentar.'],'Positive Energy':['Dengarkan lagu yang membuatmu ringan.','Lakukan satu kebaikan kecil untuk orang lain.','Tersenyumlah pada dirimu di cermin.'],'Period Care Reminder':['Catat gejalamu di tracker untuk mengenali pola.','Minum air putih yang cukup selama haid.','Jika nyeri sangat berat, jangan ragu periksa ke tenaga kesehatan.'],'Rest & Relax':['Dengarkan suara hujan atau musik lembut.','Pejamkan mata dan lemaskan bahumu.','Boleh tidak produktif hari ini.'],'You Are Enough':['Tidak perlu lebih banyak untuk dicintai.','Kamu sudah melakukan yang terbaik dengan yang kamu punya.','Kamu utuh.'],'Little Happiness':['Nikmati aroma minuman hangatmu.','Rapikan tempat tidur, lalu rebahan dengan puas.','Lihat foto yang membuatmu tersenyum.'],'Daily Encouragement':['Tidak apa-apa kalau hari ini tidak sempurna.','Kamu mampu melewati hari ini.','Kamu diterima apa adanya.']};
Object.keys(KDX).forEach(k=>KD[k].push(...KDX[k]));
GEN['Saat Bahagia']=mix(['Senang rasanya melihat harimu terasa ringan.','Syukuri momen bahagia ini.','Bahagiamu layak dinikmati.'],['Simpan perasaan ini dalam ingatanmu.','Ceritakan kabar baikmu pada seseorang.','Tidak perlu merasa bersalah karena bahagia.'],['Terus bersinar.','Kamu pantas bahagia.','Nikmati sepenuhnya.']);
JAR2['Saat Bahagia']=mix(['Hari ini terasa cerah ya.','Bahagia itu layak dirayakan.','Senyummu menular.'],['Tulis apa yang membuatmu senang agar bisa dibaca lagi nanti.','Bagikan satu kebaikan hari ini.','Nikmati sebelum hari berlalu.'],['Pertahankan senyummu.','Kamu berhak bahagia.']);
CMP2['Saat Bahagia']=mix(['Kamu bersinar hari ini.','Kebahagiaanmu menyenangkan dilihat.','Kamu membawa energi hangat.'],['Teruslah menjadi dirimu.','Terima kasih sudah menularkan senyum.','Kamu pantas dirayakan.'],['Selamat menikmati harimu.','Kamu luar biasa.']);
QT['Saat Bahagia']=mix(['Bahagia tidak harus besar.','Kebahagiaan sering datang tanpa diundang.','Tertawa adalah bahasa yang sederhana.'],['Nikmati selagi ada.','Syukur membuat bahagia terasa lebih lama.','Bagikan kebahagiaan, ia tumbuh ketika dibagi.'],['Biarkan dirimu bahagia.','Itu cukup.']);
['gen','jar','cmp','qt'].forEach(deck);kdr();

/* ===== v6: target konten ===== */
const mx2=(a)=>mix(a[0],a[1],a[2]);
const MORE={
JAR2:{'Saat Tidak Bersemangat':[['Hari ini rasanya malas, ya.','Semangat sedang turun, dan itu manusiawi.','Tidak apa-apa kalau energimu sedang rendah.'],['Mulailah dengan satu hal paling kecil.','Beri dirimu jeda sebelum melanjutkan.','Segelas air dan napas dalam bisa membantu.'],['Pelan tidak apa-apa.','Kamu tetap berharga.']],
'Saat Cemas':[['Napasmu bisa jadi jangkar sekarang.','Cemas itu tidak menyenangkan.','Kamu sedang mencoba melindungi dirimu.'],['Tarik napas pelan, hembuskan lebih lama.','Perhatikan lima hal di sekitarmu.','Kamu tidak harus menyelesaikan semua kemungkinan hari ini.'],['Kamu aman saat ini.','Satu langkah demi satu langkah.']],
'Saat Ingin Dihargai':[['Usahamu layak diakui.','Kamu pantas dihargai.','Kerja kerasmu tidak sia-sia.'],['Mulai dengan menghargai dirimu sendiri.','Ucapkan satu hal yang kamu banggakan.','Orang yang tepat akan melihat nilaimu.'],['Aku melihatmu.','Kamu berarti.']],
'Saat Memulai Hari':[['Selamat datang, hari baru.','Pagi ini kamu boleh pelan-pelan.','Satu hari baru, satu kesempatan baru.'],['Mulailah dengan senyum kecil.','Pilih satu hal yang ingin kamu nikmati hari ini.','Minum air dan tarik napas dalam.'],['Semoga harimu lembut.','Kamu siap.']]},
CMP2:{'Saat Ingin Percaya Diri':[['Kamu lebih mampu dari yang kamu kira.','Cara berpikirmu istimewa.','Kamu punya kualitas yang unik.'],['Percayalah pada langkah kecilmu.','Jangan ragu menunjukkan dirimu.','Kamu pantas mengambil ruang.'],['Kamu bisa.','Teruskan.']],
'Saat Bad Day':[['Hari buruk tidak mengubah siapa kamu.','Kamu tetap luar biasa meski hari ini berat.','Hari yang sulit tidak mengurangi nilaimu.'],['Kamu sudah berusaha, dan itu cukup.','Beri dirimu pelukan hangat.','Besok adalah kesempatan baru.'],['Kamu hebat.','Kamu dicintai.']],
'Untuk Sahabat':[['Kamu sahabat yang berharga.','Terima kasih sudah hadir.','Kamu membuat hidup lebih hangat.'],['Aku bersyukur mengenalmu.','Kamu pendengar yang baik.','Persahabatan kita berarti.'],['Sampai jumpa lagi.','Peluk jauh untukmu.']],
'Untuk Dirimu Sendiri':[['Terima kasih, aku, sudah bertahan.','Aku bangga pada diriku hari ini.','Aku sudah berusaha dengan baik.'],['Aku boleh beristirahat.','Aku pantas bahagia.','Aku akan terus belajar pelan-pelan.'],['Aku cukup.','Aku sayang diriku.']]},
QT:{'Persahabatan':[['Sahabat sejati terasa seperti rumah.','Teman yang baik membuat beban lebih ringan.','Persahabatan tumbuh dari hal-hal kecil.'],['Hargai mereka yang hadir dengan tulus.','Dengarkan dengan hati.','Jaga hubungan itu dengan kejujuran.'],['Itu berharga.','Itu indah.']],
'Keberanian':[['Berani bukan berarti tidak takut.','Keberanian bisa sesederhana mencoba.','Satu langkah kecil adalah keberanian.'],['Teruslah melangkah meski gemetar.','Percayalah pada dirimu.','Kamu lebih kuat dari rasa takutmu.'],['Mulailah.','Itu cukup.']],
'Rasa Syukur':[['Syukur membuat yang kita punya terasa cukup.','Hal kecil sering menyimpan kebahagiaan besar.','Berhenti sebentar untuk berterima kasih.'],['Lihat apa yang masih baik.','Catat satu hal baik setiap hari.','Bagikan rasa syukurmu.'],['Hatimu akan lebih ringan.','Itu indah.']],
'Ketenangan':[['Ketenangan adalah kekuatan yang diam.','Tidak semua hal harus dikejar.','Hening juga menyembuhkan.'],['Beri dirimu ruang untuk bernapas.','Lepaskan yang tidak bisa kamu kendalikan.','Pilih damai daripada terburu-buru.'],['Tenanglah.','Kamu aman.']]}};
const TG={JAR2,CMP2,QT};
Object.entries(MORE).forEach(([k,o])=>Object.entries(o).forEach(([c,a])=>{TG[k][c]=mx2(a)}));
['gen','jar','cmp','qt'].forEach(deck);
const SCX={
Physical:['Yoga ringan|15|1|I|Ikuti gerakan dasar yang nyaman, berhenti jika nyeri.','Body lotion setelah mandi|5|1|I|Pijat lembut sambil menarik napas.','Kompres mata hangat|5|1|I|Pejamkan mata dengan kain hangat yang bersih.','Menyiapkan makanan favorit|30|2|I|Masak atau susun menu sederhana kesukaanmu.','Tidur siang singkat|20|1|I|Pasang alarm agar tidak kebablasan.','Berjemur pagi ringan|10|1|O|Cari sinar matahari pagi yang hangat.','Memijat telapak kaki|10|1|I|Gosok lembut dengan lotion.','Menari di kamar|10|1|I|Putar lagu dan bergerak bebas.','Minum air hangat dengan lemon|5|1|I|Seduh air hangat dan perasan lemon.','Merawat kuku|20|1|I|Bersihkan dan rapikan kuku dengan alat bersih.','Merapikan postur|3|1|I|Duduk tegak dan lemaskan bahu.'],
Emotional:['Mengakui perasaan|5|1|I|Katakan pelan: aku sedang merasa...','Memaafkan satu hal kecil|15|2|I|Maafkan satu hal yang masih kamu sesali.','Mengenang keberhasilan lama|10|1|I|Ingat satu hal sulit yang berhasil kamu lewati.','Pesan untuk dirimu esok|10|1|I|Tulis kalimat penyemangat untuk besok.','Menangis dengan aman|15|1|I|Cari tempat nyaman dan biarkan air mata keluar.','Daftar hal yang bisa dikendalikan|10|1|I|Pisahkan yang bisa dan tidak bisa kamu kendalikan.','Memeluk diri sendiri|2|1|I|Silangkan lengan dan tarik napas perlahan.','Mood check-in|5|1|I|Pilih mood di website ini dan catat alasannya.','Menulis tiga kebutuhanmu|10|1|I|Tulis apa yang kamu butuhkan sekarang.','Kotak kenangan baik|20|2|I|Kumpulkan foto atau tiket kenangan indah.','Bicara baik pada bayanganmu|3|1|I|Katakan satu kalimat baik di depan cermin.'],
Mental:['Merapikan meja belajar|15|1|I|Rapikan meja agar pikiran lebih lega.','Daftar tiga hal terpenting|5|1|I|Tulis tiga prioritas hari ini.','Menonton dokumenter ringan|30|1|I|Pilih topik yang menarik rasa ingin tahumu.','Syukur satu menit|1|1|I|Sebutkan satu hal yang kamu syukuri.','Podcast santai|20|1|I|Pilih topik ringan sambil beristirahat.','Belajar hal kecil baru|15|2|I|Pelajari satu kata atau satu fakta baru.','Meditasi napas|5|1|I|Duduk tenang dan hitung napas sampai sepuluh.','Timer layar|60|2|I|Atur timer lalu istirahat dari layar.','Merapikan galeri ponsel|15|2|I|Hapus foto yang tidak perlu satu album.','Menyusun jadwal minggu depan|15|2|I|Tulis jadwal realistis dengan ruang istirahat.','Berjalan di sekitar rumah|20|1|O|Rasakan langkah kakimu satu per satu.'],
Creative:['Scrapbook mini|40|2|I|Tempel gambar, tiket, atau tulisan favorit.','Puisi pendek|10|1|I|Tulis empat baris tentang perasaanmu.','Kerajinan tangan sederhana|30|2|I|Pilih bahan yang ada di rumah.','Menata bunga|15|1|I|Susun bunga atau daun dalam botol bersih.','Vision board|30|2|I|Kumpulkan gambar tentang mimpimu.','Bermain warna di kertas|15|1|I|Pakai cat air atau pensil warna.','Cerita pendek|20|2|I|Mulai dengan satu kalimat pembuka.','Memotret hal indah|20|1|O|Foto tiga hal yang menarik matamu.','Merangkai hiasan|30|2|I|Susun manik atau tali sederhana.','Mendekorasi buku catatan|20|1|I|Tambahkan stiker atau gambar kecil.','Membuat kartu ucapan|20|1|I|Tulis ucapan tulus untuk seseorang.'],
Social:['Video call dengan sahabat|20|1|I|Ceritakan satu hal seru minggu ini.','Pesan terima kasih|5|1|I|Pilih satu orang dan ucapkan terima kasih.','Menyapa tetangga|5|2|O|Senyum dan sapa dengan ramah.','Makan bersama keluarga|40|1|I|Nikmati makan tanpa layar.','Kegiatan komunitas|60|2|O|Pilih kegiatan yang sesuai minatmu.','Menelepon orang tua|15|1|I|Tanyakan kabar dan ceritakan harimu.','Jalan sore bersama teman|30|1|O|Pilih tempat yang dekat dan tenang.','Merencanakan ngobrol santai|10|1|I|Tentukan waktu ketemu teman minggu ini.','Bermain game bersama|30|1|I|Pilih permainan ringan yang menyenangkan.','Mengatakan perasaan dengan jujur|10|3|I|Pakai kalimat: Aku merasa... saat...','Membantu hal kecil|15|1|O|Bantu tanpa mengharap balasan.'],
Cozy:['Membuat sudut baca|20|1|I|Siapkan bantal, selimut, dan lampu hangat.','Kaus kaki hangat|1|1|I|Hangatkan kakimu lalu rebahan.','Lampu temaram|2|1|I|Redupkan lampu agar suasana tenang.','Cokelat panas|10|1|I|Seduh perlahan dan nikmati aromanya.','Menonton ulang serial favorit|45|1|I|Pilih episode yang menghangatkan hati.','Playlist suasana hujan|10|1|I|Kumpulkan lagu lembut untuk malam.','Membaca ulang buku favorit|30|1|I|Pilih bab yang paling kamu suka.','Memeluk boneka atau bantal|5|1|I|Peluk sambil menarik napas pelan.','Memanggang camilan sederhana|40|2|I|Pilih resep mudah dengan bahan seadanya.','Piyama bersih|5|1|I|Ganti baju nyaman sebelum rebahan.','Teh sambil menatap jendela|10|1|I|Perhatikan cahaya atau hujan di luar.'],
Period:['Menyiapkan emergency kit|10|1|I|Siapkan pembalut, tisu, dan celana cadangan.','Berendam kaki air hangat|15|1|I|Gunakan air hangat yang nyaman, bukan terlalu panas.','Berbaring miring|15|1|I|Coba miring dengan lutut ditekuk.','Makan makanan bergizi|20|1|I|Pilih sayur, protein, dan sumber zat besi.','Child pose perlahan|10|1|I|Gerakan pelan, berhenti jika tidak nyaman.','Mencatat siklus di tracker|5|1|I|Catat tanggal dan gejala hari ini.','Membatalkan satu agenda|5|1|I|Beri tubuhmu ruang jika perlu.','Menghangatkan punggung|15|1|I|Tempel kompres hangat di pinggang.','Minuman hangat tanpa kafein|10|1|I|Pilih teh herbal atau air hangat.','Mengganti pembalut tepat waktu|3|1|I|Jaga kebersihan dan kenyamanan.','Memeriksa kondisi tubuh|5|1|I|Jika keluhan berat atau tak biasa, hubungi tenaga kesehatan.']};
Object.keys(SCX).forEach(k=>SC[k].push(...SCX[k]));scr();
/* Quiz 27 */
QZ2.push(['Ketika sedang sedih, kamu paling nyaman...','Meringkuk dengan selimut','Menangis bersama orang yang kamu percaya','Menuangkannya dalam tulisan atau gambar','Duduk diam dan mengatur napas'],
['Ketika motivasi turun, kamu...','Memutar musik semangat','Menyusun rencana dan menjalankannya sendiri','Istirahat dulu agar pulih','Membayangkan mimpi yang ingin dicapai'],
['Ketika ada masalah kecil, kamu...','Menghadapinya dengan lembut dan sabar','Menganggapnya tantangan','Memikirkannya berulang-ulang','Meminta pendapat teman'],
['Apa yang kamu lakukan sebelum tidur?','Membaca atau menonton hal hangat','Mengirim pesan sayang ke orang dekat','Membuat catatan atau sketsa','Meditasi atau napas pelan'],
['Hari yang melelahkan kamu akhiri dengan...','Bersenandung atau menari','Mengevaluasi hari dan menyiapkan besok','Mandi hangat lalu tidur cepat','Melamun dengan lagu favorit'],
['Hal yang kamu lakukan saat gugup?','Mengelus tangan sendiri dan menenangkan diri','Melakukan sesuatu yang baru','Memikirkan skenario terburuk','Mencari teman untuk diajak bicara'],
['Suasana rumah idealmu?','Hangat dan penuh bantal','Dipenuhi foto dan kenangan','Dipenuhi karya dan warna','Rapi, sunyi, dan harum lembut'],
['Tipe temanmu?','Ceria dan suka bercanda','Setia tapi tidak menempel','Pendengar yang tenang','Penuh imajinasi'],
['Rencana akhir pekan?','Santai tanpa tekanan','Menjelajah tempat baru','Menimbang-nimbang pilihan','Janjian dengan banyak teman'],
['Liburan impianmu?','Penginapan nyaman tanpa jadwal','Bertemu keluarga atau sahabat','Mengunjungi museum atau galeri','Tempat sunyi di alam'],
['Kebahagiaan bagimu adalah...','Tertawa bersama','Mencapai tujuan sendiri','Tenang dan pulih','Mewujudkan impian'],
['Cara kamu menutup hari?','Berterima kasih pada diri sendiri','Merencanakan petualangan berikutnya','Memutar ulang kejadian hari ini','Mengobrol dengan seseorang']);
qz={i:-1,s:Array(12).fill(0)};qzr();
/* Emoji 75 soal */
const EMX={easy:['🍔|Burger','🐶|Anjing','🍎|Apel','☀️|Matahari','🌙|Bulan','⚽|Sepak bola','🚲|Sepeda','🍌|Pisang','🐟|Ikan','🏠|Rumah','📱|Ponsel','🎹|Piano'],
normal:['🎬🍿|Menonton film','🍳🥚|Memasak','🏊‍♀️💦|Berenang','🚴‍♀️💨|Bersepeda','🌋🔥|Gunung berapi','⛷️🏔️|Bermain ski','🎨🖌️|Melukis','🐝🍯|Madu','🌈☔|Pelangi','🎤🎶|Karaoke','📷🌄|Fotografi','🛫🧳|Bandara','🧴🧼|Mencuci tangan','🕯️🛁|Mandi santai','🦄✨|Unicorn','🐼🎋|Panda','🏰👑|Istana'],
hard:['🧞‍♂️🪔|Aladdin','🐠🔍|Finding Nemo','🤖🌱|WALL-E','🐀👨‍🍳|Ratatouille','🧸🍯|Winnie the Pooh','🏴‍☠️🦜|Bajak laut','🎢😱|Roller coaster','💡🧠|Ide cemerlang','💔😢|Patah hati','🥇🏅|Juara','🌅|Senja','🌌🔭|Mengamati bintang','🦸‍♀️💪|Pahlawan super','🎭🎬|Teater','🧗‍♀️⛰️|Mendaki gunung','🕵️‍♀️🔎|Detektif','🧑‍🚀🚀|Astronot','🪄🐇|Sulap','🏰🐉|Dongeng naga','🍵🧘‍♀️|Meditasi','📖🌙|Dongeng pengantar tidur','🧩🤔|Teka-teki']};
Object.keys(EMX).forEach(l=>EM[l].push(...EMX[l]));
game('emoji','Tebak arti emoji: film, makanan, hewan, aktivitas, benda, perasaan, tempat, dan ungkapan. 8 soal acak dari 20 (Easy), 25 (Normal), dan 30 (Hard) soal.',{'Tebak Emoji':{lv:L3,d:'Easy 20 · Normal 25 · Hard 30',pool:lv=>{const it=EM[lv].map(s=>s.split('|'));return it.map(x=>({q:`<span style="font-size:2.6rem">${x[0]}</span>`,o:shuf([x[1],...shuf(it.filter(y=>y[1]!==x[1])).slice(0,3).map(y=>y[1])]),a:x[1],e:x[2]||`Gabungan emoji ini menggambarkan: ${x[1]}.`}))}}});
/* English tambahan */
const ENX={Vocabulary:{easy:['Apa arti “red”?|Merah;Biru;Kuning|Red = merah.|red','Apa bahasa Inggris “air”?|Water;Fire;Milk|Air = water.|water'],normal:['Sinonim dari “small” adalah...|Little;Huge;Tall|Small dan little sama-sama berarti kecil.|little','Lawan kata dari “hot” adalah...|Cold;Warm;Spicy|Hot = panas, lawannya cold = dingin.|cold'],hard:['Apa arti “gentle”?|Lembut;Kasar;Cepat|Gentle = lembut.|gentle','She spoke in a ___ voice to calm the baby.|soft;loud;angry|Soft cocok untuk menenangkan bayi.|soft']},
Grammar:{easy:['He ___ a book.|has;have;having|Dengan he gunakan has.','You ___ my friend.|are;is;am|You memakai are.'],normal:['She ___ TV last night.|watched;watches;watch|Last night = lampau, jadi watched.','I ___ not like coffee.|do;does;is|Dengan I gunakan do not.'],hard:['If I ___ rich, I would travel the world.|were;am;will be|Pengandaian memakai if + were.','The books ___ on the table.|are;is;am|Books berbentuk jamak, jadi are.']},
Sentence:{easy:['Pilih kalimat yang benar.|They are students.;They is students.;They am students.|They memakai are.','Pilih kalimat yang benar.|I have a cat.;I has a cat.;I having a cat.|Dengan I gunakan have.'],normal:['Pilih kalimat yang benar.|She goes to school.;She go to school.;She going to school.|Dengan she kata kerja memakai s/es.','Susun: likes / she / music|She likes music.;Likes she music.;Music she likes?|Pola: subjek + kata kerja + objek.'],hard:['Pilih kalimat yang benar.|I have been waiting for two hours.;I am wait for two hours.;I waiting for two hours.|Present perfect continuous: have been + V-ing.','Temukan kalimat yang SALAH.|She can sings well.;She can sing well.;They can sing well.|Setelah can gunakan kata kerja dasar: can sing.']},
Spelling:{easy:['Pilih ejaan yang benar.|Mother;Mohter;Mothar|Ejaan benar: mother.','Pilih ejaan yang benar.|School;Scool;Shool|Ejaan benar: school.'],normal:['Pilih ejaan yang benar.|Different;Diferent;Diffrent|Ejaan benar: different.','Pilih ejaan yang benar.|Library;Libary;Liberry|Ejaan benar: library.'],hard:['Pilih ejaan yang benar.|Conscience;Consience;Conscions|Ejaan benar: conscience.','Pilih ejaan yang benar.|Occasion;Ocasion;Occassion|Ejaan benar: occasion.']},
Riddles:{easy:['I am a fruit, I am yellow and monkeys like me. What am I?|Banana;Apple;Grape|Pisang (banana) berwarna kuning.','I fly in the sky, I have wings, and I carry people. What am I?|Airplane;Kite;Cloud|Pesawat (airplane) terbang membawa orang.'],normal:['I have a mouth but never eat. I have a bed but never sleep. What am I?|River;Cave;Road|Sungai punya mulut dan dasar (bed).','What goes up when rain comes down?|Umbrella;Cloud;Wind|Payung naik saat hujan turun.'],hard:['What can travel around the world while staying in a corner?|Stamp;Map;Bird|Prangko tetap di pojok surat tetapi berkeliling dunia.','What has a neck but no head?|Bottle;Pencil;Cloud|Botol punya leher tetapi tidak punya kepala.']}};
Object.keys(ENX).forEach(c=>L3.forEach(l=>EN[c][l].push(...ENX[c][l])));
Object.keys(EN).forEach(k=>{enCats[k].n=5;enCats[k].d='5 soal per tingkat'});
game('english','Belajar bahasa Inggris sambil bermain. Pilih jenis permainan dan tingkat kesulitan.',enCats,()=>` · Koleksi kata: ${S.vc.length?S.vc.join(', '):'belum ada'}`);
/* My Little Space */
S.my=S.my||{};MN.selfcare.push(['myspace','🧺','My Little Space','Gratitude, playlist, goals, kenangan']);
const MYL=[['gr','🙏 Gratitude List','Aku bersyukur untuk...'],['fv','💖 My Favorite Things','Hal favoritku...'],['pl','🎵 Personal Playlist','Judul lagu atau artis favoritmu'],['gl','🎯 My Personal Goals','Tujuanku...',1],['mm','📸 Happy Memories','Kenangan indah yang ingin kusimpan...'],['ac','🏆 Little Achievements','Pencapaian kecilku...'],['bt','🌙 Bedtime Reminder']];
let myt='gr';
function myr(){const el=$('#my');
  const tabs=`<div class="tabs">${MYL.map(m=>`<button data-t="${m[0]}" class="${myt===m[0]?'on':''}">${m[1]}</button>`).join('')}</div>`,m=MYL.find(x=>x[0]===myt);
  if(myt==='bt'){const b=S.my.bt||{t:'22:00',on:0};el.innerHTML=tabs+`<p class="note">Pengingat muncul saat halaman ini sedang terbuka. Tidur cukup membantu suasana hati dan tubuhmu.</p><label>Jam bersiap tidur<input type="time" id="btT" value="${b.t}"></label><label class="chk"><input type="checkbox" id="btO" ${b.on?'checked':''}><span>Aktifkan pengingat</span></label><p class="mini">${b.on?'Pengingat aktif pukul '+b.t+' 🌙':'Pengingat belum aktif.'}</p>`;return}
  const l=S.my[myt]=S.my[myt]||[];
  el.innerHTML=tabs+`<div class="row"><input type="text" id="myI" maxlength="120" placeholder="${m[2]}" style="flex:1;min-width:200px"><button class="btn" data-a="add">Tambah</button></div><p class="mini">${l.length} catatan tersimpan di perangkat ini.</p>${l.length?l.map((x,i)=>`<div class="ent"><div>${m[3]?`<label class="chk"><input type="checkbox" data-i="${i}" ${x.k?'checked':''}><span>${esc(x.t)}</span></label>`:esc(x.t)}<br><small class="mini">${longDate(x.d)}</small></div><button data-a="del" data-i="${i}" aria-label="Hapus">🗑️</button></div>`).join(''):'<p class="mini">Belum ada isi. Mulai dari satu hal kecil ♡</p>'}`}
$('#my').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.t)myt=d.t;
  else if(d.a==='add'){const v=$('#myI').value.trim();if(!v){toast('Tulis dulu ya 🌷');return}S.my[myt].unshift({t:v,d:today(),k:0});mark();save();toast('Tersimpan 💗')}
  else if(d.a==='del'){S.my[myt].splice(+d.i,1);save()}
  myr()};
$('#my').onchange=e=>{const t=e.target;
  if(t.id==='btT'||t.id==='btO'){S.my.bt={t:$('#btT').value||'22:00',on:$('#btO').checked?1:0,n:''};save();myr()}
  else if(t.dataset.i!==undefined){S.my[myt][+t.dataset.i].k=t.checked?1:0;if(t.checked){mark();toast('Tujuan tercapai! 🎉')}save()}};
function btCheck(){const b=S.my.bt;if(!b||!b.on)return;const n=new Date(),hm=pad(n.getHours())+':'+pad(n.getMinutes());if(hm===b.t&&b.n!==today()){b.n=today();save();toast('Waktunya bersiap tidur 🌙 Kamu sudah berusaha hari ini.')}}
setInterval(btCheck,20000);myr();
go('home');
