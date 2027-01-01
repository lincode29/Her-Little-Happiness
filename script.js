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
try{Object.assign(S,JSON.parse(localStorage.getItem(K))||{})}catch(e){/* data rusak: simpan salinan aslinya sebelum ada penyimpanan baru */try{if(localStorage.getItem(K+'_cadangan')===null)localStorage.setItem(K+'_cadangan',localStorage.getItem(K))}catch(x){}}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const mark=()=>{S.acts[today()]=1};
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),2300)}

/* ---------- Data konten ---------- */
/* ===== Teks Pesan & Quotes ===== */
const kata=s=>Object.fromEntries(s.trim().split('\n').map(l=>{const[k,...v]=l.split('|');return[k,v]}));
const GEN=kata(`
Bad Mood|Lagi kesal juga tidak apa-apa. Tidak perlu pura-pura ramah dulu.|Kalau semuanya terasa menyebalkan, mungkin kamu cuma butuh makan dan diam sebentar.|Suasana hatimu sedang jelek, bukan dirimu.|Balas nanti saja kalau sekarang takut salah bicara.
Period Support|Kalau perutmu sakit, rebahan bukan berarti malas.|Hari ini kerjakan yang perlu saja. Sisanya bisa menunggu.|Ambil yang hangat dan cari posisi paling nyaman, ya.|Sakit yang sampai mengganggu aktivitas layak diperiksakan, jangan cuma ditahan.
Self-Love|Cara kamu bicara pada diri sendiri juga bisa menyakitkan. Pelankan sedikit, ya.|Kamu boleh menyukai dirimu walau masih ingin banyak berubah.|Makan tepat waktu juga cara sederhana menyayangi diri.|Tidak semua ajakan harus kamu iyakan.
Happy Thoughts|Masih ada lagu enak yang belum pernah kamu dengar.|Suatu hari nanti kamu akan tertawa lagi sampai susah berhenti.|Makanan kesukaanmu masih ada, dan itu kabar baik.|Orang yang akan jadi teman baikmu mungkin belum kamu temui.
Sweet Affirmations|Aku tidak harus hebat setiap hari.|Aku boleh bilang belum sanggup.|Aku sedang belajar, jadi wajar kalau belum lancar.|Perasaanku penting, meskipun orang lain belum paham.
Motivasi|Buka bukunya dulu. Urusan selesai dipikir nanti.|Sedikit hari ini tetap lebih dekat daripada kemarin.|Tidak perlu menunggu semangat. Coba lima menit saja.|Kalau caranya belum berhasil, bukan berarti tujuanmu harus dibuang.
Overthinking|Belum dibalas tidak selalu berarti ada yang salah.|Yang kamu bayangkan belum tentu terjadi.|Tulis saja dulu, biar tidak berputar terus di kepala.|Sebagian jawaban baru muncul setelah kamu tidur.
Emotional Support|Ceritanya boleh berantakan. Tidak harus runtut.|Kamu tidak berlebihan hanya karena ini terasa berat.|Kalau belum bisa cerita, diam dulu juga tidak apa-apa.|Minta ditemani itu hal yang wajar.
Hari Kesepian|Mungkin ada yang juga ingin menyapamu, tapi sama-sama ragu.|Sepi di tengah orang ramai itu nyata. Kamu tidak aneh.|Coba kirim satu pesan pendek. Tidak perlu alasan khusus.|Temani dirimu hari ini dengan sesuatu yang kamu suka.
Tired Girl|Capekmu tidak perlu dibuktikan supaya boleh istirahat.|Cuci muka, ganti baju, lalu berhenti dulu.|Kamu sudah banyak berpikir hari ini. Wajar kalau habis tenaga.|Tidur lebih awal bukan kekalahan.
Confidence|Suaramu boleh gemetar. Yang penting tersampaikan.|Orang lain tidak memperhatikan kesalahanmu selama yang kamu kira.|Bertanya tidak membuatmu terlihat bodoh.|Kamu boleh mencoba sebelum merasa siap.
Gentle Reminders|Sudah minum belum?|Turunkan bahumu. Dari tadi mungkin tegang.|Kamu boleh berubah pikiran.|Tidak semua hal perlu selesai malam ini.
Funny Happiness|Kalau hari ini kacau, setidaknya nanti jadi bahan cerita.|Lupa mau ambil apa? Selamat, kamu manusia asli.|Rebahan lima menit memang sering berubah jadi satu jam.|Camilan tidak menyelesaikan masalah, tapi lumayan menemani.
Morning Motivation|Selamat pagi. Pelan-pelan saja bangunnya.|Kemarin yang berat tidak harus kamu bawa seharian.|Pilih satu hal yang ingin selesai hari ini.|Semoga ada kabar baik yang datang tanpa kamu duga.
Night Reminders|Terima kasih sudah menjalani hari ini.|Yang belum selesai, titipkan dulu ke besok.|Letakkan ponselnya sebentar. Matamu juga capek.|Selamat tidur. Kamu tidak harus memikirkan semuanya sekarang.
Alasan Tersenyum|Ada orang yang senang setiap namamu muncul di ponselnya.|Kamu pernah membuat seseorang tertawa, mungkin lebih sering dari yang kamu ingat.|Hal yang dulu kamu takutkan, sebagian sudah kamu lewati.|Sore yang adem juga boleh dinikmati.
Hari Sulit|Hari ini cukup dilewati dulu, tidak perlu dimenangkan.|Menangis tidak menghapus usahamu.|Ambil satu jam ke depan saja. Jangan seluruh minggu sekaligus.|Kalau terlalu berat, cari orang yang kamu percaya. Jangan dipikul sendirian.
Saat Sedih|Tidak perlu buru-buru baik-baik saja.|Sedih bukan berarti kamu kurang bersyukur.|Aku harap ada yang bisa duduk di sampingmu hari ini.|Kalau air matanya keluar, biarkan saja.
Saat Menstruasi|Tidak apa-apa kalau hari ini geraknya lebih lambat.|Siapkan pembalut cadangan, biar pikiranmu lebih tenang.|Bilang saja kalau kamu butuh bantuan.|Semoga nyerinya cepat reda.
Saat PMS|Kalau tiba-tiba ingin menangis, mungkin siklusmu ikut berpengaruh.|Perasaanmu tetap nyata, meski hormon ikut campur.|Tunda dulu keputusan besar kalau hati sedang naik turun.|Bersabarlah pada dirimu beberapa hari ini.
Saat Kesepian|Rasa sepi ini bukan ukuran seberapa kamu disayang.|Duduk di tempat ramai kadang sudah cukup membantu.|Ingat satu teman lama. Mungkin kabarmu ditunggu.|Kamu boleh bilang, "Aku lagi ingin ngobrol."
Saat Merasa Tidak Cukup Baik|Kamu melihat semua kekuranganmu dari dekat, sementara orang lain hanya kamu lihat bagusnya.|Nilai yang rendah tidak menilai seluruh dirimu.|Kamu tidak harus jadi yang terbaik agar layak ada.|Bandingkan dengan dirimu yang dulu. Ada yang sudah berubah.
Saat Ingin Memulai Kembali|Tidak perlu menunggu hari Senin.|Mengulang bukan berarti mulai dari nol. Kamu sudah punya pengalaman.|Maafkan yang kemarin, lalu coba lagi.|Mulai dari yang paling kecil dulu.
Saat Bahagia|Senang rasanya kalau hari ini kamu bisa tersenyum.|Nikmati saja. Tidak perlu curiga apa yang akan terjadi setelahnya.|Simpan cerita ini untuk dibaca di hari yang berat.|Bagikan kabar baikmu pada orang yang ikut senang.
`);
const JAR2=kata(`
Little Reminders|Isi botol minummu, ya.|Jangan sampai lupa makan karena sibuk.|Kamu boleh berhenti sebentar tanpa izin siapa pun.|Cek jendela. Langit hari ini seperti apa?
Reasons to Smile|Ada bagian hari ini yang ternyata tidak seburuk dugaanmu.|Bantal yang nyaman masih menunggumu.|Seseorang pernah mengingatmu saat melihat hal kesukaanmu.|Kamu masih bisa penasaran pada hal baru.
Self-Love|Aku harap kamu sebaik itu juga pada dirimu.|Simpan sedikit tenaga untuk dirimu sendiri.|Tidak apa-apa mendahulukan kesehatanmu.|Badanmu sudah menemanimu sejauh ini. Jangan terlalu sering dicela.
Hari Sulit|Aku tidak akan menyuruhmu ceria. Duduk saja dulu.|Napas satu-satu. Itu sudah cukup untuk sekarang.|Hari ini berat, dan kamu boleh mengakuinya.|Kalau butuh bantuan, mintalah. Kamu tidak merepotkan hanya karena itu.
Hal yang Patut Dirayakan|Kamu bangun meski rasanya malas. Itu dihitung.|Tugas yang lama ditunda akhirnya dimulai? Boleh senang.|Kamu berani menolak dengan sopan.|Kamu tidak membalas kasar saat bisa saja melakukannya.
Saat Sedih|Surat kecil ini tidak minta kamu kuat.|Peluk bantalmu. Tidak ada yang menganggapnya kekanak-kanakan.|Minum dulu setelah menangis.|Semoga besok dadamu terasa lebih lega.
Saat Lelah|Sudah, sini istirahat.|Tidak semua pesan harus dibalas sekarang.|Kamu bukan mesin, jadi wajar butuh jeda.|Pejamkan mata dua menit saja.
Kamu Berharga|Hadirmu tidak harus berguna terus untuk berarti.|Kamu bukan beban hanya karena sedang butuh bantuan.|Ada caramu yang tidak bisa ditiru orang lain.|Kamu layak diperlakukan dengan baik.
Saat Bahagia|Ingat wajahmu hari ini. Cerah sekali rasanya.|Foto satu hal yang membuatmu senang.|Rayakan, sekecil apa pun alasannya.|Semoga senangnya betah agak lama.
Saat Tidak Bersemangat|Mandi dulu. Kadang setelah itu terasa sedikit beda.|Kerjakan versi paling gampangnya saja.|Hari yang datar juga bagian dari hidup.|Tidak apa-apa kalau hari ini tidak seproduktif rencana.
Saat Cemas|Kamu sedang di sini, belum di kejadian yang kamu takutkan.|Sebutkan tiga benda di sekitarmu.|Hembuskan napas lebih panjang daripada saat menariknya.|Pegang yang bisa kamu lakukan hari ini saja.
Saat Ingin Dihargai|Aku tahu rasanya ingin mendengar "terima kasih". Ini untukmu.|Usaha yang tidak dilihat orang tetap kamu lakukan. Itu tidak mudah.|Kamu boleh menceritakan apa yang sudah kamu kerjakan.|Tidak dipuji bukan berarti tidak berarti.
Saat Memulai Hari|Sarapan dulu, urusan lain menyusul.|Semoga jalanmu lancar hari ini.|Kamu tidak harus langsung ceria pagi-pagi.|Satu per satu, ya.
`);
const CMP2=kata(`
Sweet Compliments|Kamu mau mendengarkan tanpa buru-buru memotong. Itu menyenangkan.|Caramu mengingat hal kecil tentang orang lain sungguh manis.|Kamu tetap bilang terima kasih untuk bantuan sederhana.|Orang bisa merasa nyaman jadi dirinya di dekatmu.
Beautiful Soul|Kamu peduli, bahkan saat tidak ada yang melihat.|Kamu bisa ikut senang atas keberhasilan orang lain.|Mau minta maaf duluan itu tanda hatimu besar.|Lembutmu bukan sesuatu yang perlu disembunyikan.
Stronger Than You Think|Kamu pernah mencoba lagi setelah kecewa.|Kamu berani mengaku saat tidak sanggup.|Ada masa sulit yang kamu jalani sambil tetap mengurus kewajiban.|Kamu mau belajar dari hal yang membuatmu malu.
Messages for Bad Days|Hari burukmu tidak membatalkan semua hal baik tentangmu.|Kamu sudah menahan diri hari ini. Itu butuh tenaga.|Masih mau membaca ini berarti kamu sedang berusaha menjaga diri.|Tidak bisa maksimal hari ini tidak membuatmu mengecewakan.
Little Love Notes|Aku senang kamu mampir.|Semoga ada yang menanyakan kabarmu dengan sungguh-sungguh.|Kamu layak dapat pelukan yang lama.|Jaga dirimu baik-baik, ya.
Saat Menstruasi|Kamu hebat sudah tahu kapan harus memperlambat diri.|Menjalani kelas atau kerja sambil nyeri itu tidak gampang.|Kamu memperhatikan tanda dari tubuhmu. Itu bagus.|Memilih istirahat hari ini adalah keputusan yang baik.
Saat PMS|Kamu mencoba memahami perasaanmu, bukan cuma memarahinya.|Kamu berusaha tidak melukai orang lain saat hatimu sensitif.|Bilang "aku butuh waktu" itu dewasa.|Kamu tidak jadi orang buruk hanya karena sedang mudah tersinggung.
Untukmu yang Hebat|Usahamu belajar pelan-pelan itu patut dibanggakan.|Kamu menyelesaikan hal yang dulu kamu kira tidak bisa.|Kamu tetap datang meski sempat ragu.|Kamu makin paham apa yang baik untukmu.
Saat Bahagia|Ceritamu pasti seru kalau wajahmu secerah ini.|Kamu pantas menikmati hasil usahamu.|Senangmu tidak perlu dikecilkan.|Caramu berbagi kabar baik bikin orang ikut senang.
Saat Ingin Percaya Diri|Pendapatmu layak didengar.|Kamu sudah menyiapkan diri. Percayai itu sedikit.|Berani mencoba hal baru sudah keren.|Tidak perlu mirip siapa pun agar menarik untuk dikenal.
Saat Bad Day|Kamu tetap berusaha sopan di hari yang menyebalkan.|Berhenti sebelum makin kesal itu pilihan pintar.|Kamu tidak pura-pura semuanya baik. Itu jujur.|Sampai di ujung hari ini sudah layak diapresiasi.
Untuk Sahabat|Salin ini: "Makasih sudah mau dengar ceritaku."|Salin ini: "Aku bangga lihat kamu berusaha."|Salin ini: "Kalau butuh ditemani, kabari aku."|Salin ini: "Aku tadi ingat kamu. Apa kabar?"
Untuk Dirimu Sendiri|Makasih, aku, sudah mau mencoba.|Aku bangga tidak menyerah belajar.|Maaf sudah terlalu keras pada diriku.|Aku mau menjaga diriku lebih baik, pelan-pelan.
`);
const QT=kata(`
Self-Love|Menghargai diri dimulai dari berhenti menghina diri.|Kamu boleh menjaga jarak dari yang terus menyakitimu.|Diri yang belum rapi pun layak dirawat.|Kata "tidak" kadang adalah bentuk sayang pada diri.
Healing|Pulih bukan berarti tidak pernah teringat lagi.|Ada luka yang butuh waktu, bukan penjelasan.|Kambuh sedihnya tidak berarti kamu kembali ke awal.|Meminta bantuan bisa jadi bagian dari pulih.
Happiness|Bahagia tidak harus ramai.|Hari biasa sering kita rindukan setelah lewat.|Senang kecil tidak perlu menunggu masalah besar selesai.|Cukup itu juga rasa yang menyenangkan.
Confidence|Berani sering datang setelah mencoba, bukan sebelumnya.|Kamu tidak harus paling pintar untuk boleh bicara.|Perjalanan orang lain tidak membuat jalanmu terlambat.|Penolakan bukan putusan tentang seluruh dirimu.
Growth|Yang hari ini sulit, dulu mungkin belum berani kamu coba.|Bertumbuh sering baru terasa saat menengok ke belakang.|Tidak semua orang harus selesai di usia yang sama.|Mengubah pendapat setelah belajar itu wajar.
Rest and Relaxation|Istirahat tidak perlu menunggu tumbang.|Waktu kosong bukan waktu yang sia-sia.|Tubuh yang dijaga hari ini akan menemanimu lebih lama.|Kadang yang paling perlu dilakukan adalah tidur.
Difficult Days|Tidak semua hari bisa dipahami saat masih dijalani.|Bertahan tidak selalu terlihat gagah.|Kamu boleh sedih dan tetap berharap.|Hari yang berat lebih ringan kalau tidak dipikul sendiri.
Being Yourself|Tidak semua orang harus menyukaimu.|Capek juga kalau terus jadi orang yang bukan dirimu.|Kamu boleh suka hal yang dianggap biasa.|Teman yang tepat tidak menuntutmu selalu seru.
Menstruasi & PMS|Mendengarkan tubuh bukan berarti manja.|Haid bukan hal yang perlu membuatmu malu.|Nyeri berat bukan sesuatu yang wajib ditahan.|Mengenali siklus membantu kita lebih siap.
Mulai Kembali|Berhenti kemarin tidak melarangmu lanjut hari ini.|Awal kedua biasanya membawa bekal lebih banyak.|Ganti cara bukan berarti menyerah.|Yang tertunda masih bisa dimulai.
Kesepian|Punya banyak kenalan tidak selalu berarti merasa ditemani.|Kedekatan sering dimulai dari sapaan yang canggung.|Sendiri dan kesepian tidak selalu sama.|Wajar ingin ada yang benar-benar mendengar.
Saat Bahagia|Nikmati hari baik tanpa sibuk menunggu akhirnya.|Tawa bersama teman sering jadi ingatan paling lama.|Bersyukur tidak harus lewat kata besar.|Kabar baik terasa hangat saat dibagi.
Persahabatan|Teman baik tidak harus bertemu setiap hari.|Mau mendengar sering lebih berarti daripada memberi nasihat.|Teman yang tulus berani jujur tanpa merendahkan.|Hubungan dijaga oleh dua orang, bukan satu.
Keberanian|Berani dan takut bisa hadir bersamaan.|Mengaku salah juga butuh nyali.|Kesempatan tidak selalu datang saat kita merasa siap.|Gagal setelah mencoba masih memberi pelajaran.
Rasa Syukur|Bersyukur tidak melarangmu merasa lelah.|Orang yang menunggumu pulang adalah hal besar.|Waktu bersama keluarga tidak bisa disimpan untuk nanti.|Ada kemudahan hari ini yang dulu cuma kamu doakan.
Ketenangan|Tidak semua omongan perlu dibalas.|Ada hal yang lebih ringan setelah kita berhenti memaksa.|Kamu tidak bisa mengatur semua orang, dan itu bukan tugasmu.|Menerima keadaan bukan berarti setuju dengannya.
`);
const KD=kata(`
Self-Love|Tulis satu hal yang kamu suka dari sifatmu.|Kalau hari ini sempat, lakukan sesuatu hanya karena kamu menikmatinya.|Kesalahan kemarin tidak perlu jadi nama panggilanmu.|Kamu boleh meminta diperlakukan dengan sopan.
Happiness|Dengarkan satu lagu sampai habis tanpa melakukan hal lain.|Ceritakan hal lucu hari ini pada seseorang.|Pakai barang kesukaanmu, tidak perlu menunggu acara khusus.|Coba ingat jajanan masa kecil yang dulu bikin senang.
Motivation|Siapkan alatnya dulu. Itu sudah permulaan.|Pecah tugas besar jadi satu langkah yang bisa dikerjakan sekarang.|Selesai dengan sederhana sering lebih baik daripada tidak mulai.|Ingat lagi kenapa dulu kamu menginginkannya.
Comfort|Pakai baju yang paling nyaman kalau bisa.|Tidak perlu punya jawaban malam ini.|Buat minuman hangat, lalu minum tanpa terburu-buru.|Kalau butuh menangis, carilah tempat yang membuatmu merasa aman.
Confidence|Ucapkan satu pendapatmu hari ini, walau singkat.|Saat dipuji, coba jawab "terima kasih" saja.|Kamu boleh belum tahu dan tetap percaya bisa belajar.|Ingat satu hal sulit yang pernah berhasil kamu lakukan.
Healing|Tidak harus memaafkan hari ini.|Kurangi melihat hal yang membuat lukamu terbuka lagi.|Catat apa yang membuatmu sedikit lebih tenang.|Kalau lukanya terus mengganggu, bicara dengan tenaga profesional bisa membantu.
Friendship|Tanyakan kabar teman yang lama tidak muncul.|Dengarkan ceritanya sampai selesai.|Ingat hal yang ia khawatirkan, lalu tanyakan perkembangannya.|Kalau ada salah paham, coba bertanya sebelum menebak.
Gratitude|Ucapkan terima kasih pada orang yang sering membantu di rumah.|Ingat satu guru yang pernah sabar padamu.|Tulis satu hal kecil yang berjalan lancar hari ini.|Hargai dirimu yang dulu tidak menyerah belajar.
Gentle Reminder|Orang lain juga sering hanya menampilkan bagian baiknya.|Kamu boleh menjawab, "Aku pikirkan dulu."|Waktu dengan orang tersayang layak disisihkan.|Tidak semua kesempatan harus diambil sekaligus.
Positive Energy|Buang satu sampah yang ada di dekatmu.|Beri satu pujian yang benar-benar kamu maksud.|Buka jendela dan biarkan udaranya berganti.|Bantu satu hal kecil kalau tenagamu cukup.
Period Care Reminder|Ganti pembalut secara teratur, ya.|Catat hari pertama haidmu agar polanya mudah dikenali.|Kompres hangat boleh dicoba kalau perut terasa nyeri.|Kalau darah sangat banyak atau nyeri tidak biasa, periksakan diri.
Rest & Relax|Regangkan leher dan tanganmu perlahan.|Coba jauhkan notifikasi selama sepuluh menit.|Rebahan tanpa merasa bersalah juga boleh.|Tentukan jam berhenti untuk tugas hari ini.
You Are Enough|Kamu tetap berharga di hari yang tidak menghasilkan apa-apa.|Tidak punya pencapaian baru minggu ini bukan masalah.|Kamu tidak perlu membayar rasa sayang dengan selalu menurut.|Dirimu lebih dari angka, nilai, atau jabatan.
Little Happiness|Cium aroma yang kamu suka, misalnya sabun atau kopi.|Perhatikan warna langit sore ini.|Rapikan satu sudut kecil supaya enak dilihat.|Nikmati suapan pertama makananmu.
Daily Encouragement|Semoga urusan yang kamu khawatirkan berjalan lebih mudah.|Kalau belum berhasil, kamu boleh istirahat dulu sebelum mencoba lagi.|Lakukan semampumu. Kemampuan tiap hari bisa berbeda.|Jangan lupa melihat sejauh mana kamu sudah berjalan.
`);
const SUR=['Kejutan: kamu boleh jajan yang kecil hari ini kalau memang pas.','Kupon: sepuluh menit tanpa merasa bersalah.','Misi rahasia: kirim stiker lucu ke temanmu.','Kejutan: putar lagu favoritmu dan nyanyikan sumbang-sumbang.','Hadiahmu: izin untuk tidur lebih awal.','Misi kecil: cari sesuatu berwarna kuning, lalu senyum ke dirimu.','Kupon: satu kali menolak ajakan tanpa alasan panjang.','Kejutan: buka foto lama yang bikin kamu tertawa.','Ada titipan: terima kasih sudah jadi orang baik.','Misi: minum air sambil bergaya seperti di iklan.','Kupon: berhenti membandingkan diri, berlaku sehari.','Hadiah kecil: regangkan badan dan menguap sepuasnya.'];
const tambah=(o,s)=>Object.entries(kata(s)).forEach(([k,v])=>o[k].push(...v));
tambah(GEN,`
Bad Mood|Tidak perlu cari tahu sebabnya sekarang.|Jalan sebentar saja, siapa tahu kepalamu agak dingin.|Kesal hari ini tidak harus jadi kesal besok.
Period Support|Kalau bisa, pakai celana yang longgar hari ini.|Badanmu minta pelan, tidak apa-apa dituruti.|Simpan camilan kesukaanmu di dekatmu.
Self-Love|Kamu tidak harus menunggu sukses untuk memperlakukan diri dengan baik.|Maafkan dirimu yang waktu itu belum tahu.|Beli atau buat sesuatu kecil untukmu, kalau memang sempat.
Happy Thoughts|Akan ada pagi ketika bebanmu sudah tidak seberat ini.|Masih banyak tempat yang bisa kamu lihat pertama kali.|Seekor kucing lucu bisa muncul kapan saja.
Sweet Affirmations|Aku boleh istirahat sebelum benar-benar habis.|Aku tidak perlu disukai semua orang.|Aku mau adil pada diriku sendiri.
Motivasi|Jelek dulu tidak apa-apa, nanti bisa diperbaiki.|Matikan notifikasi, kerjakan sebentar, lalu lihat hasilnya.|Kamu boleh mulai terlambat daripada tidak sama sekali.
Overthinking|Orang itu mungkin sudah lupa kejadian yang terus kamu ulang.|Tanyakan langsung kalau bisa. Menebak itu melelahkan.|Kamu boleh berhenti memikirkannya untuk malam ini.
Emotional Support|Aku tidak akan bilang masalahmu sepele.|Bingung dengan perasaan sendiri itu bisa terjadi.|Cari satu orang yang bisa mendengar tanpa menghakimi.
Hari Kesepian|Tidak diajak sekali bukan berarti tidak diinginkan.|Nyalakan lagu atau siaran supaya kamarmu tidak terlalu sunyi.|Ikut kegiatan kecil, siapa tahu ada teman baru.
Tired Girl|Cucian itu tidak akan marah kalau menunggu.|Lelah pikiran juga butuh istirahat.|Kamu boleh bilang, "Besok saja, ya."
Confidence|Salah ucap bisa diulang.|Duduk di depan sesekali juga boleh dicoba.|Kamu tidak perlu mengecilkan diri agar orang lain nyaman.
Gentle Reminders|Makanmu jangan cuma camilan.|Kamu tidak wajib tahu semua berita hari ini.|Simpan pekerjaanmu sebelum ponsel atau laptop mati.
Funny Happiness|Niatnya cuma cek jam, tahu-tahu sudah nonton dua belas video.|Kalau salah panggil orang, pura-pura peregangan saja.|Tumpukan baju di kursi itu sudah seperti anggota keluarga.
Morning Motivation|Tidak perlu sempurna untuk disebut pagi yang baik.|Buka jendela dulu sebelum buka ponsel.|Semoga tenagamu cukup untuk hari ini.
Night Reminders|Yang tadi salah, cukup dipelajari besok.|Semoga tidak ada mimpi yang bikin capek.|Pasang alarm, lalu biarkan dirimu tidur.
Alasan Tersenyum|Masih ada kue yang belum kamu coba.|Kamu punya cerita lucu yang cuma kamu yang tahu.|Ada hari libur yang sedang menuju ke arahmu.
Hari Sulit|Turunkan target hari ini tanpa merasa bersalah.|Kamu boleh tidak tahu harus bagaimana.|Makan sedikit dulu, masalahnya dipikir setelahnya.
Saat Sedih|Tulis semuanya, tidak perlu rapi.|Ada kehilangan yang memang lama terasa.|Kamu boleh sedih dan tetap tertawa sesekali.
Saat Menstruasi|Cek jadwalmu, mungkin ada yang bisa digeser.|Jangan lupa minum walau sedang malas bergerak.|Tidak enak badan itu nyata, bukan dibuat-buat.
Saat PMS|Hal kecil terasa besar hari ini? Ambil jeda dulu.|Jelaskan pada orang dekatmu kalau kamu butuh tenang.|Catat suasana hatimu, mungkin ada pola yang bisa dikenali.
Saat Kesepian|Sapa orang rumah walau cuma sebentar.|Teman juga bisa sibuk tanpa berhenti peduli.|Kamu tidak memalukan karena ingin ditemani.
Saat Merasa Tidak Cukup Baik|Satu kegagalan tidak menghapus hal yang kamu bisa.|Tidak semua kritik harus kamu telan.|Yang belum kamu kuasai masih bisa dipelajari.
Saat Ingin Memulai Kembali|Bereskan meja sebagai tanda mulai.|Tidak perlu mengumumkan apa pun. Mulai saja.|Kalau berhenti lagi, kamu boleh kembali lagi.
Saat Bahagia|Senang, ya? Aku ikut senang.|Ingat siapa saja yang membantu sampai hari ini terjadi.|Tertawalah sepuasnya.
`);
tambah(JAR2,`
Little Reminders|Jemuran sudah diangkat?|Isi daya ponselmu sebelum pergi.|Periksa lagi tugas yang paling dekat tenggatnya.
Reasons to Smile|Masih ada episode atau bab yang menunggumu.|Besok kamu boleh coba menu baru.|Ada orang yang mengingat caramu tertawa.
Self-Love|Jangan pakai kata kasar untuk menyebut dirimu.|Kamu pantas istirahat tanpa harus sakit dulu.|Pilih yang membuatmu tenang, bukan hanya yang membuat orang senang.
Hari Sulit|Cukup lakukan yang paling penting.|Tidak apa-apa pulang lebih cepat kalau memang bisa.|Semoga ada yang bersikap lembut padamu hari ini.
Hal yang Patut Dirayakan|Kamu makan dengan baik hari ini. Bagus.|Kamu berhasil menyimpan uang jajan sedikit.|Kamu akhirnya berani bertanya.
Saat Sedih|Tidak ada jadwal untuk selesai bersedih.|Kamu tidak salah karena masih rindu.|Selimutan dulu, ya.
Saat Lelah|Tutup laptopnya sebentar.|Hari ini tidak perlu tambah janji baru.|Capek setelah berusaha itu wajar.
Kamu Berharga|Kamu bukan sekadar nilai di kertas.|Ditolak tidak membuat hargamu turun.|Kebutuhanmu juga penting.
Saat Bahagia|Ajak seseorang ikut menikmatinya.|Tulis tanggal hari ini. Layak diingat.|Lompat kecil juga boleh.
Saat Tidak Bersemangat|Buka tirai, biar kamarmu terang.|Pasang lagu, lalu rapikan satu benda.|Semangat tidak harus penuh untuk bisa bergerak.
Saat Cemas|Longgarkan rahang dan tanganmu.|Tidak semua kemungkinan buruk perlu disiapkan sekarang.|Kalau cemasnya sering mengganggu, psikolog bisa membantu.
Saat Ingin Dihargai|Coba sampaikan pelan bahwa kamu ingin didengar.|Kamu boleh berharap diperlakukan lebih baik.|Kerjamu nyata walau tidak ada tepuk tangan.
Saat Memulai Hari|Cek tasmu sebelum berangkat.|Sisakan waktu supaya tidak terburu-buru.|Semoga kamu bertemu orang yang ramah.
`);
tambah(CMP2,`
Sweet Compliments|Caramu minta izin dengan sopan itu menyenangkan.|Kamu bisa menyimpan cerita yang dipercayakan padamu.|Kamu memberi semangat tanpa membuat orang merasa kecil.
Beautiful Soul|Kamu tidak ikut menertawakan orang yang sedang malu.|Kamu memikirkan perasaan orang sebelum bicara.|Kebaikanmu tidak menunggu dibalas.
Stronger Than You Think|Kamu berani memulai obrolan yang sulit.|Kamu tahu kapan perlu meminta bantuan.|Kamu pernah kecewa, tetapi masih mau berbuat baik.
Messages for Bad Days|Hari ini tidak enak, dan itu bukan seluruh ceritamu.|Kamu tidak harus menghibur orang lain dulu.|Sudah mencoba sebisanya juga patut dihargai.
Little Love Notes|Semoga makanmu enak hari ini.|Kalau belum ada yang bilang: kerja bagus.|Pulang dengan selamat, ya.
Saat Menstruasi|Kamu jujur soal batas tenagamu.|Kamu merawat diri tanpa banyak mengeluh, tapi mengeluh juga boleh.|Kamu sudah menyiapkan kebutuhanmu dengan baik.
Saat PMS|Kamu mau berhenti sejenak sebelum bereaksi.|Kamu berani mengakui suasana hatimu.|Kamu belajar mengenali dirimu, dan itu bagus.
Untukmu yang Hebat|Kamu tetap belajar walau hasilnya belum langsung terlihat.|Kamu memperbaiki kesalahan, bukan menyembunyikannya.|Kamu bisa membagi waktu lebih baik daripada dulu.
Saat Bahagia|Kamu ikut merayakan dirimu sendiri. Bagus sekali.|Semangatmu enak diajak ngobrol.|Kamu tahu cara menikmati hal sederhana.
Saat Ingin Percaya Diri|Kamu boleh bangga pada hal yang kamu pelajari sendiri.|Pertanyaanmu mungkin mewakili orang yang diam.|Kamu sudah lebih berani daripada saat pertama mencoba.
Saat Bad Day|Kamu masih memperhatikan orang lain saat harimu berat.|Menunda balasan saat emosi itu bijak.|Kamu memberi dirimu kesempatan untuk tenang.
Untuk Sahabat|Salin ini: "Kamu tidak harus cerita sekarang, aku tunggu."|Salin ini: "Maaf ya, kemarin aku kurang peka."|Salin ini: "Senang punya teman seperti kamu."
Untuk Dirimu Sendiri|Aku boleh salah dan tetap belajar.|Makasih sudah berani pada hari itu.|Aku tidak mau lagi meremehkan usahaku.
`);
tambah(QT,`
Self-Love|Cara orang memperlakukanmu tidak selalu menggambarkan nilaimu.|Merawat diri sering terlihat biasa saja.|Kamu akan bersama dirimu seumur hidup. Berbaik-baiklah.
Healing|Maju pelan masih bisa disebut pulih.|Memaafkan tidak selalu berarti kembali dekat.|Tidak semua luka terlihat dari luar.
Happiness|Senang tidak perlu dipamerkan agar nyata.|Yang sederhana sering paling dirindukan.|Orang boleh bahagia dengan cara yang berbeda.
Confidence|Ragu tidak berarti tidak mampu.|Diam bukan selalu tanda tidak percaya diri.|Kemampuan tumbuh dari latihan yang sering membosankan.
Growth|Belajar kadang dimulai dengan mengaku belum paham.|Kebiasaan kecil diam-diam membentuk kita.|Dewasa juga soal tahu kapan meminta maaf.
Rest and Relaxation|Jeda membantu kita kembali dengan kepala lebih jernih.|Sibuk tidak selalu sama dengan maju.|Tidak semua hobi harus menghasilkan uang.
Difficult Days|Boleh saja berharap tanpa tahu caranya nanti.|Masalah besar lebih mudah dihadapi satu bagian demi satu.|Hari sulit tidak menghapus hari baik yang pernah ada.
Being Yourself|Berbeda pendapat bisa dilakukan dengan tetap sopan.|Kamu tidak perlu ikut semua yang sedang ramai.|Jujur pada diri sendiri kadang butuh waktu.
Menstruasi & PMS|Tiap tubuh bisa punya pengalaman yang berbeda.|Bertanya soal haid tidak perlu malu.|Perasaan tetap layak didengar, apa pun pemicunya.
Mulai Kembali|Jeda panjang tidak menghapus semua yang pernah dipelajari.|Tidak apa-apa mengubah rencana.|Langkah pertama boleh sangat kecil.
Kesepian|Mendengarkan juga cara menemani.|Teman baru kadang datang dari kegiatan lama.|Mengaku kesepian butuh kejujuran.
Saat Bahagia|Momen baik tidak harus direkam untuk berharga.|Senang bersama sering lebih lama diingat.|Terima hari baikmu tanpa merasa berutang.
Persahabatan|Jarak bisa jauh tanpa membuat peduli berkurang.|Sahabat boleh berbeda pendapat.|Menepati janji kecil membangun rasa percaya.
Keberanian|Menolak ikut-ikutan juga berani.|Mencoba lagi tidak harus dengan suara lantang.|Meminta tolong sering lebih sulit daripada terlihat.
Rasa Syukur|Orang baik di sekitar kita jangan dianggap biasa.|Kesehatan sering terasa berharga saat terganggu.|Syukur bisa hadir bersama keinginan untuk lebih baik.
Ketenangan|Tidak tahu akhirnya bukan berarti akhirnya buruk.|Diam sebentar bisa mencegah penyesalan.|Kamu boleh menjauh dari keributan.
`);
tambah(KD,`
Self-Love|Ganti satu ejekan untuk dirimu dengan kalimat yang lebih adil.|Sisihkan waktu sebentar untuk hobimu.|Dengarkan saat badanmu minta berhenti.
Happiness|Lihat lagi foto yang membuatmu tertawa.|Nikmati minumanmu tanpa sambil membuka ponsel.|Ajak seseorang berbagi camilan.
Motivation|Pasang pengingat untuk mulai, bukan hanya untuk selesai.|Coba kerjakan sepuluh menit, lalu putuskan lagi.|Coret yang sudah selesai. Lumayan puas, lho.
Comfort|Rapikan tempat yang akan kamu pakai beristirahat.|Putar suara yang membuatmu tenang.|Minta pelukan pada orang yang kamu percaya kalau mau.
Confidence|Berdiri senyaman mungkin, lalu angkat pandanganmu.|Siapkan satu pertanyaan sebelum pertemuan.|Terima bahwa gugup boleh ikut datang.
Healing|Beri dirimu waktu sebelum membuka kenangan lama.|Lakukan rutinitas kecil yang membuatmu merasa stabil.|Ceritakan sedikit saja kalau belum sanggup semuanya.
Friendship|Ucapkan selamat atas kabar baik temanmu.|Kembalikan barang yang pernah kamu pinjam.|Hargai kalau temanmu sedang butuh waktu sendiri.
Gratitude|Pikirkan satu orang yang membuat harimu lebih mudah.|Rawat satu barang yang sudah lama menemanimu.|Bilang pada keluargamu kalau masakannya enak.
Gentle Reminder|Cadangkan file pentingmu.|Janji pada diri sendiri juga boleh ditepati.|Istirahatkan matamu dari layar.
Positive Energy|Sapa orang yang biasa kamu lewati.|Kembalikan satu barang ke tempatnya.|Dukung karya temanmu dengan komentar yang tulus.
Period Care Reminder|Bawa cadangan saat jadwal haid sudah dekat.|Cuci tangan sebelum dan sesudah mengganti pembalut.|Bicarakan dengan tenaga kesehatan kalau siklusmu berubah jauh.
Rest & Relax|Redupkan lampu menjelang tidur.|Tarik napas pelan sambil melemaskan bahu.|Sisakan sedikit waktu tanpa rencana.
You Are Enough|Kamu boleh ada tanpa harus terus membuktikan diri.|Belum punya pasangan tidak mengurangi nilaimu.|Jalanmu tetap sah walau tidak sama dengan temanmu.
Little Happiness|Dengarkan suara hujan kalau sedang turun.|Pilih pulpen atau warna yang kamu suka.|Siram tanaman dan lihat daunnya sebentar.
Daily Encouragement|Semoga yang kamu kerjakan menemukan jalannya.|Hari ini tidak harus lebih hebat dari kemarin.|Kalau berhasil sedikit, akui saja. Itu kemajuan.
`);
const AFF=['Aku sudah cukup.','Aku pantas diperlakukan dengan baik.','Aku boleh beristirahat.','Aku bertumbuh dengan caraku sendiri.','Hari yang buruk tidak membuat seluruh hidupku buruk.','Aku pantas disayangi dan dihargai.','Jangan terlalu keras pada diri sendiri.','Apa yang kamu rasakan itu penting.','Kamu tidak harus sempurna untuk disayangi.','Kamu juga pantas merasa senang.'];
const CHEER=['Kamu juga pantas merasa senang.','Pelan-pelan saja, tidak perlu buru-buru.','Jangan terlalu keras pada dirimu, ya.','Kamu tidak harus sempurna untuk disayangi.','Apa yang kamu rasakan itu penting.'];
tambah(GEN,`
Bad Mood|Boleh menyendiri dulu, asal tidak melukai diri atau orang lain.|Kamu tidak harus menikmati hari ini.|Coba basuh muka. Lumayan untuk mulai ulang.|Hal yang mengganggumu boleh kamu tulis lalu tinggalkan.
Period Support|Tidur miring mungkin terasa lebih nyaman.|Tidak apa-apa melewatkan acara kalau badan tidak kuat.|Pakai pakaian dalam yang bersih dan nyaman, ya.|Semoga malam ini kamu bisa tidur nyenyak.
Self-Love|Kamu boleh bangga tanpa harus menunggu orang lain setuju.|Jangan jadikan komentar jahat sebagai suara di kepalamu.|Tubuhmu bukan bahan untuk terus dibandingkan.|Luangkan waktu untuk hal yang membuatmu merasa jadi diri sendiri.
Happy Thoughts|Mungkin film favoritmu berikutnya belum dirilis.|Ada obrolan seru yang belum terjadi.|Kamu masih bisa menemukan hobi yang bikin lupa waktu.|Nanti akan ada hari libur dengan cuaca yang pas.
Sweet Affirmations|Aku boleh punya pilihan sendiri.|Aku tidak perlu menjelaskan semuanya.|Aku masih layak disayang saat sedang sulit.|Aku bisa mencoba lagi ketika siap.
Motivasi|Kerjakan untuk dirimu yang besok ingin lebih tenang.|Yang penting hari ini kamu tahu langkah berikutnya.|Tidak apa-apa pelan kalau kamu memang sedang belajar.|Rasa malas tidak harus menang seharian.
Overthinking|Nada pesan sering sulit ditebak. Jangan langsung menyimpulkan.|Kamu sudah memilih dengan pengetahuan yang kamu punya saat itu.|Pisahkan yang bisa diubah dari yang tidak.|Cemas soal besok tidak harus menghabiskan malam ini.
Emotional Support|Perasaan campur aduk itu boleh.|Kamu berhak didengar sampai selesai.|Tidak perlu membandingkan lukamu dengan milik orang lain.|Kalau mulai terasa terlalu berat, psikolog bisa jadi tempat bercerita.
Hari Kesepian|Masak atau beli makanan yang enak untuk menemani harimu.|Balas cerita teman bisa jadi awal obrolan.|Perpustakaan atau taman bisa jadi tempat ganti suasana.|Semoga segera ada teman yang pas untukmu.
Tired Girl|Lepas dulu ikat rambut dan bebanmu.|Semua orang punya batas tenaga.|Minta bantuan membagi tugas kalau bisa.|Libur sebentar dari menjadi serba bisa.
Confidence|Coba jelaskan pelan, tidak ada yang mengejarmu.|Kamu boleh mengambil tempat di ruangan itu.|Gugup berarti ini penting buatmu.
Gentle Reminders|Balas pesan orang tua kalau sempat.|Tidak semua ajakan harus dijawab saat itu juga.|Cek lagi sebelum mengirim saat sedang marah.
Funny Happiness|Alarm kelima memang punya kekuatan khusus.|Diet dari drama: kurangi scroll komentar.|Kalau lupa kata sandi, kamu tidak sendirian di klub ini.
Morning Motivation|Sarapan sederhana juga sudah bagus.|Ucapkan selamat pagi pada dirimu.|Mulai dari merapikan selimut.
Night Reminders|Cuci muka sebelum ketiduran, ya.|Siapkan baju besok supaya pagimu ringan.|Kamu boleh menutup hari tanpa menyelesaikan semuanya.
Alasan Tersenyum|Lagu lama favoritmu masih bisa diputar kapan saja.|Kasur bersih rasanya menyenangkan.|Kamu pernah membantu orang tanpa kamu sadari.
Hari Sulit|Tidak apa-apa minta waktu tambahan.|Satu urusan selesai sudah mengurangi beban.|Jangan memutuskan menyerah saat sedang paling lelah.
Saat Sedih|Tidak harus ada kata-kata untuk ditemani.|Boleh membatalkan rencana demi menenangkan diri.|Semoga kesedihanmu pelan-pelan berkurang.
Saat Menstruasi|Simpan kantong kecil berisi perlengkapan haid.|Gerakan ringan boleh, kalau badanmu nyaman.|Tidak perlu memaksa olahraga berat hari ini.
Saat PMS|Ingin camilan itu wajar, nikmati secukupnya.|Kurangi dulu hal yang memancing emosi.|Tidur cukup bisa membantu harimu.
Saat Kesepian|Cerita ke jurnal dulu juga boleh.|Ada orang baru yang mungkin cocok denganmu.|Coba tawarkan waktu untuk bertemu.
Saat Merasa Tidak Cukup Baik|Kamu tidak perlu unggul di semua hal.|Terima hal baik yang orang katakan tentangmu.|Hari ini belajar, besok mungkin lebih paham.
Saat Ingin Memulai Kembali|Pilih waktu yang masuk akal untukmu.|Buang rencana yang memang tidak cocok.|Bawa pelajarannya, tinggalkan rasa malunya.
Saat Bahagia|Jangan lupa bilang terima kasih pada dirimu.|Semoga tawamu tidak cepat habis.|Ini momenmu, hadir sepenuhnya.
`);
tambah(JAR2,`
Little Reminders|Kunci pintu sebelum tidur.|Bawa payung kalau langit mendung.|Potong kuku kalau sudah panjang.|Ganti sarung bantal, biar nyaman.|Catat janji sebelum lupa.|Kembalikan barang pinjaman.|Cuci botol minummu.|Cek uang sebelum jajan.|Istirahatkan telinga dari earphone.|Buang struk lama di tasmu.|Sapa orang di rumah.|Jangan menunda ke toilet.
Reasons to Smile|Aroma masakan rumah itu menenangkan.|Ada paket atau kabar yang mungkin kamu tunggu.|Handuk bersih terasa enak.|Teman lama bisa tiba-tiba menyapa.|Kamu bisa memutar adegan favoritmu lagi.|Akhir pekan selalu datang lagi.|Ada resep yang menunggu dicoba.|Foto masa kecilmu mungkin lucu sekali.|Hujan cocok untuk minuman hangat.|Bayi tertawa sering menular.|Masih ada cerita yang belum kamu dengar.|Kamu punya lagu untuk dinyanyikan di kamar.
Self-Love|Pakai kalimat lembut saat menegur diri.|Kamu boleh memilih lingkaran yang membuatmu aman.|Rawat gigimu, bahkan saat sedang malas.|Jangan menahan lapar demi terlihat sibuk.|Hargai batasmu seperti menghargai batas orang lain.|Kamu tidak harus selalu tersedia.|Dirimu yang pendiam juga menyenangkan.|Berikan pujian pada usahamu.|Kamu boleh punya mimpi yang sederhana.|Lepaskan standar yang mustahil.|Simpan hal baik tentang dirimu.|Periksakan diri kalau ada keluhan yang menetap.
Hari Sulit|Aku harap bebanmu segera berkurang.|Satu jam yang tenang juga berharga.|Cerita sedikit kalau dada terasa penuh.|Tidak perlu terlihat kuat di sini.|Hari ini boleh makan yang praktis.|Cari tempat duduk yang tenang.|Kamu boleh menunda urusan yang tidak mendesak.|Jangan hukum diri karena lambat.|Ada yang bisa membantu kalau diberi tahu.|Pelan saja menjawabnya.|Kamu tidak wajib tersenyum.|Surat ini menemanimu sebentar.
Hal yang Patut Dirayakan|Kamu mencuci baju yang sudah menumpuk.|Kamu tidur tepat waktu.|Kamu berani mencoba makanan baru.|Kamu menyelesaikan satu halaman.|Kamu datang walau gugup.|Kamu memaafkan kesalahan kecilmu.|Kamu merapikan meja.|Kamu mengingat minum.|Kamu jujur saat belum paham.|Kamu menahan belanja yang tidak perlu.|Kamu menepati janji.|Kamu meluangkan waktu untuk keluarga.
Saat Sedih|Tidak apa-apa masih teringat.|Semoga ada bahu untuk bersandar.|Lagu sedih boleh, tapi jangan lupa istirahat.|Matamu bengkak? Kompres sebentar.|Kamu boleh kecewa.|Cari udara segar kalau sanggup.|Tidak semua sedih butuh nasihat.|Simpan surat ini untuk malam yang sunyi.|Hewan peliharaan bisa jadi teman diam.|Kamu tidak cengeng.|Makanlah sedikit, ya.|Besok tidak harus langsung pulih.
Saat Lelah|Kakimu juga perlu diluruskan.|Cukup untuk hari ini.|Jangan begadang demi mengejar semuanya.|Biarkan kamarmu berantakan sebentar.|Tolak satu tambahan kalau tenagamu habis.|Mandi air hangat kalau nyaman.|Duduk tanpa melakukan apa-apa.|Matamu boleh libur dari layar.|Kamu sudah berusaha cukup lama.|Lanjutkan setelah tidur.|Minta tolong ambilkan hal kecil juga boleh.|Semoga bangunmu lebih segar.
Kamu Berharga|Pendapatmu boleh berbeda.|Kamu tidak perlu jadi lucu untuk diterima.|Waktumu juga berharga.|Kamu layak dihormati.|Pernah salah tidak membuatmu buruk selamanya.|Kamu tidak harus kaya untuk berarti.|Penampilan hanya bagian kecil darimu.|Caramu bertahan punya cerita sendiri.|Ada tempat yang akan menerimamu.|Kamu bukan pilihan cadangan untuk dirimu.|Tangismu tidak mengurangi nilaimu.|Kamu boleh mengharapkan ketulusan.
Saat Bahagia|Bernyanyilah kalau ingin.|Traktir diri kalau memang cukup.|Telepon orang yang ingin kamu kabari.|Pakai baju favoritmu.|Tulis lagu yang menemani hari ini.|Jangan menahan senyum.|Ucap syukur dengan caramu.|Simpan tiket atau catatan kenangannya.|Peluk orang yang ikut membantumu.|Nikmati hasil kerjamu.|Ceritakan detail lucunya.|Semoga besok juga ramah.
Saat Tidak Bersemangat|Ganti posisi dudukmu.|Makan sesuatu lalu lihat lagi nanti.|Selesaikan tugas dua menit.|Jalan sampai depan rumah.|Kerjakan sambil ditemani teman.|Siapkan alatnya saja dulu.|Tidak perlu memarahi diri.|Pilih satu, abaikan sisanya sebentar.|Cari alasan kecil untuk bangun.|Kalau berlangsung lama, ceritakan pada tenaga profesional.|Hadiahi diri setelah selesai sedikit.|Besok boleh dicoba lagi.
Saat Cemas|Rasakan kakimu menyentuh lantai.|Pegang benda dan perhatikan teksturnya.|Hitung mundur dari dua puluh.|Minum air pelan-pelan.|Kurangi mencari jawaban berulang di internet.|Tanya fakta pada orang yang tahu.|Tulis rencana kecil kalau membantu.|Kamu tidak harus yakin sekarang.|Cari ruang yang lebih tenang.|Ajak seseorang menemanimu.|Gugup bisa naik lalu turun.|Sesak berat atau nyeri dada perlu segera diperiksa.
Saat Ingin Dihargai|Terima kasih sudah membantu.|Usahamu pantas disebut.|Kamu boleh meminta pembagian tugas yang adil.|Catat pencapaianmu sendiri.|Aku harap kamu didengar.|Tidak harus selalu mengalah.|Katakan kebutuhanmu dengan jelas.|Hargai juga hal yang berhasil kamu jaga.|Orang lain mungkin lupa berterima kasih, bukan berarti bantuanmu sia-sia.|Kamu berhak atas batas yang sehat.|Idemu layak dipertimbangkan.|Kerja di balik layar tetap kerja.
Saat Memulai Hari|Regangkan badan sebelum berdiri.|Ingat bawa kartu atau dompetmu.|Semoga kendaraanmu aman.|Cek cuaca sebelum keluar.|Siapkan bekal kalau sempat.|Sapa dengan senyum kalau mau.|Kerjakan yang penting dulu.|Jangan lewatkan minum.|Kalau pagimu kacau, mulai lagi siang nanti.|Semoga ada kemudahan.|Berangkat dengan hati-hati.|Kamu boleh berharap baik hari ini.|Sebelum pergi, lihat lagi daftar kecilmu.|Pakai sepatu yang nyaman.|Sisipkan jeda di jadwalmu.
`);
tambah(CMP2,`
Sweet Compliments|Kamu ramah tanpa dibuat-buat.|Kamu ingat mengucapkan tolong.|Pilihan katamu bisa menenangkan.|Kamu menghargai waktu orang.|Kamu mau berbagi ilmu.|Kamu tidak pelit memberi pujian.|Kamu teliti pada hal kecil.|Kamu bisa diajak bicara dengan nyaman.|Kamu tahu cara menyemangati.|Kamu mau antre dengan sabar.|Ceritamu punya warna sendiri.
Beautiful Soul|Kamu memberi ruang orang lain bicara.|Kamu tidak mudah menghakimi.|Kamu peka saat teman mendadak diam.|Kamu mau menolong sesuai kemampuan.|Kamu menjaga rahasia yang wajar dijaga.|Kamu lembut pada hewan.|Kamu tidak meremehkan cerita orang.|Kamu mau mengakui jasa orang lain.|Kamu berusaha adil.|Kamu menghormati perbedaan.|Kamu tahu pentingnya berterima kasih.
Stronger Than You Think|Kamu pernah berkata jujur walau takut.|Kamu mau keluar dari kebiasaan yang merugikan.|Kamu belajar menerima jawaban tidak.|Kamu tetap bertanya saat bingung.|Kamu berani memulai dari awal.|Kamu bisa minta jeda saat penuh.|Kamu mencoba setelah pernah ditertawakan.|Kamu mengurus diri di masa sibuk.|Kamu mampu mengubah cara yang salah.|Kamu berani membuat batas.|Kamu menjalani perubahan yang tidak kamu minta.
Messages for Bad Days|Satu kejadian tidak merangkum dirimu.|Kamu boleh kecewa pada hasilnya tanpa membenci diri.|Hari ini tidak harus produktif.|Tidak apa-apa salah saat lelah.|Kamu tetap pantas diperlakukan baik.|Orang lain marah bukan selalu salahmu.|Kamu boleh menjauh sebentar.|Masih ada kesempatan memperbaiki yang bisa diperbaiki.|Kamu tidak sendirian merasakan hari buruk.|Usahamu tetap ada.|Kamu boleh minta didoakan atau ditemani.
Little Love Notes|Hati-hati di jalan.|Jangan lupa makan, ya.|Semoga urusanmu dimudahkan.|Aku harap kamu tidur nyenyak.|Kabari orang yang menunggumu.|Semoga ada yang membuatmu tertawa.|Kamu boleh mampir lagi kapan saja.|Semoga hatimu terasa aman.|Pelan-pelan, aku tidak mengejarmu.|Semoga sehat selalu.|Simpan pesan ini kalau suka.
Saat Menstruasi|Kamu sabar menghadapi badan yang tidak nyaman.|Kamu berani bilang sedang butuh istirahat.|Kamu peduli pada kebersihanmu.|Kamu tahu memilih yang membuatmu nyaman.|Kamu memperhatikan siklusmu.|Kamu tetap menghargai dirimu di masa haid.|Kamu tidak membandingkan nyerimu.|Kamu mau memeriksakan keluhan.|Kamu bijak mengatur kegiatan.|Kamu membantu teman yang butuh pembalut.|Kamu memberi badanmu waktu.
Saat PMS|Kamu mencoba memberi nama pada rasamu.|Kamu mau minta maaf kalau terlanjur ketus.|Kamu memilih menenangkan diri.|Kamu memperhatikan kebutuhanmu.|Kamu jujur tanpa menyalahkan orang.|Kamu sadar saat perlu tidur.|Kamu mengurangi beban yang bisa ditunda.|Kamu belajar membaca polamu.|Kamu mau bercerita.|Kamu sabar pada diri.|Kamu tidak pura-pura kuat.
Untukmu yang Hebat|Kamu konsisten pada hal kecil.|Kamu bertanggung jawab atas pilihanmu.|Kamu mau menerima masukan.|Kamu menyelesaikan bagianmu.|Kamu mencari cara lain saat buntu.|Kamu berani mencoba tanpa jaminan.|Kamu makin sabar belajar.|Kamu bisa diandalkan, dan tetap boleh istirahat.|Kamu tidak berhenti penasaran.|Kamu menghargai proses orang lain.|Kamu mengerjakan sesuatu dengan hati.
Saat Bahagia|Senyummu datang dari hal yang berarti.|Kamu berhasil menikmati saat ini.|Kamu tidak lupa pada yang membantu.|Kamu boleh dirayakan.|Tawamu lepas, menyenangkan sekali.|Kamu pandai menemukan hal seru.|Kamu memberi dirimu kesempatan bersenang-senang.|Kebaikan yang kamu bagi itu manis.|Kamu tulus saat bersyukur.|Kamu berani menunjukkan antusiasmu.|Hari ini cocok untuk berbangga sedikit.
Saat Ingin Percaya Diri|Kamu punya pengalaman yang bisa dibagikan.|Kamu mampu menyusun pendapatmu.|Kamu boleh tampil apa adanya.|Kamu sudah mau berlatih.|Kamu bisa belajar dari yang canggung.|Kamu tidak harus paling menonjol.|Kamu jujur soal yang belum tahu.|Kamu berhak ikut mencoba.|Pilihanmu boleh berbeda.|Kamu makin mengenal kelebihanmu.|Kamu layak mendapat kesempatan.|Kamu boleh berkata, "Aku bisa coba."
Saat Bad Day|Kamu menahan kata yang bisa melukai.|Kamu tahu hari ini butuh pelan.|Kamu tetap menjaga kewajiban semampumu.|Kamu mencari cara aman menenangkan diri.|Kamu mau mengaku sedang kesal.|Kamu tidak menambah masalah dengan memaksa.|Kamu boleh bangga sudah bersabar.|Kamu memberi waktu sebelum memutuskan.|Kamu masih sempat berkata terima kasih.|Kamu memilih istirahat dengan bijak.|Kamu menerima bantuan dengan baik.|Kamu tidak kalah hanya karena hari buruk.
Untuk Sahabat|Salin ini: "Semoga harimu lancar."|Salin ini: "Aku dukung kamu."|Salin ini: "Sudah makan belum?"|Salin ini: "Kapan kita ngobrol lagi?"|Salin ini: "Kamu tidak merepotkan."|Salin ini: "Selamat, aku ikut senang!"|Salin ini: "Istirahat dulu, ya."|Salin ini: "Aku mau dengar kalau kamu siap."|Salin ini: "Makasih sudah sabar sama aku."|Salin ini: "Semangatnya pelan-pelan saja."|Salin ini: "Aku kangen cerita kita."|Salin ini: "Hati-hati pulangnya."
Untuk Dirimu Sendiri|Aku boleh senang atas kemajuanku.|Aku akan bicara lebih lembut pada diri.|Aku tidak harus jadi orang lain.|Aku boleh minta bantuan.|Makasih sudah merawat mimpiku.|Aku mau memberi diriku waktu.|Aku boleh melepaskan yang melelahkan.|Aku sedang berkembang.|Aku akan mengingat hal yang berhasil.|Aku layak merasa aman.|Aku boleh mengubah arah.|Aku mau jujur pada perasaanku.
`);
tambah(QT,`
Self-Love|Batas yang baik menjaga kita dan hubungan.|Menerima diri bukan berhenti berbenah.|Kita tidak perlu membenci diri untuk berubah.|Kebutuhanmu tidak kalah penting.|Harga diri tidak naik turun bersama pujian.|Jujur pada kemampuan juga bentuk merawat diri.|Waktu sendiri bisa mengisi tenaga.|Tubuh bukan proyek yang harus selalu diperbaiki.
Healing|Waktu membantu, tetapi dukungan juga penting.|Mengingat dengan lebih tenang adalah kemajuan.|Kita bisa pulih tanpa melupakan pelajarannya.|Tidak perlu memaksa cerita sebelum siap.|Rasa aman sering menjadi awal.|Penyesalan bisa diubah jadi kehati-hatian.|Pulih setiap orang punya waktunya.|Menjaga jarak bisa memberi ruang.
Happiness|Kebahagiaan bisa mampir di hari biasa.|Membandingkan sering mengurangi rasa cukup.|Memberi bisa membuat hati hangat.|Tidak sedih sama sekali bukan syarat bahagia.|Momen tenang juga menyenangkan.|Rumah bisa terasa lewat orang.|Tertawa pada diri sendiri boleh, tanpa merendahkan.|Menunggu sempurna bisa membuat kita melewatkan yang ada.
Confidence|Percaya diri tidak harus berisik.|Suara pelan tetap bisa punya isi.|Kita belajar berbicara dengan berbicara.|Kekurangan tidak membatalkan kemampuan.|Kesiapan penuh jarang datang.|Meminta penjelasan menunjukkan mau mengerti.|Keberhasilan orang tidak mengurangi peluangmu.|Kritik pada karya berbeda dari hinaan pada diri.
Growth|Perubahan yang bertahan sering dimulai kecil.|Salah memberi tahu bagian yang perlu dilatih.|Tidak semua kemajuan bisa diukur.|Kita boleh tumbuh melewati kebiasaan lama.|Masukan jujur bisa membuka mata.|Usia bukan satu-satunya ukuran dewasa.|Proses orang lain tidak selalu terlihat.|Mendengar bisa mengajarkan banyak hal.
Rest and Relaxation|Tidur bukan hadiah setelah semua selesai.|Kepala juga perlu ruang kosong.|Menolak tambahan kerja bisa menjaga kesehatan.|Libur tidak harus penuh rencana.|Tubuh sering memberi tanda sebelum kita mendengar.|Diam sebentar tidak merugikan siapa pun.|Tenaga punya batas.|Makan dengan tenang juga jeda.
Difficult Days|Tidak apa-apa belum menemukan hikmahnya.|Bantuan tidak menghapus kemandirian.|Kesedihan dan rasa syukur bisa datang bersama.|Kadang cukup menjaga diri tetap aman.|Keputusan baik sulit diambil saat sangat lelah.|Orang tepercaya bisa membantu melihat jalan.|Tidak semua kesulitan akibat kesalahan kita.|Satu hari tidak menentukan seluruh tahun.|Kita boleh berjalan tanpa melihat jauh.
Being Yourself|Diterima tidak seharusnya berarti kehilangan diri.|Selera sederhana tetap selera.|Pendiam bukan sesuatu yang harus disembuhkan.|Kita berubah, itu bagian dari hidup.|Menjadi tulus tidak berarti berkata kasar.|Tidak semua hal perlu dibagikan.|Pilihan hidup boleh punya alasan pribadi.|Kagum pada orang tidak perlu menirunya.|Nyaman sendiri memberi kita ruang memilih.
Menstruasi & PMS|Pengalaman haid orang lain bukan patokan mutlak.|Jeda saat tidak enak badan itu wajar.|Catatan siklus bisa membantu saat konsultasi.|Dukungan kecil berarti saat tubuh tidak nyaman.|Candaan tentang haid bisa melukai.|Perubahan yang mengganggu layak diperhatikan.|Kebersihan penting, rasa malu tidak perlu.|Empati lebih berguna daripada menyuruh tahan.|Tubuh layak dipahami, bukan disalahkan.
Mulai Kembali|Tidak semua awal terasa meyakinkan.|Kita boleh pulang ke kebiasaan baik.|Rencana lebih kecil bisa lebih tahan lama.|Kesalahan lama tidak wajib diulang.|Mulai lagi butuh kesabaran, bukan hukuman.|Yang dulu gagal bisa dicoba dengan bantuan.|Menunggu boleh, asal tahu apa yang ditunggu.|Arah baru tidak menghapus usaha lama.|Hari biasa juga bisa jadi awal.
Kesepian|Dikelilingi orang tidak sama dengan dipahami.|Hubungan dekat butuh waktu.|Sapaan sederhana bisa membuka pintu.|Tidak semua teman harus mengisi peran yang sama.|Menunggu diajak boleh diganti dengan mengajak.|Penolakan satu orang bukan jawaban semua orang.|Sendiri bisa dipakai mengenali kesukaan.|Komunitas kecil bisa terasa hangat.|Butuh orang lain itu manusiawi.
Saat Bahagia|Ingatan baik bisa menemani hari lain.|Gembira tidak perlu minta maaf.|Momen singkat tetap berarti.|Merayakan tidak harus mahal.|Senang atas diri sendiri tidak selalu sombong.|Orang tersayang membuat cerita terasa lengkap.|Yang sederhana bisa sangat membekas.|Syukur membantu kita memperhatikan.|Hadir penuh adalah cara menikmati waktu.
Persahabatan|Teman tidak perlu selalu setuju.|Kejujuran butuh cara yang baik.|Persahabatan tumbuh dari saling percaya.|Maaf berarti saat diikuti perubahan.|Teman boleh punya teman lain.|Kehadiran kecil sering diingat.|Saling memberi ruang menjaga kedekatan.|Teman baik tidak mempermalukanmu.|Dukungan bukan berarti membenarkan semuanya.
Keberanian|Berkata jujur bisa dimulai dengan pelan.|Berani juga berarti mau berhenti.|Tidak ikut mengejek adalah pilihan baik.|Rasa takut boleh didengar, lalu ditimbang.|Keputusan kecil juga butuh nyali.|Menghadapi akibat adalah bagian dari tanggung jawab.|Kita boleh mencoba dengan persiapan.|Meninggalkan yang menyakiti butuh kekuatan dan dukungan.|Bertanya lebih baik daripada terus menebak.
Rasa Syukur|Napas yang lega sering luput diperhatikan.|Terima kasih kecil bisa berarti besar.|Yang kita anggap biasa mungkin diusahakan seseorang.|Waktu yang lewat tidak bisa dibeli kembali.|Kesempatan belajar layak dihargai.|Syukur tidak perlu dibandingkan dengan derita orang.|Meja makan bersama bisa jadi kenangan.|Tubuh ini membantu banyak hal setiap hari.|Hargai orang selagi bisa menyapanya.
Ketenangan|Jawaban tidak harus diberikan saat itu juga.|Pendapat orang tidak selalu perlu dibawa pulang.|Melepaskan bisa dilakukan sedikit demi sedikit.|Batas yang jelas bisa mengurangi keributan.|Tenang bukan berarti tidak peduli.|Kita boleh berkata, "Aku belum tahu."|Menunda reaksi memberi ruang berpikir.|Tidak semua perdebatan perlu dimenangkan.|Hidup sederhana punya rasa lega sendiri.
`);
tambah(KD,`
Self-Love|Pilih pakaian yang membuatmu nyaman.|Catat tiga hal yang bisa kamu lakukan.|Kurangi akun yang membuatmu terus merasa kurang.|Ucapkan tidak dengan sopan kalau perlu.|Makanlah dengan tenang.|Rayakan satu kemajuanmu.|Jadwalkan pemeriksaan yang tertunda.|Tulis pesan baik untuk dirimu.|Tidur tanpa menyalahkan diri.
Happiness|Tonton satu video lucu, lalu lanjutkan harimu.|Menggambar saja walau tidak bagus.|Cicipi buah kesukaanmu.|Cari bentuk lucu di awan.|Menari di kamar kalau ingin.|Kirim foto lucu ke teman.|Tata meja dengan benda favorit.|Jalan sore bila aman.|Buat daftar lagu gembira.
Motivation|Buka berkas yang ingin kamu lanjutkan.|Tulis satu kalimat pertama.|Jauhkan satu gangguan.|Minta teman menemani belajar.|Tentukan waktu mulai.|Bereskan satu hal termudah.|Siapkan air di meja kerja.|Beri tanda pada tugas penting.|Istirahat setelah satu bagian selesai.
Comfort|Peluk benda yang lembut.|Kenakan kaus kaki kalau dingin.|Duduk di tempat favoritmu.|Baca ulang pesan yang menghangatkan.|Minum air pelan-pelan.|Rapikan bantalmu.|Buka jendela kalau udaranya enak.|Tulis keluh kesah tanpa menyuntingnya.|Matikan suara yang mengganggu bila bisa.
Confidence|Ajukan diri untuk tugas kecil.|Ceritakan satu hal yang kamu pahami.|Berlatih bicara di depan cermin.|Catat keberhasilan hari ini.|Pakai suaramu untuk meminta bantuan.|Coba aktivitas baru yang aman.|Jangan minta maaf hanya karena bertanya.|Pilih sendiri satu hal hari ini.|Tunjukkan karya pada orang yang kamu percaya.
Healing|Beri jeda dari topik yang memicu sedih.|Tulis surat yang tidak perlu dikirim.|Jaga jam makan.|Cari udara pagi.|Pilih satu teman untuk menemani.|Akui hari yang terasa mundur.|Kenali tempat yang membuatmu aman.|Buat sesuatu dengan tanganmu.|Tidur cukup sebisamu.|Cari jadwal konseling kalau butuh.
Friendship|Kirim ucapan semoga harinya baik.|Simpan teleponmu saat ia bercerita.|Ucapkan maaf kalau memang perlu.|Ajak belajar bersama.|Berikan ruang saat ia memintanya.|Jangan sebarkan ceritanya.|Puji usahanya.|Tanyakan bantuan apa yang ia butuhkan.|Hadir tepat waktu.|Ingatkan kenangan lucu kalian.
Gratitude|Berterima kasih pada pengantar paket.|Catat satu makanan enak minggu ini.|Hargai orang yang membersihkan sekitar.|Ceritakan jasa temanmu padanya.|Pakai hadiah yang pernah kamu terima.|Ingat satu kemudahan hari ini.|Bantu rumah sebagai tanda peduli.|Sapa orang tua atau wali dengan hangat.|Jaga barang yang kamu miliki.|Syukuri satu kemampuan tubuhmu.
Gentle Reminder|Baca ulang sebelum mengirim.|Jaga kata sandi tetap rahasia.|Siapkan keperluan penting lebih awal.|Akui kalau jadwalmu sudah penuh.|Tanyakan sebelum membagikan foto orang.|Periksa tanggal tenggat.|Simpan sedikit waktu untuk tidur.|Hati-hati pada kabar yang belum jelas.|Jangan memaksakan badan yang sakit.|Kamu boleh meminta penjelasan ulang.
Positive Energy|Ucapkan selamat pagi.|Tahan pintu untuk orang di belakangmu.|Bagikan info yang benar dan berguna.|Rapikan kursi setelah dipakai.|Matikan lampu yang tidak dipakai.|Ajak teman yang duduk sendiri.|Berikan giliran bicara.|Tulis komentar yang sopan.|Bawa tas belanja sendiri.|Ucapkan semoga lancar.
Period Care Reminder|Siapkan pakaian ganti kalau perlu.|Bungkus pembalut bekas sebelum dibuang.|Minum cukup sepanjang hari.|Pilih posisi istirahat yang nyaman.|Catat keluhan yang berulang.|Cuci pakaian dalam dengan bersih.|Jangan memakai satu pembalut terlalu lama.|Beri tahu orang dewasa atau teman bila butuh bantuan.|Simpan perlengkapan di tempat bersih.|Cari pertolongan jika sampai pingsan.
Rest & Relax|Pejamkan mata sebentar.|Dengarkan musik pelan.|Luruskan kaki.|Tunda layar sebelum tidur.|Rapikan kasur untuk nanti.|Duduk dekat angin sebentar.|Baca beberapa halaman santai.|Lepaskan aksesori yang membuat tidak nyaman.|Berhenti mengecek pekerjaan malam ini.|Bernapas tanpa terburu-buru.
You Are Enough|Tidak harus punya bakat besar.|Kamu boleh menikmati hidup yang tenang.|Likes sedikit tidak mengurangi artimu.|Kamu tidak perlu selalu menyenangkan orang.|Hasil ujian bukan seluruh dirimu.|Belum tahu cita-cita itu tidak apa-apa.|Kamu boleh membutuhkan orang lain.|Rumah atau barangmu bukan ukuran hatimu.|Tubuhmu tidak perlu mirip siapa pun.|Kamu layak dihargai saat sedang biasa saja.
Little Happiness|Rasakan hangatnya matahari pagi.|Lipat satu baju favorit.|Cari daun dengan bentuk unik.|Beri nama tanamanmu.|Pakai aroma yang lembut.|Nikmati udara setelah hujan.|Tempel catatan lucu di mejamu.|Coba tulis dengan warna lain.|Dengarkan cerita orang rumah.|Simpan satu foto hari ini.
Daily Encouragement|Semoga kepalamu terasa jernih.|Kerjakan yang bisa dijangkau.|Semoga jawabannya datang pada waktunya.|Tidak apa-apa meminta kesempatan lagi.|Hari ini boleh sederhana.|Semoga perjalananmu aman.|Pelan juga bisa membawa sampai.|Semoga usahamu mendapat hasil baik.|Kalau tersendat, ambil napas dan lihat lagi.|Simpan tenaga untuk hal yang penting.
`);
const HAPPY=Object.values(GEN).flat();
const JAR=Object.values(JAR2).flat();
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
['🌙','Sensitif saat haid','Beri dirimu waktu dan ruang untuk beristirahat. Apa yang kamu rasakan tetap penting.']];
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
const CMP=Object.values(CMP2).flat();

const EG=[['🌈☔','Pelangi',['Pelangi','Gempa','Salju']],['🍓🍰','Kue stroberi',['Kue stroberi','Sup panas','Bakso']],['📚☕','Waktu membaca',['Waktu membaca','Olahraga','Naik gunung']],['🌙⭐','Malam hari',['Malam hari','Pagi hari','Siang bolong']],['🎧🎶','Mendengarkan musik',['Mendengarkan musik','Memasak','Berenang']]];
const QUO=Object.values(QT).flat();
const FL=['🌸','🌷','🌻','🌼','🌹','💐','🪻'];

/* ---------- Tema, navigasi, sapaan ---------- */
const setTheme=t=>{document.documentElement.dataset.theme=t;$('#theme').textContent=t==='dark'?'☀️':'🌙'};
setTheme(S.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
$('#theme').onclick=()=>{S.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(S.theme);save()};
$('#burger').onclick=()=>$('#menu').classList.toggle('open');

$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>{const h=document.documentElement;$('#pbar').style.width=(h.scrollTop/((h.scrollHeight-h.clientHeight)||1)*100)+'%';$('#top').classList.toggle('show',h.scrollTop>500)},{passive:true});
const hr=new Date().getHours();
$('#greet').textContent=(hr<11?'Selamat pagi':hr<15?'Selamat siang':hr<19?'Selamat sore':'Selamat malam')+', cantik 🌸';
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
  $('#moodRes').innerHTML=`<b>${m[0]} Kamu merasa ${m[1]}. Tidak apa-apa merasa begitu.</b>${li(m[2])}`;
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
$('#cal').onclick=e=>{const d=e.target.dataset&&e.target.dataset.d;if(d){if(ubahPer)isiForm(null);$('#pS').value=d;toast('Tanggal dipilih di diary 🌷')}};
/* Gejala tambahan disimpan bersama gejala pilihan di p.sy */
let lain=[],ubahCs=-1,ubahPer=null;
const rapi=t=>t.trim().replace(/\s+/g,' '),sama=(a,b)=>rapi(a).toLowerCase()===rapi(b).toLowerCase();
const dipilih=()=>[...[...document.querySelectorAll('#syms input:checked')].map(i=>i.value),...lain];
function csRender(){
  $('#csList').innerHTML=lain.map((t,i)=>`<li><span>${esc(t)}</span><button type="button" data-u="${i}" aria-label="Ubah ${esc(t)}">✏️</button><button type="button" data-x="${i}" aria-label="Hapus ${esc(t)}">✕</button></li>`).join('');
  const a=dipilih();$('#csAll').textContent=a.length?'Gejala dipilih: '+a.join(', '):'';
  $('#csAdd').textContent=ubahCs<0?'+ Tambah Gejala':'Simpan perubahan';
}
function csTambah(){
  const t=rapi($('#cs').value),pesan=m=>$('#csMsg').textContent=m;
  if(!t){pesan('Tuliskan gejalanya dulu, ya.');return false}
  const bawaan=[...document.querySelectorAll('#syms input')].find(i=>sama(i.value,t));
  if(lain.some((x,i)=>i!==ubahCs&&sama(x,t))||(bawaan&&bawaan.checked)){pesan('Gejala itu sudah ada.');return false}
  if(bawaan){bawaan.checked=true;if(ubahCs>=0)lain.splice(ubahCs,1);pesan('Gejala itu ada di daftar, jadi sudah dicentang.')}
  else if(ubahCs>=0){lain[ubahCs]=t;pesan('Gejala diperbarui.')}
  else{lain.push(t);pesan('Gejala ditambahkan.')}
  ubahCs=-1;$('#cs').value='';csRender();return true;
}
$('#csAdd').onclick=csTambah;
$('#cs').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();csTambah()}};
$('#syms').onchange=csRender;
$('#csList').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.u!==undefined){ubahCs=+b.dataset.u;$('#cs').value=lain[ubahCs];$('#cs').focus()}
  else{lain.splice(+b.dataset.x,1);ubahCs=-1;$('#cs').value='';$('#csMsg').textContent='Gejala dihapus. Simpan catatan untuk menyimpan perubahan.'}
  csRender()};
function isiForm(p){
  ubahPer=p?p.s:null;ubahCs=-1;
  $('#pS').value=p?p.s:'';$('#pE').value=p?p.e||'':'';$('#pN').value=p?p.n||'':'';$('#cs').value='';$('#csMsg').textContent='';
  if(p){$('#com').value=p.c;$('#comV').textContent=p.c;$('#pM').value=p.m}
  const sy=p?p.sy||[]:[],box=[...document.querySelectorAll('#syms input')];
  box.forEach(i=>i.checked=sy.includes(i.value));
  lain=sy.filter(v=>!box.some(i=>i.value===v));
  $('#pCancel').hidden=!p;$('#pSave').textContent=p?'Perbarui catatan':'Simpan catatan';csRender();
}
$('#pCancel').onclick=()=>isiForm(null);
function perList(){
  const X=window.HLHHist,l=[...S.per].sort((a,b)=>a.s.localeCompare(b.s));
  $('#perList').innerHTML=X.html({scope:'haid',empty:'Belum ada catatan haid ♡',items:l.map(p=>{const m=M[p.m]||['📝','Catatan'];return{key:p.s,date:p.s,
    title:`${m[0]} Haid ${p.e?'sampai '+longDate(p.e):'(belum selesai)'}`,
    body:`<p><b>${longDate(p.s)}${p.e?' – '+longDate(p.e):''}</b></p><p>Mood: ${m[0]} ${m[1]} · Kenyamanan ${p.c}/5</p>${p.sy&&p.sy.length?'Gejala yang dirasakan:<ul>'+p.sy.map(v=>`<li data-asli>${esc(v)}</li>`).join('')+'</ul>':''}${p.n?'<p class="hx-teks"><i data-asli>'+esc(p.n)+'</i></p>':''}<div class="hx-aksi"><button type="button" class="btn ghost sm" data-e="${p.s}">✏️ Ubah</button><button type="button" class="btn ghost sm" data-s="${p.s}">🗑️ Hapus</button></div>`}})});
}
$('#pSave').onclick=()=>{
  const s=$('#pS').value,e=$('#pE').value;
  if(!s){toast('Isi hari pertama dulu ya 🌷');return}
  if(e&&e<s){toast('Hari terakhir tidak boleh sebelum hari pertama');return}
  if($('#cs').value.trim()&&!csTambah())return;
  if(ubahPer&&s!==ubahPer&&S.per.some(p=>p.s===s)){toast('Tanggal itu sudah punya catatan lain');return}
  S.per=S.per.filter(p=>p.s!==s&&p.s!==ubahPer);
  S.per.push({s,e,sy:dipilih(),c:+$('#com').value,m:+$('#pM').value,n:$('#pN').value.trim()});
  window.HLHHist.tampilkan('haid',s,s);mark();save();perList();cal();progress();toast('Catatan haid tersimpan 🌙');
  isiForm(null);$('#pS').value=s;
};
$('#perList').onclick=e=>{const b=e.target.closest('button');if(b&&b.dataset.e){isiForm(S.per.find(p=>p.s===b.dataset.e));$('#pS').scrollIntoView({block:'center'})}else if(b){if(b.dataset.s===ubahPer)isiForm(null);S.per=S.per.filter(p=>p.s!==b.dataset.s);save();perList();cal();toast('Catatan dihapus')}};
$('#perDel').onclick=()=>{if(confirm('Hapus semua data haid dari perangkat ini?')){isiForm(null);S.per=[];save();perList();cal();toast('Data haid dihapus')}};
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
  if(ei>=EG.length){$('#egQ').innerHTML=`Selesai! Skormu ${es}/${EG.length} 🎉`;$('#egOpt').innerHTML='<button class="btn ghost sm" id="egAgain">Main lagi</button>';$('#egAgain').onclick=()=>{egNew()};return}
  const g=EG[ei];$('#egScore').textContent=`Soal ${ei+1}/${EG.length} · Skor ${es}`;$('#egQ').textContent=g[0];
  $('#egOpt').innerHTML=[...g[2]].sort(()=>Math.random()-.5).map(o=>`<button class="btn ghost sm" data-a="${o}">${o}</button>`).join('');
}
$('#egOpt').onclick=e=>{const b=e.target.closest('button[data-a]');if(!b)return;if(b.dataset.a===EG[ei][1]){es++;seru(1);toast('Benar! 🌸')}else seru(0),toast('Hampir! Jawabannya: '+EG[ei][1]);ei++;emoji()};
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
$('#songSel').onchange=e=>{$('#songRes').textContent=e.target.value===''?'Pilih mood untuk mencari musik yang cocok.':'🎵 Coba cari: '+M[+e.target.value][3]};
const quote=()=>{$('#quoteRes').textContent='“'+pick(QUO)+'”'};quote();$('#quoteBtn').onclick=quote;

/* ---------- Progress ---------- */
function progress(){
  const chN=Object.values(S.ch).reduce((a,x)=>a+x.length,0),days=Object.keys(S.acts).length;
  $('#stats').innerHTML=[['🌸',days,'hari merawat diri'],['🏆',chN,'tantangan kecil selesai'],['💌',S.jr.length+(S.dr||[]).length+(S.jn||[]).length,'catatan jurnal & diary']].map(s=>`<div class="card stat"><span>${s[0]}</span><b>${s[1]}</b>${s[2]}</div>`).join('');
  $('#moodHist').innerHTML=window.HLHHist.html({scope:'mood',unit:'mood',empty:'Belum ada mood tercatat. Semua mood diterima di sini 🌷',items:S.moods.map((x,i)=>{const m=M[x.m]||['📝','Catatan'];return{key:i,date:x.d,body:`<div>${m[0]} ${m[1]}</div>`}})});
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
const latar=()=>document.querySelectorAll('header.nav,main,footer,#top');latar().forEach(x=>x.inert=true);
$('#enter').onclick=()=>{const i=$('#intro');i.classList.add('out');document.body.classList.remove('lock');latar().forEach(x=>x.inert=false);setTimeout(()=>i.remove(),700)};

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
  const X=window.HLHHist,l=[...S.dr].sort((a,b)=>a.id-b.id).filter(x=>(x.t+' '+x.x).toLowerCase().includes(q));
  $('#dList').innerHTML=X.html({scope:'diary',unit:'diary',bukaSemua:!!q,empty:q?'Tidak ada diary yang cocok dengan pencarianmu.':'Belum ada diary. Halaman kosong ini menunggu ceritamu ♡',items:l.map(x=>{
    const m=M[x.m]||['📝','Catatan'],sehari=X.hari(x.id)===X.hari(x.d);
    return{key:x.id,date:x.d,at:sehari?x.id:null,title:`${m[0]} <span data-asli>${esc(x.t||'Tanpa judul')}</span>`,
    body:`<p class="mini">${m[0]} ${m[1]}${!sehari&&X.hari(x.id)>'2000'?' · ditulis '+X.tglJam(x.id):''}</p><p class="hx-teks" data-asli>${esc(x.x)}</p><div class="hx-aksi"><button type="button" class="btn ghost sm" data-e="${x.id}">✏️ Edit</button><button type="button" class="btn ghost sm" data-x="${x.id}">🗑️ Hapus</button></div>`}})});
}
function dNew(){editId=null;$('#dT').value='';$('#dX').value='';$('#dD').value=today();wc();$('#dSave').textContent='Simpan diary'}
$('#dNew').onclick=dNew;
$('#dIdea').onclick=()=>{$('#dIdeaTx').textContent='💡 '+pick(DI)};
$('#dSave').onclick=()=>{
  const x=$('#dX').value.trim();if(!x){toast('Tulis dulu ceritamu 🌷');return}
  const e={id:editId||Date.now(),d:$('#dD').value||today(),t:$('#dT').value.trim(),m:+$('#dM').value,x};
  S.dr=S.dr.filter(i=>i.id!==e.id);S.dr.push(e);window.HLHHist.tampilkan('diary',e.d,e.id);mark();save();dNew();dList();progress();toast('Diary tersimpan 📔');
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
const KC=Object.values(KD).flat();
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
  const ph=window.polaNapas||[['Tarik napas…',4,1.45],['Tahan…',4,1.45],['Hembuskan pelan…',6,1]];
  const step=()=>{const p=ph[n%ph.length];if(c.offsetParent)bunyi(p[2]>1?440:330);$('#bt').textContent=p[0];$('#bCnt').textContent='Siklus ke-'+(Math.floor(n/ph.length)+1);c.style.transition=`transform ${p[1]}s ease-in-out`;c.style.transform=`scale(${p[2]})`;n++;br=setTimeout(step,p[1]*1000)};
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
games:[['emoji','🔤','Emoji Guessing','Easy sampai Expert'],['math','➕','Math Games','5 jenis permainan'],['english','🇬🇧','English Games','Kosakata, grammar, riddles'],['gardensec','🌷','Virtual Garden','Tanam dan rawat'],['moodgames','💗','Mood Boost Games','Heart Catcher dan lainnya'],['stress','🫧','Stress Relief','Bubble, napas, worry'],['fun','🎈','Fun Corner Classic','Game dan quiz klasik']],
edukasi:[['girltalk','📚','Girl Talk','Edukasi perempuan'],['progress','📈','My Happy Progress','Statistik dan kalender']]};
const ach=()=>{const a=[];if(S.gh.length)a.push('🎮 Pemain pertama');if(S.gh.some(x=>x.p))a.push('💯 Ronde sempurna');if(S.gh.length>=10)a.push('🏅 10 permainan');if(S.g2.col.length>0)a.push('🌷 Bunga mekar');if(S.g2.dc.length>=3)a.push('🎀 Taman dihias');return a.join(' · ')||'belum ada, mulai bermain dulu ya ♡'};
function renderMenu(g){
  let h=`<div class="wrap"><h2>${GN[g]}<small>Pilih yang ingin kamu buka</small></h2>${g==='games'?papanHTML():''}<div class="hubg ${g==='games'?'hub-game':''}">${MN[g].map(m=>`<button class="gcard" data-go="${g}" data-sub="${m[0]}"><span>${m[1]}</span><b>${m[2]}</b><small>${m[3]}</small></button>`).join('')}</div>`;
  if(g==='games')h+=`<div class="card" style="margin-top:22px"><h3>🏆 Skor terbaik</h3><p>${['emoji','math','english'].map(k=>k+': '+(S.best[k]||0)).join(' · ')}</p><p class="mini">Pencapaian: ${ach()}</p></div>`;
  $('#gmenu').innerHTML=h+'</div>';
}
function go(g,s){
  cur={g,s:s||null};
  if(MN[g]&&!s)renderMenu(g);
  document.querySelectorAll('main section[data-g]').forEach(x=>{const d=x.dataset.g;x.hidden=d==='all'?false:g==='home'?d!=='home':s?x.id!==s:MN[g]?x.id!=='gmenu':x.id!==g});
  $('#gbar').hidden=g==='home';$('#gbar').dataset.g=g;
  const sub=s&&MN[g].find(m=>m[0]===s);
  $('#gTitle').textContent=(GN[g]||'')+(sub?' › '+sub[2]:'');
  $('#menu').classList.remove('open');
  document.querySelectorAll('#menu button').forEach(b=>b.classList.toggle('on',b.dataset.go===g));
  progress();scrollTo({top:0,behavior:'smooth'});
}
$('#back').onclick=()=>cur.s?go(cur.g):go('home');
$('#homeBtn').onclick=()=>go('home');

/* ---------- Deck pesan ---------- */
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
function riwayatJurnal(){
  const X=window.HLHHist;
  return X.html({scope:'jurnal',unit:'jurnal',empty:'Belum ada jurnal. Halaman ini siap kapan pun kamu ingin menulis.',items:[...S.jn].sort((a,b)=>a.id-b.id).map(x=>{
    /* 'Jurnal lama' = hasil pindahan; id-nya bukan waktu asli, jadi jam tidak ditampilkan */
    const m=JM[x.m]||['📝','Catatan'],asli=x.q!=='Jurnal lama'&&X.hari(x.id)>'2000',sehari=asli&&X.hari(x.id)===X.hari(x.d);
    return{key:x.id,date:x.d,at:sehari?x.id:null,title:`${m[0]} ${m[1]}`,
    body:`${x.q?`<p class="mini" data-asli>${esc(x.q)}</p>`:''}<p class="hx-teks" data-asli>${esc(x.x)}</p>${asli&&!sehari?`<p class="mini">Ditulis ${X.tglJam(x.id)}</p>`:''}<div class="hx-aksi"><button type="button" class="btn ghost sm" data-ed="${x.id}">✏️ Edit</button><button type="button" class="btn ghost sm" data-del="${x.id}">🗑️ Hapus</button></div>`}})});
}
function jr(){
  const el=$('#jn');let b='';
  const tabs=`<div class="tabs">${[['w','✍️ Tulis'],['h','📅 Riwayat & Kalender'],['s','📊 Ringkasan Mood']].map(t=>`<button data-j="${t[0]}" class="${jt===t[0]?'on':''}">${t[1]}</button>`).join('')}</div>`;
  if(jt==='w')b=`<p class="note">🔒 Jurnalmu hanya tersimpan di perangkat ini (localStorage) dan tidak dikirim ke mana pun.</p><label>Tanggal<input type="date" id="jd" value="${jd}"></label><p><b>Bagaimana perasaanmu hari ini?</b></p><div class="chips">${JM.map((m,i)=>`<button data-m="${i}" class="${jm===i?'on':''}">${m[0]} ${m[1]}</button>`).join('')}</div><div class="result">${jq||'Tekan tombol di bawah untuk mendapat pertanyaan jurnal.'}</div><button class="btn ghost sm" data-j="q">🎲 Pertanyaan random</button><label>Ceritamu<textarea id="jx" rows="7" placeholder="Tulis bebas di sini...">${esc(jx)}</textarea></label><div class="row"><button class="btn" data-j="save">${je?'Perbarui jurnal':'Simpan jurnal'}</button>${je?'<button class="btn ghost" data-j="cancel">Batal edit</button>':''}</div>`;
  else if(jt==='h'){
    const y=jc.getFullYear(),mo=jc.getMonth(),f=new Date(y,mo,1).getDay(),n=new Date(y,mo+1,0).getDate(),map={};S.jn.forEach(x=>map[x.d]=JM[x.m][0]);
    let c=['Mg','Sn','Sl','Rb','Km','Jm','Sb'].map(d=>`<b>${d}</b>`).join('')+'<span></span>'.repeat(f);
    for(let d=1;d<=n;d++){const k=fmt(new Date(y,mo,d));c+=`<div class="day${k===today()?' tod':''}">${map[k]||d}</div>`}
    b=`<div class="calh"><button class="ib" data-j="pm" aria-label="Bulan sebelumnya">‹</button><b>${jc.toLocaleDateString('id-ID',{month:'long',year:'numeric'})}</b><button class="ib" data-j="nm" aria-label="Bulan berikutnya">›</button></div><div class="cal">${c}</div><h4>Riwayat jurnal</h4>`+riwayatJurnal();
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
    const n={id:je||Date.now(),d:jd||today(),m:jm,q:jq,x:jx.trim()};S.jn=S.jn.filter(i=>i.id!==n.id);S.jn.push(n);window.HLHHist.tampilkan('jurnal',n.d,n.id);mark();save();je=null;jm=-1;jx='';jq='';jd=today();toast('Jurnal tersimpan 📓');jt='h';progress()}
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
  if(qz.i<0){el.innerHTML='<p class="sub">27 pertanyaan singkat dalam 6 bagian. Tidak ada jawaban benar atau salah. Hasilnya hanya untuk hiburan dan refleksi diri, bukan diagnosis psikologis.</p><button class="btn" data-q="start">Mulai quiz 🎀</button>';return}
  if(qz.i>=QZ2.length){const r=QR2[qz.s.indexOf(Math.max(...qz.s))].split('|');
    el.innerHTML=`<h3>${r[0]}</h3><p>${r[1]}</p><h4>Kebiasaanmu</h4><p>${r[2]}</p><h4>Kebutuhan emosionalmu</h4><p>${r[3]}</p><h4>Ide self-care dan aktivitas</h4><p>${r[4]}</p><h4>Saat bad mood</h4><p>${r[5]}</p><p class="result">${r[6]}</p><p class="mini">Hasil ini untuk hiburan dan refleksi diri, bukan diagnosis.</p><button class="btn ghost" data-q="start">Ulangi quiz</button>`;mark();save();return}
  const q=QZ2[qz.i];
  el.innerHTML=`<div class="bar"><i style="width:${qz.i/QZ2.length*100}%"></i></div><p class="mini">Pertanyaan ${qz.i+1} dari ${QZ2.length}</p><h3>${q[0]}</h3>${q.slice(1).map((o,j)=>`<button class="btn ghost sm" style="display:block;width:100%;margin:6px 0" data-q="${j}">${o}</button>`).join('')}`}
$('#qz').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const v=b.dataset.q;if(v==='start')qz={i:0,s:Array(12).fill(0)};else{qz.s[(qz.i%3)*4+Number(v)]++;qz.i++}qzr()};
qzr();

/* ---------- Engine permainan ---------- */
const RT=['Yeay! Jawabanmu benar!',"Great job! You're doing amazing!",'Wah, kamu hebat!',"Keep going, you're doing great!"],WR=['Oops! Belum tepat, coba lagi!',"It's okay! Kamu masih bisa belajar."];
const seedR=()=>{let a=dayNo>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
function samaTeks(x,y){const n=t=>String(t).toLowerCase().replace(/[’‘]/g,"'").replace(/-/g,' ').replace(/\.$/,'').trim();return n(x)===n(y)}
function rondeUI(N){return`<p class="sub">Jumlah soal</p><div class="row cen">${[10,15,20,25].map(x=>`<button class="btn${x===N?'':' ghost'}" data-n="${x}">${x}</button>`).join('')}</div>`}
function mExpert(){const t=R(0,2),a=R(6,25),b=R(6,25),c=R(3,12),d=R(3,12);let q,v,e;
 if(t===0){v=a*b-c*d;q=`${a} × ${b} − ${c} × ${d} = ?`;e=`${a*b} − ${c*d} = ${v}.`}
 else if(t===1){v=c*a-d;q=`Jika ${b}x + ${d} = ${b*a+d}, berapa ${c}x − ${d}?`;e=`x = ${a}, jadi ${c} × ${a} − ${d} = ${v}.`}
 else{const p=5*R(1,19),n=20*R(2,60);v=p*n/100+a;q=`${p}% dari ${n}, lalu ditambah ${a} = ?`;e=`${p*n/100} + ${a} = ${v}.`}
 return{q,o:shuf([v,v+c,v-d,v+10+c].map(String)),a:String(v),e}}
function game(k,title,cats,extra){
  const el=$('#gm-'+k);let c=null,l=null,ST=null,tm=null,N=10;
  const menu=()=>{clearInterval(tm);el.innerHTML=`<p class="sub">${title}</p><div class="hubg">${Object.entries(cats).map(([n,o])=>`<button class="gcard" data-c="${esc(n)}"><b>${n}</b><small>${o.d||''}</small></button>`).join('')}</div><p class="mini">Skor terbaik: ${S.best[k]||0}${extra?extra():''}</p>`};
  const lvl=n=>{c=n;el.innerHTML=`<h3>${n}</h3>${rondeUI(N)}<p class="sub">Pilih tingkat kesulitan</p><div class="row cen">${cats[n].lv.map(x=>`<button class="btn" data-l="${x}">${x[0].toUpperCase()+x.slice(1)}</button>`).join('')}<button class="btn ghost" data-a="menu">← Kembali</button></div>`};
  const start=lv=>{l=lv;const o=cats[c],n=N;let q=[];
    rnd=o.seed?seedR():Math.random;
    if(o.pool){q=(o.bn?o.pool(lv):shuf(o.pool(lv))).slice(0,n);for(const x of L3)if(q.length<n)for(const y of shuf(o.pool(x)))if(q.length<n&&!q.some(z=>z.q+z.a===y.q+y.a))q.push(y)}else{const sn=new Set();let t=0;while(q.length<n&&t++<300){const x=o.f(lv);if(!sn.has(x.q+x.a)){sn.add(x.q+x.a);q.push(x)}}}
    rnd=Math.random;ST={q,i:0,sc:0,ok:0,st:0,bs:0,lock:false,sel:null,t0:Date.now()};ask()};
  const ask=()=>{clearInterval(tm);el.classList.remove('jeda');const q=ST.q[ST.i];ST.lock=false;ST.sel=null;
    el.innerHTML=`<div class="bar"><i style="width:${ST.i/ST.q.length*100}%"></i></div><p class="mini">Soal ${ST.i+1}/${ST.q.length} · Skor ${ST.sc}${ST.st>1?' · 🔥 beruntun '+ST.st:''}<span id="tm"></span></p><div class="result q">${q.q}</div>${q.in?'<input id="gi" type="text" inputmode="'+(isNaN(q.a)?'text':'decimal')+'" autocomplete="off" placeholder="Ketik jawabanmu" style="max-width:240px;margin:auto">':'<div>'+q.o.map((o,j)=>`<button class="btn ghost sm opt" data-o="${j}" style="display:block;width:100%;margin:6px 0">${o}</button>`).join('')+'</div>'}<div id="fb"></div><div class="row cen" id="ac"><button class="btn" data-a="chk">Periksa jawaban</button></div>`;
    el.insertAdjacentHTML('beforeend',`<div class="gbar2"><button type="button" class="gbtn" data-g="jeda">⏸ Jeda</button>${tblSuara()}</div>`);
    const o=cats[c];if(o.tm){let t=l==='expert'?30:o.tm;el.querySelector('#tm').textContent=' · ⏱ '+t;tm=setInterval(()=>{if(el.classList.contains('jeda')||!el.offsetParent)return;t--;const x=el.querySelector('#tm');if(x)x.textContent=' · ⏱ '+t;if(t<=0){clearInterval(tm);chk(true)}},1000)}};
  const chk=auto=>{if(ST.lock)return;const q=ST.q[ST.i];let v='';
    if(q.in)v=(el.querySelector('#gi').value||'').trim().replace(',','.');else if(ST.sel!=null)v=q.o[ST.sel];
    if(!v&&!auto){toast('Pilih atau isi jawabanmu dulu 🌷');return}
    ST.lock=true;clearInterval(tm);const ok=!!v&&(samaTeks(v,q.a)||(!!q.in&&+v===+q.a));let bn='';
    seru(ok);if(ok){ST.ok++;ST.st++;ST.bs=Math.max(ST.bs,ST.st);ST.sc+=10;if(ST.st>=3){ST.sc+=5;bn=' (+5 bonus beruntun!)'}if(q.w&&!S.vc.includes(q.w))S.vc.push(q.w)}else ST.st=0;
    ok?bunyi(660,880):bunyi(220,165);
    el.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(q.o[j]===q.a)b.classList.add('ok');else if(j===ST.sel)b.classList.add('bad')});
    el.querySelector('#fb').innerHTML=`<div class="result ${ok?'':'q'}"><b>${ok?pick(RT):pick(WR)}</b><br>${auto&&!v?'Waktu habis. ':''}Jawaban: <b>${esc(q.a)}</b>. ${q.e||''}${bn}</div>`;
    el.querySelector('#ac').innerHTML=`<button class="btn" data-a="nx">${ST.i+1<ST.q.length?'Soal berikutnya':'Lihat hasil'}</button>`};
  const fin=()=>{const o=cats[c],bonus=o.bn&&ST.ok===ST.q.length?20:0;ST.sc+=bonus;const key=k+':'+c+':'+l,nb=ST.sc>(S.best[key]||0);
    if(nb)S.best[key]=ST.sc;S.best[k]=Math.max(S.best[k]||0,ST.sc);S.gh.unshift({k:key,sc:ST.sc,p:ST.ok===ST.q.length,d:today()});S.gh=S.gh.slice(0,30);mark();save();
    bunyi(523,659,784);const r=ST.ok/ST.q.length,lanjut=cats[c].lv[cats[c].lv.indexOf(l)+1];
    el.innerHTML=`<div class="card c">${bintang(r>=.9?3:r>=.7?2:r>=.5?1:0)}<h3>Hasil akhir 🎉</h3><p class="big2">${ST.sc} poin</p><p>Akurasi ${Math.round(r*100)}% · Waktu ${Math.round((Date.now()-ST.t0)/1000)} detik · Tingkat ${l}</p><p>Benar ${ST.ok} · Belum tepat ${ST.q.length-ST.ok} · Beruntun terbaik ${ST.bs}${bonus?' · Bonus +20':''}</p><p>${nb?'🏆 Rekor baru untuk mode ini!':'Rekor mode ini: '+S.best[key]}</p><p class="mini">${pick(RT)}</p><div class="row cen">${lanjut&&r>=.7?`<button class="btn" data-l="${lanjut}">Tingkat berikutnya</button>`:''}<button class="btn" data-l="${l}">Main lagi</button><button class="btn ghost" data-a="menu">Pilih permainan lain</button></div></div>`};
  el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.g==='suara')return gantiSuara(b);
    if(d.g==='jeda'){const j=el.classList.toggle('jeda');b.textContent=j?'▶ Lanjut':'⏸ Jeda';return}
    if(d.n){N=+d.n;el.querySelectorAll('[data-n]').forEach(x=>x.classList.toggle('ghost',x!==b))}else if(d.c)lvl(d.c);else if(d.l)start(d.l);
    else if(d.o!==undefined){if(ST&&!ST.lock){ST.sel=+d.o;el.querySelectorAll('.opt').forEach(x=>x.classList.toggle('on',x===b))}}
    else if(d.a==='menu')menu();else if(d.a==='chk')chk();
    else if(d.a==='nx'){ST.i++;if(ST.i<ST.q.length)ask();else fin()}};
  menu();
}
const L3=['easy','normal','hard'];
/* Emoji */
const EM={easy:['🍕|Pizza|Pizza adalah makanan Italia dengan topping di atas adonan.','🐘|Gajah|Gajah punya belalai panjang.','🌧️☂️|Hujan|Payung dipakai saat hujan.','📚|Buku|📚 adalah tumpukan buku.','🎂|Kue ulang tahun|🎂 identik dengan ulang tahun.','🚗|Mobil|🚗 adalah mobil.','😴|Tidur|😴 adalah wajah yang tertidur.','🦋|Kupu-kupu|🦋 adalah kupu-kupu.'],
normal:['🍣🥢|Sushi|Sushi dimakan dengan sumpit.','🏖️🌊|Pantai|Pasir dan ombak ada di pantai.','🦁👑|The Lion King|Film animasi tentang singa muda bernama Simba.','❄️⛄👸|Frozen|Film animasi tentang Elsa dan Anna.','🎧🎶|Mendengarkan musik|Headphone dipakai untuk mendengarkan musik.','🏃‍♀️💨|Berlari|Berlari cepat.','🕷️🕸️|Laba-laba|Laba-laba membuat sarang jaring.','🌙⭐🛏️|Waktunya tidur|Malam dan tempat tidur.'],
hard:['🐢🏃🐇|Kura-kura dan kelinci|Dongeng klasik tentang perlombaan lari.','🧜‍♀️🌊|Putri duyung|Makhluk setengah manusia setengah ikan.','🧙‍♂️⚡👓|Harry Potter|Penyihir muda berkacamata dengan bekas luka petir.','🚢🧊💔|Titanic|Film tentang kapal yang menabrak gunung es.','🌎✈️🧳|Bepergian|Pesawat dan koper berarti bepergian.','🕰️🐰🍵🎩|Alice in Wonderland|Kisah Alice, kelinci putih, dan pesta teh.','🥶🌬️🧣|Kedinginan|Syal dan angin dingin.','🤯💭|Overthinking|Terlalu banyak pikiran.']};
game('emoji','Tebak arti emoji. 8 soal per tingkat, satu per satu.',{'Tebak Emoji':{lv:L3,d:'Easy · Normal · Hard',pool:lv=>{const it=EM[lv].map(s=>s.split('|'));return it.map(x=>({q:`<span style="font-size:2.6rem">${x[0]}</span>`,o:shuf([x[1],...shuf(it.filter(y=>y[1]!==x[1])).sort((a,b)=>(b[3]===x[3])-(a[3]===x[3])).slice(0,3).map(y=>y[1])]),a:x[1],e:x[2]}))}}});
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
'Basic Math':{lv:[...L3,'expert'],f:l=>l==='expert'?mExpert():mBasic(l),d:'Hitung dasar'},'Number Challenge':{lv:[...L3,'expert'],f:l=>l==='expert'?mExpert():mNum(l),d:'Pola, urutan, angka hilang'},'Math Puzzle':{lv:[...L3,'expert'],f:l=>l==='expert'?mExpert():mPuz(l),d:'Teka-teki dan persamaan'},
'Quick Math':{lv:[...L3,'expert'],f:l=>l==='expert'?mExpert():mBasic(l,false),tm:12,d:'12 detik per soal'},
'Daily Math Challenge':{lv:['Mulai'],f:()=>pk([mBasic,mNum,mPuz])('normal'),n:5,seed:1,bn:1,d:'10–25 soal harian, bonus +20'}});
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
  const btn='<div class="row cen"><button class="btn ghost" data-a="again">Ulangi pertanyaan</button><button class="btn ghost" data-a="all">← Gejala lain</button><button class="btn ghost" data-a="back">Kembali ke Perawatan Haid</button></div>';
  if(pg.s===null){
    h+=`<p class="sub">Pilih gejala yang ingin kamu cek:</p><div class="chips">${PG.map((x,i)=>`<button data-s="${i}">${x.split('|')[0]}</button>`).join('')}</div><h4>Keluhan lain (belum tentu karena haid)</h4><div class="chips">${['Sakit kepala','Mata bengkak','Perut terasa panas'].map(n=>`<button data-hc="${H.findIndex(x=>x.k===n)}">${n}</button>`).join('')}</div><h4>Hasil tersimpan</h4>${window.HLHHist.html({scope:'cekhaid',unit:'hasil',empty:'Belum ada hasil tersimpan ♡',items:S.pr.map((r,i)=>({key:i,date:r.d,body:`<div><b>${esc(r.s)}</b>: ${esc(r.l)}</div><button type="button" data-a="rm" data-i="${i}" aria-label="Hapus hasil ${esc(r.s)}">🗑️</button>`})).reverse()})}`;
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
'Confidence & Boundaries|Berani Berkata Tidak|Batasan adalah cara menjaga energi dan rasa aman. Menolak tidak membuatmu jahat.|Gunakan kalimat sopan: "Maaf, aku belum bisa";Tidak perlu alasan panjang;Konsisten dengan batasanmu|Jika batasanmu terus dilanggar atau kamu merasa tidak aman, hubungi orang dewasa atau layanan bantuan tepercaya|Kamu berhak punya batasan.',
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
const PT={sun:['Sunflower','🌻',1,0],daisy:['Daisy','🌼',1,0],green:['Small Green Plant','🪴',0,0],tulip:['Tulip','🌷',1,30],rose:['Rose','🌹',1,40],lav:['Lavender','🪻',1,50],cherry:['Cherry Blossom','🌸',1,60],cactus:['Cactus','🌵',0,25],orchid:['Orchid','🌺',1,70],lily:['Lily','⚜️',1,75],marigold:['Marigold','🏵️',1,80],bluebell:['Bluebell','🔔',1,85],jasmine:['Jasmine','🤍',1,90],violet:['Violet','💜',1,95],peony:['Peony','🌺',1,100],hibiscus:['Hibiscus','🌺',1,110]};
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
['gen','jar','cmp','qt'].forEach(deck);kdr();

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
game('emoji','Tebak arti emoji: film, makanan, hewan, aktivitas, benda, perasaan, tempat, dan ungkapan. Pilih 10 sampai 25 soal per ronde.',{'Tebak Emoji':{lv:[...L3,'expert'],d:'Easy 20 · Normal 25 · Hard 30',pool:lv=>{if(lv==='expert')return emX();const it=EM[lv].map(s=>s.split('|'));return it.map(x=>({q:`<span style="font-size:2.6rem">${x[0]}</span>`,o:shuf([x[1],...shuf(it.filter(y=>y[1]!==x[1])).sort((a,b)=>(b[3]===x[3])-(a[3]===x[3])).slice(0,3).map(y=>y[1])]),a:x[1],e:x[2]||`Gabungan emoji ini menggambarkan: ${x[1]}.`}))}}});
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
  el.innerHTML=tabs+`<div class="row"><input type="text" id="myI" maxlength="120" placeholder="${m[2]}" style="flex:1;min-width:200px"><button class="btn" data-a="add">Tambah</button></div><p class="mini">${l.length} catatan tersimpan di perangkat ini.</p>${['gr','mm','ac'].includes(myt)?window.HLHHist.html({scope:'my-'+myt,empty:'Belum ada kenangan di sini. Mulai dari satu hal kecil ♡',items:l.map((x,i)=>({key:x.d+x.t,date:x.d,body:`<div data-asli>${esc(x.t)}</div><button type="button" data-a="del" data-i="${i}" aria-label="Hapus catatan">🗑️</button>`})).reverse()}):l.length?l.map((x,i)=>`<div class="ent"><div>${m[3]?`<label class="chk"><input type="checkbox" data-i="${i}" ${x.k?'checked':''}><span>${esc(x.t)}</span></label>`:esc(x.t)}<br><small class="mini">${longDate(x.d)}</small></div><button data-a="del" data-i="${i}" aria-label="Hapus">🗑️</button></div>`).join(''):'<p class="mini">Belum ada isi. Mulai dari satu hal kecil ♡</p>'}`}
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

/* ===== Cek keluhan: satu opsi = satu faktor ===== */
/* format opsi: [label, penjelasan & saran, tingkat 0/1/2] ; awalan * = eksklusif dalam grupnya */
const EX={
'Perut terasa panas':{
 g:[['Kapan muncul',[['Setelah makan','Bisa terkait refluks atau porsi besar. Kecilkan porsi, duduk tegak.'],['Sebelum makan','Catat jarak dari makan terakhir.'],['Saat terlambat makan','Usahakan jadwal makan teratur.'],['Saat perut kosong','Coba camilan ringan. Jika sering, periksakan.',1],['Ketika berbaring','Posisi berbaring memudahkan asam naik. Tegakkan tubuh.'],['Malam hari','Beri jeda 3 jam antara makan dan tidur.'],['Setelah bangun tidur','Perhatikan jam makan malammu; tinggikan kepala tempat tidur.'],['Saat aktivitas tertentu','Membungkuk bisa memperburuk refluks. Jika muncul saat aktivitas berat atau berjalan, segera periksa karena bisa bukan dari lambung.',1]]],
 ['Gejala penyerta',[['Perih','Bisa terkait iritasi lambung; jika berulang periksakan.'],['Kembung','Makan pelan, kurangi soda.'],['Mual','Makan sedikit-sedikit, pilih yang hambar.'],['Muntah','Minum sedikit demi sedikit. Jika berulang, periksakan.',1],['Sering bersendawa','Hindari soda dan makan terburu-buru.'],['Rasa asam di mulut','Sering menyertai refluks.'],['Rasa pahit di mulut','Bisa karena refluks atau hal lain; jaga kebersihan mulut.'],['Nyeri perut bagian atas','Pantau lokasi dan lamanya; periksa jika menetap.',1],['Tidak nyaman di dada','Nyeri dada tidak selalu dari lambung. Periksakan.',1],['Nafsu makan berubah','Jika menetap atau berat badan turun, periksakan.',1]]],
 ['Faktor yang mungkin berkaitan',[['Makanan pedas','Kurangi dulu lalu amati.'],['Makanan berlemak','Pilih rebus atau kukus.'],['Makanan asam','Batasi jeruk, cuka, tomat jika memicu.'],['Minuman berkafein','Kurangi kopi dan teh pekat.'],['Minuman bersoda','Ganti dengan air putih.'],['Porsi terlalu besar','Bagi menjadi porsi kecil.'],['Makan dekat jam tidur','Selesaikan makan 3 jam sebelum tidur.'],['Langsung berbaring setelah makan','Tetap tegak dulu.'],['Obat tertentu','Misalnya obat antinyeri antiradang. Tanyakan apoteker atau dokter; jangan hentikan obat resep sendiri.',1],['Pola makan tidak teratur','Susun jadwal makan.'],['Stres atau cemas','Bisa memperberat keluhan; coba napas pelan.'],['*Penyebab belum diketahui','Catat makanan, waktu, dan gejala selama 1–2 minggu.']]],
 ['Tanda bahaya',[['Muntah darah atau seperti bubuk kopi','Segera ke IGD.',2],['BAB hitam','Segera ke IGD.',2],['Nyeri perut atau dada berat','Segera ke IGD.',2],['Sesak napas','Segera ke IGD.',2],['Sulit menelan','Periksa ke dokter secepatnya.',2],['Berat badan turun tanpa sebab','Periksa ke dokter secepatnya.',2]]]],
 p:'Kemungkinan terkait: refluks asam lambung atau gangguan pencernaan (dispepsia). Ini bukan diagnosis.',
 s:['Duduk tegak dan longgarkan pakaian di perut.','Pilihan lebih nyaman: air putih, nasi atau bubur, pisang, lauk rebus atau kukus.','Batasi pemicu yang kamu pilih, alkohol, dan rokok.','Periksa jika sering kambuh, tidak membaik dalam 3 minggu, obat apotek tidak membantu, atau sedang hamil.']},
'Mata bengkak':{
 r:[['Sisi',['Mata kanan','Mata kiri','Kedua mata']],['Lamanya',['Baru muncul','Sudah beberapa waktu']]],
 g:[['Letak',[['Kelopak atas','Perhatikan adanya benjolan.'],['Kelopak bawah','Perhatikan adanya benjolan.'],['Sekitar mata','Bengkak meluas, merah, atau panas perlu diperiksa.',1]]],
 ['Gejala',[['Gatal','Sering terkait alergi atau iritasi. Jangan digosok.'],['Merah','Bisa iritasi atau infeksi; periksa jika tak membaik.',1],['Nyeri','Kelopak nyeri perlu diperiksa; nyeri hebat ke IGD.',1],['Perih','Bilas lembut dengan air bersih.'],['Berair','Bersihkan dengan tisu bersih.'],['Belekan','Lap dengan kain bersih terpisah tiap mata; jangan berbagi handuk.',1],['Penglihatan kabur atau berubah','Segera periksa.',2],['Silau','Segera periksa, terlebih bila disertai nyeri.',2],['Kelopak terasa berat','Istirahatkan mata. Jika kelopak turun mendadak, segera periksa.',1]]],
 ['Faktor',[['Menangis','Biasanya mereda; kompres sejuk.'],['Kurang tidur','Tidur cukup.'],['Baru bangun tidur','Amati apakah mengempis dalam beberapa jam.'],['Menggosok mata','Berhenti menggosok.'],['Kosmetik tertentu','Hentikan dulu dan buang yang kedaluwarsa.'],['Produk perawatan baru','Hentikan produk itu.'],['Debu','Bilas wajah dan hindari debu.'],['Alergen tertentu','Jauhi pemicunya.'],['Gigitan serangga','Kompres sejuk; pantau penyebaran.'],['Benturan','Kompres dingin berbalut kain tanpa menekan; periksakan.',1],['Gejala alergi (bersin, pilek)','Tanyakan apoteker soal pilihan obat.'],['Demam','Segera periksa.',2],['*Tidak tahu penyebabnya','Catat kapan muncul; periksa jika tidak membaik.']]],
 ['Tanda bahaya',[['Nyeri mata berat','Segera ke IGD.',2],['Cepat memburuk','Segera ke IGD.',2],['Bibir atau wajah bengkak, atau sesak','Darurat: hubungi 119 atau ke IGD.',2]]]],
 p:'Kemungkinan bisa berupa iritasi, alergi, bintitan, peradangan kelopak, atau infeksi. Hanya pemeriksaan yang bisa memastikan.',
 s:['Kompres kain bersih yang sejuk beberapa menit.','Cuci tangan sebelum menyentuh mata; lepas lensa kontak.','Jangan menggosok, memencet benjolan, atau memakai obat tetes/salep sembarangan.','Periksa jika tidak membaik dalam beberapa hari atau kambuh.']}};
const opt=(t,n,v,l)=>`<label class="opt"><input type="${t}" name="${n}" value="${v}"><span>${l}</span></label>`;
const health1=health;
health=i=>{health1(i);const k=H[i].k,x=EX[k];if(!x)return;
 $('#hBox').innerHTML=`<h3>${H[i].e} ${k}</h3><p class="sub">Boleh pilih lebih dari satu.</p><div data-ex="${k}">${(x.r||[]).map(([t,o],a)=>`<h4>${t}</h4>${[...o,'Tidak yakin'].map(v=>opt('radio','r'+a,v,v)).join('')}`).join('')}${x.g.map(([t,o],a)=>`<details><summary>${t}</summary><div>${o.map((q,b)=>opt('checkbox','g'+a,a+'-'+b,q[0].replace('*',''))).join('')}${a<3?opt('checkbox','g'+a,'ragu','*Tidak yakin'.slice(1)):''}</div></details>`).join('')}${opt('checkbox','none','1','Tidak mengalami keluhan ini')}<button class="btn" data-ex-go>Lihat hasil</button><div id="exRes" aria-live="polite"></div></div>`};
$('#hBox').addEventListener('change',e=>{const t=e.target,box=t.closest('[data-ex]');if(!box||!t.checked||t.type!=='checkbox')return;
 const x=EX[box.dataset.ex],excl=c=>c.value==='ragu'||c.value==='1'||((x.g[+c.value.split('-')[0]][1][+c.value.split('-')[1]]||[''])[0][0]==='*');
 box.querySelectorAll('input[type=checkbox]').forEach(c=>{if(c===t)return;if(t.name==='none'||c.name==='none'||(c.name===t.name&&(excl(t)||excl(c))))c.checked=false});
 if(t.name==='none')box.querySelectorAll('input[type=radio]').forEach(c=>c.checked=false)});
$('#hBox').addEventListener('click',e=>{if(!e.target.closest('[data-ex-go]'))return;const box=$('#hBox [data-ex]'),k=box.dataset.ex,x=EX[k],out=$('#exRes');
 const c=[...box.querySelectorAll('input:checked')];
 if(!c.length){out.innerHTML='<p class="result">Pilih minimal satu jawaban, ya.</p>';return}
 if(c.some(i=>i.name==='none')){out.innerHTML='<p class="result">Baik. Pilih keluhan lain jika ada yang mengganggu.</p>';return}
 const sel=c.filter(i=>i.type==='checkbox'&&i.value!=='ragu').map(i=>{const[a,b]=i.value.split('-');return x.g[a][1][b]});
 const side=c.filter(i=>i.type==='radio').map(i=>i.value),lv=Math.max(0,...sel.map(o=>o[2]||0));
 out.innerHTML=`<div class="result"><b>${lv===2?'🚨 Segera cari pertolongan medis.':lv?'🩺 Sebaiknya periksakan ke tenaga kesehatan.':'🌷 Perawatan mandiri bisa dicoba sambil dipantau.'}</b><p>Keluhan: ${k}${side.length?' ('+side.join(', ')+')':''}.</p>${sel.length?'<h4>Pilihanmu satu per satu</h4>'+li(sel.map(o=>`<b>${o[0].replace('*','')}</b>: ${o[1]}`)):'<p>Belum ada faktor yang dipastikan.</p>'}<p>${x.p}</p><h4>Yang bisa dilakukan</h4>${li(x.s)}</div>`});
health(0);

/* ===== Little Reminder ===== */
const REM={kesehatan:['Tubuhmu layak diperhatikan.','Jangan abaikan keluhan yang makin berat.','Tidak apa-apa meminta bantuan.','Dengarkan tubuhmu pelan-pelan.'],mood:['Tidak apa-apa kalau hari ini berat.','Semua perasaan itu wajar.','Perasaanmu layak didengarkan.','Kamu boleh istirahat tanpa rasa bersalah.'],selfcare:['Tidak harus sempurna.','Hal kecil juga kemajuan.','Luangkan waktu untuk dirimu.'],games:['Main santai saja.','Salah itu bagian dari belajar.','Jeda sebentar juga boleh.'],pesan:['Satu pesan baik untuk hari ini.','Kamu berharga apa adanya.'],edukasi:['Bertanya itu baik.','Belajar mengenal diri tidak perlu buru-buru.']};
const PREM=['Setiap siklus bisa terasa berbeda.','Beri tubuhmu waktu istirahat.','Kamu tidak harus selalu produktif.'];
$('#gbar').insertAdjacentHTML('afterend','<p id="remind"></p>');
const remind=()=>{const a=['period','pgejala'].includes(cur.s)?PREM:REM[cur.g];const el=$('#remind');el.hidden=!a;if(a){let t;do t=pick(a);while(a.length>1&&el.textContent==='💗 '+t);el.textContent='💗 '+t}};
const go1=go;go=(g,s)=>{go1(g,s);remind()};setInterval(remind,20000);

/* ===== Tebak Kata ===== */
const TK={
Mudah:'BUKU:dibaca;MEJA:tempat menulis;KURSI:untuk duduk;PINTU:dibuka untuk masuk;LAMPU:menerangi;PAYUNG:dipakai saat hujan;SEPATU:alas kaki tertutup;BANTAL:alas kepala tidur;CERMIN:memantulkan wajah;SENDOK:alat makan cekung;PIRING:wadah nasi;GELAS:wadah minum;BUNGA:mekar di taman;POHON:punya batang dan daun;HUJAN:air dari langit;BULAN:bersinar di malam hari;BINTANG:berkelip di langit;PANTAI:tepi laut berpasir;GUNUNG:daratan menjulang;SUNGAI:air mengalir ke laut;KUCING:mengeong;KELINCI:bertelinga panjang;GAJAH:berbelalai;BEBEK:unggas yang berenang;IKAN:bernapas dengan insang;APEL:buah merah atau hijau yang renyah;PISANG:buah kuning panjang;JERUK:buah kaya vitamin C;ROTI:dibuat dari adonan terigu;SUSU:minuman putih;SEKOLAH:tempat belajar;PASAR:tempat jual beli;DOKTER:memeriksa pasien;GURU:mengajar',
Sedang:'JENDELA:lubang udara berkaca;KALENDER:menunjukkan tanggal;KOMPAS:penunjuk arah;TELESKOP:melihat benda langit;PERPUSTAKAAN:tempat meminjam buku;MUSEUM:menyimpan benda bersejarah;APOTEK:tempat menebus resep;BANDARA:tempat pesawat mendarat;PELABUHAN:tempat kapal bersandar;PELANGI:warna-warni setelah hujan;EMBUN:titik air di pagi hari;BADAI:angin sangat kencang;GERHANA:benda langit tertutup bayangan;PULAU:daratan dikelilingi air;DANAU:genangan air luas di daratan;LEBAH:penghasil madu;KUPU:serangga bersayap indah, awalnya ulat;PENYU:reptil laut bertempurung;JERAPAH:berleher panjang;LUMBA:mamalia laut yang cerdas;ALPUKAT:buah hijau berlemak baik;BAYAM:sayuran hijau daun;KEDELAI:bahan tempe;KAYU:bahan dari batang pohon;NAKHODA:pemimpin kapal;PILOT:menerbangkan pesawat;ARSITEK:perancang bangunan;PETANI:menanam padi;SABAR:tahan menunggu;JUJUR:berkata apa adanya;RAJIN:suka bekerja, lawan malas;HEMAT:tidak boros;RAMAH:mudah menyapa',
Sulit:'FOTOSINTESIS:tumbuhan membuat makanan dengan cahaya;EVAPORASI:penguapan air;KONDENSASI:uap menjadi air;EKOSISTEM:hubungan makhluk hidup dan lingkungan;METAMORFOSIS:perubahan bentuk hewan;GRAVITASI:gaya tarik bumi;ATMOSFER:lapisan udara bumi;KHATULISTIWA:garis lintang nol;ARKEOLOGI:ilmu peninggalan purbakala;DEMOKRASI:pemerintahan oleh rakyat;PROKLAMASI:pernyataan kemerdekaan;ALGORITMA:urutan langkah menyelesaikan masalah;ENKRIPSI:mengacak data agar aman;HIPOTESIS:dugaan sementara;ANALOGI:perbandingan dua hal yang mirip;EMPATI:ikut memahami perasaan orang lain;RESILIENSI:daya bangkit dari kesulitan;OPTIMIS:berpandangan penuh harapan;APRESIASI:penghargaan;KOLABORASI:kerja sama;INOVASI:pembaruan;KONSISTEN:tetap dan ajek;ABADI:sinonim kekal;LANGKA:sinonim jarang;MAHIR:sinonim terampil;SEMU:antonim nyata;GERSANG:antonim subur;LEGA:antonim sesak;CAKRAWALA:batas pandang langit;NUSANTARA:sebutan kepulauan Indonesia;PUSTAKA:kata lain kitab atau buku;RENJANA:rasa hati yang kuat;SWASTAMITA:pemandangan matahari terbenam'};
MN.games.push(['tk','🔠','Tebak Kata','3 tingkat, susun huruf'],['beda','🔍','Cari yang Beda','Santai tanpa skor']);
const sec=(id,t)=>$('#gmenu').insertAdjacentHTML('beforebegin',`<section id="${id}" data-g="x" class="sec" hidden><div class="wrap"><h2>${t}</h2><div class="card c" id="${id}b"></div></div></section>`);
sec('tk','Tebak Kata');sec('beda','Cari yang Beda');
let T=null;
let tkMenu=()=>{$('#tkb').innerHTML=`<details><summary>Cara bermain</summary><div><p>Susun huruf acak sesuai petunjuk, lalu tekan Jawab. Benar = 10 poin, atau 5 poin jika memakai bantuan. Tombol Kembali di atas membawamu ke menu.</p></div></details><div class="row cen">${Object.keys(TK).map(l=>`<button class="btn" data-l="${l}">${l}</button>`).join('')}</div><p class="mini">Skor terbaik: ${S.best.tk||0}</p>`};
let tkAsk=()=>{const[w,h]=T.q[T.i];let a;do a=shuf([...w]).join(' ');while(a.replace(/ /g,'')===w);T.hint=0;T.done=0;
 $('#tkb').innerHTML=`<p class="mini">Soal ${T.i+1}/${T.q.length} · Skor ${T.sc}</p><div class="result q">${a}</div><p>Petunjuk: ${h}</p><input id="tkIn" type="text" autocomplete="off"><div class="row cen"><button class="btn" data-a="ok">Jawab</button><button class="btn ghost" data-a="hint">Bantuan</button></div><div id="tkR" aria-live="polite"></div>`};
$('#tkb').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.l){T={q:shuf(TK[d.l].split(';').map(x=>x.split(':'))).slice(0,10),i:0,sc:0,ok:0};tkAsk()}
 else if(d.a==='hint'){T.hint=1;const w=T.q[T.i][0];$('#tkR').textContent=`Huruf awal ${w[0]}, ${w.length} huruf.`}
 else if(d.a==='ok'&&!T.done){const[w,h]=T.q[T.i],v=$('#tkIn').value.trim().toUpperCase();if(!v){toast('Isi jawabanmu dulu 🌷');return}T.done=1;const ok=v===w||tkAnagram(v,w);seru(ok);if(ok){T.ok++;T.sc+=T.hint?5:10}
  $('#tkR').innerHTML=`<p class="result">${ok?'Benar!':'Belum tepat.'} Jawabanmu: ${esc(v)}. Jawaban: <b>${w}</b>, petunjuknya "${h}".</p><button class="btn" data-a="next">Lanjut</button>`}
 else if(d.a==='next'){if(++T.i<T.q.length)tkAsk();else{S.best.tk=Math.max(S.best.tk||0,T.sc);mark();save();$('#tkb').innerHTML=`<h3>Selesai 🎉</h3><p>Skor ${T.sc} · Benar ${T.ok} · Salah ${T.q.length-T.ok} · ${Math.round(T.ok/T.q.length*100)}%</p><button class="btn" data-a="menu">Main lagi</button>`}}
 else if(d.a==='menu')tkMenu()};
tkMenu();
let beda=m=>{const p=pick([['🌸','🌺'],['🐱','🐯'],['🍓','🍒'],['⭐','🌟'],['💗','💖'],['🌙','🌜']]),n=R(0,15);$('#bedab').innerHTML=`<p>Ketuk satu simbol yang berbeda. Tanpa waktu, tanpa skor.</p><div class="grid4">${Array.from({length:16},(_,i)=>`<button data-ok="${+(i===n)}">${p[+(i===n)]}</button>`).join('')}</div><p aria-live="polite">${m||''}</p>`};
$('#bedab').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(+b.dataset.ok)beda('Ketemu! 🎉 Ini tantangan baru.');else toast('Belum, pelan-pelan saja 🌷')};
beda();

/* ===== Puzzle Games ===== */
MN.games.push(['puzzle','🧩','Puzzle Games','Jigsaw, angka, cocokkan, pola']);
sec('puzzle','Puzzle Games');
const PZ={
jig:['Jigsaw','Susun potongan gambar.','Ketuk dua potongan untuk menukarnya sampai gambar sama dengan contoh.'],
num:['Number Puzzle','Urutkan angka.','Ketuk angka di sebelah kotak kosong untuk menggesernya. Urutkan dari 1, kotak kosong di akhir.'],
mat:['Match Puzzle','Cari pasangan.','Buka dua kartu. Kalau berpasangan, kartunya tetap terbuka.'],
pat:['Pattern Puzzle','Tebak lanjutan pola.','Perhatikan urutannya, lalu pilih lanjutannya. Pilih 10 sampai 25 soal per sesi.']};
const THEME={'Bunga':'🌸🌷🌻🌿','Hewan lucu':'🐱🐰🐼🐥','Alam':'⛰️🌲🏞️🌤️','Laut':'🌊🐠🐚🏖️','Angkasa':'🌙⭐🪐🚀','Makanan':'🍓🍰🧋🍩','Benda':'📚☂️⏰🎒','Ilustrasi lucu':'🧸🎀🎈🦄','Kota':'🏙️🚌🌉🏠','Self-care':'🛁🕯️📖💗'};
const PAIR={'Simbol':['★','♠','♣','♥','♦','☀','☂','♫','✿','☯'],'Warna':['🔴','🟠','🟡','🟢','🔵','🟣','🟤','⚫','⚪','🟥'],'Bentuk':['▲','■','●','◆','⬟','⬢','★','✚','▬','◗'],
'Kata dan arti':['Happy=Senang','Calm=Tenang','Brave=Berani','Kind=Baik hati','Tired=Lelah','Rain=Hujan','Star=Bintang','Friend=Teman','Sleep=Tidur','Dream=Mimpi']};
let P={k:null,lv:1,th:null};
const box=()=>$('#puzzleb'),btn=(a,v,t,c='btn ghost sm')=>`<button class="${c}" data-${a}="${v}">${t}</button>`;
function pzHome(){P.k=null;box().innerHTML=`<div class="hubg">${Object.entries(PZ).map(([k,v])=>`<button class="gcard" data-k="${k}"><b>${v[0]}</b><small>${v[1]}</small></button>`).join('')}</div>`}
function pzSet(){const[t,d,how]=PZ[P.k],th=P.k==='jig'?THEME:P.k==='mat'?PAIR:null;if(th&&!th[P.th])P.th=Object.keys(th)[0];
 box().innerHTML=`<h3>${t}</h3><p>${d}</p><details><summary>Cara bermain</summary><div><p>${how} Tombol Petunjuk membantu kalau bingung. Santai saja, tidak ada batas waktu.</p></div></details>${th?`<label>Tema<select id="pzTh">${Object.keys(th).map(n=>`<option ${n===P.th?'selected':''}>${n}</option>`).join('')}</select></label>`:''}<p>Pilih level (1 termudah, 5 tersulit):</p><div class="row cen">${[1,2,3,4,5].map(n=>btn('lv',n,'Level '+n,'btn')).join('')}</div>${btn('a','home','← Menu puzzle')}`}
function art(){const e=[...new Intl.Segmenter().segment(THEME[P.th])].map(x=>x.segment),c=['#ffd1e3','#e4d4ff','#cfe8ff','#ffe4c7'];
 let s='';for(let y=0;y<4;y++)for(let x=0;x<4;x++)s+=`<rect x="${x*100}" y="${y*100}" width="100" height="100" fill="${c[(x+2*y+(y>1))%4]}"/><text x="${x*100+50}" y="${y*100+68}" font-size="${44+(x*y%3)*12}" text-anchor="middle">${e[(x+y*3)%e.length]}</text>`;
 return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">${s}<path d="M0 ${260}Q200 80 400 300" fill="none" stroke="#b15bd6" stroke-width="10"/></svg>`)}")`}
function gen(l){let q,a,why;
 if(l===2&&rnd()<.5){const s=shuf(['🌸','⭐','💗','🌙','🍀','🎀']).slice(0,3);q=[0,1,2,0,1,2,0].map(i=>s[i]);a=s[1];why='Tiga simbol berulang dengan urutan yang sama.';return{q,a,why,o:shuf(s)}}
 const s=R(1,20),d=R(2,12);let n;
 if(l===1){n=i=>s+d*i;why=`Setiap langkah ditambah ${d}.`}
 else if(l===2){n=i=>100+s-d*i;why=`Setiap langkah dikurangi ${d}.`}
 else if(l===3){const m=R(2,3),t=(s-1)%13+1;n=i=>t*m**i;why=`Setiap angka dikali ${m}.`}
 else if(l===4){const e=d+R(1,4);n=i=>i%2?50-e*(i>>1):s+d*(i>>1);why=`Ada dua deret berselang-seling: posisi ganjil ditambah ${d}, posisi genap (mulai 50) dikurangi ${e}.`}
 else{n=i=>s+d*i*(i+1)/2;why=`Selisihnya terus naik: ${d}, ${2*d}, ${3*d}, dan seterusnya.`}
 q=[0,1,2,3,4,5].map(n);a=n(6);return{q,a,why,o:shuf([a,a+d,a-1,a+d+1])}}
function start(){const L=P.lv;P.mv=0;P.hn=0;P.done=0;P.sel=[];
 if((P.k==='jig'||P.k==='rel')){P.n=[3,4,5,6,8][L-1];const g=[...Array(P.n*P.n).keys()];do P.t=shuf(g);while(P.t.every((v,i)=>v===i));P.img=art()}
 else if(P.k==='num'){P.n=[3,3,4,4,5][L-1];const n=P.n;do{P.t=[...Array(n*n).keys()].map(i=>(i+1)%(n*n));let prev=-1;for(let m=[20,150,80,400,600][L-1];m--;){const z=P.t.indexOf(0),c=pick(near(z).filter(i=>i!==prev));[P.t[z],P.t[c]]=[P.t[c],P.t[z]];prev=z}}while(solved())}
 else if(P.k==='mat'){const set=shuf(PAIR[P.th]).slice(0,[3,4,6,8,10][L-1]);P.t=shuf(set.flatMap((x,id)=>{const[a,b]=x.split('=');return[{id,v:a},{id,v:b||a}]}));P.got=[]}
 else{P.qs=[];const seen=new Set();for(let i=0;P.qs.length<PN()&&i<3000;i++){const x=gen(i<1500?L:Math.max(1,L-1)),k=x.q.join();if(!seen.has(k)){seen.add(k);P.qs.push(x)}}P.i=0;P.ok=0;P.ans=null}
 draw()}
const near=z=>{const n=P.n;return[z-n,z+n,z%n?z-1:-1,z%n<n-1?z+1:-1].filter(i=>i>=0&&i<n*n)};
const solved=()=>P.k==='num'?P.t.every((v,i)=>v===(i+1)%P.t.length):(P.k==='jig'||P.k==='rel')?P.t.every((v,i)=>v===i):P.got.length===P.t.length;
function draw(msg=''){let h='',info='';const n=P.n;
 if((P.k==='jig'||P.k==='rel')){info=`Pas: ${P.t.filter((v,i)=>v===i).length}/${n*n} · Langkah ${P.mv}`;
  h=`<p>Contoh:</p><div style="width:120px;height:120px;margin:auto;background:${P.img.replace(/"/g,"'")};background-size:100%"></div><div class="pz" style="grid-template-columns:repeat(${n},1fr)">${P.t.map((v,i)=>`<button data-i="${i}" aria-label="Potongan ${i+1}" class="${P.sel.includes(i)?'sel':''}" style="background:${P.img.replace(/"/g,"'")} ${(v%n)/(n-1)*100}% ${(v/n|0)/(n-1)*100}% / ${n*100}%"></button>`).join('')}</div>`}
 else if(P.k==='num'){info=`Pas: ${P.t.filter((v,i)=>v&&v===i+1).length}/${n*n-1} · Langkah ${P.mv}`;
  h=`<div class="pz" style="grid-template-columns:repeat(${n},1fr)">${P.t.map((v,i)=>`<button data-i="${i}" class="${v?'':'gap'}">${v||''}</button>`).join('')}</div>`}
 else if(P.k==='mat'){info=`Pasangan: ${P.got.length/2}/${P.t.length/2} · Percobaan ${P.mv}`;
  h=`<div class="pz" style="grid-template-columns:repeat(${P.t.length>12?4:3},1fr)">${P.t.map((c,i)=>{const open=P.got.includes(i)||P.sel.includes(i);return`<button data-i="${i}" style="font-size:${c.v.length>2?'.85rem':'1.8rem'}">${open?c.v:'?'}</button>`}).join('')}</div>`}
 else{const q=P.qs[P.i];info=`Soal ${P.i+1}/${P.qs.length} · Benar ${P.ok}`;
  h=`<div class="result q">${q.q.join(' , ')} , ?</div><div class="row cen">${q.o.map(o=>btn('o',o,o,'btn')).join('')}</div>${P.ans!==null?`<p class="result">${String(q.a)===P.ans?'Benar!':'Belum tepat.'} Jawabanmu ${P.ans}, jawabannya ${q.a}. ${q.why}</p>${btn('a','next','Lanjut','btn')}`:''}`}
 box().innerHTML=`<h3>${PZ[P.k][0]} · Level ${P.lv}</h3><p class="mini">${info}</p>${h}<p aria-live="polite">${msg}</p><div class="row cen">${btn('a','hint','Petunjuk')}${btn('a','again','Ulangi (acak baru)')}${btn('a','set','Ganti level')}${btn('a','home','← Menu puzzle')}</div>`}
function finish(t){P.done=1;mark();save();box().innerHTML=`<h3>Berhasil 🎉</h3><p>${PZ[P.k][0]} level ${P.lv}. ${t} Petunjuk dipakai ${P.hn} kali.</p><div class="row cen">${btn('a','again','Main lagi','btn')}${btn('a','set','Ganti level')}${btn('a','home','← Menu puzzle')}</div>`}
function hint(){P.hn++;const $$=i=>box().querySelector(`[data-i="${i}"]`);let m,ids=[];
 if((P.k==='jig'||P.k==='rel')){const i=P.t.findIndex((v,i)=>v!==i);ids=[i,P.t.indexOf(i)];m='Tukar dua potongan yang bergaris putus-putus.'}
 else if(P.k==='num'){const v=P.t.findIndex((v,i)=>v!==(i+1)%P.t.length)+1;ids=[P.t.indexOf(v)];m=`Fokus dulu membawa angka ${v} ke tempatnya.`}
 else if(P.k==='mat'){const i=P.sel.length===1?P.sel[0]:P.t.findIndex((c,i)=>!P.got.includes(i));ids=[i,P.t.findIndex((c,j)=>j!==i&&c.id===P.t[i].id)];m='Dua kartu bergaris putus-putus berpasangan.'}
 else m=['Cari selisih antarangka.','Lihat apa yang berubah atau berulang.','Coba bagi angka dengan angka sebelumnya.','Pisahkan posisi ganjil dan genap.','Hitung selisihnya, lalu lihat pola selisih itu.'][P.lv-1];
 draw(m);ids.forEach(i=>$$(i).classList.add('hint'))}
box().onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.k){P.k=d.k;pzSet()}
 else if(d.lv){const t=$('#pzTh');if(t)P.th=t.value;const u=$('#pzN');if(u)P.size=+u.value;P.lv=+d.lv;start()}
 else if(d.a){if(d.a==='home')pzHome();else if(d.a==='set')pzSet();else if(d.a==='again')start();else if(d.a==='hint'){if(!P.done)hint()}else if(++P.i<P.qs.length){P.ans=null;draw()}else finish(`Benar ${P.ok} dari ${P.qs.length}.`)}
 else if(d.o!==undefined){if(P.ans!==null)return;P.ans=d.o;const ok=d.o===String(P.qs[P.i].a);if(ok)P.ok++;seru(ok);draw()}
 else if(d.i!==undefined){const i=+d.i;
  if(P.k==='num'){const z=P.t.indexOf(0);if(!near(z).includes(i))return;[P.t[z],P.t[i]]=[P.t[i],P.t[z]];P.mv++}
  else if((P.k==='jig'||P.k==='rel')){if(!P.sel.length)P.sel=[i];else{const j=P.sel[0];if(i!==j){[P.t[i],P.t[j]]=[P.t[j],P.t[i]];P.mv++}P.sel=[]}}
  else{if(P.got.includes(i)||P.sel.includes(i))return;if(P.sel.length===2)P.sel=[];P.sel.push(i);if(P.sel.length===2){P.mv++;const[a,c]=P.sel;if(P.t[a].id===P.t[c].id){P.got.push(a,c);P.sel=[]}}}
  if(solved())finish(`Selesai dalam ${P.mv} ${P.k==='mat'?'percobaan':'langkah'}.`);else draw()}};
pzHome();

/* ===== Word, Picture, Logic, Relaxing Puzzle ===== */
Object.assign(PZ,{
word:['Word Puzzle','Huruf, kata, dan kalimat.','Baca soalnya, lalu pilih jawaban yang tepat. Pilih 10 sampai 25 soal per sesi.'],
pic:['Picture Puzzle','Amati dan cocokkan gambar.','Perhatikan gambarnya, lalu pilih jawaban. Pilih 10 sampai 25 soal per sesi.'],
log:['Logic Puzzle','Pakai penalaranmu.','Baca petunjuk dengan teliti, lalu pilih jawaban. Pilih 10 sampai 25 soal per sesi.'],
rel:['Relaxing Puzzle','Susun warna dengan santai.','Ketuk dua kotak untuk menukar. Urutkan warna dari paling muda (kiri atas) ke paling tua (kanan bawah). Tanpa waktu dan skor.']});
const TH={jig:THEME,mat:PAIR,word:{'Huruf acak':1,'Huruf hilang':1,'Susun kalimat':1},pic:{'Cari yang sama':1,'Bayangan':1,'Temukan bedanya':1,'Potongan hilang':1},log:{'Urutan tinggi':1,'Yang tidak sekelompok':1,'Hubungan benda':1}};
const E3=['Easy','Normal','Hard'],PLV={jig:['Easy (9)','Normal (16)','Normal (25)','Hard (36)','Hard (64)'],num:['Easy 3×3','Easy+ 3×3','Normal 4×4','Normal+ 4×4','Hard 5×5'],mat:['1','2','3','4','5'],pat:['1','2','3','4','5'],word:E3,pic:E3,log:E3,rel:E3};
pzSet=()=>{const[t,d,how]=PZ[P.k],th=TH[P.k];if(th&&!th[P.th])P.th=Object.keys(th)[0];
 box().innerHTML=`<h3>${t}</h3><p>${d}</p><details><summary>Cara bermain</summary><div><p>${how} Tombol Petunjuk membantu kalau bingung.</p></div></details>${th?`<label>Tema<select id="pzTh">${Object.keys(th).map(n=>`<option ${n===P.th?'selected':''}>${n}</option>`).join('')}</select></label>`:''}${isQ()||P.k==='pat'?`<label>Jumlah soal<select id="pzN">${[10,15,20,25].map(n=>`<option ${n===PN()?'selected':''}>${n}</option>`).join('')}</select></label>`:''}<p>Pilih tingkat untuk mulai:</p><div class="row cen">${PLV[P.k].map((n,i)=>btn('lv',i+1,n,'btn')).join('')}</div>${btn('a','home','← Menu puzzle')}`};
const SEN=[['Aku minum air putih','Kami membaca buku baru','Ibu memasak sayur bayam','Adik bermain di taman','Kucing itu tidur nyenyak','Hari ini sangat cerah'],
['Setiap pagi aku menyiram bunga di halaman','Kakak sedang menulis jurnal di kamarnya','Kami berjalan santai sambil menikmati udara sore','Dia menabung sedikit demi sedikit untuk membeli sepeda','Perpustakaan sekolah buka setiap hari Senin sampai Jumat','Ayah memperbaiki kursi yang patah di teras'],
['Walaupun hujan turun deras, mereka tetap berangkat ke sekolah','Kita perlu beristirahat supaya tubuh dan pikiran kembali segar','Setelah menyelesaikan tugasnya, Rani membantu ibu menyiapkan makan malam','Jika kamu merasa lelah, tidak apa-apa mengambil jeda sebentar','Buku yang dipinjam dari perpustakaan harus dikembalikan tepat waktu','Semakin sering berlatih, semakin mudah kita memahami pelajaran']];
const ODD=[['apel,jeruk,mangga|kursi','merah,biru,hijau|meja','kucing,anjing,sapi|sepeda','sendok,garpu,piring|sepatu','mata,hidung,telinga|awan','guru,dokter,petani|pensil'],
['paus,lumba-lumba,kelelawar|hiu','Merkurius,Venus,Mars|Bulan','gitar,biola,kecapi|seruling','2,3,5|9','Jawa,Sumatra,Sulawesi|Toba','bayam,kangkung,sawi|wortel'],
['16,25,36|45','Jakarta,Tokyo,Bangkok|Sydney','emas,besi,tembaga|intan','katak,salamander,kodok|kadal','11,13,17|21','Senin,Rabu,Jumat|Maret']];
const ANA=[['Burung:sarang = Lebah:?|sarang lebah|kandang|kolam','Panas:dingin = Siang:?|malam|pagi|terang','Kaki:sepatu = Tangan:?|sarung tangan|topi|sabuk','Ikan:air = Burung:?|udara|tanah|api','Pensil:menulis = Gunting:?|memotong|mengelem|mengecat'],
['Dokter:pasien = Guru:?|murid|buku|kelas','Benih:pohon = Telur:?|ayam|sarang|bulu','Termometer:suhu = Timbangan:?|berat|panjang|waktu','Buku:perpustakaan = Lukisan:?|galeri|apotek|bengkel','Haus:minum = Lapar:?|makan|tidur|mandi'],
['Kata:kalimat = Nada:?|lagu|suara|alat musik','Arsitek:denah = Komponis:?|partitur|panggung|biola','Kompas:arah = Barometer:?|tekanan udara|kelembapan|kecepatan','Hipotesis:diuji = Undangan:?|dijawab|diukur|ditanam','Ulat:kupu-kupu = Berudu:?|katak|ikan|kadal']];
const Q={};
const take=(key,bank,n=5)=>{let q=Q[key]||[];if(q.length<n)q=q.concat(shuf(bank.filter(x=>!q.includes(x))));Q[key]=q.slice(n);return q.slice(0,n)};
const mc=(q,a,wrong,why,tip)=>({q,a,o:shuf([a,...wrong]),why,tip});
function words(th,l){if(th==='Susun kalimat')return take('s'+l,SEN[l],PN()).map(s=>{const w=s.split(' '),bad=new Set();for(let i=0;i<300&&bad.size<2;i++){const y=shuf(w);if(y.every((t,j)=>!j||!s.includes(y[j-1]+' '+t)))bad.add(y.join(' '))}return mc('Susunan mana yang benar?<br><small>'+shuf(w).join(' / ')+'</small>',s,[...bad],'Kalimat itu mengikuti urutan yang wajar: '+s+'.',`Kalimatnya diawali "${w[0]}".`)});
 const all=tkBank('Campuran',l,25).map(x=>x.split(':'));
 return take(th+l,all.map(x=>x.join(':')),PN()).map(x=>x.split(':')).map(([w,h])=>{const others=shuf(all.filter(x=>x[0]!==w)).slice(0,3).map(x=>x[0]);let q;
  if(th==='Huruf acak'){let s;do s=shuf([...w]).join(' ');while(s.replace(/ /g,'')===w);q=`${s}<br><small>Petunjuk: ${h}</small>`}
  else{const hide=new Set(shuf([...w].map((_,i)=>i)).slice(0,l+1));q=`${[...w].map((c,i)=>hide.has(i)?'_':c).join(' ')}<br><small>Petunjuk: ${h}</small>`}
  return mc(q,w,others,`${w}: ${h}.`,`Huruf awalnya ${w[0]}.`)})}
const PICS=['🌸','🍓','⭐','🐱','🌙','🎀','🍋','🐢','☂️','🧸','🚲','🔑'];
function pics(th,l){return Array.from({length:PN()},()=>{const k=3+l,s=shuf(PICS);
 if(th==='Bayangan')return mc(`<span style="font-size:4rem;filter:brightness(0) drop-shadow(0 0 2px #fff)">${s[0]}</span><br><small>Bayangan siapa ini?</small>`,s[0],s.slice(1,3+l),`Bentuk bayangannya cocok dengan ${s[0]}.`,'Perhatikan garis luar bentuknya.');
 if(th==='Cari yang sama'){const a=s.slice(0,k),bad=new Set();while(bad.size<1+l){const b=[...a],i=R(0,k-2);if(bad.size%2)[b[i],b[i+1]]=[b[i+1],b[i]];else b[i]=s[k+R(0,3)];bad.add(b.join(''))}return mc(`Mana yang sama persis?<br>${a.join('')}`,a.join(''),[...bad],'Hanya pilihan itu yang gambar dan urutannya sama.','Cocokkan satu per satu dari kiri.')}
 if(th==='Temukan bedanya'){const a=s.slice(0,k+1),b=[...a],i=R(0,k);b[i]=s[k+2];return mc(`Gambar nomor berapa yang berbeda?<br>${a.join(' ')}<br>${b.join(' ')}`,String(i+1),shuf([...a.keys()].filter(x=>x!==i)).slice(0,3).map(x=>String(x+1)),`Posisi ${i+1}: ${a[i]} berubah jadi ${b[i]}.`,`Cek separuh ${i<=k/2?'kiri':'kanan'}.`)}
 const p=s.slice(0,l+2),len=p.length*2+2,m=R(1,len-2),row=Array.from({length:len},(_,i)=>p[i%p.length]),a=row[m];row[m]='❓';
 return mc(`Potongan mana yang hilang?<br>${row.join(' ')}`,a,s.filter(x=>x!==a).slice(0,3),`Urutan ${p.join(' ')} berulang.`,`Polanya terdiri dari ${p.length} gambar.`)})}
function logic(th,l){if(th==='Yang tidak sekelompok'){const why=[['buah','warna','hewan','alat makan','bagian tubuh','profesi'],['mamalia','planet','alat musik berdawai','bilangan prima','pulau','sayuran daun'],['bilangan kuadrat','ibu kota negara','logam','amfibi','bilangan prima','nama hari']];
  return take('o'+l,ODD[l]).map(x=>{const[g,a]=x.split('|'),cat=why[l][ODD[l].indexOf(x)];return mc('Mana yang tidak sekelompok?',a,g.split(','),`Tiga lainnya termasuk ${cat}; ${a} bukan.`,`Cari tiga yang termasuk ${cat}.`)})}
 if(th==='Hubungan benda')return take('a'+l,ANA[l]).map(x=>{const[q,a,...w]=x.split('|');return mc(q,a,w,`Hubungan pasangan pertama sama dengan hubungan menuju "${a}".`,'Ucapkan hubungan pasangan pertama dalam satu kalimat.')});
 return Array.from({length:PN()},()=>{const n=shuf(['Ani','Bela','Cici','Dina','Eka','Fani']).slice(0,3+l),clue=shuf(n.slice(1).map((x,i)=>`${n[i]} lebih tinggi dari ${x}`)),i=R(0,n.length-1);
  return mc(`${clue.join('. ')}.<br>Siapa tertinggi ke-${i+1}?`,n[i],n.filter((_,j)=>j!==i).slice(0,3),`Urutan dari tertinggi: ${n.join(', ')}.`,'Cari nama yang tidak pernah disebut lebih pendek dari siapa pun. Itu yang tertinggi.')})}
const start1=start,draw1=draw,hint1=hint,isQ=()=>['word','pic','log'].includes(P.k);
start=()=>{if(!isQ()&&P.k!=='rel')return start1();P.mv=0;P.hn=0;P.done=0;P.sel=[];
 if(P.k==='rel'){P.n=P.lv+2;const g=[...Array(P.n*P.n).keys()];do P.t=shuf(g);while(P.t.every((v,i)=>v===i))}
 else{P.qs=({word:words,pic:pics,log:logic})[P.k](P.th,P.lv-1);P.i=0;P.ok=0;P.ans=null}
 draw()};
draw=(msg='')=>{if(!isQ()&&P.k!=='rel')return draw1(msg);let h,info;
 if(P.k==='rel'){const n=P.n;info=`Pas: ${P.t.filter((v,i)=>v===i).length}/${n*n}`;h=`<div class="pz" style="grid-template-columns:repeat(${n},1fr)">${P.t.map((v,i)=>`<button data-i="${i}" aria-label="Warna ke-${v+1}" class="${P.sel.includes(i)?'sel':''}" style="background:hsl(320 70% ${92-v*60/(n*n-1)}%)"></button>`).join('')}</div>`}
 else{const q=P.qs[P.i];info=`Soal ${P.i+1}/${P.qs.length} · Benar ${P.ok}`;h=`<div class="result q">${q.q}</div><div class="row cen">${q.o.map(o=>btn('o',o,o,'btn')).join('')}</div>${P.ans!==null?`<p class="result">${q.a===P.ans?'Benar!':'Belum tepat.'} Jawabanmu: ${P.ans}. Jawaban benar: ${q.a}. ${q.why}</p>${btn('a','next','Lanjut','btn')}`:''}`}
 box().innerHTML=`<h3>${PZ[P.k][0]} · ${PLV[P.k][P.lv-1]}</h3><p class="mini">${info}</p>${h}<p aria-live="polite">${msg}</p><div class="row cen">${btn('a','hint','Petunjuk')}${btn('a','again','Ulangi')}${btn('a','set','Ganti level')}${btn('a','home','← Menu puzzle')}</div>`};
hint=()=>{if(isQ()){P.hn++;return draw(P.qs[P.i].tip)}hint1()};
pzHome();

/* ===== Kotak pemisah huruf ===== */
const tiles=a=>`<span class="tiles">${[...a].map(c=>`<b>${c}</b>`).join('')}</span>`;
const words1=words;
words=(th,l)=>words1(th,l).map(x=>({...x,q:th==='Susun kalimat'?x.q.replace(/<small>(.*)<\/small>/,(_,s)=>`<span class="tiles">${s.split(' / ').map(w=>`<b>${w}</b>`).join('')}</span>`):x.q.replace(/^[^<]+/,s=>tiles(s.replace(/ /g,'')))}));

/* ===== Tebak Kata berkategori ===== */
const KAT={
Hewan:['KUDA SAPI AYAM BEBEK KATAK SEMUT ULAR RUSA IKAN SINGA','HARIMAU KELINCI JERAPAH BUAYA MERPATI KELELAWAR BERUANG LUMBA PENYU TUPAI','TRENGGILING BUNGLON CENDERAWASIH ORANGUTAN KOMODO LANDAK BERANGBERANG PLATIPUS KASUARI ANOA'],
Makanan:['NASI ROTI TAHU TEMPE SUSU MADU KEJU SOTO SATE BUBUR','MARTABAK SEMANGKA ALPUKAT PEPAYA RENDANG SINGKONG KETOPRAK MANGGIS DURIAN BROKOLI','KLEPON SERABI PEMPEK RAWON PAPEDA KEDONDONG BELIMBING ASINAN WAJIK LEMPER'],
Profesi:['GURU DOKTER PETANI PILOT SOPIR KOKI POLISI PERAWAT NELAYAN PENARI','ARSITEK APOTEKER PENULIS PELUKIS NAKHODA WARTAWAN PENJAHIT PEDAGANG MASINIS BIDAN','PUSTAKAWAN ASTRONOM ARKEOLOG NOTARIS KURATOR PENERJEMAH AKUNTAN SUTRADARA PEMAHAT PEMANDU'],
Alam:['AWAN HUJAN BULAN BINTANG LAUT SUNGAI POHON BATU PASIR ANGIN','PELANGI GUNUNG DANAU PULAU EMBUN HUTAN LEMBAH OMBAK KARANG GERHANA','KHATULISTIWA ATMOSFER STALAKTIT CAKRAWALA GLETSER SABANA MANGROVE DELTA PALUNG NEBULA']};
const LVN=['Mudah','Sedang','Sulit'],CLUE={Hewan:'Nama hewan',Makanan:'Makanan, minuman, atau buah',Profesi:'Nama pekerjaan',Alam:'Berkaitan dengan alam'};
tkMenu=()=>{$('#tkb').innerHTML=`<details><summary>Cara bermain</summary><div><p>Pilih kategori dan tingkat. Susun kotak huruf yang diacak, ketik jawabannya, lalu tekan Jawab. Benar 10 poin, atau 5 poin jika memakai Bantuan (huruf awal). Pilih 10 sampai 25 soal per sesi.</p></div></details><label>Kategori<select id="tkCat">${['Campuran',...Object.keys(KAT)].map(c=>`<option>${c}</option>`).join('')}</select></label><label>Jumlah soal<select id="tkN">${[10,15,20,25].map(n=>`<option>${n}</option>`).join('')}</select></label><div class="row cen">${LVN.map(l=>`<button class="btn" data-k="${l}">${l}</button>`).join('')}</div><p class="mini">Skor terbaik: ${S.best.tk||0}</p>`};
tkAsk=()=>{const[w,h]=T.q[T.i];let a;do a=shuf([...w]).join('');while(a===w);T.hint=0;T.done=0;
 $('#tkb').innerHTML=`<p class="mini">${T.cat} · Soal ${T.i+1}/${T.q.length} · Skor ${T.sc}</p><div class="result q">${tiles(a)}</div><p>Petunjuk: ${h} (${w.length} huruf)</p><input id="tkIn" type="text" autocomplete="off"><div class="row cen"><button class="btn" data-a="ok">Jawab</button><button class="btn ghost" data-a="hint">Bantuan</button><button class="btn ghost" data-a="menu">Ganti kategori</button></div><div id="tkR" aria-live="polite"></div>`};
const tkClick=$('#tkb').onclick;
$('#tkb').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return tkClick(e);const c=$('#tkCat').value,l=LVN.indexOf(b.dataset.k),n=+$('#tkN').value,bank=tkBank(c,l,n);
 T={cat:c+' '+LVN[l],q:take('tk'+c+l,bank,n).map(x=>x.split(':')),i:0,sc:0,ok:0};tkAsk()};
tkMenu();

/* ===== Cari yang Beda: 50+ pasangan ===== */
const BD='🌸🌺 🐱🐯 🍓🍒 ⭐🌟 💗💖 🌙🌜 🐶🐺 🐰🐹 🐻🐼 🐸🐢 🐥🐤 🐝🐞 🦋🐛 🐠🐟 🐬🐳 🌻🌼 🌷🌹 🌿🍀 🌲🌳 🍁🍂 🍎🍅 🍊🍑 🍋🍌 🍉🍈 🍇🫐 🍪🍩 🍰🧁 🍭🍬 🍞🥐 🍙🍘 ☕🍵 🥤🧋 🎈🎀 🎁📦 📕📗 ✏️🖊️ ⏰⌚ 🔑🗝️ 👟👞 👒🎩 🚗🚕 🚌🚎 ✈️🛩️ 🚲🛴 🏠🏡 ☀️🌞 ⛅🌥️ ❄️✳️ 🔵🟣 🟠🟡 😊☺️ 😄😁 💐🌾'.split(' ').map(s=>[...new Intl.Segmenter().segment(s)].map(x=>x.segment));
beda=m=>{const p=take('bd',BD,1)[0],n=R(0,15);$('#bedab').innerHTML=`<p>Ketuk satu simbol yang berbeda. Tanpa waktu, tanpa skor.</p><div class="grid4">${Array.from({length:16},(_,i)=>`<button data-ok="${+(i===n)}">${p[+(i===n)]}</button>`).join('')}</div><p aria-live="polite">${m||''}</p>`};
beda();

/* ===== Panduan tiap game ===== */
const GUIDE={emoji:'Pilih jumlah soal dan tingkat, lalu tebak arti emoji. Di Expert, ketik sendiri jawabannya dengan bantuan huruf awal.',math:'Pilih jenis permainan dan tingkat. Pilih atau ketik jawaban, lalu periksa. Skor muncul di atas soal.',english:'Pilih jenis permainan dan tingkat. Jawab satu per satu, lalu baca penjelasannya.',gardensec:'Pilih alat, lalu ketuk petak tanah: Cangkul, Tanam, Siram, tunggu tumbuh, lalu Panen. Siram lagi kalau muncul tanda air, dan basmi hama kalau ada ulat. Koin panen dipakai membeli benih.',moodgames:'Pilih permainan, tekan tombol mulai, lalu ketuk sesuai petunjuk. Santai saja.',stress:'Pecahkan gelembung atau coba Misi warna, ikuti irama napas, ambil Kartu Tenang, atau tulis kekhawatiran lalu lepaskan. Berhenti kapan saja.',fun:'Tersedia game klasik. Ikuti petunjuk di tiap kartu.',beda:'Pilih panjang sesi dan tingkat, lalu cari satu simbol yang berbeda. Makin tinggi tingkatnya, makin banyak kotaknya dan makin singkat waktunya.'};
for(const k in GUIDE){const h=$('#'+k+' h2');if(h)h.insertAdjacentHTML('afterend',`<details><summary>📖 Panduan bermain</summary><div><p>${GUIDE[k]}</p></div></details>`)}

/* ===== Self-Care Girl Quiz: 15 pertanyaan dalam 6 bagian ===== */
const QSEC=[['Kebiasaan Sehari-hari',[4,5,23,26]],['Perasaan dan Emosi',[0,2,7,15,17,20]],['Cara Mengisi Energi',[1,3,16]],['Waktu Istirahat',[6,9,13,18,19]],['Hubungan Sosial',[8,10,11,22]],['Gaya Self-Care',[12,14,21,24,25]]];
const QORD=QSEC.flatMap(([s,a])=>a.map(i=>[s,i])),qzr1=qzr;let ans=[];
qzr=()=>{if(qz.i<0||qz.i>=QORD.length)return qzr1();const[s,i]=QORD[qz.i],q=QZ2[i];
 $('#qz').innerHTML=`<div class="bar"><i style="width:${qz.i/QORD.length*100}%"></i></div><p class="mini">Pertanyaan ${qz.i+1} dari ${QORD.length}</p><h4>${s}</h4><h3>${q[0]}</h3>${q.slice(1).map((o,j)=>`<button class="btn ghost sm" style="display:block;width:100%;margin:6px 0" data-q="${j}">${o}</button>`).join('')}${qz.i?'<button class="btn sm" data-q="back">← Sebelumnya</button>':''}`};
$('#qz').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const v=b.dataset.q;
 if(v==='start'){qz={i:0,s:Array(12).fill(0)};ans=[]}else if(v==='back')qz.i--;else{ans[qz.i]=+v;qz.i++;if(qz.i===QORD.length){qz.s=Array(12).fill(0);ans.forEach((a,n)=>qz.s[(QORD[n][1]%3)*4+a]++)}}qzr()};

/* ===== Mood Solutions: aktivitas tambahan ===== */
const base=ACT.length;
ACT.push(...`Menggambar bebas|Coret bentuk dan warna apa saja tanpa target bagus.|Menyalurkan rasa|10
Rapikan satu sudut|Pilih satu laci atau meja, rapikan itu saja.|Memberi rasa selesai|10
Tulis tiga hal baik|Catat tiga hal kecil yang berjalan lumayan hari ini.|Melihat sisi lain hari ini|5
Surat tak dikirim|Tulis semua yang ingin kamu katakan, simpan atau buang.|Melegakan unek-unek|15
Kenali lima indra|Sebut 5 yang dilihat, 4 diraba, 3 didengar, 2 dicium, 1 dirasa.|Membawa pikiran ke saat ini|5
Jeda dari layar|Letakkan HP di ruangan lain sebentar.|Mengurangi rangsangan|20
Buat minuman hangat|Seduh minuman kesukaanmu dan nikmati pelan.|Memberi jeda nyaman|10
Daftar satu langkah|Tulis satu langkah terkecil yang bisa dilakukan sekarang.|Memudahkan memulai|3
Menyiram tanaman|Rawat tanaman sambil memperhatikan daunnya.|Menenangkan lewat rutinitas|10
Memasak sederhana|Buat camilan mudah yang kamu suka.|Memberi rasa mampu|25
Menari satu lagu|Putar lagu ceria dan bergerak sesukamu.|Menambah energi|4
Baca beberapa halaman|Pilih bacaan ringan dan nikmati tanpa target.|Mengalihkan pikiran|15
Mandi hangat|Mandi pelan dan pakai pakaian bersih yang nyaman.|Menyegarkan diri|15
Lihat foto kenangan|Pilih foto yang membuatmu hangat, ingat ceritanya.|Mengingat momen baik|10
Bicara lembut pada diri|Ucapkan hal yang akan kamu katakan ke sahabatmu.|Mengurangi menyalahkan diri|3
Bantu hal kecil|Lakukan satu kebaikan ringan untuk orang lain.|Merasa terhubung dan berarti|10
Rencanakan hal dinanti|Jadwalkan satu kegiatan kecil minggu ini.|Memberi sesuatu untuk ditunggu|10
Duduk di luar|Nikmati udara dan langit tanpa melakukan apa-apa.|Memberi ruang bernapas|10
Kerajinan tangan|Lipat kertas, merangkai manik, atau merajut.|Melatih fokus dengan santai|20
Tidur sebentar|Rebahan 20 menit dengan alarm.|Memulihkan tenaga|20
Pisahkan kendali|Bagi kertas: bisa kuubah dan tidak bisa kuubah.|Mengarahkan tenaga|10
Minta bantuan jelas|Katakan ke orang tepercaya bantuan apa yang kamu perlukan.|Meringankan beban|5
Pereda rahang dan bahu|Kendurkan rahang, turunkan bahu, hembuskan pelan.|Melepas tegang|2
Playlist suasana|Susun lima lagu yang cocok, akhiri dengan yang ringan.|Menemani perubahan suasana|15`.split('\n'));
/* urutan sama dengan 20 situasi SOLC */
'21,23,27,34,35,39|24,25,43,41,38,26|43,26,38,25,27,31|25,37,41,43,27,29|41,28,25,26,38,32|34,36,29,42,37,44|30,39,22,31,37,32|37,28,35,23,34,40|41,42,28,26,43,33|24,23,35,38,34,29|24,33,27,39,44,38|23,35,34,42,36,32|40,26,33,38,29,27|28,26,22,43,41,27|31,33,37,29,30,44|25,43,38,44,32,27|33,27,40,26,38,35|33,27,40,44,32,42|36,34,30,37,31,29|32,39,38,26,44,21'.split('|').forEach((s,i)=>SOLC[i][1].push(...s.split(',').map(n=>base+(n-21))));
sol2();

/* ===== Bye Bye Bad Mood: situasi tambahan ===== */
BB.push(...`Nilai atau hasil mengecewakan|Harapan tinggi membuat hasil terasa berat|Beri waktu untuk kecewa;Lihat satu bagian yang sudah baik;Catat satu hal untuk diperbaiki;Tanya guru atau teman|Menyebut dirimu bodoh|Satu nilai tidak mengukur seluruh dirimu.
Gugup sebelum ujian atau presentasi|Tubuh bersiap menghadapi hal yang dianggap penting|Siapkan poin utama;Latihan singkat;Napas pelan dengan hembusan panjang;Datang lebih awal|Begadang dan minum banyak kopi|Gugup tidak berarti kamu tidak siap.
Iri setelah melihat media sosial|Kita membandingkan diri dengan potongan terbaik orang lain|Tutup aplikasi sebentar;Sembunyikan akun yang memicu;Catat yang kamu inginkan;Lakukan satu langkah ke sana|Terus menggulir sambil membandingkan|Jalanmu punya waktunya sendiri.
Dikritik orang|Kritik bisa terasa menyerang diri|Tenangkan diri dulu;Pisahkan cara penyampaian dan isinya;Ambil yang berguna;Minta contoh bila kurang jelas|Membalas saat panas|Tidak semua komentar harus kamu simpan.
Merasa bersalah setelah berbuat salah|Kamu peduli pada dampaknya|Akui yang terjadi;Minta maaf dengan tulus;Perbaiki yang bisa;Catat pelajarannya|Menghukum diri terus-menerus|Salah bisa diperbaiki sedikit demi sedikit.
Rindu rumah atau seseorang|Jarak membuat hal yang akrab terasa berharga|Telepon atau kirim pesan;Lihat foto;Buat masakan yang mengingatkan;Tulis rindumu|Memendam sendirian terlalu lama|Rindu tanda ada yang kamu sayangi.
Tugas menumpuk|Banyak hal sekaligus membuat sulit memulai|Tulis semua tugas;Pilih yang paling mendesak;Kerjakan 25 menit;Jeda 5 menit|Mengerjakan semuanya bersamaan|Satu per satu tetap bergerak.
Rencana mendadak batal|Harapan berubah tiba-tiba|Akui rasa kecewamu;Cari rencana kecil pengganti;Jadwalkan ulang;Nikmati waktu kosong|Menganggap seluruh hari rusak|Hari ini masih bisa punya hal baik.
Cemas memikirkan masa depan|Hal yang belum pasti mudah membuat khawatir|Tulis kekhawatiran;Pilih yang bisa dikendalikan;Buat satu langkah minggu ini;Ngobrol dengan orang tepercaya|Mencari kepastian tanpa henti|Kamu tidak perlu tahu semuanya sekarang.
Lelah bersosialisasi|Berinteraksi juga memakai tenaga|Ambil waktu sendiri;Sampaikan batasmu dengan sopan;Lakukan hal tenang;Istirahat|Memaksa ikut semua ajakan|Menolak dengan baik itu boleh.
Merasa tertinggal dari teman|Perbandingan membuat kemajuan sendiri tak terlihat|Tulis kemajuanmu setahun ini;Tentukan target versimu;Mulai langkah kecil|Meremehkan usahamu|Setiap orang tumbuh dengan kecepatan berbeda.
Bertengkar dengan keluarga|Kedekatan membuat emosi mudah tersulut|Menjauh sebentar ke tempat aman;Tenangkan napas;Bicara saat sama-sama reda;Dengarkan juga sisi mereka|Membahas semua kesalahan lama|Jeda bisa membantu kalian saling mendengar.`.split('\n'));
bmr();

/* ===== Color Match, Catch the Stars, Daily Mini Challenge ===== */
MN.games.push(['color','🎨','Color Match','Cocokkan warna'],['stars','⭐','Catch the Stars','Tangkap bintang'],['daily','📅','Daily Mini Challenge','10–25 soal tiap hari']);
sec('color','Color Match');sec('stars','Catch the Stars');sec('daily','Daily Mini Challenge');
const how=t=>`<details><summary>📖 Cara bermain</summary><div><p>${t} Tombol Kembali di atas membawamu ke menu.</p></div></details>`;
const COL={Merah:'#e5484d',Jingga:'#f5882a',Kuning:'#f7d33b',Hijau:'#3aa66a',Biru:'#3b7dd8',Ungu:'#8b5cc7',Cokelat:'#8d5b3f',Hitam:'#222222',Putih:'#ffffff','Merah muda':'#f28ab8'};
let cm2={ok:0,n:0};
function color(msg=''){const names=shuf(Object.keys(COL)).slice(0,4),a=pick(names);cm2.a=a;
 $('#colorb').innerHTML=how('Lihat warna di kotak, lalu pilih namanya. 10 warna per ronde.')+`<p class="mini">Benar ${cm2.ok} dari ${cm2.n}</p><div class="swatch" style="background:${COL[a]}"></div><div class="row cen">${names.map(n=>`<button class="btn" data-c="${n}">${n}</button>`).join('')}</div><p aria-live="polite">${msg}</p><button class="btn ghost sm" data-c="reset">Ulangi</button>`}
$('#colorb').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const v=b.dataset.c;if(v==='reset'){cm2={ok:0,n:0};return color()}
 const ok=v===cm2.a,m=ok?'Benar!':`Belum tepat, itu ${cm2.a}.`;cm2.n++;if(ok)cm2.ok++;
 if(cm2.n<10)return color(m);mark();save();$('#colorb').innerHTML=`<h3>Selesai 🎉</h3><p>${m} Skor ${cm2.ok} dari 10.</p><button class="btn" data-c="reset">Main lagi</button>`};
color();
let st={n:0,t:null};
const stop=()=>{clearInterval(st.t);st.t=null};
function stars(){stop();st.n=0;$('#starsb').innerHTML=how('Tekan Mulai, lalu ketuk bintang sampai terkumpul 15. Bisa dijeda kapan saja, tanpa batas waktu.')+`<p id="starN">0 / 15 bintang</p><div id="starBox"></div><div class="row cen"><button class="btn" data-s="go">Mulai</button><button class="btn ghost" data-s="pause">Jeda</button><button class="btn ghost" data-s="re">Ulangi</button></div>`}
const star=()=>{if($('#stars').hidden)return stop();$('#starBox').innerHTML=`<button data-s="hit" aria-label="Bintang" style="left:${R(2,82)}%;top:${R(2,78)}%">⭐</button>`};
$('#starsb').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;const v=b.dataset.s;
 if(v==='re')stars();else if(v==='pause'){stop();$('#starBox').innerHTML=''}else if(st.n<15){if(v==='hit'){st.n++;$('#starN').textContent=st.n+' / 15 bintang'}stop();if(st.n<15){star();st.t=setInterval(star,1600)}else{$('#starBox').innerHTML='';$('#starN').textContent='15 bintang terkumpul 🎉';mark();save()}}};
stars();
let dy;
function daily(){let seed=+today().replace(/-/g,'');const r=(a,b)=>{seed=(seed*16807)%2147483647;return a+seed%(b-a+1)};
 dy={i:0,ok:0,q:Array.from({length:5},(_,i)=>{const a=r(6,30),b=r(2,9),c=r(2,9);return[[`${a} + ${b} × ${c}`,a+b*c,`Kalikan dulu: ${b} × ${c} = ${b*c}, lalu tambah ${a}.`],[`${a} × ${b} − ${c}`,a*b-c,`${a} × ${b} = ${a*b}, lalu kurangi ${c}.`],[`${b*c} ÷ ${b} + ${a}`,c+a,`${b*c} ÷ ${b} = ${c}, lalu tambah ${a}.`]][i%3]})};dask()}
function dask(msg){const q=dy.q[dy.i];$('#dailyb').innerHTML=how('Hitungan yang berganti tiap hari. Pilih tingkat dan jumlah soal, ketik jawaban, lalu tekan Jawab.')+(q?`<p class="mini">Soal ${dy.i+1}/${dy.q.length} · Benar ${dy.ok}</p><div class="result q">${q[0]}</div><input id="dyIn" type="number"><button class="btn" data-d="ok">Jawab</button>`:`<h3>Selesai 🎉 Benar ${dy.ok} dari ${dy.q.length}</h3><button class="btn" data-d="re">Ulangi</button>`)+`<p aria-live="polite">${msg||''}</p>`}
$('#dailyb').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;if(b.dataset.d==='re')return daily();const q=dy.q[dy.i],v=$('#dyIn').value;if(v===''){toast('Isi jawabanmu dulu 🌷');return}
 const ok=+v===q[1];if(ok)dy.ok++;seru(ok);dy.i++;if(dy.i===5){mark();save()}dask(`${ok?'Benar!':'Belum tepat.'} Jawabanmu ${esc(v)}, jawabannya ${q[1]}. ${q[2]}`)};
daily();

/* ===== Cerdas Cermat ===== */
/* format: soal|jawaban benar|salah|salah|salah|penjelasan */
const CC={
Sains:[`Planet terdekat dari Matahari?|Merkurius|Venus|Mars|Bumi|Merkurius berada di urutan pertama.
Gas yang kita hirup dan dipakai sel tubuh?|Oksigen|Nitrogen|Helium|Karbon dioksida|Oksigen dipakai sel untuk menghasilkan energi.
Air membeku pada suhu (tekanan normal)?|0 °C|10 °C|50 °C|100 °C|Pada 0 °C air berubah menjadi es.
Bagian tumbuhan yang menyerap air dari tanah?|Akar|Daun|Bunga|Buah|Akar juga menguatkan tumbuhan.
Organ yang memompa darah?|Jantung|Paru-paru|Lambung|Ginjal|Jantung mengalirkan darah ke seluruh tubuh.
Sumber energi utama bagi Bumi?|Matahari|Bulan|Angin|Bintang jauh|Cahaya Matahari menopang fotosintesis.
Hewan yang menyusui anaknya disebut?|Mamalia|Reptil|Amfibi|Unggas|Paus juga termasuk mamalia.
Benda yang dapat ditarik magnet?|Paku besi|Kayu|Plastik|Kaca|Besi bersifat feromagnetik.
Indra untuk mencium bau?|Hidung|Telinga|Lidah|Kulit|Di dalam hidung ada reseptor penciuman.
Perubahan air menjadi uap disebut?|Menguap|Membeku|Mencair|Mengembun|Panas mempercepat penguapan.
Planet yang dikenal sebagai planet merah?|Mars|Jupiter|Saturnus|Venus|Warnanya berasal dari oksida besi.
Jumlah kaki serangga dewasa?|6|4|8|10|Laba-laba berkaki 8 dan bukan serangga.
Satelit alami Bumi?|Bulan|Mars|Matahari|Komet|Bulan memengaruhi pasang surut laut.
Ikan bernapas terutama dengan?|Insang|Paru-paru|Trakea|Kulit|Insang mengambil oksigen terlarut.
Alat untuk mengukur suhu?|Termometer|Barometer|Neraca|Penggaris|Satuannya antara lain Celsius.
Warna klorofil yang tampak oleh mata?|Hijau|Merah|Biru|Ungu|Klorofil memantulkan banyak cahaya hijau.
Benda padat yang berubah menjadi cair disebut?|Mencair|Menyublim|Menguap|Membeku|Contohnya es menjadi air.`,
`Proses tumbuhan membuat makanan dengan cahaya?|Fotosintesis|Respirasi|Fermentasi|Transpirasi|Hasilnya glukosa dan oksigen.
Rumus kimia air?|H2O|CO2|O2|NaCl|Dua atom hidrogen dan satu oksigen.
Planet terbesar di tata surya?|Jupiter|Saturnus|Neptunus|Bumi|Massanya lebih dari gabungan planet lain.
Bagian sel tempat utama DNA pada sel hewan?|Inti sel|Ribosom|Membran|Vakuola|Sebagian kecil DNA ada di mitokondria.
Gas terbanyak di atmosfer Bumi?|Nitrogen|Oksigen|Argon|Karbon dioksida|Sekitar 78 persen.
Satuan gaya dalam SI?|Newton|Joule|Watt|Pascal|Joule untuk energi, watt untuk daya.
Sel darah yang mengangkut oksigen?|Sel darah merah|Sel darah putih|Trombosit|Plasma sel|Oksigen diikat hemoglobin.
Perpindahan panas tanpa medium perantara?|Radiasi|Konduksi|Konveksi|Difusi|Begitulah panas Matahari sampai ke Bumi.
Hewan yang bermetamorfosis sempurna?|Kupu-kupu|Belalang|Kecoak|Capung|Tahapnya telur, larva, pupa, dewasa.
Lambang kimia emas?|Au|Ag|Fe|Em|Au berasal dari kata Latin aurum.
Organ penyaring darah penghasil urine?|Ginjal|Hati|Limpa|Pankreas|Manusia umumnya punya dua ginjal.
Gaya yang menarik benda ke pusat Bumi?|Gravitasi|Gesek|Magnet|Pegas|Itulah sebabnya benda jatuh.
Uap air berubah menjadi titik air disebut?|Mengembun|Menguap|Menyublim|Mencair|Contohnya embun pagi.
pH larutan netral pada 25 °C?|7|0|1|14|Di bawah 7 asam, di atas 7 basa.
Tumbuhan menyerap gas apa untuk fotosintesis?|Karbon dioksida|Oksigen|Nitrogen|Hidrogen|Gas masuk lewat stomata.
Tulang terpanjang pada tubuh manusia?|Tulang paha|Tulang kering|Tulang lengan atas|Tulang selangka|Disebut juga femur.
Bunyi tidak dapat merambat melalui?|Ruang hampa|Air|Besi|Udara|Bunyi memerlukan medium.`,
`Organel penghasil sebagian besar ATP?|Mitokondria|Ribosom|Lisosom|Badan Golgi|ATP adalah pembawa energi sel.
Partikel atom yang bermuatan negatif?|Elektron|Proton|Neutron|Inti|Proton positif, neutron netral.
Nomor atom ditentukan oleh jumlah?|Proton|Neutron|Elektron valensi|Isotop|Unsur yang sama punya proton sama.
Kelajuan cahaya di ruang hampa kira-kira?|300.000 km/s|3.000 km/s|340 m/s|30.000 km/s|340 m/s adalah kira-kira cepat rambat bunyi di udara.
Pembelahan sel yang menghasilkan sel kelamin?|Meiosis|Mitosis|Amitosis|Fragmentasi|Jumlah kromosom menjadi setengah.
Benda 2 kg dipercepat 3 m/s². Gaya totalnya?|6 N|5 N|1,5 N|9 N|F = m × a = 2 × 3.
Hormon yang menurunkan gula darah?|Insulin|Glukagon|Adrenalin|Tiroksin|Insulin dihasilkan pankreas.
Enzim di air liur pemecah pati?|Amilase|Pepsin|Lipase|Tripsin|Pepsin bekerja di lambung.
Hambatan 10 ohm, tegangan 20 volt. Arusnya?|2 A|0,5 A|200 A|10 A|I = V ÷ R.
Molekul pembawa informasi genetik manusia?|DNA|ATP|Glukosa|Kolesterol|DNA berbentuk heliks ganda.
Perubahan padat langsung menjadi gas?|Menyublim|Mengkristal|Mengembun|Mencair|Contohnya es kering.
Lapisan atmosfer tempat cuaca terjadi?|Troposfer|Stratosfer|Mesosfer|Termosfer|Lapisan paling bawah.
Golongan darah penerima universal sel darah merah?|AB positif|O negatif|A positif|B negatif|O negatif adalah donor sel darah merah universal.
Energi benda karena geraknya?|Kinetik|Potensial|Kimia|Nuklir|Rumusnya setengah m v kuadrat.
Ikatan antara Na dan Cl pada garam dapur?|Ionik|Kovalen|Logam|Hidrogen|Terjadi serah terima elektron.
Pembuluh yang membawa darah kembali ke jantung?|Vena|Arteri|Aorta|Arteriol|Arteri membawa darah dari jantung.`],
Geografi:[`Ibu kota Jawa Barat?|Bandung|Semarang|Surabaya|Serang|Serang adalah ibu kota Banten.
Benua terluas di dunia?|Asia|Afrika|Eropa|Australia|Indonesia sebagian besar termasuk Asia.
Samudra terluas?|Pasifik|Atlantik|Hindia|Arktik|Luasnya melebihi gabungan seluruh daratan.
Ibu kota Jepang?|Tokyo|Osaka|Kyoto|Sapporo|Kyoto adalah ibu kota lama.
Pulau Bali berada di sebelah mana Pulau Jawa?|Timur|Barat|Utara|Selatan|Dipisahkan Selat Bali.
Danau terkenal di Sumatra Utara?|Toba|Poso|Sentani|Singkarak|Di tengahnya ada Pulau Samosir.
Ibu kota Sulawesi Selatan?|Makassar|Manado|Palu|Kendari|Dulu pernah bernama Ujung Pandang.
Alat penunjuk arah mata angin?|Kompas|Altimeter|Seismograf|Anemometer|Jarumnya menunjuk utara magnet.
Negara tetangga Indonesia di Kalimantan?|Malaysia|Thailand|Vietnam|Filipina|Brunei juga berada di Pulau Kalimantan.
Matahari terbit di arah?|Timur|Barat|Utara|Selatan|Akibat rotasi Bumi ke timur.
Ibu kota Prancis?|Paris|London|Roma|Berlin|Menara Eiffel ada di sana.
Sungai terpanjang di Indonesia?|Kapuas|Musi|Mahakam|Bengawan Solo|Kapuas ada di Kalimantan Barat.
Ibu kota Provinsi Bali?|Denpasar|Singaraja|Mataram|Kupang|Singaraja ibu kota Buleleng.
Negara dengan piramida Giza?|Mesir|Meksiko|Irak|Yunani|Giza dekat Kairo.
Gunung tertinggi di atas permukaan laut?|Everest|Kilimanjaro|Fuji|Elbrus|Berada di Himalaya.
Ibu kota Thailand?|Bangkok|Hanoi|Manila|Phnom Penh|Manila ibu kota Filipina.
Benua tempat Mesir sebagian besar berada?|Afrika|Asia|Eropa|Amerika|Semenanjung Sinai termasuk Asia.`,
`Garis khayal yang membagi Bumi utara dan selatan?|Khatulistiwa|Bujur nol|Garis tanggal|Lingkar Arktik|Khatulistiwa adalah lintang 0 derajat.
Gunung tertinggi di Indonesia?|Puncak Jaya|Kerinci|Semeru|Rinjani|Berada di Papua.
Selat yang memisahkan Jawa dan Sumatra?|Sunda|Malaka|Lombok|Makassar|Gunung Anak Krakatau ada di selat ini.
Ibu kota Australia?|Canberra|Sydney|Melbourne|Perth|Sydney kota terbesar, bukan ibu kota.
Gurun panas terluas di dunia?|Sahara|Gobi|Kalahari|Atacama|Berada di Afrika Utara.
Ibu kota Kanada?|Ottawa|Toronto|Vancouver|Montreal|Berada di Provinsi Ontario.
Provinsi tempat Candi Borobudur?|Jawa Tengah|DI Yogyakarta|Jawa Timur|Jawa Barat|Tepatnya di Magelang.
Sungai yang melewati Kairo?|Nil|Amazon|Eufrat|Kongo|Nil bermuara di Laut Tengah.
Negara berbentuk seperti sepatu bot?|Italia|Spanyol|Yunani|Portugal|Ibu kotanya Roma.
Wilayah waktu Papua?|WIT|WIB|WITA|GMT|WIT adalah UTC+9.
Ibu kota Nusa Tenggara Barat?|Mataram|Kupang|Denpasar|Bima|Mataram berada di Lombok.
Garis Wallace terkait dengan persebaran?|Fauna|Gempa|Bahasa|Mata uang|Membedakan fauna bercorak Asia dan peralihan.
Pegunungan di barat Amerika Selatan?|Andes|Alpen|Himalaya|Ural|Pegunungan daratan terpanjang.
Ibu kota Korea Selatan?|Seoul|Busan|Pyongyang|Incheon|Pyongyang ibu kota Korea Utara.
Taman Nasional habitat komodo berada di provinsi?|Nusa Tenggara Timur|Nusa Tenggara Barat|Maluku|Bali|Pulau Komodo dan Rinca termasuk di dalamnya.
Laut di antara Eropa dan Afrika?|Laut Tengah|Laut Merah|Laut Hitam|Laut Baltik|Terhubung ke Atlantik lewat Selat Gibraltar.
Ibu kota Provinsi Gorontalo?|Gorontalo|Limboto|Marisa|Tilamuta|Limboto ibu kota Kabupaten Gorontalo.`,
`Palung laut terdalam di dunia?|Mariana|Jawa|Tonga|Puerto Riko|Berada di Samudra Pasifik barat.
Negara terluas di dunia?|Rusia|Kanada|Tiongkok|Amerika Serikat|Membentang di Eropa dan Asia.
Angin yang berganti arah secara musiman?|Muson|Pasat|Fohn|Lokal darat|Muson memengaruhi musim di Indonesia.
Batas lempeng yang saling menjauh disebut?|Divergen|Konvergen|Transform|Subduksi|Contohnya punggung tengah samudra.
Ibu kota Turki?|Ankara|Istanbul|Izmir|Antalya|Istanbul kota terbesar.
Negara terkecil di dunia?|Vatikan|Monako|San Marino|Nauru|Berada di dalam kota Roma.
Skala peta 1:100.000, jarak 5 cm berarti?|5 km|50 km|500 m|0,5 km|5 × 100.000 cm = 5 km.
Hujan akibat udara naik di lereng gunung?|Orografis|Frontal|Zenit|Siklonal|Sisi sebaliknya jadi daerah bayangan hujan.
Danau terdalam di dunia?|Baikal|Superior|Victoria|Kaspia|Berada di Siberia.
Ibu kota Brasil?|Brasília|Rio de Janeiro|São Paulo|Salvador|Dibangun sebagai kota terencana.
Selat yang memisahkan Asia dan Amerika Utara?|Bering|Hormuz|Gibraltar|Dover|Memisahkan Rusia dan Alaska.
Gunung yang letusannya pada 1815 sangat dahsyat?|Tambora|Krakatau|Agung|Merapi|Tambora ada di Sumbawa.
Garis penghubung tempat bersuhu sama?|Isoterm|Isobar|Isohyet|Kontur|Isobar untuk tekanan udara.
Ibu kota Selandia Baru?|Wellington|Auckland|Christchurch|Hamilton|Auckland kota terbesar.
Benua tanpa negara berdaulat?|Antarktika|Australia|Afrika|Eropa|Diatur lewat Traktat Antarktika.
Lintang tempat Matahari tegak lurus pada 21 Juni?|23,5° LU|0°|23,5° LS|66,5° LU|Tanggalnya bisa bergeser sekitar sehari.`]};
MN.games.push(['cc','🏆','Cerdas Cermat','Sains dan Geografi']);sec('cc','Cerdas Cermat');
let C;
const ccMenu=()=>{$('#ccb').innerHTML=how('Pilih kategori dan tingkat. Tiap ronde 10 soal acak, benar mendapat 10 poin. Jawaban langsung dijelaskan.')+`<label>Kategori<select id="ccCat">${Object.keys(CC).map(k=>`<option>${k}</option>`).join('')}</select></label><label>Jumlah soal<select id="tkN">${[10,15,20,25].map(n=>`<option>${n}</option>`).join('')}</select></label><div class="row cen">${LVN.map((l,i)=>`<button class="btn" data-l="${i}">${l}</button>`).join('')}</div><p class="mini">Skor terbaik: ${S.best.cc||0}</p>`};
const ccAsk=()=>{const[q,a,...r]=C.q[C.i].split('|'),why=r.pop();C.cur={a,why,o:shuf([a,...r]),done:0};
 $('#ccb').innerHTML=`<p class="mini">${C.name} · Soal ${C.i+1}/${C.q.length} · Skor ${C.sc}</p><div class="result q">${q}</div>${C.cur.o.map((o,j)=>`<button class="btn ghost sm" style="display:block;width:100%;margin:6px 0" data-o="${j}">${o}</button>`).join('')}<div id="ccR" aria-live="polite"></div>`};
$('#ccb').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.l!==undefined){const c=$('#ccCat').value;C={name:c+' '+LVN[d.l],q:take('cc'+c+d.l,CC[c][d.l].split('\n'),10),i:0,sc:0};ccAsk()}
 else if(d.o!==undefined){const q=C.cur;if(q.done)return;q.done=1;const v=q.o[d.o],ok=v===q.a;if(ok)C.sc+=10;$('#ccR').innerHTML=`<p class="result">${ok?'Benar!':'Belum tepat.'} Jawabanmu: ${v}. Jawaban benar: <b>${q.a}</b>. ${q.why}</p><button class="btn" data-n="1">Lanjut</button>`}
 else if(d.n){if(++C.i<C.q.length)ccAsk();else{S.best.cc=Math.max(S.best.cc||0,C.sc);mark();save();$('#ccb').innerHTML=`<h3>Selesai 🎉</h3><p>Benar ${C.sc/10} dari ${C.q.length}, salah ${C.q.length-C.sc/10}, nilai ${C.sc}.</p><button class="btn" data-m="1">Main lagi</button>`}}
 else if(d.m)ccMenu()};
ccMenu();


/* ===== Cerdas Cermat: 5 kategori tambahan (@ memisahkan tingkat) ===== */
Object.entries({
Sejarah:`Tahun Proklamasi Kemerdekaan Indonesia?|1945|1942|1949|1950|Dibacakan 17 Agustus 1945.
Siapa membacakan teks Proklamasi?|Soekarno|Sutan Sjahrir|Sudirman|Tan Malaka|Didampingi Mohammad Hatta.
Penjahit bendera pusaka?|Fatmawati|Kartini|Cut Nyak Dien|Dewi Sartika|Fatmawati adalah istri Soekarno.
Wakil presiden pertama RI?|Mohammad Hatta|Adam Malik|Sutan Sjahrir|Soepomo|Hatta dikenal sebagai Bapak Koperasi.
Pahlawan emansipasi perempuan dari Jepara?|Kartini|Martha Christina Tiahahu|Cut Meutia|Rasuna Said|Lahir 21 April 1879.
@
Tahun Sumpah Pemuda?|1928|1908|1920|1938|Diikrarkan 28 Oktober.
Organisasi yang berdiri 20 Mei 1908?|Budi Utomo|Sarekat Islam|Indische Partij|Muhammadiyah|Tanggalnya diperingati sebagai Hari Kebangkitan Nasional.
Candi Buddha besar peninggalan wangsa Syailendra?|Borobudur|Prambanan|Penataran|Singasari|Prambanan bercorak Hindu.
Kerajaan maritim yang berpusat di Sumatra Selatan?|Sriwijaya|Majapahit|Mataram|Kediri|Menjadi pusat belajar agama Buddha.
Patih Majapahit yang bersumpah Palapa?|Gajah Mada|Ken Arok|Raden Wijaya|Hayam Wuruk|Hayam Wuruk adalah rajanya.
@
Tahun Konferensi Asia-Afrika di Bandung?|1955|1945|1961|1967|Melahirkan Dasasila Bandung.
Tahun berakhirnya Perang Dunia II?|1945|1918|1939|1950|Jepang menyerah pada tahun itu.
Pemimpin Perang Jawa 1825–1830?|Diponegoro|Imam Bonjol|Pattimura|Hasanuddin|Berakhir dengan penangkapannya di Magelang.
Sistem tanam paksa diterapkan oleh gubernur jenderal?|Van den Bosch|Daendels|Raffles|Coen|Dimulai sekitar 1830.
Tahun berdirinya ASEAN?|1967|1955|1976|1984|Didirikan lewat Deklarasi Bangkok.`,
'Pengetahuan Umum':`Jumlah sila Pancasila?|5|4|6|8|Sila pertama tentang Ketuhanan.
Warna bendera Indonesia?|Merah putih|Merah biru|Putih hijau|Kuning merah|Merah di atas, putih di bawah.
Jumlah hari dalam tahun kabisat?|366|365|364|360|Februari punya 29 hari.
Lambang negara Indonesia?|Garuda Pancasila|Harimau|Komodo|Banteng|Semboyannya Bhinneka Tunggal Ika.
Jumlah menit dalam dua jam?|120|100|60|200|Satu jam 60 menit.
@
Lagu kebangsaan Indonesia digubah oleh?|W.R. Supratman|Ismail Marzuki|C. Simanjuntak|Kusbini|Judulnya Indonesia Raya.
Mata uang Jepang?|Yen|Won|Yuan|Ringgit|Won dipakai di Korea.
Warna primer cat tradisional selain merah dan kuning?|Biru|Hijau|Ungu|Jingga|Campurannya menghasilkan warna sekunder.
Jumlah pemain satu tim sepak bola di lapangan?|11|9|10|12|Termasuk penjaga gawang.
Hari Pendidikan Nasional diperingati pada?|2 Mei|21 April|20 Mei|10 November|Hari lahir Ki Hajar Dewantara.
@
Markas besar PBB berada di kota?|New York|Jenewa|Paris|Wina|Jenewa menjadi kantor penting PBB.
Jumlah anggota tetap Dewan Keamanan PBB?|5|10|15|7|Mereka punya hak veto.
Organisasi kesehatan dunia PBB?|WHO|UNICEF|FAO|ILO|FAO mengurus pangan.
Angka Romawi L bernilai?|50|100|500|10|C bernilai 100.
Penghargaan Nobel pertama diberikan pada tahun?|1901|1895|1914|1945|Berasal dari wasiat Alfred Nobel.`,
Teknologi:`Perangkat untuk mengetik huruf?|Keyboard|Monitor|Speaker|Printer|Termasuk perangkat masukan.
Perangkat penampil gambar komputer?|Monitor|Mouse|Mikrofon|Modem|Termasuk perangkat keluaran.
Jaringan global yang menghubungkan komputer?|Internet|Intranet|Bluetooth|Spreadsheet|Web berjalan di atasnya.
Alat untuk mencetak dokumen?|Printer|Scanner|Router|Webcam|Scanner memindai dokumen.
Kata sandi yang baik sebaiknya?|Panjang dan unik|Tanggal lahir|123456|Nama sendiri|Aktifkan juga verifikasi dua langkah.
@
Singkatan CPU?|Central Processing Unit|Computer Power Unit|Central Program Utility|Control Print Unit|Sering disebut otak komputer.
Memori sementara yang hilang isinya saat mati?|RAM|SSD|Harddisk|Flashdisk|Disebut memori volatil.
Bahasa penyusun struktur halaman web?|HTML|CSS|SQL|FTP|CSS mengatur tampilan.
Pesan palsu untuk mencuri data disebut?|Phishing|Caching|Hosting|Streaming|Jangan asal klik tautan.
Perangkat pembagi koneksi ke beberapa gawai?|Router|Printer|Proyektor|Scanner|Sering sekaligus memancarkan Wi-Fi.
@
Bilangan biner 1010 dalam desimal?|10|8|12|5|8 + 2 = 10.
Satu byte terdiri dari?|8 bit|4 bit|16 bit|2 bit|Bit bernilai 0 atau 1.
Struktur data yang masuk terakhir keluar pertama?|Stack|Queue|Tree|Graph|Disebut LIFO.
Protokol web yang terenkripsi?|HTTPS|HTTP|FTP|SMTP|Memakai TLS.
Perintah SQL untuk mengambil data?|SELECT|INSERT|DELETE|UPDATE|INSERT menambah data.`,
Budaya:`Batik diakui UNESCO sebagai warisan budaya milik?|Indonesia|Malaysia|India|Thailand|Diakui pada 2009.
Alat musik bambu khas Sunda?|Angklung|Sasando|Tifa|Kolintang|Dimainkan dengan digoyang.
Rumah Gadang berasal dari?|Sumatra Barat|Bali|Papua|Kalimantan Barat|Rumah adat Minangkabau.
Tari Kecak berasal dari?|Bali|Aceh|Jawa Barat|Maluku|Diiringi suara para penari.
Rendang berasal dari masakan?|Minangkabau|Betawi|Bugis|Manado|Dimasak lama dengan santan dan rempah.
@
Alat musik petik khas Rote?|Sasando|Angklung|Gamelan|Tifa|Resonatornya dari daun lontar.
Tari Saman berasal dari?|Aceh|Riau|Jambi|Lampung|Menonjolkan gerak serempak.
Kolintang berasal dari daerah?|Sulawesi Utara|Sulawesi Selatan|Maluku|Flores|Alat musik pukul dari kayu.
Rumah adat Tongkonan milik suku?|Toraja|Batak|Dayak|Asmat|Atapnya melengkung seperti perahu.
Kimono adalah busana tradisional?|Jepang|Korea|Tiongkok|Vietnam|Busana Korea disebut hanbok.
@
Senjata tradisional khas Aceh?|Rencong|Mandau|Kujang|Badik|Mandau dari Kalimantan.
Upacara Ngaben di Bali adalah upacara?|Kremasi jenazah|Panen|Pernikahan|Kelahiran|Bagian dari tradisi Hindu Bali.
Rumah panjang dikenal sebagai rumah adat suku?|Dayak|Sunda|Sasak|Ambon|Dihuni banyak keluarga.
Ulos adalah kain tradisional?|Batak|Bugis|Sasak|Madura|Diberikan dalam upacara adat.
Kujang merupakan senjata khas?|Jawa Barat|Jawa Timur|Bengkulu|Papua|Menjadi lambang daerah Sunda.`,
'Bahasa Indonesia':`Sinonim "cantik"?|Elok|Kusam|Pelit|Lamban|Elok berarti indah.
Antonim "rajin"?|Malas|Tekun|Giat|Ulet|Antonim artinya lawan kata.
Penulisan yang baku?|Apotek|Apotik|Apotex|Apotiek|Baku menurut KBBI.
Tanda akhir kalimat tanya?|Tanda tanya|Titik|Koma|Titik dua|Contoh: Kamu di mana?
Kata kerja dalam "Ibu memasak nasi"?|memasak|Ibu|nasi|tidak ada|Kata kerja menyatakan tindakan.
@
Penulisan yang benar?|di rumah|dirumah|di-rumah|Dirumah|di sebagai kata depan ditulis terpisah.
Penulisan baku yang benar?|Praktik|Praktek|Pratek|Pratik|Turunannya: praktikum.
Makna "buah tangan"?|oleh-oleh|hasil kebun|telapak tangan|tepuk tangan|Ini ungkapan.
Majas pada "Angin membelai rambutku"?|Personifikasi|Hiperbola|Metonimia|Ironi|Benda mati diberi sifat manusia.
Ide utama paragraf disebut juga?|Gagasan pokok|Kalimat penjelas|Kesimpulan data|Daftar pustaka|Didukung kalimat penjelas.
@
Penulisan baku yang tepat?|Risiko|Resiko|Risico|Resico|Sering keliru dalam percakapan.
Kalimat yang efektif?|Para siswa sudah hadir.|Para siswa-siswa sudah hadir.|Banyak para siswa hadir.|Semua siswa-siswa hadir.|Penanda jamak tidak perlu ganda.
Majas pada "Suaranya menggelegar membelah langit"?|Hiperbola|Litotes|Eufemisme|Simile|Ungkapannya dilebih-lebihkan.
Konjungsi yang menyatakan pertentangan?|tetapi|karena|sehingga|lalu|Karena menyatakan sebab.
Teks berisi langkah membuat sesuatu disebut teks?|Prosedur|Narasi|Deskripsi|Eksposisi|Langkahnya berurutan.`}).forEach(([k,v])=>CC[k]=v.split('@').map(s=>s.trim()));
MN.games.find(m=>m[0]==='cc')[3]='7 kategori';ccMenu();
kd.c=null;kdr();

/* ===== Girl Talk: lengkapi topik menjadi 13 artikel. format: judul|pengantar|tip;tip;tip ===== */
const PENGINGAT=['Pelan-pelan juga kemajuan.','Kamu boleh mulai dari yang kecil.','Perasaanmu layak didengarkan.','Tidak harus sempurna.'];
const EXTRA=['Menutup Hari dengan Tenang|Penutup hari yang lembut membantu bersiap istirahat.|Siapkan keperluan besok;Redupkan lampu;Ingat satu hal baik','Meminta Ditemani|Kadang kehadiran seseorang sudah cukup.|Pilih orang yang nyaman;Katakan kamu ingin ditemani;Tidak perlu menjelaskan semuanya','Berkata Aku Belum Yakin|Kamu tidak harus langsung menjawab.|Minta waktu;Pikirkan kebutuhanmu;Kabari setelah siap','Saling Mendukung|Dukungan berjalan dua arah.|Tanyakan kabar;Rayakan keberhasilannya;Sampaikan juga kebutuhanmu','Berani Mencoba Lagi|Mencoba ulang adalah bagian dari belajar.|Ubah satu cara;Mulai dari yang kecil;Catat hasilnya'];
[['Self-Care Habits','Kalau kebiasaan harianmu terasa sangat berat berminggu-minggu, ngobrollah dengan tenaga profesional.',`Mulai dari Dua Menit|Kebiasaan kecil lebih mudah dimulai daripada target besar.|Pilih satu kebiasaan;Lakukan dua menit;Tambah pelan-pelan
Menempelkan Kebiasaan|Kebiasaan baru lebih mudah diingat bila menempel pada yang lama.|Minum air setelah bangun;Peregangan setelah mandi;Tulis satu kalimat sebelum tidur
Sudut Nyaman di Kamar|Ruang kecil yang rapi bisa jadi tempat beristirahat.|Bereskan satu permukaan;Taruh benda favorit;Atur cahaya lembut
Jeda dari Layar|Istirahat dari layar memberi mata dan pikiran ruang.|Matikan notifikasi tertentu;Tentukan jam tanpa HP;Ganti dengan jalan sebentar
Air Minum yang Mudah Dijangkau|Kita lebih ingat minum kalau airnya terlihat.|Siapkan botol;Isi ulang saat istirahat;Perhatikan rasa haus
Bergerak Tanpa Tekanan|Gerak tidak harus olahraga berat.|Jalan santai;Menari satu lagu;Pilih yang kamu nikmati
Daftar Kecil Hari Ini|Daftar pendek terasa lebih ringan.|Tulis tiga hal;Tandai yang terpenting;Rayakan yang selesai
Akhir Pekan yang Memulihkan|Libur bisa dipakai mengisi tenaga, bukan hanya mengejar tugas.|Sisakan waktu kosong;Lakukan hobi;Siapkan hal kecil untuk Senin
Saat Rutinitas Terputus|Melewatkan satu hari bukan kegagalan.|Mulai lagi dari yang termudah;Kurangi target;Hindari menyalahkan diri
Mengisi Ulang Energi|Setiap orang pulih dengan cara berbeda.|Perhatikan apa yang menyegarkanmu;Coba waktu sendiri atau bersama teman;Jadwalkan
Merawat Diri Tanpa Biaya|Banyak perawatan diri gratis.|Tidur cukup;Duduk di luar;Ngobrol dengan orang dekat`],
['Emotional Wellbeing','Jika perasaan berat menetap lebih dari dua minggu atau mengganggu kegiatan, temui psikolog atau tenaga kesehatan.',`Menamai Perasaan|Memberi nama membantu memahami apa yang terjadi.|Tanyakan apa yang kurasakan;Pakai kata yang spesifik;Tidak perlu menilai
Menangis Itu Manusiawi|Menangis bukan tanda lemah.|Cari tempat nyaman;Beri waktu;Minum air sesudahnya
Saat Marah Muncul|Marah memberi tanda ada yang mengganggu.|Ambil jarak sebentar;Hembuskan napas pelan;Bicara setelah reda
Menghadapi Kecewa|Harapan yang tak terwujud wajar terasa perih.|Akui perasaanmu;Cari yang masih bisa dilakukan;Cerita pada orang tepercaya
Khawatir Berlebihan|Pikiran sering membayangkan kemungkinan terburuk.|Tulis kekhawatiran;Pisahkan yang bisa dikendalikan;Ambil satu langkah
Jurnal Perasaan|Menulis bisa membantu melihat pola.|Tulis lima menit;Tanpa aturan ejaan;Baca lagi kalau mau
Kesepian di Keramaian|Kita bisa merasa sendiri walau dikelilingi orang.|Hubungi satu orang;Ikut kegiatan yang diminati;Mulai obrolan kecil
Hari Tanpa Semangat|Energi naik turun.|Pilih tugas terkecil;Istirahat tanpa rasa bersalah;Catat bila terus berulang
Menerima Perasaan Campur|Dua perasaan bisa hadir bersamaan.|Sebut keduanya;Tidak perlu memilih;Beri waktu
Bersyukur Tanpa Memaksa|Bersyukur tidak berarti menolak sedih.|Catat hal kecil;Akui juga yang berat;Lakukan semampunya
Menjadi Teman bagi Diri|Cara bicara pada diri berpengaruh pada suasana hati.|Perhatikan ucapan dalam hati;Ganti dengan kalimat adil;Latih pelan-pelan`],
['Confidence & Boundaries','Bila seseorang mengancam, memaksa, atau membuatmu takut, cari bantuan orang tepercaya atau layanan darurat.',`Kenali Batasmu|Batas jadi jelas saat kita tahu apa yang membuat tidak nyaman.|Perhatikan reaksi tubuh;Tulis hal yang tidak kamu mau;Hargai perasaanmu
Menolak dengan Sopan|Tidak perlu alasan panjang.|Katakan maaf aku tidak bisa;Tawarkan pilihan bila mau;Tetap tenang
Percaya Diri Lewat Latihan|Rasa percaya diri tumbuh dari pengalaman.|Coba hal kecil;Catat keberhasilan;Ulangi
Berhenti Membandingkan|Yang terlihat di media sosial hanya sebagian.|Batasi akun pemicu;Lihat kemajuanmu;Fokus pada tujuanmu
Menerima Pujian|Pujian boleh diterima tanpa dibantah.|Ucapkan terima kasih;Jangan mengecilkan diri;Simpan dalam catatan
Berani Bertanya|Bertanya menunjukkan keinginan memahami.|Siapkan pertanyaan;Pilih waktu yang pas;Catat jawabannya
Batas di Dunia Digital|Kamu tidak wajib membalas saat itu juga.|Atur privasi;Jangan bagikan data pribadi;Blokir bila perlu
Bahasa Tubuh yang Nyaman|Postur santai membantu kita lebih siap.|Turunkan bahu;Kontak mata secukupnya;Bicara tidak terburu-buru
Menghargai Batas Orang Lain|Batas berlaku dua arah.|Tanya sebelum meminjam;Terima jawaban tidak;Jangan memaksa
Saat Disalahpahami|Penjelasan tenang sering membantu.|Ulangi maksudmu;Gunakan contoh;Jeda bila memanas
Nilai Dirimu|Kamu berharga bukan karena selalu berhasil.|Tulis sifat baikmu;Ingat usaha yang sudah dilakukan;Bersikap lembut`],
['Friendship & Relationships','Hubungan yang berisi ancaman, kekerasan, atau pengawasan berlebihan tidak sehat; cari bantuan orang tepercaya.',`Mendengar Sungguh-sungguh|Didengar membuat orang merasa dihargai.|Simpan HP;Jangan memotong;Tanyakan yang ia butuhkan
Meminta Maaf|Maaf yang tulus mengakui dampak.|Sebut kesalahanmu;Tanpa banyak pembelaan;Perbaiki
Menyelesaikan Salah Paham|Banyak konflik muncul dari dugaan.|Tanyakan langsung;Gunakan kalimat aku merasa;Cari jalan tengah
Teman yang Berubah|Pertemanan bisa berubah seiring waktu.|Akui rasa sedih;Tetap hormati;Buka diri pada teman baru
Memulai Pertemanan|Awal pertemanan sering dari obrolan kecil.|Sapa duluan;Ikut kegiatan;Beri waktu
Cemburu dalam Pertemanan|Cemburu bisa muncul saat takut tersisih.|Akui pada diri;Bicara baik-baik;Jangan mengontrol
Tekanan Pertemanan|Kamu boleh berbeda pilihan.|Ingat nilaimu;Siapkan jawaban tidak;Cari teman yang menghargai
Menjaga Rahasia|Kepercayaan dibangun dari menjaga cerita.|Jangan sebarkan;Tanya sebelum berbagi;Bila ada bahaya, beri tahu orang dewasa tepercaya
Jarak Jauh Tetap Dekat|Kedekatan tidak selalu butuh bertemu.|Kirim kabar singkat;Jadwalkan panggilan;Ingat hari penting
Hubungan dengan Keluarga|Beda generasi bisa beda cara pandang.|Pilih waktu tenang;Dengarkan dulu;Sampaikan dengan jelas
Waktu untuk Diri|Teman baik menghargai kebutuhanmu menyendiri.|Sampaikan dengan lembut;Atur waktu bersama;Jangan merasa bersalah`],
['Personal Growth','Kalau tujuan membuatmu sangat tertekan, kurangi target dan bicarakan dengan orang yang kamu percaya.',`Tujuan yang Jelas|Tujuan spesifik lebih mudah dijalankan.|Tulis satu tujuan;Pecah jadi langkah;Tentukan waktu
Belajar Hal Baru|Mencoba hal baru melatih rasa ingin tahu.|Pilih yang menarik;Latihan singkat;Nikmati prosesnya
Mengatur Waktu|Waktu terbantu dengan prioritas.|Kerjakan yang penting;Pakai jeda;Sisakan ruang
Mengurangi Menunda|Menunda sering karena tugas terasa besar.|Mulai lima menit;Jauhkan gangguan;Beri hadiah kecil
Menerima Masukan|Masukan bisa jadi bahan belajar.|Dengarkan;Ambil yang berguna;Ucapkan terima kasih
Membaca Rutin|Sedikit tetapi sering sudah berarti.|Siapkan bacaan;Baca beberapa halaman;Catat satu ide
Menabung Kebiasaan Baik|Kemajuan kecil menumpuk.|Tandai di kalender;Jangan kejar sempurna;Tinjau mingguan
Keluar dari Zona Nyaman|Pilih tantangan yang sedikit saja di atas biasanya.|Mulai yang aman;Ajak teman;Catat rasanya
Refleksi Mingguan|Melihat ke belakang membantu memilih langkah.|Apa yang berjalan baik;Apa yang sulit;Apa yang dicoba
Sabar dengan Proses|Hasil butuh waktu.|Bandingkan dengan dirimu dulu;Istirahat;Lanjutkan
Merayakan Kemajuan|Perayaan kecil menjaga semangat.|Sebut yang berhasil;Beri jeda menyenangkan;Ceritakan pada seseorang`]
].forEach(([t,note,v],n)=>v.split('\n').concat(EXTRA[n]).forEach((x,i)=>GTX.push(t+'|'+x+'|'+note.slice(0,-1)+'|'+PENGINGAT[i%PENGINGAT.length])));
gs={c:null,a:0};gtr2();

/* ===== Girl Talk: 5 topik berikutnya, jadi 13 artikel ===== */
[['Period & Menstrual Health','Periksa ke dokter bila perlu ganti pembalut tiap 1–2 jam, nyeri mengganggu kegiatan, ada perdarahan di antara haid, atau pola haid berubah jelas',`Berapa Lama Haid Berlangsung|Haid umumnya berlangsung sekitar 2 sampai 7 hari.|Catat hari pertama;Catat hari terakhir;Bandingkan dengan polamu sendiri
Haid Pertama|Siklus pada awal pubertas sering belum teratur.|Siapkan pembalut cadangan;Tanya orang dewasa tepercaya;Periksa bila belum haid di usia 15 tahun
Mencatat Siklus|Catatan membantu mengenali pola.|Tandai tanggal mulai;Tulis gejala;Bawa catatan saat periksa
Memilih Produk Haid|Pembalut, tampon, dan cawan punya cara pakai berbeda.|Pilih yang nyaman;Baca petunjuk kemasan;Cuci tangan sebelum dan sesudah
Meredakan Kram|Beberapa cara sederhana bisa membantu.|Kompres hangat berlapis kain;Gerak ringan;Tanya apoteker soal pereda nyeri
Haid yang Deras|Haid deras yang mengganggu bisa diperiksa dan ditangani.|Hitung seberapa sering ganti;Catat gumpalan atau lemas;Konsultasikan
Haid Terlambat|Stres, perubahan berat badan, dan kehamilan termasuk kemungkinannya.|Lihat catatan siklus;Tes kehamilan bila mungkin hamil;Periksa bila sering terlewat
Membuang Pembalut|Cara membuang yang rapi menjaga kebersihan.|Gulung dan bungkus;Buang ke tempat sampah;Jangan ke kloset
Haid di Sekolah atau Kampus|Persiapan kecil membuat lebih tenang.|Bawa kantong cadangan;Simpan pakaian dalam ganti;Minta bantuan bila perlu
Keramas dan Mandi Saat Haid|Mandi dan keramas aman saat haid.|Pakai air yang nyaman;Bersihkan area luar saja;Keringkan dengan lembut
Aktivitas Saat Haid|Bergerak boleh saja sesuai kenyamanan.|Pilih aktivitas ringan;Istirahat bila lemas;Dengarkan tubuhmu`],
['PMS & Mood Changes','Cari bantuan bila perubahan suasana hati sangat mengganggu hidupmu, dan segera bila muncul pikiran menyakiti diri',`Apa Itu PMS|PMS adalah gejala fisik dan emosi sebelum haid.|Perhatikan waktunya;Catat gejala;Ingat tiap orang berbeda
Buku Harian Gejala|Catatan beberapa siklus membantu melihat pola.|Tulis tanggal;Beri nilai gejala;Tunjukkan ke dokter
Mudah Tersinggung|Sebagian orang lebih peka menjelang haid.|Beri jeda sebelum membalas;Sampaikan kebutuhanmu;Istirahat
Ingin Makan Terus|Selera bisa berubah menjelang haid.|Makan teratur;Siapkan camilan beragam;Tanpa menyalahkan diri
Perut Kembung|Kembung termasuk keluhan yang sering muncul.|Pakai pakaian longgar;Jalan santai;Kurangi yang sangat asin
Sulit Tidur|Tidur bisa terganggu sebelum haid.|Jam tidur tetap;Kurangi kafein sore;Redupkan layar
Sedih Tanpa Sebab Jelas|Perasaan bisa naik turun.|Akui perasaanmu;Cerita pada orang dekat;Lakukan hal lembut
Payudara Nyeri|Payudara bisa terasa tegang menjelang haid.|Pakai bra yang pas;Perhatikan polanya;Periksakan benjolan baru
Mengatur Jadwal|Mengenali pola membantu merencanakan.|Sisakan waktu istirahat;Cicil tugas lebih awal;Luwes pada rencana
Gerak untuk Suasana Hati|Aktivitas teratur dapat membantu gejala PMS.|Jalan kaki;Peregangan;Pilih yang kamu suka
Menjelaskan pada Orang Dekat|Orang lain lebih mudah mendukung bila tahu.|Sampaikan saat tenang;Sebut bantuan yang diinginkan;Ucapkan terima kasih`],
['Rest & Relaxation','Lelah yang menetap berminggu-minggu meski sudah istirahat perlu diperiksakan',`Napas Pelan|Napas yang santai memberi jeda.|Duduk nyaman;Hembuskan perlahan;Ulangi semampunya
Istirahat Mata|Mata perlu jeda dari layar.|Lihat jauh sesekali;Berkedip;Atur terang layar
Tidur Siang Singkat|Tidur sebentar dapat menyegarkan.|Sekitar 20 menit;Pasang alarm;Hindari terlalu sore
Ritual Sebelum Tidur|Urutan yang sama memberi tanda waktunya istirahat.|Cuci muka;Matikan lampu terang;Baca ringan
Jeda Saat Belajar|Jeda membantu menjaga fokus.|Belajar 25 menit;Istirahat 5 menit;Berdiri sebentar
Istirahat Sosial|Menyendiri sebentar boleh.|Sampaikan dengan baik;Matikan notifikasi;Kembali saat siap
Mendengarkan Musik Tenang|Musik bisa menemani rileks.|Pilih volume nyaman;Pejamkan mata;Nikmati satu lagu
Duduk di Alam|Suasana luar ruang bisa menyegarkan.|Lihat langit;Dengar suara sekitar;Tanpa target
Melepas Tegang Otot|Tubuh sering menegang tanpa disadari.|Turunkan bahu;Kendurkan rahang;Regangkan tangan
Libur Tanpa Rasa Bersalah|Istirahat adalah kebutuhan.|Jadwalkan;Pilih yang ringan;Nikmati
Saat Pikiran Ramai|Menuliskannya bisa melegakan.|Tulis semua;Tandai yang mendesak;Tutup buku`],
['Healthy Lifestyle','Konsultasikan ke tenaga kesehatan sebelum perubahan besar, terutama bila punya kondisi kesehatan',`Sarapan yang Mudah|Sarapan sederhana sudah membantu memulai hari.|Siapkan dari malam;Sertakan protein;Tambah buah
Buah dan Sayur|Variasi warna memberi variasi zat gizi.|Tambah satu porsi;Pilih yang musiman;Cuci bersih
Sumber Zat Besi|Zat besi penting, apalagi bagi yang haid.|Daging atau telur;Kacang dan sayur hijau;Padukan dengan buah
Cukup Minum|Air membantu tubuh bekerja.|Bawa botol;Minum sepanjang hari;Tambah saat panas
Aktif Setiap Hari|Gerak kecil tetap berarti.|Naik tangga;Jalan sebentar;Bersepeda santai
Cuci Tangan|Cara sederhana mencegah penularan penyakit.|Pakai sabun;Gosok sekitar 20 detik;Keringkan
Kesehatan Gigi|Gigi dan gusi perlu dirawat rutin.|Sikat dua kali sehari;Pakai pasta berfluoride;Periksa berkala
Matahari dan Kulit|Lindungi kulit dari sinar kuat.|Pakai tabir surya;Gunakan topi;Cari teduh siang hari
Postur Saat Belajar|Posisi nyaman mengurangi pegal.|Layar setinggi mata;Kaki menapak;Ganti posisi
Jajan dengan Bijak|Jajan boleh, pilih dengan sadar.|Cek kebersihan;Batasi yang sangat manis;Variasikan
Pemeriksaan Berkala|Cek kesehatan membantu mengenali masalah lebih awal.|Catat keluhan;Bawa daftar pertanyaan;Ikuti anjuran`],
['Self-Love & Self-Worth','Bila rasa tidak berharga terus menetap, bicaralah dengan psikolog atau orang yang kamu percaya',`Bicara Lembut pada Diri|Kata-kata pada diri berpengaruh.|Perhatikan nadanya;Ganti yang kasar;Ulangi pelan
Menghargai Usaha|Usaha layak diakui walau hasil belum pas.|Catat yang dicoba;Beri jeda;Lanjutkan
Daftar Kekuatan|Setiap orang punya hal baik.|Tulis lima;Tanya teman;Baca saat ragu
Memaafkan Diri|Semua orang bisa keliru.|Akui;Perbaiki;Lepaskan pelan-pelan
Tubuhku Bukan Proyek|Tubuh melakukan banyak hal untukmu.|Sebut fungsinya;Pakai baju nyaman;Kurangi komentar negatif
Kencan dengan Diri|Waktu sendiri bisa menyenangkan.|Pilih kegiatan;Jadwalkan;Nikmati tanpa buru-buru
Berhenti Minta Maaf Berlebihan|Kamu boleh hadir apa adanya.|Sadari kebiasaannya;Ganti dengan terima kasih;Latih
Nilai yang Kupegang|Mengenal nilai membantu memilih.|Tulis tiga nilai;Lihat keputusanmu;Sesuaikan
Saat Ditolak|Penolakan bukan ukuran dirimu.|Akui kecewa;Cari dukungan;Coba lagi saat siap
Ruang untuk Salah|Belajar memerlukan salah.|Turunkan tuntutan;Tanya;Catat pelajaran
Surat untuk Diri|Menulis bisa menguatkan.|Tulis seperti ke sahabat;Sebut hal yang dibanggakan;Simpan`]
].forEach(([t,note,v])=>v.split('\n').forEach((x,i)=>GTX.push(t+'|'+x+'|'+note+'|'+PENGINGAT[i%PENGINGAT.length])));
gtr2();

/* ===== Girl Talk: 5 topik terakhir ===== */
[['Everyday Girl Problems','Bila masalah kecil terus berulang dan mengganggu, cerita pada orang tepercaya atau tenaga ahli',`Jerawat Muncul Mendadak|Jerawat umum terjadi.|Jangan dipencet;Cuci muka lembut;Periksa bila parah
Rambut Susah Diatur|Hari rambut berantakan itu biasa.|Ikat sederhana;Sisir perlahan;Kurangi panas
Lupa Bawa Barang|Daftar kecil membantu.|Siapkan dari malam;Buat daftar;Taruh dekat pintu
Baju Terasa Tidak Cocok|Kenyamanan lebih penting.|Siapkan andalan;Pilih yang pas;Jangan menyalahkan tubuh
Kesiangan|Pagi terburu-buru bisa terjadi.|Tarik napas;Kerjakan yang wajib;Tidur lebih awal nanti
Bau Badan|Keringat wajar terjadi.|Mandi teratur;Ganti baju;Pakai deodoran bila cocok
Kaki Lecet|Sepatu baru kadang menggesek.|Pakai kaus kaki;Tutup lecet;Beri jeda
Canggung Saat Bicara|Banyak orang merasakannya.|Siapkan pembuka;Dengarkan;Santai saja
Meja Berantakan|Rapikan sedikit saja.|Buang sampah;Kelompokkan barang;Lima menit
HP Hampir Habis|Persiapan mengurangi panik.|Isi sebelum pergi;Hemat daya;Catat nomor penting
Hari Serba Salah|Satu hari buruk bukan seluruh hidup.|Jeda;Lakukan hal nyaman;Mulai lagi besok`],
['Beauty & Personal Care','Periksa ke dokter kulit bila ada iritasi berat, luka yang tak sembuh, atau perubahan yang mengkhawatirkan',`Mencuci Muka|Cukup lembut, tidak perlu digosok keras.|Cuci pagi dan malam;Pakai air biasa;Tepuk kering
Pelembap|Pelembap membantu menjaga lapisan kulit.|Pilih sesuai kulit;Pakai setelah cuci muka;Perhatikan reaksi
Tabir Surya|Perlindungan dipakai setiap hari.|Pilih minimal SPF 30;Ratakan;Ulangi saat lama di luar
Membersihkan Riasan|Bersihkan sebelum tidur.|Gunakan pembersih;Lembut di area mata;Cuci muka
Alat Rias Bersih|Alat kotor bisa memicu iritasi.|Cuci kuas;Jangan berbagi produk mata;Buang yang kedaluwarsa
Uji Produk Baru|Coba sedikit dulu.|Oles di area kecil;Tunggu beberapa hari;Hentikan bila perih
Perawatan Rambut|Rambut tiap orang berbeda.|Keramas sesuai kebutuhan;Sisir lembut;Kurangi panas
Kuku Sehat|Kuku bersih mengurangi kotoran.|Potong rapi;Jangan digigit;Bersihkan bawahnya
Bibir Kering|Bibir bisa kering karena cuaca.|Pakai pelembap bibir;Jangan dijilat;Cukup minum
Produk Viral|Tidak semua cocok untukmu.|Baca label;Cek izin edar BPOM;Jangan terburu-buru
Berbagi Barang Pribadi|Sebagian barang sebaiknya milik sendiri.|Handuk sendiri;Alat cukur sendiri;Lipstik sendiri`],
['Understanding Your Feelings','Bila perasaan berat menetap atau mengganggu kegiatan, temui psikolog atau tenaga kesehatan',`Dengarkan Tubuhmu|Perasaan sering terasa di tubuh.|Cek bahu;Cek napas;Beri nama
Pemicu Perasaan|Mengenali pemicu membantu bersiap.|Catat kejadian;Catat reaksi;Lihat pola
Antara Lapar dan Kesal|Kebutuhan dasar memengaruhi suasana hati.|Sudah makan;Sudah tidur;Sudah minum
Rasa Iri|Iri bisa menunjukkan keinginan.|Akui;Tanyakan apa yang diinginkan;Ambil langkah
Rasa Bersalah|Bersalah berbeda dengan merasa buruk sepenuhnya.|Cek faktanya;Perbaiki yang bisa;Maafkan diri
Rasa Malu|Malu sering membuat ingin bersembunyi.|Bernapas;Cerita pada yang aman;Ingat semua pernah
Rasa Takut|Takut memberi tanda waspada.|Nilai bahayanya;Cari dukungan;Langkah kecil
Bosan|Bosan bisa tanda butuh variasi.|Coba hal baru;Keluar sebentar;Hubungi teman
Gembira|Perasaan baik juga layak disadari.|Nikmati;Catat;Bagikan
Mati Rasa|Kadang perasaan terasa datar.|Istirahat;Lakukan hal sederhana;Cari bantuan bila berlanjut
Mengatakan Perasaan|Orang lain tidak selalu bisa menebak.|Mulai dengan aku merasa;Sebut situasinya;Sebut kebutuhanmu`],
['Little Life Advice','Untuk keputusan besar, minta pendapat orang yang berpengalaman',`Jeda Sebelum Membalas|Pesan saat emosi sering disesali.|Tulis dulu;Tunggu;Baca ulang
Kerjakan yang Kecil|Tugas singkat jangan ditumpuk.|Balas pesan penting;Rapikan;Catat
Simpan Uang Sedikit|Kebiasaan menabung mulai dari kecil.|Sisihkan lebih dulu;Catat belanja;Tentukan tujuan
Tepati Janji Kecil|Kepercayaan tumbuh dari hal kecil.|Janji secukupnya;Catat;Kabari bila batal
Jaga Data Pribadi|Tidak semua perlu dibagikan.|Rahasiakan kata sandi;Atur privasi;Waspada tautan
Datang Lebih Awal|Waktu cadangan mengurangi panik.|Cek rute;Siapkan barang;Berangkat awal
Bilang Terima Kasih|Ucapan sederhana berarti.|Sebut hal spesifik;Sampaikan langsung;Biasakan
Belajar Berkata Tidak Tahu|Jujur membuka kesempatan belajar.|Akui;Cari tahu;Kabari kembali
Cadangkan Data|Berkas penting perlu salinan.|Simpan di dua tempat;Beri nama jelas;Cek berkala
Tidur Sebelum Memutuskan|Lelah memengaruhi penilaian.|Tunda bila bisa;Tulis pilihan;Tinjau pagi
Nikmati Proses|Hidup tidak harus dikejar terus.|Perhatikan hal kecil;Beri jeda;Syukuri`],
['Things Every Girl Should Know','Dalam keadaan darurat hubungi 112 atau datangi layanan kesehatan terdekat; untuk kekerasan pada perempuan dan anak ada layanan SAPA 129',`Tubuhmu Milikmu|Kamu berhak menolak sentuhan yang tidak diinginkan.|Katakan tidak;Menjauh;Lapor pada orang tepercaya
Kenali Siklusmu|Mengenal pola membantu mengenali perubahan.|Catat tanggal;Catat gejala;Tanya bila ragu
Kenali Payudaramu|Tahu kondisi biasanya membantu.|Perhatikan bentuk;Rasakan benjolan;Periksakan perubahan
Keputihan|Cairan bening atau putih tanpa bau menyengat umumnya wajar.|Perhatikan warna;Perhatikan bau dan gatal;Periksa bila berubah
Jangan Douching|Vagina membersihkan dirinya sendiri.|Cukup area luar;Air biasa;Hindari pewangi
Buang Air Kecil|Menahan terlalu lama tidak baik.|Cukup minum;Bersihkan depan ke belakang;Periksa bila perih
Vaksin HPV|Vaksin membantu mencegah kanker serviks.|Tanya tenaga kesehatan;Cek program;Simpan catatan
Obat Harus Dibaca|Aturan pakai penting.|Baca label;Tanya apoteker;Jangan bagi obat resep
Keamanan Daring|Foto dan data bisa disalahgunakan.|Jangan kirim yang pribadi;Simpan bukti ancaman;Cari bantuan
Kamu Boleh Bertanya|Tidak ada pertanyaan bodoh soal kesehatan.|Tulis pertanyaan;Pilih sumber tepercaya;Konsultasi
Punya Orang Tepercaya|Dukungan membantu saat sulit.|Pilih satu atau dua;Simpan nomornya;Hubungi saat perlu`]
].forEach(([t,note,v])=>v.split('\n').forEach((x,i)=>GTX.push(t+'|'+x+'|'+note+'|'+PENGINGAT[i%PENGINGAT.length])));
gtr2();

/* ===== Cerdas Cermat Sejarah: jadi 50 soal ===== */
[`Presiden pertama Republik Indonesia?|Soekarno|Soeharto|Hatta|Habibie|Dilantik 18 Agustus 1945.
Hari Pahlawan diperingati pada?|10 November|17 Agustus|28 Oktober|1 Juni|Mengenang pertempuran Surabaya 1945.
Pencipta lagu Indonesia Raya?|W.R. Supratman|Ismail Marzuki|Kusbini|Ibu Sud|Diperdengarkan pada Kongres Pemuda 1928.
Candi Hindu terkenal di dekat Yogyakarta?|Prambanan|Borobudur|Mendut|Muara Takus|Terkait kisah Roro Jonggrang.
Julukan Ki Hajar Dewantara?|Bapak Pendidikan Nasional|Bapak Koperasi|Bapak Proklamator|Bapak Pembangunan|Pendiri Taman Siswa.
Negara yang lama menjajah Indonesia lewat Hindia Belanda?|Belanda|Prancis|Jerman|Spanyol|Berakhir setelah 1942 dan revolusi kemerdekaan.
Pahlawan perempuan dari Aceh?|Cut Nyak Dien|Kartini|Dewi Sartika|Maria Walanda Maramis|Berjuang dalam Perang Aceh.
Tanggal Hari Lahir Pancasila?|1 Juni|1 Oktober|20 Mei|22 Desember|Merujuk pidato Soekarno 1945.
Pahlawan bergelar Jenderal Besar yang memimpin gerilya?|Sudirman|Diponegoro|Pattimura|Antasari|Memimpin gerilya meski sakit.
Rumah tempat Proklamasi dibacakan berada di kota?|Jakarta|Bandung|Surabaya|Yogyakarta|Di Jalan Pegangsaan Timur 56.
Manusia pertama yang menginjak Bulan?|Neil Armstrong|Yuri Gagarin|Buzz Aldrin|John Glenn|Terjadi pada 1969.
Piramida Giza dibangun oleh peradaban?|Mesir Kuno|Romawi|Maya|Persia|Sebagai makam firaun.`,
`Tahun Jepang mulai menduduki Indonesia?|1942|1939|1945|1950|Belanda menyerah di Kalijati.
Singkatan BPUPKI berkaitan dengan persiapan?|Kemerdekaan|Pemilu|Olimpiade|Perdagangan|Bersidang pada 1945.
Peristiwa sebelum Proklamasi saat Soekarno-Hatta dibawa pemuda?|Rengasdengklok|Bandung Lautan Api|Ambarawa|Medan Area|Terjadi 16 Agustus 1945.
Pengetik naskah Proklamasi?|Sayuti Melik|Sukarni|Chaerul Saleh|B.M. Diah|Ia mengetik dari tulisan tangan Soekarno.
Raja Majapahit pada masa kejayaan?|Hayam Wuruk|Raden Wijaya|Jayanegara|Kertanegara|Didampingi Gajah Mada.
Kerajaan Islam pertama yang sering disebut di Nusantara?|Samudera Pasai|Demak|Banten|Gowa|Berada di Aceh.
Kerajaan Kutai berada di pulau?|Kalimantan|Jawa|Sumatra|Sulawesi|Dikenal lewat prasasti Yupa.
Pahlawan dari Maluku bergelar Kapitan?|Pattimura|Hasanuddin|Imam Bonjol|Sisingamangaraja|Nama aslinya Thomas Matulessy.
Julukan Sultan Hasanuddin?|Ayam Jantan dari Timur|Singa Aceh|Harimau Jawa|Macan Sumatra|Sultan Gowa.
Perang Padri dipimpin antara lain oleh?|Imam Bonjol|Antasari|Diponegoro|Pattimura|Terjadi di Sumatra Barat.
Revolusi yang dimulai 1789?|Revolusi Prancis|Revolusi Rusia|Revolusi Amerika|Revolusi Tiongkok|Ditandai penyerbuan Bastille.
Penemu benua Amerika menurut pelayaran 1492 dari Eropa?|Christopher Columbus|Vasco da Gama|Magellan|James Cook|Benua itu sudah dihuni penduduk asli.`,
`Perjanjian 1949 yang mengakui kedaulatan Indonesia lewat konferensi di Den Haag?|Konferensi Meja Bundar|Linggarjati|Renville|Roem-Royen|Pengakuan pada Desember 1949.
Perjanjian 1948 di atas kapal Amerika?|Renville|Linggarjati|Kalijati|Giyanti|Nama kapalnya USS Renville.
Tahun Dekret Presiden kembali ke UUD 1945?|1959|1950|1966|1955|Dikeluarkan 5 Juli.
Pemilu pertama Indonesia?|1955|1945|1971|1999|Memilih DPR dan Konstituante.
Perjanjian 1755 yang membagi Mataram?|Giyanti|Bongaya|Salatiga|Kalijati|Melahirkan Surakarta dan Yogyakarta.
Perjanjian 1667 terkait Kerajaan Gowa?|Bongaya|Giyanti|Renville|Linggarjati|Dibuat dengan VOC.
VOC didirikan pada tahun?|1602|1511|1799|1830|Dibubarkan pada 1799.
Portugis menguasai Malaka pada tahun?|1511|1602|1492|1619|Dipimpin Albuquerque.
Tahun Reformasi dan berakhirnya Orde Baru?|1998|1996|2001|2004|Soeharto mundur 21 Mei.
Tahun runtuhnya Tembok Berlin?|1989|1991|1975|1961|Jerman bersatu pada 1990.
Perang Dunia I dimulai pada tahun?|1914|1918|1939|1905|Berakhir pada 1918.`].forEach((s,i)=>CC.Sejarah[i]+='\n'+s);

/* ===== Cerdas Cermat: 4 kategori jadi 50 soal (@ memisahkan tingkat) ===== */
Object.entries({
'Pengetahuan Umum':`Jumlah provinsi Pulau Jawa termasuk DKI dan DIY?|6|4|5|7|Termasuk Banten.
Jumlah bulan setahun?|12|10|11|13|Januari sampai Desember.
Warna campuran biru dan kuning?|Hijau|Ungu|Jingga|Cokelat|Campuran cat.
Jumlah sisi segitiga?|3|4|5|6|Punya tiga sudut.
Hari setelah Senin?|Selasa|Rabu|Minggu|Kamis|Urutan hari.
Hewan berbelalai?|Gajah|Badak|Kuda|Sapi|Belalai dipakai mengambil makanan.
Satu lusin berjumlah?|12|10|20|24|Satu gros 144.
Tempat meminjam buku?|Perpustakaan|Apotek|Bioskop|Bengkel|Ada pustakawan.
Jumlah huruf alfabet Latin?|26|24|28|30|A sampai Z.
Warna lampu lalu lintas untuk berhenti?|Merah|Hijau|Kuning|Biru|Kuning tanda bersiap.
Satu jam berapa detik?|3600|600|360|6000|60 × 60.
Hari Kartini diperingati?|21 April|2 Mei|22 Desember|1 Juni|Hari lahir Kartini.
@
Hari Ibu di Indonesia?|22 Desember|21 April|10 November|23 Juli|Merujuk Kongres Perempuan 1928.
Hari Anak Nasional?|23 Juli|2 Mei|1 Juni|17 Juli|Diperingati tiap tahun.
Olimpiade musim panas biasanya tiap?|4 tahun|2 tahun|5 tahun|1 tahun|Pernah ada pengecualian.
Jumlah cincin lambang Olimpiade?|5|4|6|7|Melambangkan benua.
Satu abad sama dengan?|100 tahun|10 tahun|50 tahun|1000 tahun|Satu dasawarsa 10 tahun.
Organisasi PBB untuk pendidikan dan budaya?|UNESCO|UNICEF|WHO|IMF|Mengelola daftar warisan dunia.
Jumlah pemain bola voli satu tim di lapangan?|6|5|7|11|Satu libero boleh bergantian.
Mata uang Inggris?|Pound sterling|Euro|Dolar|Franc|Simbolnya £.
Lambang sila ketiga Pancasila?|Pohon beringin|Bintang|Rantai|Padi kapas|Persatuan Indonesia.
Lambang sila pertama?|Bintang|Kepala banteng|Rantai|Pohon beringin|Ketuhanan Yang Maha Esa.
Alat ukur tekanan udara?|Barometer|Higrometer|Anemometer|Termometer|Higrometer untuk kelembapan.
Jumlah derajat satu lingkaran?|360|180|90|270|Setengahnya 180.
@
Angka Romawi D bernilai?|500|100|1000|50|M bernilai 1000.
Windu adalah kurun berapa tahun?|8|5|10|12|Istilah dari kalender Jawa.
Satu kodi berjumlah?|20|12|10|24|Sering untuk kain.
Kantor pusat ASEAN berada di?|Jakarta|Bangkok|Manila|Singapura|Sekretariat ASEAN.
Pengarang novel Laskar Pelangi?|Andrea Hirata|Tere Liye|Dee Lestari|Ahmad Fuadi|Berlatar Belitung.
Pelukis Mona Lisa?|Leonardo da Vinci|Michelangelo|Van Gogh|Picasso|Disimpan di Louvre.
Teori relativitas dikemukakan oleh?|Albert Einstein|Isaac Newton|Galileo|Darwin|Terbit 1905 dan 1915.
Penemu vaksin cacar pertama?|Edward Jenner|Louis Pasteur|Fleming|Koch|Tahun 1796.
Penemu penisilin?|Alexander Fleming|Jenner|Pasteur|Curie|Tahun 1928.
Organisasi pangan dunia PBB?|FAO|ILO|WHO|WTO|Berpusat di Roma.
Jumlah negara pendiri ASEAN?|5|6|10|4|Termasuk Indonesia.`,
Teknologi:`Alat memasukkan suara ke komputer?|Mikrofon|Speaker|Monitor|Printer|Perangkat masukan.
Tombol untuk menghapus di kiri kursor?|Backspace|Enter|Shift|Tab|Delete menghapus di kanan.
Pintasan salin di Windows?|Ctrl+C|Ctrl+V|Ctrl+X|Ctrl+Z|Ctrl+V menempel.
Pintasan tempel di Windows?|Ctrl+V|Ctrl+C|Ctrl+S|Ctrl+P|Menempel isi papan klip.
Pintasan simpan?|Ctrl+S|Ctrl+D|Ctrl+A|Ctrl+N|Simpan berkala.
Aplikasi pengolah angka?|Spreadsheet|Pengolah kata|Pemutar musik|Peramban|Contohnya Excel.
Aplikasi untuk membuka situs?|Peramban|Kalkulator|Kamera|Galeri|Disebut browser.
Surat elektronik disebut?|Email|SMS|Blog|Forum|Memakai alamat khusus.
Sinyal jaringan nirkabel rumahan?|Wi-Fi|HDMI|USB|VGA|HDMI untuk gambar dan suara.
Alat memindai dokumen?|Scanner|Speaker|Router|Proyektor|Hasilnya berkas digital.
Perangkat penunjuk di layar?|Mouse|Modem|RAM|CPU|Laptop memakai touchpad.
Kepanjangan USB?|Universal Serial Bus|United System Board|Ultra Speed Box|User Software Base|Standar sambungan.
@
Sistem operasi ponsel dari Google?|Android|iOS|Windows|macOS|iOS milik Apple.
Ekstensi berkas gambar?|JPG|MP3|DOCX|ZIP|PNG juga gambar.
Ekstensi berkas musik?|MP3|PDF|PNG|XLSX|Format audio.
Penyimpanan berkas lewat internet?|Cloud|RAM|Cache CPU|BIOS|Bisa diakses dari mana saja.
Program perusak disebut?|Malware|Freeware|Firmware|Hardware|Termasuk virus.
Kepanjangan URL?|Uniform Resource Locator|United Record Link|User Route List|Unit Reading Line|Alamat di web.
Penjaga lalu lintas jaringan?|Firewall|Driver|Codec|Widget|Menyaring koneksi.
Verifikasi dua langkah berguna untuk?|Menambah keamanan akun|Mempercepat internet|Menghemat baterai|Memperbesar memori|Butuh kode tambahan.
Bahasa untuk mengatur tampilan web?|CSS|HTML|SQL|XML|Mengatur warna dan tata letak.
Bahasa interaksi di peramban?|JavaScript|COBOL|SQL|Assembly|Berbeda dari Java.
Kumpulan data terorganisasi?|Basis data|Antivirus|Peramban|Kernel|Disebut database.
Kepanjangan AI?|Artificial Intelligence|Automatic Internet|Applied Information|Active Interface|Kecerdasan buatan.
@
Bilangan biner 111 dalam desimal?|7|3|6|8|4+2+1.
Bilangan desimal 5 dalam biner?|101|110|011|111|4+1.
Basis bilangan heksadesimal?|16|8|10|2|Memakai 0-9 dan A-F.
Struktur data antrean bersifat?|FIFO|LIFO|Acak|Hierarkis|Masuk pertama keluar pertama.
Protokol pengirim email?|SMTP|HTTP|FTP|DNS|IMAP untuk membaca.
Layanan penerjemah nama domain ke IP?|DNS|DHCP|SMTP|SSH|Seperti buku telepon.
Kesalahan dalam program disebut?|Bug|Byte|Pixel|Port|Mencarinya disebut debugging.
Penerjemah kode sumber sekaligus ke kode mesin?|Compiler|Browser|Router|Editor|Interpreter menjalankan bertahap.
Kunci utama pada tabel basis data?|Primary key|Foreign key|Index bebas|Query|Nilainya unik.
Perintah SQL mengubah data?|UPDATE|SELECT|DROP|CREATE|Pakai WHERE dengan hati-hati.
Versi alamat IP sepanjang 128 bit?|IPv6|IPv4|IPv2|IPv8|IPv4 32 bit.`,
Budaya:`Gamelan banyak dikenal dari daerah?|Jawa dan Bali|Papua|Aceh|Ambon|Ansambel musik.
Pertunjukan boneka kulit?|Wayang kulit|Lenong|Ketoprak|Ludruk|Dipimpin dalang.
Orang yang memainkan wayang?|Dalang|Sinden|Penari|Pemahat|Sinden bernyanyi.
Rumah adat Jawa?|Joglo|Honai|Gadang|Tongkonan|Atapnya khas.
Rumah adat Papua pegunungan?|Honai|Joglo|Limas|Panjang|Menjaga kehangatan.
Ondel-ondel khas?|Betawi|Sunda|Bugis|Dayak|Boneka besar.
Reog berasal dari?|Ponorogo|Solo|Bandung|Padang|Jawa Timur.
Pempek khas kota?|Palembang|Medan|Semarang|Manado|Berbahan ikan.
Gudeg khas?|Yogyakarta|Makassar|Pontianak|Kupang|Berbahan nangka muda.
Hanbok busana dari?|Korea|Jepang|India|Thailand|Dipakai pada hari raya.
Sari busana dari?|India|Tiongkok|Turki|Vietnam|Kain panjang dililit.
Tari Piring dari?|Sumatra Barat|Bali|Banten|Maluku|Penari memegang piring.
@
Tari Pendet berasal dari?|Bali|Aceh|Riau|Papua|Sering untuk penyambutan.
Tifa dimainkan dengan cara?|Dipukul|Ditiup|Dipetik|Digesek|Khas Papua dan Maluku.
Suling dimainkan dengan?|Ditiup|Dipukul|Dipetik|Digoyang|Dari bambu.
Kain songket dibuat dengan cara?|Ditenun|Dicetak|Dirajut|Disulam mesin|Memakai benang hias.
Batik tulis memakai alat?|Canting|Kuas cat|Jarum|Palu|Berisi malam panas.
Lagu Ampar-Ampar Pisang dari?|Kalimantan Selatan|Jawa Tengah|Bali|Aceh|Lagu daerah.
Lagu Yamko Rambe Yamko dikenal dari?|Papua|Sumatra Barat|Banten|Madura|Lagu daerah.
Karapan sapi khas?|Madura|Lombok|Flores|Nias|Lomba pacu sapi.
Lompat batu khas?|Nias|Bangka|Seram|Sumba|Disebut fahombo.
Sekaten digelar di keraton Yogyakarta dan?|Surakarta|Banten|Kutai|Ternate|Terkait Maulid Nabi.
Angpao identik dengan perayaan?|Imlek|Nyepi|Waisak|Natal|Amplop merah.
Hari raya Nyepi dijalankan umat?|Hindu|Buddha|Konghucu|Kristen|Tahun Baru Saka.
@
Keris diakui UNESCO dari negara?|Indonesia|Malaysia|Brunei|Filipina|Diproklamasikan 2005.
Subak adalah sistem?|Pengairan sawah Bali|Tarian|Rumah adat|Upacara laut|Diakui UNESCO 2012.
Noken dari Papua berupa?|Tas rajut atau anyaman|Topi|Perisai|Alat musik|Diakui UNESCO 2012.
Pinisi adalah?|Kapal layar tradisional|Kain|Senjata|Rumah|Tradisi Sulawesi Selatan.
Sasando berasal dari pulau?|Rote|Nias|Buru|Bintan|Nusa Tenggara Timur.
Upacara Rambu Solo milik masyarakat?|Toraja|Baduy|Asmat|Sasak|Upacara pemakaman.
Tradisi Kasada dijalankan suku?|Tengger|Baduy|Samin|Osing|Di Gunung Bromo.
Seni ukir kayu Papua yang terkenal dari suku?|Asmat|Gayo|Bajo|Kaili|Bermakna leluhur.
Festival Tabuik ada di kota?|Pariaman|Jepara|Kediri|Palu|Sumatra Barat.
Aksara asli daerah Jawa?|Hanacaraka|Hangeul|Kanji|Pegon Latin|Disebut juga aksara Jawa.
Aksara Lontara dipakai masyarakat?|Bugis-Makassar|Batak|Sunda|Bali|Sulawesi Selatan.`,
'Bahasa Indonesia':`Antonim "besar"?|Kecil|Luas|Tinggi|Berat|Lawan kata.
Sinonim "senang"?|Gembira|Sedih|Marah|Takut|Persamaan kata.
Antonim "panjang"?|Pendek|Lebar|Tipis|Jauh|Lawan kata.
Sinonim "pandai"?|Pintar|Lambat|Ramah|Kuat|Persamaan kata.
Kata benda?|Meja|Berlari|Indah|Cepat|Menunjuk benda.
Kata sifat?|Cantik|Membaca|Buku|Kemarin|Menjelaskan sifat.
Kalimat perintah diakhiri umumnya dengan?|Tanda seru|Tanda tanya|Koma|Titik dua|Bisa juga titik.
Huruf pertama kalimat ditulis?|Kapital|Kecil|Miring|Tebal|Aturan ejaan.
Kata tanya untuk tempat?|Di mana|Kapan|Siapa|Mengapa|Kapan untuk waktu.
Kata tanya untuk alasan?|Mengapa|Siapa|Berapa|Kapan|Jawabannya sebab.
Imbuhan pada "berjalan"?|ber-|me-|ter-|di-|Awalan.
"Saya" adalah kata?|Ganti orang pertama|Kerja|Sifat|Depan|Pronomina.
@
Penulisan "ke" yang benar?|ke sekolah|kesekolah|ke-sekolah|Kesekolah|ke sebagai kata depan dipisah.
Penulisan yang benar untuk kata kerja pasif?|ditulis|di tulis|di-tulis|Di tulis|di- awalan disambung.
Ejaan baku untuk kata yang berarti petuah?|Nasihat|Nasehat|Nasihad|Nasehad|Sesuai KBBI.
Ejaan baku untuk kata yang berarti persetujuan?|Izin|Ijin|Idzin|Ijinn|Sesuai KBBI.
Ejaan baku untuk kata yang berarti kegiatan?|Aktivitas|Aktifitas|Aktipitas|Activitas|Tetapi: aktif.
Ejaan baku untuk daftar pembagian waktu?|Jadwal|Jadual|Jadwel|Jadval|Sesuai KBBI.
Ejaan baku untuk kata yang berarti mutu?|Kualitas|Kwalitas|Kualiti|Qualitas|Sesuai KBBI.
Makna "rendah hati"?|Tidak sombong|Mudah marah|Penakut|Malas|Ungkapan.
Makna "kepala dingin"?|Tenang|Sakit|Cuek|Keras|Ungkapan.
Makna "kambing hitam"?|Pihak yang disalahkan|Hewan peliharaan|Orang kaya|Penolong|Ungkapan.
Kalimat yang diawali "Meskipun" menyatakan?|Perlawanan|Sebab|Waktu|Tujuan|Konsesif.
Pantun umumnya bersajak?|a-b-a-b|a-a-b-b|a-b-c-d|bebas|Dua sampiran, dua isi.
@
Ejaan baku untuk kata yang berarti penguraian?|Analisis|Analisa|Analysis|Analisys|Turunannya: menganalisis.
Ejaan baku untuk kata yang berarti intisari?|Hakikat|Hakekat|Hakihat|Hakeket|Sesuai KBBI.
Ejaan baku untuk sasaran pengamatan?|Objek|Obyek|Objeck|Obyeck|Demikian juga subjek.
Ejaan baku untuk kata yang berarti seperlunya?|Sekadar|Sekedar|Skedar|Sekader|Dari kata kadar.
Imbuhan me- yang tepat pada kata "pengaruh"?|memengaruhi|mempengaruhi|mepengaruhi|memperngaruhi|Huruf p luluh.
Imbuhan yang tepat pada kata "sukses"?|menyukseskan|mensukseskan|mengsukseskan|menyuksekan|Huruf s luluh.
Majas perbandingan dengan kata "bagaikan"?|Simile|Metafora|Ironi|Litotes|Memakai kata pembanding.
Majas merendahkan diri?|Litotes|Hiperbola|Personifikasi|Repetisi|Contoh: mampir ke gubuk kami.
Paragraf dengan ide pokok di awal?|Deduktif|Induktif|Naratif|Ekspositoris|Induktif di akhir.
Kata yang bunyinya sama, makna berbeda, tulisan sama?|Homonim|Sinonim|Antonim|Akronim|Contoh: bisa.
Singkatan yang dibaca sebagai kata?|Akronim|Homofon|Majas|Imbuhan|Contoh: tilang.`}).forEach(([k,v])=>v.split('@').forEach((s,i)=>CC[k][i]+='\n'+s.trim()));

/* ===== English Games: 51 soal per kategori (17 per tingkat). @ memisahkan tingkat ===== */
(()=>{const lv=Object.keys(EN.Vocabulary);
const put=(cat,text,make)=>text.split('@').forEach((s,i)=>{const rows=s.trim().split('\n');rows.forEach(r=>EN[cat][lv[i]].push(make(r,rows)))});
const others=(rows,ans,col)=>shuf(rows.map(x=>x.split('=')[col]).filter(x=>x!==ans)).slice(0,2);
put('Vocabulary',`book=buku
chair=kursi
water=air
house=rumah
bird=burung
milk=susu
door=pintu
sun=matahari
rain=hujan
tree=pohon
shoes=sepatu
bread=roti
school=sekolah
hand=tangan
@
kitchen=dapur
library=perpustakaan
bridge=jembatan
neighbor=tetangga
journey=perjalanan
blanket=selimut
mirror=cermin
weather=cuaca
breakfast=sarapan
hungry=lapar
lend=meminjamkan
quiet=tenang
beach=pantai
ticket=tiket
@
achieve=mencapai
curious=penasaran
reluctant=enggan
abundant=berlimpah
generous=murah hati
fragile=rapuh
patient=sabar
improve=meningkatkan
purpose=tujuan
environment=lingkungan
decision=keputusan
confident=percaya diri
rarely=jarang
although=meskipun`,(r,rows)=>{const[w,a]=r.split('=');return`Apa arti “${w}”?|${[a,...others(rows,a,1)].join(';')}|${w} = ${a}.|${w}`});
put('Spelling',`because;becouse;becaus;karena
people;peple;poeple;orang-orang
school;scool;shcool;sekolah
water;watter;woter;air
mother;mothar;muther;ibu
house;hause;houes;rumah
yellow;yelow;yellou;kuning
apple;aple;appel;apel
table;tabel;teble;meja
chicken;chiken;chickin;ayam
flower;flawer;flowre;bunga
night;nigth;nite;malam
write;wriet;writte;menulis
green;gren;grean;hijau
@
beautiful;beautifull;beutiful;cantik
tomorrow;tommorow;tomorow;besok
different;diffrent;diferent;berbeda
favourite;favourit;faverite;favorit (ejaan Inggris British)
library;libary;librery;perpustakaan
February;Febuary;Februery;Februari
Wednesday;Wensday;Wednsday;Rabu
receive;recieve;receve;menerima
believe;beleive;belive;percaya
vegetable;vegatable;vegtable;sayuran
restaurant;restaurent;restarant;restoran
calendar;calender;calandar;kalender
business;bussiness;busines;bisnis
until;untill;untl;sampai
@
necessary;neccessary;necesary;perlu
definitely;definately;definitly;pasti
separate;seperate;separete;terpisah
environment;enviroment;environmant;lingkungan
accommodation;accomodation;acommodation;akomodasi
embarrass;embarass;embarras;mempermalukan
government;goverment;governmant;pemerintah
occurrence;occurence;occurrance;kejadian
rhythm;rythm;rhythem;irama
conscience;concience;consciense;hati nurani
maintenance;maintainance;maintenence;pemeliharaan
privilege;priviledge;privelege;hak istimewa
questionnaire;questionaire;questionnare;kuesioner
millennium;millenium;milennium;milenium`,r=>{const[a,b,c,m]=r.split(';');return`Pilih ejaan yang benar (arti: ${m}).|${a};${b};${c}|Ejaan benar: ${a}, artinya ${m}.`});
put('Riddles',`I am yellow and monkeys love me.=Banana
I shine in the sky at night and change shape.=Moon
I have pages and tell stories.=Book
I am a big animal with a long trunk.=Elephant
You wear me on your head.=Hat
I swim and live in water.=Fish
I give milk and say moo.=Cow
You open me when it rains.=Umbrella
I have two wheels and pedals.=Bicycle
I am sweet and made by bees.=Honey
You sleep on me.=Bed
I tell you the time.=Clock
I am cold and melt in the sun.=Ice
I have a very long neck.=Giraffe
@
I have keys but open no doors.=Piano
I have hands but cannot clap.=Watch
You use me to see your own face.=Mirror
I get wetter the more I dry.=Towel
I have a neck but no head.=Bottle
I have teeth but cannot bite.=Comb
I follow you on sunny days.=Shadow
I appear after rain with many colors.=Rainbow
I have cities and rivers but no people.=Map
You buy me to eat but never eat me.=Plate
I go up when the rain comes down.=Umbrella
I have one eye but cannot see.=Needle
I can fly without wings and cry without eyes.=Cloud
I have a tongue but cannot taste anything.=Shoe
@
The more you take, the more you leave behind.=Footsteps
I can be broken without being touched.=Promise
I speak without a mouth and answer in the mountains.=Echo
The more of me there is, the less you see.=Darkness
I am always coming but never arrive.=Tomorrow
I belong to you but others use me more.=Your name
I can be cracked, made, told and played.=Joke
I have roots nobody sees and I am taller than trees.=Mountain
If you share me, you no longer keep me.=Secret
I am full of holes but still hold water.=Sponge
I run but never walk and have a mouth but never eat.=River
I only go up and never come down.=Age
I vanish the moment you say my name.=Silence
I can fill a room but take up no space.=Light`,(r,rows)=>{const[q,a]=r.split('=');return`${q} What am I?|${[a,...others(rows,a,1)].join(';')}|Jawabannya ${a}, sesuai petunjuk “${q}”`});
put('Grammar',`He ___ my brother.;is;are;am;He memakai is.
We ___ at home.;are;is;am;We memakai are.
___ you like tea?;Do;Does;Is;You memakai do.
___ she like cats?;Does;Do;Are;She memakai does.
I have ___ apple.;an;a;the many;Bunyi vokal memakai an.
This is ___ book.;a;an;some;Bunyi konsonan memakai a.
The cat is ___ the table.;under;at night;of;Under berarti di bawah.
One child, two ___.;children;childs;childrens;Jamak child adalah children.
She can ___.;swim;swims;swimming;Setelah can, kata kerja dasar.
___ is my mother. She is kind.;She;He;It;Mother memakai she.
They ___ football every Sunday.;play;plays;playing;Subjek jamak tanpa s.
My father ___ coffee every morning.;drinks;drink;drinking;Subjek tunggal memakai s.
I was born ___ May.;in;on;at;Bulan memakai in.
These ___ my shoes.;are;is;am;These bermakna jamak.
@
I ___ to Bali last year.;went;go;have go;Last year memakai past tense.
She ___ reading now.;is;was;does;Present continuous: is + verb-ing.
They ___ tired yesterday.;were;was;are;Yesterday dan they memakai were.
He has ___ his homework.;finished;finish;finishing;Present perfect memakai verb ketiga.
We meet ___ Monday.;on;in;at;Hari memakai on.
The class starts ___ seven.;at;on;in;Jam memakai at.
Each student ___ a card.;has;have;having;Each diikuti kata kerja tunggal.
You ___ wear a helmet; it is the law.;must;might;would;Must menyatakan keharusan.
This bag is ___ than that one.;cheaper;cheap;cheapest;Perbandingan dua benda.
Rina hurt ___.;herself;himself;itself;Refleksif untuk she.
I will call you when I ___.;arrive;will arrive;arrived;Setelah when untuk masa depan memakai present.
There ___ some milk in the glass.;is;are;were;Milk tidak terhitung.
She didn’t ___ the movie.;watch;watched;watches;Setelah didn’t, kata kerja dasar.
I am interested ___ music.;in;on;at;Interested in.
@
If it rains, we ___ stay home.;will;would;had;Conditional tipe 1.
If I ___ rich, I would travel.;were;am;will be;Conditional tipe 2.
By the time we came, the film ___.;had started;has started;starts;Past perfect.
The letter ___ yesterday.;was sent;sent;has send;Kalimat pasif lampau.
She suggested ___ early.;leaving;to leave;leave;Suggest diikuti verb-ing.
Neither of the answers ___ correct.;is;are being;were been;Neither of sering dianggap tunggal dalam bahasa formal.
He is the man ___ helped me.;who;which;whose;Who untuk orang.
I have lived here ___ 2020.;since;for;during;Since diikuti titik waktu.
We have waited ___ two hours.;for;since;from;For diikuti lamanya.
I wish I ___ more time.;had;have;will have;Wish untuk keadaan sekarang memakai past.
The news ___ surprising.;is;are;were being;News tidak terhitung.
You should ___ told me.;have;has;had;Should have + verb ketiga.
Not only ___ sing, but she also dances.;does she;she does;she;Inversi setelah not only.
He made me ___.;laugh;to laugh;laughing;Make + objek + verb dasar.`,r=>{const[q,a,b,c,w]=r.split(';');return`${q}|${a};${b};${c}|${w}`});
put('Sentence',`I am happy.;I is happy.;I happy am.;Saya senang.
This is my bag.;This my bag is.;Is this bag my.;Ini tas saya.
She likes music.;She like music.;She music likes.;Dia suka musik.
We are friends.;We is friends.;Friends are we is.;Kami berteman.
He can run fast.;He can runs fast.;He run can fast.;Dia bisa berlari cepat.
I eat rice.;I rice eat.;Me eats rice.;Saya makan nasi.
The sky is blue.;The sky are blue.;Blue the is sky.;Langit itu biru.
They have a dog.;They has a dog.;They a dog have.;Mereka punya anjing.
My name is Lina.;My name are Lina.;Name my Lina is.;Nama saya Lina.
Please sit down.;Please sits down.;Please to sit down.;Silakan duduk.
How are you?;How you are?;How is you?;Apa kabar?
I do not know.;I not know.;I do not knows.;Saya tidak tahu.
She is a nurse.;She is nurse a.;She a nurse.;Dia seorang perawat.
There are two cats.;There is two cats.;There are two cat.;Ada dua kucing.
@
Where do you live?;Where you live?;Where does you live?;Kamu tinggal di mana?
I am studying now.;I studying now.;I am study now.;Saya sedang belajar.
He went home early.;He goed home early.;He went to home early.;Dia pulang lebih awal.
Can you help me, please?;Can you to help me?;You can help me please?;Bisakah kamu membantuku?
She always gets up early.;She gets always up early.;She always get up early.;Dia selalu bangun pagi.
I have never been to Japan.;I have never be to Japan.;I never have been in Japan to.;Saya belum pernah ke Jepang.
This book is more interesting.;This book is more interest.;This book more interesting.;Buku ini lebih menarik.
We didn’t see him.;We didn’t saw him.;We don’t saw him.;Kami tidak melihatnya.
What time is it?;What time it is?;What is time it?;Jam berapa sekarang?
I would like some water.;I would like a water some.;I would likes some water.;Saya ingin air.
She has been working since morning.;She has working since morning.;She is been work since morning.;Dia bekerja sejak pagi.
How much is this shirt?;How many is this shirt?;How much this shirt is?;Berapa harga baju ini?
Let me know if you need help.;Let me to know if you need help.;Let me know if you will need helps.;Kabari jika butuh bantuan.
I enjoy reading novels.;I enjoy to read novels.;I enjoy read novels.;Saya menikmati membaca novel.
@
Had I known, I would have come.;If I had know, I would come.;Had I knew, I would have came.;Seandainya tahu, saya pasti datang.
The house was built in 1990.;The house built in 1990 was.;The house was build in 1990.;Rumah itu dibangun tahun 1990.
I am looking forward to seeing you.;I am looking forward to see you.;I look forward seeing you.;Saya menantikan bertemu kamu.
She asked me where I lived.;She asked me where did I live.;She asked me where do I live.;Dia bertanya di mana saya tinggal.
Hardly had we left when it rained.;Hardly we had left when it rained.;Hardly had we leave when it rained.;Baru saja pergi, hujan turun.
He is used to waking up early.;He is used to wake up early.;He used to waking up early.;Dia terbiasa bangun pagi.
You had better leave now.;You had better to leave now.;You have better leave now.;Sebaiknya kamu pergi sekarang.
It is high time we started.;It is high time we start to.;It is high time we are start.;Sudah saatnya kita mulai.
Despite the rain, we went out.;Despite of the rain, we went out.;Despite it rained, we went out.;Meski hujan, kami pergi.
The more you practice, the better you become.;More you practice, more better you become.;The more you practice, better you become the.;Makin berlatih, makin mahir.
I would rather stay at home.;I would rather to stay at home.;I would rather staying at home.;Saya lebih memilih di rumah.
Not until then did I understand.;Not until then I understood did.;Not until then I did understood.;Baru saat itu saya paham.
She is one of the students who study hard.;She is one of the student who studies hard.;She one of the students who study hard.;Dia salah satu siswa yang rajin.
We need to have the car repaired.;We need to have the car repair.;We need have repaired the car to.;Kami perlu memperbaiki mobil (lewat orang lain).`,r=>{const[a,b,c,m]=r.split(';');return`Pilih kalimat yang benar (arti: ${m})|${a};${b};${c}|${a} = ${m}`});
})();
Object.keys(EN).forEach(n=>Object.assign(enCats[n],{n:10,d:'10–25 soal acak per sesi'}));

/* ===== Cerdas Cermat: 5 kategori terakhir ===== */
(()=>{const row=(q,a,w,why)=>[q,a,...w,why].join('|');
const num=(q,a,why)=>row(q,a,[a+1,a-1,a+10],why);
const range=n=>Array.from({length:n},(_,i)=>i),N=[17,17,16];
CC.Matematika=N.map((n,l)=>range(n).map(i=>{const a=i+3,b=i%7+2,c=i%5+2;
 if(l===0)return i%2?num(`${a} + ${b*3} = ?`,a+b*3,`Jumlahkan ${a} dan ${b*3}.`):num(`${a} × ${b} = ?`,a*b,`${a} dikali ${b}.`);
 if(l===1)return i%2?num(`${a} + ${b} × ${c} = ?`,a+b*c,`Perkalian dulu: ${b*c}, lalu tambah ${a}.`):num(`Keliling persegi panjang ${a+b} cm × ${b} cm (dalam cm)?`,2*(a+2*b),`2 × (${a+b} + ${b}).`);
 return i%2?num(`${b+1}x + ${a} = ${(b+1)*c+a}. Nilai x?`,c,`(${(b+1)*c+a} − ${a}) ÷ ${b+1}.`):num(`${a*10} barang didiskon 20%, lalu ditambah ${b}. Hasilnya?`,a*8+b,`80% dari ${a*10} adalah ${a*8}, tambah ${b}.`)}).join('\n'));
CC.Logika=N.map((n,l)=>range(n).map(i=>{const s=i+2,d=i%5+2;
 if(l===0)return num(`Lanjutkan: ${[0,1,2,3].map(k=>s+d*k).join(', ')}, ?`,s+4*d,`Tambah ${d} setiap langkah.`);
 if(l===1)return num(`Lanjutkan: ${[1,2,3,4].map(k=>k*k+s).join(', ')}, ?`,25+s,`Bilangan kuadrat ditambah ${s}.`);
 let x=s,y=s+d;const q=[x,y];for(let k=0;k<3;k++){[x,y]=[y,x+y];q.push(y)}return num(`Lanjutkan: ${q.join(', ')}, ?`,x+y,'Tiap angka adalah jumlah dua angka sebelumnya.')}).join('\n'));
CC['Bahasa Inggris']=['easy','medium','hard'].map((_,l)=>{const lv=Object.keys(EN.Vocabulary)[l],n=N[l];return shuf([...EN.Vocabulary[lv],...EN.Grammar[lv]]).slice(0,n).map(s=>{const[q,o,e]=s.split('|'),op=o.split(';');return[q,...op,...['Tidak ada yang tepat'].slice(0,4-op.length),e].join('|')}).join('\n')});
})();
Object.entries({
'Alam dan Lingkungan':`Sampah daun termasuk?|Organik|Anorganik|Berbahaya|Logam|Bisa terurai.
Botol plastik termasuk?|Anorganik|Organik|Kompos|Pupuk|Sulit terurai.
Hutan bakau melindungi pantai dari?|Abrasi|Gempa|Gerhana|Petir|Akarnya menahan ombak.
Pohon menghasilkan gas?|Oksigen|Helium|Metana|Neon|Lewat fotosintesis.
3R: Reduce, Reuse, dan?|Recycle|Remove|Rebuild|Return|Daur ulang.
Hewan khas Pulau Komodo?|Komodo|Panda|Kanguru|Zebra|Kadal terbesar.
Bunga besar berbau menyengat dari Sumatra?|Rafflesia|Melati|Anggrek|Teratai|Tumbuhan parasit.
Air hujan berasal dari?|Awan|Bulan|Batu|Bintang|Hasil pengembunan.
Hewan pemakan tumbuhan disebut?|Herbivora|Karnivora|Omnivora|Parasit|Contoh: sapi.
Hewan pemakan daging?|Karnivora|Herbivora|Produsen|Pengurai|Contoh: harimau.
Cara menghemat air?|Menutup keran|Membiarkan mengalir|Mencuci satu per satu lama|Menyiram jalan|Langkah sederhana.
Contoh energi terbarukan?|Matahari|Batu bara|Bensin|Solar|Tidak habis dipakai.
Menanam kembali hutan gundul disebut?|Reboisasi|Abrasi|Erosi|Urbanisasi|Memulihkan hutan.
Tempat tinggal alami makhluk hidup?|Habitat|Populasi|Spesies|Kompos|Misalnya hutan.
Pupuk dari sampah organik?|Kompos|Urea|Plastik|Semen|Hasil penguraian.
Burung khas Papua?|Cenderawasih|Unta|Pinguin|Merak India|Bulunya indah.
Membakar sampah menimbulkan?|Polusi udara|Udara bersih|Hujan es|Tanah subur|Asapnya berbahaya.
@
Gas rumah kaca utama dari pembakaran fosil?|Karbon dioksida|Oksigen|Nitrogen|Argon|Menahan panas.
Lapisan pelindung dari sinar UV?|Ozon|Troposfer|Ionosfer saja|Litosfer|Ada di stratosfer.
Penguraian sisa makhluk hidup dilakukan?|Dekomposer|Produsen|Karnivora|Herbivora|Contoh: jamur.
Produsen dalam rantai makanan?|Tumbuhan hijau|Ular|Elang|Jamur|Membuat makanan sendiri.
Pengikisan tanah oleh air atau angin?|Erosi|Sedimentasi|Evaporasi|Reboisasi|Dicegah dengan vegetasi.
Orang utan hidup alami di Sumatra dan?|Kalimantan|Jawa|Bali|Sulawesi|Satwa dilindungi.
Anoa berasal dari?|Sulawesi|Jawa|Sumatra|Bali|Kerbau kerdil.
Badak bercula satu bertahan di?|Ujung Kulon|Way Kambas|Baluran|Bunaken|Di Banten.
Baterai bekas sebaiknya?|Dikumpulkan sebagai limbah B3|Dibakar|Dikubur di taman|Dibuang ke sungai|Mengandung bahan berbahaya.
Terumbu karang dibentuk oleh?|Hewan karang|Lumut|Batu apung|Ikan|Polip karang.
Siklus air sesudah penguapan?|Kondensasi|Infiltrasi|Fotosintesis|Erosi|Membentuk awan.
Ikan pesut Mahakam adalah?|Lumba-lumba air tawar|Hiu|Belut|Pari|Terancam punah.
Hutan hujan tropis bercurah hujan?|Tinggi|Sangat rendah|Nol|Hanya salju|Keanekaragaman besar.
Hari Lingkungan Hidup Sedunia?|5 Juni|22 April|2 Mei|1 Desember|22 April Hari Bumi.
Hari Bumi diperingati?|22 April|5 Juni|21 Maret|17 Agustus|Sejak 1970.
Tumbuhan yang menempel tanpa mengambil makanan inang?|Epifit|Parasit|Saprofit|Karnivora|Contoh: anggrek.
Air meresap ke tanah disebut?|Infiltrasi|Evaporasi|Transpirasi|Presipitasi|Mengisi air tanah.
@
Ledakan alga akibat pupuk berlebih?|Eutrofikasi|Abrasi|Intrusi|Suksesi|Oksigen air turun.
Masuknya air laut ke air tanah?|Intrusi|Erosi|Infiltrasi|Abrasi|Akibat sumur berlebihan.
Perubahan komunitas bertahap?|Suksesi|Mutasi|Migrasi|Eutrofikasi|Menuju klimaks.
Spesies yang hanya ada di satu wilayah?|Endemik|Invasif|Kosmopolit|Domestik|Contoh: komodo.
Spesies pendatang yang merusak?|Invasif|Endemik|Langka|Pengurai|Contoh: eceng gondok.
Penumpukan zat beracun di rantai makanan?|Biomagnifikasi|Fotosintesis|Nitrifikasi|Fermentasi|Tertinggi di predator puncak.
Perlindungan di habitat asli?|In situ|Ex situ|Invitro|Reboisasi|Contoh: taman nasional.
Kebun binatang termasuk konservasi?|Ex situ|In situ|Alami|Liar|Di luar habitat.
Garis Weber terkait persebaran?|Fauna|Iklim|Mineral|Arus|Di Indonesia timur.
Gas utama dari sampah membusuk tanpa oksigen?|Metana|Oksigen|Helium|Ozon|Gas rumah kaca kuat.
Hujan asam terutama akibat?|Sulfur dan nitrogen oksida|Uap air murni|Oksigen|Helium|Dari pembakaran.
Lahan gambut kering mudah?|Terbakar|Membeku|Menjadi laut|Menjadi pasir|Simpan banyak karbon.
Kesepakatan iklim 2015?|Paris Agreement|Protokol Montreal|Traktat Antarktika|Konvensi Jenewa|Membatasi pemanasan.
Protokol Montreal mengatur?|Zat perusak ozon|Senjata|Perikanan|Hutan|Termasuk CFC.
Mikroplastik berukuran kurang dari?|5 mm|5 cm|50 cm|1 m|Bisa masuk rantai makanan.
Simbiosis saling menguntungkan?|Mutualisme|Parasitisme|Komensalisme|Predasi|Contoh: lebah dan bunga.`,
'Pengetahuan Sehari-hari':`Sebelum makan sebaiknya?|Cuci tangan pakai sabun|Lap ke baju|Meniup tangan|Tidak perlu apa pun|Mencegah kuman.
Saat lampu merah, pengendara harus?|Berhenti|Ngebut|Membunyikan klakson terus|Putar balik|Aturan lalu lintas.
Menyeberang aman di?|Zebra cross|Tikungan|Tengah tol|Balik bus|Tengok kanan-kiri.
Pakaian dijemur agar?|Kering|Basah|Menyusut|Berwarna|Dibantu panas dan angin.
Makanan sisa sebaiknya disimpan di?|Kulkas|Bawah sinar matahari|Lantai|Kamar mandi|Memperlambat bakteri.
Sebelum tidur gigi sebaiknya?|Disikat|Dibiarkan|Diberi gula|Dibilas teh|Mencegah karies.
Alat makan sup?|Sendok|Garpu|Pisau|Sumpit saja|Menampung kuah.
Saat bersin sebaiknya?|Tutup dengan siku atau tisu|Arahkan ke teman|Tahan napas lama|Tutup mata saja|Mencegah percikan.
Nomor darurat umum di Indonesia?|112|100|999|123|Panggilan darurat.
Sampah dibuang ke?|Tempat sampah|Selokan|Jalan|Sungai|Menjaga kebersihan.
Payung berguna saat?|Hujan|Tidur|Memasak|Mandi|Juga saat terik.
Kompor selesai dipakai harus?|Dimatikan|Dikecilkan saja|Ditutup kain|Ditinggal|Mencegah kebakaran.
Uang kembalian sebaiknya?|Dihitung|Dibuang|Disobek|Ditinggal|Agar sesuai.
Kalau menerima bantuan, ucapkan?|Terima kasih|Permisi|Selamat tidur|Sampai jumpa|Sopan santun.
Meminta tolong diawali kata?|Tolong|Awas|Cepat|Hei|Lebih sopan.
Helm dipakai untuk melindungi?|Kepala|Kaki|Perut|Tangan|Wajib bagi pengendara motor.
Air minum dari keran sebaiknya?|Dimasak atau diolah dulu|Langsung diminum selalu|Dicampur sabun|Dijemur saja|Membunuh kuman.
@
Tanggal kedaluwarsa menunjukkan?|Batas aman atau mutu produk|Tanggal beli|Harga|Berat|Cek sebelum membeli.
Api akibat minyak di wajan dipadamkan dengan?|Ditutup rapat|Disiram air|Dikipas|Dibawa berlari|Matikan kompor.
Kabel terkelupas sebaiknya?|Tidak dipakai dan diganti|Dibasahi|Dipegang|Diikat saja|Risiko setrum.
Kode OTP harus?|Dirahasiakan|Dibagikan ke penelepon|Diunggah|Dikirim ke grup|Petugas resmi tidak memintanya.
Anggaran bulanan membantu?|Mengatur pengeluaran|Menambah utang|Menghapus harga|Mempercepat belanja|Catat pemasukan.
Kebutuhan pokok contohnya?|Makanan|Koleksi mainan|Gawai terbaru|Aksesori|Dahulukan kebutuhan.
Sebelum menyebar berita sebaiknya?|Cek sumbernya|Langsung teruskan|Ubah judul|Tambahkan dugaan|Mencegah hoaks.
BPJS Kesehatan adalah program?|Jaminan kesehatan|Pajak kendaraan|Listrik|Pendidikan|Jaminan sosial.
KTP adalah?|Kartu identitas penduduk|Kartu belanja|Tiket|Ijazah|Untuk warga memenuhi syarat.
SIM diperlukan untuk?|Mengemudi|Memilih sekolah|Berobat|Membeli makanan|Surat izin mengemudi.
Tabung gas bocor, lakukan?|Buka jendela, jangan nyalakan api|Nyalakan korek|Nyalakan lampu|Tutup rapat ruangan|Cegah percikan.
Sayur dicuci sebaiknya dengan?|Air mengalir|Deterjen|Pewangi|Minyak|Mengurangi kotoran.
Struk belanja berguna sebagai?|Bukti transaksi|Pembungkus obat|Mata uang|Identitas|Untuk komplain.
Diskon 50% dari Rp20.000?|Rp10.000|Rp5.000|Rp15.000|Rp19.500|Separuh harga.
Ukuran 1 kilogram sama dengan?|1000 gram|100 gram|10 gram|500 gram|Kilo berarti seribu.
Saat gempa di dalam ruangan?|Berlindung di bawah meja kokoh|Naik lift|Berdiri dekat kaca|Lari ke tangga saat guncangan|Lindungi kepala.
Obat diminum sesuai?|Aturan pakai|Warna kemasan|Saran iklan|Perkiraan sendiri|Tanya apoteker.
@
Label "halal" di Indonesia diurus oleh?|BPJPH|BMKG|BPS|KPU|Badan jaminan produk halal.
Izin edar obat dan makanan diawasi?|BPOM|BMKG|OJK|KPU|Cek nomor izin.
Prakiraan cuaca resmi dari?|BMKG|BPOM|OJK|BPS|Juga info gempa.
Jasa keuangan diawasi?|OJK|BMKG|BPOM|KPU|Cek legalitas pinjaman.
Data statistik resmi dikeluarkan?|BPS|BPOM|KPK|PMI|Badan Pusat Statistik.
Bunga majemuk dihitung dari?|Pokok dan bunga sebelumnya|Pokok saja|Biaya admin|Tanggal lahir|Tumbuh lebih cepat.
Dana darurat dipakai untuk?|Kebutuhan tak terduga|Belanja impulsif|Hadiah rutin|Spekulasi|Disimpan agar mudah diambil.
Tautan hadiah mencurigakan sebaiknya?|Tidak diklik|Diisi data|Disebar|Dibayar|Modus penipuan.
Daya 100 watt menyala 10 jam memakai?|1 kWh|100 kWh|10 kWh|0,1 kWh|1000 watt-jam.
Alat pemutus arus saat beban berlebih?|MCB|Stabilo|Adaptor|Saklar lampu|Pengaman listrik.
Kebakaran listrik jangan dipadamkan dengan?|Air|APAR serbuk|Memutus daya|APAR CO2|Air menghantar listrik.
Garansi adalah?|Jaminan dari penjual atau produsen|Diskon|Cicilan|Pajak|Simpan buktinya.
Kontrak sebaiknya sebelum ditandatangani?|Dibaca lengkap|Dilipat|Difoto saja|Langsung diteken|Tanyakan yang belum jelas.
Kata sandi tiap akun sebaiknya?|Berbeda|Sama semua|Nama sendiri|Ditempel di layar|Batasi dampak kebocoran.
Pertolongan awal luka lecet kecil?|Bersihkan dengan air mengalir|Beri pasta gigi|Beri kopi|Tiup terus|Lalu tutup bila perlu.
Donor darah di Indonesia umumnya lewat?|PMI|BPS|KPU|BMKG|Palang Merah Indonesia.`}).forEach(([k,v])=>CC[k]=v.split('@').map(s=>s.trim()));
MN.games.find(m=>m[0]==='cc')[3]=Object.keys(CC).length+' kategori';ccMenu();

/* ===== Health Corner: satu faktor = satu opsi untuk keluhan lain. format: label|saran|tingkat ===== */
(()=>{const G=['Kapan muncul','Gejala penyerta','Faktor yang mungkin berkaitan','Tanda bahaya'];
const add=(k,p,s,groups)=>EX[k]={g:groups.map((t,i)=>[G[i],t.trim().split('\n').map(x=>{const[a,b,c]=x.split('|');return[a,b,i===3?2:+c||0]})]),p,s};
add('Sakit kepala','Kemungkinan terkait: sakit kepala tegang, migrain, kurang minum atau tidur, atau infeksi ringan. Ini bukan diagnosis.',['Istirahat di tempat tenang.','Minum air dan makan teratur.','Pereda nyeri hanya sesuai aturan kemasan; tanyakan apoteker.','Periksa bila sering kambuh atau makin berat.'],[
`Pagi hari|Perhatikan kualitas tidurmu; periksa bila berulang.|1
Setelah lama menatap layar|Beri jeda mata.
Saat terlambat makan|Makan teratur.
Menjelang atau saat haid|Catat polanya.`,
`Berdenyut satu sisi|Bisa mengarah ke migrain; periksa bila berulang.|1
Seperti diikat|Sering terkait ketegangan.
Mual|Makan sedikit-sedikit.
Silau atau terganggu suara|Istirahat di ruang redup.`,
`Kurang tidur|Atur jam tidur.
Kurang minum|Minum bertahap.
Stres|Ambil jeda dan napas pelan.
Kafein berlebih atau mendadak berhenti|Kurangi bertahap.
Terlalu sering minum pereda nyeri|Bisa membuat sakit kepala berulang; konsultasikan.|1
*Penyebab belum diketahui|Catat waktu dan pemicu.`,
`Mendadak sangat hebat|Segera ke IGD.
Disertai lemah satu sisi atau bicara pelo|Segera ke IGD.
Demam dengan leher kaku|Segera ke IGD.
Setelah benturan kepala|Segera periksa.
Penglihatan hilang atau ganda|Segera ke IGD.`]);
add('Pusing','Kemungkinan terkait: kurang minum, terlambat makan, kurang darah, gangguan keseimbangan, atau tekanan darah. Ini bukan diagnosis.',['Duduk atau berbaring sampai reda.','Bangun perlahan.','Jangan mengemudi saat pusing.','Periksa bila berulang.'],[
`Saat bangun berdiri|Berdiri pelan-pelan.
Saat menggerakkan kepala|Bisa terkait keseimbangan; periksakan.|1
Saat haid|Perhatikan banyaknya darah; periksa bila deras.|1
Saat cuaca panas|Cari tempat teduh dan minum.`,
`Ruangan terasa berputar|Periksakan.|1
Lemas atau pucat|Bisa terkait kurang darah; periksa.|1
Mual|Istirahat dan minum sedikit-sedikit.
Telinga berdenging|Periksakan.|1`,
`Belum makan|Makan sesuatu.
Kurang minum|Minum bertahap.
Kurang tidur|Istirahat cukup.
Obat tertentu|Tanyakan dokter atau apoteker.|1
*Penyebab belum diketahui|Catat kapan muncul.`,
`Pingsan|Segera cari bantuan.
Nyeri dada atau sesak|Segera ke IGD.
Lemah satu sisi atau bicara pelo|Segera ke IGD.
Sakit kepala mendadak hebat|Segera ke IGD.`]);
add('Sakit perut','Kemungkinan terkait: gangguan pencernaan, sembelit, diare, nyeri haid, atau infeksi. Ini bukan diagnosis.',['Istirahat.','Minum cukup.','Makan porsi kecil yang hambar.','Periksa bila menetap lebih dari beberapa hari.'],[
`Setelah makan|Catat jenis makanannya.
Saat perut kosong|Makan teratur.
Saat haid|Kompres hangat berlapis kain.
Terus-menerus|Sebaiknya periksa.|1`,
`Kembung|Kurangi soda, makan pelan.
Diare|Ganti cairan, oralit bila perlu.
Sembelit|Tambah serat dan minum.
Mual|Makan sedikit-sedikit.
Nyeri saat buang air kecil|Periksakan.|1`,
`Makanan pedas|Kurangi dulu.
Makanan kurang bersih|Pantau diare dan demam.|1
Susu atau olahannya|Amati apakah selalu memicu.
Stres|Napas pelan dan istirahat.
Mungkin hamil|Lakukan tes dan periksa.|1
*Penyebab belum diketahui|Catat lokasi dan waktunya.`,
`Nyeri sangat hebat|Segera ke IGD.
Perut kanan bawah makin nyeri|Segera ke IGD.
Muntah darah atau BAB hitam|Segera ke IGD.
Perut keras atau pingsan|Segera ke IGD.`]);
add('Sakit gigi','Kemungkinan terkait: gigi berlubang, gusi meradang, gigi sensitif, atau gigi bungsu. Pemeriksaan dokter gigi diperlukan.',['Kumur air garam hangat.','Sikat lembut.','Hindari yang memicu.','Buat janji ke dokter gigi.'],[
`Saat minum dingin atau panas|Bisa gigi sensitif atau berlubang.|1
Saat menggigit|Jangan mengunyah di sisi itu.|1
Malam hari|Tinggikan bantal dan segera jadwalkan periksa.|1`,
`Gusi bengkak|Perlu diperiksa.|1
Gusi berdarah|Sikat lembut dan periksa.|1
Bau mulut|Jaga kebersihan dan periksa.|1`,
`Banyak makanan manis|Kurangi dan sikat gigi.
Gigi bungsu tumbuh|Periksakan.|1
Gigi retak atau terbentur|Periksa segera.|1
*Penyebab belum diketahui|Dokter gigi dapat memeriksa.`,
`Wajah atau leher bengkak|Segera ke IGD.
Sulit menelan atau bernapas|Segera ke IGD.
Demam dengan bengkak|Periksa hari ini.`]);
add('Sariawan','Kemungkinan terkait: luka tergigit, iritasi, stres, kekurangan zat gizi, atau infeksi. Ini bukan diagnosis.',['Sikat dengan bulu halus.','Hindari pedas, asam, dan panas.','Tanyakan apoteker soal obat oles.','Periksa bila lebih dari 2–3 minggu.'],[
`Setelah tergigit|Biasanya membaik; hindari menggigit lagi.
Menjelang haid|Catat polanya.
Sering kambuh|Periksakan.|1`,
`Perih saat makan|Pilih makanan lunak.
Jumlahnya banyak|Periksakan.|1
Gusi berdarah|Periksa ke dokter gigi.|1`,
`Kawat gigi atau gesekan|Konsultasikan ke dokter gigi.
Pasta gigi tertentu|Coba ganti.
Stres atau kurang tidur|Istirahat cukup.
Kurang buah dan sayur|Variasikan makanan.
*Penyebab belum diketahui|Catat pemicunya.`,
`Tidak sembuh lebih dari 3 minggu|Periksa ke dokter.
Disertai demam tinggi|Periksa segera.
Sulit minum|Periksa segera.`]);
})();
health(0);
Object.assign(PLV,{mat:['Easy (3)','Easy (4)','Normal (6)','Hard (8)','Hard (10)'],pat:['Easy','Easy+','Normal','Hard','Hard+']});

/* ===== Cek Suasana Hati: 16 pilihan ===== */
(()=>{const M=`😊|Senang|Nikmati momennya dan tulis apa yang membuatmu senang.
🥰|Bahagia|Bagikan: kirim pesan terima kasih ke seseorang.
😌|Tenang|Jaga rasa ini dengan napas pelan atau jalan santai.
🥳|Semangat|Pakai energinya untuk satu hal yang ingin kamu selesaikan.
😐|Biasa saja|Tidak apa-apa. Coba satu hal kecil yang baru.
😔|Sedih|Beri ruang untuk sedih, lalu hubungi orang yang kamu percaya.
🫂|Kesepian|Sapa satu teman atau keluarga dengan pesan singkat.
😰|Cemas|Hembuskan napas perlahan dan sebut lima benda di sekitarmu.
😟|Khawatir|Tulis kekhawatiranmu, pisahkan yang bisa kamu kendalikan.
😤|Kesal|Ambil jeda, regangkan bahu, lalu lihat lagi nanti.
😡|Marah|Menjauh sebentar sebelum membalas apa pun.
😞|Kecewa|Akui harapanmu, lalu cari satu hal yang masih bisa dilakukan.
😴|Lelah|Istirahat dulu. Tugas yang tidak mendesak boleh menunggu.
🥱|Bosan|Pilih kegiatan 10 menit: menggambar, lagu baru, atau merapikan meja.
😵|Kewalahan|Tulis semua tugas, kerjakan satu yang paling kecil.
😕|Bingung dengan perasaan|Tidak harus punya nama sekarang. Tulis apa yang tubuhmu rasakan.`.split('\n').map(x=>x.split('|'));
const old=$('#moods'),n=old.cloneNode(false);old.replaceWith(n);
n.innerHTML=M.map((m,i)=>`<button class="btn ghost sm" data-mi="${i}">${m[0]} ${m[1]}</button>`).join(' ');
n.onclick=e=>{const b=e.target.closest('[data-mi]');if(!b)return;const m=M[b.dataset.mi];$('#moodRes').innerHTML=`<b>${m[0]} ${m[1]}</b><br>${m[2]}<br><small>Semua perasaan wajar. Kalau terasa berat terus-menerus, ceritakan pada orang tepercaya atau psikolog.</small>`;mark();save()};
$('#moodRes').textContent='Pilih satu perasaan untuk melihat saran kecil ♡';})();

/* ===== Checklist Harian berkategori ===== */
(()=>{const C={'Perawatan Diri':['Membersihkan diri','Menjaga gigi dan mulut','Memakai produk perawatan sesuai kebutuhan','Mengganti pakaian bersih'],'Kebutuhan Tubuh':['Minum air','Makan teratur','Makan beragam','Beristirahat','Bergerak ringan sesuai kemampuan'],'Kesehatan Mental':['Memeriksa perasaan','Waktu untuk diri sendiri','Mengambil jeda','Menulis yang dipikirkan'],Produktivitas:['Menentukan prioritas','Menyelesaikan tugas semampunya','Merapikan barang','Mengatur waktu istirahat'],'Bahagia dan Relasi':['Melakukan hobi','Menghubungi orang terdekat','Mengapresiasi hal kecil','Menikmati waktu pribadi']};
const card=$('#cl').closest('.card');card.hidden=true;card.style.display='none';card.insertAdjacentHTML('afterend','<div class="card" id="ck2"></div>');
const all=Object.values(C).flat().length,draw=()=>{if(!S.ck2||S.ck2.d!==today())S.ck2={d:today(),v:[]};const v=S.ck2.v,p=Math.round(v.length/all*100);
$('#ck2').innerHTML=`<h3>Checklist Harian</h3><div class="bar"><i style="width:${p}%"></i></div><p class="mini">${v.length} dari ${all} selesai (${p}%)</p>${Object.entries(C).map(([k,a])=>`<h4>${k}</h4>${a.map(x=>`<label class="opt"><input type="checkbox" value="${x}" ${v.includes(x)?'checked':''}><span>${x}</span></label>`).join('')}`).join('')}<p class="result">${p===100?'Semua selesai. Terima kasih sudah merawat dirimu 🌷':v.length?'Bagus, pelan-pelan saja.':'Mulai dari satu hal kecil.'}</p><button class="btn ghost sm" data-reset="1">Reset hari ini</button>`};
$('#ck2').onchange=e=>{const t=e.target,v=S.ck2.v;if(t.checked)v.push(t.value);else v.splice(v.indexOf(t.value),1);mark();save();draw()};
$('#ck2').onclick=e=>{if(e.target.closest('[data-reset]')){S.ck2.v=[];save();draw()}};draw()})();

/* ===== Ruang Kecilku: penjelasan tiap pilihan ===== */
(()=>{const I=[['Daftar hal yang kamu syukuri.','Membantu memperhatikan hal baik.','Catatanmu tersimpan sebagai daftar syukur.','Tulis satu hal kecil dari hari ini.'],['Kumpulan hal favoritmu.','Mengenali yang membuatmu nyaman.','Kamu punya daftar penghibur saat butuh.','Isi makanan, tempat, atau kegiatan favorit.'],['Daftar lagu atau artis pilihan.','Menemani suasana hati.','Judul tersimpan sebagai daftar putar catatan (tidak memutar musik).','Buat campuran lagu tenang dan ceria.'],['Tujuan pribadimu.','Membantu fokus pada langkah berikutnya.','Tujuan tersimpan dan bisa ditinjau.','Tulis tujuan kecil yang jelas.'],['Kenangan yang menyenangkan.','Mengingat momen baik.','Kenangan tersimpan untuk dibaca lagi.','Tulis siapa, di mana, dan apa yang kamu rasakan.'],['Keberhasilan kecilmu.','Melihat kemajuan sendiri.','Daftar pencapaianmu bertambah.','Hal sederhana juga boleh dicatat.'],['Pengingat jam bersiap tidur.','Membantu tidur lebih teratur.','Pengingat muncul selama halaman sedang terbuka.','Pilih jam yang realistis.']];
const myr1=myr;myr=()=>{myr1();const i=MYL.findIndex(m=>m[0]===myt),x=I[i];if(x)$('#my').insertAdjacentHTML('beforeend',`<div class="result"><b>${MYL[i][1]}</b><br>Penjelasan: ${x[0]}<br>Manfaat: ${x[1]}<br>Hasilnya: ${x[2]}<br>Saran: ${x[3]}</div>`)};myr()})();

/* ===== Seragamkan bahasa Indonesia ===== */
(()=>{const T={'Health Corner':'Pojok Kesehatan','Tips kesehatan perempuan':'Tips kesehatan perempuan','Period Care':'Perawatan Haid','Period Tracker':'Pencatat Siklus Haid','Mood Booster':'Penyemangat Hati','Make your day better!':'Bikin harimu lebih ringan','Mood Check-In':'Cek Suasana Hati','Mood Solutions':'Solusi Suasana Hati','Bye Bye Bad Mood':'Dadah Bad Mood','Self-Care Girl Quiz':'Kuis Tipe Self-Care','What Kind of Self-Care Girl Are You?':'Kamu Perempuan dengan Gaya Self-Care Apa?','Self-Care Ideas':'Ide Merawat Diri','Self-Care Corner':'Pojok Merawat Diri','Love yourself more':'Sayangi dirimu','My Diary':'Diariku','My Little Space':'Ruang Kecilku','Random Happiness Generator':'Pesan Bahagia Acak','Happiness Generator':'Pesan Bahagia','Make Me Happy!':'Bikin Aku Senang!','Daily Affirmation':'Afirmasi Harian','Happiness Jar':'Toples Bahagia','Little Happiness Challenge':'Tantangan Bahagia Kecil','Compliments & Surprise':'Pujian & Kejutan','Cute Compliments & Surprise':'Pujian Manis & Kejutan','Quotes Corner':'Pojok Kutipan','Kindness Cards':'Kartu Kebaikan','Emoji Guessing':'Tebak Emoji','Emoji Guessing Game':'Permainan Tebak Emoji','Math Games':'Permainan Matematika','Fun Math Challenge':'Tantangan seru berhitung','English Games':'Permainan Bahasa Inggris',"Let's Play English!":'Ayo main bahasa Inggris!','Virtual Garden':'Taman Virtual','Mood Boost Games':'Permainan Penambah Semangat','Stress Relief':'Pereda Stres','Stress Relief Games':'Permainan Pereda Stres','Fun Corner Classic':'Pojok Seru Klasik','Little Fun Corner':'Pojok Seru','Girl Talk':'Obrolan Perempuan','My Happy Progress':'Perkembanganku','Smile at yourself 😊':'Senyum pada dirimu 😊','Drink enough water 💧':'Minum air yang cukup 💧','Take a little walk 🚶‍♀️':'Jalan santai sebentar 🚶‍♀️','Listen to your favorite song 🎵':'Dengarkan lagu favoritmu 🎵','Say something nice to yourself 💗':'Ucapkan hal baik pada dirimu 💗','Take a break ☁️':'Ambil jeda ☁️','Write down one good thing today 📝':'Tulis satu hal baik hari ini 📝'};
Object.values(MN).forEach(a=>a.forEach(m=>{m[2]=T[m[2]]||m[2]}));
const walk=document.createTreeWalker(document.body,4);let t;while((t=walk.nextNode())){const s=t.nodeValue.trim();if(T[s]&&!t.parentElement?.closest('[data-asli]'))t.nodeValue=t.nodeValue.replace(s,T[s])}})();
go('home');

/* ===== Cek Gejala Haid: Pusing ===== */
PG.push('Pusing|Bisa terkait nyeri haid, kurang minum, terlambat makan, kurang tidur, atau kehilangan darah yang banyak|Duduk atau berbaring sampai reda;Minum air sedikit demi sedikit;Makan sesuatu bila belum makan|Bangun dari duduk atau tidur secara perlahan;Istirahat di tempat sejuk;Minta seseorang menemani bila perlu|Berdiri mendadak, melewatkan makan, dan mengemudi saat pusing|Pingsan, pucat dan sangat lemas, haid sangat deras, nyeri dada, atau sesak memerlukan pertolongan segera|Pusing yang berulang tiap haid sebaiknya diperiksa, antara lain untuk melihat kemungkinan kurang darah.');pgr();

/* ===== Terjemahan sisa teks Inggris (hanya teks tampilan) ===== */
(()=>{const T={'My Period Diary':'Catatan Haidku','Pick a Little Happiness':'Ambil Sedikit Bahagia','😊 Happy':'😊 Senang','Daily Self-Care Checklist':'Checklist Merawat Diri','My Little Journal':'Jurnal Kecilku','What made me smile today?':'Apa yang membuatku tersenyum hari ini?','What is one thing I love about myself?':'Satu hal apa yang aku sukai dari diriku?','💖 My Favorite Things':'💖 Hal Favoritku','🎯 My Personal Goals':'🎯 Tujuan Pribadiku','📸 Happy Memories':'📸 Kenangan Bahagia','🏆 Little Achievements':'🏆 Pencapaian Kecil','Self-Love':'Cinta Diri','Happy Thoughts':'Pikiran Bahagia','Little Reminders':'Pengingat Kecil',"You're Doing Great":'Kamu Hebat','Stronger Than You Think':'Lebih Kuat dari Dugaanmu','Little Love Notes':'Catatan Sayang','Period Care Reminder':'Pengingat Saat Haid','You Are Enough':'Kamu Sudah Cukup','Little Happiness':'Bahagia Kecil','Daily Encouragement':'Semangat Harian','Daily Math Challenge':'Tantangan Matematika Harian','How to Play':'Cara Bermain','🎨 Color Your Mood':'🎨 Warnai Suasana Hatimu','🎈 Release Your Worry':'🎈 Lepaskan Kekhawatiranmu','Mini Memory Game':'Permainan Ingatan Mini','Song Mood & Daily Quote':'Lagu & Kutipan Harian','Self-Love & Self-Worth':'Cinta & Harga Diri','Self-Care Habits':'Kebiasaan Merawat Diri','Beauty & Personal Care':'Kecantikan & Perawatan Diri','Understanding Your Feelings':'Memahami Perasaanmu','Little Life Advice':'Nasihat Kecil','Everyday Girl Problems':'Masalah Sehari-hari','Healthy Lifestyle':'Gaya Hidup Sehat','Rest & Relaxation':'Istirahat & Relaksasi','Things Every Girl Should Know':'Hal yang Perlu Diketahui','Emotional Wellbeing':'Kesehatan Emosi','Confidence & Boundaries':'Percaya Diri & Batasan','Friendship & Relationships':'Pertemanan & Hubungan','Personal Growth':'Pertumbuhan Diri','Period & Menstrual Health':'Kesehatan Menstruasi','PMS & Mood Changes':'PMS & Perubahan Suasana Hati'};
const fix=r=>{const w=document.createTreeWalker(r,4);let t;while((t=w.nextNode())){const s=t.nodeValue.trim();if(T[s]&&!t.parentElement?.closest('[data-asli]'))t.nodeValue=t.nodeValue.replace(s,T[s])}};
fix(document.body);new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(n=>{if(n.nodeType===1)fix(n);else if(n.nodeType===3&&T[n.nodeValue.trim()])n.nodeValue=T[n.nodeValue.trim()]}))).observe(document.body,{childList:true,subtree:true})})();

/* ===== MUSIC CORNER ===== */
Object.assign(GN,{music:'🎵 Music Corner',study:'📚 Academic Learning Center'});
(()=>{
const C=['🌸 Happy & Cheerful','🌷 Calm & Relaxing','🎀 Study & Focus','☁️ Lo-fi','💗 Love & Sweet','🌙 Sleep & Night','🦋 Healing & Peaceful','✨ Motivational','🌧️ Rain & Nature','🎹 Instrumental & Piano'];
/* TAMBAH LAGU DI SINI. kategori = nomor urut di C, mulai 0. Pakai musik milik sendiri / berlisensi bebas.
   {judul:'Judul',penyanyi:'Nama',kategori:2,audio:'musik/lagu.mp3',cover:'musik/cover.jpg'}, */
const SONGS=[
];
const M={Happy:[0,4],Sad:[6,1],Angry:[1,8],Anxious:[6,8],Tired:[5,1],Relaxed:[3,1],Excited:[0,7],'Need Motivation':[7]};
const A={Studying:[2,3],Reading:[9,8],Sleeping:[5,8],Journaling:[3,9],Relaxing:[1,6],'Morning Routine':[0,7],'Self-Care':[4,6],Working:[2,3]};
const au=new Audio();let list=[],i=-1,shuf=false,rep=0,obj='',hist=[],fails=0,fresh=false,seekTo=0;au.addEventListener('loadedmetadata',()=>{if(seekTo){au.currentTime=seekTo;seekTo=0}});const seen=new Set(),key=x=>x.id||x.sid||x.audio;au.volume=.7;
const t=n=>isFinite(n)?Math.floor(n/60)+':'+pad(Math.floor(n%60)):'0:00';
const msg=x=>$('#mMsg').textContent=x;
const draw=()=>$('#mList').innerHTML=list.length?list.map((x,n)=>`<div class="qrow${n===i?' on':''}"><span class="grip" data-g="${n}" aria-hidden="true">⠿</span><button class="mitem" data-n="${n}">${n===i?'🎶':n+1} ${esc(x.judul)} · ${esc(x.penyanyi)}</button><button data-o="-1" data-k="${n}" aria-label="Naikkan">↑</button><button data-o="1" data-k="${n}" aria-label="Turunkan">↓</button><button data-o="x" data-k="${n}" aria-label="Hapus dari antrean">✕</button></div>`).join(''):'<p>Antrean kosong. Tambahkan lagu dari Musikku atau Musik Publik ♡</p>';
function open(name,ids){seen.clear();hist=[];au.pause();au.removeAttribute('src');URL.revokeObjectURL(obj);i=-1;list=SONGS.filter(x=>ids.includes(x.kategori));$('#mListName').textContent=name;$('#mTitle').textContent='Pilih lagu';$('#mArtist').textContent='';$('#mCover').hidden=true;$('#mArt').hidden=false;msg('');draw()}
function play(){au.play().catch(()=>msg('Lagu tidak bisa diputar. Periksa URL atau file audionya.'))}
function load(n){i=n;seekTo=0;fresh=true;seen.add(key(list[n]));const x=list[i];$('#mTitle').textContent=x.judul;$('#mArtist').textContent=x.penyanyi;$('#mCover').hidden=!x.cover;$('#mArt').hidden=!!x.cover;if(x.cover)$('#mCover').src=x.cover;draw();msg('');if(x.id){au.pause();au.removeAttribute('src');return window.HLHM.file(x.id).then(b=>{if(list[i]?.id!==x.id)return;URL.revokeObjectURL(obj);au.src=obj=URL.createObjectURL(b);play()}).catch(()=>fail('File lagu tidak ditemukan atau rusak.'))}if(!x.audio){au.pause();au.removeAttribute('src');return msg('Sumber audio lagu ini belum diisi.')}if(window.HLHoff.has(window.HLHoff.key(x))||!navigator.onLine&&/^http/.test(x.audio)){au.pause();au.removeAttribute('src');return local(x,0,true)}au.src=x.audio;play()}
function local(x,t,run){const h=window.HLHoff,k=h.key(x),n=h.now(k);return(n?{then:f=>f(n)}:h.url(k)).then(u=>{if(list[i]!==x)return;if(!u&&navigator.onLine&&x.audio){seekTo=t;au.src=x.audio;if(run)play();return}if(!u){const m=navigator.onLine?'Lagu ini tidak bisa diputar.':'Butuh koneksi internet: lagu ini belum diunduh.';au.pause();au.removeAttribute('src');msg(m);return window.HLHoff.toast(m)}seekTo=t;au.src=u;if(run)play()})}
addEventListener('offline',()=>{const x=list[i];if(x?.audio&&!au.src.startsWith('blob:')&&au.getAttribute('src')&&window.HLHoff.has(window.HLHoff.key(x)))local(x,au.currentTime,!au.paused)});
function fail(t){msg(t);if(++fails<list.length)step(1,true)}
function step(d,auto){if(!list.length)return msg('Antrean masih kosong.');let n=i+d;
if(shuf&&list.length>1){if(d<0&&hist.length)n=Math.max(0,list.findIndex(x=>key(x)===hist[hist.length-1])),hist.pop();else{let c=list.map((x,k)=>k).filter(k=>k!==i&&!seen.has(key(list[k])));if(!c.length){if(auto&&rep!==1)return;seen.clear();c=list.map((x,k)=>k).filter(k=>k!==i)}if(i>=0)hist.push(key(list[i]));n=c[Math.random()*c.length|0]}}else if(auto&&n>=list.length&&rep!==1)return;
load((n+list.length)%list.length)}
$('#mPlay').onclick=()=>{if(i<0)return step(1);if(!au.getAttribute('src'))return msg('Sumber audio belum tersedia.');on()?au.pause():play()};
$('#mNext').onclick=()=>step(1);$('#mPrev').onclick=()=>step(-1);
$('#mShuf').onclick=e=>{shuf=!shuf;e.target.textContent='🔀 Acak'+(shuf?' ✓':'')};
$('#mRep').onclick=e=>{rep=(rep+1)%3;e.target.textContent=['➡️ Berurutan','🔁 Ulang semua','🔂 Ulang satu'][rep]};
$('#mVol').oninput=e=>au.volume=+e.target.value;
$('#mSeek').oninput=e=>{if(au.duration)au.currentTime=e.target.value/100*au.duration};
au.ontimeupdate=au.onloadedmetadata=au.onemptied=()=>{$('#mSeek').value=au.duration?au.currentTime/au.duration*100:0;$('#mTime').textContent=t(au.currentTime)+' / '+t(au.duration)};
/* Satu-satunya sumber status putar: elemen au. Semua tombol mengikuti lewat hlh:playstate. */
const on=()=>!au.paused&&!au.ended&&!au.error&&!!au.getAttribute('src');
const sync=()=>{const p=on();$('#mPlay').textContent=p?'⏸\uFE0E':'▶\uFE0E';$('#music').classList.toggle('playing',p);document.dispatchEvent(new CustomEvent('hlh:playstate'))};
for(const ev of['play','pause','playing','ended','emptied','error'])au.addEventListener(ev,sync);
au.onplaying=()=>{fails=0;msg('');if(fresh){fresh=false;window.HLHM.onsong?.(list[i])}};
au.onended=()=>window.HLHM.ended?.()||(rep===2?play():step(1,true));au.onerror=()=>{const x=list[i];if(x&&!x.id&&au.src.startsWith('blob:')&&au.getAttribute('src')){const t=au.currentTime;return window.HLHoff.broken(window.HLHoff.key(x)).then(()=>{if(list[i]===x)local(x,t,true)})}if(x?.sid&&au.getAttribute('src')&&!au.src.startsWith('blob:')&&(window.HLHoff.has(x.sid)||!navigator.onLine))return local(x,au.currentTime,true);if(au.getAttribute('src'))fail('File audio tidak ditemukan atau tidak valid.')};
$('#mList').onclick=e=>{const b=e.target.closest('[data-n],[data-o]');if(!b)return;const{n,o,k}=b.dataset;if(n)load(+n);else o==='x'?window.HLHM.remove(+k):window.HLHM.move(+k,+o)};
open('Lagu pilihanmu',[]);
/* Penghubung untuk music-plus.js: tetap satu pemutar */
window.HLHM={moods:Object.keys(M),acts:Object.keys(A),items:()=>list.slice(),src:{dasar:()=>SONGS.map((x,n)=>{const f=o=>Object.keys(o).filter(k=>o[k].includes(x.kategori));return{key:'d'+n,title:x.judul,artist:x.penyanyi,cover:x.cover,cats:[C[x.kategori]],moods:f(M),acts:f(A),from:'Koleksi situs',track:x}})},play(name,l,n){open(name,[]);list=l;load(n)},
sync(m){if(list[i]?.id&&!m.has(list[i].id))this.remove(i);const gone=list.slice(0,Math.max(i,0)).filter(x=>x.id&&!m.has(x.id)).length;list=list.map(x=>x.id?m.get(x.id):x).filter(Boolean);if(i>=0){i-=gone;const x=list[i];if(x){$('#mTitle').textContent=x.judul;$('#mArtist').textContent=x.penyanyi}}draw()},
queue(x,next){const k=key(x),j=list.findIndex((y,n)=>n>i&&key(y)===k),say=m=>{msg(m);window.HLHoff?.toast(m)};if(j>-1){if(!next)return say('Sudah ada di antrean.');if(j===i+1)return say('Sudah jadi lagu berikutnya.');list.splice(j,1)}list.splice(next&&i>=0?i+1:list.length,0,{...x});draw();say(next?'Akan diputar berikutnya ♡':'Masuk antrean ♡')},
move(n,d){const t=n+d;if(t<0||t>=list.length)return;[list[n],list[t]]=[list[t],list[n]];if(i===n)i=t;else if(i===t)i=n;draw()},
remove(n){const on=!au.paused,cur=n===i;list.splice(n,1);if(n<i)i--;if(cur){au.pause();au.removeAttribute('src');i=-1;$('#mTitle').textContent='Pilih lagu';$('#mArtist').textContent='';if(on&&list.length)return load(Math.min(n,list.length-1))}draw()},
clear(){while(list.length)this.remove(list.length-1)},
reorder(a,b){if(a===b||b<0||b>=list.length)return;const cur=list[i],[x]=list.splice(a,1);list.splice(b,0,x);if(cur)i=list.indexOf(cur);draw()},
pos:()=>({i,t:au.currentTime}),seekNext:t=>seekTo=t,mode:()=>[rep,shuf],
halt(r){au.pause();if(r)au.currentTime=0},playing:on,mute:()=>au.muted=!au.muted};
})();

/* ===== ACADEMIC LEARNING CENTER ===== */
(()=>{
const D={Matematika:{
'SD Kelas 4':'Bilangan cacah & nilai tempat;Membaca & menulis bilangan;Membandingkan & mengurutkan bilangan;Penjumlahan & pengurangan;Perkalian & pembagian;Operasi hitung campuran;Faktor & kelipatan;FPB & KPK;Pecahan sederhana;Pecahan senilai;Membandingkan pecahan;Desimal dasar;Pengukuran panjang, berat, waktu;Satuan baku & konversi;Keliling & luas bangun datar;Sudut & jenisnya;Garis sejajar & berpotongan;Data & diagram',
'SD Kelas 5':'Operasi bilangan cacah;Operasi pecahan;Pecahan campuran;Desimal & persen;Perbandingan;Skala;Kecepatan, jarak, waktu;Volume bangun ruang;Luas & keliling bangun datar;Kubus & balok;Jaring-jaring;Pengukuran waktu;Pengolahan data;Diagram batang & garis;Rata-rata;Pola bilangan',
'SD Kelas 6':'Bilangan bulat;Operasi bilangan bulat;Pecahan lanjutan;Persen & desimal;Perbandingan senilai;Perbandingan berbalik nilai;Skala peta;FPB & KPK lanjutan;Luas bangun datar;Volume & luas permukaan;Lingkaran;Koordinat Kartesius;Penyajian data;Mean, median, modus;Pemecahan masalah',
'SMP Kelas 7':'Bilangan bulat & pecahan;Bilangan rasional;Operasi bilangan;Himpunan;Bentuk aljabar;Operasi aljabar;PLSV;PtLSV;Perbandingan;Aritmetika sosial;Garis & sudut;Segitiga & segiempat;Keliling & luas;Pengolahan data;Mean, median, modus',
'SMP Kelas 8':'Pola bilangan;Koordinat Kartesius;Relasi & fungsi;Persamaan garis lurus;SPLDV;Teorema Pythagoras;Lingkaran;Garis singgung lingkaran;Bangun ruang sisi datar;Kubus & balok;Prisma & limas;Statistika;Peluang;Aljabar lanjutan',
'SMP Kelas 9':'Bilangan berpangkat;Bentuk akar;Notasi ilmiah;Persamaan kuadrat;Fungsi kuadrat;Grafik fungsi;Transformasi geometri;Translasi;Refleksi;Rotasi;Dilatasi;Kesebangunan;Kekongruenan;Bangun ruang sisi lengkung;Tabung, kerucut, bola;Statistika lanjutan;Peluang;Persiapan evaluasi SMP',
'SMA Kelas 10':'Eksponen;Bentuk akar;Logaritma;Persamaan & pertidaksamaan linear;Sistem persamaan linear;Persamaan kuadrat;Fungsi kuadrat;Fungsi & grafik;Persamaan garis;Trigonometri dasar;Perbandingan trigonometri;Sudut istimewa;Barisan aritmetika;Barisan geometri;Vektor dasar;Statistika;Peluang;Komposisi & invers',
'SMA Kelas 11':'Komposisi fungsi;Fungsi invers;Matriks;Operasi matriks;Determinan & invers matriks;Trigonometri lanjutan;Identitas trigonometri;Persamaan trigonometri;Persamaan lingkaran;Limit;Turunan aljabar;Aplikasi turunan;Integral dasar;Statistika lanjutan;Peluang;Distribusi peluang;Program linear;Barisan & deret lanjutan',
'SMA Kelas 12':'Limit lanjutan;Kekontinuan;Turunan aljabar;Turunan trigonometri;Aplikasi turunan;Maksimum & minimum;Integral tak tentu;Integral tentu;Aplikasi integral;Luas daerah;Volume benda putar;Vektor lanjutan;Geometri ruang;Jarak titik, garis, bidang;Dimensi tiga;Statistika & distribusi;Peluang majemuk;Kombinatorika;Permutasi;Kombinasi;Persiapan ujian akhir;Penalaran matematika'},
English:{
'Level 1 Absolute Beginner':'Alphabet;Pronunciation;Numbers;Colors;Days & Months;Greetings;Self Introduction;Personal Pronouns;Subject & Object Pronouns;To Be;Demonstrative Pronouns;This, That, These, Those;Articles;Singular & Plural;Common Vocabulary;Family;Classroom Objects;Daily Objects',
'Level 2 Beginner':'Simple Present;Present Continuous;Simple Past;Simple Future;Regular & Irregular Verbs;Auxiliary Verbs;Do, Does, Did;Have & Has;Possessive Adjectives;Possessive Pronouns;Prepositions;Adjectives;Adverbs;Countable & Uncountable;There Is/Are;Asking Questions;WH Questions;Daily Activities;Telling Time;Describing',
'Level 3 Elementary':'Present Perfect;Past Continuous;Future Continuous;Comparative & Superlative;Modals;Can, Could, May, Might;Must, Should, Have To;Imperatives;Conjunctions;Gerunds;Infinitives;Adverbs of Frequency;Adverbs of Manner;Directions;Likes & Dislikes;Preferences;Opinions;Suggestions;Invitations;Descriptive Text;Recount Text;Procedure Text',
'Level 4 Intermediate':'Past Perfect;Past Perfect Continuous;Future Perfect;Future Perfect Continuous;Passive Voice;Active Voice;Conditional 0;Conditional 1;Conditional 2;Conditional 3;Relative Clauses;Noun Clauses;Adjective Clauses;Reported Speech;Direct & Indirect Speech;Phrasal Verbs;Collocations;Word Formation;Narrative;Analytical Exposition;Hortatory Exposition;Explanation;News Item;Discussion',
'Level 5 Upper Intermediate':'Tenses Review;Advanced Passive;Advanced Conditionals;Mixed Conditionals;Inversion;Subjunctive;Participle Clauses;Reduced Relative Clauses;Complex Sentences;Parallel Structures;Advanced Modals;Advanced Phrasal Verbs;Idioms;Formal & Informal;Academic Vocabulary;Critical Reading;Reading Comprehension;Listening;Paragraph Writing;Essay Writing;Argumentative Writing;Summary Writing',
'Level 6 Advanced':'Advanced Grammar;Advanced Sentences;Complex Vocabulary;Academic English;Business English;Academic Writing;Argumentative Essays;Critical Analysis;Text Interpretation;Advanced Reading;Advanced Listening;Presentation;Public Speaking;Debate;Formal Discussion;TOEFL;IELTS;English for University;Communication;Writing & Editing'}};
/* ISI MATERI (Tahap 2-3): kunci = 'Jenjang|Topik' */
const MAT={'SD Kelas 4|Pecahan senilai':`<h3>Pengertian</h3><p>Pecahan senilai adalah pecahan yang nilainya sama walau angkanya berbeda, misalnya 1/2 = 2/4.</p><h3>Tujuan</h3><p>Kamu bisa membuat dan mengenali pecahan senilai.</p><h3>Penjelasan</h3><p>Bayangkan kue: 1 dari 2 potong sama banyak dengan 2 dari 4 potong. Kalikan atau bagi pembilang (atas) dan penyebut (bawah) dengan angka yang sama.</p><h3>Rumus</h3><p>a/b = (a×n)/(b×n), dengan b dan n bukan 0.</p><h3>Contoh</h3><ol><li>1/3 = ?/6. Karena 3×2=6, atas juga ×2: 2/6.</li><li>Sederhanakan 4/8. Bagi atas dan bawah dengan 4: 1/2.</li><li>Apakah 2/3 = 8/12? 2×4=8 dan 3×4=12, pengalinya sama, jadi senilai.</li></ol><h3>Kesalahan umum</h3><p>Menambah, bukan mengalikan: 1/2 bukan 2/3.</p><h3>Tips & cara mengingat</h3><p>“Atas diapakan, bawah juga.”</p><h3>Ringkasan</h3><p>Kali atau bagi dengan angka yang sama.</p><h3>Latihan</h3><details><summary>3/4 = ?/12</summary>9/12, karena dikali 3.</details>`};
/* Format: topik~pengertian~tujuan~penjelasan~rumus/konsep~contoh1¦contoh2¦contoh3~kesalahan~tips~cara mengingat~ringkasan~soal latihan~jawaban */
[`Bilangan cacah & nilai tempat~Bilangan cacah adalah 0, 1, 2, 3, dan seterusnya. Nilai tempat adalah nilai angka sesuai posisinya.~Menentukan nilai setiap angka sampai ribuan.~Dari kanan: satuan, puluhan, ratusan, ribuan. Ibarat laci, setiap laci bernilai 10 kali laci di kanannya.~Nilai angka = angka × nilai tempatnya. Dipakai saat menguraikan bilangan.~Uraikan 3.407: angka 3 di ribuan, 4 di ratusan, 0 di puluhan, 7 di satuan, jadi 3.000 + 400 + 0 + 7.¦Nilai 6 pada 6.152: posisinya ribuan, jadi 6 × 1.000 = 6.000.¦Bilangan terbesar dari 3, 9, 1, 7: taruh angka terbesar di tempat bernilai terbesar, hasilnya 9.731.~Melewatkan angka 0. 3.407 bukan 347; 0 menjaga tempat puluhan.~Hitung tempat mulai dari kanan.~“Sa-Pu-Ra-Ri”: satuan, puluhan, ratusan, ribuan.~Posisi menentukan nilai.~Berapa nilai 8 pada 2.845?~800, karena 8 ada di tempat ratusan.`,
`Membaca & menulis bilangan~Mengubah angka menjadi kata dan kata menjadi angka.~Membaca dan menulis bilangan dengan tepat.~Baca dari kiri. Sebut ribuan dulu, lalu ratusan, puluhan, satuan. Titik memisahkan ribuan.~Ribuan + ratusan + puluhan + satuan.~4.015: empat ribu, lalu lima belas, jadi “empat ribu lima belas”.¦“Tujuh ribu dua ratus enam”: 7 ribuan, 2 ratusan, 0 puluhan, 6 satuan, jadi 7.206.¦12.350: angka sebelum titik dibaca “dua belas ribu”, lalu “tiga ratus lima puluh”.~Menulis “tujuh ribu enam” sebagai 76. Yang benar 7.006, tempat kosong diisi 0.~Buat empat kotak tempat lalu isi satu per satu.~Titik dibaca “ribu”.~Tempat yang tidak disebut diisi 0.~Tulis dengan kata: 9.009.~Sembilan ribu sembilan.`,
`Membandingkan & mengurutkan bilangan~Menentukan bilangan yang lebih besar, lebih kecil, atau sama, lalu menyusunnya.~Memakai tanda >, <, = dan mengurutkan bilangan.~Bandingkan banyak angkanya dulu. Jika sama banyak, bandingkan dari kiri sampai menemukan angka yang berbeda.~> lebih besar, < lebih kecil, = sama dengan.~4.582 dan 4.528: ribuan dan ratusan sama, puluhan 8 > 2, jadi 4.582 > 4.528.¦999 dan 1.001: 1.001 punya empat angka, jadi 999 < 1.001.¦Urutkan 3.210, 3.102, 3.201 dari terkecil: lihat ratusan lalu puluhan, hasilnya 3.102, 3.201, 3.210.~Hanya melihat angka terakhir. Mulailah dari kiri.~Susun bilangan lurus ke bawah.~Mulut tanda terbuka ke bilangan yang lebih besar.~Banyak angka dulu, lalu dari kiri.~Isi tanda: 6.070 … 6.700~<, karena ratusan 0 lebih kecil dari 7.`,
`Penjumlahan & pengurangan~Penjumlahan menggabungkan, pengurangan mengambil atau mencari selisih.~Menghitung bilangan ribuan dengan menyimpan dan meminjam.~Susun sesuai nilai tempat dan hitung dari satuan. Jika jumlahnya 10 atau lebih, simpan ke tempat kiri. Jika tidak cukup dikurangi, pinjam dari tempat kiri.~a + b = c, maka c − b = a. Dipakai untuk memeriksa jawaban.~2.456 + 1.378: 6+8=14 simpan 1; 5+7+1=13 simpan 1; 4+3+1=8; 2+1=3. Hasil 3.834.¦5.000 − 2.675: pinjam berantai dari ribuan, hasil 2.325. Cek: 2.325 + 2.675 = 5.000.¦Punya 1.250 stiker, dapat 750, diberikan 600: 1.250 + 750 = 2.000, lalu 2.000 − 600 = 1.400.~Lupa menambahkan simpanan atau mengurangi angka yang sudah dipinjam.~Tulis simpanan kecil di atas kolom.~“Simpan ke kiri, pinjam dari kiri.”~Hitung dari satuan dan periksa dengan operasi kebalikan.~4.009 − 1.234 = ?~2.775`,
`Perkalian & pembagian~Perkalian adalah penjumlahan berulang; pembagian membagi sama rata.~Mengalikan dan membagi bilangan.~Pecah bilangan agar mudah. Pembagian adalah kebalikan perkalian.~a × b = c, maka c ÷ b = a (b bukan 0).~24 × 13: 24×10=240 dan 24×3=72, jumlahnya 312.¦96 ÷ 4: 80÷4=20 dan 16÷4=4, jadi 24.¦7 kotak berisi 36 pensil: kelompoknya sama banyak, jadi 7 × 36 = 252.~Lupa bahwa angka 1 pada 13 berarti 10.~Periksa pembagian dengan perkalian.~“Bagi dibalik jadi kali.”~Kali menggabungkan kelompok, bagi memisahkannya.~144 ÷ 6 = ?~24, karena 24 × 6 = 144.`,
`Operasi hitung campuran~Hitungan yang memakai lebih dari satu operasi.~Menghitung dengan urutan yang benar.~Kerjakan kurung dulu, lalu kali dan bagi dari kiri, terakhir tambah dan kurang dari kiri.~Kurung → × ÷ → + −~8 + 4 × 3: kali dulu 12, lalu 8 + 12 = 20.¦(8 + 4) × 3: kurung dulu 12, lalu 12 × 3 = 36.¦40 − 24 ÷ 6 + 2: bagi dulu 4, lalu 40 − 4 + 2 = 38.~Menghitung semua dari kiri tanpa melihat jenis operasinya.~Garisbawahi bagian yang dikerjakan dulu.~“KuKaBaTaKu”: kurung, kali-bagi, tambah-kurang.~Kali dan bagi setingkat; tambah dan kurang setingkat.~30 ÷ 5 × 2 = ?~12, karena dikerjakan dari kiri.`,
`Faktor & kelipatan~Faktor adalah pembagi habis suatu bilangan. Kelipatan adalah hasil kali bilangan dengan 1, 2, 3, dan seterusnya.~Mendaftar faktor dan kelipatan.~Cari faktor berpasangan. Cari kelipatan dengan melompat sama jauh.~Jika a × b = n, maka a dan b faktor n.~Faktor 12: 1×12, 2×6, 3×4, jadi 1, 2, 3, 4, 6, 12.¦Empat kelipatan pertama 6: dikali 1 sampai 4, yaitu 6, 12, 18, 24.¦Apakah 7 faktor 35? 35 ÷ 7 = 5 tanpa sisa, jadi ya.~Tertukar: faktor jumlahnya terbatas, kelipatan tidak habis.~Mulai faktor dari 1 dan bilangannya sendiri.~“Faktor membagi, kelipatan mengali.”~Faktor membagi habis; kelipatan hasil perkalian.~Tulis faktor 18.~1, 2, 3, 6, 9, 18.`,
`FPB & KPK~FPB adalah faktor persekutuan terbesar. KPK adalah kelipatan persekutuan terkecil.~Mencari FPB dan KPK dua bilangan.~Daftar faktor atau kelipatan keduanya, lalu pilih yang sama: terbesar untuk FPB, terkecil untuk KPK.~FPB untuk membagi menjadi kelompok; KPK untuk kejadian yang berulang bersama.~FPB 12 dan 18: faktor yang sama 1, 2, 3, 6, jadi 6.¦KPK 4 dan 6: kelipatan 4, 8, 12 dan 6, 12; yang pertama sama adalah 12.¦24 permen dan 36 cokelat dibagi rata: FPB = 12 kantong, tiap kantong 2 permen dan 3 cokelat.~Memilih faktor terkecil untuk FPB.~Baca soal: “paling banyak kelompok” biasanya FPB, “bersamaan lagi” biasanya KPK.~“FPB faktor besar, KPK kelipatan kecil.”~Sama dan terbesar; sama dan terkecil.~FPB 20 dan 30, serta KPK 3 dan 5?~FPB 10, KPK 15.`,
`Pecahan sederhana~Pecahan menyatakan bagian dari keseluruhan yang dibagi sama besar.~Membaca dan menulis pecahan.~Pizza dibagi sama besar. Angka bawah (penyebut) banyak seluruh bagian; angka atas (pembilang) bagian yang diambil.~a/b = bagian diambil / seluruh bagian, b bukan 0.~Pizza 8 potong dimakan 3: seluruh 8, diambil 3, jadi 3/8.¦Persegi 5 bagian sama, 2 diarsir: 2/5.¦10 kelereng, 3 merah: bagian merah 3 dari 10, jadi 3/10.~Membuat pecahan dari potongan yang tidak sama besar.~Hitung seluruh bagian dulu.~“Bawah semua, atas yang diambil.”~Pecahan = bagian dari keseluruhan.~1 dari 6 potong kue ditulis?~1/6`,
`Membandingkan pecahan~Menentukan pecahan mana yang lebih besar, lebih kecil, atau sama.~Membandingkan dua pecahan.~Jika penyebut sama, bandingkan pembilang. Jika pembilang sama, penyebut lebih kecil berarti potongan lebih besar. Jika keduanya beda, samakan penyebut.~Penyebut disamakan memakai KPK, lalu pembilang ikut dikalikan.~3/5 dan 2/5: penyebut sama dan 3 > 2, jadi 3/5 > 2/5.¦1/3 dan 1/5: kue dibagi 3 potongannya lebih besar, jadi 1/3 > 1/5.¦2/3 dan 3/4: KPK 3 dan 4 adalah 12, menjadi 8/12 dan 9/12, jadi 2/3 < 3/4.~Mengira 1/5 lebih besar dari 1/3 karena 5 > 3.~Gambar dua pita sama panjang lalu arsir.~“Pembagi makin banyak, potongan makin kecil.”~Samakan penyebut, baru bandingkan atasnya.~1/2 … 3/8~>, karena 1/2 = 4/8.`,
`Desimal dasar~Desimal adalah cara menulis pecahan persepuluhan, perseratusan, dan seterusnya dengan koma.~Membaca, menulis, dan membandingkan desimal.~Angka pertama di belakang koma adalah persepuluhan, angka kedua perseratusan.~1/10 = 0,1 dan 1/100 = 0,01.~7/10 ditulis 0,7 karena ada 7 persepuluhan.¦1,25 berarti 1 satuan, 2 persepuluhan, 5 perseratusan.¦0,8 dan 0,75: tulis 0,80 agar sama panjang; 80 > 75, jadi 0,8 > 0,75.~Mengira 0,75 lebih besar karena angkanya lebih panjang.~Tambahkan 0 di belakang agar mudah dibandingkan.~“Satu angka per sepuluh, dua angka per seratus.”~Nol di ujung belakang koma tidak mengubah nilai.~Tulis 3/10 dalam desimal.~0,3`,
`Pengukuran panjang, berat, waktu~Mengukur adalah membandingkan sesuatu dengan satuan tertentu.~Memilih alat dan satuan yang tepat serta menghitung lama waktu.~Panjang memakai penggaris atau meteran, berat memakai timbangan, waktu memakai jam.~Lama = waktu selesai − waktu mulai. 1 jam = 60 menit.~Panjang pensil diukur mulai angka 0 penggaris sampai ujungnya, misalnya 15 cm.¦Beras sekarung lebih cocok memakai kg karena berat.¦Belajar 08.15 sampai 09.00: dari menit 15 ke 60 ada 45 menit.~Mengukur panjang tidak mulai dari angka 0.~Perkirakan dulu, lalu ukur.~“Panjang-penggaris, berat-timbangan, waktu-jam.”~Pilih satuan sesuai ukuran benda.~07.30 sampai 08.10 berapa menit?~40 menit`,
`Satuan baku & konversi~Satuan baku nilainya sama di mana saja, misalnya meter, gram, dan detik.~Mengubah satuan sederhana.~Dari satuan besar ke kecil kalikan. Dari kecil ke besar bagikan.~1 km = 1.000 m; 1 m = 100 cm; 1 kg = 1.000 g; 1 jam = 60 menit.~3 m ke cm: satuan mengecil, jadi 3 × 100 = 300 cm.¦2.500 g: ambil 2.000 g sebagai 2 kg, sisanya 500 g, jadi 2 kg 500 g.¦2 jam 15 menit: 2 × 60 = 120, ditambah 15 = 135 menit.~Menganggap 1 jam sama dengan 100 menit.~Tanya dulu: satuannya menjadi lebih kecil atau lebih besar?~“Besar ke kecil kali, kecil ke besar bagi.”~Ingat angka pengubah tiap satuan.~4 km = … m~4.000 m`,
`Keliling & luas bangun datar~Keliling adalah panjang seluruh tepi. Luas adalah besar daerah di dalamnya.~Menghitung keliling dan luas persegi serta persegi panjang.~Keliling seperti pagar, luas seperti lantai yang ditutup ubin.~Persegi: K = 4×s, L = s×s. Persegi panjang: K = 2×(p+l), L = p×l. s sisi, p panjang, l lebar.~Persegi sisi 6 cm: K = 4×6 = 24 cm, L = 6×6 = 36 cm².¦Persegi panjang 8 cm × 5 cm: K = 2×13 = 26 cm, L = 40 cm².¦Pagar taman 10 m × 7 m mengelilingi tepi, jadi pakai keliling: 2×17 = 34 m.~Menulis satuan luas cm, seharusnya cm².~Cari kata “sekeliling” atau “menutupi”.~“Keliling pagarnya, luas lantainya.”~Keliling dijumlah, luas menghitung petak.~p = 9, l = 4. Keliling dan luas?~K = 26, L = 36`,
`Sudut & jenisnya~Sudut terbentuk dari dua sinar garis yang bertemu di satu titik.~Mengenali dan mengukur sudut.~Letakkan pusat busur di titik sudut, satu kaki di garis 0, lalu baca angka pada kaki lainnya.~Lancip < 90°; siku-siku = 90°; tumpul antara 90° dan 180°; lurus = 180°.~35° kurang dari 90°, jadi lancip.¦120° di antara 90° dan 180°, jadi tumpul.¦Jarum jam pukul 3.00 membentuk seperempat putaran: 360 ÷ 4 = 90°, siku-siku.~Membaca skala busur yang salah.~Perkirakan lancip atau tumpul sebelum membaca busur.~“Lancip kecil, siku pojok buku, tumpul lebar.”~Bandingkan dengan 90°.~95° termasuk sudut apa?~Tumpul`,
`Garis sejajar & berpotongan~Garis sejajar tidak pernah bertemu; garis berpotongan bertemu di satu titik.~Membedakan hubungan dua garis.~Garis sejajar jaraknya selalu sama. Garis yang berpotongan membentuk 90° disebut tegak lurus.~Sejajar: a ∥ b. Tegak lurus: a ⊥ b.~Dua rel kereta lurus: jaraknya tetap, jadi sejajar.¦Jalan di perempatan: keduanya bertemu, jadi berpotongan.¦Tepi atas dan tepi kiri buku bertemu membentuk 90°, jadi tegak lurus.~Mengira dua garis pendek yang belum bertemu pasti sejajar; coba perpanjang dulu.~Periksa jarak di dua tempat.~“Sejajar jalan bareng, potong bertemu.”~Sejajar tak bertemu; tegak lurus bertemu siku-siku.~Sisi atas dan bawah persegi panjang itu apa?~Sejajar`,
`Data & diagram~Data adalah kumpulan keterangan; diagram menyajikannya dalam gambar.~Mengumpulkan dan membaca data sederhana.~Catat dengan turus, masukkan ke tabel, lalu buat diagram gambar atau batang. Baca judul dan keterangannya.~Total = jumlah semua data. Selisih = terbanyak − tersedikit.~Apel 5, jeruk 8, pisang 3: total 5+8+3 = 16.¦Dari data itu jeruk terbanyak; selisih dengan pisang 8 − 3 = 5.¦Diagram gambar: 1 ikon = 5 buku, ada 4 ikon, jadi 4 × 5 = 20 buku.~Lupa bahwa satu ikon bisa mewakili lebih dari satu.~Baca keterangan ikon sebelum menghitung.~“Judul, keterangan, baru angka.”~Catat, tabelkan, gambarkan.~1 ikon = 2 bola, ada 3 ikon. Berapa bola?~6 bola`
].forEach(lesson('SD Kelas 4'));
function lesson(kelas){return row=>{const[n,a,b,c,d,e,f,g,h,i,q,j]=row.split('~');MAT[kelas+'|'+n]=`<h3>Pengertian</h3><p>${a}</p><h3>Tujuan</h3><p>${b}</p><h3>Penjelasan</h3><p>${c}</p><h3>Rumus & konsep</h3><p>${esc(d)}</p><h3>Contoh soal</h3><ol>${e.split('¦').map(x=>`<li>${esc(x)}</li>`).join('')}</ol><h3>Kesalahan umum</h3><p>${f}</p><h3>Quick tips</h3><p>${g}</p><h3>Easy memorization</h3><p>${h}</p><h3>Ringkasan</h3><p>${i}</p><h3>Mini practice</h3><details><summary>${esc(q)}</summary>${esc(j)}</details>`}}
[`Operasi bilangan cacah~Penjumlahan, pengurangan, perkalian, dan pembagian bilangan 0, 1, 2, dan seterusnya.~Menyelesaikan hitungan bilangan besar dan soal cerita.~Pecah bilangan agar mudah, lalu ikuti urutan: kurung, kali-bagi, tambah-kurang.~a × (b + c) = a×b + a×c~125 × 24: 125×20=2.500 dan 125×4=500, jumlahnya 3.000.¦1.440 ÷ 12: karena 12 × 120 = 1.440, hasilnya 120.¦5 dus berisi 48 botol ditambah 36 botol: 5×48=240, lalu 240+36=276.~Menjumlahkan sebelum mengalikan.~Perkirakan hasil dulu untuk mengecek.~“Kali bisa dipecah, hasilnya digabung.”~Pecah, hitung, gabung, periksa.~360 ÷ 15 + 6 = ?~30`,
`Operasi pecahan~Menambah, mengurang, mengali, dan membagi pecahan.~Menghitung pecahan berpenyebut berbeda.~Tambah dan kurang perlu penyebut sama. Kali: atas×atas dan bawah×bawah. Bagi: kalikan dengan kebalikan pembagi.~a/b ÷ c/d = a/b × d/c~1/4 + 2/3 = 3/12 + 8/12 = 11/12.¦5/6 − 1/4 = 10/12 − 3/12 = 7/12.¦3/4 ÷ 1/8 = 3/4 × 8/1 = 6, artinya ada enam potongan 1/8 dalam 3/4.~Menjumlahkan penyebut: 1/4 + 2/3 bukan 3/7.~Sederhanakan hasil akhir.~“Bagi pecahan: balik lalu kali.”~Samakan penyebut hanya untuk tambah dan kurang.~1/2 + 1/5 = ?~7/10`,
`Pecahan campuran~Gabungan bilangan bulat dan pecahan, misalnya 1 3/4.~Mengubah dan menjumlahkan pecahan campuran.~1 3/4 berarti satu utuh ditambah tiga perempat.~Campuran a b/c = (a×c + b)/c~7/4: 7 ÷ 4 = 1 sisa 3, jadi 1 3/4.¦2 2/5 = (2×5+2)/5 = 12/5.¦1 1/2 + 2 1/4: bulatnya 3, pecahannya 2/4 + 1/4 = 3/4, jadi 3 3/4.~Lupa menambahkan pembilang setelah mengalikan.~Gambar lingkaran utuh dan sisanya.~“Kali bawah, tambah atas.”~Penyebut tidak berubah saat mengubah bentuk.~Ubah 11/3 ke campuran.~3 2/3`,
`Desimal & persen~Persen berarti per seratus. Desimal dan persen bisa menyatakan nilai yang sama.~Mengubah pecahan, desimal, persen, serta menghitung diskon.~Jadikan penyebut 100 untuk mendapat persen.~p% = p/100; bagian = p/100 × jumlah.~25% = 25/100 = 0,25 = 1/4.¦3/5 = 60/100 = 60%.¦Harga Rp150.000 diskon 20%: potongan Rp30.000, jadi bayar Rp120.000.~Mengira diskon adalah harga yang dibayar.~Hafalkan 50% = setengah, 25% = seperempat.~“Persen = per seratus.”~Kalikan desimal dengan 100 untuk menjadi persen.~0,45 = …%~45%`,
`Perbandingan~Cara membandingkan dua besaran sejenis.~Menyederhanakan dan memakai perbandingan.~Bagi kedua bilangan dengan FPB. Untuk total, hitung jumlah bagian.~a : b; nilai bagian = angka perbandingan / jumlah bagian × total.~12 : 18, dibagi 6 menjadi 2 : 3.¦Putra : putri = 3 : 4, total 28: ada 7 bagian, tiap bagian 4, jadi 12 putra dan 16 putri.¦2 buku Rp6.000: 1 buku Rp3.000, jadi 5 buku Rp15.000.~Membalik urutan perbandingan.~Tulis nama besaran di atas angkanya.~“Urutan nama = urutan angka.”~Sederhanakan dengan FPB.~Sederhanakan 15 : 25.~3 : 5`,
`Skala~Perbandingan jarak pada gambar dengan jarak sebenarnya.~Menghitung jarak dari denah atau peta.~Skala 1:100 berarti 1 cm di gambar adalah 100 cm sebenarnya.~Skala = jarak gambar / jarak sebenarnya (satuan harus sama).~Skala 1:100, gambar 5 cm: 500 cm = 5 m.¦Skala 1:200.000, gambar 3 cm: 600.000 cm = 6 km.¦Jarak 4 km, skala 1:100.000: 400.000 cm ÷ 100.000 = 4 cm.~Tidak menyamakan satuan.~Ubah dulu ke cm.~“1 km = 100.000 cm.”~Gambar ke asli kali; asli ke gambar bagi.~Skala 1:50, gambar 8 cm. Aslinya?~4 m`,
`Kecepatan, jarak, waktu~Kecepatan adalah jarak yang ditempuh tiap satuan waktu.~Menghitung kecepatan, jarak, atau waktu.~60 km/jam berarti dalam 1 jam menempuh 60 km jika lajunya tetap.~v = s/t; s = v×t; t = s/v (v kecepatan, s jarak, t waktu).~120 km dalam 2 jam: v = 120÷2 = 60 km/jam.¦40 km/jam selama 3 jam: s = 40×3 = 120 km.¦150 km dengan 50 km/jam: t = 150÷50 = 3 jam.~Mencampur menit dan jam.~Cek satuan sebelum menghitung.~“Jarak = kecepatan × waktu.”~Tutup yang dicari, hitung dari dua lainnya.~90 km, 45 km/jam. Berapa jam?~2 jam`,
`Volume bangun ruang~Volume adalah besar ruang yang dapat diisi.~Menghitung volume kubus dan balok.~Bayangkan menyusun kubus kecil 1 cm sampai bangun penuh.~Kubus V = s×s×s; balok V = p×l×t; 1 liter = 1.000 cm³.~Kubus sisi 5 cm: 5×5×5 = 125 cm³.¦Balok 10×4×3 cm: 120 cm³.¦Bak 50×40×30 cm: 60.000 cm³ = 60 liter.~Menulis cm² untuk volume.~Hitung luas alas lalu kali tinggi.~“Volume tiga ukuran, satuannya pangkat tiga.”~Alas × tinggi.~Volume kubus sisi 4 cm?~64 cm³`,
`Luas & keliling bangun datar~Keliling adalah panjang tepi, luas adalah daerah di dalamnya.~Menghitung luas segitiga, jajar genjang, dan trapesium.~Segitiga bisa dipandang sebagai setengah jajar genjang. Tinggi harus tegak lurus alas.~Segitiga L = a×t/2; jajar genjang L = a×t; trapesium L = (a+b)×t/2; keliling = jumlah semua sisi.~Segitiga alas 10, tinggi 6: 10×6÷2 = 30 cm².¦Jajar genjang alas 8, tinggi 5: 40 cm².¦Trapesium sisi sejajar 6 dan 10, tinggi 4: (6+10)×4÷2 = 32 cm².~Memakai sisi miring sebagai tinggi.~Cari tanda siku-siku untuk menemukan tinggi.~“Segitiga setengahnya.”~Luas pakai tinggi tegak; keliling pakai semua sisi.~Segitiga alas 12, tinggi 5. Luas?~30 cm²`,
`Kubus & balok~Kubus punya 6 sisi persegi sama besar. Balok punya 3 pasang sisi persegi panjang.~Mengenali unsur dan menghitung luas permukaan.~Keduanya punya 6 sisi, 12 rusuk, dan 8 titik sudut. Luas permukaan adalah jumlah luas semua sisi.~Kubus LP = 6×s×s; balok LP = 2×(p×l + p×t + l×t).~Kubus sisi 5 cm: ada 6 persegi 25 cm², jadi 150 cm².¦Balok 8×5×3: 2×(40+24+15) = 158 cm².¦Panjang semua rusuk kubus sisi 4 cm: 12×4 = 48 cm.~Tertukar antara volume dan luas permukaan.~Bayangkan membungkus kado: itu luas permukaan.~“6 sisi, 8 pojok, 12 rusuk.”~Luas permukaan menjumlahkan semua sisi.~Luas permukaan kubus sisi 3 cm?~54 cm²`,
`Jaring-jaring~Jaring-jaring adalah bangun ruang yang dibuka menjadi datar.~Mengenali jaring-jaring kubus dan balok.~Potong kardus pada beberapa rusuk lalu bentangkan. Saat dilipat kembali, tidak boleh ada sisi yang bertumpuk.~Kubus: 6 persegi (ada 11 bentuk jaring). Balok: 3 pasang persegi panjang.~Bentuk salib dari 6 persegi bisa dilipat menjadi kubus.¦6 persegi berjajar lurus bukan jaring kubus, karena sisinya bertumpuk dan tutupnya kosong.¦Karton untuk kubus sisi 10 cm tanpa lem: 6×100 = 600 cm².~Mengira semua susunan 6 persegi pasti jadi kubus.~Pilih satu persegi sebagai alas lalu lipat dalam bayangan.~“Enam sisi, jangan bertumpuk.”~Jaring harus bisa menutup rapat.~Berapa persegi pada jaring kubus?~6`,
`Pengukuran waktu~Menghitung lama dan mengubah satuan waktu.~Menjumlahkan waktu dan mengubah satuan.~Waktu memakai kelipatan 60, bukan 100.~1 menit = 60 detik; 1 jam = 60 menit; 1 hari = 24 jam; 1 minggu = 7 hari.~3 jam 20 menit: 3×60+20 = 200 menit.¦Mulai 09.45 selama 1 jam 30 menit: 10.45 lalu tambah 30 menit, jadi 11.15.¦150 detik: 120 detik = 2 menit, sisa 30 detik.~Menulis 09.75, padahal 75 menit = 1 jam 15 menit.~Tambahkan jam dulu, lalu menit.~“Waktu naik tiap 60.”~Cek menit agar kurang dari 60.~13.50 sampai 15.10 berapa lama?~1 jam 20 menit`,
`Pengolahan data~Mengumpulkan, mengurutkan, dan merangkum data.~Membuat tabel frekuensi.~Urutkan data lalu hitung berapa kali tiap nilai muncul (frekuensi).~Jumlah frekuensi = banyak data; jangkauan = terbesar − terkecil.~Nilai 7,8,7,9,8,7: nilai 7 muncul 3 kali, 8 dua kali, 9 sekali.¦Cek: 3+2+1 = 6, sama dengan banyak data.¦Jangkauannya 9 − 7 = 2.~Ada data yang terlewat atau terhitung dua kali.~Coret data setelah dicatat.~“Urutkan, hitung, cek.”~Total frekuensi harus cocok.~Pada 4,5,4,4,6, berapa frekuensi 4?~3`,
`Diagram batang & garis~Diagram batang membandingkan jumlah; diagram garis menunjukkan perubahan dari waktu ke waktu.~Membaca kedua diagram.~Baca judul, sumbu datar, sumbu tegak, lalu skalanya.~Selisih = nilai besar − nilai kecil.~Batang Senin 4 dan Selasa 7: selisih 3.¦Garis suhu dari 24° ke 30°: garis naik, bertambah 6°.¦Lalu dari 30° ke 28°: garis turun 2°.~Mengabaikan skala pada sumbu tegak.~Tarik mata lurus dari puncak ke angka.~“Batang membandingkan, garis mengikuti waktu.”~Pilih diagram sesuai tujuan.~Diagram apa untuk tinggi tanaman tiap minggu?~Diagram garis`,
`Rata-rata~Satu nilai yang mewakili data bila semuanya dibagi rata.~Menghitung rata-rata dan mencari data yang hilang.~Jumlahkan semua, lalu bagi dengan banyak data.~Rata-rata = jumlah data / banyak data; jumlah = rata-rata × banyak.~6, 8, 10: jumlah 24 ÷ 3 = 8.¦70, 80, 90, 80: 320 ÷ 4 = 80.¦Rata-rata 4 nilai 80, tiga nilainya 75, 85, 70: total 320 − 230 = 90.~Membagi dengan angka yang bukan banyak data.~Hasil harus di antara nilai terkecil dan terbesar.~“Kumpulkan, lalu bagi rata.”~Jumlah dibagi banyak.~Rata-rata 5, 7, 9, 11?~8`,
`Pola bilangan~Urutan bilangan dengan aturan tertentu.~Menemukan aturan dan suku berikutnya.~Periksa selisih antarbilangan. Jika tidak tetap, periksa perkalian atau bilangan kuadrat.~Pola selisih tetap: suku ke-n = a + (n−1)×b, a suku pertama, b selisih.~3, 7, 11, 15: tambah 4, berikutnya 19.¦2, 6, 18, 54: dikali 3, berikutnya 162.¦Suku ke-10 dari 3, 7, 11: 3 + 9×4 = 39.~Menebak dari dua angka pertama saja.~Uji aturan pada semua suku.~“Cek selisih, lalu cek kali.”~Temukan aturan lalu buktikan.~5, 10, 20, 40, …~80`
].forEach(lesson('SD Kelas 5'));
[`Bilangan bulat~Bilangan bulat terdiri dari bilangan negatif, nol, dan positif.~Membandingkan dan memakai bilangan negatif.~Pada garis bilangan, makin ke kanan makin besar. Termometer contohnya: di bawah nol berarti negatif.~… −2, −1, 0, 1, 2 …~−5 dan −2: −2 lebih kanan, jadi −5 < −2.¦Urutkan 4, −3, 0: hasilnya −3, 0, 4.¦Suhu −4° naik 7°: melangkah 7 ke kanan, menjadi 3°.~Mengira −5 lebih besar dari −2.~Gambar garis bilangan.~“Kanan besar, kiri kecil.”~Negatif selalu lebih kecil dari positif.~Isi tanda: −8 … −3~<`,
`Operasi bilangan bulat~Menambah, mengurang, mengali, dan membagi bilangan bulat.~Menghitung dengan tanda positif dan negatif.~Menambah berarti maju sesuai tanda. Mengurangi sama dengan menambah lawannya. Untuk kali dan bagi, tentukan tandanya.~a − b = a + (−b). Tanda sama: hasil positif; beda: negatif (kali dan bagi).~−6 + 10: dari −6 maju 10, hasilnya 4.¦5 − (−3) = 5 + 3 = 8.¦−4 × (−7) = 28, sedangkan −36 ÷ 9 = −4.~Memakai aturan tanda perkalian pada penjumlahan.~Tulis lawan bilangan sebelum menghitung.~“Sama positif, beda negatif” untuk kali dan bagi.~Kurang = tambah lawannya.~−7 − 5 = ?~−12`,
`Pecahan lanjutan~Hitungan yang menggabungkan pecahan biasa, campuran, dan desimal.~Menyelesaikan operasi berbagai bentuk pecahan.~Samakan bentuknya dulu, biasanya ke pecahan biasa.~a/b × c/d = (a×c)/(b×d)~2 1/3 − 1 1/2 = 14/6 − 9/6 = 5/6.¦0,5 × 3/4 = 1/2 × 3/4 = 3/8.¦4/5 ÷ 2/3 = 4/5 × 3/2 = 6/5 = 1 1/5.~Mengurangi bagian bulat dan pecahan secara asal.~Sederhanakan sebelum mengalikan.~“Samakan bentuk dulu.”~Ubah, hitung, sederhanakan.~3/4 × 2/9 = ?~1/6`,
`Persen & desimal~Persen adalah per seratus dan dapat ditulis sebagai desimal.~Menghitung bagian, kenaikan, dan persentase.~Ubah persen ke pecahan atau desimal lalu kalikan.~persentase = bagian / seluruh × 100%~12,5% dari 80: 12,5% = 1/8, jadi 10.¦Rp80.000 naik 15%: kenaikan Rp12.000, harga baru Rp92.000.¦18 dari 24 siswa: 18/24 = 3/4 = 75%.~Menghitung persen dari harga baru, bukan harga awal.~10% didapat dengan membagi 10.~“Bagian per seluruh kali seratus.”~Tentukan dulu angka keseluruhannya.~40% dari 250?~100`,
`Perbandingan senilai~Dua besaran yang naik atau turun dengan pengali yang sama.~Menyelesaikan soal sebanding.~Barang bertambah, harga ikut bertambah. Cari nilai satu satuan.~a1/b1 = a2/b2~3 kg Rp45.000: 1 kg Rp15.000, 5 kg Rp75.000.¦2 liter untuk 24 km: 1 liter 12 km, 7 liter 84 km.¦4 kue perlu 200 g tepung: 1 kue 50 g, 10 kue 500 g.~Menambah selisih, padahal seharusnya mengalikan.~Cari nilai satuan.~“Satu dulu, baru banyak.”~Sama-sama naik.~6 pena Rp18.000. Harga 10 pena?~Rp30.000`,
`Perbandingan berbalik nilai~Jika satu besaran naik, besaran lain turun dengan hasil kali tetap.~Menyelesaikan soal pekerja, kecepatan, dan persediaan.~Makin banyak pekerja, makin singkat waktunya, bila kemampuan mereka sama.~a1×b1 = a2×b2~4 pekerja 6 hari: total 24, maka 8 pekerja 3 hari.¦60 km/jam selama 4 jam = 240 km; dengan 80 km/jam perlu 3 jam.¦Pakan 20 ayam cukup 12 hari: 240 ÷ 30 ayam = 8 hari.~Memakai cara senilai sehingga waktu ikut bertambah.~Perkirakan: harusnya naik atau turun?~“Berbalik: kalikan.”~Hasil kali tetap.~6 orang selesai 10 hari. Berapa orang agar selesai 6 hari?~10 orang`,
`Skala peta~Perbandingan jarak peta dengan jarak sebenarnya.~Mencari jarak asli, jarak peta, atau skala.~Samakan satuan ke cm sebelum menghitung.~Skala = jarak peta / jarak asli; 1 km = 100.000 cm.~Skala 1:500.000, 4 cm: 2.000.000 cm = 20 km.¦30 km tergambar 6 cm: 3.000.000 ÷ 6 = 500.000, skala 1:500.000.¦45 km pada skala 1:1.500.000: 4.500.000 ÷ 1.500.000 = 3 cm.~Salah jumlah nol saat mengubah km.~Tambah 5 nol untuk km ke cm.~“Peta ke asli kali, asli ke peta bagi.”~Satuan harus sama.~Skala 1:250.000, 2 cm. Jarak asli?~5 km`,
`FPB & KPK lanjutan~FPB dan KPK dicari memakai faktor prima.~Menentukan FPB dan KPK dua atau tiga bilangan.~Pecah jadi faktor prima. FPB ambil faktor bersama dengan pangkat terkecil; KPK ambil semua faktor dengan pangkat terbesar.~Faktorisasi prima, misalnya 24 = 2³×3.~24 = 2³×3 dan 36 = 2²×3²: FPB = 2²×3 = 12, KPK = 2³×3² = 72.¦KPK 12, 15, 20: faktor 2², 3, 5, jadi 60.¦Lampu menyala tiap 8 dan 12 menit, bersama pukul 07.00: KPK 24, jadi bersama lagi 07.24.~Tertukar pangkat terkecil dan terbesar.~Gunakan pohon faktor.~“FPB kecil bersama, KPK besar semua.”~Prima dulu, baru pilih.~FPB 18, 30, 42?~6`,
`Luas bangun datar~Luas adalah besar daerah di dalam bangun datar.~Menghitung luas belah ketupat, layang-layang, dan bangun gabungan.~Untuk bangun gabungan, pecah menjadi bangun yang dikenal lalu jumlahkan.~Belah ketupat dan layang-layang L = d1×d2/2 (d = diagonal).~Belah ketupat diagonal 10 dan 8: 80÷2 = 40 cm².¦Layang-layang diagonal 12 dan 5: 60÷2 = 30 cm².¦Persegi panjang 10×6 beratap segitiga alas 10, tinggi 4: 60 + 20 = 80 cm².~Lupa membagi dua pada rumus diagonal.~Beri nomor tiap bagian bangun gabungan.~“Diagonal kali diagonal, bagi dua.”~Pecah, hitung, jumlahkan.~Belah ketupat diagonal 6 dan 9. Luas?~27 cm²`,
`Volume & luas permukaan~Volume adalah isi bangun; luas permukaan adalah luas seluruh sisinya.~Menghitung prisma dan tabung.~Prisma dan tabung punya alas dan tutup yang sama. Volumenya adalah alas ditumpuk setinggi bangun.~V = luas alas × tinggi; LP tabung = 2×π×r×(r+t), r jari-jari, t tinggi.~Prisma segitiga: alas segitiga 6 dan 4, tinggi prisma 10: 12×10 = 120 cm³.¦Tabung r = 7, t = 10: V = 22/7×49×10 = 1.540 cm³.¦Luas permukaan tabung itu: 2×22/7×7×17 = 748 cm².~Tertukar tinggi segitiga alas dengan tinggi prisma.~Hitung luas alas secara terpisah.~“Isi: alas kali tinggi.”~Volume pangkat tiga, luas pangkat dua.~Balok 5×4×2. Volume dan luas permukaan?~40 cm³ dan 76 cm²`,
`Lingkaran~Lingkaran adalah titik-titik yang berjarak sama dari pusat.~Menghitung keliling dan luas lingkaran.~Jari-jari (r) dari pusat ke tepi; diameter (d) = 2r.~K = 2×π×r = π×d; L = π×r×r; π ≈ 22/7 atau 3,14.~r = 7: K = 2×22/7×7 = 44 cm.¦r = 10: L = 3,14×100 = 314 cm².¦Roda d = 70 cm berputar 10 kali: K = 220 cm, jarak 2.200 cm = 22 m.~Memakai diameter sebagai jari-jari.~Pakai 22/7 bila r kelipatan 7.~“Keliling 2πr, luas πr².”~Cek dulu yang diketahui r atau d.~r = 14. Keliling?~88 cm`,
`Koordinat Kartesius~Bidang dengan sumbu x (mendatar) dan y (tegak) untuk menunjukkan posisi.~Membaca dan meletakkan titik.~Mulai dari titik (0,0). Jalan mendatar dulu (x), lalu naik atau turun (y).~(x, y). Kuadran I (+,+), II (−,+), III (−,−), IV (+,−).~A(3, 2): ke kanan 3 lalu naik 2.¦B(−2, 4): x negatif, y positif, jadi kuadran II.¦Jarak (1,3) ke (6,3): y sama, jadi 6 − 1 = 5 satuan.~Membalik urutan x dan y.~Bayangkan masuk lift: jalan dulu, baru naik.~“x dulu, y kemudian.”~Urutan pasangan itu penting.~(−4, −1) di kuadran berapa?~III`,
`Penyajian data~Menampilkan data dalam tabel, diagram batang, garis, atau lingkaran.~Membaca dan memilih penyajian data.~Diagram lingkaran menunjukkan bagian dari keseluruhan; seluruhnya 100% atau 360°.~Jumlah bagian = persen × total; sudut = bagian/total × 360°.~40 siswa, 25% suka bola: 10 siswa.¦Sudut untuk 25% adalah 90°.¦12 dari 48 siswa suka renang: 12/48 × 360 = 90°.~Menganggap derajat sama dengan persen.~25% selalu seperempat lingkaran.~“Utuh 100%, utuh 360°.”~Sesuaikan diagram dengan tujuan.~50% dari 30 siswa?~15 siswa`,
`Mean, median, modus~Mean rata-rata, median nilai tengah, modus nilai tersering.~Menentukan tiga ukuran pemusatan data.~Urutkan data sebelum mencari median. Jika banyak data genap, rata-ratakan dua nilai tengah.~Mean = jumlah data / banyak data.~5,7,7,8,13: mean 40÷5 = 8, median 7, modus 7.¦4,6,9,11: median (6+9)÷2 = 7,5.¦2,3,3,5,5: 3 dan 5 sama-sama tersering, jadi ada dua modus.~Mencari median tanpa mengurutkan.~Coret dari kedua ujung.~“Mean bagi rata, median tengah, modus paling sering.”~Urutkan dulu.~Mean, median, modus dari 2,4,4,6,9?~5, 4, 4`,
`Pemecahan masalah~Cara menyelesaikan soal cerita dengan langkah teratur.~Memahami soal dan memilih strategi.~Langkahnya: pahami, rencanakan, kerjakan, periksa.~Tulis: diketahui, ditanya, dijawab.~Uang Rp50.000 beli 3 buku @Rp12.000: 50.000 − 36.000 = Rp14.000.¦10 ayam dan kambing berkaki 28: jika semua ayam ada 20 kaki; lebih 8, tiap kambing menambah 2, jadi 4 kambing dan 6 ayam.¦8 orang saling bersalaman sekali: 7+6+5+4+3+2+1 = 28.~Langsung berhitung sebelum paham pertanyaan.~Garisbawahi yang ditanya.~“Pa-Ren-Ker-Sa”: pahami, rencana, kerjakan, periksa.~Periksa apakah jawaban masuk akal.~Umur ayah 3 kali anak, jumlahnya 48. Umur anak?~12 tahun`
].forEach(lesson('SD Kelas 6'));
[`Bilangan bulat & pecahan~Bilangan bulat tidak punya bagian pecahan; pecahan menyatakan bagian a/b.~Menghitung gabungan bilangan bulat dan pecahan, termasuk negatif.~Ubah bilangan bulat dan desimal ke pecahan agar bentuknya sama.~n = n/1, contohnya −3 = −6/2.~−3 + 1/2: ubah −3 = −6/2, hasilnya −5/2.¦−0,75 = −75/100 = −3/4.¦2/3 × (−9) = −18/3 = −6.~Tanda negatif hilang saat mengubah bentuk.~Tentukan tanda hasil lebih dulu.~“Samakan bentuk, jaga tanda.”~Semua bilangan bulat bisa ditulis sebagai pecahan.~−1/2 + 3/4 = ?~1/4`,
`Bilangan rasional~Bilangan yang dapat ditulis a/b dengan a dan b bulat serta b bukan 0.~Mengenali dan membandingkan bilangan rasional.~Bilangan bulat, desimal terbatas, dan desimal berulang termasuk rasional.~a/b, b ≠ 0~0,6 = 6/10 = 3/5.¦0,333… = 1/3 karena angkanya berulang.¦−2/3 = −10/15 dan −3/5 = −9/15, jadi −2/3 < −3/5.~Mengira angka negatif yang lebih besar nilainya juga lebih besar.~Samakan penyebut untuk membandingkan.~“Rasional berarti bisa jadi rasio.”~Penyebut tidak boleh nol.~Ubah 1,25 ke pecahan.~5/4`,
`Operasi bilangan~Menerapkan urutan dan sifat operasi hitung.~Menghitung lebih cepat dan tepat.~Sifat komutatif menukar urutan, asosiatif mengelompokkan, distributif membagikan perkalian. Komutatif dan asosiatif hanya untuk tambah dan kali.~a×(b+c) = ab + ac~25 × 17 × 4: tukar urutan, 100 × 17 = 1.700.¦−2 × (5 − 8) + 4: kurung −3, kali 6, lalu 10.¦1/2 + 0,25 × 8: kali dulu 2, hasilnya 2,5.~Menukar urutan pada pengurangan.~Cari pasangan yang menghasilkan 10 atau 100.~“Kurung, kali-bagi, tambah-kurang.”~Sifat operasi menyederhanakan hitungan.~6 × 99 = ?~594`,
`Himpunan~Kumpulan objek yang anggotanya dapat ditentukan dengan jelas.~Menyatakan himpunan, irisan, dan gabungan.~Irisan berisi anggota yang ada di keduanya; gabungan berisi semua anggota tanpa diulang.~n(A∪B) = n(A) + n(B) − n(A∩B)~A = {1,2,3,4}, B = {3,4,5}: A∩B = {3,4}, A∪B = {1,2,3,4,5}.¦Prima kurang dari 10: {2,3,5,7}, ada 4 anggota.¦30 siswa: 18 suka matematika, 15 Inggris, 6 keduanya. Yang tidak suka keduanya 30 − (18+15−6) = 3.~Menghitung anggota irisan dua kali.~Isi diagram Venn dari irisan dulu.~“Iris = sama-sama, gabung = semua.”~Anggota harus jelas.~Banyak himpunan bagian dari {a,b}?~4`,
`Bentuk aljabar~Ungkapan berisi angka, huruf (variabel), dan operasi.~Mengenali suku, koefisien, variabel, dan konstanta.~Huruf mewakili bilangan yang belum diketahui. Koefisien adalah angka di depan variabel.~Pada 3x² − 5x + 7: koefisien x adalah −5, konstanta 7.~3x² − 5x + 7 punya tiga suku.¦“5 lebihnya dari dua kali suatu bilangan” = 2n + 5.¦Jika x = 3 maka 2x² − 1 = 18 − 1 = 17.~Menghitung 2x² sebagai (2x)².~Pangkatkan dulu, baru kalikan.~“Tanda ikut sukunya.”~Variabel bisa diganti nilai.~Koefisien y pada 4x − y?~−1`,
`Operasi aljabar~Menambah, mengurang, dan mengalikan bentuk aljabar.~Menyederhanakan bentuk aljabar.~Hanya suku sejenis (huruf dan pangkat sama) yang dapat dijumlahkan.~a(b+c) = ab+ac; (x+a)(x+b) = x²+(a+b)x+ab~5x+3y−2x+y = 3x+4y.¦3(2a−5) = 6a−15.¦(x+2)(x+3) = x²+5x+6.~Menjumlahkan 3x dan 4y menjadi 7xy.~Kelompokkan suku sejenis.~“Buah sejenis baru dijumlah.”~Distribusikan lalu sederhanakan.~7p − (2p − 4) = ?~5p + 4`,
`PLSV~Persamaan linear satu variabel memakai tanda = dan variabel berpangkat satu.~Mencari nilai variabel.~Anggap timbangan: lakukan operasi yang sama pada kedua ruas.~ax + b = c, maka x = (c − b)/a, a ≠ 0.~x+7 = 12: kurangi 7, x = 5.¦3x−4 = 11: tambah 4 jadi 3x = 15, x = 5.¦2(x+3) = x+10: 2x+6 = x+10, jadi x = 4.~Hanya mengubah satu ruas.~Masukkan jawaban untuk memeriksa.~“Kiri diapakan, kanan juga.”~Jaga keseimbangan.~4x + 1 = 21~x = 5`,
`PtLSV~Pertidaksamaan linear satu variabel memakai <, >, ≤, atau ≥.~Menentukan himpunan nilai yang memenuhi.~Selesaikan seperti persamaan, tetapi balik tanda jika mengali atau membagi dengan bilangan negatif.~Jika a < b dan k < 0, maka ka > kb.~x+3 < 8, maka x < 5.¦2x ≥ 10, maka x ≥ 5.¦−3x < 12: bagi −3 dan balik tanda, x > −4.~Lupa membalik tanda.~Uji satu nilai dari jawaban.~“Ketemu negatif, tanda berbalik.”~Jawabannya berupa banyak nilai.~−x > 2~x < −2`,
`Perbandingan~Perbandingan membandingkan dua besaran; proporsi menyatakan dua perbandingan yang sama.~Menyelesaikan proporsi dan soal selisih.~Cari nilai satu bagian, lalu kalikan. Pada proporsi gunakan kali silang.~a/b = c/d, maka a×d = b×c~a : b = 2 : 3 dan a = 10: satu bagian 5, jadi b = 15.¦Uang Ani : Budi = 3 : 5, selisih Rp20.000: 2 bagian = 20.000, jadi Rp30.000 dan Rp50.000.¦4 porsi perlu 300 g beras: 10 porsi = 300/4 × 10 = 750 g.~Menganggap selisih sebagai jumlah.~Tentukan dulu yang diketahui: total, selisih, atau salah satu.~“Cari satu bagian.”~Kali silang untuk proporsi.~x/8 = 9/12. Nilai x?~6`,
`Aritmetika sosial~Matematika untuk jual beli, diskon, bunga, dan berat barang.~Menghitung untung, rugi, netto, dan bunga tunggal.~Untung bila harga jual di atas harga beli. Persentasenya dihitung dari harga beli.~%untung = untung/beli × 100%; netto = bruto − tara; bunga = modal × persen per tahun × lama (tahun).~Beli Rp40.000, jual Rp50.000: untung Rp10.000 atau 25%.¦Bruto 50 kg, tara 2%: tara 1 kg, netto 49 kg.¦Tabungan Rp1.000.000, bunga 6% per tahun selama 6 bulan: Rp30.000.~Menghitung persen untung dari harga jual.~Tulis harga beli sebagai 100%.~“Untung rugi lihat modal.”~Perhatikan satuan waktu bunga.~Beli Rp80.000, jual Rp72.000. Persentase rugi?~10%`,
`Garis & sudut~Sudut terbentuk oleh dua sinar; garis sejajar yang dipotong garis lain membentuk sudut berpasangan.~Memakai hubungan antarsudut.~Berpenyiku jumlahnya 90°, berpelurus 180°. Pada garis sejajar, sudut sehadap dan berseberangan sama besar.~Penyiku = 90° − a; pelurus = 180° − a; sudut dalam sepihak berjumlah 180°.~Penyiku 35° adalah 55°.¦Pelurus 110° adalah 70°.¦Garis sejajar, satu sudut 65°: sehadapnya 65°, sedangkan pelurus sudut itu 115°.~Tertukar penyiku dan pelurus.~Cari bentuk huruf F (sehadap) dan Z (berseberangan).~“Siku 90, lurus 180.”~Gambar lalu tandai sudut yang sama.~Pelurus 45°?~135°`,
`Segitiga & segiempat~Segitiga punya tiga sisi; segiempat punya empat sisi.~Mengenali sifat dan mencari sudut yang belum diketahui.~Segiempat dapat dibagi menjadi dua segitiga, sehingga jumlah sudutnya dua kali 180°.~Jumlah sudut segitiga 180°, segiempat 360°.~Sudut 50° dan 60°: yang ketiga 70°.¦Segitiga sama kaki bersudut puncak 40°: sudut kakinya (180−40)/2 = 70°.¦Segiempat bersudut 90°, 90°, 100°: keempat 80°.~Mengira semua segiempat punya sudut siku-siku.~Tandai sisi dan sudut yang sama.~“Tiga 180, empat 360.”~Sifat bangun menentukan sudutnya.~Sudut 90° dan 35°. Sudut ketiga?~55°`,
`Keliling & luas~Keliling adalah panjang tepi; luas adalah daerah di dalamnya.~Mencari ukuran yang belum diketahui.~Tulis rumus, isi yang diketahui, lalu selesaikan seperti persamaan.~Persegi K = 4s, L = s²; persegi panjang L = p×l; segitiga L = a×t/2.~Keliling persegi 36: s = 9, luas 81.¦Persegi panjang L = 48, l = 6: p = 8, K = 28.¦Tanah 12×8 m dengan kolam 3×3 m: sisa 96 − 9 = 87 m².~Memakai rumus luas untuk keliling.~Buat sketsa berlabel.~“Keliling satuan biasa, luas persegi.”~Rumus bisa dibalik.~Luas segitiga 24, alas 8. Tinggi?~6`,
`Pengolahan data~Mengumpulkan, menyusun, menyajikan, dan menafsirkan data.~Membedakan populasi dan sampel serta menghitung frekuensi relatif.~Populasi adalah semua objek yang diteliti; sampel sebagian yang mewakili.~Frekuensi relatif = frekuensi / total × 100%.~Meneliti tinggi siswa satu sekolah: seluruh siswa populasi, 50 siswa terpilih sampel.¦5 dari 20 siswa memilih biru: 25%.¦Data suhu per jam cocok disajikan dengan diagram garis karena berubah terhadap waktu.~Memilih sampel hanya dari teman dekat.~Ambil sampel secara acak.~“Populasi semua, sampel sebagian.”~Data yang baik mewakili.~6 dari 30 siswa naik sepeda. Berapa persen?~20%`,
`Mean, median, modus~Rata-rata, nilai tengah, dan nilai tersering.~Menghitungnya dari tabel frekuensi dan gabungan kelompok.~Pada tabel, kalikan setiap nilai dengan frekuensinya.~Mean = Σ(nilai × frekuensi) / Σ frekuensi.~Nilai 6 (2 siswa), 7 (3), 8 (5): mean 73/10 = 7,3 dan modus 8.¦Median data itu: urutan ke-5 adalah 7 dan ke-6 adalah 8, jadi 7,5.¦10 siswa rata-rata 7 dan 20 siswa rata-rata 8,5: gabungan (70+170)/30 = 8.~Merata-ratakan dua rata-rata tanpa melihat banyak siswa.~Hitung jumlah nilai tiap kelompok.~“Frekuensi ikut dikali.”~Kelompok besar berpengaruh lebih besar.~Tiga nilai rata-rata 6, ditambah nilai 10. Rata-rata baru?~7`
].forEach(lesson('SMP Kelas 7'));
[`Pola bilangan~Susunan bilangan yang mengikuti aturan tertentu.~Menentukan rumus suku ke-n.~Hubungkan nomor urut (n) dengan nilai sukunya, lalu uji pada beberapa suku.~Ganjil: 2n−1; persegi: n²; segitiga: n(n+1)/2; selisih tetap: a+(n−1)b.~Suku ke-10 dari 1, 3, 5, 7: 2×10−1 = 19.¦Suku ke-8 dari 1, 3, 6, 10: 8×9/2 = 36.¦Suku ke-20 dari 4, 9, 14: rumusnya 5n−1, jadi 99.~Mengira selisih sama dengan rumus lengkapnya.~Uji rumus pada suku pertama.~“Selisih jadi pengali n.”~Temukan hubungan n dan nilai.~Rumus 3n+2. Suku ke-7?~23`,
`Koordinat Kartesius~Sistem untuk menyatakan letak titik dengan pasangan (x, y).~Menentukan jarak, titik tengah, dan cerminan titik.~Jarak ke sumbu X adalah |y|, ke sumbu Y adalah |x|.~Jarak = √((x2−x1)²+(y2−y1)²); tengah = ((x1+x2)/2, (y1+y2)/2).~P(4, −3): jarak ke sumbu X 3, ke sumbu Y 4.¦Jarak (1,2) ke (4,6): √(9+16) = 5.¦Titik tengah (2,4) dan (6,8): (4,6).~Menuliskan jarak sebagai bilangan negatif.~Gambar titiknya.~“Ke sumbu X lihat y.”~Jarak selalu positif.~Jarak A(−3,5) ke sumbu Y?~3`,
`Relasi & fungsi~Relasi menghubungkan anggota dua himpunan. Fungsi memasangkan tiap anggota daerah asal tepat satu kali.~Mengenali fungsi dan menghitung nilainya.~Bayangkan mesin: satu masukan menghasilkan tepat satu keluaran.~f(x) = aturan; banyak fungsi dari A ke B = n(B) pangkat n(A).~f(x) = 2x+3, maka f(4) = 11.¦{(1,a),(2,b),(3,a)} fungsi karena tiap angka punya satu pasangan.¦A berisi 2 anggota dan B 3 anggota: ada 3² = 9 fungsi.~Mengira dua masukan tidak boleh punya keluaran sama.~Periksa apakah ada masukan bercabang.~“Satu masuk, satu keluar.”~Semua anggota asal harus berpasangan.~f(x) = 5x−1 dan f(x) = 14. Nilai x?~3`,
`Persamaan garis lurus~Persamaan yang grafiknya berupa garis lurus.~Mencari gradien dan persamaan garis.~Gradien (m) menunjukkan kemiringan: perubahan tegak dibagi perubahan mendatar.~y = mx+c; m = (y2−y1)/(x2−x1); y−y1 = m(x−x1); sejajar m sama; tegak lurus m1×m2 = −1.~Gradien melalui (1,2) dan (3,8): 6/2 = 3.¦Persamaannya: y−2 = 3(x−1), jadi y = 3x−1.¦2x+y = 6 ditulis y = −2x+6, gradiennya −2.~Membalik pembilang dan penyebut gradien.~Ubah ke bentuk y = mx+c.~“Naik per geser.”~m kemiringan, c titik potong sumbu Y.~Gradien y = −4x+7?~−4`,
`SPLDV~Dua persamaan linear dengan dua variabel yang diselesaikan bersama.~Memakai metode eliminasi dan substitusi.~Eliminasi menghilangkan satu variabel; substitusi mengganti variabel dengan bentuk lain.~ax+by = c dan px+qy = r~x+y = 10 dan x−y = 2: dijumlah 2x = 12, x = 6, y = 4.¦2x+y = 7 dan x+y = 4: dikurangi x = 3, y = 1.¦2 pensil + 3 buku = 19.000 dan 1 pensil + 1 buku = 7.000: kali dua persamaan kedua lalu kurangi, buku 5.000, pensil 2.000.~Tidak mengalikan seluruh suku.~Cek pada kedua persamaan.~“Hilangkan satu, cari satu.”~Jawaban harus cocok di dua persamaan.~x+y = 8 dan y = 3x~x = 2, y = 6`,
`Teorema Pythagoras~Hubungan ketiga sisi segitiga siku-siku.~Mencari sisi yang belum diketahui.~Sisi miring ada di depan sudut siku-siku dan paling panjang.~c² = a²+b² (c sisi miring).~a=3, b=4: c = √25 = 5.¦c=13, a=5: b = √(169−25) = 12.¦Tangga 10 m, kakinya 6 m dari tembok: tinggi √(100−36) = 8 m.~Menjumlahkan saat mencari sisi tegak.~Hafalkan 3-4-5, 5-12-13, 8-15-17.~“Miring ditambah, tegak dikurang.”~Hanya untuk segitiga siku-siku.~Sisi tegak 8 dan 15. Sisi miring?~17`,
`Lingkaran~Titik-titik yang berjarak sama dari pusat, dengan unsur busur, juring, dan tali busur.~Menghitung panjang busur, luas juring, dan sudut.~Busur dan juring adalah bagian lingkaran sebesar sudut pusat per 360°.~Busur = a/360×2πr; juring = a/360×πr²; sudut keliling = setengah sudut pusat yang menghadap busur sama.~Busur 90°, r = 14: 1/4 × 88 = 22.¦Juring 90°, r = 14: 1/4 × 616 = 154.¦Sudut pusat 80°: sudut kelilingnya 40°.~Lupa mengalikan bagian sudut.~Tulis pecahan a/360 lebih dulu.~“Keliling setengah pusat.”~Bagian sudut menentukan bagian lingkaran.~Sudut keliling yang menghadap diameter?~90°`,
`Garis singgung lingkaran~Garis yang menyentuh lingkaran tepat di satu titik.~Menghitung panjang garis singgung.~Garis singgung tegak lurus jari-jari di titik singgung, sehingga terbentuk segitiga siku-siku.~Dari titik luar: g² = d²−r². Persekutuan luar: g² = d²−(R−r)². Persekutuan dalam: g² = d²−(R+r)². (d jarak ke pusat atau antarpusat)~d = 13, r = 5: g = √(169−25) = 12.¦Persekutuan luar, d = 15, R = 10, r = 1: √(225−81) = 12.¦Persekutuan dalam, d = 10, R = 4, r = 2: √(100−36) = 8.~Tertukar R−r dan R+r.~Gambar jari-jari ke titik singgung.~“Luar dikurang, dalam ditambah.”~Kuncinya sudut siku-siku.~d = 10, r = 6. Panjang singgung?~8`,
`Bangun ruang sisi datar~Bangun ruang yang seluruh sisinya berupa bidang datar.~Mengenali sisi, rusuk, dan titik sudut.~Contohnya kubus, balok, prisma, dan limas. Tabung tidak termasuk karena punya sisi lengkung.~Sisi + titik sudut − rusuk = 2~Prisma segitiga: 5 sisi, 9 rusuk, 6 titik sudut.¦Limas segiempat: 5 sisi, 8 rusuk, 5 titik sudut.¦Prisma segi enam: 8 sisi, 18 rusuk, 12 titik sudut.~Lupa menghitung alas sebagai sisi.~Hitung bagian alas, tegak, lalu tutup.~“S + T − R = 2.”~Nama bangun mengikuti bentuk alas.~Banyak rusuk limas segitiga?~6`,
`Kubus & balok~Bangun ruang dengan sisi persegi atau persegi panjang.~Menghitung diagonal, volume, dan luas permukaan.~Diagonal ruang menghubungkan dua pojok berseberangan melalui bagian dalam bangun.~Diagonal sisi kubus s√2; diagonal ruang kubus s√3; balok √(p²+l²+t²).~Kubus s = 4: diagonal sisi 4√2, diagonal ruang 4√3.¦Balok 12×4×3: diagonal ruang √169 = 13.¦Volume kubus 216: s = 6, luas permukaan 6×36 = 216.~Tertukar diagonal sisi dan ruang.~Terapkan Pythagoras bertahap.~“Sisi akar dua, ruang akar tiga.”~Diagonal ruang melibatkan tiga ukuran.~Diagonal ruang balok 2×3×6?~7`,
`Prisma & limas~Prisma punya alas dan tutup sama; limas punya satu alas dan satu puncak.~Menghitung volume dan luas permukaan.~Volume limas sepertiga volume prisma dengan alas dan tinggi yang sama.~V prisma = La×t; V limas = La×t/3; LP prisma = 2La + keliling alas × t. (La luas alas)~Limas alas persegi 6, tinggi 4: V = 36×4/3 = 48.¦Tinggi sisi tegaknya √(3²+4²) = 5, LP = 36 + 4×15 = 96.¦Prisma alas segitiga 3,4,5 tinggi 10: V = 60, LP = 12 + 120 = 132.~Memakai tinggi limas sebagai tinggi sisi tegak.~Gambar kedua tinggi dengan warna berbeda.~“Lancip dibagi tiga.”~Cari luas alas dahulu.~La = 30, t = 9. Volume limas?~90`,
`Statistika~Ilmu mengolah dan menafsirkan data.~Menentukan jangkauan dan kuartil.~Urutkan data. Median (Q2) membagi dua; Q1 dan Q3 adalah median tiap belahan.~Jangkauan = maks − min; jangkauan antarkuartil = Q3 − Q1.~Data 2,3,4,5,7,8,9: Q2 = 5.¦Belahan bawah 2,3,4 dan atas 7,8,9: Q1 = 3, Q3 = 8.¦Jangkauan 9−2 = 7, antarkuartil 8−3 = 5.~Tidak mengurutkan data.~Tandai median terlebih dulu.~“Urut, belah, belah lagi.”~Kuartil membagi data jadi empat.~Median 10,12,15,20,22?~15`,
`Peluang~Ukuran kemungkinan suatu kejadian, nilainya 0 sampai 1.~Menghitung peluang dan frekuensi harapan.~Daftar semua hasil yang sama mungkin, lalu hitung yang diinginkan.~P(A) = n(A)/n(S); harapan = P(A) × banyak percobaan; P(bukan A) = 1 − P(A).~Dadu genap: 3/6 = 1/2.¦Dua koin keduanya gambar: 1 dari 4 hasil.¦Dadu dilempar 60 kali, harapan muncul 6 adalah 10 kali.~Mengira hasil harapan pasti terjadi.~Tulis ruang sampel.~“Diinginkan per semua.”~0 mustahil, 1 pasti.~3 merah dan 5 biru. Peluang merah?~3/8`,
`Aljabar lanjutan~Mengalikan dan memfaktorkan bentuk aljabar.~Memakai identitas untuk memfaktorkan.~Memfaktorkan adalah kebalikan dari menjabarkan.~(a+b)² = a²+2ab+b²; a²−b² = (a−b)(a+b)~(x+5)² = x²+10x+25.¦x²+5x+6: cari dua angka berjumlah 5 dan hasil kali 6, yaitu (x+2)(x+3).¦(x²−4)/(x−2) = x+2 untuk x ≠ 2.~Menulis (a+b)² = a²+b².~Jabarkan lagi untuk memeriksa.~“Jumlah dan kali.”~Faktorkan sebelum menyederhanakan.~Faktorkan 6x+9.~3(2x+3)`
].forEach(lesson('SMP Kelas 8'));
[`Bilangan berpangkat~Perkalian berulang bilangan yang sama.~Memakai sifat-sifat pangkat.~aⁿ berarti a dikalikan sebanyak n kali; a basis, n pangkat.~aᵐ×aⁿ = aᵐ⁺ⁿ; aᵐ/aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁰ = 1 dan a⁻ⁿ = 1/aⁿ (a ≠ 0).~2³×2⁴ = 2⁷ = 128.¦5⁶/5⁴ = 5² = 25.¦2⁻³ = 1/2³ = 1/8.~Mengira 2³ = 6.~Tulis perkalian berulangnya bila ragu.~“Kali tambah, bagi kurang.”~Sifat berlaku untuk basis yang sama.~10⁰ + 3² = ?~10`,
`Bentuk akar~Akar adalah kebalikan pangkat. Bentuk akar hasilnya tidak bulat atau rasional.~Menyederhanakan dan menghitung bentuk akar.~Cari faktor kuadrat terbesar di dalam akar.~√(a×b) = √a×√b (a, b tidak negatif)~√50 = √25×√2 = 5√2.¦√12 + √27 = 2√3 + 3√3 = 5√3.¦6/√3 = 6√3/3 = 2√3.~Mengira √a + √b = √(a+b).~Hafalkan 4, 9, 16, 25, 36.~“Akar sejenis baru dijumlah.”~Keluarkan faktor kuadrat.~Sederhanakan √72.~6√2`,
`Notasi ilmiah~Cara menulis bilangan sangat besar atau kecil dengan pangkat 10.~Mengubah dan mengalikan notasi ilmiah.~Geser koma sampai tersisa satu angka bukan nol di depannya.~a × 10ⁿ dengan 1 ≤ a < 10~45.000 = 4,5 × 10⁴.¦0,00032 = 3,2 × 10⁻⁴.¦(2×10³)×(3×10⁵) = 6×10⁸.~Salah tanda pangkat untuk bilangan kecil.~Hitung jumlah geseran koma.~“Besar positif, kecil negatif.”~Angka depan antara 1 dan 10.~7.200.000 = …~7,2 × 10⁶`,
`Persamaan kuadrat~Persamaan dengan pangkat tertinggi variabel 2.~Mencari akar dengan pemfaktoran.~Jika hasil kali dua faktor nol, salah satunya nol.~ax²+bx+c = 0, a ≠ 0; rumus x = (−b ± √(b²−4ac))/2a~x²−5x+6 = 0: (x−2)(x−3) = 0, x = 2 atau 3.¦x²−9 = 0: x = 3 atau −3.¦x²+2x−8 = 0: (x+4)(x−2) = 0, x = −4 atau 2.~Melupakan akar negatif.~Substitusi akar untuk memeriksa.~“Jumlah b, kali c” (saat a = 1).~Umumnya ada paling banyak dua akar.~x²−7x+12 = 0~x = 3 atau 4`,
`Fungsi kuadrat~Fungsi berbentuk f(x) = ax²+bx+c dengan a ≠ 0.~Menentukan nilai, sumbu simetri, dan titik puncak.~Grafiknya parabola. Titik puncak adalah nilai minimum bila a positif, maksimum bila negatif.~x puncak = −b/2a; y puncak = f(x puncak)~f(x) = x²−4x+3: f(0) = 3.¦Sumbu simetrinya x = 4/2 = 2.¦Nilai minimumnya f(2) = −1.~Lupa tanda negatif pada −b/2a.~Tulis a, b, c dahulu.~“Positif senyum, negatif cemberut.”~Puncak ada di sumbu simetri.~Sumbu simetri y = x²+6x?~x = −3`,
`Grafik fungsi~Gambar semua pasangan (x, y) yang memenuhi fungsi.~Menggambar grafik linear dan kuadrat.~Buat tabel nilai, letakkan titik, lalu hubungkan.~Potong sumbu Y: x = 0. Potong sumbu X: y = 0.~y = 2x−1 melalui (0,−1) dan (1,1), tarik garis lurus.¦y = x²−4 memotong sumbu X di −2 dan 2, puncak (0,−4).¦y = −x²+2x terbuka ke bawah, puncak (1,1).~Menghubungkan titik parabola dengan garis patah.~Ambil titik di kiri dan kanan puncak.~“Tabel, titik, hubungkan.”~Titik potong membantu sketsa.~y = x²−1 memotong sumbu Y di?~(0, −1)`,
`Transformasi geometri~Perubahan posisi atau ukuran bangun.~Membedakan empat jenis transformasi.~Translasi menggeser, refleksi mencerminkan, rotasi memutar, dilatasi mengubah ukuran.~Titik awal (x, y), bayangan ditulis (x′, y′).~A(2,3) digeser 1 ke kanan: (3,3).¦A(2,3) dicerminkan ke sumbu Y: (−2,3).¦A(2,3) didilatasi skala 2 dari (0,0): (4,6).~Mengira semua transformasi mempertahankan ukuran.~Gambar titik awal dan bayangan.~“Geser, cermin, putar, skala.”~Hanya dilatasi yang dapat mengubah ukuran.~Transformasi apa yang memperbesar bangun?~Dilatasi`,
`Translasi~Pergeseran setiap titik dengan arah dan jarak yang sama.~Menentukan bayangan dan vektor geser.~Komponen pertama menggeser mendatar, kedua tegak.~(x′, y′) = (x+a, y+b)~A(2,3) oleh (4,−1): (6,2).¦Dari (1,5) ke (−2,7): vektornya (−3,2).¦Geser (2,1) lalu (3,−4): total (5,−3).~Tertukar arah mendatar dan tegak.~Positif berarti kanan atau atas.~“Tambahkan saja.”~Bentuk dan ukuran tetap.~(0,0) digeser (−5,6)?~(−5, 6)`,
`Refleksi~Pencerminan terhadap suatu garis.~Menentukan bayangan hasil cermin.~Jarak titik dan bayangannya ke cermin sama.~Sumbu X: (x,−y); sumbu Y: (−x,y); garis y=x: (y,x); garis x=a: (2a−x,y).~A(3,4) terhadap sumbu X: (3,−4).¦B(−2,5) terhadap y = x: (5,−2).¦C(1,2) terhadap x = 4: (7,2).~Mengubah koordinat yang salah.~Lipat bidang pada garis cermin dalam bayangan.~“Cermin X, y berbalik.”~Jarak ke cermin tetap.~(−3,7) terhadap sumbu Y?~(3, 7)`,
`Rotasi~Perputaran bangun terhadap suatu pusat dengan sudut tertentu.~Menentukan bayangan rotasi terhadap titik (0,0).~Jarak titik ke pusat tetap. Sudut positif berarti berlawanan arah jarum jam.~90°: (−y, x); 180°: (−x, −y); 270° (sama dengan −90°): (y, −x)~A(2,3) diputar 90°: (−3,2).¦A(2,3) diputar 180°: (−2,−3).¦A(2,3) diputar 90° searah jarum jam: (3,−2).~Tertukar arah putaran.~Sketsa titik untuk memeriksa kuadran.~“Positif lawan jarum jam.”~Ukuran bangun tidak berubah.~(4,0) diputar 90°?~(0, 4)`,
`Dilatasi~Memperbesar atau memperkecil bangun dari suatu pusat.~Menentukan bayangan dengan faktor skala k.~Jarak setiap titik dari pusat dikalikan k. Jika k negatif, arahnya berlawanan.~Pusat (0,0): (kx, ky); pusat (a,b): (a+k(x−a), b+k(y−b))~(2,3) dengan k = 3: (6,9).¦(8,4) dengan k = 1/2: (4,2).¦Persegi sisi 4 dengan k = 3: sisi 12, luas menjadi 144, yaitu 9 kali semula.~Mengira luas juga dikali k saja.~Luas dikali k².~“Sisi kali k, luas kali k kuadrat.”~Bentuk tetap, ukuran bisa berubah.~(−1,5) dengan k = 2?~(−2, 10)`,
`Kesebangunan~Dua bangun sebangun bila sudut seletak sama dan sisi seletak sebanding.~Mencari panjang sisi yang belum diketahui.~Pasangkan sisi yang seletak sebelum membuat perbandingan.~a/a′ = b/b′ = c/c′~Foto 3×4 diperbesar menjadi lebar 9: tingginya 12.¦Tongkat 1 m berbayangan 1,5 m, pohon berbayangan 12 m: tinggi pohon 12/1,5 = 8 m.¦Segitiga 6,8,10 dan 9,12,15 sebangun karena semua rasionya 2 : 3.~Salah memasangkan sisi.~Cocokkan sisi terpendek dengan terpendek.~“Seletak, lalu sebanding.”~Bentuk sama, ukuran boleh beda.~Rasio 4 : 10. Sisi 6 menjadi?~15`,
`Kekongruenan~Dua bangun kongruen bila bentuk dan ukurannya sama.~Membuktikan dua segitiga kongruen.~Cukup periksa salah satu syarat yang sah.~Sisi-sisi-sisi, sisi-sudut-sisi, sudut-sisi-sudut, atau sudut-sudut-sisi~Dua segitiga bersisi 3,4,5 kongruen (sisi-sisi-sisi).¦Sisi 5 dan 7 mengapit sudut 60° pada keduanya: kongruen (sisi-sudut-sisi).¦Tiga sudut sama saja belum cukup, karena ukurannya bisa berbeda.~Menganggap sudut-sudut-sudut sebagai syarat kongruen.~Tandai pasangan yang sama.~“Harus ada sisi.”~Kongruen pasti sebangun, belum tentu sebaliknya.~Apakah dua persegi bersisi 4 cm kongruen?~Ya`,
`Bangun ruang sisi lengkung~Bangun yang memiliki permukaan lengkung: tabung, kerucut, dan bola.~Mengenali unsurnya.~Selimut tabung bila dibuka berbentuk persegi panjang. Garis pelukis kerucut (s) menghubungkan puncak ke tepi alas.~Selimut tabung = 2πr×t; s² = r²+t²~Tabung punya 3 sisi, kerucut 2 sisi, bola 1 sisi.¦Selimut tabung r = 7, t = 10: 44×10 = 440.¦Kerucut r = 6, t = 8: s = √100 = 10.~Tertukar tinggi dan garis pelukis.~Gambar segitiga siku-siku di dalam kerucut.~“r, t, s adalah teman Pythagoras.”~Selimut adalah bagian lengkungnya.~r = 5, t = 12. Nilai s?~13`,
`Tabung, kerucut, bola~Tiga bangun ruang sisi lengkung dengan dasar lingkaran atau bulatan.~Menghitung volume dan luas permukaan.~Volume kerucut sepertiga volume tabung yang alas dan tingginya sama.~V tabung = πr²t; V kerucut = πr²t/3; V bola = 4πr³/3; LP bola = 4πr²~Tabung r = 7, t = 12, π = 22/7: V = 1.848.¦Kerucut ukuran sama: 1.848/3 = 616.¦Bola r = 7: LP = 4×22/7×49 = 616.~Memakai diameter sebagai r.~Tulis nilai r sebelum menghitung.~“Kerucut sepertiga tabung.”~Volume satuan kubik, luas satuan persegi.~Volume kerucut r = 3, t = 7?~66`,
`Statistika lanjutan~Menafsirkan pemusatan dan penyebaran data.~Melihat pengaruh perubahan data.~Menambah semua data dengan angka sama menggeser rata-rata, tetapi jangkauan tetap.~Mean baru = mean + k bila semua data ditambah k; mean × k bila dikali k.~4,6,8 bermean 6; semua ditambah 2: mean 8, jangkauan tetap 4.¦2,4,4,5,7,9,11: mean 42/7 = 6.¦Data itu punya Q1 = 4, Q3 = 9, jangkauan antarkuartil 5.~Hanya melihat mean padahal ada nilai ekstrem.~Bandingkan juga median.~“Pusat dan sebaran.”~Dua data bermean sama bisa sangat berbeda.~Mean 5, semua data dikali 2. Mean baru?~10`,
`Peluang~Ukuran kemungkinan kejadian, dari 0 sampai 1.~Menghitung peluang satu dan dua tahap.~Untuk pengambilan tanpa pengembalian, jumlah benda berkurang pada tahap kedua.~P = n(A)/n(S); dua tahap berurutan: kalikan peluang tiap tahap.~Dua dadu berjumlah 7: 6/36 = 1/6.¦Kartu 1 sampai 10, peluang prima: 4/10 = 2/5.¦3 merah 2 biru, ambil dua tanpa pengembalian, keduanya merah: 3/5 × 2/4 = 3/10.~Lupa mengurangi total pada pengambilan kedua.~Buat diagram pohon.~“Dan berarti kali” untuk tahap berurutan.~Perhatikan ada tidaknya pengembalian.~Koin gambar dan dadu 6?~1/12`,
`Persiapan evaluasi SMP~Latihan gabungan materi utama SMP.~Memilih konsep yang tepat untuk tiap soal.~Kerjakan yang dikuasai dulu, tulis yang diketahui, lalu periksa jawaban.~Aljabar: operasi sama di kedua ruas; diskon dari harga awal; c² = a²+b².~2x+5 = 17: kurangi 5 lalu bagi 2, x = 6.¦Rp200.000 diskon 25%: potongan Rp50.000, bayar Rp150.000.¦Segitiga siku-siku 6 dan 8: sisi miring 10, luas 24.~Terburu-buru tanpa membaca pertanyaan.~Ulas topik yang paling sering salah.~“Baca, pilih, hitung, cek.”~Pahami konsep sebelum menghafal.~3² + √16 = ?~13`
].forEach(lesson('SMP Kelas 9'));
[`Eksponen~Bentuk pangkat, termasuk pangkat negatif dan pecahan.~Menyederhanakan dan menyelesaikan persamaan eksponen sederhana.~Pangkat pecahan adalah akar. Untuk persamaan, samakan basisnya.~a^(m/n) = ⁿ√(a^m); jika a^f = a^g (a > 0, a ≠ 1) maka f = g.~(2x²)³ = 8x⁶.¦8^(2/3): akar pangkat tiga 8 adalah 2, dikuadratkan 4.¦2^(x+1) = 32 = 2^5, jadi x = 4.~Lupa memangkatkan koefisien.~Ubah angka ke basis prima.~“Penyebut pangkat jadi indeks akar.”~Samakan basis dulu.~9^(1/2) × 3^(−1) = ?~1`,
`Bentuk akar~Bilangan akar yang hasilnya irasional.~Merasionalkan penyebut.~Kalikan dengan sekawan agar akar di penyebut hilang.~(a−√b)(a+√b) = a²−b~√18 + √8 − √2 = 3√2 + 2√2 − √2 = 4√2.¦(√7+√3)(√7−√3) = 4.¦2/(3−√5) dikali (3+√5)/(3+√5) menjadi (3+√5)/2.~Hanya mengalikan penyebut.~Pembilang dan penyebut dikali bentuk yang sama.~“Sekawan: tandanya dibalik.”~Nilai pecahan tidak berubah.~10/√5 = ?~2√5`,
`Logaritma~Kebalikan dari perpangkatan.~Memakai sifat logaritma.~log basis a dari b bertanya: a dipangkatkan berapa agar menjadi b?~a^c = b sama artinya dengan logₐ b = c (a > 0, a ≠ 1, b > 0); log xy = log x + log y; log x/y = log x − log y~log₂ 8 = 3 karena 2³ = 8.¦log 4 + log 25 = log 100 = 2.¦log₃ 54 − log₃ 2 = log₃ 27 = 3.~Menganggap log(x+y) = log x + log y.~Ubah dulu ke bentuk pangkat.~“Kali jadi tambah, bagi jadi kurang.”~Logaritma mencari pangkat.~log₅ 125 = ?~3`,
`Persamaan & pertidaksamaan linear~Persamaan dan pertidaksamaan berpangkat satu, termasuk nilai mutlak.~Menyelesaikan bentuk dengan nilai mutlak.~Nilai mutlak adalah jarak dari nol, sehingga tidak pernah negatif.~Untuk a > 0: |u| = a berarti u = ±a; |u| < a berarti −a < u < a.~|x−3| = 5: x = 8 atau −2.¦|2x+1| < 7: −7 < 2x+1 < 7, jadi −4 < x < 3.¦3(x−2) ≥ x+4: 2x ≥ 10, x ≥ 5.~Hanya mengambil kemungkinan positif.~Bayangkan jarak pada garis bilangan.~“Kurang dari: diapit.”~Periksa batas jawaban.~|x| ≤ 4~−4 ≤ x ≤ 4`,
`Sistem persamaan linear~Beberapa persamaan linear yang berlaku bersamaan.~Menyelesaikan sistem dua dan tiga variabel.~Kurangi banyak variabel satu per satu dengan eliminasi atau substitusi.~Jumlah persamaan bebas harus cukup untuk semua variabel.~2x+3y = 12 dan x−y = 1: x = 3, y = 2.¦x+y+z = 6, y+z = 5, z = 3: substitusi mundur memberi x = 1, y = 2.¦x+y = 5, y+z = 7, x+z = 6: jumlahkan, x+y+z = 9, jadi z = 4, x = 2, y = 3.~Salah tanda saat eliminasi.~Beri nomor setiap persamaan.~“Kurangi variabel bertahap.”~Cek di semua persamaan.~x+y = 9, x−y = 3~x = 6, y = 3`,
`Persamaan kuadrat~Persamaan ax²+bx+c = 0 dengan a ≠ 0.~Menentukan jenis akar serta jumlah dan hasil kali akar.~Diskriminan menunjukkan banyak akar real tanpa harus mencarinya.~D = b²−4ac; x1+x2 = −b/a; x1×x2 = c/a~x²−4x+4: D = 0, akar kembar 2.¦2x²−8x+6 = 0: jumlah akar 4, hasil kali 3.¦x²+x+1 = 0: D = −3, tidak punya akar real.~Salah tanda pada jumlah akar.~Tulis a, b, c lengkap dengan tandanya.~“D positif dua, nol kembar, negatif tidak real.”~Periksa D lebih dulu.~D dari x²−5x+4?~9`,
`Fungsi kuadrat~Fungsi berderajat dua dengan grafik parabola.~Mencari nilai optimum dan menyusun fungsi.~Pilih bentuk rumus sesuai informasi: puncak atau titik potong sumbu X.~y = a(x−p)²+q (puncak (p,q)); y = a(x−x1)(x−x2)~−x²+4x+1: puncak x = 2, maksimum 5.¦Memotong X di 1 dan 3 serta melalui (0,6): 6 = 3a, jadi y = 2(x−1)(x−3).¦Tinggi bola h = 20t−5t²: tertinggi saat t = 2, yaitu 20 m.~Tertukar maksimum dan minimum.~Lihat tanda a.~“a positif punya minimum.”~Optimum ada di puncak.~Nilai minimum x²−6x+11?~2`,
`Fungsi & grafik~Aturan yang memasangkan tiap masukan dengan satu keluaran.~Menentukan daerah asal.~Penyebut tidak boleh nol, dan isi akar kuadrat tidak boleh negatif.~Domain: semua x yang membuat f(x) terdefinisi.~√(x−2): domain x ≥ 2.¦1/(x−3): domain x ≠ 3.¦f(x) = |x| berbentuk huruf V, f(−4) = 4.~Memasukkan nilai yang membuat penyebut nol.~Cari dulu nilai terlarang.~“Bawah tak nol, akar tak negatif.”~Domain adalah masukan yang boleh.~Domain 1/(x+5)?~x ≠ −5`,
`Persamaan garis~Bentuk aljabar dari garis lurus.~Menyusun garis sejajar dan tegak lurus.~Cari gradien dulu, lalu gunakan satu titik.~y−y1 = m(x−x1); sejajar m1 = m2; tegak lurus m1×m2 = −1~Melalui (2,3), m = 4: y = 4x−5.¦Sejajar y = 2x+1 melalui (0,4): y = 2x+4.¦Tegak lurus y = 2x melalui (2,1): y = −x/2 + 2.~Hanya membalik gradien tanpa mengganti tanda.~Kalikan kedua gradien untuk memeriksa.~“Tegak lurus: balik dan lawan.”~Satu titik dan gradien cukup.~3x+2y = 12 memotong sumbu Y di?~(0, 6)`,
`Trigonometri dasar~Ilmu tentang hubungan sudut dan sisi segitiga.~Mengenali sin, cos, tan serta mengubah derajat ke radian.~Pada segitiga siku-siku, sisi depan dan samping ditentukan dari sudut yang dilihat.~sin = depan/miring; cos = samping/miring; tan = depan/samping; 180° = π radian~Depan 3, samping 4, miring 5: sin 3/5, cos 4/5, tan 3/4.¦60° = 60×π/180 = π/3.¦π/4 radian = 180°/4 = 45°.~Tertukar sisi depan dan samping.~Tandai sudutnya sebelum memberi nama sisi.~“sin-demi, cos-sami, tan-desa.”~Nama sisi bergantung pada sudut.~90° dalam radian?~π/2`,
`Perbandingan trigonometri~Rasio dua sisi segitiga siku-siku terhadap suatu sudut.~Mencari rasio lain dan panjang sisi.~Jika satu rasio diketahui, gambar segitiga lalu cari sisi ketiga dengan Pythagoras.~tan = sin/cos; sin²a + cos²a = 1~sin A = 5/13 (lancip): samping 12, cos A = 12/13, tan A = 5/12.¦Tangga 6 m bersudut 30° dari lantai: tinggi = 6 × 1/2 = 3 m.¦Jarak ke pohon 10 m dan sudut pandang 45° dari tanah: tinggi 10 m.~Memakai rasio yang tidak memuat sisi yang dicari.~Tulis yang diketahui dan ditanya.~“Gambar dulu, pilih rasio.”~Satu rasio cukup untuk mencari yang lain.~cos A = 3/5 (lancip). sin A?~4/5`,
`Sudut istimewa~Sudut 0°, 30°, 45°, 60°, dan 90° yang nilai trigonometrinya bisa ditulis tepat.~Menghitung tanpa kalkulator.~Nilai sin naik dari 0° ke 90°, sedangkan cos turun.~sin 0,30,45,60,90 = 0, 1/2, √2/2, √3/2, 1; cos kebalikan urutannya; tan 0,30,45,60 = 0, √3/3, 1, √3~sin 30° + cos 60° = 1/2 + 1/2 = 1.¦2 sin 45° cos 45° = 2 × 2/4 = 1.¦tan 60° × tan 30° = √3 × √3/3 = 1.~Menganggap tan 90° bernilai 1; sebenarnya tidak terdefinisi.~Hafalkan sin, lalu balik untuk cos.~“Akar 0, 1, 2, 3, 4 dibagi 2.”~Pola sin memudahkan hafalan.~cos 0° + sin 90°?~2`,
`Barisan aritmetika~Barisan dengan selisih tetap.~Mencari suku ke-n dan jumlahnya.~Selisih (b) ditambahkan berulang. Deret adalah jumlah suku-sukunya.~Un = a+(n−1)b; Sn = n/2 × (2a+(n−1)b)~3, 7, 11: U10 = 3+9×4 = 39.¦S10 = 5×(6+36) = 210.¦U3 = 10 dan U7 = 22: 4b = 12, b = 3, a = 4.~Memakai n, bukan n−1, pada suku ke-n.~Tulis a dan b dahulu.~“Loncat n−1 kali.”~Selisih tetap.~U5 dari 2, 5, 8?~14`,
`Barisan geometri~Barisan dengan rasio tetap.~Mencari suku dan jumlah deret geometri.~Setiap suku diperoleh dari suku sebelumnya dikali r.~Un = a×r^(n−1); Sn = a(r^n−1)/(r−1), r ≠ 1; tak hingga S = a/(1−r), |r| < 1~2, 6, 18: U5 = 2×3⁴ = 162.¦S5 = 2×(243−1)/2 = 242.¦8+4+2+… = 8/(1−1/2) = 16.~Memakai rumus tak hingga saat |r| ≥ 1.~Cari r dengan membagi dua suku berurutan.~“Aritmetika ditambah, geometri dikali.”~Rasio tetap.~U6 dari 1, 2, 4?~32`,
`Vektor dasar~Besaran yang punya besar dan arah.~Menjumlahkan vektor dan mencari panjangnya.~Komponen mendatar dan tegak dihitung terpisah.~|a| = √(x²+y²); AB = B − A~a = (3,4): panjangnya 5.¦(3,4) + (1,−2) = (4,2).¦A(1,2), B(4,6): AB = (3,4).~Menghitung AB sebagai A − B.~Gambar anak panah.~“Ujung dikurangi pangkal.”~Vektor punya arah.~2 × (−1,3)?~(−2, 6)`,
`Statistika~Pengolahan data tunggal dan berkelompok.~Menghitung mean data berkelompok dan variansi.~Untuk kelompok, gunakan titik tengah kelas. Variansi mengukur seberapa jauh data menyebar.~Mean = Σ(f×x)/Σf; variansi = Σ(x−mean)²/n; simpangan baku = √variansi~Kelas 1–5 (f=2) dan 6–10 (f=3): titik tengah 3 dan 8, mean 30/5 = 6.¦Data 2,4,6: mean 4, variansi (4+0+4)/3 = 8/3.¦Data 5,5,5: variansi 0 karena tidak menyebar.~Lupa mengkuadratkan selisih.~Buat tabel bantu.~“Selisih, kuadrat, rata-rata.”~Makin besar variansi makin menyebar.~Variansi data 1 dan 3?~1`,
`Peluang~Ukuran kemungkinan kejadian.~Menghitung peluang gabungan dan kejadian saling bebas.~Kata “atau” berarti gabungan; jangan hitung irisan dua kali.~P(A∪B) = P(A)+P(B)−P(A∩B); saling bebas: P(A∩B) = P(A)×P(B)~Dadu genap atau lebih dari 4: {2,4,5,6}, peluang 2/3.¦Kartu remi 52, king atau hati: (4+13−1)/52 = 4/13.¦Dua lemparan koin keduanya gambar: 1/2 × 1/2 = 1/4.~Menjumlahkan tanpa mengurangi irisan.~Daftar anggota kejadian.~“Atau tambah, kurangi yang dobel.”~Cek apakah kejadian saling mempengaruhi.~Dadu kurang dari 3 atau lebih dari 5?~1/2`,
`Komposisi & invers~Komposisi menjalankan dua fungsi berurutan; invers membalik fungsi.~Menghitung komposisi dan mencari invers.~(f∘g)(x) berarti g dikerjakan dulu, lalu f.~(f∘g)(x) = f(g(x)); invers: tulis y = f(x), nyatakan x dalam y~f = 2x+1, g = x²: (f∘g)(3) = f(9) = 19, sedangkan (g∘f)(3) = 49.¦Invers 2x+1 adalah (x−1)/2.¦Invers (x+3)/(x−2) adalah (2x+3)/(x−1), x ≠ 1.~Mengira f∘g sama dengan g∘f.~Kerjakan dari fungsi paling dalam.~“Dalam dulu, baru luar.”~Urutan komposisi penting.~Invers 3x−6?~(x+6)/3`
].forEach(lesson('SMA Kelas 10'));
[`Komposisi fungsi~Menggabungkan fungsi sehingga keluaran satu fungsi menjadi masukan fungsi berikutnya.~Menghitung komposisi dan mencari fungsi yang belum diketahui.~Kerjakan dari fungsi paling dalam ke luar.~(f∘g)(x) = f(g(x))~f = x−3, g = 2x: f∘g = 2x−3, sedangkan g∘f = 2x−6.¦f(g(x)) = 2x+5 dan g = x+1: 2x+5 = 2(x+1)+3, jadi f(x) = 2x+3.¦h = x+1, g = x², f = 3x: f(g(h(1))) = f(g(2)) = f(4) = 12.~Membalik urutan fungsi.~Tulis tanda kurung lengkap.~“Dari dalam ke luar.”~Komposisi umumnya tidak komutatif.~f = x², g = x+2. (f∘g)(1)?~9`,
`Fungsi invers~Fungsi yang membalikkan proses fungsi asal.~Mencari invers beserta syaratnya.~Invers ada bila tiap keluaran berasal dari tepat satu masukan. Terkadang domain perlu dibatasi.~Jika y = f(x), maka x = f⁻¹(y)~5x+2 inversnya (x−2)/5.¦x² dengan x ≥ 0 inversnya √x.¦(2x+1)/(x−3) inversnya (3x+1)/(x−2), x ≠ 2.~Mengira f⁻¹ sama dengan 1/f.~Cek f(f⁻¹(x)) = x.~“Balik langkahnya.”~Perhatikan domain.~Invers x/4 + 1?~4x−4`,
`Matriks~Susunan bilangan dalam baris dan kolom.~Mengenali ordo, kesamaan, dan transpose. Di sini titik koma memisahkan baris.~Ordo ditulis baris × kolom. Transpose menukar baris menjadi kolom.~Dua matriks sama bila ordonya sama dan elemen seletaknya sama.~[1 2 3; 4 5 6] berordo 2×3.¦[x 2] = [5 2], maka x = 5.¦Transpose [1 2; 3 4] adalah [1 3; 2 4].~Menulis ordo sebagai kolom × baris.~Hitung baris dulu.~“Ba-Ko: baris lalu kolom.”~Posisi elemen penting.~Ordo matriks 3 baris 1 kolom?~3×1`,
`Operasi matriks~Penjumlahan, perkalian skalar, dan perkalian antarmatriks.~Menghitung operasi matriks.~Perkalian matriks: baris matriks pertama dikali kolom matriks kedua lalu dijumlahkan.~A(m×n) × B(n×p) menghasilkan ordo m×p.~[1 2; 3 4] + [5 6; 7 8] = [6 8; 10 12].¦3 × [1 −2] = [3 −6].¦[1 2; 3 4] × [2 0; 1 3] = [4 6; 10 12].~Mengalikan elemen seletak pada perkalian matriks.~Cek kolom A sama dengan baris B.~“Baris kali kolom.”~AB belum tentu sama dengan BA.~[1 2] × [3; 4]?~11`,
`Determinan & invers matriks~Determinan adalah nilai dari matriks persegi yang menentukan ada tidaknya invers.~Menghitung determinan dan invers 2×2.~Untuk [a b; c d], tukar a dengan d, ubah tanda b dan c, lalu bagi determinan.~det = ad−bc; invers = 1/det × [d −b; −c a], det ≠ 0~[3 1; 5 2] berdeterminan 1, inversnya [2 −1; −5 3].¦[4 2; 2 3] berdeterminan 12−4 = 8.¦[2 4; 1 2] berdeterminan 0, jadi tidak punya invers.~Lupa membagi dengan determinan.~Kalikan matriks dengan inversnya untuk memeriksa.~“Tukar, negatifkan, bagi.”~Determinan nol berarti singular.~det [5 2; 3 4]?~14`,
`Trigonometri lanjutan~Trigonometri untuk semua sudut dan segitiga sembarang.~Memakai kuadran, aturan sinus, dan aturan kosinus.~Tanda nilai bergantung kuadran. Untuk segitiga tanpa sudut siku-siku, pakai aturan sinus atau kosinus.~a/sin A = b/sin B; a² = b²+c²−2bc cos A; luas = 1/2 ab sin C~sin 150° = 1/2 dan cos 120° = −1/2.¦A = 30°, B = 45°, a = 6: b = 6√2.¦b = 5, c = 8, A = 60°: a² = 25+64−40 = 49, a = 7.~Salah tanda di kuadran II–IV.~Gambar lingkaran satuan.~“Semua, Sin, Tan, Cos” untuk yang positif di kuadran I–IV.~Sisi dan sudut harus berhadapan pada aturan sinus.~Luas: a = 4, b = 6, C = 30°?~6`,
`Identitas trigonometri~Persamaan trigonometri yang benar untuk semua sudut yang terdefinisi.~Menyederhanakan dan menghitung dengan identitas.~Ubah bentuk yang rumit ke sin dan cos, lalu pakai identitas.~sin²x+cos²x = 1; sin 2x = 2 sin x cos x; sin(a+b) = sin a cos b + cos a sin b~(1−cos²x)/sin x = sin x.¦sin 75° = sin(45°+30°) = (√6+√2)/4.¦sin a = 3/5 (lancip): sin 2a = 2×3/5×4/5 = 24/25.~Menganggap sin(a+b) = sin a + sin b.~Kerjakan satu ruas saja saat membuktikan.~“Sin²+cos² selalu satu.”~Identitas berlaku umum.~1 + tan²x = ?~sec²x`,
`Persamaan trigonometri~Persamaan yang variabelnya berada dalam fungsi trigonometri.~Mencari semua sudut pada suatu interval.~Cari sudut acuan, lalu lihat kuadran yang tandanya sesuai.~sin: x = a+k·360° atau 180°−a+k·360°; cos: x = ±a+k·360°; tan: x = a+k·180°~Untuk 0° ≤ x ≤ 360°: sin x = 1/2, x = 30° atau 150°.¦cos x = −1/2: x = 120° atau 240°.¦tan x = 1: x = 45° atau 225°.~Hanya menulis satu jawaban.~Cek interval yang diminta.~“Sin berpelurus, cos plus-minus, tan tiap 180.”~Solusi berulang secara periodik.~sin x = 1 pada interval itu?~90°`,
`Persamaan lingkaran~Persamaan semua titik berjarak r dari pusat.~Menentukan pusat, jari-jari, dan garis singgung.~Bentuk umum diubah dengan melengkapkan kuadrat.~(x−a)²+(y−b)² = r²; garis singgung di (p,q) pada x²+y² = r²: px+qy = r²~Pusat (2,−3), r = 5: (x−2)²+(y+3)² = 25.¦x²+y²−4x+6y−12 = 0: (x−2)²+(y+3)² = 25.¦Singgung x²+y² = 25 di (3,4): 3x+4y = 25.~Salah tanda koordinat pusat.~Pusat berlawanan tanda dengan isi kurung.~“Kurung dibalik, kanan diakar.”~r² bukan r.~Pusat dan r dari (x+1)²+(y−4)² = 9?~(−1,4) dan 3`,
`Limit~Nilai yang didekati fungsi saat x mendekati suatu angka.~Menghitung limit aljabar.~Coba substitusi dulu. Jika hasilnya 0/0, faktorkan atau kalikan sekawan.~lim x→a f(x); bentuk 0/0 perlu disederhanakan.~lim x→2 (3x+1) = 7.¦lim x→2 (x²−4)/(x−2) = lim (x+2) = 4.¦lim x→∞ (2x²+1)/(x²−x) = 2, dari koefisien pangkat tertinggi.~Menyimpulkan 0/0 sama dengan 0.~Lihat bentuknya setelah substitusi.~“Coba, faktorkan, coba lagi.”~Limit membahas pendekatan, bukan hanya nilai di titik.~lim x→3 (x²−9)/(x−3)?~6`,
`Turunan aljabar~Turunan menyatakan laju perubahan fungsi.~Menurunkan fungsi pangkat, hasil kali, dan komposisi.~Pangkat turun menjadi pengali, lalu pangkatnya dikurangi satu. Untuk fungsi dalam kurung, kalikan turunan isinya.~(x^n)′ = n x^(n−1); (uv)′ = u′v+uv′; (f(g(x)))′ = f′(g(x)) g′(x)~4x⁵−2x+7 turunannya 20x⁴−2.¦(2x+1)³ turunannya 3(2x+1)²×2 = 6(2x+1)².¦x²(x+1) turunannya 2x(x+1)+x² = 3x²+2x.~Lupa turunan isi kurung.~Turunan konstanta selalu 0.~“Kali pangkat, pangkat turun satu.”~Kenali bentuk sebelum memilih aturan.~Turunan 5x²?~10x`,
`Aplikasi turunan~Pemakaian turunan untuk gradien, naik turunnya fungsi, dan nilai optimum.~Mencari garis singgung dan nilai maksimum.~Turunan bernilai positif berarti naik, negatif berarti turun, nol berarti titik stasioner.~m = f′(a); stasioner: f′(x) = 0~Singgung y = x² di x = 3: m = 6, garisnya y = 6x−9.¦f = x²−4x naik saat 2x−4 > 0, yaitu x > 2.¦Persegi panjang berkeliling 20: L = x(10−x), maksimum saat x = 5, L = 25.~Tidak memeriksa jenis titik stasioner.~Cek tanda turunan di kiri dan kanan.~“Puncak dan lembah: turunan nol.”~Buat model sebelum menurunkan.~x stasioner dari x²−8x?~4`,
`Integral dasar~Kebalikan dari turunan.~Menghitung integral tak tentu dan tentu sederhana.~Pangkat ditambah satu lalu dibagi pangkat baru. Integral tak tentu memakai konstanta C.~∫x^n dx = x^(n+1)/(n+1) + C, n ≠ −1~∫(6x²−4x+1) dx = 2x³−2x²+x+C.¦f′ = 2x dan f(1) = 4: f = x²+3.¦∫ dari 0 ke 2 dari 3x² dx = 2³−0 = 8.~Lupa menulis C.~Turunkan hasilnya untuk memeriksa.~“Naikkan pangkat, lalu bagi.”~Integral tentu menghasilkan bilangan.~∫4x³ dx?~x⁴ + C`,
`Statistika lanjutan~Ukuran pemusatan data berkelompok.~Menghitung mean, median, dan modus data kelompok.~Contoh data: kelas 1–10 (f=4), 11–20 (f=10), 21–30 (f=6).~Median = Tb + ((n/2−F)/f)×p; modus = Tb + (d1/(d1+d2))×p (Tb tepi bawah, p panjang kelas, F frekuensi kumulatif sebelumnya, d1 dan d2 selisih frekuensi)~Mean: (4×5,5 + 10×15,5 + 6×25,5)/20 = 16,5.¦Median: 10,5 + (10−4)/10×10 = 16,5.¦Modus: 10,5 + 6/(6+4)×10 = 16,5.~Memakai batas bawah, bukan tepi bawah.~Buat kolom frekuensi kumulatif.~“Tepi bawah dikurangi 0,5 untuk data bulat.”~Tentukan kelasnya dulu.~Titik tengah kelas 31–40?~35,5`,
`Peluang~Kemungkinan kejadian, termasuk yang dihitung dengan kombinasi dan yang bersyarat.~Memakai kombinasi dan peluang bersyarat.~Kombinasi dipakai bila urutan tidak penting; permutasi bila penting.~nCr = n!/(r!(n−r)!); nPr = n!/(n−r)!; P(A|B) = P(A∩B)/P(B)~Memilih 2 dari 5 orang: 10 cara; sebagai ketua dan wakil: 20 cara.¦4 merah 3 biru, ambil 2: peluang keduanya merah 6/21 = 2/7.¦Dadu diketahui genap, peluang lebih dari 3 adalah 2/3.~Tertukar kombinasi dan permutasi.~Tanyakan: ditukar urutannya, apakah berbeda?~“Penting urut: permutasi.”~Syarat memperkecil ruang sampel.~6C2?~15`,
`Distribusi peluang~Daftar nilai variabel acak beserta peluangnya.~Menghitung nilai harapan dan peluang binomial.~Jumlah semua peluang harus 1. Binomial dipakai untuk percobaan berulang dengan dua hasil dan saling bebas.~E(X) = Σx·P(x); P(X=k) = nCk p^k (1−p)^(n−k); mean binomial = np~Dua koin, X banyak gambar: peluang 0,1,2 adalah 1/4, 1/2, 1/4 dan E(X) = 1.¦Empat koin, tepat 2 gambar: 6/16 = 3/8.¦Nilai harapan satu dadu: 21/6 = 3,5.~Mengira nilai harapan harus salah satu hasil.~Cek total peluang.~“Harapan: nilai kali peluang, jumlahkan.”~Harapan adalah rata-rata jangka panjang.~Mean binomial n = 10, p = 0,3?~3`,
`Program linear~Cara mencari nilai optimum dengan batasan berupa pertidaksamaan linear.~Membuat model dan menentukan optimum.~Gambar daerah penyelesaian, cari titik pojoknya, lalu uji pada fungsi tujuan.~Fungsi tujuan z = ax+by dengan kendala linear; pada daerah tertutup, optimum ada di titik pojok.~Maksimum 3x+2y, x+y ≤ 4, x ≤ 3, x,y ≥ 0: pojok (3,1) memberi 11.¦Titik potong 2x+y = 8 dan x+2y = 10 adalah (2,4).¦Titik (1,1) memenuhi 2x+y ≤ 8 karena 3 ≤ 8.~Lupa syarat x, y tidak negatif.~Uji titik (0,0) untuk arah arsiran.~“Model, gambar, pojok, uji.”~Periksa semua titik pojok.~z = x+y di (2,4)?~6`,
`Barisan & deret lanjutan~Sisipan, suku tengah, hubungan suku dan jumlah, serta penerapan deret.~Menyelesaikan soal deret yang lebih beragam.~Suku ke-n dapat diperoleh dari selisih dua jumlah berurutan.~Un = Sn − S(n−1); pantulan bola dari tinggi h: lintasan = h(1+r)/(1−r), 0 < r < 1~Sisipkan 3 bilangan antara 2 dan 18: beda 4, menjadi 2, 6, 10, 14, 18.¦Sn = n²+2n: Un = 2n+1, U5 = 11.¦Bola dari 10 m dengan r = 1/2: total lintasan 30 m.~Menghitung pantulan hanya saat turun.~Gambar lintasan naik dan turun.~“Suku = jumlah sekarang − sebelumnya.”~Pahami arti tiap suku.~Sn = 2n². U3?~10`
].forEach(lesson('SMA Kelas 11'));
[`Limit lanjutan~Limit fungsi trigonometri dan limit di tak hingga yang berbentuk akar.~Menghitung limit bentuk khusus.~Ubah soal agar cocok dengan bentuk dasar, atau kalikan sekawan untuk bentuk akar.~lim x→0 sin ax/bx = a/b; lim x→0 tan ax/bx = a/b (x dalam radian)~lim x→0 sin 3x/2x = 3/2.¦lim x→∞ (√(x²+4x) − x): kalikan sekawan, hasilnya 2.¦lim x→0 (1−cos x)/x² = 1/2.~Memakai derajat pada limit trigonometri.~Cari bentuk sin u/u.~“Sinus kecil hampir sama sudutnya.”~Samakan isi sin dengan penyebut.~lim x→0 sin 5x/x?~5`,
`Kekontinuan~Fungsi kontinu di suatu titik bila grafiknya tidak terputus di sana.~Memeriksa kekontinuan fungsi.~Periksa tiga hal: nilai fungsi ada, limit ada, dan keduanya sama.~lim x→a f(x) = f(a)~(x²−1)/(x−1) tidak kontinu di x = 1 karena tidak terdefinisi.¦f = 2x+1 untuk x di bawah 2 dan x+k mulai 2: 5 = 2+k, jadi k = 3.¦Fungsi polinom kontinu di semua bilangan real.~Hanya memeriksa limit dari satu sisi.~Bandingkan limit kiri dan kanan.~“Ada, ada, sama.”~Tiga syarat harus terpenuhi.~1/(x−4) tidak kontinu di x = ?~4`,
`Turunan aljabar~Laju perubahan fungsi aljabar, termasuk pembagian dan turunan kedua.~Memakai aturan hasil bagi dan rantai.~Turunan kedua adalah turunan dari turunan pertama.~(u/v)′ = (u′v − uv′)/v²~(x+1)/(x−1) turunannya −2/(x−1)².¦√(x²+1) turunannya x/√(x²+1).¦x⁴: turunan pertama 4x³, turunan kedua 12x².~Membalik urutan pada pembilang hasil bagi.~Tulis u, v, u′, v′ dulu.~“Turunan atas kali bawah dulu.”~Penyebut dikuadratkan.~Turunan 1/x?~−1/x²`,
`Turunan trigonometri~Turunan fungsi sin, cos, dan tan.~Menurunkan fungsi trigonometri majemuk.~Gabungkan turunan dasar dengan aturan rantai dan hasil kali.~(sin x)′ = cos x; (cos x)′ = −sin x; (tan x)′ = sec²x~sin 3x turunannya 3 cos 3x.¦x² cos x turunannya 2x cos x − x² sin x.¦sin²x turunannya 2 sin x cos x = sin 2x.~Lupa tanda minus pada turunan cos.~Kerjakan dari fungsi terluar.~“Fungsi berawalan co turunannya negatif.”~Jangan lupa turunan isinya.~Turunan 4 cos x?~−4 sin x`,
`Aplikasi turunan~Turunan dalam gerak, laju berkaitan, dan garis singgung.~Menafsirkan turunan pada soal nyata.~Turunan posisi adalah kecepatan; turunan kecepatan adalah percepatan.~v = s′(t); a = v′(t)~s = t³−3t² saat t = 3: v = 9, a = 12.¦Jari-jari lingkaran bertambah 2 cm/s, saat r = 5 luas bertambah 20π cm²/s.¦Garis singgung y = sin x di x = 0 adalah y = x.~Memasukkan nilai sebelum menurunkan.~Tulis satuan.~“Posisi, cepat, percepat.”~Turunkan dulu, baru substitusi.~s = 5t². Kecepatan saat t = 2?~20`,
`Maksimum & minimum~Nilai terbesar dan terkecil suatu fungsi.~Menentukan nilai optimum pada interval dan soal cerita.~Bandingkan nilai di titik stasioner dan di ujung interval.~f′(x) = 0; f″ negatif berarti maksimum, positif berarti minimum~x³−3x: maksimum lokal 2 di x = −1, minimum lokal −2 di x = 1.¦Pada interval 0 sampai 3: maksimum 18, minimum −2.¦Kotak dari karton 12×12, potongan sisi x: V = x(12−2x)², maksimum 128 saat x = 2.~Melupakan ujung interval.~Buat tabel nilai kandidat.~“Stasioner dan ujung.”~Cek jawaban masuk akal.~Maksimum −x²+6x?~9`,
`Integral tak tentu~Kumpulan semua antiturunan suatu fungsi.~Mengintegralkan fungsi trigonometri dan memakai substitusi.~Substitusi dipakai bila ada fungsi dan turunannya sekaligus.~∫cos ax dx = sin ax/a + C; ∫sin ax dx = −cos ax/a + C~∫cos 2x dx = 1/2 sin 2x + C.¦∫2x(x²+1)³ dx: misalkan u = x²+1, hasilnya (x²+1)⁴/4 + C.¦∫1/x² dx = −1/x + C.~Tidak mengembalikan u ke x.~Turunkan jawaban untuk memeriksa.~“Cari isi dan turunannya.”~Selalu tulis C.~∫sin x dx?~−cos x + C`,
`Integral tentu~Integral dengan batas bawah dan atas.~Menghitung dan memakai sifat integral tentu.~Hitung antiturunan di batas atas lalu kurangi nilainya di batas bawah.~∫ dari a ke b f(x) dx = F(b) − F(a)~∫ dari 1 ke 3 dari 2x dx = 9−1 = 8.¦∫ dari 0 ke π dari sin x dx = 2.¦∫ dari −2 ke 2 dari x³ dx = 0 karena fungsi ganjil.~Membalik urutan batas.~Gunakan kurung saat substitusi batas.~“Atas kurang bawah.”~Tidak perlu C.~∫ dari 0 ke 1 dari 3x² dx?~1`,
`Aplikasi integral~Integral untuk menjumlahkan perubahan.~Mencari jarak, biaya total, dan nilai rata-rata.~Jika laju diketahui, integralnya memberi total perubahan.~rata-rata = 1/(b−a) × ∫ dari a ke b f(x) dx~v = 2t+3 selama t = 0 sampai 4: jarak 28.¦Biaya marjinal 4x+10 dan biaya tetap 50: C(5) = 150.¦Rata-rata x² pada 0 sampai 3 adalah 9/3 = 3.~Melupakan nilai awal.~Tentukan apa yang diwakili hasilnya.~“Laju diintegralkan jadi total.”~Untuk jarak, kecepatan negatif diambil mutlaknya.~v = 4 selama 0 sampai 5. Jarak?~20`,
`Luas daerah~Luas yang dibatasi kurva dan garis.~Menghitung luas di bawah dan di antara kurva.~Cari titik potong sebagai batas, lalu kurangkan kurva atas dengan kurva bawah.~L = ∫ dari a ke b (atas − bawah) dx~Di bawah y = x² dari 0 sampai 3: 9.¦Antara y = x dan y = x²: batas 0 dan 1, luas 1/6.¦y = −x dari 0 sampai 2: luasnya 2, diambil nilai positif.~Membiarkan luas bernilai negatif.~Sketsa dulu.~“Atas kurang bawah.”~Titik potong menentukan batas.~Luas di bawah y = 2x dari 0 sampai 3?~9`,
`Volume benda putar~Volume bangun hasil memutar daerah terhadap sumbu.~Memakai metode cakram dan cincin.~Setiap irisan tipis berbentuk lingkaran atau cincin, lalu dijumlahkan dengan integral.~V = π∫y² dx; cincin V = π∫(R² − r²) dx~y = x dari 0 sampai 3 diputar pada sumbu X: 9π.¦y = √x dari 0 sampai 4: 8π.¦Daerah antara y = x dan y = x²: π(1/3−1/5) = 2π/15.~Menulis (R−r)² untuk cincin.~Tandai jari-jari luar dan dalam.~“Kuadratkan dulu, baru kurangi.”~Jangan lupa π.~y = 2 dari 0 sampai 3 diputar. Volume?~12π`,
`Vektor lanjutan~Vektor di ruang tiga dimensi beserta hasil kali titik.~Mencari sudut, tegak lurus, dan proyeksi.~Hasil kali titik mengubah dua vektor menjadi satu bilangan yang berkaitan dengan sudutnya.~a·b = x1x2+y1y2+z1z2 = |a||b| cos θ; proyeksi skalar a pada b = a·b/|b|~(1,2,2)·(2,0,1) = 4, sehingga cos θ = 4/(3√5).¦(2,1,−1) tegak lurus (1,k,4): 2+k−4 = 0, k = 2.¦Proyeksi (3,4) pada (1,0) panjangnya 3.~Mengira hasil kali titik berupa vektor.~Hitung komponen satu per satu.~“Titik nol berarti tegak lurus.”~Untuk vektor bukan nol.~(1,2,3)·(4,5,6)?~32`,
`Geometri ruang~Kajian titik, garis, dan bidang dalam ruang.~Menentukan kedudukan garis pada kubus ABCD.EFGH.~Dua garis bisa berpotongan, sejajar, atau bersilangan (tidak sebidang). ABCD alas dan EFGH tutup.~Bersilangan: tidak berpotongan dan tidak sejajar.~AB sejajar CD.¦AB tegak lurus AD karena bertemu membentuk 90°.¦AB dan CG bersilangan.~Menilai hanya dari gambar datar.~Cari bidang yang memuat kedua garis.~“Tak sebidang berarti bersilangan.”~Gambar kubus berlabel.~Kedudukan AE dan BF?~Sejajar`,
`Jarak titik, garis, bidang~Jarak adalah panjang ruas tegak lurus terpendek.~Menghitung jarak pada kubus.~Temukan segitiga siku-siku yang memuat jarak yang dicari. Contoh memakai kubus ABCD.EFGH dengan rusuk 6.~Diagonal sisi a√2; diagonal ruang a√3~Jarak A ke G: 6√3.¦Jarak A ke bidang BDHF: setengah AC, yaitu 3√2.¦Jarak A ke garis CG: AC = 6√2.~Mengambil ruas yang tidak tegak lurus.~Tarik garis bantu.~“Terpendek pasti tegak lurus.”~Pakai Pythagoras.~Jarak A ke bidang EFGH?~6`,
`Dimensi tiga~Pengukuran sudut pada bangun ruang.~Mencari sudut antara garis dan bidang.~Sudut garis dengan bidang adalah sudut antara garis itu dan proyeksinya pada bidang.~Gunakan sin, cos, atau tan pada segitiga bantu.~Pada kubus ABCD.EFGH, sudut AG dengan alas: tan θ = 1/√2.¦Sudut AH dengan alas: 45°.¦Sudut AC dengan AH: 60°, karena ACH sama sisi.~Salah menentukan proyeksi.~Jatuhkan titik ujung tegak lurus ke bidang.~“Proyeksikan dulu.”~Sudut dicari lewat segitiga.~Sudut AB dengan BF?~90°`,
`Statistika & distribusi~Pola penyebaran data, termasuk distribusi normal.~Menghitung nilai z dan membandingkan data.~Nilai z menunjukkan berapa simpangan baku suatu data dari rata-rata.~z = (x−μ)/σ; pada distribusi normal sekitar 68%, 95%, 99,7% data berada dalam 1, 2, 3σ.~μ = 70, σ = 10, x = 85: z = 1,5.¦Pada data normal itu, nilai 60–80 mencakup sekitar 68%.¦Nilai 80 (μ 70, σ 5) z = 2, lebih unggul daripada 85 (μ 75, σ 10) z = 1.~Memakai aturan 68% untuk data yang tidak normal.~Gambar kurva lonceng.~“Selisih dibagi simpangan.”~z negatif berarti di bawah rata-rata.~x = 50, μ = 60, σ = 5. z?~−2`,
`Peluang majemuk~Peluang gabungan beberapa kejadian.~Membedakan saling lepas, saling bebas, dan bersyarat.~Saling lepas tidak bisa terjadi bersamaan; saling bebas tidak saling mempengaruhi.~Lepas: P(A∪B) = P(A)+P(B); bebas: P(A∩B) = P(A)P(B); umum: P(A∩B) = P(A)P(B|A)~Minimal satu angka 6 dari dua dadu: 1−25/36 = 11/36.¦Jumlah dadu 2 atau 12: 2/36 = 1/18.¦Dua As tanpa pengembalian: 4/52 × 3/51 = 1/221.~Menyamakan saling lepas dengan saling bebas.~Untuk “minimal satu”, pakai komplemen.~“Atau tambah, dan kali.”~Cek syarat rumus.~Bebas, P(A) = 0,5 dan P(B) = 0,4. P(A∪B)?~0,7`,
`Kombinatorika~Cabang matematika untuk menghitung banyak cara.~Memakai aturan perkalian.~Bagi proses menjadi tahap, hitung pilihan tiap tahap, lalu kalikan.~Banyak cara = n1 × n2 × … (tahap berurutan)~3 baju dan 4 celana: 12 pasangan.¦Bilangan 3 angka dari 1–5 tanpa berulang: 5×4×3 = 60.¦Yang genap: 2 pilihan akhir × 4 × 3 = 24.~Lupa mengurangi pilihan saat tak boleh berulang.~Isi tempat yang bersyarat lebih dulu.~“Tahap demi tahap, dikali.”~Baca apakah boleh berulang.~Bilangan 3 angka dari 1–5, boleh berulang?~125`,
`Permutasi~Susunan yang memperhatikan urutan.~Menghitung permutasi biasa, berunsur sama, dan melingkar.~Menukar posisi menghasilkan susunan baru.~nPr = n!/(n−r)!; unsur sama n!/(a! b!); melingkar (n−1)!~Ketua dan wakil dari 6 orang: 30 cara.¦Susunan huruf MAMA: 4!/(2!2!) = 6.¦5 orang duduk melingkar: 4! = 24.~Menghitung susunan kembar berkali-kali.~Periksa adakah huruf sama.~“Urutan penting.”~Melingkar: satu orang dijadikan patokan.~4 buku berbeda dijajarkan?~24`,
`Kombinasi~Pemilihan tanpa memperhatikan urutan.~Menghitung banyak kelompok.~Kelompok yang sama anggotanya dihitung sekali.~nCr = n!/(r!(n−r)!)~Memilih 3 dari 8: 56.¦2 dari 5 putra dan 2 dari 4 putri: 10×6 = 60.¦Salaman 10 orang: 10C2 = 45.~Memakai permutasi untuk memilih tim.~nCr sama dengan nC(n−r).~“Kombinasi: kumpulan.”~Urutan diabaikan.~7C5?~21`,
`Persiapan ujian akhir~Latihan gabungan materi SMA.~Mengenali jenis soal dan memilih konsep.~Kerjakan yang mudah dulu, atur waktu, lalu periksa.~Ulas limit, turunan, integral, peluang, dan trigonometri.~lim x→1 (x²−1)/(x−1) = 2.¦∫ dari 0 ke 2 dari x dx = 2.¦Maksimum x(6−x) = 9 saat x = 3.~Terlalu lama di satu soal.~Tandai soal sulit dan kembali nanti.~“Mudah dulu, sulit kemudian.”~Latihan rutin lebih baik daripada semalam.~Turunan x³ di x = 2?~12`,
`Penalaran matematika~Menyelesaikan masalah dengan logika dan pola.~Memilih strategi untuk soal tak rutin.~Coba kasus kecil, cari pola, lalu buktikan.~Deret 1 sampai n = n(n+1)/2; prinsip sarang merpati: benda lebih banyak dari kotak membuat ada kotak berisi minimal dua.~1+2+…+100 = 5.050.¦x + 1/x = 3: kuadratkan, x² + 1/x² = 7.¦Dari 13 orang, pasti ada dua yang lahir di bulan sama.~Menganggap contoh sebagai bukti.~Tanyakan kemungkinan terburuk.~“Kecil, pola, bukti.”~Jelaskan alasan tiap langkah.~Kaos kaki 3 warna. Minimal ambil berapa agar pasti sepasang?~4`
].forEach(lesson('SMA Kelas 12'));
function english(level){return row=>{const[n,a,b,c,d,e,f,g,h,i,q,j]=row.split('~');MAT[level+'|'+n]=`<h3>Pengertian</h3><p>${a}</p><h3>Tujuan</h3><p>${b}</p><h3>Fungsi & penjelasan</h3><p>${c}</p><h3>Pola</h3><p>${esc(d)}</p><h3>Contoh & terjemahan</h3><ol>${e.split('¦').map(x=>`<li>${esc(x)}</li>`).join('')}</ol><h3>Bedanya dengan materi mirip</h3><p>${f}</p><h3>Kesalahan umum</h3><p>${g}</p><h3>Tips mengingat</h3><p>${h}</p><h3>Ringkasan</h3><p>${i}</p><h3>Latihan</h3><details><summary>${esc(q)}</summary>${esc(j)}</details>`}}
[`Alphabet~Alfabet bahasa Inggris terdiri dari 26 huruf, A sampai Z.~Menyebut huruf dan mengeja nama.~Dipakai untuk mengeja nama, alamat, dan email. Ada 5 huruf vokal: A, E, I, O, U; sisanya konsonan.~A (ei), B (bi), C (si), D (di), E (i), F (ef), G (ji), H (eich), I (ai), J (jei), K (kei), L (el), M (em), N (en), O (ou), P (pi), Q (kyu), R (ar), S (es), T (ti), U (yu), V (vi), W (dabel-yu), X (eks), Y (wai), Z (zi atau zed)~How do you spell your name? = Bagaimana mengeja namamu?¦It is S-A-R-A. = Ejaannya S-A-R-A.¦The first letter is B. = Huruf pertamanya B.~Nama huruf (A = “ei”) berbeda dari bunyinya dalam kata (cat berbunyi “ket”).~Tertukar E (i) dengan I (ai), serta G (ji) dengan J (jei).~Nyanyikan urutannya pelan-pelan.~26 huruf, 5 vokal.~Huruf apa yang dibaca “ai”?~I`,
`Pronunciation~Pronunciation adalah cara mengucapkan kata.~Mengenali bunyi yang berbeda dari bahasa Indonesia.~Ejaan bahasa Inggris tidak selalu sama dengan bunyinya, jadi dengarkan dan tirukan.~th: lidah menyentuh gigi (think); vokal panjang dan pendek (sheep, ship); huruf diam (k pada know)~Thank you. = Terima kasih.¦I see a ship, not a sheep. = Saya melihat kapal, bukan domba.¦I know him. = Saya mengenalnya.~Bahasa Indonesia umumnya dibaca sesuai tulisan; bahasa Inggris sering tidak.~Membaca k pada know, atau mengucapkan th seperti t biasa.~Catat bunyi setiap kosakata baru.~Dengar, tirukan, ulangi.~Huruf mana yang diam pada “write”?~w (dan e di akhir)`,
`Numbers~Angka untuk menyatakan jumlah (cardinal) dan urutan (ordinal).~Menyebut angka, umur, harga, dan urutan.~Cardinal menjawab “berapa”; ordinal menjawab “ke berapa”.~1–12: one sampai twelve; 13–19 berakhiran -teen; puluhan berakhiran -ty; urutan: first, second, third, fourth~I am nineteen years old. = Umurku 19 tahun.¦There are forty students. = Ada 40 siswa.¦This is my first day. = Ini hari pertamaku.~Thirteen (13, tekanan di akhir) berbeda dari thirty (30, tekanan di awal).~Menulis fourty; yang benar forty.~“Teen belasan, ty puluhan.”~Cardinal untuk jumlah, ordinal untuk urutan.~Tulis 25 dalam bahasa Inggris.~twenty-five`,
`Colors~Kata untuk menyebut warna.~Menyebut dan menjelaskan warna benda.~Warna adalah kata sifat, diletakkan sebelum benda atau setelah to be.~warna + benda, atau benda + is/are + warna~I have a pink bag. = Aku punya tas merah muda.¦The sky is blue. = Langit berwarna biru.¦These flowers are purple. = Bunga-bunga ini ungu.~Bahasa Indonesia: “tas merah”; Inggris: “red bag”, warnanya di depan.~Menulis bag red.~Pasangkan warna dengan benda favoritmu.~Warna sebelum benda.~“Bunga kuning” dalam bahasa Inggris?~yellow flower`,
`Days & Months~Nama hari dan bulan.~Menyebut jadwal dan tanggal.~Nama hari dan bulan selalu diawali huruf kapital.~on + hari atau tanggal; in + bulan~Today is Monday. = Hari ini Senin.¦I study on Friday. = Aku belajar pada hari Jumat.¦My birthday is in May. = Ulang tahunku di bulan Mei.~on May 5 (ada tanggal), tetapi in May (hanya bulan).~Menulis monday dengan huruf kecil.~“On untuk hari, in untuk bulan.”~Senin–Minggu: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.~Isi: ___ Sunday~on`,
`Greetings~Ungkapan untuk menyapa dan berpamitan.~Menyapa sesuai waktu dan situasi.~Pakai sapaan formal untuk guru atau orang baru, santai untuk teman.~Good morning / afternoon / evening; Hello; Hi; Goodbye~Good morning, Ma’am. = Selamat pagi, Bu.¦How are you? I’m fine, thank you. = Apa kabar? Aku baik, terima kasih.¦See you tomorrow. = Sampai jumpa besok.~Good evening untuk menyapa di malam hari; good night untuk berpamitan atau mau tidur.~Menyapa dengan good night saat baru datang.~“Night untuk pamit.”~Sesuaikan waktu dan keakraban.~Sapaan pagi?~Good morning`,
`Self Introduction~Memperkenalkan diri.~Menyebut nama, asal, umur, dan hobi.~Susunan yang mudah: sapaan, nama, asal, kegiatan, hobi.~My name is …; I am from …; I am … years old; I like …~My name is Rina. = Namaku Rina.¦I am from Indonesia. = Aku dari Indonesia.¦I like reading. = Aku suka membaca.~I’m Rina lebih santai daripada My name is Rina.~Menulis I from Indonesia tanpa am.~“Nama, asal, suka.”~Gunakan kalimat pendek.~Lengkapi: I ___ from Bali.~am`,
`Personal Pronouns~Kata ganti orang atau benda.~Mengganti nama agar tidak diulang.~Orang pertama yang berbicara, kedua lawan bicara, ketiga yang dibicarakan.~I, you, we, they, he, she, it~She is my sister. = Dia saudara perempuanku.¦We are friends. = Kami berteman.¦It is a cat. = Itu seekor kucing.~He untuk laki-laki, she untuk perempuan, it untuk benda atau hewan pada umumnya.~Menukar he dan she karena bahasa Indonesia hanya memakai “dia”.~Bayangkan orangnya sebelum memilih.~Ada tujuh kata ganti subjek.~Ganti “Budi and I”.~we`,
`Subject & Object Pronouns~Subjek melakukan tindakan; objek menerima tindakan atau mengikuti preposisi.~Memilih bentuk kata ganti yang tepat.~Subjek berada sebelum kata kerja; objek setelah kata kerja atau preposisi.~S: I, you, we, they, he, she, it → O: me, you, us, them, him, her, it~I like her. = Aku menyukainya.¦He helps us. = Dia membantu kami.¦This gift is for them. = Hadiah ini untuk mereka.~Possessive (my, her) menunjukkan milik; objek menerima tindakan.~Me and Tia go; yang benar Tia and I go.~“Depan kerja subjek, belakang kerja objek.”~Posisi menentukan bentuk.~Call ___ (dia laki-laki).~him`,
`To Be~To be (am, is, are) berarti “adalah” atau penghubung subjek dengan keterangannya.~Membuat kalimat tentang identitas, keadaan, dan tempat.~Dipakai sebelum kata benda, kata sifat, atau keterangan tempat.~I am; he/she/it is; you/we/they are; negatif: + not; tanya: Am/Is/Are + subjek~I am a student. = Aku seorang siswa.¦She is not tired. = Dia tidak lelah.¦Are they at home? = Apakah mereka di rumah?~Do/does dipakai dengan kata kerja (I like), bukan untuk identitas atau sifat (I am happy).~Menulis She happy tanpa is.~“I am, dia is, banyak are.”~Pilih to be sesuai subjek.~We ___ friends.~are`,
`Demonstrative Pronouns~Kata penunjuk yang menggantikan nama benda.~Menunjuk benda menurut jarak dan jumlah.~Berdiri sendiri menggantikan benda.~this, that (tunggal); these, those (jamak)~This is delicious. = Ini enak.¦That was fun. = Itu tadi menyenangkan.¦These are mine. = Ini semua milikku.~Sebagai pronoun berdiri sendiri (This is new); di depan benda disebut determiner (this bag).~Memakai this is untuk banyak benda.~Hitung dulu bendanya, lalu lihat jaraknya.~Empat kata: this, that, these, those.~___ are my shoes (dekat).~These`,
`This, That, These, Those~Penunjuk benda dekat atau jauh, satu atau banyak.~Memilih penunjuk yang tepat dalam kalimat dan pertanyaan.~Dekat: this dan these. Jauh: that dan those.~this/that + benda tunggal; these/those + benda jamak~This book is new. = Buku ini baru.¦That house is big. = Rumah itu besar.¦Are those your keys? = Apakah itu kunci-kuncimu?~This dan these sama-sama dekat; bedanya jumlah.~this books; yang benar these books.~“Th-ese untuk banyak yang dekat.”~Jarak dan jumlah menentukan pilihan.~___ stars (jauh, banyak).~Those`,
`Articles~Kata sandang a, an, dan the.~Memilih artikel yang tepat.~A dan an untuk satu benda yang belum tertentu; the untuk benda yang sudah diketahui.~a + bunyi konsonan; an + bunyi vokal; the + benda tertentu~I have a cat. The cat is white. = Aku punya seekor kucing. Kucing itu putih.¦She eats an apple. = Dia makan sebuah apel.¦He waits for an hour. = Dia menunggu satu jam.~Yang dilihat adalah bunyi awal, bukan huruf: an hour, a university.~Memakai a di depan benda jamak.~Ucapkan katanya dulu.~Baru disebut: a/an; sudah dikenal: the.~___ umbrella~an`,
`Singular & Plural~Singular berarti satu, plural berarti lebih dari satu.~Membentuk kata benda jamak.~Umumnya tambah -s; ada aturan khusus dan bentuk tak beraturan.~+s; akhiran s, x, ch, sh: +es; konsonan+y: ies~one book, two books = satu buku, dua buku¦one box, three boxes = satu kotak, tiga kotak¦one baby, two babies = satu bayi, dua bayi~Bahasa Indonesia sering mengulang kata; Inggris mengubah akhirannya. Tak beraturan: child–children, man–men.~Menulis childs atau two book.~Hafalkan yang tak beraturan.~Lebih dari satu: ubah bentuknya.~Jamak dari bus?~buses`,
`Common Vocabulary~Kosakata yang sering dipakai sehari-hari.~Menyusun kalimat sederhana.~Pelajari menurut kelompok: kata kerja, sifat, dan benda.~subjek + kata kerja + objek~I drink water. = Aku minum air.¦We read books. = Kami membaca buku.¦The room is clean. = Kamarnya bersih.~Kata kerja menunjukkan tindakan (eat); kata sifat menunjukkan keadaan (hungry).~Menerjemahkan kata demi kata tanpa melihat susunannya.~Hafalkan dalam kalimat.~Sedikit tetapi rutin.~“Makan” dalam bahasa Inggris?~eat`,
`Family~Kosakata anggota keluarga.~Menceritakan keluarga.~Dipakai bersama my, his, atau her.~father, mother, brother, sister, grandfather, grandmother, uncle, aunt, cousin~My mother is a teacher. = Ibuku seorang guru.¦I have one brother. = Aku punya satu saudara laki-laki.¦Her aunt is kind. = Bibinya baik.~Parents berarti orang tua (ayah dan ibu); relatives berarti kerabat.~Tertukar aunt (bibi) dan uncle (paman).~Gambar pohon keluargamu dan beri label.~Kata keluarga biasanya didahului kata milik.~“Nenek” dalam bahasa Inggris?~grandmother`,
`Classroom Objects~Nama benda di ruang kelas.~Menyebut dan meminjam benda.~Berguna saat meminta sesuatu dengan sopan.~There is/are …; May I borrow your …?~May I borrow your pen? = Boleh aku pinjam penamu?¦There is a whiteboard. = Ada sebuah papan tulis.¦There are ten chairs. = Ada sepuluh kursi.~Borrow berarti meminjam; lend berarti meminjamkan.~May I lend your pen, padahal maksudnya meminjam.~Tempel label pada bendamu.~book, pen, pencil, eraser, ruler, desk, chair, bag.~“Penghapus” dalam bahasa Inggris?~eraser`,
`Daily Objects~Nama benda sehari-hari.~Menyebut benda dan letaknya.~Gunakan preposisi untuk menjelaskan posisi.~benda + is/are + in/on/under + tempat~The phone is on the table. = Ponselnya di atas meja.¦My shoes are under the bed. = Sepatuku di bawah tempat tidur.¦The key is in my bag. = Kuncinya di dalam tasku.~On menempel di permukaan; in di dalam ruang.~Memakai is untuk benda jamak.~Sebut benda di kamarmu setiap pagi.~phone, key, wallet, glass, plate, towel, mirror, bed.~The cup is ___ the table (di atas).~on`
].forEach(english('Level 1 Absolute Beginner'));
[`Simple Present~Tense untuk kebiasaan, fakta, dan jadwal tetap.~Menceritakan rutinitas dan fakta.~Dipakai untuk hal yang berulang atau selalu benar. Penanda: always, usually, often, every day.~(+) S + V1 (he/she/it: V1+s/es); (−) S + do/does not + V1; (?) Do/Does + S + V1?~I wake up at five. = Aku bangun pukul lima.¦She studies every night. = Dia belajar setiap malam.¦Water boils at 100°C. = Air mendidih pada 100°C.~Present Continuous untuk yang sedang terjadi: I read every day, tetapi I am reading now.~Menulis She study atau She doesn’t studies.~“Dia tunggal, kerja pakai s.”~Kebiasaan dan fakta memakai V1.~He ___ (play) every Sunday.~plays`,
`Present Continuous~Tense untuk kegiatan yang sedang berlangsung.~Menceritakan apa yang sedang terjadi.~Dipakai untuk saat ini, keadaan sementara, atau rencana dekat yang sudah diatur. Penanda: now, right now, at the moment.~(+) S + am/is/are + V-ing; (−) S + am/is/are + not + V-ing; (?) Am/Is/Are + S + V-ing?~I am reading now. = Aku sedang membaca sekarang.¦They are not sleeping. = Mereka tidak sedang tidur.¦We are meeting tomorrow. = Kami akan bertemu besok (sudah diatur).~Simple Present untuk rutinitas; Continuous untuk yang sedang berjalan. Kata seperti know dan like umumnya tidak diberi -ing.~Lupa to be: I reading.~“To be + ing, sedang terjadi.”~Butuh to be dan V-ing sekaligus.~She ___ (cook) now.~is cooking`,
`Simple Past~Tense untuk kejadian yang sudah selesai di masa lalu.~Menceritakan pengalaman yang lalu.~Waktunya jelas atau dipahami. Penanda: yesterday, last week, two days ago.~(+) S + V2; (−) S + did not + V1; (?) Did + S + V1? Untuk to be: was/were~I visited Bali last year. = Aku berkunjung ke Bali tahun lalu.¦She didn’t go yesterday. = Dia tidak pergi kemarin.¦Were you tired? = Apakah kamu lelah?~Present Perfect tidak memakai waktu lampau yang pasti: I have visited Bali, tetapi I visited Bali last year.~Menulis didn’t went.~“Sudah ada did, kata kerja kembali ke V1.”~Lampau dan selesai memakai V2.~We ___ (watch) a film last night.~watched`,
`Simple Future~Tense untuk hal yang akan terjadi.~Menyatakan rencana, janji, dan perkiraan.~will untuk keputusan spontan, janji, dan perkiraan; be going to untuk niat yang sudah direncanakan atau tanda yang terlihat.~S + will + V1; S + am/is/are + going to + V1~I will help you. = Aku akan membantumu.¦I am going to study abroad. = Aku berencana kuliah di luar negeri.¦Look at those clouds; it is going to rain. = Lihat awan itu; akan hujan.~will sering diputuskan saat bicara; going to sudah diniatkan sebelumnya.~Menulis will to go atau will goes.~“Setelah will selalu V1.”~Pilih sesuai jenis rencana.~The phone is ringing. I ___ answer it.~will`,
`Regular & Irregular Verbs~Kata kerja beraturan menambah -ed; yang tidak beraturan berubah dengan bentuk sendiri.~Membentuk V2 dan V3.~V2 dipakai pada Simple Past; V3 pada tense perfect dan kalimat pasif.~Regular: V + ed/d; irregular: go–went–gone, eat–ate–eaten, see–saw–seen, write–wrote–written~I cleaned my room. = Aku membersihkan kamarku.¦She ate bread. = Dia makan roti.¦They have seen it. = Mereka sudah melihatnya.~V2 berdiri sendiri (I saw); V3 membutuhkan kata bantu (I have seen).~Menulis goed atau I seen.~Hafalkan tiga bentuk sekaligus.~Tidak beraturan harus dihafal.~V2 dari buy?~bought`,
`Auxiliary Verbs~Kata bantu yang membantu kata kerja utama membentuk tense, tanya, atau negatif.~Memilih kata bantu yang tepat.~be untuk continuous dan pasif; do untuk tanya dan negatif simple; have untuk perfect; modal seperti will dan can menambah makna.~be + V-ing; do/does/did + V1; have/has + V3; modal + V1~She is singing. = Dia sedang menyanyi.¦Do you understand? = Apakah kamu mengerti?¦We have finished. = Kami sudah selesai.~Do bisa jadi kata kerja utama: I do my homework.~Memakai dua kata bantu yang tidak cocok: Do you are happy?~“Lihat bentuk kata kerja utamanya.”~Kata bantu menentukan bentuk verb.~___ you like tea?~Do`,
`Do, Does, Did~Kata bantu untuk kalimat tanya dan negatif pada Simple Present dan Simple Past.~Membuat pertanyaan dan bantahan.~do untuk I/you/we/they, does untuk he/she/it, did untuk semua subjek pada waktu lampau.~Do/Does/Did + S + V1?; S + do/does/did + not + V1~Do they live here? = Apakah mereka tinggal di sini?¦He does not eat meat. = Dia tidak makan daging.¦Did you call me? = Apakah kamu meneleponku?~Jangan dipakai bersama to be: Are you ready?, bukan Do you ready?~Does she likes; yang benar Does she like.~“Does sudah membawa s.”~Setelah do/does/did selalu V1.~___ he work today? (sekarang)~Does`,
`Have & Has~Berarti “mempunyai”, dan juga kata bantu pada tense perfect.~Menyatakan kepemilikan dan memilih bentuk yang tepat.~have untuk I/you/we/they; has untuk he/she/it; had untuk lampau.~S + have/has + benda; negatif: do/does not have~I have two sisters. = Aku punya dua saudara perempuan.¦He has a new bike. = Dia punya sepeda baru.¦She doesn’t have class today. = Dia tidak ada kelas hari ini.~Has benda = milik (She has a cat); has + V3 = perfect (She has eaten).~She doesn’t has.~“Has untuk dia tunggal.”~Setelah doesn’t kembali ke have.~My father ___ a car.~has`,
`Possessive Adjectives~Kata milik yang diletakkan sebelum benda.~Menyatakan kepemilikan.~Menjawab “milik siapa” dan selalu diikuti kata benda.~my, your, our, their, his, her, its + benda~This is my room. = Ini kamarku.¦Her hair is long. = Rambutnya panjang.¦Their house is new. = Rumah mereka baru.~my diikuti benda; mine berdiri sendiri.~Tertukar his dan her, atau its dengan it’s.~“Ada benda di belakangnya.”~His mengikuti pemilik laki-laki, her perempuan.~Tia has a cat. ___ cat is cute.~Her`,
`Possessive Pronouns~Kata ganti milik yang menggantikan kata milik beserta bendanya.~Menghindari pengulangan kata benda.~Berdiri sendiri tanpa benda sesudahnya.~mine, yours, ours, theirs, his, hers~This book is mine. = Buku ini milikku.¦Is that bag yours? = Apakah tas itu milikmu?¦The blue one is hers. = Yang biru miliknya.~my book sama maknanya dengan mine dalam konteks tentang buku.~Menulis mine book atau her’s.~“Berdiri sendiri, tanpa benda.”~Tidak memakai apostrof.~The car is ___ (milik kami).~ours`,
`Prepositions~Kata depan yang menunjukkan waktu, tempat, atau arah.~Memakai in, on, at dengan tepat.~in untuk ruang atau rentang besar, on untuk permukaan dan hari, at untuk titik tertentu.~in June; on Monday; at 7 o’clock~I live in Gorontalo. = Aku tinggal di Gorontalo.¦The book is on the desk. = Buku itu di atas meja.¦Meet me at the gate. = Temui aku di gerbang.~to menunjukkan arah (go to school); at menunjukkan posisi (at school).~Menulis in Monday.~“In luas, on menempel, at titik.”~Pilih menurut ketepatan tempat atau waktu.~The class starts ___ 8.~at`,
`Adjectives~Kata sifat yang menjelaskan kata benda.~Menggambarkan benda atau orang.~Diletakkan sebelum benda atau setelah to be, seem, dan look.~adjective + noun; S + to be + adjective~She has a small bag. = Dia punya tas kecil.¦The food is delicious. = Makanannya enak.¦You look happy. = Kamu tampak bahagia.~Adjective menjelaskan benda; adverb menjelaskan tindakan.~Menambah s pada kata sifat: bigs houses.~“Sifat dulu, baru benda.”~Kata sifat tidak punya bentuk jamak.~“Rumah besar” dalam bahasa Inggris?~a big house`,
`Adverbs~Kata keterangan yang menjelaskan kata kerja, kata sifat, atau adverb lain.~Menerangkan cara, waktu, dan tingkat.~Banyak dibentuk dari adjective + ly, tetapi ada yang tidak berubah.~adjective + ly; tak beraturan: good→well, fast→fast, hard→hard~He speaks slowly. = Dia berbicara dengan pelan.¦She sings well. = Dia bernyanyi dengan baik.¦It is very cold. = Sangat dingin.~hard berarti keras atau giat; hardly berarti hampir tidak.~Menulis She sings good.~“Cara melakukan: tambah ly.”~Perhatikan bentuk khusus.~Drive ___ (careful).~carefully`,
`Countable & Uncountable~Benda yang dapat dihitung satu per satu dan yang tidak.~Memilih much, many, some, dan any.~Air, nasi, dan uang (money) dihitung lewat wadah atau satuan.~many/a few + countable jamak; much/a little + uncountable~I have many books. = Aku punya banyak buku.¦There isn’t much water. = Tidak banyak air.¦Two glasses of milk, please. = Tolong dua gelas susu.~some umum di kalimat positif; any di kalimat negatif dan tanya.~Menulis informations atau a money.~“Bisa dihitung pakai many.”~Uncountable tidak diberi s.~How ___ sugar?~much`,
`There Is/Are~Berarti “ada”.~Menyatakan keberadaan benda.~is untuk tunggal atau uncountable; are untuk jamak.~There is + tunggal; There are + jamak; tanya: Is/Are there …?~There is a cat here. = Ada seekor kucing di sini.¦There are two windows. = Ada dua jendela.¦Is there any milk? = Apakah ada susu?~There is menyatakan keberadaan; It is menjelaskan sesuatu yang sudah dimaksud.~Menerjemahkan “ada” menjadi have: In my room have a bed.~“Lihat bendanya: satu is, banyak are.”~Bentuk mengikuti benda.~There ___ five chairs.~are`,
`Asking Questions~Cara membentuk kalimat tanya.~Bertanya dengan susunan yang benar.~Kata bantu atau to be diletakkan sebelum subjek.~Aux/To be + S + …?~Are you busy? = Apakah kamu sibuk?¦Do you like music? = Apakah kamu suka musik?¦Can you help me? = Bisakah kamu membantuku?~Yes/No question dijawab ya atau tidak; WH question meminta informasi.~Hanya menaikkan nada tanpa mengubah susunan dalam tulisan.~“Kata bantu maju ke depan.”~Jawaban pendek memakai kata bantu yang sama.~___ she a nurse?~Is`,
`WH Questions~Pertanyaan yang diawali kata tanya untuk meminta informasi.~Memilih kata tanya yang tepat.~what apa, who siapa, where di mana, when kapan, why mengapa, which yang mana, how bagaimana.~WH + aux + S + V?~Where do you live? = Di mana kamu tinggal?¦Why is she crying? = Mengapa dia menangis?¦Who called you? = Siapa yang meneleponmu?~Jika who menjadi subjek, tidak perlu do atau did.~Where you live?~“Tanya, bantu, subjek, kerja.”~Kata tanya menentukan jenis jawaban.~___ is your birthday?~When`,
`Daily Activities~Kosakata dan kalimat tentang kegiatan harian.~Menceritakan rutinitas berurutan.~Gunakan Simple Present dan kata penghubung urutan.~First, …; then …; after that …; finally …~First, I take a bath. = Pertama, aku mandi.¦Then I have breakfast. = Lalu aku sarapan.¦After that, I go to campus. = Setelah itu, aku pergi ke kampus.~go home tanpa to, tetapi go to school.~Menulis I go to home.~Ceritakan pagimu dengan lima kalimat.~Urutan membuat cerita jelas.~“Aku tidur” (rutinitas)?~I sleep`,
`Telling Time~Cara menyebut jam.~Membaca dan menanyakan waktu.~past untuk menit 1–30; to untuk menuju jam berikutnya.~It is + jam + menit, atau menit + past/to + jam~It is seven o’clock. = Pukul 7.00.¦It is a quarter past eight. = Pukul 8.15.¦It is twenty to nine. = Pukul 8.40.~half past six berarti 6.30, bukan setengah enam.~Mengira “to nine” berarti lewat dari pukul 9.~“Past lewat, to menuju.”~quarter = 15 menit, half = 30 menit.~5.45 dengan to?~a quarter to six`,
`Describing~Mendeskripsikan orang dan benda.~Menjelaskan ciri, sifat, dan bentuk.~Mulai dari gambaran umum, lalu ciri khusus. Urutan sifat umum: pendapat, ukuran, umur, bentuk, warna.~S + is/are + adjective; S + has/have + adjective + noun~She is tall and friendly. = Dia tinggi dan ramah.¦He has short black hair. = Dia berambut hitam pendek.¦It is a cute small white box. = Itu kotak putih kecil yang lucu.~is untuk sifat; has untuk bagian yang dimiliki.~She has tall; yang benar She is tall.~“Sifat pakai is, ciri pakai has.”~Susun dari umum ke khusus.~He ___ brown eyes.~has`
].forEach(english('Level 2 Beginner'));
[`Present Perfect~Tense untuk kejadian lampau yang masih berhubungan dengan sekarang.~Menceritakan pengalaman, hasil, dan hal yang berlangsung sampai kini.~Waktu pasti tidak disebut. Penanda: ever, never, already, yet, just, since, for.~(+) S + have/has + V3; (−) S + have/has not + V3; (?) Have/Has + S + V3?~I have finished my homework. = Aku sudah menyelesaikan PR.¦She has never seen snow. = Dia belum pernah melihat salju.¦We have lived here since 2020. = Kami tinggal di sini sejak 2020.~Simple Past memakai waktu pasti: I saw it yesterday. since untuk titik awal, for untuk lamanya.~I have seen him yesterday.~“Masih terasa sekarang: have/has + V3.”~Fokus pada hasil atau pengalaman.~She ___ (eat) already.~has eaten`,
`Past Continuous~Tense untuk kegiatan yang sedang berlangsung pada saat tertentu di masa lalu.~Menceritakan latar dan kejadian yang terpotong.~Sering dipasangkan dengan when (kejadian singkat) atau while (kegiatan panjang).~S + was/were + V-ing~I was sleeping at nine. = Aku sedang tidur pukul sembilan.¦She was cooking when I called. = Dia sedang memasak saat aku menelepon.¦They were singing while we were dancing. = Mereka bernyanyi sementara kami menari.~Simple Past untuk kejadian singkat atau selesai; Past Continuous untuk yang sedang berlangsung.~I was sleep.~“Latar panjang pakai was/were + ing.”~Was untuk I, he, she, it; were untuk lainnya.~We ___ (watch) TV when it rained.~were watching`,
`Future Continuous~Tense untuk kegiatan yang akan sedang berlangsung pada waktu tertentu.~Menggambarkan keadaan di masa depan.~Biasanya disertai waktu spesifik.~S + will be + V-ing~At eight I will be studying. = Pukul delapan aku akan sedang belajar.¦This time tomorrow she will be flying. = Jam segini besok dia sedang terbang.¦They will not be working on Sunday. = Mereka tidak akan bekerja hari Minggu.~will study menyatakan tindakan akan terjadi; will be studying menekankan prosesnya.~Menulis will be study.~“will be + ing.”~Bayangkan memotret masa depan.~I will be ___ (wait) for you.~waiting`,
`Comparative & Superlative~Bentuk perbandingan lebih dan paling.~Membandingkan dua atau lebih benda.~Comparative untuk dua; superlative untuk satu yang paling di antara kelompok.~pendek: -er than, the -est; panjang: more … than, the most …~She is taller than me. = Dia lebih tinggi daripada aku.¦This book is more interesting than that one. = Buku ini lebih menarik daripada itu.¦He is the best player. = Dia pemain terbaik.~as … as berarti sama; good menjadi better, best dan bad menjadi worse, worst.~Menulis more taller.~“Pilih satu: -er atau more.”~Superlative memakai the.~big menjadi (comparative)?~bigger`,
`Modals~Kata bantu yang menambahkan makna kemampuan, izin, kemungkinan, atau kewajiban.~Memakai modal dengan susunan benar.~Bentuknya sama untuk semua subjek.~S + modal + V1~I can swim. = Aku bisa berenang.¦You may sit here. = Kamu boleh duduk di sini.¦We should go now. = Sebaiknya kita pergi sekarang.~Kata kerja biasa berubah menurut subjek; modal tidak.~She cans to swim.~“Setelah modal, V1 polos.”~Tanpa s dan tanpa to.~He can ___ (drive).~drive`,
`Can, Could, May, Might~Empat modal untuk kemampuan, izin, dan kemungkinan.~Memilih tingkat kesopanan dan keyakinan.~can kemampuan; could kemampuan lampau atau permintaan sopan; may izin formal atau mungkin; might kemungkinan lebih kecil.~modal + V1~I could read at five. = Aku bisa membaca saat umur lima.¦May I come in? = Bolehkah saya masuk?¦It might rain. = Mungkin akan hujan.~can I terdengar santai, may I lebih formal.~Menulis mays atau might to.~“May resmi, might ragu.”~Lihat konteks.~___ you help me, please? (sopan)~Could`,
`Must, Should, Have To~Modal dan ungkapan untuk kewajiban dan saran.~Membedakan wajib, disarankan, dan tidak perlu.~must kewajiban kuat dari pembicara; have to kewajiban karena aturan; should saran.~must/should + V1; have/has to + V1~You must stop. = Kamu harus berhenti.¦She has to wear a uniform. = Dia harus memakai seragam.¦You should rest. = Sebaiknya kamu istirahat.~must not berarti dilarang; don’t have to berarti tidak perlu.~He musts, atau she have to.~“Must not jangan, don’t have to bebas.”~Tingkat kewajiban berbeda.~It’s Sunday. I ___ get up early. (tidak perlu)~don’t have to`,
`Imperatives~Kalimat perintah, larangan, ajakan, dan petunjuk.~Memberi instruksi dengan sopan.~Subjek you tidak ditulis.~V1 …; Don’t + V1; Let’s + V1; Please + V1~Open your book. = Buka bukumu.¦Don’t be late. = Jangan terlambat.¦Let’s study together. = Ayo belajar bersama.~Imperative langsung; Could you … lebih halus.~Don’t to run.~“Perintah mulai dari kata kerja.”~Tambahkan please agar sopan.~___ quiet, please.~Be`,
`Conjunctions~Kata penghubung antarkata atau kalimat.~Menggabungkan gagasan.~and menambah, but mempertentangkan, or memilih, so akibat, because sebab, although walaupun.~klausa + conjunction + klausa~I like tea and coffee. = Aku suka teh dan kopi.¦I was tired, so I slept. = Aku lelah, jadi aku tidur.¦Although it rained, we went. = Walaupun hujan, kami pergi.~because diikuti klausa; because of diikuti kata benda.~Although it rained, but we went.~“Satu hubungan, satu penghubung.”~Perhatikan makna sebab dan akibat.~I stayed home ___ I was sick.~because`,
`Gerunds~V-ing yang berfungsi sebagai kata benda.~Memakai kegiatan sebagai subjek atau objek.~Dipakai setelah enjoy, avoid, finish, mind, dan setelah preposisi.~V-ing sebagai subjek/objek~Swimming is fun. = Berenang itu menyenangkan.¦I enjoy reading. = Aku menikmati membaca.¦She is good at drawing. = Dia pandai menggambar.~Gerund berfungsi sebagai benda; -ing pada continuous bagian dari kata kerja.~I enjoy to read.~“Setelah preposisi, pakai ing.”~Hafalkan verb pasangannya.~He finished ___ (write).~writing`,
`Infinitives~to + V1 yang dapat berfungsi sebagai benda, sifat, atau keterangan.~Menyatakan tujuan dan melengkapi kata kerja.~Dipakai setelah want, hope, decide, need, dan untuk tujuan.~to + V1~I want to learn. = Aku ingin belajar.¦She studies to pass. = Dia belajar agar lulus.¦It is easy to understand. = Ini mudah dipahami.~stop smoking: berhenti merokok; stop to smoke: berhenti untuk merokok.~I want go.~“Want, hope, decide: pakai to.”~Infinitive sering menunjukkan tujuan.~They decided ___ (leave).~to leave`,
`Adverbs of Frequency~Keterangan seberapa sering sesuatu terjadi.~Menyatakan frekuensi kebiasaan.~Urutan dari sering ke tidak pernah: always, usually, often, sometimes, rarely, never.~S + adverb + V1; S + to be + adverb~I always pray. = Aku selalu berdoa.¦She is often late. = Dia sering terlambat.¦We never give up. = Kami tidak pernah menyerah.~Frequency menjawab “seberapa sering”; manner menjawab “bagaimana”.~I don’t never go (negatif ganda).~“Sebelum kerja, sesudah to be.”~Posisi bergantung jenis kata kerja.~He ___ (sometimes) is busy. Susun yang benar.~He is sometimes busy`,
`Adverbs of Manner~Keterangan cara melakukan sesuatu.~Menerangkan tindakan.~Biasanya diletakkan setelah kata kerja atau objek.~V + (objek) + adverb~She writes neatly. = Dia menulis dengan rapi.¦He answered the question correctly. = Dia menjawab pertanyaan dengan benar.¦They work hard. = Mereka bekerja keras.~Adjective menjelaskan benda (a careful driver); adverb menjelaskan tindakan (drives carefully).~He speaks English good.~“Bagaimana caranya? Pakai adverb.”~friendly adalah adjective walau berakhiran ly.~Adverb dari happy?~happily`,
`Directions~Ungkapan menanyakan dan menunjukkan arah.~Memberi petunjuk jalan yang jelas.~Mulai dengan permisi, lalu gunakan kalimat perintah berurutan.~How can I get to …?; go straight; turn left/right; it is next to …~Excuse me, where is the library? = Permisi, di mana perpustakaan?¦Go straight and turn left. = Jalan lurus lalu belok kiri.¦It is across from the bank. = Letaknya di seberang bank.~next to di sebelah; across from di seberang; between di antara.~Mengatakan turn to straight.~“Straight, turn, stop.”~Sebut patokan.~“Belok kanan”?~turn right`,
`Likes & Dislikes~Ungkapan suka dan tidak suka.~Menyatakan selera dengan berbagai tingkat.~love, like, enjoy, don’t like, hate diikuti benda atau gerund.~S + like/love/hate + noun atau V-ing~I love music. = Aku sangat suka musik.¦She enjoys cooking. = Dia menikmati memasak.¦I don’t like waiting. = Aku tidak suka menunggu.~I like (suka secara umum) berbeda dari I would like (ingin).~I very like it; yang benar I really like it.~“Enjoy pasti + ing.”~Pilih kata sesuai kekuatan rasa.~He likes ___ (swim).~swimming`,
`Preferences~Menyatakan pilihan yang lebih disukai.~Membandingkan dua pilihan.~prefer untuk pilihan umum; would rather diikuti V1.~prefer A to B; would rather + V1 + than + V1~I prefer tea to coffee. = Aku lebih suka teh daripada kopi.¦She would rather walk than drive. = Dia lebih memilih berjalan daripada menyetir.¦Which do you prefer? = Mana yang kamu pilih?~prefer memakai to; would rather memakai than.~I prefer tea than coffee.~“Prefer … to.”~Bandingkan bentuk yang setara.~I would rather ___ (stay) home.~stay`,
`Opinions~Ungkapan menyampaikan pendapat.~Memberi pendapat, setuju, dan tidak setuju dengan sopan.~Beri alasan agar pendapat kuat.~I think …; In my opinion, …; I agree; I’m not sure about that~I think this film is good. = Menurutku film ini bagus.¦In my opinion, reading is useful. = Menurutku membaca itu bermanfaat.¦I see your point, but I disagree. = Aku paham, tetapi aku tidak setuju.~Fakta dapat dibuktikan; opini adalah pandangan.~I am agree; yang benar I agree.~“Pendapat + because.”~Sopan saat berbeda.~Lengkapi: I ___ with you.~agree`,
`Suggestions~Ungkapan memberi saran atau ajakan.~Menyarankan dan menanggapi.~Setiap ungkapan memiliki bentuk kata kerja sendiri.~Let’s + V1; Why don’t we + V1?; How about + V-ing?; You should + V1~Let’s take a break. = Ayo istirahat.¦How about going out? = Bagaimana kalau keluar?¦Why don’t we ask her? = Bagaimana kalau kita tanya dia?~should lebih seperti nasihat; let’s mengajak ikut serta.~How about to go.~“How about + ing.”~Cocokkan bentuk kata kerjanya.~How about ___ (study) together?~studying`,
`Invitations~Ungkapan mengundang, menerima, dan menolak.~Mengundang dan menjawab dengan santun.~Saat menolak, ucapkan terima kasih dan beri alasan singkat.~Would you like to + V1?; I’d love to; I’m sorry, I can’t~Would you like to join us? = Maukah kamu bergabung?¦I’d love to. = Dengan senang hati.¦Thank you, but I can’t. = Terima kasih, tapi aku tidak bisa.~Invitation mengajak hadir; offer menawarkan bantuan atau sesuatu.~Would you like join?~“Would like + to.”~Jawab dengan sopan.~Would you like ___ (come)?~to come`,
`Descriptive Text~Teks yang menggambarkan orang, tempat, atau benda tertentu.~Menulis deskripsi yang jelas.~Struktur: identification (pengenalan) lalu description (rincian).~Simple Present + adjective~My cat is Mimi. = Kucingku bernama Mimi.¦She has soft white fur. = Bulunya putih dan lembut.¦She likes sleeping on my bed. = Dia suka tidur di kasurku.~Descriptive tentang satu objek khusus; report tentang kelompok secara umum.~Mencampur past tense tanpa alasan.~“Kenalkan, lalu rincikan.”~Libatkan pancaindra.~Bagian pertama teks disebut?~identification`,
`Recount Text~Teks yang menceritakan pengalaman lampau.~Menulis urutan kejadian.~Struktur: orientation, events, reorientation.~Simple Past + first, then, finally~Last Sunday, I went to the beach. = Minggu lalu aku pergi ke pantai.¦Then we played in the sand. = Lalu kami bermain pasir.¦It was a happy day. = Itu hari yang menyenangkan.~Narrative memiliki konflik dan penyelesaian; recount hanya menceritakan urutan pengalaman.~Yesterday I go.~“Siapa-kapan, kejadian, kesan.”~Jaga bentuk lampau.~V2 dari “go”?~went`,
`Procedure Text~Teks berisi langkah membuat atau melakukan sesuatu.~Menulis petunjuk berurutan.~Struktur: goal, materials, steps.~Imperative + first, next, after that, finally~How to make tea. = Cara membuat teh.¦First, boil the water. = Pertama, rebus airnya.¦Finally, add some sugar. = Terakhir, tambahkan gula.~Procedure memberi instruksi; explanation menjelaskan proses terjadinya sesuatu.~Menulis you boiling the water.~“Tujuan, bahan, langkah.”~Satu langkah satu kalimat.~___ the eggs. (kocok: beat)~Beat`
].forEach(english('Level 3 Elementary'));
[`Past Perfect~Tense untuk kejadian yang selesai sebelum kejadian lampau lain.~Mengurutkan dua peristiwa masa lalu.~Yang terjadi lebih dulu memakai Past Perfect, yang belakangan memakai Simple Past. Penanda: before, after, by the time.~(+) S + had + V3; (−) S + had not + V3; (?) Had + S + V3?~The train had left before I arrived. = Kereta sudah pergi sebelum aku tiba.¦She had not eaten when I called. = Dia belum makan saat aku menelepon.¦Had you finished before class? = Sudahkah kamu selesai sebelum kelas?~Present Perfect terhubung dengan sekarang; Past Perfect terhubung dengan titik di masa lalu.~Memakai had untuk satu kejadian lampau yang berdiri sendiri.~“Yang duluan pakai had.”~Perlu titik acuan lampau.~By the time he came, we ___ (leave).~had left`,
`Past Perfect Continuous~Tense untuk kegiatan yang sudah berlangsung beberapa lama sampai suatu titik lampau.~Menekankan durasi sebelum kejadian lampau.~Sering disertai for atau since.~(+) S + had been + V-ing; (−) S + had not been + V-ing; (?) Had + S + been + V-ing?~I had been waiting for an hour when she came. = Aku sudah menunggu sejam saat dia datang.¦He was tired because he had been running. = Dia lelah karena habis berlari.¦Had they been studying long? = Apakah mereka sudah lama belajar?~Past Perfect menekankan hasil selesai; yang continuous menekankan lamanya proses.~I had been know him.~“had been + ing = sudah lama sedang.”~Durasi sampai titik lampau.~She had been ___ (cry).~crying`,
`Future Perfect~Tense untuk hal yang akan sudah selesai sebelum waktu tertentu di masa depan.~Menyatakan target penyelesaian.~Penanda: by tomorrow, by next year, by the time.~(+) S + will have + V3; (−) S + will not have + V3; (?) Will + S + have + V3?~I will have graduated by 2028. = Aku sudah akan lulus pada 2028.¦She will not have finished by noon. = Dia belum akan selesai sebelum siang.¦Will you have read it by Friday? = Sudahkah kamu akan membacanya sebelum Jumat?~Future Continuous: masih berlangsung; Future Perfect: sudah selesai.~He will has finished.~“by + waktu: will have V3.”~Ada tenggat di depan.~By June, we will have ___ (move).~moved`,
`Future Perfect Continuous~Tense untuk menyatakan lamanya kegiatan sampai suatu titik di masa depan.~Menghitung durasi ke depan.~Biasanya memakai by dan for sekaligus.~(+) S + will have been + V-ing; (?) Will + S + have been + V-ing?~By May, I will have been working here for a year. = Pada bulan Mei, genap setahun aku bekerja di sini.¦She will have been studying for three hours by nine. = Pukul sembilan dia sudah belajar tiga jam.¦Will you have been waiting long? = Apakah kamu akan sudah lama menunggu?~Future Perfect menghitung hasil; yang continuous menghitung durasi.~will have been work.~“will have been + ing + for.”~Durasi sampai masa depan.~They will have been ___ (live) here for a decade.~living`,
`Passive Voice~Kalimat yang subjeknya dikenai tindakan.~Menekankan hasil atau objek, bukan pelaku.~Dipakai saat pelaku tidak diketahui atau tidak penting. to be mengikuti tense.~S + to be + V3 (+ by pelaku)~The room is cleaned daily. = Kamar itu dibersihkan setiap hari.¦The letter was written by Ana. = Surat itu ditulis oleh Ana.¦The bridge has been repaired. = Jembatan itu sudah diperbaiki.~Active menekankan pelaku; passive menekankan yang dikenai.~The cake was eat.~“be + V3.”~Tense terlihat pada to be.~They build houses. Pasifnya?~Houses are built`,
`Active Voice~Kalimat yang subjeknya melakukan tindakan.~Menulis kalimat yang langsung dan jelas.~Cocok bila pelaku penting; umumnya lebih ringkas daripada pasif.~S + V + O~Ana writes a letter. = Ana menulis surat.¦The team won the game. = Tim itu memenangkan pertandingan.¦My mother is cooking rice. = Ibuku sedang memasak nasi.~Untuk menjadi pasif, objek pindah menjadi subjek.~Mengubah tense saat mengubah active ke passive.~“Siapa melakukan apa.”~Subjek adalah pelaku.~Aktifkan: The ball was kicked by Tom.~Tom kicked the ball`,
`Conditional 0~Pengandaian untuk fakta yang selalu terjadi.~Menyatakan hubungan sebab akibat yang umum.~if dapat diganti when tanpa banyak mengubah makna.~If + Simple Present, Simple Present~If you heat ice, it melts. = Jika es dipanaskan, ia mencair.¦Plants die if they get no water. = Tanaman mati jika tidak mendapat air.¦If I drink coffee late, I can’t sleep. = Jika aku minum kopi malam, aku tidak bisa tidur.~Type 0 untuk kebenaran umum; type 1 untuk kemungkinan tertentu di masa depan.~If you heat ice, it will melted.~“Fakta: present, present.”~Selalu benar.~If it rains, the ground ___ wet.~gets`,
`Conditional 1~Pengandaian yang mungkin terjadi di masa depan.~Menyatakan rencana bersyarat.~Syaratnya nyata dan bisa terpenuhi.~If + Simple Present, will + V1~If I have time, I will call you. = Jika ada waktu, aku akan meneleponmu.¦She will pass if she studies. = Dia akan lulus jika belajar.¦If it rains, we won’t go. = Jika hujan, kami tidak pergi.~Type 1 mungkin; type 2 khayalan atau kecil kemungkinannya.~If I will have time.~“if tanpa will.”~Mungkin terjadi.~If he ___ (come), I will tell him.~comes`,
`Conditional 2~Pengandaian yang berlawanan dengan keadaan sekarang atau sangat kecil kemungkinannya.~Membayangkan situasi lain.~Bentuk lampau di sini tidak menunjuk masa lalu. Were lazim untuk semua subjek.~If + Simple Past, would + V1~If I had wings, I would fly. = Andai aku punya sayap, aku akan terbang.¦If I were you, I would rest. = Kalau aku jadi kamu, aku akan istirahat.¦She would travel if she were rich. = Dia akan bepergian andai dia kaya.~Type 2 tentang sekarang; type 3 tentang masa lalu.~If I would have money.~“Past + would.”~Tidak nyata saat ini.~If I ___ (be) a bird, I would sing.~were`,
`Conditional 3~Pengandaian tentang masa lalu yang tidak terjadi.~Menyatakan penyesalan atau kemungkinan lampau.~Faktanya kebalikan dari kalimat.~If + had + V3, would have + V3~If I had studied, I would have passed. = Andai aku belajar, aku sudah lulus.¦She would have come if she had known. = Dia pasti datang andai dia tahu.¦If we had left earlier, we would not have been late. = Andai berangkat lebih awal, kami tidak terlambat.~Type 2 berandai tentang sekarang; type 3 tentang yang sudah lewat.~If I would have studied.~“had V3, would have V3.”~Masa lalu tak bisa diubah.~If he had asked, I ___ (help).~would have helped`,
`Relative Clauses~Anak kalimat yang diawali who, which, that, whose, atau where.~Menggabungkan informasi tentang benda atau orang.~Tanpa koma berarti informasinya penting; dengan koma berarti tambahan.~noun + who/which/that/whose/where + clause~The girl who sings is my friend. = Gadis yang bernyanyi itu temanku.¦This is the book that I bought. = Ini buku yang kubeli.¦Bali, which is beautiful, attracts many people. = Bali, yang indah, menarik banyak orang.~who untuk orang, which untuk benda; that tidak dipakai setelah koma.~The man which I met.~“Orang who, benda which, milik whose.”~Letakkan dekat kata yang dijelaskan.~The boy ___ bag is red.~whose`,
`Noun Clauses~Anak kalimat yang berfungsi sebagai kata benda.~Memakai klausa sebagai subjek atau objek.~Susunannya seperti kalimat berita, bukan kalimat tanya.~that / what / where / whether + S + V~I know where she lives. = Aku tahu di mana dia tinggal.¦What he said is true. = Apa yang dia katakan itu benar.¦I wonder whether it will rain. = Aku bertanya-tanya apakah akan hujan.~Noun clause mengisi posisi benda; adjective clause menjelaskan benda.~I know where does she live.~“Kata tanya, subjek, lalu kerja.”~Tidak perlu do/does.~Tell me what ___. (you want / do you want)~you want`,
`Adjective Clauses~Anak kalimat yang berfungsi sebagai kata sifat; disebut juga relative clause.~Menerangkan kata benda dan mengetahui kapan kata hubung boleh dihapus.~Kata hubung yang menjadi objek boleh dihilangkan dalam klausa tanpa koma.~noun + (relative pronoun) + S + V~The film (that) we watched was good. = Film yang kami tonton bagus.¦I remember the day when we met. = Aku ingat hari saat kita bertemu.¦The person to whom I spoke was kind. = Orang yang kuajak bicara itu baik.~Bila kata hubung menjadi subjek, ia tidak boleh dihapus.~The book which I read it.~“Jangan ulang objeknya.”~Satu benda, satu penjelas yang jelas.~The house ___ I grew up.~where`,
`Reported Speech~Menyampaikan kembali ucapan orang dengan kata sendiri.~Mengubah tense, kata ganti, dan keterangan waktu.~Jika kata pelapor lampau, tense umumnya mundur satu tingkat. Fakta umum boleh tetap.~S + said (that) + S + V mundur~He said that he was tired. = Dia berkata bahwa dia lelah.¦She said she would come. = Dia berkata akan datang.¦They asked if I was ready. = Mereka bertanya apakah aku siap.~say tidak butuh objek orang; tell butuh (tell me).~He said me.~“Am jadi was, will jadi would.”~Sesuaikan kata ganti dan waktu.~“I can swim,” she said. She said she ___ swim.~could`,
`Direct & Indirect Speech~Direct mengutip persis; indirect melaporkan isinya.~Mengubah berita, tanya, dan perintah.~Direct memakai tanda petik. Pertanyaan tidak langsung memakai susunan berita; perintah memakai to.~asked if/WH + S + V; told + object + (not) to + V1~She asked, “Where is it?” → She asked where it was. = Dia bertanya di mana benda itu.¦He said, “Sit down.” → He told me to sit down. = Dia menyuruhku duduk.¦“Don’t go,” she said. → She told me not to go. = Dia melarangku pergi.~today menjadi that day; tomorrow menjadi the next day.~He asked where was it.~“Perintah: told to.”~Ubah sudut pandang.~“Do you like it?” → He asked ___ I liked it.~if`,
`Phrasal Verbs~Gabungan kata kerja dan partikel yang membentuk makna baru.~Memahami ungkapan sehari-hari.~Maknanya sering tidak bisa ditebak per kata. Sebagian bisa dipisah objek.~verb + particle~Please turn off the lamp. = Tolong matikan lampu.¦I am looking for my key. = Aku sedang mencari kunciku.¦Don’t give up. = Jangan menyerah.~Yang bisa dipisah: turn it off; yang tidak: look after her.~turn off it.~“Kata ganti di tengah” untuk yang bisa dipisah.~Hafalkan dalam kalimat.~look ___ a baby (merawat)~after`,
`Collocations~Pasangan kata yang lazim dipakai bersama.~Berbicara lebih alami.~Tidak selalu logis bila diterjemahkan langsung.~make/do/take/have + noun~I made a mistake. = Aku membuat kesalahan.¦She does her homework. = Dia mengerjakan PR.¦Let’s take a break. = Ayo istirahat.~make cenderung menghasilkan sesuatu; do melakukan tugas.~do a mistake.~“Catat sepasang, jangan satu kata.”~Kebiasaan bahasa menentukan pasangan.~___ a decision~make`,
`Word Formation~Membentuk kata baru dengan awalan dan akhiran.~Mengenali jenis kata.~Akhiran sering menunjukkan jenis kata.~noun: -tion, -ness, -ment; adjective: -ful, -less, -able; adverb: -ly; lawan: un-, in-, dis-~happy → happiness = bahagia → kebahagiaan¦care → careful, careless = peduli → hati-hati, ceroboh¦agree → disagree = setuju → tidak setuju~Imbuhan bisa mengubah jenis kata atau hanya maknanya.~unpossible; yang benar impossible.~“-ful penuh, -less tanpa.”~Kumpulkan keluarga kata.~Noun dari decide?~decision`,
`Narrative~Teks cerita yang menghibur dan memiliki konflik.~Memahami dan menulis cerita.~Struktur: orientation, complication, resolution, serta coda bila ada.~Simple Past + kata urutan~Once there lived a girl in a village. = Dahulu hiduplah seorang gadis di desa.¦Suddenly, she lost her way. = Tiba-tiba dia tersesat.¦Finally, she found her home. = Akhirnya dia menemukan rumahnya.~Recount menceritakan urutan pengalaman tanpa harus ada konflik.~Lupa penyelesaian.~“Kenalan, masalah, solusi.”~Konflik adalah inti cerita.~Bagian masalah disebut?~complication`,
`Analytical Exposition~Teks yang berpendapat bahwa sesuatu memang penting atau benar.~Menyusun argumen.~Struktur: thesis, arguments, reiteration.~Simple Present + firstly, moreover, therefore~Reading is important. = Membaca itu penting.¦Firstly, it improves vocabulary. = Pertama, ia menambah kosakata.¦Therefore, reading matters. = Karena itu, membaca berarti.~Analytical menegaskan pendapat; hortatory mendorong tindakan.~Argumen tanpa alasan atau bukti.~“Tesis, argumen, tegaskan.”~Tujuannya meyakinkan.~Bagian penutupnya?~reiteration`,
`Hortatory Exposition~Teks yang meyakinkan pembaca untuk melakukan sesuatu.~Memberi rekomendasi beralasan.~Struktur: thesis, arguments, recommendation.~should, must + V1~Littering harms our city. = Sampah sembarangan merusak kota.¦Moreover, it can cause floods. = Selain itu, bisa menyebabkan banjir.¦We should use trash bins. = Kita sebaiknya memakai tempat sampah.~Penutup hortatory berupa saran.~Menutup tanpa rekomendasi.~“Ujungnya should.”~Ajak bertindak.~Bagian terakhirnya?~recommendation`,
`Explanation~Teks yang menjelaskan bagaimana atau mengapa sesuatu terjadi.~Menjelaskan proses.~Struktur: general statement lalu sequenced explanation.~Simple Present, passive, then, as a result~Rain is part of the water cycle. = Hujan bagian dari siklus air.¦Water is heated by the sun. = Air dipanaskan matahari.¦Then, the vapour forms clouds. = Lalu uap membentuk awan.~Procedure memberi perintah; explanation memaparkan proses.~Memakai imperative.~“Pernyataan, lalu proses.”~Urutkan sebab akibat.~Rain ___ (form) from clouds.~forms`,
`News Item~Teks berita tentang peristiwa yang dianggap penting.~Memahami struktur berita.~Struktur: newsworthy event, background events, sources.~Simple Past, passive, said~A school library was opened on Monday. = Sebuah perpustakaan sekolah dibuka hari Senin.¦Many students attended the event. = Banyak siswa hadir.¦The principal said it would help them. = Kepala sekolah berkata itu akan membantu.~Berita menyampaikan peristiwa pokok lebih dulu, bukan cerita berurutan.~Mencampur opini pribadi.~“Peristiwa, latar, sumber.”~Utamakan fakta.~Bagian kutipan narasumber disebut?~sources`,
`Discussion~Teks yang membahas suatu isu dari dua sisi.~Menimbang argumen pro dan kontra.~Struktur: issue, arguments for, arguments against, conclusion.~on the one hand, however, in conclusion~Should students use phones? = Haruskah siswa memakai ponsel?¦Phones help them find information. = Ponsel membantu mencari informasi.¦However, they can be distracting. = Namun, bisa mengganggu.~Exposition membela satu sisi; discussion menampilkan dua sisi.~Hanya menulis satu pihak.~“Isu, pro, kontra, simpulan.”~Seimbang.~Kata untuk mempertentangkan?~however`
].forEach(english('Level 4 Intermediate'));
[`Tenses Review~Tinjauan cara memilih tense berdasarkan waktu dan aspek.~Memilih tense yang tepat dalam konteks.~Tentukan waktunya (lampau, kini, depan), lalu aspeknya: simple (fakta), continuous (proses), perfect (sudah, sampai titik tertentu), perfect continuous (durasi).~simple: V; continuous: be + V-ing; perfect: have + V3; perfect continuous: have been + V-ing~I work here. = Aku bekerja di sini.¦I have been working here since May. = Aku sudah bekerja di sini sejak Mei.¦By noon, I will have finished. = Menjelang siang, aku sudah akan selesai.~Present Perfect menekankan hasil; Perfect Continuous menekankan durasi.~I am knowing him for years.~“Kapan, lalu bagaimana.”~Penanda waktu membantu memilih.~She ___ (study) for two hours now.~has been studying`,
`Advanced Passive~Pasif dengan modal, infinitive, get, dan bentuk pelaporan.~Membuat kalimat formal yang objektif.~Sering dipakai dalam tulisan akademik dan berita.~modal + be + V3; It is said that …; S + is said to + V1; have/get + object + V3~The report must be submitted today. = Laporan harus dikumpulkan hari ini.¦He is believed to be abroad. = Dia diyakini berada di luar negeri.¦I had my hair cut. = Rambutku dipotongkan.~I cut my hair: sendiri; I had my hair cut: orang lain yang memotong.~It must submitted.~“Selalu ada be atau get/have.”~Pelaku boleh disembunyikan.~People say she is kind. → She is said ___ kind.~to be`,
`Advanced Conditionals~Variasi pengandaian tanpa selalu memakai if.~Memakai unless, provided that, dan bentuk inversi.~unless berarti jika tidak; provided that berarti asalkan.~Unless + S + V; Should/Were/Had + S …~Unless you hurry, you will be late. = Jika tidak bergegas, kamu akan terlambat.¦Had I known, I would have helped. = Andai aku tahu, aku sudah membantu.¦Should you need help, call me. = Jika perlu bantuan, teleponlah aku.~if not dan unless sering setara, tetapi tidak selalu.~Unless you don’t hurry (negatif ganda).~“Buang if, majukan kata bantu.”~Inversi terdengar formal.~___ I you, I would accept. (tanpa if)~Were`,
`Mixed Conditionals~Pengandaian yang mencampur waktu lampau dan sekarang.~Menghubungkan sebab dan akibat beda waktu.~Tentukan waktu syarat dan waktu akibat secara terpisah.~If + had V3, would + V1; If + V2, would have + V3~If I had slept early, I would not be tired now. = Andai aku tidur cepat, sekarang aku tidak lelah.¦If she were careful, she would not have dropped it. = Andai dia orang yang teliti, dia tidak akan menjatuhkannya.¦If I had taken that job, I would live in Jakarta. = Andai dulu kuambil pekerjaan itu, aku tinggal di Jakarta.~Type 3 keduanya lampau; mixed beda waktu.~Memaksakan satu pola untuk dua waktu.~“Lihat penanda now atau then.”~Syarat dan akibat punya waktu sendiri.~If I had studied, I ___ (be) a doctor now.~would be`,
`Inversion~Susunan kata kerja bantu sebelum subjek untuk penekanan.~Memakai inversi setelah ungkapan negatif.~Lazim dalam tulisan formal.~Never/Rarely/Not only + aux + S + V~Never have I seen such a view. = Belum pernah kulihat pemandangan seperti itu.¦Not only did she sing, but she also danced. = Dia tidak hanya bernyanyi, tetapi juga menari.¦Rarely do we meet. = Kami jarang bertemu.~Susunan biasa: I have never seen; inversi: Never have I seen.~Never I have seen.~“Negatif di depan, bantu maju.”~Untuk penekanan.~Seldom ___ he complain.~does`,
`Subjunctive~Bentuk kata kerja untuk tuntutan, saran, dan keinginan.~Memakai bentuk dasar setelah verb tertentu.~Setelah suggest, demand, recommend, insist, dan It is essential that, pakai V1 tanpa s.~S + demand that + S + V1~I suggest that he go now. = Aku menyarankan dia pergi sekarang.¦It is essential that she be present. = Penting bahwa dia hadir.¦I wish I were taller. = Andai aku lebih tinggi.~Indicative menyatakan fakta: he goes; subjunctive: that he go.~I demand that he goes (dalam gaya formal).~“Tuntutan: verb polos.”~Sering di bahasa formal.~They insisted that she ___ (stay).~stay`,
`Participle Clauses~Anak kalimat ringkas dengan participle.~Meringkas dua kalimat.~Subjek kedua klausa harus sama.~V-ing … (aktif); V3 … (pasif); Having + V3 (lebih dulu)~Walking home, I saw a cat. = Saat berjalan pulang, aku melihat kucing.¦Written in simple words, the book is easy. = Ditulis dengan kata sederhana, buku itu mudah.¦Having finished, she left. = Setelah selesai, dia pergi.~V-ing bermakna aktif; V3 bermakna pasif.~Walking home, the rain started (subjek menggantung).~“Subjek harus sama.”~Cek siapa pelakunya.~___ (tire), he went to bed.~Tired`,
`Reduced Relative Clauses~Relative clause yang dipendekkan.~Menghapus kata hubung dan to be.~Aktif menjadi V-ing; pasif menjadi V3.~noun + V-ing / V3~The man standing there is my uncle. = Pria yang berdiri di sana pamanku.¦The cake made by Mom is tasty. = Kue buatan Ibu enak.¦The girl in red is Sara. = Gadis berbaju merah itu Sara.~Relative clause penuh masih memuat who/which.~The man stand there.~“Buang who dan be.”~Perhatikan aktif atau pasif.~The letter ___ (send) yesterday arrived.~sent`,
`Complex Sentences~Kalimat dengan satu klausa utama dan minimal satu anak kalimat.~Menulis hubungan antargagasan.~Gunakan subordinator: because, although, when, if, while.~main clause + subordinate clause~I stayed because it rained. = Aku tinggal karena hujan.¦Although he is young, he is wise. = Walau muda, dia bijak.¦When I arrive, I will text you. = Saat tiba, aku akan mengirim pesan.~Compound menggabungkan dua klausa setara dengan and/but.~Because it rained. (berdiri sendiri)~“Anak kalimat butuh induk.”~Koma bila anak kalimat di depan.~___ she was ill, she came.~Although`,
`Parallel Structures~Unsur yang setara ditulis dengan bentuk yang sama.~Membuat kalimat rapi.~Berlaku pada daftar, perbandingan, dan pasangan both…and, either…or.~A, B, and C (bentuk sama)~I like reading, writing, and cooking. = Aku suka membaca, menulis, dan memasak.¦She is both smart and kind. = Dia pintar sekaligus baik.¦He wants to study and to travel. = Dia ingin belajar dan bepergian.~Kalimat tidak paralel terasa janggal walau maknanya terbaca.~I like reading, to write, and cook.~“Satu daftar, satu bentuk.”~Periksa tiap unsur.~She sings, dances, and ___ (paint).~paints`,
`Advanced Modals~Modal + have + V3 untuk dugaan dan penyesalan tentang masa lalu.~Menyatakan tingkat keyakinan.~must have: hampir pasti; might have: mungkin; can’t have: mustahil; should have: seharusnya.~modal + have + V3~She must have left. = Dia pasti sudah pergi.¦You should have told me. = Seharusnya kamu memberitahuku.¦He can’t have done it. = Tidak mungkin dia yang melakukannya.~should + V1 saran sekarang; should have + V3 penyesalan.~should of; yang benar should have.~“Lampau: have + V3.”~Pilih sesuai keyakinan.~The ground is wet. It ___ rained.~must have`,
`Advanced Phrasal Verbs~Phrasal verbs bermakna kiasan atau terdiri dari tiga kata.~Memahami ungkapan dalam diskusi dan kerja.~Phrasal verb tiga kata umumnya tidak dapat dipisah.~verb + particle + preposition~I can’t put up with the noise. = Aku tidak tahan dengan kebisingan itu.¦We have run out of time. = Kita kehabisan waktu.¦She came up with a great idea. = Dia mengemukakan ide bagus.~Dalam tulisan formal sering diganti satu kata: put up with menjadi tolerate.~I put it up with.~“Tiga kata tetap bersama.”~Pelajari dengan sinonimnya.~look forward ___ (menantikan)~to`,
`Idioms~Ungkapan yang maknanya berbeda dari arti kata per kata.~Memahami dan memakai idiom secukupnya.~Cocok untuk percakapan santai; kurang cocok untuk tulisan akademik.~idiom dipakai sebagai satu kesatuan~It’s a piece of cake. = Itu sangat mudah.¦Break a leg! = Semoga sukses!¦He was under the weather. = Dia kurang enak badan.~Idiom bermakna kiasan; collocation biasanya bermakna langsung.~Mengubah kata dalam idiom.~“Bayangkan ceritanya.”~Pahami konteks sebelum memakai.~once in a blue moon berarti?~sangat jarang`,
`Formal & Informal~Ragam bahasa sesuai situasi dan lawan bicara.~Menyesuaikan pilihan kata.~Formal menghindari singkatan dan slang; informal lebih santai.~formal: request, assist; informal: ask, help~I would like to request a meeting. = Saya ingin memohon pertemuan.¦Can we meet up? = Bisa ketemuan?¦I look forward to your reply. = Saya menantikan balasan Anda.~Formal bukan berarti rumit; tetap harus jelas.~Menulis gonna dalam email resmi.~“Pikirkan siapa pembacanya.”~Nada mengikuti hubungan.~Formal untuk “get”?~obtain`,
`Academic Vocabulary~Kosakata yang sering muncul dalam tulisan ilmiah.~Memahami dan menulis teks akademik.~Kelompokkan menurut fungsi: analisis, bukti, hubungan.~analyze, evidence, significant, however, furthermore~The data indicate a clear trend. = Data menunjukkan kecenderungan yang jelas.¦Furthermore, the method is simple. = Selain itu, metodenya sederhana.¦This finding is significant. = Temuan ini bermakna.~significant dalam statistik tidak sekadar berarti besar.~Memakai kata sulit tanpa paham maknanya.~“Kata, pasangan, contoh.”~Ketepatan lebih penting daripada panjang.~Sinonim formal “show”?~demonstrate`,
`Critical Reading~Membaca sambil menilai gagasan dan bukti.~Membedakan fakta, opini, dan bias.~Tanyakan: apa klaimnya, apa buktinya, siapa penulisnya, apa yang tidak disebut.~claim + evidence + reasoning~Everyone knows this is true. = Semua orang tahu ini benar (klaim tanpa bukti).¦A 2020 survey asked 500 students. = Survei 2020 menanyai 500 siswa (contoh rincian bukti).¦This may suggest a link. = Ini mungkin menunjukkan hubungan.~Pemahaman mencari isi; membaca kritis menilai isi.~Menganggap hubungan pasti berarti sebab.~“Klaim, bukti, celah.”~Jangan langsung percaya.~“Perhaps” menandakan apa?~ketidakpastian`,
`Reading Comprehension~Kemampuan memahami isi bacaan.~Menemukan ide pokok, detail, dan kesimpulan.~Skimming untuk gambaran umum, scanning untuk detail, lalu baca teliti bagian terkait.~main idea, detail, inference, vocabulary in context~Tom took an umbrella. = Tom membawa payung.¦We can infer it might rain. = Kita dapat menyimpulkan mungkin akan hujan.¦The topic sentence states the main idea. = Kalimat topik menyatakan ide pokok.~Inference tidak tertulis langsung, tetapi didukung teks.~Menjawab dari pengetahuan sendiri, bukan teks.~“Skim, scan, teliti.”~Cari bukti di teks.~Teknik mencari tanggal tertentu?~scanning`,
`Listening~Kemampuan memahami bahasa Inggris lisan.~Menangkap gagasan utama dan detail.~Baca pertanyaan dulu, dengarkan kata kunci, lalu periksa. Latihan dengan video atau audio yang boleh digunakan.~predict → listen → check~Could you say that again? = Bisa diulangi?¦The meeting starts at half past two. = Rapat mulai pukul 2.30.¦I’m afraid it’s cancelled. = Sayangnya dibatalkan.~Listening menuntut mengikuti kecepatan pembicara; reading bisa diulang sesuka hati.~Berhenti pada satu kata yang tidak dikenal.~“Tangkap inti dulu.”~Dengarkan lebih dari sekali.~half past two = pukul?~2.30`,
`Paragraph Writing~Menulis satu kesatuan gagasan.~Membuat paragraf yang runtut.~Satu paragraf memiliki satu ide utama.~topic sentence + supporting sentences + concluding sentence~Exercise is good for students. = Olahraga baik bagi siswa.¦For example, it helps them sleep. = Misalnya, membantu mereka tidur.¦In short, it is worth doing. = Singkatnya, layak dilakukan.~Paragraf membahas satu ide; esai terdiri dari beberapa paragraf.~Memasukkan dua topik sekaligus.~“Topik, dukungan, tutup.”~Jaga fokus.~Kalimat ide utama disebut?~topic sentence`,
`Essay Writing~Tulisan beberapa paragraf tentang satu tesis.~Menyusun esai yang terstruktur.~Rencanakan kerangka sebelum menulis, lalu revisi.~introduction (thesis) + body + conclusion~This essay discusses online learning. = Esai ini membahas pembelajaran daring.¦Firstly, it is flexible. = Pertama, ia fleksibel.¦To conclude, it has clear benefits. = Sebagai simpulan, manfaatnya jelas.~Esai ekspositori menjelaskan; argumentatif membela posisi.~Memberi ide baru di kesimpulan.~“Buka, isi, tutup.”~Tiap paragraf isi mendukung tesis.~Letak thesis statement?~introduction`,
`Argumentative Writing~Tulisan yang membela posisi dengan bukti.~Menyusun argumen dan sanggahan.~Akui pendapat lawan secara adil, lalu jawab dengan alasan.~claim + reason + evidence + counterargument + rebuttal~Schools should teach money skills. = Sekolah sebaiknya mengajarkan keterampilan keuangan.¦Some argue the schedule is full. = Sebagian berpendapat jadwal sudah penuh.¦However, it can be part of math. = Namun, bisa menjadi bagian matematika.~Discussion menimbang dua sisi; argumentatif memilih posisi.~Menyerang orang, bukan gagasan.~“Klaim, bukti, sanggah.”~Bukti harus dapat diperiksa.~Jawaban atas pendapat lawan disebut?~rebuttal`,
`Summary Writing~Ringkasan gagasan utama dengan kata sendiri.~Meringkas tanpa mengubah makna.~Baca, tandai ide pokok, tutup teks, lalu tulis ulang.~main idea + key points, tanpa opini~The writer explains why sleep matters. = Penulis menjelaskan pentingnya tidur.¦It supports memory and focus. = Tidur mendukung ingatan dan fokus.¦Overall, rest is essential. = Secara umum, istirahat itu penting.~Paraphrase mengulang satu bagian dengan panjang serupa; summary memendekkan.~Menyalin kalimat asli.~“Baca, tutup, tulis.”~Singkat dan setia pada isi.~Bolehkah menambah opini?~Tidak`
].forEach(english('Level 5 Upper Intermediate'));
[`Advanced Grammar~Struktur lanjutan untuk penekanan dan ketepatan.~Memakai cleft sentences.~Cleft memecah kalimat agar satu bagian menonjol.~It is/was + fokus + that/who …; What + S + V + is …~It was Dina who solved it. = Dinalah yang memecahkannya.¦What I need is time. = Yang kubutuhkan adalah waktu.¦It is in May that we graduate. = Pada bulan Mei kami lulus.~Kalimat biasa netral; cleft memberi fokus.~It was Dina which solved it.~“It … that menyorot.”~Pilih bagian yang ingin ditekankan.~___ I like is music.~What`,
`Advanced Sentences~Susunan kalimat bervariasi dengan beberapa klausa.~Menulis kalimat padat namun jelas.~Gabungkan klausa, frasa participle, dan appositive secukupnya.~appositive: noun, penjelas, + verb~Raka, my classmate, won the prize. = Raka, teman sekelasku, memenangkan hadiah.¦The more you practise, the better you get. = Makin sering berlatih, makin mahir.¦So tired was he that he fell asleep. = Saking lelahnya, dia tertidur.~Run-on menyambung dua kalimat tanpa penghubung.~I came, I saw him, we talked a long time, it rained.~“Variasi, tetapi jelas.”~Satu kalimat, satu inti.~The sooner, the ___. (lebih baik)~better`,
`Complex Vocabulary~Kosakata bernuansa halus dan bertingkat.~Memilih kata yang paling tepat.~Perhatikan makna, nada (connotation), dan pasangan katanya.~kata + connotation + collocation~She is thrifty. = Dia hemat (bernada positif).¦He is stingy. = Dia pelit (bernada negatif).¦The evidence is compelling. = Buktinya sangat meyakinkan.~Sinonim tidak selalu dapat saling menggantikan.~Memilih kata hanya karena terdengar rumit.~“Arti, nada, pasangan.”~Cek contoh pemakaian.~Kata positif untuk hemat?~thrifty`,
`Academic English~Ragam bahasa di lingkungan akademik.~Menyampaikan gagasan secara objektif dan hati-hati.~Gunakan hedging agar klaim sesuai bukti.~may, might, suggests, tends to, appears~The results suggest a relationship. = Hasil menunjukkan adanya hubungan.¦This may be due to stress. = Ini mungkin akibat stres.¦Further research is needed. = Perlu penelitian lanjutan.~prove jauh lebih kuat daripada suggest.~Klaim mutlak seperti “This proves everything”.~“Bukti menentukan kekuatan kata.”~Hindari singkatan.~Kata hati-hati pengganti “is”?~may be`,
`Business English~Bahasa Inggris untuk pekerjaan.~Menulis email dan berbicara dalam rapat.~Jelas, singkat, dan sopan.~salam + tujuan + rincian + permintaan + penutup~Dear Ms. Lee, = Yth. Ibu Lee,¦I am writing to confirm our meeting. = Saya menulis untuk mengonfirmasi rapat kita.¦Could you send the file by Friday? = Bisakah berkasnya dikirim paling lambat Jumat?~by Friday: paling lambat Jumat; until Friday: berlangsung sampai Jumat.~Please to send.~“Tujuan di kalimat pertama.”~Sebut tenggat dengan jelas.~I look forward to ___ (hear) from you.~hearing`,
`Academic Writing~Penulisan ilmiah yang terstruktur dan bersumber.~Menulis laporan dan mencantumkan sumber.~Struktur umum: introduction, method, results, discussion. Gagasan orang lain wajib diberi sitasi.~claim + evidence + citation~This study examines study habits. = Studi ini meneliti kebiasaan belajar.¦The data were collected online. = Data dikumpulkan secara daring.¦These findings have limitations. = Temuan ini memiliki keterbatasan.~Paraphrase tetap membutuhkan sitasi.~Menyalin tanpa menyebut sumber.~“Pinjam gagasan, sebut pemiliknya.”~Ikuti gaya sitasi dari dosen.~Bagian yang menafsirkan hasil?~discussion`,
`Argumentative Essays~Esai panjang yang membela tesis.~Membangun argumen yang kuat dan adil.~Urutkan alasan dari yang jelas, sertakan bantahan, lalu tegaskan posisi.~thesis → reasons → counterargument → rebuttal → conclusion~Public libraries deserve more funding. = Perpustakaan umum layak mendapat dana lebih.¦Admittedly, budgets are limited. = Memang anggaran terbatas.¦Nevertheless, the benefits are wide. = Namun manfaatnya luas.~Fakta mendukung; tesis harus bisa diperdebatkan.~Generalisasi dari satu contoh.~“Akui, lalu jawab.”~Tesis satu kalimat jelas.~Kata untuk mengakui pihak lawan?~Admittedly`,
`Critical Analysis~Menilai kekuatan dan kelemahan suatu karya atau argumen.~Menganalisis, bukan hanya meringkas.~Bahas tujuan, bukti, asumsi, dan dampak, lalu beri penilaian beralasan.~point + evidence + analysis~The author relies on one survey. = Penulis mengandalkan satu survei.¦This assumes all students have internet. = Ini berasumsi semua siswa punya internet.¦Therefore, the conclusion is limited. = Jadi, simpulannya terbatas.~Summary menyampaikan isi; analysis menilai.~Hanya menulis suka atau tidak suka.~“Apa, bagaimana, lalu kenapa penting.”~Sertakan bukti.~Anggapan yang tidak dinyatakan disebut?~assumption`,
`Text Interpretation~Memahami makna tersirat dalam teks.~Menafsirkan nada, tujuan, dan sudut pandang.~Perhatikan pilihan kata dan konteks. Tafsiran harus didukung bukti dari teks.~clue + context → interpretation~“Great, another delay.” = “Bagus, tertunda lagi.” (sindiran)¦The room was silent and cold. = Ruangan sunyi dan dingin (suasana tegang).¦She forced a smile. = Dia memaksakan senyum.~Makna literal berbeda dari makna tersirat.~Menafsirkan tanpa bukti.~“Tunjuk katanya.”~Tanyakan mengapa kata itu dipilih.~Nada “Great, another delay” adalah?~sarcastic`,
`Advanced Reading~Membaca teks panjang dan kompleks.~Mengikuti alur argumen dan sintesis.~Petakan tiap paragraf, kenali kata penanda hubungan, lalu hubungkan antargagasan.~contrast: however; cause: thus; addition: moreover~Costs fell; however, demand did not rise. = Biaya turun; namun permintaan tidak naik.¦Thus, price is not the only factor. = Jadi, harga bukan satu-satunya faktor.¦Moreover, habits matter. = Selain itu, kebiasaan berpengaruh.~Membaca cepat mencari inti; membaca mendalam menimbang hubungan.~Melewatkan kata seperti not atau however.~“Satu paragraf, satu catatan.”~Ikuti kata penghubung.~“Thus” menandakan?~akibat atau simpulan`,
`Advanced Listening~Memahami ceramah, diskusi, dan percakapan cepat.~Menangkap sikap, struktur, dan makna tersirat.~Catat kata kunci, bukan kalimat penuh. Perhatikan penanda perubahan arah.~prediksi → dengar penanda → catat → periksa~The key point is cost. = Poin utamanya biaya.¦That said, there are risks. = Meski begitu, ada risiko.¦I’m not entirely convinced. = Aku belum sepenuhnya yakin.~Mendengar detail berbeda dari menangkap sikap pembicara.~Menulis semua kata sehingga tertinggal.~“Catat ide, bukan kalimat.”~Dengar penanda wacana.~“That said” menandakan?~pertentangan`,
`Presentation~Penyampaian informasi secara terstruktur di depan audiens.~Membuka, menjelaskan, dan menutup presentasi.~Beri peta isi di awal dan tandai setiap perpindahan bagian.~opening + outline + points + summary + Q&A~Today I’ll talk about sleep. = Hari ini saya akan membahas tidur.¦Let’s move on to the next point. = Mari lanjut ke poin berikutnya.¦Are there any questions? = Ada pertanyaan?~Presentasi menjelaskan; pidato sering membujuk atau menginspirasi.~Membaca slide kata demi kata.~“Beri tahu, jelaskan, ringkas.”~Satu slide satu gagasan.~Lengkapi: Let’s move ___ to the next part.~on`,
`Public Speaking~Berbicara di depan orang banyak.~Berbicara dengan jelas dan percaya diri.~Kenali audiens, latih jeda, dan jaga kontak mata.~hook + message + examples + closing~Have you ever felt nervous? = Pernahkah kamu merasa gugup?¦Let me share a story. = Izinkan saya berbagi cerita.¦Thank you for listening. = Terima kasih sudah mendengarkan.~Public speaking mencakup pidato; presentasi lebih berfokus pada materi.~Berbicara terlalu cepat.~“Jeda itu teman.”~Satu pesan utama.~Kalimat pembuka penarik perhatian disebut?~hook`,
`Debate~Adu argumen secara teratur tentang suatu mosi.~Menyampaikan argumen dan sanggahan.~Serang gagasannya, bukan orangnya. Dengarkan sebelum membantah.~point + reason + example + link~We support this motion. = Kami mendukung mosi ini.¦That argument overlooks cost. = Argumen itu mengabaikan biaya.¦Let me respond to that. = Izinkan saya menanggapinya.~Debat berpihak; diskusi mencari pemahaman bersama.~Menyerang pribadi.~“PREL: point, reason, example, link.”~Sanggah dengan alasan.~Topik yang diperdebatkan disebut?~motion`,
`Formal Discussion~Pertukaran pendapat secara santun dalam forum.~Menyela, menambahkan, dan menyimpulkan dengan sopan.~Gunakan ungkapan yang melunakkan ketidaksetujuan.~acknowledge + view + invite~May I add something? = Boleh saya menambahkan?¦I take your point, but … = Saya paham poin Anda, tetapi …¦What do you think, Maya? = Bagaimana pendapatmu, Maya?~Lebih kooperatif daripada debat.~“You are wrong” terlalu keras.~“Akui dulu, baru berbeda.”~Beri giliran orang lain.~Cara sopan meminta menambahkan?~May I add something?`,
`TOEFL~Tes kemampuan bahasa Inggris akademik dari ETS.~Mengenali format TOEFL iBT dan cara berlatih.~Ada empat bagian: Reading, Listening, Speaking, Writing. Sejak 21 Januari 2026, skor memakai skala 1–6, dan Reading serta Listening bersifat adaptif. Cek situs ETS karena format dapat berubah.~skor keseluruhan = rata-rata empat bagian, dibulatkan ke 0,5 terdekat~Read the passage carefully. = Bacalah teks dengan cermat.¦I agree for two reasons. = Saya setuju karena dua alasan.¦The lecturer explains the process. = Dosen menjelaskan prosesnya.~TOEFL dan IELTS berbeda format dan skala skor; pilih sesuai syarat tujuanmu.~Berlatih dengan buku format lama.~“Cek format, latih tiap bagian.”~Pakai materi resmi terbaru.~Skala skor baru TOEFL iBT?~1 sampai 6`,
`IELTS~Tes bahasa Inggris untuk studi, kerja, atau migrasi.~Mengenali bagian tes dan strategi dasar.~Ada Listening, Reading, Writing, dan Speaking. Pilih jenis tes (misalnya Academic atau General Training) sesuai syarat tujuan, lalu cek situs resmi.~hasil dinyatakan dalam band 0–9~In my opinion, this trend is positive. = Menurutku tren ini positif.¦The chart shows a steady rise. = Grafik menunjukkan kenaikan stabil.¦Let me think for a moment. = Izinkan saya berpikir sebentar.~IELTS memakai band 0–9; TOEFL iBT kini memakai 1–6.~Menghafal jawaban Speaking.~“Jawab, jelaskan, contohkan.”~Latihan berbatas waktu.~Skala band tertinggi IELTS?~9`,
`English for University~Bahasa Inggris untuk kegiatan kuliah.~Bertanya kepada dosen, membaca jurnal, dan berkolaborasi.~Sopan, jelas, dan sebut konteks mata kuliah.~request: Could I …?; email: subject + salam + keperluan~Could I ask about the assignment? = Boleh saya bertanya tentang tugasnya?¦When is the deadline? = Kapan batas waktunya?¦Let’s divide the work. = Ayo bagi pekerjaannya.~Bahasa kampus lebih formal daripada obrolan teman.~Mengirim email tanpa subjek dan nama.~“Siapa, kelas apa, perlu apa.”~Jelas dan santun.~“Batas waktu” dalam bahasa Inggris?~deadline`,
`Communication~Bertukar pesan secara efektif dalam bahasa Inggris.~Memastikan pemahaman dan menjaga percakapan.~Minta pengulangan atau klarifikasi tanpa ragu; parafrase untuk mengecek.~clarify: Do you mean …?; keep going: What about you?~Do you mean tomorrow? = Maksudmu besok?¦Sorry, I didn’t catch that. = Maaf, aku tidak menangkapnya.¦What about you? = Kalau kamu?~Kelancaran berbeda dari ketepatan; keduanya perlu dilatih.~Diam karena takut salah.~“Tanya kalau ragu.”~Pesan sampai lebih penting daripada sempurna.~Cara menanyakan maksud?~Do you mean …?`,
`Writing & Editing~Menulis lalu memperbaiki naskah secara bertahap.~Menyunting isi, susunan, dan bahasa.~Periksa gagasan dulu, baru paragraf, kalimat, dan ejaan.~draft → revise → edit → proofread~This sentence is too long. = Kalimat ini terlalu panjang.¦Remove the repeated words. = Hapus kata yang berulang.¦Check the verb agreement. = Periksa kesesuaian kata kerja.~Revising mengubah isi dan susunan; proofreading mencari salah kecil.~Menyunting ejaan sebelum isi beres.~“Besar dulu, kecil kemudian.”~Baca ulang dengan suara.~Tahap terakhir penulisan?~proofreading`
].forEach(english('Level 6 Advanced'));
/* VIDEO: kunci sama seperti MAT. {id:'YOUTUBE_VIDEO_ID_DI_SINI',judul:'',channel:'',deskripsi:''} */
const VID={};
let done=[];try{done=JSON.parse(localStorage.getItem('hlh_study'))||[]}catch(e){}
let p=[];
const b=(label,v,x='')=>`<button class="gcard" data-v="${esc(v)}"><b>${esc(label)}</b><small>${x}</small></button>`;
function r(){const[s,g,m]=p,el=$('#st');let h=p.length?'<button class="btn ghost sm" data-up>← Sebelumnya</button>':'';
if(!s)h+='<div class="hubg">'+Object.keys(D).map(k=>b(k,k)).join('')+'</div>';
else if(!g)h+='<div class="hubg">'+Object.keys(D[s]).map(k=>{const a=D[s][k].split(';'),n=a.filter(x=>done.includes(k+'|'+x)).length;return b(k,k,n+'/'+a.length+' selesai')}).join('')+'</div>';
else if(!m)h+='<div class="hubg">'+D[s][g].split(';').map(x=>b(x,x,done.includes(g+'|'+x)?'✅ Selesai':MAT[g+'|'+x]?'📖 Tersedia':'Segera')).join('')+'</div>';
else{const k=g+'|'+m,v=(VID[k]||[]).filter(x=>/^[\w-]{11}$/.test(x.id));
h+=`<div class="card"><h2>${esc(m)}</h2>${MAT[k]||'<p>Materi ini belum ditulis. Segera hadir ♡</p>'}</div><div class="card"><h3>🎬 Video</h3>${v.map(x=>`<h4>${esc(x.judul)}</h4><p>${esc(x.channel)} · ${esc(x.deskripsi)}</p><iframe class="vid" loading="lazy" allowfullscreen title="${esc(x.judul)}" src="https://www.youtube-nocookie.com/embed/${x.id}"></iframe><a href="https://www.youtube.com/watch?v=${x.id}" target="_blank" rel="noopener">Buka di YouTube</a>`).join('')||'<p>Video pembelajaran akan segera tersedia ♡</p>'}</div><div class="card"><h3>📝 Kuis</h3>${QG.includes(g)?'<button class="btn sm" data-quiz>Buka kuis jenjang ini</button>':'<p>Bank soal belum tersedia.</p>'}</div>`;
if(MAT[k])h+=`<button class="btn" data-done>${done.includes(k)?'✅ Selesai':'Tandai selesai'}</button>`}
el.innerHTML=h}
$('#st').onclick=e=>{const t=e.target.closest('button');if(!t)return;
if(t.hasAttribute('data-quiz')){KL=p[1];Q=null;return tab('quiz')}
if(t.hasAttribute('data-up'))p.pop();else if(t.hasAttribute('data-done')){const k=p[1]+'|'+p[2];done=done.includes(k)?done.filter(x=>x!==k):[...done,k];try{localStorage.setItem('hlh_study',JSON.stringify(done))}catch(x){toast('Progres tidak bisa disimpan di browser ini')}}else p.push(t.dataset.v);r()};
r();
/* ===== DASHBOARD, TIMER, TARGET, TIPS ===== */
let X={last:null,log:[],day:'',goals:[]};
try{X=Object.assign(X,JSON.parse(localStorage.getItem('hlh_study2')))}catch(e){try{if(localStorage.getItem('hlh_study2_cadangan')===null)localStorage.setItem('hlh_study2_cadangan',localStorage.getItem('hlh_study2'))}catch(x){}}
const keep=()=>{try{localStorage.setItem('hlh_study2',JSON.stringify(X))}catch(e){toast('Progres tidak bisa disimpan di browser ini')}};
const today=()=>new Date().toLocaleDateString('sv');
const subj=g=>Object.keys(D).find(s=>D[s][g]);
function tab(n){['dash','mat','quiz','focus','tips'].forEach(k=>{$('#p-'+k).hidden=k!==n;$(`[data-tab="${k}"]`).classList.toggle('ghost',k!==n)});if(n==='dash')dash();if(n==='focus')goals();if(n==='quiz'&&!Q)menu()}
$('#sTabs').onclick=e=>{const t=e.target.closest('[data-tab]');if(t)tab(t.dataset.tab)};
const base=r;r=()=>{base();const[s,g,m]=p;if(m&&MAT[g+'|'+m]){X.last=[s,g,m];X.log=[{t:m,g,d:today()},...X.log.filter(x=>x.t!==m||x.g!==g)].slice(0,10);keep()}};
function dash(){const d=new Date(),j=d.getHours(),l=X.last,q=['Sedikit demi sedikit tetap kemajuan ♡','Salah itu bagian dari belajar.','Satu topik hari ini sudah berarti.','Kamu boleh pelan, asal terus melangkah.'];
const next=l&&D[l[0]][l[1]].split(';').find(x=>x!==l[2]&&!done.includes(l[1]+'|'+x));
const bars=Object.keys(D).map(s=>{const all=Object.entries(D[s]).flatMap(([g,v])=>v.split(';').map(x=>g+'|'+x)),n=all.filter(k=>done.includes(k)).length;return `<p>${s}: ${n}/${all.length} materi selesai</p><progress max="${all.length}" value="${n}"></progress>`}).join('');
$('#p-dash').innerHTML=`<div class="card"><h3>Selamat ${j<11?'pagi':j<15?'siang':j<18?'sore':'malam'}, selamat belajar ♡</h3><p>${d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</p><p><em>${q[d.getDate()%q.length]}</em></p><div class="mrow">${Object.keys(D).map(s=>`<button class="btn sm" data-s="${s}">${s}</button>`).join('')}</div></div>
<div class="card"><h3>Lanjutkan belajar</h3>${l?`<p>Jenjang: ${esc(l[1])}<br>Terakhir dibuka: ${esc(l[2])}</p><button class="btn sm" data-o="${esc(l[2])}">Buka lagi</button> ${next?`<p>Rekomendasi berikutnya:</p><button class="btn ghost sm" data-o="${esc(next)}">${esc(next)}</button>`:''}`:'<p>Pilih mata pelajaran untuk memulai.</p>'}</div>
<div class="card"><h3>Progres</h3>${bars}<p>Target hari ini: ${X.day===today()?X.goals.length:0}/5</p><p>Kuis dikerjakan: ${(X.quiz||[]).length}</p>${(X.quiz||[]).length?window.HLHHist.html({scope:'kuis',unit:'kuis',items:X.quiz.map((x,i)=>({key:i,date:x.d,body:`<div>${subj(x.k||'SD Kelas 4')} · ${x.k||'SD Kelas 4'} · nilai ${x.n}</div>`})).reverse()}):''}</div>
<div class="card"><h3>Riwayat belajar</h3>${window.HLHHist.html({scope:'belajar',unit:'materi',empty:'Belum ada riwayat belajar ♡',items:X.log.map(x=>({key:x.g+x.t,date:x.d,body:`<div>${esc(x.g)} · ${esc(x.t)}</div>`})).reverse()})}<small>Progres hanya tersimpan di browser dan perangkat ini.</small></div>`}
$('#p-dash').onclick=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.s)p=[t.dataset.s];else p=[subj(X.last[1]),X.last[1],t.dataset.o];r();tab('mat')};
function goals(){if(X.day!==today()){X.day=today();X.goals=[]}$('#goals').innerHTML=['Menyelesaikan satu materi','Menyelesaikan satu kuis','Menghafal 10 kosakata','Memahami 5 rumus matematika','Menonton satu video pembelajaran'].map((x,n)=>`<p><label><input type="checkbox" data-g="${n}"${X.goals.includes(n)?' checked':''}> ${x}</label></p>`).join('')}
$('#goals').onchange=e=>{const n=+e.target.dataset.g;X.goals=e.target.checked?[...X.goals,n]:X.goals.filter(v=>v!==n);keep()};
let rest=false,total=1500,left=1500,end=0,iv=0,ac;
const mins=id=>Math.min(180,Math.max(1,+$(id).value||1));
const show=()=>{$('#tShow').textContent=Math.floor(left/60)+':'+pad(left%60);$('#tBar').value=1-left/total;$('#tMode').textContent=rest?'Istirahat':'Belajar'};
function set(isRest){clearInterval(iv);iv=0;rest=isRest;total=left=mins(rest?'#tRest':'#tWork')*60;$('#tGo').textContent='Start';show()}
function beep(){if(!ac)return;const o=ac.createOscillator();o.connect(ac.destination);o.frequency.value=660;o.start();o.stop(ac.currentTime+.6)}
function tick(){left=Math.max(0,Math.ceil((end-Date.now())/1000));show();if(left)return;beep();const was=rest,m=was?'Istirahat selesai. Yuk belajar lagi ♡':'Sesi belajar selesai. Saatnya istirahat ♡';set(!was);$('#tMsg').textContent=m;toast(m);if($('#tPomo').checked)start()}
function start(){end=Date.now()+left*1000;iv=setInterval(tick,250);$('#tGo').textContent='Pause'}
$('#tGo').onclick=()=>{try{ac=ac||new AudioContext();ac.resume()}catch(e){}$('#tMsg').textContent='';if(iv){clearInterval(iv);iv=0;$('#tGo').textContent='Resume'}else start()};
$('#tReset').onclick=()=>{$('#tMsg').textContent='';set(false)};
$('#tWork').onchange=$('#tRest').onchange=()=>set(rest);
$('#tPick').onclick=e=>{const m=e.target.dataset.m;if(m){$('#tWork').value=m;set(false)}};
$('#tPomo').onchange=e=>{if(e.target.checked){$('#tWork').value=25;$('#tRest').value=5;set(false)}};
/* teknik~pengertian~cara~contoh~kesalahan */
$('#p-tips').innerHTML='<div class="card"><h3>Study Smart, Not Just Hard</h3>'+[
'Active Recall~Mengingat tanpa melihat catatan.~Tutup buku, tulis yang kamu ingat, lalu cocokkan.~Sebutkan rumus luas trapesium dari ingatan.~Hanya membaca ulang.',
'Spaced Repetition~Mengulang dengan jeda yang makin panjang.~Ulangi besok, lalu 3 hari, lalu seminggu kemudian.~Kosakata hari Senin diulang Selasa dan Jumat.~Mengulang semua semalam sebelum ujian.',
'Pomodoro Technique~Fokus singkat diselingi istirahat.~Belajar 25 menit, istirahat 5 menit.~Satu sesi untuk satu topik.~Istirahat sambil bermain HP hingga lupa waktu.',
'Mind Mapping~Peta gagasan bercabang.~Tulis topik di tengah, lalu buat cabang.~Tenses: lampau, sekarang, depan.~Menulis paragraf panjang di cabang.',
'Feynman Technique~Belajar dengan menjelaskan secara sederhana.~Jelaskan seperti kepada anak kecil, temukan bagian yang macet, pelajari lagi.~Jelaskan pecahan memakai potongan kue.~Memakai istilah yang belum dipahami.',
'Practice Testing~Menguji diri sebelum ujian.~Kerjakan soal tanpa melihat jawaban.~Kerjakan latihan mini, baru buka kuncinya.~Membuka kunci sebelum mencoba.',
'Catatan ringkas~Rangkuman pendek dengan kata sendiri.~Tulis inti, rumus, dan satu contoh.~Satu kartu untuk satu tense.~Menyalin seluruh buku.',
'Contoh soal~Mempelajari langkah penyelesaian.~Coba dulu, lalu bandingkan langkahnya.~Kerjakan ulang contoh dengan angka lain.~Menghafal jawabannya saja.',
'Mengulang berkala~Meninjau materi secara terjadwal.~Sisihkan waktu tetap tiap minggu.~Sabtu pagi meninjau materi seminggu.~Hanya mengulang materi yang sudah dikuasai.',
'Bagian kecil~Memecah materi besar.~Buat daftar subtopik, selesaikan satu per satu.~Trigonometri: rasio, sudut istimewa, identitas.~Mempelajari satu bab sekaligus.'
].map(x=>{const[n,a,b,c,d]=x.split('~');return `<details><summary>${n}</summary><p>${a}</p><p><b>Cara:</b> ${b}</p><p><b>Contoh:</b> ${c}</p><p><b>Hindari:</b> ${d}</p></details>`}).join('')+'</div><div class="card"><h3>Cara meningkatkan fokus</h3><ul>'+['Tentukan satu target sebelum mulai.','Siapkan meja yang rapi.','Jauhkan HP dari jangkauan.','Matikan notifikasi.','Atur waktu istirahat.','Kerjakan satu hal saja.','Pastikan cahaya cukup.','Pilih musik tenang bila membantu.','Jaga waktu tidur.','Sediakan air minum.'].map(x=>`<li>${x}</li>`).join('')+'</ul></div>';
set(false);dash();
/* ===== BANK SOAL & KUIS =====
   Pilihan ganda: topik~soal~jawaban benar~salah~salah~salah~pembahasan
   Esai (jawaban angka): topik~soal~jawaban~pembahasan */
const RAW={easy:[[
'Bilangan cacah & nilai tempat~Nilai angka 7 pada 4.725 adalah …~700~7~70~7.000~Angka 7 ada di tempat ratusan.',
'Membaca & menulis bilangan~6.045 dibaca …~enam ribu empat puluh lima~enam ribu empat ratus lima~enam ratus empat puluh lima~enam ribu empat ratus lima puluh~Ratusannya 0, jadi tidak disebut.',
'Membandingkan & mengurutkan bilangan~Bilangan terbesar adalah …~3.910~3.901~3.190~3.091~Ribuan sama, lalu bandingkan ratusan dan puluhan.',
'Penjumlahan & pengurangan~1.250 + 2.340 = …~3.590~3.490~3.580~4.590~Jumlahkan sesuai nilai tempat.',
'Perkalian & pembagian~8 × 7 = …~56~54~48~63~Delapan kelompok berisi tujuh.',
'Pecahan sederhana~Kue dibagi 4 sama besar, dimakan 1. Bagian yang dimakan …~1/4~1/3~3/4~4/1~Diambil 1 dari seluruh 4 bagian.',
'Faktor & kelipatan~Faktor dari 10 adalah …~5~3~4~6~10 habis dibagi 5.',
'Sudut & jenisnya~Besar sudut siku-siku …~90°~45°~180°~60°~Sudut siku-siku seperti pojok buku.',
'Satuan baku & konversi~2 m = … cm~200~20~2.000~120~1 m = 100 cm.',
'Garis sejajar & berpotongan~Dua rel kereta yang lurus bersifat …~sejajar~berpotongan~tegak lurus~melengkung~Jaraknya tetap dan tidak bertemu.'
],[
'Penjumlahan & pengurangan~2.375 + 1.400 = …~3775~Jumlahkan ribuan, ratusan, puluhan, satuan.',
'Perkalian & pembagian~9 × 12 = …~108~9×10 = 90 dan 9×2 = 18.',
'Satuan baku & konversi~5 m = … cm~500~5 × 100.',
'Perkalian & pembagian~84 ÷ 7 = …~12~Karena 12 × 7 = 84.',
'Pecahan sederhana~Pizza dibagi 8, dimakan 4. Bagian yang tersisa?~1/2~Sisa 4/8 = 1/2.'
]],medium:[[
'Operasi hitung campuran~6 + 4 × 5 = …~26~50~29~15~Kali dikerjakan lebih dulu.',
'FPB & KPK~KPK dari 4 dan 10 …~20~40~2~14~Kelipatan sama yang terkecil.',
'FPB & KPK~FPB dari 16 dan 24 …~8~4~48~2~Faktor sama yang terbesar.',
'Pecahan senilai~Pecahan senilai dengan 2/3 …~8/12~4/9~3/4~6/12~Atas dan bawah dikali 4.',
'Membandingkan pecahan~Pecahan terbesar …~1/2~1/3~1/5~1/8~Pembilang sama: penyebut terkecil paling besar.',
'Desimal dasar~4/10 dalam desimal …~0,4~4,0~0,04~0,14~Empat persepuluhan.',
'Keliling & luas bangun datar~Keliling persegi bersisi 9 cm …~36 cm~81 cm~18 cm~27 cm~4 × 9.',
'Keliling & luas bangun datar~Luas persegi panjang 7 cm × 4 cm …~28 cm²~22 cm²~11 cm²~14 cm²~Panjang × lebar.',
'Pengukuran panjang, berat, waktu~09.20 ditambah 45 menit …~10.05~09.65~10.15~09.55~40 menit ke 10.00, lalu 5 menit.',
'Data & diagram~1 gambar = 10 buku. 6 gambar = … buku~60~16~6~600~6 × 10.'
],[
'Operasi hitung campuran~25 + 60 ÷ 5 = …~37~Bagi dulu: 12, lalu tambah 25.',
'FPB & KPK~KPK dari 9 dan 12?~36~Kelipatan sama terkecil.',
'FPB & KPK~FPB dari 27 dan 45?~9~Faktor sama terbesar.',
'Keliling & luas bangun datar~Keliling persegi panjang 12 cm × 7 cm (cm)?~38~2 × (12+7).',
'Satuan baku & konversi~2 jam 30 menit = … menit~150~2×60 + 30.'
]],hard:[[
'Bilangan cacah & nilai tempat~3 ribuan + 15 ratusan + 2 satuan = …~4.502~3.152~4.052~3.502~15 ratusan = 1.500.',
'Penjumlahan & pengurangan~4.000 pensil, terjual 1.275, datang 500. Sisanya …~3.225~2.725~2.225~3.775~4.000 − 1.275 + 500.',
'Perkalian & pembagian~6 kotak berisi 24 kue dibagi ke 9 anak. Tiap anak …~16~18~15~135~144 ÷ 9.',
'Operasi hitung campuran~48 ÷ (2 + 6) × 3 = …~18~2~42~9~Kurung dulu, lalu dari kiri.',
'FPB & KPK~Lampu menyala tiap 6 dan 8 detik. Bersama lagi setelah … detik~24~14~48~2~KPK 6 dan 8.',
'FPB & KPK~36 apel dan 48 jeruk dibagi rata. Keranjang terbanyak …~12~6~24~4~FPB 36 dan 48.',
'Membandingkan pecahan~Urutan dari terkecil …~1/4, 1/2, 3/4~1/2, 1/4, 3/4~3/4, 1/2, 1/4~1/4, 3/4, 1/2~Samakan penyebut menjadi 4.',
'Keliling & luas bangun datar~Keliling persegi 32 cm. Luasnya …~64 cm²~32 cm²~1.024 cm²~16 cm²~Sisi 8, luas 8 × 8.',
'Satuan baku & konversi~1 kg 250 g + 800 g = …~2.050 g~1.330 g~2.250 g~9.250 g~1.250 + 800.',
'Sudut & jenisnya~Sudut jarum jam pukul 4.00 termasuk …~tumpul~lancip~siku-siku~lurus~Besarnya 120°.'
],[
'Perkalian & pembagian~3 dus berisi 125 permen, dibagikan 89. Sisa?~286~375 − 89.',
'Keliling & luas bangun datar~Keliling persegi panjang 30 cm, panjang 9 cm. Luas (cm²)?~54~Lebar 15 − 9 = 6.',
'Operasi hitung campuran~Uang 20.000 untuk 4 buku seharga 3.500. Kembalian?~6.000~20.000 − 14.000.',
'Membandingkan & mengurutkan bilangan~Bilangan 4 angka terbesar dikurangi terkecil dari 2, 0, 8, 5 (tidak diawali 0)?~6462~8.520 − 2.058.',
'FPB & KPK~Pita 40 cm dan 56 cm dipotong sama panjang tanpa sisa. Panjang potongan terbesar (cm)?~8~FPB 40 dan 56.'
]]};
Object.entries({easy:[[
'Bilangan cacah & nilai tempat~Angka 3 pada 3.182 menempati tempat …~ribuan~ratusan~puluhan~satuan~Angka paling kiri dari empat angka adalah ribuan.',
'Membaca & menulis bilangan~“Lima ribu tiga puluh” ditulis …~5.030~5.300~530~5.003~Ratusan dan satuan diisi 0.',
'Membandingkan & mengurutkan bilangan~Tanda yang tepat: 2.019 … 2.190~<~>~=~+~Ratusan 0 lebih kecil dari 1.',
'Penjumlahan & pengurangan~900 − 425 = …~475~485~575~525~Periksa: 475 + 425 = 900.',
'Perkalian & pembagian~45 ÷ 5 = …~9~8~7~40~Karena 9 × 5 = 45.',
'Operasi hitung campuran~10 − 3 + 2 = …~9~5~15~11~Setingkat, kerjakan dari kiri.',
'Faktor & kelipatan~Yang merupakan kelipatan 7 …~21~17~27~24~3 × 7 = 21.',
'Pecahan sederhana~Persegi dibagi 6 sama besar, 5 diarsir …~5/6~1/6~6/5~5/11~5 dari 6 bagian.',
'Pecahan senilai~Pecahan senilai dengan 1/2 …~5/10~2/3~1/4~3/5~Atas dan bawah dikali 5.',
'Desimal dasar~7/10 = …~0,7~7,0~0,07~0,17~Tujuh persepuluhan.',
'Pengukuran panjang, berat, waktu~Alat untuk mengukur berat …~timbangan~penggaris~jam~termometer~Berat diukur dengan timbangan.',
'Keliling & luas bangun datar~Luas persegi bersisi 5 cm …~25 cm²~20 cm²~10 cm²~15 cm²~5 × 5.',
'Sudut & jenisnya~Sudut 40° termasuk …~lancip~tumpul~siku-siku~lurus~Kurang dari 90°.',
'Data & diagram~Buku Ani 4, Budi 7, Cici 5. Terbanyak dimiliki …~Budi~Ani~Cici~semua sama~7 angka terbesar.'
],[
'Penjumlahan & pengurangan~460 + 235 = …~695~Jumlahkan per tempat.',
'Perkalian & pembagian~7 × 6 = …~42~Tujuh kelompok berisi enam.',
'Perkalian & pembagian~72 ÷ 9 = …~8~8 × 9 = 72.',
'Satuan baku & konversi~3 jam = … menit~180~3 × 60.',
'Keliling & luas bangun datar~Keliling persegi bersisi 8 cm (cm)?~32~4 × 8.',
'Desimal dasar~Tulis 2/10 dalam desimal.~0,2~Dua persepuluhan.'
]],medium:[[
'Bilangan cacah & nilai tempat~4.000 + 50 + 8 = …~4.058~4.508~4.580~4.850~Ratusannya 0.',
'Membandingkan & mengurutkan bilangan~Urutan bilangan dari terkecil …~1.029, 1.209, 1.290~1.209, 1.029, 1.290~1.290, 1.209, 1.029~1.029, 1.290, 1.209~Bandingkan ratusan lalu puluhan.',
'Penjumlahan & pengurangan~3.205 − 1.478 = …~1.727~1.837~2.273~1.773~Periksa: 1.727 + 1.478 = 3.205.',
'Perkalian & pembagian~23 × 6 = …~138~128~148~129~120 + 18.',
'Perkalian & pembagian~96 ÷ 8 = …~12~14~11~16~12 × 8 = 96.',
'Operasi hitung campuran~(15 − 7) × 4 = …~32~22~53~44~Kurung dulu: 8.',
'Faktor & kelipatan~Banyak faktor dari 16 …~5~4~6~3~Faktornya 1, 2, 4, 8, 16.',
'Membandingkan pecahan~Pernyataan yang benar …~3/7 < 5/7~3/7 > 5/7~3/7 = 5/7~5/7 < 3/7~Penyebut sama, bandingkan pembilang.',
'Desimal dasar~Desimal terbesar …~0,9~0,45~0,09~0,54~0,9 sama dengan 0,90.',
'Pengukuran panjang, berat, waktu~3 jam sama dengan …~180 menit~300 menit~30 menit~120 menit~3 × 60.',
'Satuan baku & konversi~3 kg = …~3.000 g~300 g~30 g~30.000 g~1 kg = 1.000 g.',
'Keliling & luas bangun datar~Keliling persegi panjang 10 cm × 6 cm …~32 cm~60 cm~16 cm~26 cm~2 × 16.',
'Garis sejajar & berpotongan~Dua garis tegak lurus membentuk sudut …~90°~180°~45°~0°~Tegak lurus berarti siku-siku.',
'Data & diagram~Apel 12 dan mangga 8. Selisihnya …~4~20~8~12~12 − 8.'
],[
'Penjumlahan & pengurangan~5.000 − 2.365 = …~2635~Kurangi dengan meminjam.',
'Perkalian & pembagian~14 × 15 = …~210~140 + 70.',
'Operasi hitung campuran~40 − 18 ÷ 3 = …~34~Bagi dulu: 6.',
'FPB & KPK~FPB dari 20 dan 50?~10~Faktor sama terbesar.',
'Keliling & luas bangun datar~Luas persegi panjang 15 cm × 6 cm (cm²)?~90~15 × 6.',
'Satuan baku & konversi~4 m 25 cm = … cm~425~400 + 25.'
]],hard:[[
'Bilangan cacah & nilai tempat~Selisih nilai angka 8 dan 3 pada 8.356 …~7.700~5~8.300~7.650~8.000 − 300.',
'Membandingkan & mengurutkan bilangan~Bilangan di antara 4.599 dan 4.601 …~4.600~4.598~4.610~4.509~Tepat setelah 4.599.',
'Penjumlahan & pengurangan~2.500 + 1.750 − 900 = …~3.350~3.250~4.350~3.450~4.250 − 900.',
'Perkalian & pembagian~125 × 8 = …~1.000~800~1.050~900~100×8 + 25×8.',
'Operasi hitung campuran~100 − 6 × (9 + 3) = …~28~1.128~72~49~Kurung 12, kali 72, lalu kurangi.',
'FPB & KPK~KPK dari 5 dan 7 …~35~12~70~1~Keduanya prima, jadi dikalikan.',
'Pecahan sederhana~Kue dibagi 8, dimakan 3. Sisanya …~5/8~3/8~5/3~3/5~8 − 3 = 5 bagian.',
'Pecahan senilai~3/5 = …/20~12~9~15~18~Dikali 4.',
'Membandingkan pecahan~Terkecil di antara 2/3, 1/2, 5/6, 3/12 …~3/12~1/2~2/3~5/6~3/12 = 1/4.',
'Desimal dasar~0,5 sama dengan …~1/2~1/5~5/1~1/50~5/10 = 1/2.',
'Keliling & luas bangun datar~Luas persegi panjang 48 cm², panjang 8 cm. Kelilingnya …~28 cm~56 cm~14 cm~40 cm~Lebar 6, keliling 2 × 14.',
'Pengukuran panjang, berat, waktu~Dari 07.45 sampai 10.15 lamanya …~2 jam 30 menit~3 jam 30 menit~2 jam 45 menit~2 jam~07.45 ke 09.45 dua jam, lalu 30 menit.',
'Satuan baku & konversi~2 km + 350 m = …~2.350 m~2.035 m~5.500 m~235 m~2.000 + 350.',
'Data & diagram~1 gambar = 4 siswa. Kelas A 5 gambar, B 3 gambar. Selisih siswa …~8~2~32~20~(5 − 3) × 4.'
],[
'Perkalian & pembagian~8 rak berisi 45 buku, dipinjam 128. Sisa buku?~232~360 − 128.',
'FPB & KPK~KPK dari 4, 6, dan 8?~24~Kelipatan sama terkecil.',
'Keliling & luas bangun datar~Luas persegi 81 cm². Kelilingnya (cm)?~36~Sisi 9.',
'Pecahan sederhana~Setengah dari 240 adalah …~120~240 ÷ 2.',
'Perkalian & pembagian~Menabung 2.500 per hari selama 12 hari. Jumlahnya?~30.000~2.500 × 12.',
'Operasi hitung campuran~250 permen dibagikan ke 8 anak, masing-masing 30. Sisa?~10~250 − 8 × 30.'
]]}).forEach(([df,[mc,es]])=>{RAW[df][0].push(...mc);RAW[df][1].push(...es)});
const RAW5={easy:[[
'Operasi bilangan cacah~240 × 5 = …~1.200~1.000~1.250~2.450~200×5 + 40×5.',
'Operasi pecahan~2/7 + 3/7 = …~5/7~5/14~6/7~1/7~Penyebut sama, jumlahkan pembilang.',
'Pecahan campuran~5/2 sama dengan …~2 1/2~1 1/2~2 1/5~5 1/2~5 ÷ 2 = 2 sisa 1.',
'Desimal & persen~50% sama dengan …~1/2~1/5~1/50~5~50/100 = 1/2.',
'Perbandingan~Bentuk sederhana 4 : 8 …~1 : 2~2 : 1~4 : 1~1 : 4~Keduanya dibagi 4.',
'Volume bangun ruang~Volume kubus bersisi 3 cm …~27 cm³~9 cm³~18 cm³~12 cm³~3×3×3.',
'Jaring-jaring~Banyak persegi pada jaring-jaring kubus …~6~4~5~8~Kubus punya 6 sisi.',
'Pengukuran waktu~1 jam = … detik~3.600~60~360~6.000~60 × 60.',
'Diagram batang & garis~Diagram yang cocok untuk perubahan dari waktu ke waktu …~diagram garis~diagram gambar~daftar nama~jaring-jaring~Garis menunjukkan naik turun.',
'Pola bilangan~2, 4, 6, 8, …~10~9~12~16~Bertambah 2.'
],[
'Operasi bilangan cacah~1.500 − 750 = …~750~Setengah dari 1.500.',
'Operasi pecahan~1/2 dari 60 = …~30~60 ÷ 2.',
'Rata-rata~Rata-rata dari 4 dan 8?~6~12 ÷ 2.',
'Luas & keliling bangun datar~Luas segitiga alas 6 cm, tinggi 4 cm (cm²)?~12~6×4÷2.',
'Kubus & balok~Banyak rusuk kubus?~12~4 alas, 4 tutup, 4 tegak.'
]],medium:[[
'Operasi bilangan cacah~36 × 25 = …~900~800~925~611~36 × 100 ÷ 4.',
'Operasi pecahan~1/2 + 1/3 = …~5/6~2/5~1/6~2/6~3/6 + 2/6.',
'Pecahan campuran~3 1/4 sama dengan …~13/4~7/4~12/4~31/4~3×4 + 1.',
'Desimal & persen~25% dari 200 …~50~25~75~175~200 ÷ 4.',
'Perbandingan~Kelereng A : B = 2 : 3. Jika A 10, maka B …~15~12~20~6~Satu bagian 5.',
'Skala~Skala 1 : 1.000, pada denah 5 cm. Aslinya …~50 m~5 m~500 m~5.000 m~5.000 cm = 50 m.',
'Kecepatan, jarak, waktu~150 km ditempuh 3 jam. Kecepatannya …~50 km/jam~45 km/jam~450 km/jam~153 km/jam~150 ÷ 3.',
'Volume bangun ruang~Volume balok 5 × 4 × 2 cm …~40 cm³~11 cm³~22 cm³~76 cm³~p×l×t.',
'Kubus & balok~Luas permukaan kubus bersisi 2 cm …~24 cm²~8 cm²~12 cm²~16 cm²~6 × 4.',
'Pengolahan data~Nilai paling sering muncul pada 6, 7, 7, 8, 9 …~7~8~6~9~7 muncul dua kali.'
],[
'Operasi bilangan cacah~1.728 ÷ 12 = …~144~12 × 144 = 1.728.',
'Operasi pecahan~3/4 − 1/8 = …~5/8~6/8 − 1/8.',
'Rata-rata~Rata-rata 70, 80, dan 90?~80~240 ÷ 3.',
'Pengukuran waktu~2 jam 45 menit = … menit~165~120 + 45.',
'Luas & keliling bangun datar~Luas jajar genjang alas 12 cm, tinggi 7 cm (cm²)?~84~12 × 7.'
]],hard:[[
'Operasi bilangan cacah~1.000 − 25 × (12 + 8) = …~500~19.500~708~1.000~25 × 20 = 500.',
'Operasi pecahan~2/3 ÷ 1/6 = …~4~1/9~2/18~3~2/3 × 6.',
'Desimal & persen~Harga 80.000 diskon 30%. Yang dibayar …~56.000~24.000~50.000~77.000~Potongan 24.000.',
'Perbandingan~Uang Ani : Budi = 3 : 5, selisihnya 12 ribu. Jumlahnya (ribu) …~48~32~20~60~Satu bagian 6, total 8 bagian.',
'Skala~Jarak asli 12 km digambar 4 cm. Skalanya …~1 : 300.000~1 : 30.000~1 : 3.000.000~1 : 48~1.200.000 ÷ 4.',
'Kecepatan, jarak, waktu~60 km/jam selama 90 menit menempuh …~90 km~5.400 km~150 km~40 km~1,5 × 60.',
'Volume bangun ruang~Bak 100 × 50 × 40 cm berisi penuh … liter~200~2.000~20~190~200.000 cm³.',
'Luas & keliling bangun datar~Trapesium sisi sejajar 8 dan 12 cm, tinggi 5 cm. Luasnya …~50 cm²~100 cm²~25 cm²~480 cm²~20×5÷2.',
'Rata-rata~Rata-rata 5 bilangan 12. Jumlah empat di antaranya 45. Bilangan kelima …~15~12~45~3~60 − 45.',
'Pola bilangan~1, 4, 9, 16, …~25~20~23~32~Bilangan kuadrat.'
],[
'Volume bangun ruang~Volume kubus 343 cm³. Panjang rusuk (cm)?~7~7×7×7 = 343.',
'Operasi pecahan~3/5 dari 250 = …~150~250 ÷ 5 × 3.',
'Rata-rata~Rata-rata 4 nilai 75. Tiga nilainya 70, 80, 65. Nilai keempat?~85~300 − 215.',
'Pengukuran waktu~Dari 09.35 sampai 12.05 berapa menit?~150~2 jam 30 menit.',
'Pola bilangan~Suku ke-12 dari 5, 8, 11, …?~38~5 + 11×3.'
]]};
const RAW6={easy:[[
'Bilangan bulat~Terbesar di antara −7, −3, −9, −4 …~−3~−7~−9~−4~Paling dekat ke nol.',
'Operasi bilangan bulat~−4 + 9 = …~5~−13~13~−5~Dari −4 maju 9.',
'Pecahan lanjutan~1/4 × 2 = …~1/2~1/8~3/4~1/6~2/4 = 1/2.',
'Persen & desimal~0,75 sama dengan …~75%~7,5%~0,75%~750%~Dikali 100%.',
'Perbandingan senilai~1 pensil 2.000. Harga 4 pensil …~8.000~6.000~2.004~500~4 × 2.000.',
'Lingkaran~Jari-jari 5 cm, diameternya …~10 cm~5 cm~25 cm~15 cm~Diameter 2 kali jari-jari.',
'Koordinat Kartesius~Titik (0,0) disebut …~titik asal~titik puncak~titik tengah data~titik ujung~Perpotongan sumbu X dan Y.',
'Mean, median, modus~Modus dari 3, 4, 4, 5 …~4~3~5~16~Paling sering muncul.',
'Skala peta~1 km = … cm~100.000~1.000~10.000~100~1.000 m × 100.',
'Penyajian data~Satu lingkaran penuh pada diagram lingkaran …~360°~100°~180°~90°~Satu putaran penuh.'
],[
'Operasi bilangan bulat~−6 + 2 = …~-4~Dari −6 maju 2.',
'Persen & desimal~10% dari 500?~50~500 ÷ 10.',
'Mean, median, modus~Mean dari 10, 20, 30?~20~60 ÷ 3.',
'Luas bangun datar~Luas belah ketupat diagonal 8 dan 6 cm (cm²)?~24~8×6÷2.',
'FPB & KPK lanjutan~FPB dari 8 dan 12?~4~Faktor sama terbesar.'
]],medium:[[
'Operasi bilangan bulat~5 − (−8) = …~13~−3~3~−13~Sama dengan 5 + 8.',
'Operasi bilangan bulat~−6 × 7 = …~−42~42~−13~1~Tanda berbeda, hasil negatif.',
'Pecahan lanjutan~3/4 ÷ 3/8 = …~2~9/32~1/2~3~3/4 × 8/3.',
'Persen & desimal~15% dari 60 …~9~15~4~45~6 + 3.',
'Perbandingan berbalik nilai~6 pekerja selesai 8 hari. 12 pekerja selesai … hari~4~16~2~14~48 ÷ 12.',
'Skala peta~Skala 1 : 250.000, jarak peta 4 cm. Aslinya …~10 km~1 km~100 km~4 km~1.000.000 cm.',
'FPB & KPK lanjutan~KPK dari 8, 12, dan 18 …~72~36~144~24~2³ × 3².',
'Volume & luas permukaan~Volume tabung r = 7 cm, t = 5 cm …~770 cm³~220 cm³~385 cm³~1.540 cm³~154 × 5.',
'Koordinat Kartesius~Titik (3, −5) berada di kuadran …~IV~I~II~III~x positif, y negatif.',
'Mean, median, modus~Median dari 9, 3, 7, 5, 11 …~7~5~9~3~Urutkan dulu.'
],[
'Operasi bilangan bulat~(−48) ÷ 6 = …~-8~Tanda berbeda.',
'Luas bangun datar~Luas layang-layang diagonal 14 dan 9 cm (cm²)?~63~14×9÷2.',
'Lingkaran~Keliling lingkaran r = 21 cm (cm)?~132~2×22/7×21.',
'Perbandingan senilai~3 kg gula 42.000. Harga 5 kg?~70.000~1 kg 14.000.',
'Mean, median, modus~Mean dari 6, 8, 9, 13?~9~36 ÷ 4.'
]],hard:[[
'Operasi bilangan bulat~−3 × (4 − 9) + (−2) = …~13~−17~−13~17~15 − 2.',
'Pecahan lanjutan~1 1/2 + 2/3 − 5/6 = …~1 1/3~1 1/2~2~5/6~9/6 + 4/6 − 5/6.',
'Persen & desimal~100.000 naik 20% lalu turun 20% menjadi …~96.000~100.000~104.000~80.000~120.000 − 24.000.',
'Perbandingan berbalik nilai~Pakan 15 ekor cukup 20 hari. Ditambah 10 ekor, cukup … hari~12~30~13~10~300 ÷ 25.',
'Volume & luas permukaan~Luas permukaan tabung r = 7 cm, t = 13 cm …~880 cm²~572 cm²~2.002 cm²~308 cm²~2×22/7×7×20.',
'Koordinat Kartesius~Jarak (−3, 2) ke (5, 2) …~8~2~5~3~5 − (−3).',
'Lingkaran~Luas lingkaran berdiameter 14 cm …~154 cm²~616 cm²~44 cm²~88 cm²~r = 7.',
'Penyajian data~Sudut 90° mewakili 15 siswa. Seluruhnya …~60~45~360~90~4 × 15.',
'Mean, median, modus~Rata-rata 5 nilai 80. Ditambah nilai 92, menjadi …~82~86~81~84~492 ÷ 6.',
'FPB & KPK lanjutan~Lampu tiap 12 dan 15 menit, bersama pukul 06.00. Bersama lagi …~07.00~06.27~06.30~06.45~KPK 60 menit.'
],[
'Bilangan bulat~Suhu −8° naik 15° lalu turun 10°. Suhu akhirnya?~-3~−8 + 15 − 10.',
'Volume & luas permukaan~Prisma alas segitiga (alas 10, tinggi 6 cm), tinggi prisma 12 cm. Volume (cm³)?~360~30 × 12.',
'Pemecahan masalah~15 ayam dan kambing berkaki 42. Banyak kambing?~6~(42 − 30) ÷ 2.',
'Skala peta~36 km digambar 9 cm. Skala 1 : n, berapa n?~400.000~3.600.000 ÷ 9.',
'Lingkaran~Roda diameter 42 cm berputar 50 kali. Jarak dalam meter (angka saja)?~66~132 cm × 50.'
]]};
const RAW7={easy:[[
'Bilangan bulat & pecahan~−5 + 1/2 = …~−9/2~−11/2~9/2~−4~−10/2 + 1/2.',
'Bilangan rasional~0,4 dalam pecahan paling sederhana …~2/5~4/5~1/4~4/1~4/10 dibagi 2.',
'Operasi bilangan~7 × 98 = …~686~696~786~678~700 − 14.',
'Himpunan~Irisan {1,2,3} dan {2,3,4} …~{2,3}~{1,4}~{1,2,3,4}~{1}~Anggota yang ada di keduanya.',
'Bentuk aljabar~Koefisien x pada 5x + 2 …~5~2~x~7~Angka di depan variabel.',
'Operasi aljabar~3a + 4a = …~7a~12a~7a²~7~Suku sejenis.',
'PLSV~x + 4 = 9, maka x = …~5~13~4~36~9 − 4.',
'PtLSV~x − 2 > 3, maka …~x > 5~x > 1~x < 5~x < 1~Tambah 2 di kedua ruas.',
'Garis & sudut~Penyiku sudut 60° …~30°~120°~60°~90°~90 − 60.',
'Segitiga & segiempat~Tiap sudut segitiga sama sisi …~60°~90°~45°~180°~180 ÷ 3.'
],[
'PLSV~3x = 21. Nilai x?~7~21 ÷ 3.',
'Garis & sudut~Pelurus sudut 100° (angka saja)?~80~180 − 100.',
'Himpunan~Banyak huruf vokal dalam alfabet?~5~a, i, u, e, o.',
'Operasi bilangan~(−2) × (−8) = …~16~Tanda sama, positif.',
'Perbandingan~6 : 9 = 2 : x. Nilai x?~3~Keduanya dibagi 3.'
]],medium:[[
'Bilangan bulat & pecahan~2/3 × (−12) = …~−8~8~−18~−6~−24 ÷ 3.',
'Bilangan rasional~Terkecil di antara −3/4, −1/2, 1/4, 0 …~−3/4~−1/2~1/4~0~Paling kiri di garis bilangan.',
'Bentuk aljabar~Jika x = −2, maka x² + 3x = …~−2~10~−10~2~4 − 6.',
'Operasi aljabar~(x + 4)(x − 1) = …~x² + 3x − 4~x² + 5x − 4~x² + 3x + 4~x² − 4~Kalikan tiap suku.',
'PLSV~5x − 3 = 2x + 12, maka x = …~5~3~9~15~3x = 15.',
'PtLSV~−2x ≥ 8, maka …~x ≤ −4~x ≥ −4~x ≤ 4~x ≥ 4~Dibagi negatif, tanda dibalik.',
'Aritmetika sosial~Beli 60.000, jual 75.000. Persentase untung …~25%~20%~15%~75%~15.000 ÷ 60.000.',
'Himpunan~Banyak himpunan bagian dari {a,b,c} …~8~6~3~9~2³.',
'Garis & sudut~Sebuah sudut 72° pada garis sejajar. Sudut sehadapnya …~72°~108°~18°~288°~Sehadap sama besar.',
'Keliling & luas~Keliling persegi 48 cm. Luasnya …~144 cm²~48 cm²~576 cm²~96 cm²~Sisi 12.'
],[
'PLSV~2(x − 3) = 10. Nilai x?~8~x − 3 = 5.',
'Aritmetika sosial~Bruto 80 kg, tara 5%. Netto (kg)?~76~80 − 4.',
'Perbandingan~A : B = 4 : 7, jumlahnya 55. Nilai B?~35~55 ÷ 11 × 7.',
'Segitiga & segiempat~Dua sudut segitiga 48° dan 67°. Sudut ketiga (angka saja)?~65~180 − 115.',
'Mean, median, modus~Mean dari 12, 15, 18, 19?~16~64 ÷ 4.'
]],hard:[[
'Bilangan bulat & pecahan~(−1/2) ÷ 3/4 + 1 = …~1/3~−1/3~5/3~−2/3~−2/3 + 1.',
'Operasi aljabar~3(2x − 1) − 2(x + 4) = …~4x − 11~4x + 5~8x − 11~4x − 7~6x − 3 − 2x − 8.',
'PLSV~(2x − 1)/3 = 5, maka x = …~8~7~16~2~2x = 16.',
'Himpunan~20 siswa: 12 suka bola, 9 basket, 4 keduanya. Tidak suka keduanya …~3~1~5~7~20 − 17.',
'Aritmetika sosial~Tabungan 2.000.000, bunga 9% per tahun. Bunga 4 bulan …~60.000~180.000~72.000~720.000~180.000 × 4/12.',
'PtLSV~Bilangan asli yang memenuhi 3x + 2 < 14 …~{1,2,3}~{1,2,3,4}~{4,5}~{0,1,2,3}~x < 4.',
'Garis & sudut~Pelurus suatu sudut 3 kali penyikunya. Sudut itu …~45°~30°~60°~135°~180 − a = 3(90 − a).',
'Mean, median, modus~10 siswa rata-rata 7 dan 15 siswa rata-rata 8. Gabungan …~7,6~7,5~7,4~15~190 ÷ 25.',
'Perbandingan~Harga 100.000 diskon 20% lalu 10% lagi …~72.000~70.000~30.000~80.000~80.000 − 8.000.',
'Keliling & luas~Tanah 15 m × 10 m, jalan selebar 1 m di sekeliling bagian dalam. Sisa luas …~104 m²~126 m²~150 m²~46 m²~13 × 8.'
],[
'PLSV~Jumlah tiga bilangan asli berurutan 72. Terbesar?~25~23 + 24 + 25.',
'PLSV~Umur ayah 4 kali anak, jumlahnya 45. Umur anak?~9~5x = 45.',
'Aritmetika sosial~Dijual 90.000 dengan rugi 10%. Harga beli?~100.000~90.000 ÷ 0,9.',
'Operasi aljabar~x/2 + x/3 = 10. Nilai x?~12~5x/6 = 10.',
'Pengolahan data~Mean 5 data 14. Empat data: 10, 12, 15, 18. Data kelima?~15~70 − 55.'
]]};
const RAW8={easy:[[
'Pola bilangan~5, 10, 15, 20, … suku berikutnya …~25~30~24~35~Bertambah 5.',
'Koordinat Kartesius~Absis titik (2, −3) adalah …~2~−3~−1~5~Absis adalah nilai x.',
'Relasi & fungsi~f(x) = x + 5. Nilai f(2) …~7~10~3~25~2 + 5.',
'Persamaan garis lurus~Gradien y = 3x + 1 …~3~1~−3~1/3~Koefisien x.',
'SPLDV~x + y = 7 dan x = 3. Nilai y …~4~10~3~21~7 − 3.',
'Teorema Pythagoras~Sisi terpanjang segitiga siku-siku disebut …~sisi miring~alas~tinggi~sisi tegak~Di depan sudut siku-siku.',
'Lingkaran~Ruas dari pusat ke tepi lingkaran …~jari-jari~diameter~busur~juring~Diameter melewati pusat dari tepi ke tepi.',
'Bangun ruang sisi datar~Banyak sisi kubus …~6~8~12~4~Enam persegi.',
'Peluang~Peluang muncul gambar pada satu koin …~1/2~1/4~1~0~1 dari 2 hasil.',
'Aljabar lanjutan~(x + 3)² = …~x² + 6x + 9~x² + 9~x² + 3x + 9~x² + 6x + 6~a² + 2ab + b².'
],[
'Pola bilangan~Suku ke-5 dari rumus 2n + 1?~11~2×5 + 1.',
'Relasi & fungsi~f(x) = 2x. Nilai f(8)?~16~2 × 8.',
'Kubus & balok~Volume kubus bersisi 5 cm (cm³)?~125~5×5×5.',
'Teorema Pythagoras~Sisi siku-siku 6 dan 8. Sisi miring?~10~√100.',
'Statistika~Median dari 3, 5, 9?~5~Nilai tengah.'
]],medium:[[
'Pola bilangan~Rumus suku ke-n dari 4, 7, 10, 13 …~3n + 1~4n~n + 3~3n − 1~Beda 3, suku pertama 4.',
'Koordinat Kartesius~Jarak (0,0) ke (6,8) …~10~14~2~48~√(36+64).',
'Relasi & fungsi~f(x) = 3x − 2 dan f(a) = 13. Nilai a …~5~37~11~4~3a = 15.',
'Persamaan garis lurus~Gradien melalui (2,1) dan (4,7) …~3~1/3~6~4~6 ÷ 2.',
'SPLDV~2x + y = 11 dan x − y = 1. Nilai (x, y) …~(4, 3)~(3, 4)~(5, 1)~(4, 5)~3x = 12.',
'Teorema Pythagoras~Sisi miring 13, satu sisi 12. Sisi lain …~5~25~1~17~√(169−144).',
'Lingkaran~Panjang busur 180° dengan r = 7 …~22~44~154~11~Setengah keliling.',
'Bangun ruang sisi datar~Jumlah panjang rusuk balok 6 × 5 × 4 cm …~60 cm~120 cm~15 cm~148 cm~4 × 15.',
'Prisma & limas~Volume limas, luas alas 81 cm², tinggi 10 cm …~270 cm³~810 cm³~243 cm³~90 cm³~810 ÷ 3.',
'Peluang~Peluang dadu menunjukkan bilangan prima …~1/2~1/3~2/3~1/6~2, 3, 5.'
],[
'SPLDV~x + y = 15 dan x − y = 3. Nilai x?~9~2x = 18.',
'Lingkaran~Luas juring 90° dengan r = 28 cm (cm²)?~616~2.464 ÷ 4.',
'Prisma & limas~Volume prisma, luas alas 24 cm², tinggi 9 cm (cm³)?~216~24 × 9.',
'Statistika~Mean dari 6, 7, 9, 10?~8~32 ÷ 4.',
'Teorema Pythagoras~Sisi siku-siku 9 dan 12. Sisi miring?~15~√225.'
]],hard:[[
'Pola bilangan~Suku ke-15 pola segitiga 1, 3, 6, 10 …~120~105~136~225~15×16÷2.',
'Persamaan garis lurus~Garis melalui (1,4) sejajar y = 2x − 3 …~y = 2x + 2~y = 2x + 4~y = −2x + 6~y = 2x − 2~4 = 2 + c.',
'Persamaan garis lurus~Gradien garis yang tegak lurus y = 4x …~−1/4~4~−4~1/4~Hasil kali gradien −1.',
'SPLDV~3 apel + 2 jeruk = 13.000; 1 apel + 1 jeruk = 5.000. Harga apel …~3.000~2.000~2.500~4.000~Kali dua persamaan kedua lalu kurangi.',
'Garis singgung lingkaran~Jarak titik ke pusat 25, r = 7. Panjang singgung …~24~18~26~32~√(625−49).',
'Kubus & balok~Diagonal ruang kubus bersisi 5 …~5√3~5√2~15~25~s√3.',
'Kubus & balok~Luas permukaan balok 6 × 4 × 3 cm …~108 cm²~72 cm²~54 cm²~144 cm²~2×(24+18+12).',
'Aljabar lanjutan~Faktor dari x² − 7x + 10 …~(x − 2)(x − 5)~(x + 2)(x + 5)~(x − 1)(x − 10)~(x − 3)(x − 4)~Jumlah −7, kali 10.',
'Statistika~Q3 dari 1, 3, 5, 7, 9, 11, 13 …~11~9~12~7~Median belahan atas.',
'Peluang~Dua dadu, peluang berjumlah 8 …~5/36~6/36~1/8~8/36~Ada 5 pasangan.'
],[
'Teorema Pythagoras~Tangga 13 m, kakinya 5 m dari tembok. Tinggi yang dicapai (m, angka saja)?~12~√144.',
'Pola bilangan~Suku ke-20 dari rumus 3n − 2?~58~60 − 2.',
'Garis singgung lingkaran~Jarak pusat 17, R = 12, r = 4. Panjang singgung persekutuan luar?~15~√(289−64).',
'Peluang~4 bola merah, 6 biru. Peluang merah (pecahan)?~2/5~4/10.',
'Relasi & fungsi~f(x) = ax + b, f(1) = 5, f(3) = 11. Nilai f(10)?~32~a = 3, b = 2.'
]]};
const RAW9={easy:[[
'Bilangan berpangkat~2⁴ = …~16~8~6~24~2×2×2×2.',
'Bentuk akar~√81 = …~9~8~18~40~9 × 9 = 81.',
'Notasi ilmiah~3.000 dalam notasi ilmiah …~3 × 10³~3 × 10²~30 × 10³~0,3 × 10³~Koma bergeser 3 kali.',
'Persamaan kuadrat~Akar dari x² = 4 …~2 atau −2~hanya 2~4 atau −4~hanya −2~Keduanya dikuadratkan menjadi 4.',
'Fungsi kuadrat~f(x) = x². Nilai f(3) …~9~6~5~27~3 × 3.',
'Translasi~A(1,2) ditranslasi (3,0) menjadi …~(4, 2)~(1, 5)~(3, 2)~(4, 5)~x ditambah 3.',
'Refleksi~(5, 2) dicerminkan ke sumbu X …~(5, −2)~(−5, 2)~(−5, −2)~(2, 5)~y berubah tanda.',
'Dilatasi~(1, 3) didilatasi k = 2 dari (0,0) …~(2, 6)~(3, 5)~(1, 6)~(2, 3)~Keduanya dikali 2.',
'Bangun ruang sisi lengkung~Banyak sisi tabung …~3~2~1~4~Alas, tutup, selimut.',
'Peluang~1 kelereng merah dan 3 biru. Peluang merah …~1/4~1/3~3/4~1/2~1 dari 4.'
],[
'Bilangan berpangkat~5² + 5⁰ = …~26~25 + 1.',
'Bentuk akar~√49 + √16 = …~11~7 + 4.',
'Fungsi kuadrat~f(x) = x² − 1. Nilai f(5)?~24~25 − 1.',
'Kekongruenan~Dua segitiga kongruen. Satu sisi 7 cm, sisi seletaknya (cm)?~7~Sisi seletak sama panjang.',
'Statistika lanjutan~Mean dari 4, 6, 8?~6~18 ÷ 3.'
]],medium:[[
'Bilangan berpangkat~3⁵ ÷ 3² = …~27~9~81~3~Pangkat dikurangi: 3³.',
'Bentuk akar~√45 = …~3√5~5√3~9√5~15√3~√9 × √5.',
'Notasi ilmiah~0,0052 = …~5,2 × 10⁻³~5,2 × 10⁻²~52 × 10⁻³~5,2 × 10³~Koma bergeser 3 kali ke kanan.',
'Persamaan kuadrat~Akar x² − 6x + 8 = 0 …~2 atau 4~−2 atau −4~1 atau 8~3 atau 5~(x−2)(x−4).',
'Fungsi kuadrat~Sumbu simetri y = x² − 8x + 1 …~x = 4~x = −4~x = 8~x = 1~−b/2a.',
'Rotasi~(3, 1) diputar 90° berlawanan jarum jam …~(−1, 3)~(1, −3)~(−3, −1)~(1, 3)~(x,y) menjadi (−y,x).',
'Refleksi~(4, −2) dicerminkan ke garis y = x …~(−2, 4)~(−4, 2)~(2, −4)~(4, 2)~Koordinat ditukar.',
'Kesebangunan~Sisi 6 dan 8 diperbesar. Jika 6 menjadi 9, maka 8 menjadi …~12~11~10~14~Faktor 1,5.',
'Tabung, kerucut, bola~Luas selimut tabung r = 14, t = 10 …~880~440~6.160~1.496~2×22/7×14×10.',
'Peluang~Dua koin, peluang satu gambar satu angka …~1/2~1/4~3/4~1/3~GA dan AG.'
],[
'Bilangan berpangkat~2⁻¹ × 8 = …~4~8 ÷ 2.',
'Persamaan kuadrat~Akar positif x² − 2x − 15 = 0?~5~(x−5)(x+3).',
'Fungsi kuadrat~Nilai minimum x² − 4x + 7?~3~x = 2.',
'Tabung, kerucut, bola~Volume kerucut r = 7, t = 9 (π = 22/7)?~462~154 × 3.',
'Kesebangunan~Tongkat 1,5 m berbayangan 2 m. Pohon berbayangan 12 m. Tinggi pohon (m, angka saja)?~9~12 × 1,5 ÷ 2.'
]],hard:[[
'Bilangan berpangkat~(2x³)² × x = …~4x⁷~2x⁷~4x⁶~4x⁵~4x⁶ × x.',
'Bentuk akar~4/(√5 − 1) = …~√5 + 1~√5 − 1~4√5~√5 + 4~Kalikan sekawan.',
'Notasi ilmiah~(4×10⁵) × (5×10⁻²) = …~2 × 10⁴~2 × 10³~20 × 10⁻¹⁰~9 × 10³~20 × 10³.',
'Persamaan kuadrat~Jumlah akar x² − 5x − 14 = 0 …~5~−5~14~−14~−b/a.',
'Fungsi kuadrat~Titik puncak y = −x² + 6x − 5 …~(3, 4)~(−3, 4)~(3, −4)~(6, −5)~x = 3.',
'Grafik fungsi~y = x² − 5x + 6 memotong sumbu X di …~(2,0) dan (3,0)~(−2,0) dan (−3,0)~(1,0) dan (6,0)~(0,6) saja~Faktorkan.',
'Dilatasi~Luas bangun 5 cm² didilatasi k = 3. Luas baru …~45 cm²~15 cm²~8 cm²~25 cm²~Dikali k².',
'Transformasi geometri~(2, 3) diputar 180° lalu digeser (1, 1) …~(−1, −2)~(−3, −4)~(3, 4)~(1, 2)~(−2,−3) ditambah (1,1).',
'Tabung, kerucut, bola~Volume bola r = 21 (π = 22/7) …~38.808~5.544~12.936~29.106~4/3 × π × r³.',
'Peluang~5 merah, 3 putih, diambil dua tanpa pengembalian. Keduanya merah …~5/14~25/64~5/8~2/7~5/8 × 4/7.'
],[
'Bentuk akar~√50 × √2 = …~10~√100.',
'Statistika lanjutan~10 data bermean 7, ditambah dua data bernilai 13. Mean baru?~8~96 ÷ 12.',
'Tabung, kerucut, bola~Luas permukaan kerucut r = 7, s = 25 (π = 22/7)?~704~22 × 32.',
'Persiapan evaluasi SMP~Tinggi h = −t² + 6t. Tinggi maksimum?~9~Saat t = 3.',
'Persiapan evaluasi SMP~Hasil kali akar x² − 7x + 12 = 0?~12~c/a.'
]]};
const RAW10={easy:[[
'Eksponen~2³ × 2² = …~32~64~10~16~Pangkat dijumlahkan: 2⁵.',
'Bentuk akar~√12 = …~2√3~3√2~4√3~6~√4 × √3.',
'Logaritma~log₂ 16 = …~4~8~2~32~2⁴ = 16.',
'Persamaan & pertidaksamaan linear~Penyelesaian |x| = 3 …~3 atau −3~hanya 3~hanya −3~9~Jarak 3 dari nol.',
'Sistem persamaan linear~x + y = 10 dan x − y = 4. Nilai x …~7~3~6~14~2x = 14.',
'Persamaan kuadrat~Diskriminan x² − 2x + 1 …~0~8~−8~4~4 − 4.',
'Fungsi kuadrat~Nilai minimum y = x² …~0~1~−1~tidak ada~Puncak di (0,0).',
'Fungsi & grafik~Domain f(x) = √x (bilangan real) …~x ≥ 0~x > 0~x ≤ 0~semua x~Isi akar tidak negatif.',
'Sudut istimewa~sin 30° = …~1/2~√3/2~1~√2/2~Sudut istimewa.',
'Barisan aritmetika~Suku ke-6 dari 2, 5, 8, … …~17~14~20~18~2 + 5×3.'
],[
'Logaritma~log 1.000 (basis 10) = …~3~10³ = 1.000.',
'Sudut istimewa~cos 60° = …~1/2~Sudut istimewa.',
'Barisan geometri~Suku ke-4 dari 3, 6, 12, …?~24~3 × 2³.',
'Vektor dasar~Panjang vektor (6, 8)?~10~√100.',
'Komposisi & invers~f(x) = x + 9. Nilai f⁻¹(12)?~3~12 − 9.'
]],medium:[[
'Eksponen~(3x²)² = …~9x⁴~6x⁴~3x⁴~9x²~3² dan x⁴.',
'Bentuk akar~6/√3 = …~2√3~3√2~√3~6√3~6√3/3.',
'Logaritma~log 2 + log 50 = …~2~52~100~1~log 100.',
'Persamaan & pertidaksamaan linear~|2x − 1| = 5, maka x = …~3 atau −2~3 atau 2~−3 atau 2~hanya 3~2x − 1 = ±5.',
'Sistem persamaan linear~3x + y = 10 dan x + y = 4. (x, y) = …~(3, 1)~(1, 3)~(2, 2)~(4, 0)~2x = 6.',
'Persamaan kuadrat~Jumlah akar x² − 9x + 20 = 0 …~9~−9~20~−20~−b/a.',
'Fungsi kuadrat~Puncak y = x² − 6x + 5 …~(3, −4)~(−3, 4)~(3, 4)~(6, 5)~x = 3.',
'Persamaan garis~Garis melalui (0, 2) bergradien −3 …~y = −3x + 2~y = 3x + 2~y = 2x − 3~y = −3x − 2~y = mx + c.',
'Perbandingan trigonometri~sin A = 3/5 (lancip). tan A = …~3/4~4/5~4/3~5/3~Sisi 3, 4, 5.',
'Komposisi & invers~f(x) = 3x, g(x) = x + 4. (f∘g)(2) = …~18~10~14~24~f(6).'
],[
'Eksponen~16^(3/4) = …~8~2³.',
'Barisan aritmetika~Jumlah 10 suku pertama 2, 4, 6, …?~110~5 × 22.',
'Perbandingan trigonometri~Tangga 10 m bersudut 30° dengan lantai. Tinggi (m, angka saja)?~5~10 × 1/2.',
'Vektor dasar~Panjang vektor (5, 12)?~13~√169.',
'Peluang~Peluang dadu lebih dari 4 (pecahan)?~1/3~2/6.'
]],hard:[[
'Eksponen~(a⁻² b³)⁻¹ = …~a²/b³~b³/a²~a²b³~1/(a²b³)~Pangkat dikali −1.',
'Bentuk akar~1/(√3 + √2) = …~√3 − √2~√3 + √2~√2 − √3~√5~Kalikan sekawan.',
'Logaritma~Jika log₂ 3 = a, maka log₂ 18 = …~1 + 2a~2a~a + 2~9a~18 = 2 × 3².',
'Persamaan & pertidaksamaan linear~|x − 2| ≤ 3 …~−1 ≤ x ≤ 5~x ≤ 5~−5 ≤ x ≤ 1~x ≥ −1~−3 ≤ x − 2 ≤ 3.',
'Fungsi kuadrat~Memotong sumbu X di 1 dan 5, melalui (0, 10) …~y = 2x² − 12x + 10~y = x² − 6x + 5~y = 2x² + 12x + 10~y = 2x² − 6x + 10~a = 2.',
'Fungsi & grafik~Domain 1/(x² − 4) …~x ≠ 2 dan x ≠ −2~x ≠ 4~x ≠ 2 saja~x > 2~Penyebut tidak nol.',
'Barisan geometri~12 + 4 + 4/3 + … = …~18~16~24~36~12 ÷ (2/3).',
'Sudut istimewa~tan 45° + sin 90° + cos 180° = …~1~3~0~2~1 + 1 − 1.',
'Komposisi & invers~Invers (2x − 1)/(x + 3) …~(3x + 1)/(2 − x)~(x + 3)/(2x − 1)~(3x − 1)/(x − 2)~(x + 1)/(2 − x)~Nyatakan x dalam y.',
'Peluang~Dari 52 kartu, peluang As atau kartu merah …~7/13~15/26~1/2~1/13~28/52.'
],[
'Eksponen~3^(2x−1) = 27. Nilai x?~2~2x − 1 = 3.',
'Sistem persamaan linear~x + y = 8, y + z = 10, x + z = 12. Nilai x?~5~Jumlah semua 15.',
'Barisan geometri~U2 = 6 dan U5 = 162. Rasionya?~3~r³ = 27.',
'Statistika~Variansi data 2, 4, 6, 8?~5~(9+1+1+9)/4.',
'Persamaan kuadrat~x² − kx + 9 = 0 berakar kembar dan k positif. Nilai k?~6~k² = 36.'
]]};
const RAW11={easy:[[
'Komposisi fungsi~f(x) = x + 2, g(x) = 3x. (g∘f)(1) = …~9~5~6~3~g(3).',
'Fungsi invers~Invers f(x) = x − 7 …~x + 7~7 − x~x − 7~x/7~Kebalikan dikurangi adalah ditambah.',
'Matriks~Ordo matriks [1 2; 3 4; 5 6] …~3×2~2×3~6×1~3×3~3 baris, 2 kolom.',
'Operasi matriks~[2 4] + [1 1] = …~[3 5]~[2 4]~[1 3]~[8]~Jumlahkan elemen seletak.',
'Determinan & invers matriks~det [1 0; 0 1] = …~1~0~2~−1~1×1 − 0.',
'Trigonometri lanjutan~cos 180° = …~−1~1~0~1/2~Titik (−1, 0).',
'Identitas trigonometri~sin²x + cos²x = …~1~0~2~tan²x~Identitas dasar.',
'Limit~lim x→4 (x + 1) = …~5~4~3~tidak ada~Substitusi.',
'Turunan aljabar~Turunan x⁴ …~4x³~x³~4x⁴~3x⁴~Pangkat turun.',
'Integral dasar~∫3x² dx = …~x³ + C~6x + C~3x³ + C~x² + C~Turunan x³ adalah 3x².'
],[
'Determinan & invers matriks~det [4 1; 2 3] = …~10~12 − 2.',
'Limit~lim x→1 (5x − 2) = …~3~5 − 2.',
'Persamaan lingkaran~Jari-jari x² + y² = 49?~7~√49.',
'Turunan aljabar~Turunan 7x adalah …~7~Turunan ax adalah a.',
'Peluang~Nilai 4C2?~6~4×3÷2.'
]],medium:[[
'Komposisi fungsi~f(x) = 2x, g(x) = x − 5. (f∘g)(x) = …~2x − 10~2x − 5~x − 10~2x + 10~2(x − 5).',
'Fungsi invers~Invers 3x + 6 …~(x − 6)/3~(x + 6)/3~3x − 6~x/3 + 6~y − 6 = 3x.',
'Operasi matriks~2 × [1 3; 0 2] = …~[2 6; 0 4]~[3 5; 2 4]~[2 3; 0 2]~[1 6; 0 4]~Semua elemen dikali 2.',
'Trigonometri lanjutan~sin 120° = …~√3/2~−√3/2~1/2~−1/2~Kuadran II positif.',
'Persamaan trigonometri~tan x = 1, 0° ≤ x ≤ 360° …~45° dan 225°~45° dan 135°~45° saja~135° dan 315°~Periode 180°.',
'Persamaan lingkaran~Pusat (x − 4)² + (y + 1)² = 16 …~(4, −1)~(−4, 1)~(4, 1)~(16, 0)~Tanda dibalik.',
'Limit~lim x→5 (x² − 25)/(x − 5) = …~10~0~5~25~x + 5.',
'Turunan aljabar~Turunan x² + 3x …~2x + 3~x + 3~2x~x² + 3~Turunkan tiap suku.',
'Integral dasar~∫(2x + 5) dx = …~x² + 5x + C~2x² + 5 + C~x² + 5 + C~2 + C~Integralkan tiap suku.',
'Distribusi peluang~Tiga koin, peluang tepat satu gambar …~3/8~1/8~1/2~1/3~3 dari 8.'
],[
'Operasi matriks~[1 2] × [5; 6] = …~17~5 + 12.',
'Aplikasi turunan~x stasioner dari y = x² − 10x?~5~2x − 10 = 0.',
'Integral dasar~∫ dari 0 ke 3 dari 2x dx = …~9~x² dari 0 ke 3.',
'Program linear~Maksimum x + 2y pada titik pojok (0,0), (4,0), (0,3)?~6~Di (0,3).',
'Barisan & deret lanjutan~Sn = n² + n. Nilai U6?~12~42 − 30.'
]],hard:[[
'Determinan & invers matriks~Invers [2 1; 5 3] …~[3 −1; −5 2]~[3 1; 5 2]~[−2 1; 5 −3]~[2 −1; −5 3]~det = 1.',
'Identitas trigonometri~sin 75° = …~(√6 + √2)/4~(√6 − √2)/4~√3/2~(√3 + 1)/4~sin(45° + 30°).',
'Identitas trigonometri~cos x = 4/5 (lancip). sin 2x = …~24/25~6/5~7/25~12/25~2 × 3/5 × 4/5.',
'Persamaan trigonometri~cos x = −√3/2, 0° ≤ x ≤ 360° …~150° dan 210°~30° dan 330°~120° dan 240°~150° dan 330°~Kuadran II dan III.',
'Persamaan lingkaran~Jari-jari x² + y² − 6x + 8y = 0 …~5~25~10~7~(x−3)² + (y+4)² = 25.',
'Limit~lim x→∞ (3x² − x)/(x² + 4) = …~3~0~1~∞~Koefisien pangkat tertinggi.',
'Turunan aljabar~Turunan (3x − 1)⁴ …~12(3x − 1)³~4(3x − 1)³~3(3x − 1)³~12(3x − 1)⁴~Aturan rantai.',
'Aplikasi turunan~Garis singgung y = x³ di x = 1 …~y = 3x − 2~y = 3x + 2~y = x~y = 3x − 1~m = 3, titik (1,1).',
'Trigonometri lanjutan~b = 3, c = 8, A = 60°. Sisi a = …~7~√73~√97~11~9 + 64 − 24 = 49.',
'Peluang~3 merah, 2 putih, ambil dua sekaligus. Keduanya merah …~3/10~9/25~3/5~2/5~3C2/5C2.'
],[
'Komposisi fungsi~f(g(x)) = 4x + 7 dan g(x) = 2x + 1. Nilai f(3)?~11~f(x) = 2x + 5.',
'Aplikasi turunan~Nilai minimum x³ − 12x untuk x > 0?~-16~Saat x = 2.',
'Aplikasi turunan~Keliling persegi panjang 40. Luas maksimumnya?~100~Persegi sisi 10.',
'Integral dasar~f′(x) = 3x² dan f(0) = 4. Nilai f(2)?~12~x³ + 4.',
'Barisan & deret lanjutan~Bola jatuh dari 8 m, pantulan 1/2 tinggi sebelumnya. Total lintasan (m, angka saja)?~24~8 × 1,5 ÷ 0,5.'
]]};
const RAW12={easy:[[
'Limit lanjutan~lim x→0 (sin x)/x = …~1~0~∞~tidak ada~Limit dasar.',
'Kekontinuan~f(x) = 1/(x − 2) tidak kontinu di x = …~2~−2~0~1~Penyebut nol.',
'Turunan aljabar~Turunan x⁵ …~5x⁴~x⁴~5x⁵~4x⁵~Pangkat turun.',
'Turunan trigonometri~Turunan sin x …~cos x~−cos x~sin x~−sin x~Turunan dasar.',
'Integral tak tentu~∫cos x dx = …~sin x + C~−sin x + C~cos x + C~−cos x + C~Turunan sin adalah cos.',
'Integral tentu~∫ dari 0 ke 2 dari 1 dx = …~2~0~1~4~2 − 0.',
'Vektor lanjutan~(1,0,0) · (0,1,0) = …~0~1~2~−1~Tegak lurus.',
'Permutasi~3! = …~6~3~9~5~3×2×1.',
'Kombinasi~5C1 = …~5~1~10~120~Memilih satu dari lima.',
'Geometri ruang~Pada kubus ABCD.EFGH, kedudukan AB dan EF …~sejajar~berpotongan~bersilangan~tegak lurus~Sama arah, sebidang.'
],[
'Limit lanjutan~lim x→0 (sin 2x)/x = …~2~a/b = 2/1.',
'Permutasi~Nilai 4!?~24~4×3×2×1.',
'Vektor lanjutan~(2,3,1) · (1,1,1) = …~6~2 + 3 + 1.',
'Integral tentu~∫ dari 0 ke 4 dari x dx = …~8~x²/2.',
'Kombinasi~Nilai 5C2?~10~5×4÷2.'
]],medium:[[
'Limit lanjutan~lim x→0 (sin 4x)/(2x) = …~2~1/2~4~8~4/2.',
'Turunan aljabar~Turunan x²/(x + 1) …~(x² + 2x)/(x + 1)²~2x/(x + 1)~(3x² + 2x)/(x + 1)²~2x~Aturan hasil bagi.',
'Turunan trigonometri~Turunan cos 5x …~−5 sin 5x~5 sin 5x~−sin 5x~5 cos 5x~Aturan rantai.',
'Aplikasi turunan~s = t³. Kecepatan saat t = 2 …~12~8~6~4~v = 3t².',
'Maksimum & minimum~Nilai maksimum −x² + 4x …~4~2~8~0~Saat x = 2.',
'Integral tak tentu~∫sin 2x dx = …~−1/2 cos 2x + C~1/2 cos 2x + C~−2 cos 2x + C~−cos 2x + C~Bagi dengan 2.',
'Luas daerah~Luas di bawah y = x dari 0 sampai 4 …~8~16~4~2~Segitiga 4×4÷2.',
'Volume benda putar~y = 3 dari 0 sampai 2 diputar pada sumbu X …~18π~6π~9π~36π~π × 9 × 2.',
'Permutasi~Susunan huruf BUKU …~12~24~6~4~4!/2!.',
'Jarak titik, garis, bidang~Diagonal ruang kubus berusuk 4 …~4√3~4√2~8~12~a√3.'
],[
'Kekontinuan~f = 3x untuk x < 1 dan x + k untuk x ≥ 1 kontinu. Nilai k?~2~3 = 1 + k.',
'Integral tentu~∫ dari 1 ke 2 dari 4x³ dx = …~15~16 − 1.',
'Kombinasi~Nilai 8C2?~28~8×7÷2.',
'Statistika & distribusi~x = 90, μ = 70, σ = 10. Nilai z?~2~20 ÷ 10.',
'Jarak titik, garis, bidang~Kubus ABCD.EFGH rusuk 9. Jarak A ke bidang CDHG?~9~Sama dengan AD.'
]],hard:[[
'Limit lanjutan~lim x→∞ (√(x² + 6x) − x) = …~3~6~0~∞~Kalikan sekawan.',
'Turunan trigonometri~Turunan x sin x …~sin x + x cos x~cos x~x cos x~sin x − x cos x~Aturan hasil kali.',
'Integral tak tentu~∫2x cos(x²) dx = …~sin(x²) + C~cos(x²) + C~x² sin x + C~2 sin x + C~u = x².',
'Luas daerah~Luas antara y = 4 − x² dan sumbu X …~32/3~16/3~8~16~Batas −2 sampai 2.',
'Volume benda putar~y = x² dari 0 sampai 1 diputar pada sumbu X …~π/5~π/3~π/4~π/2~∫x⁴ = 1/5.',
'Dimensi tiga~Sudut antara vektor (1,1,0) dan (1,0,0) …~45°~30°~60°~90°~cos = 1/√2.',
'Jarak titik, garis, bidang~Kubus rusuk 8. Jarak A ke bidang BDHF …~4√2~8√2~4~4√3~Setengah diagonal sisi.',
'Peluang majemuk~Tiga koin, peluang minimal satu gambar …~7/8~3/8~1/8~1/2~1 − 1/8.',
'Permutasi~6 orang duduk melingkar, dua orang harus berdampingan …~48~120~24~240~4! × 2.',
'Penalaran matematika~Jumlah semua bilangan genap dari 1 sampai 100 …~2.550~5.050~2.500~2.450~2 × (1 + … + 50).'
],[
'Turunan aljabar~f(x) = x⁴. Nilai turunan kedua di x = 1?~12~12x².',
'Maksimum & minimum~Karton 18×18 dipotong persegi sisi x di pojok menjadi kotak. Volume maksimum?~432~x = 3.',
'Penalaran matematika~Bola 3 warna. Minimal ambil berapa agar pasti 3 sewarna?~7~2×3 + 1.',
'Kombinatorika~Dari 5 pria dan 4 wanita dipilih 2 pria dan 1 wanita. Banyak cara?~40~10 × 4.',
'Aplikasi integral~C′(x) = 2x dan C(0) = 10. Nilai C(5)?~35~x² + 10.'
]]};
const ENG1={easy:[[
'Alphabet~Huruf vokal di bawah ini …~E~B~K~T~Vokal: A, E, I, O, U.',
'Pronunciation~Huruf yang tidak dibunyikan di awal “know” …~k~n~o~w~Dibaca “nou”.',
'Numbers~“Twelve” artinya …~12~20~2~22~Twelve = dua belas.',
'Colors~“Green” artinya …~hijau~abu-abu~kuning~biru~Green = hijau.',
'Days & Months~Hari setelah Monday …~Tuesday~Sunday~Thursday~Friday~Senin lalu Selasa.',
'Greetings~Sapaan di pagi hari …~Good morning~Good night~Goodbye~Good evening~Morning = pagi.',
'Self Introduction~My ___ is Rina.~name~am~from~like~My name is … = namaku …',
'Personal Pronouns~Kata ganti untuk seorang ibu …~she~he~it~they~She untuk perempuan.',
'To Be~I ___ a student.~am~is~are~be~I selalu berpasangan dengan am.',
'Articles~___ apple~an~a~two~many~Apple berawalan bunyi vokal.'
],[
'Classroom Objects~Tulis “buku” dalam bahasa Inggris.~book~Buku = book.',
'Numbers~Tulis angka 7 dengan kata bahasa Inggris.~seven~7 = seven.',
'To Be~Lengkapi dengan to be: She ___ happy.~is~She berpasangan dengan is.',
'Family~Tulis “ibu” dalam bahasa Inggris.~mother|mom|mum~Mother, mom, atau mum.',
'Singular & Plural~Tulis bentuk jamak dari “cat”.~cats~Tambahkan s.'
]],medium:[[
'Demonstrative Pronouns~___ are my books. (dekat)~These~This~That~Those~Dekat dan jamak.',
'Subject & Object Pronouns~I like ___. (dia perempuan)~her~she~hers~he~Setelah kata kerja pakai objek.',
'Numbers~“Forty” artinya …~40~14~4~44~Forty = empat puluh.',
'Days & Months~___ Friday~On~In~At~Of~On untuk hari.',
'Singular & Plural~Jamak dari “box” …~boxes~boxs~boxies~box~Akhiran x ditambah es.',
'Family~Saudara laki-laki ayah disebut …~uncle~aunt~cousin~nephew~Uncle = paman.',
'Classroom Objects~May I ___ your ruler?~borrow~lend~borrows~borrowing~Borrow = meminjam.',
'Articles~She waits for ___ hour.~an~a~two~many~Huruf h tidak dibunyikan.',
'This, That, These, Those~___ house over there is big.~That~These~Those~This~Jauh dan tunggal.',
'Daily Objects~The key is ___ my bag. (di dalam)~in~on~under~at~In = di dalam.'
],[
'Self Introduction~Terjemahkan: “Namaku Sari.”~My name is Sari|My name’s Sari~My name is + nama.',
'To Be~Lengkapi dengan to be: They ___ at home.~are~They berpasangan dengan are.',
'Singular & Plural~Tulis bentuk jamak dari “child”.~children~Bentuk tak beraturan.',
'Personal Pronouns~Ganti “Budi and Tia” dengan satu kata ganti subjek.~they~Dua orang yang dibicarakan.',
'Days & Months~Tulis bulan setelah April.~May~April lalu May.'
]],hard:[[
'To Be~Kalimat tanya yang benar …~Are you tired?~Do you tired?~Am you tired?~Is you tired?~You berpasangan dengan are.',
'Subject & Object Pronouns~This gift is for ___.~them~they~their~theirs~Setelah preposisi pakai objek.',
'Pronunciation~Cara mengucapkan awal kata “think” …~lidah menyentuh gigi~seperti t biasa~seperti s biasa~seperti d biasa~Bunyi th.',
'Articles~___ university~a~an~two~many~Bunyi awalnya “yu”.',
'Singular & Plural~Penulisan yang benar …~two babies~two babys~two baby~two babyes~y menjadi ies.',
'Numbers~“3rd” dibaca …~third~three~thirteen~thirty~Urutan ketiga.',
'Greetings~Ucapan berpamitan sebelum tidur …~Good night~Good evening~Good morning~Good afternoon~Good night untuk berpisah.',
'This, That, These, Those~Kalimat yang benar tentang sepatu …~These shoes are new.~This shoes are new.~These shoe are new.~Those shoes is new.~These + jamak + are.',
'Personal Pronouns~“Budi and I” diganti …~we~they~us~me~Termasuk pembicara, sebagai subjek.',
'Daily Objects~Kalimat tentang letak sepatu yang benar …~My shoes are under the bed.~My shoes is under the bed.~My shoes am under the bed.~My shoes be under the bed.~Jamak memakai are.'
],[
'To Be~Terjemahkan: “Dia (perempuan) tidak lelah.”~She is not tired|She isn’t tired|She’s not tired~S + to be + not.',
'To Be~Terjemahkan: “Apakah mereka di rumah?”~Are they at home|Are they home~To be di depan.',
'Subject & Object Pronouns~Terjemahkan: “Aku menyukainya.” (dia laki-laki)~I like him~Objek dari he adalah him.',
'This, That, These, Those~Terjemahkan: “Itu buku-bukuku.” (jauh)~Those are my books~Jauh dan jamak: those.',
'Numbers~Tulis angka 45 dengan kata bahasa Inggris.~forty-five~Puluhan lalu satuan.'
]]};
const ENG2={easy:[[
'Simple Present~She ___ to school every day.~goes~go~going~gone~She memakai verb + s/es.',
'Present Continuous~I am ___ now.~reading~read~reads~to read~am + V-ing.',
'Simple Past~We ___ a movie yesterday.~watched~watch~watches~watching~Yesterday memakai V2.',
'Simple Future~I ___ call you tomorrow.~will~did~was~have~Will + V1.',
'Regular & Irregular Verbs~Bentuk lampau dari “go” …~went~goed~gone~going~Go, went, gone.',
'Have & Has~He ___ a new bag.~has~have~is have~haves~He memakai has.',
'Possessive Adjectives~This is ___ room. (milikku)~my~me~mine~I~Kata milik sebelum benda.',
'Prepositions~The class starts ___ 8 o’clock.~at~in~on~to~At untuk jam.',
'There Is/Are~___ a cat under the chair.~There is~There are~It have~There be~Satu kucing.',
'WH Questions~___ do you live? — In Manado.~Where~When~Who~Why~Where menanyakan tempat.'
],[
'Do, Does, Did~Lengkapi: ___ you like milk? (do/does)~Do~You memakai do.',
'Asking Questions~Lengkapi dengan to be: ___ you busy?~Are~You berpasangan dengan are.',
'Adjectives~“Besar” dalam bahasa Inggris?~big|large~Big atau large.',
'Daily Activities~“Aku sarapan.” dalam bahasa Inggris?~I have breakfast|I eat breakfast~Have breakfast = sarapan.',
'Simple Past~Bentuk lampau (V2) dari “eat”?~ate~Eat, ate, eaten.'
]],medium:[[
'Do, Does, Did~She does not ___ fish.~like~likes~liked~liking~Setelah does not pakai V1.',
'Auxiliary Verbs~They ___ playing now.~are~do~have~does~are + V-ing.',
'Possessive Pronouns~That pencil is ___. (milikku)~mine~my~me~I~Berdiri sendiri.',
'Countable & Uncountable~How ___ water do you need?~much~many~few~a~Water tak terhitung.',
'There Is/Are~___ three books on the desk.~There are~There is~They are have~It is~Jamak memakai are.',
'Adverbs~He drives ___.~carefully~careful~care~carefulness~Menjelaskan cara menyetir.',
'Telling Time~“Half past seven” adalah pukul …~07.30~06.30~07.15~07.45~Lewat setengah jam dari 7.',
'Describing~She ___ long hair.~has~is~have~are~Ciri memakai has.',
'Prepositions~My birthday is ___ June.~in~on~at~to~In untuk bulan.',
'Simple Future~I am going to ___ my aunt.~visit~visiting~visited~visits~going to + V1.'
],[
'Simple Present~Ubah ke bentuk negatif: “He plays chess.”~He does not play chess|He doesn’t play chess~does not + V1.',
'Present Continuous~Terjemahkan: “Mereka sedang belajar.”~They are studying|They’re studying|They are learning|They’re learning~are + V-ing.',
'WH Questions~Kata tanya untuk menanyakan alasan?~why~Why = mengapa.',
'Possessive Adjectives~Lengkapi: Budi has a bike. ___ bike is red.~His~Milik laki-laki.',
'Have & Has~Lengkapi (have/has): My parents ___ a garden.~have~Subjek jamak.'
]],hard:[[
'Simple Past~Kalimat lampau negatif yang benar …~He didn’t come yesterday.~He didn’t came yesterday.~He don’t came yesterday.~He not come yesterday.~Setelah didn’t pakai V1.',
'Present Continuous~Kalimat tentang pemahaman yang benar …~I understand you now.~I am understanding you now.~I understanding you now.~I am understand you now.~Understand umumnya tidak diberi -ing.',
'Simple Future~Look at those clouds! It ___ rain.~is going to~will to~going~is go to~Ada tanda yang terlihat.',
'Countable & Uncountable~Penulisan benda tak terhitung yang benar …~some information~an information~informations~many information~Information tak terhitung.',
'Auxiliary Verbs~___ she finished her work?~Has~Is~Does~Do~has + V3.',
'Telling Time~“A quarter to five” adalah pukul …~04.45~05.15~05.45~04.15~15 menit menuju pukul 5.',
'Adverbs~She speaks English very ___.~well~good~goodly~best~Adverb dari good.',
'Asking Questions~Susunan yang benar …~Can you help me?~You can help me how?~Can help you me?~You help can me?~Modal di depan subjek.',
'Possessive Pronouns~Our house is small, but ___ is big. (milik mereka)~theirs~their~them~they’s~Menggantikan their house.',
'Regular & Irregular Verbs~V3 dari “write” …~written~wrote~writed~writing~Write, wrote, written.'
],[
'Do, Does, Did~Ubah menjadi pertanyaan: “She works here.”~Does she work here~Does + subjek + V1.',
'Simple Past~Terjemahkan: “Aku pergi ke pasar kemarin.”~I went to the market yesterday|Yesterday I went to the market|Yesterday, I went to the market~Go menjadi went.',
'There Is/Are~Terjemahkan: “Ada dua jendela.”~There are two windows~Jamak: there are.',
'WH Questions~Buat pertanyaan untuk jawaban “I wake up at five.”~What time do you wake up|When do you wake up~WH + do + subjek + V1.',
'Adjectives~Terjemahkan: “sebuah tas kecil berwarna merah”~a small red bag|a little red bag~Ukuran sebelum warna.'
]]};
const ENG3={easy:[[
'Present Perfect~I have ___ my homework.~finished~finish~finishing~finishes~have + V3.',
'Past Continuous~She ___ sleeping at ten last night.~was~were~is~be~She memakai was.',
'Future Continuous~At nine tonight I will be ___.~studying~study~studied~studies~will be + V-ing.',
'Comparative & Superlative~An elephant is ___ than a cat.~bigger~big~biggest~more big~Kata pendek + er.',
'Modals~He can ___ very fast.~run~runs~running~to run~Setelah modal pakai V1.',
'Imperatives~___ the door, please.~Close~Closes~Closing~To close~Perintah diawali V1.',
'Conjunctions~I like tea ___ coffee. (dan)~and~but~so~because~and = dan.',
'Adverbs of Frequency~Kata yang berarti “tidak pernah” …~never~always~often~sometimes~never = tidak pernah.',
'Directions~“Turn left” artinya …~belok kiri~belok kanan~jalan lurus~berhenti~left = kiri.',
'Invitations~___ you like to join us?~Would~Are~Do~Is~Would you like to …?'
],[
'Gerunds~Lengkapi: I enjoy ___ (read).~reading~enjoy + V-ing.',
'Infinitives~Lengkapi: I want ___ (learn).~to learn~want + to + V1.',
'Likes & Dislikes~Lengkapi: She likes ___ (cook).~cooking|to cook~like + V-ing atau to + V1.',
'Comparative & Superlative~Bentuk superlative dari “tall”?~tallest|the tallest~tall, taller, tallest.',
'Recount Text~Bentuk lampau yang dipakai untuk “is” dalam recount?~was~is menjadi was.'
]],medium:[[
'Present Perfect~We have lived here ___ 2020.~since~for~from~at~since untuk titik awal.',
'Past Continuous~I was reading when he ___.~came~was come~comes~coming~Kejadian singkat: Simple Past.',
'Comparative & Superlative~This is ___ film I have ever seen.~the best~the better~the goodest~best than~good, better, best.',
'Can, Could, May, Might~___ I borrow your pen, please? (sangat sopan)~May~Must~Should~Will~May untuk izin formal.',
'Must, Should, Have To~You ___ smoke here; it is forbidden.~must not~don’t have to~should to~might~must not = dilarang.',
'Conjunctions~He was tired, ___ he kept working.~but~so~because~or~Pertentangan.',
'Preferences~I prefer milk ___ tea.~to~than~from~of~prefer A to B.',
'Suggestions~How about ___ for a walk?~going~go~to go~goes~How about + V-ing.',
'Descriptive Text~Bagian awal teks deskriptif yang memperkenalkan objek …~identification~orientation~thesis~goal~Lalu diikuti description.',
'Procedure Text~Bagian teks prosedur yang berisi urutan langkah …~steps~goal~materials~events~steps = langkah.'
],[
'Adverbs of Manner~Ubah “careful” menjadi adverb.~carefully~adjective + ly.',
'Present Perfect~Terjemahkan: “Aku sudah makan.”~I have eaten|I’ve eaten|I have already eaten|I’ve already eaten~have + V3.',
'Opinions~Lengkapi: In my ___, this book is good.~opinion~In my opinion = menurutku.',
'Modals~Terjemahkan: “Aku bisa berenang.”~I can swim~can + V1.',
'Directions~“Jalan lurus” dalam bahasa Inggris?~go straight|go straight ahead|walk straight~go straight.'
]],hard:[[
'Present Perfect~Kalimat yang tepat tentang kemarin …~I saw him yesterday.~I have seen him yesterday.~I have saw him yesterday.~I seen him yesterday.~Waktu pasti memakai Simple Past.',
'Must, Should, Have To~“You don’t have to come” artinya …~kamu tidak perlu datang~kamu dilarang datang~kamu harus datang~kamu sebaiknya datang~Tidak wajib.',
'Gerunds~She is interested in ___ English.~learning~learn~to learn~learned~Setelah preposisi pakai V-ing.',
'Infinitives~They decided ___ early.~to leave~leaving~leave~left~decide + to + V1.',
'Future Continuous~This time next week, we ___ on the beach.~will be relaxing~will relaxing~will be relax~are relax~will be + V-ing.',
'Preferences~I would rather ___ at home than go out.~stay~to stay~staying~stayed~would rather + V1.',
'Likes & Dislikes~Ungkapan sangat tidak suka yang paling kuat …~I hate it.~I don’t mind it.~I quite like it.~I’m fine with it.~hate = benci.',
'Adverbs of Frequency~Letak adverb of frequency yang benar …~He is always late.~He always is late to.~He late is always.~Always he late is.~Adverb setelah to be.',
'Recount Text~Struktur recount text …~orientation, events, reorientation~goal, materials, steps~thesis, arguments~identification, description~Menceritakan pengalaman.',
'Invitations~Cara sopan menolak undangan …~I’d love to, but I can’t.~No, I don’t want.~Not me.~Stop asking.~Sertakan alasan bila perlu.'
],[
'Past Continuous~Terjemahkan: “Mereka sedang bermain ketika hujan turun.”~They were playing when it rained|When it rained they were playing|When it rained, they were playing|They were playing when it started to rain~were + V-ing when + V2.',
'Comparative & Superlative~Terjemahkan: “Dia lebih tinggi daripada aku.” (laki-laki)~He is taller than me|He’s taller than me|He is taller than I am|He’s taller than I am~taller than.',
'Suggestions~Terjemahkan: “Ayo belajar bersama.”~Let’s study together|Let us study together~Let’s + V1.',
'Imperatives~Terjemahkan: “Jangan terlambat.”~Don’t be late|Do not be late~Don’t + V1.',
'Conjunctions~Lengkapi: ___ it was raining, we went out. (walaupun)~although|though|even though~Menyatakan pertentangan.'
]]};
const ENG4={easy:[[
'Past Perfect~The bus had ___ before we arrived.~left~leave~leaving~leaves~had + V3.',
'Passive Voice~English is ___ in many countries.~spoken~speak~speaking~spoke~be + V3.',
'Conditional 0~If you freeze water, it ___ into ice.~turns~will turned~turned~turning~Fakta: present, present.',
'Conditional 1~If it is sunny, we ___ swim.~will~would~had~were~Kemungkinan nyata.',
'Relative Clauses~The woman ___ lives next door is a nurse.~who~which~where~whose~who untuk orang.',
'Phrasal Verbs~“Give up” berarti …~menyerah~memberi hadiah~bangun~mencari~give up = berhenti berusaha.',
'Collocations~Please ___ attention to the teacher.~pay~make~do~give up~pay attention.',
'Word Formation~Kata benda dari “happy” …~happiness~happily~unhappy~happier~Akhiran -ness.',
'Narrative~Bagian cerita yang memperkenalkan tokoh dan latar …~orientation~complication~resolution~thesis~Pembuka narrative.',
'News Item~Teks yang melaporkan peristiwa penting …~news item~procedure~narrative~description~Berita.'
],[
'Active Voice~Ubah ke bentuk aktif: “The cake was baked by Ana.”~Ana baked the cake~Pelaku menjadi subjek.',
'Phrasal Verbs~Lengkapi: Please turn ___ the light (matikan).~off~turn off = mematikan.',
'Word Formation~Lawan kata “possible” dengan awalan?~impossible~Awalan im-.',
'Reported Speech~Lengkapi: He said, “I am tired.” → He said he ___ tired.~was~am menjadi was.',
'Explanation~Teks yang menjelaskan proses terjadinya hujan disebut teks?~explanation|explanation text~Menjelaskan bagaimana sesuatu terjadi.'
]],medium:[[
'Past Perfect Continuous~She had ___ for two hours before the bus came.~been waiting~waiting~be waiting~been wait~had been + V-ing.',
'Future Perfect~By next June, I ___ my studies.~will have finished~will finishing~have will finish~will has finished~will have + V3.',
'Future Perfect Continuous~By May he will have been ___ here for two years.~working~worked~work~works~will have been + V-ing.',
'Conditional 2~If I ___ a million dollars, I would travel.~had~have~will have~has~Type 2: past + would.',
'Noun Clauses~I do not know where ___.~he lives~does he live~lives he~do he live~Susunan berita.',
'Adjective Clauses~The house ___ roof is red is mine.~whose~who~which~whom~whose untuk kepemilikan.',
'Direct & Indirect Speech~She said, “Open the window.” → She told me ___ the window.~to open~open~opening~opened~Perintah: told + to V1.',
'Analytical Exposition~Struktur analytical exposition …~thesis, arguments, reiteration~orientation, events~goal, steps~issue, sources~Meyakinkan bahwa sesuatu penting.',
'Hortatory Exposition~Penutup teks hortatory exposition berupa …~recommendation~reiteration~resolution~coda~Saran tindakan.',
'Discussion~Ciri utama teks discussion …~membahas dua sisi isu~hanya membela satu sisi~memberi langkah membuat sesuatu~menceritakan liburan~Pro dan kontra.'
],[
'Passive Voice~Ubah ke pasif: “They clean the room.”~The room is cleaned|The room is cleaned by them~be + V3.',
'Relative Clauses~Lengkapi: This is the city ___ I was born.~where|in which~Menunjuk tempat.',
'Collocations~Lengkapi: I need to ___ my homework.~do|finish~do homework.',
'Past Perfect~Terjemahkan: “Dia sudah pergi sebelum aku datang.” (laki-laki)~He had left before I came|He had left before I arrived|He had gone before I came|He had gone before I arrived~had + V3.',
'Word Formation~Kata benda dari “decide”?~decision~Akhiran -sion.'
]],hard:[[
'Conditional 3~If she had left earlier, she ___ the train.~would have caught~would catch~will have caught~had caught~would have + V3.',
'Conditional 2~Nasihat yang tepat …~If I were you, I would apologize.~If I am you, I would apologize.~If I were you, I will apologize.~If I would be you, I apologize.~Were untuk pengandaian.',
'Passive Voice~Bentuk pasif dari “Someone has stolen my bike.” …~My bike has been stolen.~My bike has stolen.~My bike was been stolen.~My bike is stole.~has been + V3.',
'Reported Speech~“Where do you live?” he asked. → He asked me ___.~where I lived~where did I live~where do I live~where I live did~Susunan berita dan tense mundur.',
'Past Perfect Continuous~Fungsi past perfect continuous …~menekankan durasi sebelum titik lampau~menyatakan rencana besok~menyatakan fakta umum~memberi perintah~Durasi di masa lalu.',
'Relative Clauses~Kalimat dengan koma yang benar …~My father, who is a farmer, gets up early.~My father, that is a farmer, gets up early.~My father, which is a farmer, gets up early.~My father who, is a farmer gets up early.~that tidak dipakai setelah koma.',
'Phrasal Verbs~“The meeting was put off.” berarti rapatnya …~ditunda~dibatalkan selamanya~dimulai~dipercepat~put off = menunda.',
'Narrative~Bagian yang berisi masalah dalam cerita …~complication~orientation~coda~identification~Konflik.',
'Conditional 0~Kalimat conditional type 0 …~If people do not sleep, they get tired.~If I sleep, I will dream.~If I slept, I would dream.~If I had slept, I would have dreamed.~Present di kedua klausa.',
'Noun Clauses~Kalimat dengan noun clause sebagai subjek …~What she said surprised me.~The girl who sang left.~I left because it rained.~When he came, I ate.~Klausa menempati posisi subjek.'
],[
'Conditional 3~Lengkapi: If I ___ (know), I would have helped.~had known~If + had + V3.',
'Conditional 1~Terjemahkan: “Jika aku punya waktu, aku akan meneleponmu.”~If I have time, I will call you|If I have time, I’ll call you|I will call you if I have time|I’ll call you if I have time~if + present, will + V1.',
'Direct & Indirect Speech~Ubah: She said, “I can swim.” → She said that she ___ swim.~could~can menjadi could.',
'Future Perfect~Lengkapi: By 2030, she ___ (graduate).~will have graduated~will have + V3.',
'Adjective Clauses~Gabungkan: “I met a man. He speaks Japanese.”~I met a man who speaks Japanese|I met a man that speaks Japanese~who menggantikan he.'
]]};
const ENG5={easy:[[
'Tenses Review~I ___ here since 2022.~have lived~live~am living yesterday~lived tomorrow~since memakai perfect.',
'Advanced Passive~The form must ___ signed today.~be~is~been~being~modal + be + V3.',
'Inversion~Never ___ I seen such a sunset.~have~has~am~was~Inversi: aux + subjek.',
'Parallel Structures~She likes hiking, swimming, and ___.~cycling~to cycle~cycle~cycled~Bentuknya harus sama.',
'Idioms~“A piece of cake” berarti …~sangat mudah~sangat lapar~kue ulang tahun~sangat mahal~Idiom.',
'Formal & Informal~Kata yang lebih formal untuk “help” …~assist~give a hand~back up~chip in~assist lazim di tulisan resmi.',
'Academic Vocabulary~“Evidence” berarti …~bukti~pendapat~contoh soal~ringkasan~evidence = bukti.',
'Reading Comprehension~Membaca cepat untuk mendapat gambaran umum disebut …~skimming~scanning~editing~spelling~skimming = gambaran umum.',
'Paragraph Writing~Kalimat yang memuat ide utama paragraf …~topic sentence~closing remark~footnote~caption~Ide utama.',
'Listening~Ungkapan untuk meminta pengulangan …~Could you repeat that?~I am leaving now.~That is mine.~See you soon.~Minta diulang.'
],[
'Advanced Modals~Lengkapi: The road is wet. It must ___ rained.~have~must have + V3.',
'Advanced Phrasal Verbs~Lengkapi: I can’t put up ___ this noise.~with~put up with = tahan.',
'Complex Sentences~Lengkapi: ___ he was sick, he stayed home. (karena)~because|since|as~Menyatakan sebab.',
'Subjunctive~Lengkapi: I wish I ___ taller. (to be)~were~Pengandaian.',
'Essay Writing~Bagian esai yang memuat thesis statement?~introduction|the introduction~Di pembuka.'
]],medium:[[
'Advanced Conditionals~___ you finish early, you may go home. (asalkan)~Provided that~Unless~Despite~Although~provided that = asalkan.',
'Mixed Conditionals~If I had slept well, I ___ tired now.~would not be~will not be~am not~had not been~Akibat di masa sekarang.',
'Subjunctive~The teacher insisted that he ___ on time.~be~is~was being~will be~insist that + V1.',
'Participle Clauses~___ the door, she saw a parcel.~Opening~Opened~To opening~Opens~Aktif: V-ing.',
'Reduced Relative Clauses~The students ___ in the hall are waiting.~sitting~sat they~who sitting~sits~who are dipendekkan.',
'Advanced Modals~You ___ told me earlier; now it is too late.~should have~should~must~can~Penyesalan.',
'Inversion~Not only ___ late, but he also forgot his book.~was he~he was~he is~did he was~Inversi setelah Not only.',
'Critical Reading~Kalimat yang berupa opini …~This is the best phone ever.~The phone weighs 180 grams.~It was released on Monday.~It has two cameras.~Tidak dapat diverifikasi.',
'Argumentative Writing~Jawaban atas argumen lawan disebut …~rebuttal~thesis~summary~hook~Sanggahan.',
'Summary Writing~Ringkasan yang baik …~memakai kata sendiri tanpa opini~menyalin semua kalimat~menambah pendapat baru~lebih panjang dari aslinya~Setia pada isi.'
],[
'Advanced Passive~Ubah: “People say he is rich.” → He is said ___ rich.~to be~said to + V1.',
'Tenses Review~Lengkapi: By 2030, they ___ the bridge. (build)~will have built~Future Perfect.',
'Formal & Informal~Bentuk formal dari “kids”?~children~Lebih resmi.',
'Idioms~Lengkapi idiom: once in a blue ___.~moon~Artinya sangat jarang.',
'Academic Vocabulary~Kata penghubung formal untuk “selain itu” yang berawalan F?~furthermore~Menambah gagasan.'
]],hard:[[
'Advanced Conditionals~Bentuk inversi dari “If I had known” …~Had I known~Did I know~Have I knew~Known I had~Buang if, majukan had.',
'Mixed Conditionals~If he were more careful, he ___ the vase yesterday.~would not have broken~would not break~will not break~had not broken~Sifat sekarang, akibat lampau.',
'Participle Clauses~Kalimat tanpa “dangling participle” …~Walking home, I got wet.~Walking home, the rain fell on me.~Walking home, my bag got wet.~Walking home, it was raining on me.~Subjek harus sama.',
'Parallel Structures~Kalimat paralel yang benar …~He wants to read, to write, and to paint.~He wants to read, writing, and paint it.~He wants reading, to write, and painted.~He wants to read, write, and painting.~Bentuk sama.',
'Reduced Relative Clauses~“The report which was written by Lia” dipendekkan menjadi …~The report written by Lia~The report writing by Lia~The report was written Lia~The report write by Lia~Pasif: V3.',
'Complex Sentences~Kalimat majemuk bertingkat …~Although it was late, we kept working.~It was late and we worked.~We worked. It was late.~It was late, we worked.~Ada anak kalimat.',
'Advanced Modals~“He can’t have seen us.” berarti …~mustahil dia melihat kita~dia seharusnya melihat kita~dia boleh melihat kita~dia akan melihat kita~Dugaan mustahil.',
'Critical Reading~“Sales rose after the ad, so the ad caused it.” Masalahnya …~menganggap urutan waktu sebagai sebab~ejaannya salah~terlalu banyak data~tidak ada kata kerja~Korelasi bukan sebab.',
'Argumentative Writing~Thesis statement yang paling baik …~Schools should start later because students need sleep.~School is a place.~I will talk about schools.~Many schools exist.~Bisa diperdebatkan.',
'Listening~Ungkapan “That said,” menandakan …~akan ada pertentangan~akhir ceramah~contoh tambahan yang sama~salam pembuka~Penanda wacana.'
],[
'Inversion~Ubah dengan inversi: “I have rarely heard this.” → Rarely ___.~have I heard this~Aux sebelum subjek.',
'Mixed Conditionals~Lengkapi: If I had taken the job, I ___ in Bali now. (live)~would live|would be living~Akibat di masa sekarang.',
'Advanced Passive~Lengkapi: I had my bike ___ yesterday. (repair)~repaired~have + objek + V3.',
'Advanced Phrasal Verbs~Satu kata kerja untuk “come up with” (an idea) yang berawalan I?~invent~Menciptakan ide.',
'Participle Clauses~Lengkapi: ___ finished the work, he went home. (have)~having~Having + V3.'
]]};
const ENG6={easy:[[
'Advanced Grammar~___ I need is a rest.~What~That~Which~It~Cleft dengan What.',
'Complex Vocabulary~Kata bernada positif untuk orang yang hemat …~thrifty~stingy~wasteful~greedy~thrifty = hemat.',
'Business English~Pembuka email resmi yang tepat …~Dear Mr. Tan,~Yo Tan!~Hey you,~What’s up,~Sapaan resmi.',
'Presentation~Kalimat untuk pindah ke bagian berikutnya …~Let’s move on to the next point.~Goodbye everyone.~I forgot everything.~Stop listening.~Penanda transisi.',
'Debate~Topik yang diperdebatkan disebut …~motion~hook~rubric~citation~motion = mosi.',
'TOEFL~Lembaga penyelenggara TOEFL …~ETS~UNESCO~WHO~FIFA~Educational Testing Service.',
'IELTS~Hasil IELTS dinyatakan dalam …~band 0–9~huruf A–E~persentase saja~bintang 1–5~Skala band.',
'English for University~“Deadline” berarti …~batas waktu~daftar hadir~nilai akhir~ruang kelas~Batas pengumpulan.',
'Communication~Ungkapan saat tidak menangkap ucapan lawan bicara …~Sorry, I didn’t catch that.~I don’t care.~Speak no more.~That is all.~Sopan.',
'Public Speaking~Kalimat pembuka penarik perhatian disebut …~hook~appendix~footer~index~Pembuka pidato.'
],[
'Formal Discussion~Lengkapi: May I ___ something? (menambahkan)~add~May I add something.',
'Academic English~Lengkapi: The results ___ that sleep matters. (menunjukkan, hati-hati; berawalan S)~suggest~suggest lebih hati-hati dari prove.',
'Writing & Editing~Tahap terakhir memeriksa salah ketik disebut?~proofreading|proofread~Setelah revisi.',
'Academic Writing~Bagian laporan yang menafsirkan hasil?~discussion|the discussion~Setelah results.',
'Advanced Grammar~Lengkapi: It was Dina ___ solved the problem.~who|that~It was … who.'
]],medium:[[
'Advanced Sentences~The more you read, ___ you learn.~the more~more~most~the most~The more…, the more….',
'Academic Writing~Gagasan orang lain yang ditulis ulang tetap harus …~diberi sitasi~dibiarkan tanpa sumber~dihapus namanya~diakui sebagai milik sendiri~Hindari plagiarisme.',
'Argumentative Essays~Kata untuk mengakui pandangan lawan …~Admittedly~Therefore~Firstly~Similarly~Konsesi.',
'Critical Analysis~Anggapan yang tidak dinyatakan penulis disebut …~assumption~citation~abstract~caption~Asumsi.',
'Text Interpretation~“Great, another delay.” bernada …~sarkastis~gembira tulus~netral ilmiah~kagum~Sindiran.',
'Advanced Reading~Kata “however” menandakan …~pertentangan~sebab~urutan waktu~contoh~Kontras.',
'Advanced Listening~Cara mencatat yang efektif …~menulis kata kunci~menulis setiap kata~tidak mencatat apa pun~menyalin sambil melamun~Catat ide.',
'Business English~“Please reply by Friday.” berarti …~paling lambat Jumat~mulai Jumat~hanya sesudah Jumat~setiap Jumat~by = tenggat.',
'Debate~Sanggahan yang baik menyerang …~argumennya~penampilan lawan~nama lawan~suara lawan~Gagasan, bukan orang.',
'TOEFL~Sejak Januari 2026, skala skor TOEFL iBT …~1–6~0–9~0–1.000~A–F~Format baru ETS.'
],[
'Business English~Lengkapi: I look forward to ___ from you. (hear)~hearing~to di sini preposisi.',
'Complex Vocabulary~Lengkapi (berarti sangat meyakinkan, berawalan C): The evidence is ___.~compelling|convincing~Kata akademik.',
'English for University~Lengkapi: Could I ___ a question? (bertanya)~ask~ask a question.',
'Presentation~Lengkapi: Are there any ___? (pertanyaan)~questions~Sesi tanya jawab.',
'Writing & Editing~Mengubah isi dan susunan naskah disebut?~revising|revision~Berbeda dari proofreading.'
]],hard:[[
'Advanced Grammar~Kalimat cleft yang benar …~It is patience that we need.~It is patience what we need.~Is patience that we need.~It patience is that need we.~It is … that.',
'Advanced Sentences~Kalimat dengan appositive yang benar …~Raka, my classmate, won.~Raka my, classmate won.~Raka, won my classmate.~My Raka classmate, won a.~Penjelas diapit koma.',
'Academic English~Kalimat paling hati-hati …~This may be linked to stress.~This proves stress causes everything.~Stress is always the reason.~Nobody can doubt it.~Hedging.',
'Academic Writing~Parafrase yang baik …~mengubah susunan dan kata, lalu menyebut sumber~mengganti satu kata saja~menyalin tanpa tanda petik~menghapus sumber~Tetap bersitasi.',
'Argumentative Essays~Contoh generalisasi tergesa-gesa …~Temanku gagal, jadi semua orang pasti gagal.~Survei besar menunjukkan kecenderungan.~Data ini masih terbatas.~Perlu penelitian lanjutan.~Satu contoh tidak cukup.',
'Critical Analysis~Perbedaan analysis dari summary …~analysis menilai, summary menyampaikan isi~analysis lebih pendek~summary wajib memuat opini~keduanya sama~Menilai.',
'Text Interpretation~“She forced a smile.” menyiratkan …~senyumnya tidak tulus~ia sangat bahagia~ia sedang tidur~ia tertawa keras~forced = dipaksakan.',
'Advanced Reading~“Costs fell; thus, profit rose.” Kata “thus” menunjukkan …~akibat~pertentangan~contoh~syarat~thus = jadi.',
'Formal Discussion~Cara paling santun untuk tidak setuju …~I see your point, but I have a concern.~You are completely wrong.~That is nonsense.~Be quiet.~Akui dulu.',
'Communication~Parafrase untuk mengecek pemahaman …~So you mean we should wait?~Whatever.~I was not listening.~Talk later, maybe never.~Konfirmasi.'
],[
'Advanced Grammar~Terjemahkan memakai “What I need is …”: “Yang kubutuhkan adalah waktu.”~What I need is time~Cleft sentence.',
'Advanced Sentences~Lengkapi: So tired ___ he that he fell asleep.~was~Inversi setelah so + adjective.',
'IELTS~Sebutkan bagian IELTS yang menguji kemampuan berbicara.~speaking|the speaking test|speaking test~Ada empat bagian.',
'Advanced Listening~Lengkapi: “That ___, there are risks.” (meski begitu)~said~That said = meski begitu.',
'Public Speaking~Terjemahkan: “Terima kasih sudah mendengarkan.”~Thank you for listening|Thanks for listening~Penutup pidato.'
]]};
const isEn=g=>g.startsWith('Level');
const norm=t=>t.toLowerCase().replace(/’/g,"'").replace(/[.,!?]/g,'').replace(/-/g,' ').replace(/\s+/g,' ').trim();
const BANK=Object.entries({'SD Kelas 4':RAW,'SD Kelas 5':RAW5,'SD Kelas 6':RAW6,'SMP Kelas 7':RAW7,'SMP Kelas 8':RAW8,'SMP Kelas 9':RAW9,'SMA Kelas 10':RAW10,'SMA Kelas 11':RAW11,'SMA Kelas 12':RAW12,'Level 1 Absolute Beginner':ENG1,'Level 2 Beginner':ENG2,'Level 3 Elementary':ENG3,'Level 4 Intermediate':ENG4,'Level 5 Upper Intermediate':ENG5,'Level 6 Advanced':ENG6}).flatMap(([grade,raw])=>Object.entries(raw).flatMap(([df,[mc,es]])=>[...mc,...es].map((row,n)=>{const a=row.split('~'),m=n<mc.length;return{id:`${isEn(grade)?'eng-l'+grade.split(' ')[1]:'math-g'+grade.split(' ').pop()}-${df}-${n}`,subject:isEn(grade)?'english':'matematika',grade,difficulty:df,type:m?'multiple-choice':'essay',topic:a[0],question:a[1],answer:a[2],options:m?a.slice(2,6):[],explanation:a[a.length-1]}})));
const QG=[...new Set(BANK.map(q=>q.grade))];let KL=QG[0];
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* nilai angka: 6.000, 0,5, 3/6, "150 menit"; selain itu dinilai mandiri */
const num=t=>{const m=String(t).toLowerCase().replace(/−/g,'-').replace(/\s|rp|\.(?=\d{3})/g,'').replace(/(cm³|cm²|cm|km\/jam|km|liter|menit|detik|permen|%)$/,'').match(/^(-?\d+(?:,\d+)?)(?:\/(\d+))?$/);return m?parseFloat(m[1].replace(',','.'))/(m[2]||1):null};
let Q=null;
const box=$('#p-quiz');
function menu(){Q=null;box.innerHTML=`<div class="card"><h3>Kuis ${subj(KL)} ${KL}</h3><p><label>Jenjang <select id="qKelas">${QG.map(k=>`<option${k===KL?' selected':''}>${k}</option>`).join('')}</select></label></p><p>Bank soal saat ini: ${BANK.filter(q=>q.grade===KL&&q.options.length).length} pilihan ganda dan ${BANK.filter(q=>q.grade===KL&&!q.options.length).length} esai (target 500). Satu permainan: 10 pilihan ganda + 5 esai. Kelas dan level lain belum tersedia.</p><p><label>Kesulitan <select id="qDiff"><option value="">Campuran</option><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option></select></label></p><p><label><input type="checkbox" id="qExam"> Mode ujian (pembahasan setelah selesai)</label></p><button class="btn" data-start>Mulai Kuis</button></div>`}
function play(df,exam){const pool=BANK.filter(q=>q.grade===KL&&(!df||q.difficulty===df)),take=(mc,n)=>mix(pool.filter(q=>!!q.options.length===mc)).slice(0,n);
Q={df,exam,done:false,saved:false,list:[...take(true,10),...take(false,5)].map(q=>({...q,opts:mix(q.options),user:'',ok:null}))};draw()}
const why=q=>`<p><b>Jawaban: ${esc(q.answer.split('|').join(' / '))}</b><br>${esc(q.explanation)}</p>${q.subject==='english'&&!q.options.length?'<small>Rubrik: grammar, kosakata, susunan kalimat, dan kesesuaian dengan soal.</small>':''}`;
function draw(){const right=Q.list.filter(q=>q.ok).length,pending=Q.list.filter(q=>q.ok===null).length,n=Math.round(right/15*100);let top='';
if(Q.done){if(!pending&&!Q.saved){Q.saved=true;X.quiz=[{d:today(),n,k:KL},...(X.quiz||[])].slice(0,20);keep()}
const weak=[...new Set(Q.list.filter(q=>q.ok===false).map(q=>q.topic))];
top=`<div class="card c"><h3>${pending?'Nilai sementara':'Nilai'}: ${n}</h3><p>Benar ${right} · Salah ${15-right-pending} · ${n}%${pending?` · ${pending} esai menunggu penilaianmu`:''}</p><p>${n>=80?'Hebat sekali! ♡':n>=50?'Bagus, kamu terus berkembang ♡':'Tidak apa-apa, setiap latihan membuatmu makin paham ♡'}</p>${weak.length?`<p>Pelajari lagi: ${weak.map(esc).join(', ')}</p>`:''}<button class="btn" data-again>Ulangi kuis</button> <button class="btn ghost" data-back>Kembali ke materi</button></div>`}
box.innerHTML=top+Q.list.map((q,i)=>{const shown=Q.done||(!Q.exam&&q.options.length&&q.user);return `<div class="card"><p><small>${i+1}. ${q.difficulty.toUpperCase()} · ${esc(q.topic)}</small><br>${esc(q.question)}</p>${q.options.length?q.opts.map((o,k)=>`<button class="mitem${q.user===o?' on':''}" data-q="${i}" data-k="${k}"${shown?' disabled':''}>${'ABCD'[k]}. ${esc(o)}</button>`).join(''):`<input class="qEs" data-q="${i}" value="${esc(q.user)}" aria-label="Jawaban esai" placeholder="${q.subject==='english'?'Tulis jawabanmu':'Tulis angka jawabanmu'}"${Q.done?' disabled':''}>`}${shown?`<p>${q.ok?'✅ Benar':q.ok===false?'🌷 Belum tepat':'Bandingkan dengan kunci, lalu nilai sendiri:'}</p>${why(q)}${q.ok===null?`<button class="btn sm" data-self="1" data-q="${i}">Jawabanku benar</button> <button class="btn ghost sm" data-self="0" data-q="${i}">Belum tepat</button>`:''}`:''}</div>`}).join('')+(Q.done?'':'<button class="btn" data-end>Selesai & lihat nilai</button>')}
box.onchange=e=>{if(e.target.id==='qKelas'){KL=e.target.value;menu()}};
box.oninput=e=>{if(e.target.classList.contains('qEs'))Q.list[e.target.dataset.q].user=e.target.value};
box.onclick=e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset,q=Q&&Q.list[d.q];
if('start' in d)return play($('#qDiff').value,$('#qExam').checked);
if('again' in d){play(Q.df,Q.exam);return box.scrollIntoView()}
if('back' in d){menu();p=[subj(KL),KL];r();return tab('mat')}
if('k' in d){q.user=q.opts[d.k];q.ok=q.user===q.answer}
if('self' in d)q.ok=d.self==='1';
if('end' in d){Q.done=true;Q.list.forEach(x=>{if(x.options.length)x.ok=x.user===x.answer;else if(x.subject==='english'){const u=norm(x.user);x.ok=!u?false:x.answer.split('|').some(a=>norm(a)===u)||null}else{const v=num(x.user);x.ok=!x.user.trim()?false:v===null?null:Math.abs(v-num(x.answer))<1e-9}})}
draw();if('end' in d)box.scrollIntoView()};
/* ===== Tampilan baca materi ===== */
const Q3=(t,o,b,w)=>[t,o,b,w];
const DEEP={
'SD Kelas 4|Pecahan senilai':{h:`<h3>Lihat gambarnya</h3><svg viewBox="0 0 320 126" role="img" aria-label="Tiga batang sama panjang: 1/2, 2/4, dan 4/8 diarsir sama besar">${[2,4,8].map((n,r)=>[...Array(n)].map((_,i)=>`<rect x="${i*264/n}" y="${r*44}" width="${264/n}" height="34" fill="${i<n/2?'#d9759f':'none'}" stroke="currentColor"/>`).join('')+`<text x="276" y="${r*44+23}" fill="currentColor">${n/2}/${n}</text>`).join('')}</svg><p>Ketiga batang sama panjang, dan bagian berwarnanya juga sama panjang. Jumlah potongannya berbeda, tetapi nilainya sama.</p><h3>Mengapa boleh dikali?</h3><p>Mengalikan pembilang dan penyebut dengan 2 berarti setiap potongan dibelah dua. Potongan yang diwarnai jadi dua kali lebih banyak, seluruh potongan juga, sehingga luas yang diwarnai tidak berubah.</p><h3>Di kehidupan sehari-hari</h3><p>Setengah liter air sama dengan 2 gelas takar berisi seperempat liter.</p>`,
q:[Q3('3/5 = …/20',['12','18','15'],0,'5 × 4 = 20, jadi 3 × 4 = 12.'),Q3('Bentuk paling sederhana dari 6/9 adalah …',['3/6','2/3','1/3'],1,'6 dan 9 sama-sama dibagi 3.'),Q3('Mana yang senilai dengan 3/4?',['6/7','9/16','9/12'],2,'3×3 = 9 dan 4×3 = 12.')]},
'SMP Kelas 8|Teorema Pythagoras':{h:`<h3>Lihat gambarnya</h3><svg viewBox="-20 0 280 170" role="img" aria-label="Segitiga siku-siku dengan sisi 3, 4, dan sisi miring 5"><path d="M40 20V140H200Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M40 125H55V140" fill="none" stroke="currentColor"/><g fill="currentColor"><text x="-12" y="84">a = 3</text><text x="100" y="162">b = 4</text><text x="128" y="72">c = 5</text></g></svg><p><b>Sisi miring (hipotenusa)</b> adalah sisi di depan sudut siku-siku dan selalu paling panjang. Teorema ini hanya berlaku untuk segitiga siku-siku.</p><h3>Langkah mengerjakan</h3><ol><li>Temukan sudut siku-siku, lalu tandai sisi di depannya sebagai c.</li><li>Jika mencari c: c² = a² + b². Jika mencari sisi lain: a² = c² − b².</li><li>Hitung, lalu ambil akar kuadratnya.</li></ol><h3>Di kehidupan sehari-hari</h3><p>Tangga dengan kaki 1,5 m dari tembok yang menyentuh tembok setinggi 2 m panjangnya √(2,25 + 4) = 2,5 m.</p>`,
q:[Q3('Sisi siku-siku 6 dan 8. Sisi miringnya …',['14','10','100'],1,'36 + 64 = 100, lalu √100 = 10.'),Q3('Sisi miring 13, satu sisi 5. Sisi lainnya …',['12','8','18'],0,'169 − 25 = 144, lalu √144 = 12.'),Q3('Apakah 7, 24, 25 membentuk segitiga siku-siku?',['Tidak','Ya'],1,'49 + 576 = 625 = 25².')]},
'Level 2 Beginner|Simple Present':{h:`<h3>Tabel pola</h3><table><tr><th>Jenis</th><th>I, you, we, they</th><th>he, she, it</th></tr><tr><td>Positif</td><td>I work.</td><td>She works.</td></tr><tr><td>Negatif</td><td>I do not work.</td><td>She does not work.</td></tr><tr><td>Tanya</td><td>Do you work?</td><td>Does she work?</td></tr></table><h3>Aturan akhiran untuk he, she, it</h3><ul><li>Umumnya tambah <b>-s</b>: read → reads.</li><li>Berakhiran o, ch, sh, s, x, z: tambah <b>-es</b>: go → goes, watch → watches.</li><li>Konsonan + y: ganti jadi <b>-ies</b>: study → studies.</li><li>Khusus: have → has.</li></ul><p>Setelah <b>does</b> atau <b>doesn’t</b>, kata kerja kembali ke bentuk dasar.</p><h3>Kapan dipakai?</h3><p>Untuk kebiasaan (I wake up at five.), fakta umum (Water boils at 100 °C at sea level.), dan jadwal tetap (The train leaves at seven.).</p>`,
q:[Q3('She ___ to school every day.',['go','goes','going'],1,'Subjek she, dan go berakhiran o.'),Q3('___ your brother like tea?',['Does','Do','Is'],0,'“Your brother” sama dengan he.'),Q3('He doesn’t ___ football.',['plays','playing','play'],2,'Setelah doesn’t pakai bentuk dasar.')]}};
const NAMA={'Pengertian':'Pengantar','Tujuan':'Tujuan belajar','Mini practice':'Cek pemahaman','Latihan':'Cek pemahaman','Quick tips':'Tips cepat','Easy memorization':'Cara mengingat'};
const gambar=r;r=()=>{gambar();const[s,g,m]=p,k=g+'|'+m;if(!m||!MAT[k])return;
 const card=$('#st .card');card.classList.add('baca');
 let sec;[...card.children].forEach(n=>{if(n.tagName==='H2')return;if(n.tagName==='H3'){sec=document.createElement('section');const t=n.textContent.trim();sec.dataset.j=/Kesalahan/.test(t)?'awas':/Ringkasan/.test(t)?'inti':/Contoh/.test(t)?'contoh':'';n.textContent=NAMA[t]||t;n.before(sec)}if(sec)sec.append(n)});
 const d=DEEP[k];
 if(d){const inti=card.querySelector('[data-j="inti"]'),x=document.createElement('section');x.innerHTML=d.h;inti?inti.before(x):card.append(x);
  card.insertAdjacentHTML('beforeend','<section><h3>Uji pemahamanmu</h3>'+d.q.map(([t,o,b,w])=>`<div class="soal" data-b="${b}" data-w="${w}"><p><b>${t}</b></p>${o.map((v,i)=>`<button class="btn ghost sm" data-i="${i}">${v}</button>`).join(' ')}<p role="status"></p></div>`).join('')+'</section>');
  card.querySelectorAll('.soal button').forEach(btn=>btn.onclick=e=>{e.stopPropagation();const q=btn.closest('.soal'),ok=btn.dataset.i===q.dataset.b;q.lastElementChild.textContent=ok?'✅ Benar. '+q.dataset.w:'❌ Belum tepat. Coba pilih lagi.'})}
 const L=D[s][g].split(';'),i=L.indexOf(m),n=L.filter(x=>done.includes(g+'|'+x)).length;
 card.querySelector('h2').insertAdjacentHTML('afterend',`<p class="mini">${s}, ${g}. Materi ${i+1} dari ${L.length}; ${n} sudah selesai.</p><progress max="${L.length}" value="${n}" aria-label="Materi selesai"></progress>`);
 $('#st').insertAdjacentHTML('beforeend',`<nav class="lnav">${i>0?`<button class="btn ghost" data-l="${i-1}">← ${esc(L[i-1])}</button>`:''}${i<L.length-1?`<button class="btn ghost" data-l="${i+1}">${esc(L[i+1])} →</button>`:''}</nav>`);
 $('#st').querySelectorAll('[data-l]').forEach(btn=>btn.onclick=e=>{e.stopPropagation();p=[s,g,L[+btn.dataset.l]];r();$('#st').scrollIntoView()});
};

/* ===== Cerdas Cermat dipindah ke Academic Learning Center ===== */
(()=>{
MN.games=MN.games.filter(m=>m[0]!=='cc');
$('#sTabs').insertAdjacentHTML('beforeend','<button class="btn ghost sm" data-tab="cc">🏆 Cerdas Cermat</button>');
$('#p-tips').insertAdjacentHTML('afterend','<div id="p-cc" hidden><div class="card c"><h3>🏆 Cerdas Cermat</h3></div></div>');
$('#p-cc .card').append($('#ccb'));$('#cc').remove();
const lama=tab;tab=n=>{lama(n);$('#p-cc').hidden=n!=='cc';$('[data-tab="cc"]').classList.toggle('ghost',n!=='cc')};
const ringkas=dash;dash=()=>{ringkas();
 $('#p-dash').insertAdjacentHTML('afterbegin','<div class="card cc-ajak"><h3>🏆 Cerdas Cermat</h3><p>Uji pengetahuanmu lewat 10 soal acak per ronde, lengkap dengan penjelasan.</p><button class="btn sm" id="ccGo">Main Cerdas Cermat</button></div>');
 $('#ccGo').onclick=e=>{e.stopPropagation();tab('cc')}};
dash();
})();
})();

/* ===== Pemeriksaan Pojok Kesehatan & Gejala Haid ===== */
(()=>{
const KEY='hlh_cek_v1';let D={};try{D=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){try{if(localStorage.getItem(KEY+'_cadangan')===null)localStorage.setItem(KEY+'_cadangan',localStorage.getItem(KEY))}catch(x){}}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
/* Format pertanyaan: teks|opsi;opsi  (* di teks = boleh banyak, ! di opsi = tanda bahaya) */
const Q=s=>{const[t,o]=s.split('|');return{t:t.replace('*',''),m:t[0]==='*',o:o?o.split(';'):null}};
const COMMON=['Seberapa berat keluhannya?|Sangat ringan;Ringan;Sedang;Berat;Sangat berat','Kapan mulai dirasakan?|Hari ini;2–3 hari lalu;Minggu ini;Lebih dari seminggu;Lebih dari sebulan','Berapa lama sekali keluhan berlangsung?|Kurang dari satu jam;Beberapa jam;Satu hari;Beberapa hari;Lebih dari satu minggu','Seberapa sering berulang?|Baru pertama;Jarang;Kadang-kadang;Sering;Hampir setiap hari','Apakah mengganggu aktivitas?|Tidak;Sedikit;Cukup mengganggu;Tidak bisa beraktivitas'].map(Q);
/* nama~pertanyaan khusus~faktor~penjelasan~perawatan & kebiasaan~hindari~periksa bila */
const C=`🤕 Sakit kepala & migrain~Bagian kepala mana?|Dahi;Satu sisi;Kedua sisi;Belakang kepala/tengkuk^Seperti apa rasanya?|Berdenyut;Seperti diikat;Menusuk;!Mendadak dan sangat hebat^*Yang menyertai?|Tidak ada;Mual;Silau/terganggu suara;Demam;Kurang tidur;Kurang minum;!Lemah satu sisi, bicara pelo, atau leher kaku~Kurang tidur atau minum, telat makan, stres, mata lelah, hormon~Sakit seperti diikat sering terkait ketegangan; berdenyut satu sisi dengan silau bisa mirip migrain.~Istirahat di ruang tenang, minum cukup, makan teratur, catat pemicu~Begadang dan terlalu sering minum obat pereda nyeri~nyeri makin sering atau berat, atau perlu obat lebih dari 2 hari seminggu
🩸 Anemia / kurang zat besi~*Apa yang dirasakan?|Lemas;Pucat;Pusing;Berdebar;Sesak saat aktivitas;!Pingsan atau nyeri dada^Bagaimana haidmu?|Biasa;Banyak;Sangat banyak (ganti tiap 1–2 jam)^Sumber zat besi di makananmu?|Jarang;Kadang-kadang;Setiap hari~Haid banyak, asupan zat besi kurang, gangguan penyerapan~Anemia hanya bisa dipastikan lewat tes darah (Hb).~Makan hati, daging, kacang, sayur hijau bersama buah kaya vitamin C~Teh atau kopi berdekatan dengan makan; suplemen dosis tinggi tanpa tes~gejala menetap atau haid banyak
🍽️ Gangguan pencernaan~*Apa keluhannya?|Begah;Mual;Nyeri perut;Muntah;!Muntah darah atau BAB hitam^Kapan muncul?|Sebelum makan;Sesudah makan;Tidak tentu^Ada pemicu?|Makanan pedas/berlemak;Susu;Stres;Belum tahu~Pola makan, jenis makanan, stres, infeksi, obat~Banyak gangguan ringan membaik dengan pola makan teratur.~Porsi kecil, kunyah pelan, catat pemicu~Makan terburu-buru dan makanan pemicu~keluhan lebih dari 2 minggu atau berat badan turun
🔥 Maag & GERD~*Apa yang dirasakan?|Perih ulu hati;Dada panas;Asam naik;Cepat kenyang;!Nyeri dada menjalar atau sesak;!Sulit menelan^Memburuk saat?|Berbaring;Telat makan;Setelah makan;Malam hari^Sering minum obat antinyeri?|Tidak;Kadang-kadang;Sering~Asam lambung naik, telat makan, kafein, obat antiradang~Panas di dada dan asam naik sering terkait refluks.~Makan porsi kecil teratur, beri jarak 3 jam sebelum tidur~Langsung berbaring, pedas, asam, kopi, rokok~muncul lebih dari 2 kali seminggu
🚽 Sembelit & diare~Yang dialami?|Sembelit;Diare;Bergantian^Berapa kali BAB?|Kurang dari 3x seminggu;Normal;3–5x sehari;Lebih dari 5x sehari^*Yang menyertai?|Tidak ada;Kram;Demam;Haus berat;!BAB berdarah atau hitam;!Sangat lemas, hampir tidak kencing~Serat, cairan, infeksi, makanan, stres, hormon~Diare berisiko dehidrasi; sembelit sering terkait kurang serat dan cairan.~Cukup cairan (oralit saat diare), serat bertahap saat sembelit, cuci tangan~Menahan BAB dan pencahar berulang tanpa saran~diare lebih dari 2 hari atau sembelit lebih dari 2 minggu
🎈 Perut kembung~Kapan kembung?|Setelah makan;Menjelang haid;Sepanjang hari^*Yang menyertai?|Tidak ada;Sering sendawa;Sembelit;Cepat kenyang;!Perut keras, nyeri hebat, tidak bisa buang angin^Sering minum soda atau mengunyah permen karet?|Jarang;Kadang-kadang;Sering~Gas, sembelit, intoleransi makanan, hormon~Kembung biasanya sementara.~Jalan santai, makan pelan, catat pemicu~Soda, sedotan, permen karet~kembung menetap lebih dari 3 minggu
🌙 Insomnia~Sulitnya di bagian mana?|Mulai tidur;Sering terbangun;Bangun terlalu pagi^Berapa jam tidurmu?|Kurang dari 5;5–6;7–9;Lebih dari 9^*Sebelum tidur biasanya?|Main ponsel;Minum kafein sore;Banyak pikiran;Tidur siang lama~Stres, layar, kafein, jadwal tak teratur~Kebiasaan tidur sangat memengaruhi kualitas istirahat.~Jam bangun tetap, kamar gelap sejuk, rutinitas tenang~Kafein sore, layar di kasur, obat tidur tanpa resep~berlangsung 3x seminggu selama 3 bulan atau mengganggu siang hari
🫶 Stres & kecemasan~*Apa yang dirasakan?|Khawatir terus;Tegang;Berdebar;Sulit fokus;Panik;!Ingin menyakiti diri^Pemicunya?|Kuliah/kerja;Keluarga;Hubungan;Tidak jelas^Ada teman bercerita?|Ada;Kadang;Tidak ada~Tekanan, kurang istirahat, peristiwa berat~Cemas wajar, tetapi perlu bantuan bila sulit dikendalikan.~Napas pelan, gerak ringan, bercerita pada orang tepercaya~Memendam sendiri dan kafein berlebih~terasa hampir setiap hari selama 2 minggu; ke psikolog atau psikiater
🥱 Kelelahan~Kapan paling lelah?|Pagi;Siang;Sore/malam;Sepanjang hari^Apakah membaik setelah istirahat?|Ya;Sebagian;Tidak^*Yang menyertai?|Tidak ada;Berat badan berubah;Sedih;Sangat haus;Demam;!Sesak atau nyeri dada~Kurang tidur, stres, anemia, tiroid, gula darah~Lelah punya banyak penyebab.~Tidur cukup, makan teratur, aktif ringan~Minuman energi berlebihan~lebih dari 2–4 minggu tanpa sebab jelas
✨ Jerawat & kulit~Jenisnya?|Komedo;Jerawat merah;Bernanah;Benjolan dalam nyeri;Kulit kering/gatal^Di mana?|Wajah;Punggung;Dada;Beberapa area^Muncul menjelang haid?|Ya;Tidak;Tidak tahu~Hormon, minyak, gesekan, produk tidak cocok~Jerawat meradang atau dalam berisiko meninggalkan bekas.~Cuci lembut 2x sehari, pelembap non-komedogenik, tabir surya~Memencet dan mencoba banyak produk sekaligus~jerawat dalam, berbekas, atau tak membaik 2–3 bulan
🌼 Alergi~*Gejalanya?|Bersin;Gatal;Ruam/biduran;Mata berair;!Bengkak bibir/tenggorokan atau sesak^Pemicunya?|Debu;Makanan;Obat;Belum tahu^Pernah reaksi berat?|Tidak;Ya~Debu, bulu, makanan, obat, kosmetik~Alergi adalah reaksi berlebih sistem imun.~Hindari pemicu, bersihkan kamar, catat reaksi~Mencoba lagi makanan atau obat pemicu~reaksi berulang atau dipicu obat
🤧 Flu & batuk~Batuknya?|Tidak batuk;Kering;Berdahak;!Berdarah^*Yang menyertai?|Tidak ada;Pilek;Sakit tenggorokan;Demam;Nyeri badan;!Sesak napas^Ada kontak orang sakit?|Ya;Tidak;Tidak tahu~Infeksi virus, alergi, iritasi asap~Flu dan pilek umumnya membaik sendiri; antibiotik tidak membunuh virus.~Istirahat, minum hangat, masker~Asap rokok dan antibiotik tanpa resep~batuk lebih dari 2–3 minggu
🌡️ Demam~Suhu tertinggi?|Belum diukur;Di bawah 38°C;38–39°C;!Di atas 39,4°C^*Yang menyertai?|Tidak ada;Batuk;Nyeri saat kencing;Ruam;Nyeri sendi;!Leher kaku, bingung, kejang, atau sesak;!Bintik perdarahan, mimisan, atau gusi berdarah;!Sangat lemas atau gelisah^Riwayat?|Tidak ada;Daerah banyak DBD;Baru bepergian~Infeksi virus atau bakteri, peradangan~Demam adalah tanda tubuh merespons sesuatu.~Banyak minum, istirahat, ukur suhu berkala~Selimut terlalu tebal; hindari ibuprofen/aspirin bila mungkin DBD~demam lebih dari 3 hari; bila mungkin DBD, tetap waspada saat demam mulai turun
💪 Nyeri otot & sendi~Di mana?|Otot;Satu sendi;Banyak sendi^Ada pemicu?|Olahraga/angkat berat;Cedera;Tidak ada^*Kondisinya?|Tidak ada;Kaku pagi hari;Bengkak;Merah dan panas;!Tidak bisa digerakkan atau menahan beban~Aktivitas berlebih, cedera, radang, infeksi~Nyeri otot setelah aktivitas biasanya membaik dalam beberapa hari.~Istirahat relatif, kompres, peregangan lembut~Memaksa sendi yang bengkak~sendi bengkak, merah, atau nyeri lebih dari seminggu
🪑 Nyeri punggung~Bagian mana?|Atas;Bawah;Pinggang samping^Kapan memburuk?|Duduk lama;Bergerak;Saat haid;Saat istirahat/malam^*Yang menyertai?|Tidak ada;Menjalar ke kaki;Demam;!Mati rasa selangkangan atau sulit menahan kencing/BAB;!Kaki melemah~Postur, otot tegang, haid, ginjal~Sebagian besar nyeri punggung terkait otot.~Tetap bergerak ringan, atur posisi duduk, kompres hangat~Berbaring total berhari-hari, angkat beban berat~lebih dari beberapa minggu atau disertai demam
💧 Infeksi saluran kemih~*Keluhan kencing?|Perih;Anyang-anyangan;Keruh/bau;Berdarah^*Yang menyertai?|Tidak ada;Nyeri perut bawah;!Demam, menggigil, atau nyeri pinggang^Mungkin sedang hamil?|Tidak;Mungkin;Tidak ingin menjawab~Bakteri, menahan kencing, kurang minum~Dugaan ISK perlu tes urine dan bisa perlu antibiotik dari dokter.~Banyak minum, jangan menahan kencing, bersihkan dari depan ke belakang~Antibiotik sisa~gejala muncul; segera bila hamil atau berdarah
🌸 Keputihan & kesehatan vagina~Warna dan teksturnya?|Bening/putih encer;Putih menggumpal;Abu-abu;Kuning/hijau;Bercampur darah^Baunya?|Tidak menyengat;Amis;Busuk^*Yang menyertai?|Tidak ada;Gatal;Perih;Nyeri saat kencing;!Demam dengan nyeri panggul~Hormon, jamur, bakteri, infeksi lain, iritasi~Keputihan bening tanpa bau menyengat sering normal.~Pakaian dalam katun, cuci area luar dengan air~Douching dan sabun wangi di area intim~warna, bau, atau tekstur berubah, atau gatal dan nyeri
📅 Gangguan siklus haid~Perubahannya?|Terlambat;Tidak haid 3 bulan atau lebih;Terlalu sering;Tidak teratur^Mungkin hamil?|Tidak;Mungkin;Tidak ingin menjawab^*Perubahan lain?|Tidak ada;Stres;Berat badan;Olahraga berat;!Perdarahan sangat banyak~Stres, berat badan, hormon, tiroid, PCOS, kehamilan~Siklus dewasa umumnya 21–35 hari.~Catat tanggal haid, tidur dan makan teratur~Obat pelancar haid tanpa resep~tidak haid 3 bulan, siklus di luar 21–35 hari, atau mungkin hamil
🌙 Nyeri haid (dismenore)~Kapan nyeri?|Sebelum haid;Hari 1–2;Sepanjang haid;Di luar haid^Dibanding biasanya?|Sama;Makin berat;!Sangat hebat dan mendadak^*Yang menyertai?|Tidak ada;Mual;Diare;Nyeri saat berhubungan;!Demam;!Hampir pingsan~Prostaglandin, endometriosis, miom~Nyeri yang makin berat perlu diperiksa.~Kompres hangat, gerak ringan, obat pereda nyeri sesuai label bila aman untukmu~Obat melebihi dosis~mengganggu aktivitas atau tak membaik dengan obat
🧬 PCOS~Siklusmu?|Teratur;Jarang (lebih dari 35 hari);Tidak haid berbulan-bulan^*Tanda yang ada?|Tidak ada;Jerawat menetap;Rambut tumbuh berlebih;Rambut rontok;Berat badan naik^Riwayat keluarga PCOS atau diabetes?|Ada;Tidak;Tidak tahu~Hormon androgen, resistensi insulin, keturunan~PCOS hanya bisa dinilai dokter lewat pemeriksaan, tidak dari kuesioner.~Aktif teratur, makan seimbang, catat siklus~Diet ekstrem~siklus jarang disertai tanda di atas
🦋 Gangguan tiroid~*Yang dirasakan?|Mudah kedinginan;Mudah kepanasan;Berdebar;Lemas;Tangan gemetar^Berat badan?|Tetap;Naik tanpa sebab;Turun tanpa sebab^Benjolan di leher?|Tidak;Ada;!Ada dan sulit bernapas~Autoimun, asupan yodium, nodul~Tiroid dipastikan lewat tes darah.~Catat gejala dan bawa saat periksa~Suplemen yodium tanpa saran~ada benjolan atau gejala menetap
🩺 Tekanan darah~Hasil ukur terakhir?|Belum diukur;Di bawah 90/60;90/60–129/84;130/85–179/119;!180/120 atau lebih^*Gejala?|Tidak ada;Pusing saat berdiri;Sakit kepala;!Pingsan;!Nyeri dada, sesak, atau pandangan kabur^Sedang hamil?|Tidak;Ya/mungkin;Tidak ingin menjawab~Cairan, garam, obat, stres, kehamilan~Satu kali ukur belum cukup untuk menyimpulkan.~Ukur ulang setelah duduk 5 menit; bangun perlahan~Menghentikan obat sendiri~hasil berulang tinggi atau rendah dengan gejala, atau hamil
🥕 Kekurangan vitamin~*Yang dirasakan?|Lemas;Kesemutan;Sariawan;Kulit kering;Nyeri tulang^Variasi makanan?|Beragam;Terbatas;Sangat terbatas^Paparan matahari?|Cukup;Jarang~Pola makan, penyerapan, kurang matahari~Gejalanya tidak khas sehingga perlu tes.~Makan beragam: sayur, buah, protein~Suplemen dosis tinggi~kesemutan atau lemas menetap
🍲 Gangguan nafsu makan~Perubahannya?|Menurun;Meningkat;Naik turun^Berat badan?|Tetap;Naik;Turun tanpa sengaja^*Yang menyertai?|Tidak ada;Stres;Mual;Sedih berkepanjangan;Sangat haus~Stres, hormon, infeksi, pencernaan, tiroid~Perubahan singkat sering wajar.~Makan teratur dengan porsi nyaman~Melewatkan makan~lebih dari 2 minggu atau berat badan berubah tanpa sebab
🧠 Migrain~Lokasi?|Kanan;Kiri;Bergantian;Kedua sisi^*Penyerta?|Tidak ada;Mual;Silau;Terganggu suara;Kilatan cahaya;!Lemah atau kebas satu sisi^Serangan per bulan?|1 kali;2–3 kali;4–9 kali;10 kali atau lebih~Hormon, kurang tidur, telat makan, stres~Sakit berdenyut dengan mual atau silau bisa mengikuti pola migrain.~Istirahat di ruang gelap, minum, catat serangan~Layar terang dan obat nyeri terlalu sering~serangan sering atau berubah polanya
😵 Pusing & vertigo~Rasanya?|Berputar;Melayang;Mau pingsan;Tidak stabil^Muncul saat?|Ubah posisi kepala;Berdiri;Kapan saja^*Penyerta?|Tidak ada;Mual;Telinga berdenging;!Pingsan;!Bicara pelo atau lemah satu sisi~Telinga dalam, cairan, tekanan darah, anemia~Pusing berputar berbeda dengan rasa mau pingsan.~Duduk dulu, bangun pelan, minum~Menyetir saat pusing~berulang atau disertai gangguan dengar
🗣️ Sakit tenggorokan~Rasanya?|Gatal;Perih saat menelan;Kering;Mengganjal^*Penyerta?|Tidak ada;Demam;Batuk;Amandel bernanah;!Sulit bernapas atau tidak bisa menelan ludah^Suara serak?|Tidak;Ya;Lebih dari 3 minggu~Virus, bakteri, asap, refluks~Sebagian besar karena virus.~Minum hangat, kumur air garam~Rokok dan antibiotik tanpa resep~lebih dari seminggu atau serak 3 minggu
👃 Hidung tersumbat & pilek~Sisi?|Kanan;Kiri;Keduanya;Bergantian^Ingus?|Bening;Kuning/hijau;Berdarah;Tidak ada^*Penyerta?|Tidak ada;Bersin;Nyeri wajah;Penciuman turun;!Bengkak sekitar mata~Flu, alergi, sinus~Pilek biasanya membaik sendiri.~Bilas saline, uap hangat dengan hati-hati~Semprot dekongestan berkepanjangan~lebih dari 10 hari atau nyeri wajah berat
😮‍💨 Batuk~Jenis?|Kering;Berdahak;Mengi;!Berdarah^Sudah berapa minggu?|Kurang dari 1;1–3;Lebih dari 3^*Penyerta?|Tidak ada;Demam;Keringat malam;Berat badan turun;!Sesak~Infeksi, alergi, asma, refluks, asap~Batuk lama perlu dicari sebabnya.~Cairan hangat, hindari asap~Rokok~lebih dari 3 minggu
🫁 Sesak napas~Kapan?|Saat aktivitas;Saat istirahat;Saat berbaring;Malam hari^*Penyerta?|Tidak ada;Mengi;Batuk;Berdebar;!Nyeri dada;!Bibir kebiruan^Riwayat asma?|Tidak;Ya~Asma, infeksi, anemia, cemas, jantung~Sesak perlu dinilai langsung.~Duduk tegak, pakai obat asma sesuai anjuran dokter~Menunda saat memberat~selalu periksa bila baru muncul; darurat bila berat
🤢 Sakit perut~Lokasi?|Ulu hati;Sekitar pusar;Kanan bawah;Kiri bawah;Kanan atas;Seluruh perut^Rasanya?|Melilit;Perih;Tertusuk;!Sangat hebat dan mendadak^*Penyerta?|Tidak ada;Diare;Demam;Muntah;!Perut keras;!BAB hitam~Pencernaan, haid, infeksi, usus buntu, kandung kemih~Lokasi nyeri membantu dokter menilai.~Istirahat, minum, makan ringan~Obat nyeri berulang~memburuk atau lebih dari 2 hari
🤮 Mual & muntah~Frekuensi muntah?|Tidak muntah;1–2 kali;3–5 kali;Lebih dari 5 kali^*Penyerta?|Tidak ada;Diare;Sakit kepala;!Muntah darah;!Tidak bisa minum^Mungkin hamil?|Tidak;Mungkin;Tidak ingin menjawab~Infeksi, makanan, migrain, kehamilan~Utamakan mencegah dehidrasi.~Teguk sedikit tapi sering~Makanan berminyak~lebih dari 2 hari
👁️ Mata merah & gatal~Mata mana?|Kanan;Kiri;Keduanya^*Keluhan?|Gatal;Kotoran;Berair;Silau;!Nyeri hebat;!Penglihatan turun^Pakai lensa kontak?|Tidak;Ya~Alergi, iritasi, infeksi~Lensa kontak dengan mata merah perlu segera dicek.~Kompres sejuk, lepas lensa, cuci tangan~Mengucek dan obat tetes sembarangan~tidak membaik 2 hari atau pemakai lensa
👓 Mata kering & buram~Keluhan?|Kering;Mengganjal;Buram hilang timbul;Buram menetap;!Buram mendadak atau tirai gelap^Waktu di layar?|Kurang dari 4 jam;4–8 jam;Lebih dari 8 jam^Pakai kacamata?|Tidak;Ya;Sudah lama tidak dicek~Layar, AC, refraksi~Buram menetap perlu pemeriksaan mata.~Istirahat 20-20-20, sering berkedip~Menatap layar tanpa jeda~buram menetap
🫧 Mata bengkak~Sisi?|Kanan;Kiri;Keduanya^*Penyerta?|Tidak ada;Gatal;Benjolan;!Merah, panas, demam;!Nyeri saat menggerakkan mata^Sebelumnya?|Menangis;Kurang tidur;Alergen;Tidak jelas~Tidur, alergi, bintitan, infeksi~Bengkak satu sisi yang nyeri perlu dicek.~Kompres bersih~Memencet benjolan~lebih dari beberapa hari
🦷 Sakit gigi~Kapan nyeri?|Makan manis/dingin;Menggigit;Terus-menerus;Malam hari^*Penyerta?|Tidak ada;Gigi berlubang;Gusi bengkak;!Wajah bengkak;!Demam atau sulit menelan^Terakhir ke dokter gigi?|Kurang dari 6 bulan;6–12 bulan;Lebih dari setahun~Lubang, infeksi, retak~Sakit gigi jarang tuntas tanpa perawatan.~Sikat lembut, benang gigi~Menempelkan obat ke gusi~nyeri lebih dari 1–2 hari
🪥 Gusi bengkak & berdarah~Lokasi?|Satu titik;Beberapa;Seluruh gusi^Berdarah?|Saat sikat gigi;Spontan;Tidak^*Penyerta?|Tidak ada;Bau mulut;Gigi goyang;!Bengkak wajah~Plak, karang gigi, hormon~Radang gusi sering karena plak.~Sikat 2x sehari, bersihkan sela gigi~Berhenti menyikat~lebih dari seminggu
👄 Sariawan~Jumlah?|1;2–4;5 atau lebih^Lama?|Kurang dari seminggu;1–3 minggu;Lebih dari 3 minggu^*Pemicu?|Tergigit;Makanan pedas;Stres;Menjelang haid;Tidak tahu~Trauma, stres, hormon, kurang gizi~Umumnya sembuh 1–2 minggu.~Kumur air garam, sikat lembut~Makanan pedas dan asam~lebih dari 3 minggu atau sering kambuh
🌬️ Bau mulut~Kapan?|Pagi saja;Sepanjang hari;Setelah makan^*Penyerta?|Tidak ada;Mulut kering;Gusi berdarah;Gigi berlubang;Asam naik^Bersihkan lidah?|Rutin;Jarang~Plak, lidah, mulut kering, refluks~Sumber tersering ada di mulut.~Sikat gigi dan lidah, minum~Rokok~menetap meski sudah dirawat
🧴 Kulit kering & eksim~Area?|Wajah;Tangan;Lipatan;Seluruh tubuh^*Tanda?|Bersisik;Gatal;Pecah;Merah;!Bernanah disertai demam^Pemicu?|Sabun;Cuaca;Keringat;Tidak tahu~Skin barrier, iritan, keturunan~Pelembap rutin adalah dasar perawatan.~Pelembap setelah mandi, sabun lembut~Air terlalu panas dan menggaruk~mengganggu tidur atau meluas
🔴 Ruam & gatal~Bentuk?|Bintik;Bentol;Bercak;Lepuh^*Penyerta?|Tidak ada;Demam;Nyeri;!Bengkak bibir atau sesak;!Kulit melepuh luas^Setelah?|Produk baru;Makanan;Obat;Gigitan;Tidak jelas~Alergi, iritasi, infeksi~Catat apa yang baru dipakai atau dimakan.~Hentikan produk pemicu, kompres sejuk~Menggaruk~meluas, muncul setelah obat, atau menetap
🧣 Nyeri leher~Posisi?|Kanan;Kiri;Tengah;Menjalar ke lengan^Pemicu?|Salah bantal;Layar lama;Cedera^*Penyerta?|Tidak ada;Kesemutan;Sakit kepala;!Kaku dengan demam;!Lengan melemah~Postur, otot, saraf~Sering karena otot tegang.~Gerak ringan, atur layar~Memutar leher paksa~lebih dari 2 minggu
🖐️ Kesemutan~Di mana?|Tangan;Kaki;Satu sisi tubuh;Wajah^Pola?|Hilang setelah ganti posisi;Sering;Terus-menerus^*Penyerta?|Tidak ada;Nyeri;Kebas;!Lemah mendadak atau bicara pelo~Posisi, saraf terjepit, vitamin, gula darah~Kesemutan menetap perlu dicek.~Ubah posisi, jeda teratur~Menekan pergelangan lama~sering atau menetap
🫧 Pembengkakan~Di mana?|Kaki;Tangan;Wajah;Satu betis;Perut^Kapan?|Pagi;Sore;Menjelang haid;Terus-menerus^*Penyerta?|Tidak ada;Nyeri;!Satu betis merah dan hangat;!Sesak~Cairan, hormon, ginjal, jantung, pembuluh darah~Bengkak satu kaki perlu perhatian.~Gerak, tinggikan kaki~Duduk lama~menetap atau tanpa sebab jelas
💗 PMS~*Gejala?|Mood berubah;Kembung;Nyeri payudara;Lelah;Ngidam;Sulit tidur^Muncul?|1–2 hari sebelum haid;3–14 hari sebelum;Tidak terkait haid^Dampak pada hubungan atau kuliah?|Tidak;Sedikit;Besar~Perubahan hormon~PMS muncul sebelum haid lalu mereda.~Catat 2–3 siklus, tidur, gerak~Kafein berlebih~sangat mengganggu atau muncul pikiran menyakiti diri
🌷 Gatal area intim~Lokasi?|Bagian luar;Dalam;Keduanya^*Penyerta?|Tidak ada;Keputihan berubah;Perih;Luka atau lepuh;!Demam dengan nyeri panggul^Pemicu?|Sabun;Pembalut;Cukur;Antibiotik;Tidak tahu~Iritasi, jamur, bakteri~Penyebabnya perlu dipastikan sebelum diobati.~Jaga kering, katun, air biasa~Douching dan krim sembarangan~lebih dari beberapa hari atau ada luka`.split('\n').map(l=>{const[n,q,f,e,c,h,d]=l.split('~');return{n,q:q.split('^').map(Q),f,e,c,h,d}});

const X=`Sensitif cahaya atau suara?|Tidak;Kadang-kadang;Ya^Cukup tidur semalam?|Kurang dari 5 jam;5–7 jam;Lebih dari 7 jam^Sudah cukup minum hari ini?|Sudah;Belum^Muncul setelah apa?|Lama menatap layar;Telat makan;Stres;Menjelang haid;Tidak jelas
Pusing saat bangun berdiri?|Tidak;Kadang-kadang;Ya^Ingin mengunyah es atau benda aneh?|Tidak;Kadang-kadang;Ya^Pernah tes Hb?|Belum;Normal;Rendah^Pola makanmu?|Makan daging/ikan;Jarang makan daging;Vegetarian
Sering telat makan?|Tidak;Kadang-kadang;Ya^Berat badan turun tanpa sengaja?|Tidak;!Ya, cukup banyak^Buang air besar berubah?|Tidak;Lebih cair;Lebih keras^Ada orang serumah dengan keluhan sama?|Tidak;Ya
Terasa pahit atau asam di mulut?|Tidak;Kadang-kadang;Ya^Batuk atau suara serak pagi hari?|Tidak;Kadang-kadang;Ya^Sering minum kopi atau soda?|Tidak;Kadang-kadang;Ya^Jarak makan malam ke tidur?|Kurang dari 1 jam;1–3 jam;Lebih dari 3 jam
Bentuk fesesnya?|Keras seperti kerikil;Normal lunak;Lembek;Cair^Makan sayur dan buah?|Jarang;Kadang-kadang;Setiap hari^Minum air per hari?|Kurang dari 4 gelas;4–7 gelas;8 gelas atau lebih^Baru makan di luar yang meragukan?|Tidak;Ya
Membaik setelah BAB atau buang angin?|Tidak;Kadang-kadang;Ya^Memburuk setelah minum susu?|Tidak;Kadang-kadang;Ya^Makan terburu-buru?|Tidak;Kadang-kadang;Ya^Perut tampak membesar?|Tidak;Hilang timbul;Menetap
Butuh berapa lama sampai tertidur?|Kurang dari 30 menit;30–60 menit;Lebih dari 1 jam^Jam tidur berubah-ubah?|Tidak;Kadang-kadang;Ya^Mengantuk di siang hari?|Tidak;Kadang-kadang;Ya^Mendengkur keras atau tersedak saat tidur?|Tidak;Ya;Tidak tahu
Sulit tidur karena pikiran?|Tidak;Kadang-kadang;Ya^Nafsu makan ikut berubah?|Tidak;Menurun;Meningkat^Masih menikmati hobi?|Ya;Berkurang;Tidak sama sekali^Sempat beristirahat atau bergerak?|Rutin;Kadang;Tidak pernah
Berapa jam tidurmu?|Kurang dari 5;5–6;7–9;Lebih dari 9^Sering melewatkan makan?|Tidak;Kadang-kadang;Ya^Haidmu belakangan banyak?|Tidak;Ya^Beban kegiatan bertambah?|Tidak;Sedikit;Banyak
Produk baru dipakai?|Tidak;Skincare;Makeup;Produk rambut^Sering memencet jerawat?|Tidak;Kadang-kadang;Ya^Sering memakai helm atau masker lama?|Tidak;Kadang-kadang;Ya^Sedang minum obat tertentu?|Tidak;Ya
Kapan kambuh?|Pagi;Malam;Sepanjang hari;Musiman^Ada riwayat asma?|Tidak;Ya^Keluarga punya alergi?|Tidak;Ya;Tidak tahu^Membaik bila jauh dari pemicu?|Ya;Tidak;Belum tahu
Warna ingus atau dahak?|Tidak ada;Bening;Kuning/hijau^Batuk memburuk malam hari?|Tidak;Kadang-kadang;Ya^Penciuman atau pengecapan berkurang?|Tidak;Ya^Punya asma atau sakit paru?|Tidak;Ya
Pola demamnya?|Terus-menerus;Naik turun;Turun lalu naik lagi^Masih bisa minum?|Bisa;Sedikit;!Tidak bisa minum atau muntah terus^Ada mual atau nyeri perut?|Tidak;Mual;!Nyeri perut hebat^Sudah minum penurun panas?|Belum;Sudah, membaik;Sudah, tidak membaik
Muncul kapan?|Setelah aktivitas;Bangun tidur;Terus-menerus^Terasa di sisi yang sama kanan-kiri?|Ya;Hanya satu sisi^Ada ruam atau demam?|Tidak;Ruam;Demam^Lama duduk di depan layar?|Kurang dari 4 jam;4–8 jam;Lebih dari 8 jam
Pernah jatuh atau terbentur?|Tidak;Ya, ringan;!Ya, benturan keras^Membaik saat berbaring?|Tidak;Kadang-kadang;Ya^Sering membawa beban berat?|Tidak;Kadang-kadang;Ya^Ada nyeri saat kencing?|Tidak;Ya
Sering menahan kencing?|Tidak;Kadang-kadang;Ya^Minum air per hari?|Kurang dari 4 gelas;4–7 gelas;8 gelas atau lebih^Pernah ISK sebelumnya?|Belum;Sekali;Berulang^Punya diabetes?|Tidak;Ya;Tidak tahu
Baru minum antibiotik?|Tidak;Ya^Memakai sabun atau pembilas area intim?|Tidak;Kadang-kadang;Ya^Sering memakai pakaian ketat atau lembap?|Tidak;Kadang-kadang;Ya^Kaitannya dengan haid?|Sebelum haid;Sesudah haid;Tidak berkaitan
Panjang siklus?|Kurang dari 21 hari;21–35 hari;Lebih dari 35 hari;Tidak tentu^Lama haid?|Kurang dari 3 hari;3–7 hari;Lebih dari 7 hari^Ada flek di luar haid?|Tidak;Kadang-kadang;Ya^Memakai kontrasepsi hormonal?|Tidak;Ya;Tidak ingin menjawab
Volume darah?|Sedikit;Sedang;Banyak;!Penuh tiap 1 jam selama beberapa jam^Sejak kapan nyeri haid berat?|Sejak awal haid;Baru belakangan;Tidak berat^Kompres atau obat membantu?|Ya;Sedikit;Tidak;Belum dicoba^Nyeri saat BAB atau kencing ketika haid?|Tidak;Kadang-kadang;Ya
Berapa kali haid setahun terakhir?|10 kali atau lebih;6–9 kali;Kurang dari 6^Ada bercak gelap di leher atau lipatan?|Tidak;Ya^Aktivitas fisik?|Jarang;1–2x seminggu;3x atau lebih^Pernah USG atau tes hormon?|Belum;Sudah
Perubahan suasana hati?|Tidak;Kadang-kadang;Ya^Kulit atau rambut?|Tidak berubah;Kulit kering;Rambut rontok;Banyak berkeringat^Perubahan siklus haid?|Tidak;Lebih banyak;Jarang^Keluarga punya gangguan tiroid?|Tidak;Ya;Tidak tahu
Punya riwayat tekanan darah?|Tidak;Rendah;Tinggi;Tidak tahu^Sering makan makanan asin?|Tidak;Kadang-kadang;Ya^Minum air cukup?|Ya;Belum^Sedang minum obat?|Tidak;Obat tekanan darah;Obat lain
Sedang diet ketat?|Tidak;Ya^Gusi mudah berdarah?|Tidak;Kadang-kadang;Ya^Sedang minum suplemen?|Tidak;Ya^Ada gangguan pencernaan lama?|Tidak;Ya
Sudah berapa lama nafsu makan berubah?|Beberapa hari;1–2 minggu;Lebih dari 2 minggu^Berkaitan dengan haid?|Tidak;Kadang-kadang;Ya^Sedang minum obat baru?|Tidak;Ya^Ada sulit menelan atau nyeri saat makan?|Tidak;Ya`.split('\n');
C.forEach((c,i)=>X[i]&&c.q.push(...X[i].split('^').map(Q)));
const EXTRA=['Kapan paling terasa?|Bangun tidur;Sebelum makan;Sesudah makan;Saat beraktivitas;Malam hari;Menjelang/selama haid;Tidak tentu','*Pemicu yang kamu curigai?|Tidak tahu;Kurang tidur;Kurang minum;Telat makan;Stres;Kelelahan;Makanan/minuman;Cuaca atau debu;Produk tertentu;Perubahan hormon;Lainnya','Riwayat keluhan ini?|Baru pertama kali;Pernah sebelumnya;Sering berulang;Semakin memburuk;Mulai membaik;Tidak berubah','Catatan tambahan (opsional)'].map(Q);
const TIP={'Kurang tidur':'Atur jam tidur yang tetap','Kurang minum':'Minum sedikit tapi sering','Telat makan':'Jadwalkan makan dan sediakan camilan','Stres':'Sisihkan jeda untuk napas pelan atau bercerita','Kelelahan':'Kurangi beban sementara','Makanan/minuman':'Catat makanan atau minuman pemicu','Cuaca atau debu':'Kurangi paparan, pakai masker','Produk tertentu':'Hentikan dulu produk yang dicurigai','Perubahan hormon':'Catat kaitannya dengan siklus haid'};
/* geser jawaban tersimpan dari versi 3 pertanyaan khas */
if(!D.v2){Object.keys(D).filter(k=>/^h\d+$/.test(k)).forEach(k=>{const s=D[k],a={};for(const j in s.a){const n=parseInt(j);a[(n>=3?n+4:n)+'.0']=s.a[j]}s.a=a;if(s.p>=3)s.p+=4;if(s.done){s.done=false;s.p=3}});D.v2=1;keep()}

const G=`nyeri kepala, leher tegang~kurang tidur, telat makan, layar
lemas, pucat, pusing~haid banyak, asupan zat besi kurang
begah, mual, nyeri perut~makanan tertentu, stres
perih ulu hati, asam naik~telat makan, pedas, kopi
BAB keras atau cair, kram~kurang serat atau cairan, makanan kotor
perut penuh, sendawa~soda, makan cepat
sulit tidur, sering terbangun~layar, kafein, pikiran
khawatir, tegang, berdebar~tugas, konflik, kurang istirahat
lesu, sulit fokus~kurang tidur, beban berat
komedo, jerawat, minyak berlebih~hormon, gesekan, produk
bersin, gatal, ruam~debu, makanan, obat
pilek, batuk, nyeri badan~penularan virus
badan panas, menggigil~infeksi
pegal, kaku, nyeri gerak~olahraga berlebih, cedera
pegal punggung, kaku~duduk lama, angkat beban
perih saat kencing, sering kencing~menahan kencing, kurang minum
lendir berubah, gatal, bau~antibiotik, sabun, lembap
haid maju, mundur, atau berhenti~stres, berat badan, hormon
kram perut bawah, pegal pinggang~awal haid, prostaglandin
haid jarang, jerawat, rambut berlebih~berat badan, kurang gerak
lelah, berat badan berubah~autoimun, yodium
pusing, sakit kepala, atau tanpa gejala~garam, stres, kurang cairan
lemas, sariawan, kesemutan~makanan kurang beragam
nafsu makan turun atau naik~stres, sakit, obat
nyeri berdenyut, mual, silau~hormon, kurang tidur, cahaya
berputar, melayang, mual~gerakan kepala, kurang cairan
perih saat menelan~virus, asap, suara berlebihan
hidung mampet, ingus~flu, debu, udara dingin
batuk kering atau berdahak~infeksi, asap, alergi
napas pendek, mengi~aktivitas, debu, cemas
nyeri atau melilit di perut~makanan, haid, infeksi
mual, muntah~makanan basi, mabuk perjalanan
merah, gatal, berair~debu, lensa kontak
perih, kering, buram~layar lama, AC
kelopak bengkak~menangis, alergi
nyeri atau ngilu gigi~makanan manis atau dingin
gusi merah, mudah berdarah~plak, hormon
luka kecil perih di mulut~tergigit, stres
napas tidak sedap~sisa makanan, mulut kering
bersisik, gatal~sabun keras, cuaca
bintik atau bentol gatal~produk, makanan, obat
kaku dan pegal leher~posisi tidur, layar
kebas, seperti ditusuk jarum~posisi tertekan
bagian tubuh membesar~duduk lama, garam, haid
mood berubah, kembung, lelah~perubahan hormon sebelum haid
gatal, perih area luar~sabun, cukur, lembap`.split('\n');
const SYM='Nyeri perut bawah;Kram perut;Nyeri pinggang;Sakit kepala;Migrain;Mual;Muntah;Perut kembung;Perut terasa panas;Diare;Sembelit;Nyeri payudara;Tubuh lemas;Mudah lelah;Pusing;Nafsu makan meningkat;Nafsu makan menurun;Mengidam makanan;Sulit tidur;Mengantuk berlebihan;Sulit konsentrasi;Mudah marah;Sedih;Cemas;Lebih sensitif;Jerawat;Kulit berminyak;Pembengkakan;Perubahan suhu tubuh;Mudah menangis;Nyeri paha;!Pingsan atau hampir pingsan;!Pusing berat;Nyeri perut atas;Nyeri punggung;Nyeri panggul;Payudara sensitif;Nyeri otot;Sering buang angin;Perut terasa penuh;Vertigo;Kesemutan;Kulit sensitif;Wajah atau mata bengkak;Mudah berkeringat;Gelisah;Mood berubah-ubah;Mudah tersinggung;Sulit mengendalikan emosi;Merasa kewalahan;Kehilangan energi;Mengurangi aktivitas';
const YT='Tidak;Kadang-kadang;Ya';
const P=[['Gejala yang dirasakan',['*Pilih semua yang sesuai (wajib)|'+SYM]],
['Siklus menstruasi',['Hari pertama haid terakhir','Panjang siklus|Kurang dari 21 hari;21–35 hari;Lebih dari 35 hari;Tidak tahu','Teratur?|Teratur;Kadang tidak;Tidak teratur','Lama haid|Kurang dari 3 hari;3–7 hari;Lebih dari 7 hari','Haid terlambat?|Tidak;Beberapa hari;Lebih dari seminggu','Perubahan siklus beberapa bulan ini?|Tidak;Ya','Mungkin hamil? (opsional)|Tidak;Mungkin;Tidak ingin menjawab']],
['Perdarahan',['Volume darah|Sedikit;Sedang;Banyak;!Sangat banyak','Lebih banyak dari biasanya?|Tidak;Ya','Ada gumpalan?|Tidak;Kecil;Besar','Ganti pembalut|Tiap 4 jam atau lebih;Tiap 2–3 jam;!Penuh tiap 1 jam selama beberapa jam','Lebih lama dari biasanya?|Tidak;Ya','Perdarahan di luar jadwal?|Tidak;Flek;!Banyak atau tidak biasa']],
['Kondisi fisik',['Kapan gejala muncul?|Sebelum haid;Selama haid;Setelah haid;Tidak tentu','Sejak kapan?|Hari ini;Beberapa hari;Lebih dari seminggu','Berapa lama berlangsung?|Beberapa jam;1–2 hari;3 hari atau lebih','Seberapa berat nyeri?|Tidak nyeri;Ringan;Sedang;Berat;!Sangat berat atau makin memburuk','Mengganggu aktivitas?|Tidak;Sedikit;Cukup;Tidak bisa beraktivitas','*Disertai?|Tidak ada;!Demam dengan nyeri panggul;!Nyeri panggul hebat mendadak']],
['Kondisi emosional',['Suasana hati mudah berubah?','Lebih mudah sedih?','Mudah marah?','Merasa cemas?','Sulit berkonsentrasi?','Muncul menjelang haid?'].map(x=>x+'|'+YT).concat('Ada pikiran menyakiti diri? (opsional)|Tidak;!Ya')],
['Kebiasaan',['Kualitas tidur|Baik;Cukup;Buruk','Aktivitas fisik cukup?|Ya;Kurang','Sedang stres?|'+YT,'Minum air cukup?|Ya;Kurang','Pola makan teratur?|Ya;Tidak','Kafein|Jarang;1–2 gelas sehari;Lebih dari 2','Rutinitas berubah?|Tidak;Ya']],
['Riwayat kesehatan (opsional)',['Pernah keluhan serupa?|Tidak;Ya','Riwayat haid tidak teratur?|Tidak;Ya','Pernah didiagnosis gangguan haid?|Tidak;Ya','Sedang minum obat?|Tidak;Ya','Kontrasepsi hormonal?|Tidak;Ya;Tidak ingin menjawab','Perubahan berat badan atau aktivitas besar?|Tidak;Ya']]
].map(([t,q])=>({t,q:q.map(Q)}));
[[3,['*Lokasi nyeri|Tidak ada;Perut bawah;Perut atas;Pinggang;Punggung;Paha;Panggul;Payudara;Kepala','Nyeri menjalar?|Tidak;Ke pinggang;Ke paha;Tidak tahu','Nyeri mengganggu tidur?|Tidak;Kadang-kadang;Ya','Mengganggu sekolah atau kerja?|Tidak;Kadang-kadang;Ya','Kompres hangat membantu?|Ya;Sedikit;Tidak;Belum dicoba','Lebih berat dari siklus sebelumnya?|Tidak;Sama;Ya']],
[4,['Mudah menangis?|'+YT,'Emosi mengganggu aktivitas?|'+YT]],[5,['Lama tidur per malam|Kurang dari 5 jam;5–6 jam;7–9 jam;Lebih dari 9 jam']],
[6,['Pernah diperiksa karena nyeri haid?|Tidak;Ya','Pernah didiagnosis anemia?|Tidak;Ya;Tidak tahu','Pernah didiagnosis PCOS atau tiroid?|Tidak;Ya;Tidak tahu','Catatan tambahan (opsional)']]].forEach(([i,q])=>P[i].q.push(...q.map(Q)));

const ul=a=>'<ul>'+a.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>';
const clean=v=>String(v).replace('!','');
const vals=v=>Object.values(v).flat();
const alarm=a=>{const f=vals(a).filter(v=>String(v)[0]==='!').map(clean);
  [].concat(a['0.0']||[]).map(clean).forEach(n=>{if(a['sev:'+n]==='Sangat berat')f.push(n+' sangat berat')});
  if(a['1.6']==='Mungkin'&&a['3.3']==='Berat')f.push('Nyeri berat dengan kemungkinan hamil');
  return f.length?`<div class="ck-alert" role="alert"><b>🚨 Ada tanda bahaya. Segera cari pertolongan medis (IGD atau 119), tidak perlu menyelesaikan kuesioner.</b>${ul(f)}</div>`:''};

const riwayat=()=>'<div class="old"><h3>Riwayat hasil tersimpan</h3>'+window.HLHHist.html({scope:'cek',unit:'hasil',empty:'Belum ada hasil tersimpan ♡',items:(D.hist||[]).map((r,i)=>({key:r.d+r.t+r.x,date:r.d,title:esc(r.t),body:`<p data-asli>${esc(r.x)}</p><div class="hx-aksi"><button type="button" class="btn ghost sm" data-w="del" data-i="${i}">Hapus</button></div>`})).reverse()})+'</div>';
const views={};
const hapusRiwayat=e=>{const b=e.target.closest('[data-w=del]');if(!b)return false;D.hist.splice(+b.dataset.i,1);keep();drawHist();if(views.pw)views.pw();return true};
function drawHist(){const el=$('#hr');el.innerHTML=riwayat();el.onclick=hapusRiwayat}
function wizard(host,id,pages,result,back){
  const s=D[id]=D[id]||{a:{},p:0};s.p=Math.min(s.p,pages.length-1);
  const draw=(err)=>{keep();
    const pg=pages[s.p];
    let h=back?'<button class="btn ghost sm" data-w="list">← Semua kategori</button>':'';
    if(s.done)h+=alarm(s.a)+result(s.a)+'<p class="note">Ini informasi awal, bukan diagnosis dan bukan pengganti pemeriksaan medis.</p><div class="ck-nav"><button class="btn" data-w="save">Simpan Hasil</button><button class="btn ghost" data-w="edit">Ubah jawaban</button><button class="btn" data-w="reset">Ulangi Pemeriksaan</button></div>';
    else{
      h+=`<h3>${pg.t}</h3><p>Langkah ${s.p+1} dari ${pages.length}</p><div class="ck-bar"><i style="width:${(s.p+1)/pages.length*100}%"></i></div><div class="ck-al">${alarm(s.a)}</div>`;
      h+=pg.q.map((q,i)=>{const k=q.k||s.p+'.'+i,v=[].concat(s.a[k]||[]);
        return `<fieldset class="ck-q"><legend>${q.t}</legend><div class="ck-opts">${q.o?q.o.map(o=>`<label class="ck-opt"><input type="${q.m?'checkbox':'radio'}" name="${host.id}${k}" data-k="${k}" value="${o}"${v.includes(o)?' checked':''}>${clean(o)}</label>`).join(''):q.t.startsWith('Catatan')?`<textarea class="ck-opt ck-note" rows="3" maxlength="300" data-k="${k}">${esc(v[0]||'')}</textarea>`:`<input type="date" class="ck-opt" max="${today()}" data-k="${k}" value="${esc(v[0]||'')}">`}</div></fieldset>`}).join('');
      h+=(err?`<p class="ck-alert" role="alert">${err}</p>`:'')+`<div class="ck-nav">${s.p?'<button class="btn ghost" data-w="prev">Kembali</button>':''}<button class="btn" data-w="next">${s.p<pages.length-1?'Selanjutnya':'Lihat Hasil'}</button><button class="btn ghost" data-w="reset">Ulangi Pemeriksaan</button></div>`;
    }
    host.innerHTML=h+(id==='haid'?riwayat():'');
  };
  host.onchange=e=>{const t=e.target,k=t.dataset.k;if(!k)return;
    if(t.type==='checkbox'){const all=[...host.querySelectorAll(`input[data-k="${k}"]`)];
      if(t.checked)all.forEach(c=>{if(c!==t&&(/^Tidak (ada|tahu)$/.test(t.value)||/^Tidak (ada|tahu)$/.test(c.value)))c.checked=false});
      s.a[k]=all.filter(c=>c.checked).map(c=>c.value)}
    else s.a[k]=t.type==='textarea'?t.value.replace(/^!+/,''):t.value;
    keep();const al=host.querySelector('.ck-al');if(al)al.innerHTML=alarm(s.a);
  };
  host.onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;const w=b.dataset.w;
    if(w==='list')return back();
    if(w==='del')return hapusRiwayat(e);
    if(w==='save'){const x=Object.entries(s.a).filter(([k])=>!k.startsWith('sev:')).flatMap(([,v])=>v).filter(Boolean).map(clean).join(', ');D.hist=[{d:today(),t:id==='haid'?'Cek Gejala Haid':C[+id.slice(1)].n,x},...(D.hist||[])].slice(0,20);keep();toast('Hasil tersimpan 💗');drawHist();return draw()}
    if(w==='reset'){s.a={};s.p=0;s.done=false}
    else if(w==='edit'){s.done=false;s.p=0}
    else if(w==='prev')s.p--;
    else{const need=pages[s.p].req||0;
      for(let i=0;i<need;i++)if(![].concat(s.a[s.p+'.'+i]||[]).length)return draw('Pilih jawaban dulu untuk pertanyaan wajib.');
      if(s.p<pages.length-1)s.p++;else s.done=true}
    draw();host.scrollIntoView({block:'start'});
  };
  views[host.id]=draw;draw();
}

/* Pojok Kesehatan: enam kategori dengan pola yang sama seperti bagian tips */
const KAT=[['Keluhan Umum','0,24,25,12,11,28,26,27,10,29'],['Pencernaan','2,30,3,31,4,5,23'],['Kulit','9,39,40'],['Tubuh','13,14,41,8,6,7,42,43,21,22,1'],['Kesehatan Perempuan','17,18,44,16,45,15,19,20'],['Mata, Mulut, dan Gigi','32,33,34,35,36,37,38']].map(([n,l])=>[n,l.split(',').map(Number)]);
const ikon=i=>C[i].n.slice(0,C[i].n.indexOf(' ')),nama=i=>C[i].n.slice(C[i].n.indexOf(' ')+1);
D.sel=D.sel||{};
$('#hw').innerHTML=KAT.map(([n],g)=>`<h3>${n}</h3><div class="tabs" id="kt${g}"></div><div class="card" id="kb${g}"></div>`).join('');
function cek(i,host){const c=C[i];
  const pages=c.q.concat(COMMON,EXTRA).map(q=>({t:c.n,q:[q],req:q.t.startsWith('Catatan')?0:1}));
  wizard(host,'h'+i,pages,a=>`<h3>${c.n}</h3><h4>Ringkasan jawabanmu</h4>${ul(pages.map((p,n)=>p.q[0].t+' '+[].concat(a[n+'.0']||'-').map(clean).join(', ')))}<h4>Gejala yang umum</h4><p>${G[i].split('~')[0]}.</p><h4>Faktor pemicu</h4><p>${G[i].split('~')[1]}.</p><h4>Faktor yang mungkin berkaitan</h4><p>${c.f}.</p><h4>Penjelasan</h4><p>${c.e}</p><h4>Perawatan dan kebiasaan</h4><p>${c.c}.</p>${(()=>{const all=vals(a),t=all.map(v=>TIP[v]).filter(Boolean);if(all.includes('Semakin memburuk'))t.push('Keluhan memburuk: jangan hanya dirawat sendiri, jadwalkan periksa');if(all.includes('Sering berulang')||all.includes('Hampir setiap hari'))t.push('Keluhan berulang: buat catatan harian untuk dibawa periksa');return t.length?'<h4>Saran sesuai jawabanmu</h4>'+ul(t):''})()}<h4>Sebaiknya dihindari</h4><p>${c.h}.</p><h4>Kapan perlu konsultasi</h4><p>Periksa bila ${c.d}${vals(a).some(v=>/^(Berat|Sangat berat|Tidak bisa beraktivitas)$/.test(v))?'. Dari jawabanmu keluhan terasa berat, jadi sebaiknya segera buat janji periksa':''}.</p><h4>Tanda bahaya, segera cari pertolongan</h4>${ul(c.q.flatMap(q=>q.o||[]).filter(o=>o[0]==='!').map(clean).concat('Keluhan sangat hebat mendadak, pingsan, atau sesak'))}`);
}
function tampil(g){
  const ids=KAT[g][1],i=ids.includes(D.sel[g])?D.sel[g]:ids[0],c=C[i],tabs=$('#kt'+g),box=$('#kb'+g);
  tabs.innerHTML=ids.map(x=>`<button class="${x===i?'on':''}" aria-pressed="${x===i}" data-c="${x}">${ikon(x)} ${nama(x)}</button>`).join('');
  const bahaya=c.q.flatMap(q=>q.o||[]).filter(o=>o[0]==='!').map(clean);
  box.innerHTML=`<div class="hh"><div class="ill">${ikon(i)}</div><div><h3>${nama(i)}</h3><p>${c.e}</p></div></div>
  <h4>Kemungkinan penyebab dan pemicu</h4><p>${c.f}. Pemicu yang sering: ${G[i].split('~')[1]}.</p>
  <details><summary>💗 Tips yang bisa dicoba</summary><div><h4>Yang bisa dilakukan</h4><p>${c.c}.</p><h4>Sebaiknya dihindari</h4><p>${c.h}.</p></div></details>
  <details class="cek"><summary>📝 Cek keluhanku</summary><div><div class="wz" id="wz${g}"></div></div></details>
  <div class="card warn" style="margin:12px 0 0"><h4 style="margin-top:0">🚨 Tanda bahaya dan kapan periksa</h4>${ul(bahaya.concat('Keluhan sangat hebat mendadak, pingsan, atau sesak'))}<p>Periksa bila ${c.d}.</p></div>`;
  cek(i,box.querySelector('.wz'));
  tabs.onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;D.sel[g]=+b.dataset.c;keep();tampil(g)};
}
KAT.forEach((k,g)=>tampil(g));
drawHist();


/* Cek Gejala Haid */
P.forEach((p,i)=>p.req=i?0:1);
const lengkapi=q=>{if(!q.o)return;if(!q.o.includes('Tidak tahu'))q.o.push('Tidak tahu');if(q.m&&!q.o.includes('Lainnya'))q.o.push('Lainnya')};
P.slice(1).forEach(p=>p.q.forEach(lengkapi));C.forEach(c=>c.q.forEach(lengkapi));COMMON.concat(EXTRA).forEach(lengkapi);
P.push({t:'Seberapa berat tiap gejala? (opsional)',req:0,get q(){return [].concat((D.haid&&D.haid.a['0.0'])||[]).map(clean).map(n=>({t:n,k:'sev:'+n,o:['Ringan','Sedang','Berat','Sangat berat']}))}});
wizard($('#pw'),'haid',P,a=>{
  const g=(p,q)=>a[p+'.'+q]||'',sym=[].concat(g(0,0)||[]).map(clean),has=(...x)=>x.some(y=>sym.includes(y));
  const sum=list=>{const r=[];list.forEach(p=>P[p].q.forEach((q,i)=>{const v=[].concat(g(p,i)||[]);if(v.length&&v[0])r.push(q.t.replace(' (opsional)','')+': '+v.map(clean).join(', '))}));return r.length?ul(r):'<p>Tidak diisi.</p>'};
  const poss=[],f=[];
  if(g(3,0)==='Sebelum haid'||g(4,5)==='Ya')poss.push('Gejala yang muncul menjelang haid bisa sejalan dengan PMS. Catat 2–3 siklus untuk melihat polanya.');
  if(has('Nyeri perut bawah','Kram perut'))poss.push('Kram atau nyeri perut bawah saat haid sering disebut dismenore. Bila makin berat, perlu diperiksa penyebabnya.');
  if(g(1,1).includes('dari 21')||g(1,1).includes('dari 35')||g(1,2)==='Tidak teratur'||g(1,4)==='Lebih dari seminggu'||g(1,3)==='Lebih dari 7 hari')poss.push('Ada jawaban yang mengarah ke perubahan atau gangguan siklus, sehingga layak dikonsultasikan.');
  if(g(1,6)==='Mungkin')poss.push('Karena ada kemungkinan hamil, lakukan tes kehamilan. Nyeri hebat atau perdarahan perlu segera diperiksa.');
  [[g(5,0)==='Buruk','kurang tidur'],[g(5,1)==='Kurang','kurang gerak'],[g(5,2)==='Ya','stres'],[g(5,3)==='Kurang','kurang minum'],[g(5,4)==='Tidak','makan tidak teratur'],[g(5,5)==='Lebih dari 2','banyak kafein'],[g(6,4)==='Ya','kontrasepsi hormonal'],[g(6,5)==='Ya','perubahan berat badan atau aktivitas']].forEach(([y,t])=>y&&f.push(t));
  const tips=['Catat tanggal haid dan gejala','Tidur cukup, minum air, makan teratur'];
  if(has('Nyeri perut bawah','Kram perut','Nyeri pinggang'))tips.push('Kompres hangat dan peregangan ringan');
  if(has('Mual','Muntah','Diare'))tips.push('Minum sedikit tapi sering, pilih makanan lembut');
  if(has('Sembelit','Perut kembung'))tips.push('Tambah serat bertahap dan jalan santai');
  if(has('Sedih','Cemas','Mudah marah'))tips.push('Ambil jeda, atur napas, ceritakan pada orang tepercaya');
  if(has('Mudah lelah','Tubuh lemas','Pusing'))tips.push('Istirahat, konsumsi sumber zat besi, periksa bila menetap');
  if(has('Sakit kepala','Migrain')&&has('Mual','Muntah'))poss.push('Sakit kepala disertai mual, apalagi bila silau, bisa mengikuti pola migrain. Periksa bila berulang atau berat.');
  if(has('Mudah lelah','Tubuh lemas','Pusing','Pusing berat')&&(g(2,0).includes('anyak')||g(2,1)==='Ya'))poss.push('Lelah atau pusing dengan darah haid banyak perlu diperiksa, misalnya untuk kemungkinan anemia.');
  if(g(3,3)==='Berat'&&(g(3,4)==='Cukup'||g(3,4)==='Tidak bisa beraktivitas')||g(3,11)==='Ya')poss.push('Nyeri yang berat, mengganggu, atau makin parah sebaiknya diperiksa tenaga kesehatan.');
  [[['Nyeri payudara','Payudara sensitif'],'Pakai bra yang menyangga dengan nyaman'],[['Sakit kepala','Migrain','Vertigo'],'Istirahat di ruang redup, minum, jangan telat makan'],[['Sulit tidur','Mengantuk berlebihan','Mudah marah','Mood berubah-ubah'],'Jam tidur tetap, kurangi layar malam'],[['Jerawat','Kulit berminyak','Kulit sensitif'],'Pembersih lembut, jangan memencet jerawat'],[['Pembengkakan','Wajah atau mata bengkak'],'Kurangi makanan asin, tetap bergerak'],[['Perut terasa panas','Perut terasa penuh','Nyeri perut atas'],'Porsi kecil, jangan langsung berbaring setelah makan'],[['Sulit konsentrasi','Merasa kewalahan','Gelisah'],'Pecah tugas jadi kecil dan beri jeda'],[['Mengidam makanan','Nafsu makan menurun','Nafsu makan meningkat'],'Makan teratur dengan camilan bergizi'],[['Perubahan suhu tubuh','Mudah berkeringat'],'Ukur suhu bila terasa demam']].forEach(([x,t])=>has(...x)&&tips.push(t));
  const sev=[3,3],berat=g(...sev);
  return `<h3>Hasil pemeriksaan</h3><h4>Gejala yang dipilih</h4>${ul(sym)}<h4>Tingkat keluhan</h4><p>Nyeri: ${clean(berat||'tidak diisi')}. Gangguan aktivitas: ${g(3,4)||'tidak diisi'}.</p><h4>Keparahan tiap gejala</h4>${ul(sym.map(n=>n+': '+(a['sev:'+n]||'tidak diisi')))}<h4>Waktu muncul</h4><p>${g(3,0)||'Tidak diisi'}.</p><h4>Kondisi menstruasi</h4>${sum([1,2])}<h4>Kondisi fisik dan emosional</h4>${sum([3,4,5,6])}<h4>Faktor yang mungkin berkaitan</h4><p>${f.join(', ')||'Perubahan hormon sepanjang siklus'}.</p><h4>Kemungkinan yang bisa dipertimbangkan</h4>${poss.length?ul(poss):'<p>Belum ada pola yang menonjol.</p>'}<h4>Saran perawatan dan kebiasaan</h4>${ul(tips)}<h4>Sebaiknya dihindari</h4>${ul(['Obat melebihi aturan pakai di label','Menempelkan kompres yang terlalu panas','Menunda periksa saat ada tanda bahaya'])}<h4>Periksakan ke tenaga medis bila</h4>${ul(['Nyeri sangat berat, makin memburuk, atau mengganggu aktivitas','Pembalut penuh tiap 1–2 jam, gumpalan besar, atau haid lebih dari 7 hari','Perdarahan di luar jadwal atau setelah berhubungan, atau tidak haid 3 bulan','Haid jadi lebih nyeri, banyak, atau tidak teratur','Nyeri panggul tidak biasa dan obat pereda tidak membantu','Pusing berat, pingsan, atau demam dengan nyeri panggul'])}`;
});
const old=health;health=i=>{old(i)};
})();


/* ===== Suara game: mati secara bawaan ===== */
let sfxOn=false,sfxCtx;
function bunyi(...nada){if(!sfxOn)return;sfxCtx=sfxCtx||new (window.AudioContext||window.webkitAudioContext)();
 nada.forEach((f,i)=>{const o=sfxCtx.createOscillator(),g=sfxCtx.createGain(),t=sfxCtx.currentTime+i*.12;o.frequency.value=f;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.11);o.connect(g).connect(sfxCtx.destination);o.start(t);o.stop(t+.12)})}
const tblSuara=()=>`<button type="button" class="gbtn" data-g="suara" aria-pressed="${sfxOn}">${sfxOn?'🔊 Suara aktif':'🔇 Suara mati'}</button>`;
const bintang=n=>`<div class="stars" aria-label="${n} dari 3 bintang">${'★'.repeat(n)}<i>${'★'.repeat(3-n)}</i></div>`;
const gantiSuara=b=>{sfxOn=!sfxOn;b.outerHTML=tblSuara();bunyi(660)};

/* ===== Cerdas Cermat: panggung kuis ===== */
(()=>{
const box=$('#ccb'),WAKTU=[0,30,20];let iv=0,sisa=0,jeda=false;
const stop=()=>clearInterval(iv);
function menu(){stop();C=null;box.innerHTML=`<div class="stage"><div class="lampu">🏆</div><h3>Panggung Cerdas Cermat</h3><p>10 soal per babak, 10 poin tiap jawaban benar. Mudah tanpa waktu; tingkat berikutnya berpacu dengan waktu.</p><label>Kategori<select id="ccCat">${Object.keys(CC).map(k=>`<option>${k}</option>`).join('')}</select></label><div class="pilih">${CC[Object.keys(CC)[0]].map((_,l)=>`<button data-l="${l}">${LVN[l]}<small>${WAKTU[l]??20?(WAKTU[l]??20)+' detik per soal':'Santai'}</small></button>`).join('')}</div><p class="mini">Rekor: ${S.best.cc||0} poin</p>${tblSuara()}</div>`}
const hud=()=>`<div class="hud"><span>Soal ${C.i+1}/${C.q.length}</span><span>Skor <b>${C.sc}</b></span><span id="ccT">${C.t?'⏱ '+sisa:'Santai'}</span></div><progress max="${C.q.length}" value="${C.i}"></progress>`;
function tanya(){stop();const[q,a,...r]=C.q[C.i].split('|'),why=r.pop();C.cur={q,a,why,o:shuf([a,...r]),done:0};sisa=C.t;gambar();jalan()}
function gambar(){const c=C.cur;box.innerHTML=`<div class="stage">${hud()}<p class="soal-q">${c.q}</p><div class="jawab">${c.o.map((o,j)=>`<button data-o="${j}"><i>${'ABCD'[j]}</i>${o}</button>`).join('')}</div><div id="ccR" role="status"></div><div class="gbar2">${C.t?'<button class="gbtn" data-g="jeda">⏸ Jeda</button>':''}<button class="gbtn" data-g="keluar">Keluar</button>${tblSuara()}</div></div>`}
function jalan(){stop();if(!C.t)return;iv=setInterval(()=>{if(!box.offsetParent)return jedakan();if(--sisa<=0)jawab(-1);else $('#ccT').textContent='⏱ '+sisa},1000)}
function jedakan(){if(!C||C.cur.done)return;stop();jeda=true;box.innerHTML=`<div class="stage"><h3>Dijeda</h3><p>Skor sementara ${C.sc}.</p><div class="gbar2"><button class="gbtn" data-g="lanjut">▶ Lanjut</button><button class="gbtn" data-g="ulang">↻ Ulangi babak</button><button class="gbtn" data-g="keluar">Keluar</button></div></div>`}
function jawab(j){const c=C.cur;if(c.done)return;c.done=1;stop();const ok=c.o[j]===c.a;if(ok){C.sc+=10;C.run++;bunyi(660,880)}else{C.run=0;bunyi(220,165)}
 box.querySelectorAll('[data-o]').forEach((b,i)=>{b.disabled=true;if(c.o[i]===c.a)b.classList.add('benar');else if(i===j)b.classList.add('salah')});
 box.querySelector('.hud b').textContent=C.sc;
 $('#ccR').innerHTML=`<p><b>${ok?(C.run>2?C.run+' benar beruntun! 🔥':'Benar!'):j<0?'Waktu habis.':'Belum tepat.'}</b> Jawabannya ${c.a}. ${c.why}</p><button class="btn" data-n="1">${C.i+1<C.q.length?'Soal berikutnya':'Lihat hasil'}</button>`}
function selesai(){const n=C.sc/10,t=C.q.length,st=n>=t*.9?3:n>=t*.7?2:n>=t*.5?1:0,rekor=C.sc>(S.best.cc||0);S.best.cc=Math.max(S.best.cc||0,C.sc);mark();save();bunyi(523,659,784);
 box.innerHTML=`<div class="stage">${bintang(st)}<h3>${C.sc} poin${rekor?', rekor baru!':''}</h3><p>${C.name}: benar ${n} dari ${t}.</p><div class="gbar2"><button class="gbtn" data-g="ulang">↻ Main lagi</button>${C.l+1<CC[C.cat].length&&st>1?'<button class="gbtn" data-g="naik">Tingkat berikutnya</button>':''}<button class="gbtn" data-g="keluar">Menu Cerdas Cermat</button></div></div>`}
function mulai(cat,l){C={cat,l,t:WAKTU[l]??20,name:cat+' '+LVN[l],q:take('cc'+cat+l,CC[cat][l].split('\n'),10),i:0,sc:0,run:0};tanya()}
box.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.l!==undefined)mulai($('#ccCat').value,+d.l);else if(d.o!==undefined)jawab(+d.o);else if(d.n){++C.i<C.q.length?tanya():selesai()}
 else if(d.g==='suara')gantiSuara(b);else if(d.g==='jeda')jedakan();else if(d.g==='lanjut'){jeda=false;gambar();jalan()}
 else if(d.g==='ulang')mulai(C.cat,C.l);else if(d.g==='naik')mulai(C.cat,C.l+1);else if(d.g==='keluar')menu()};
menu();
})();

/* ===== Memory: meja kartu ===== */
(()=>{
const box=$('#mem'),info=$('#memInfo'),emo=['🌸','🦋','🎀','⭐','🍓','☁️','💗','🌙','🍒','🐚','🐱','🐢','🍋','🧸','🔑','🚲','🌵','🍄','🎸','🚀','⚓','🔔','🦒','☕'],LV={6:'Mudah',8:'Normal',10:'Sulit',12:'Ahli'};let g=null,iv=0;
box.className='memgame';
function menu(){clearInterval(iv);g=null;info.textContent='';box.innerHTML=`<p>Balik dua kartu dan temukan semua pasangannya. Makin sedikit langkah, makin banyak bintang.</p><div class="pilih">${Object.entries(LV).map(([n,t])=>`<button data-n="${n}">${t}<small>${n} pasang${S.memBest&&S.memBest[n]?', rekor '+S.memBest[n]+' langkah':''}</small></button>`).join('')}</div>${tblSuara()}`}
const hud=()=>info.textContent=`${LV[g.n]}: ${g.found}/${g.n} pasang, ${g.moves} langkah, ${g.detik} detik`;
const waktu=()=>{clearInterval(iv);iv=setInterval(()=>{if(!box.offsetParent)return;g.detik++;hud()},1000)};
function mulai(n){const pil=shuf(emo).slice(0,n),d=shuf([...pil,...pil]);g={n,a:null,lock:false,moves:0,found:0,detik:0,jeda:false};
 box.innerHTML=`<div class="kartu">${d.map((x,i)=>`<button class="kc" data-v="${x}" aria-label="Kartu ${i+1}, tertutup"><span class="blk">✿</span><span class="dpn">${x}</span></button>`).join('')}</div><div class="gbar2"><button class="gbtn" data-g="jeda">⏸ Jeda</button><button class="gbtn" data-g="ulang">↻ Ulangi</button>${tblSuara()}</div>`;hud();waktu()}
box.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.n)return mulai(+d.n);if(d.g==='suara')return gantiSuara(b);if(d.g==='ulang')return mulai(g.n);if(d.g==='menu')return menu();
 if(d.g==='jeda'){g.jeda=!g.jeda;box.querySelector('.kartu').style.visibility=g.jeda?'hidden':'';b.textContent=g.jeda?'▶ Lanjut':'⏸ Jeda';g.jeda?clearInterval(iv):waktu();return}
 if(!b.classList.contains('kc')||g.lock||g.jeda||b.classList.contains('open'))return;
 b.classList.add('open');b.setAttribute('aria-label',d.v);bunyi(520);if(!g.a){g.a=b;return}
 const a=g.a,ini=g;g.a=null;g.moves++;
 if(a.dataset.v===d.v){a.classList.add('done');b.classList.add('done');g.found++;bunyi(660,880)}
 else{g.lock=true;setTimeout(()=>{[a,b].forEach(x=>{x.classList.remove('open');x.setAttribute('aria-label','Kartu tertutup')});ini.lock=false},800)}
 hud();if(g.found===g.n)setTimeout(()=>{if(g!==ini)return;clearInterval(iv);const st=g.moves<=g.n*1.5?3:g.moves<=g.n*2?2:1,lama=S.memBest&&S.memBest[g.n];S.memBest={...S.memBest,[g.n]:Math.min(lama||g.moves,g.moves)};mark();save();bunyi(523,659,784);
  box.innerHTML=`${bintang(st)}<h3>Semua pasangan ketemu!</h3><p>${g.moves} langkah dalam ${g.detik} detik${!lama||g.moves<lama?', rekor baru':''}.</p><div class="gbar2"><button class="gbtn" data-n="${g.n}">↻ Main lagi</button>${g.n<10?`<button class="gbtn" data-n="${g.n+2}">Tingkat berikutnya</button>`:''}<button class="gbtn" data-g="menu">Pilih tingkat</button></div>`},500)};
$('#memNew').remove();menu();
})();

/* ===== Puzzle Games: papan, jeda, bintang, geser potongan ===== */
(()=>{
const el=$('#puzzleb'),papan=()=>['jig','rel','num','mat'].includes(P.k),key=()=>P.k+'-'+P.lv;
let jeda=false,mulaiT=0,jedaT=0;
const s0=start;start=()=>{jeda=false;mulaiT=Date.now();s0()};
const d0=draw;draw=(m='')=>{d0(m);el.dataset.k=P.k;const info=el.querySelector('.mini');
 const[a,b]=papan()?[P.k==='mat'?P.got.length:P.t.filter((v,i)=>P.k==='num'?v&&v===i+1:v===i).length,P.k==='num'?P.t.length-1:P.t.length]:[P.i+(P.ans!==null?1:0),(P.qs||[]).length||5];
 info.classList.add('pz-hud');info.insertAdjacentHTML('afterend',`<progress max="${b}" value="${a}" aria-label="Kemajuan"></progress>`);
 el.insertAdjacentHTML('beforeend',`<div class="gbar2"><button type="button" class="gbtn" data-g="jeda">⏸ Jeda</button>${tblSuara()}</div>`)};
const h0=finish;finish=t=>{h0(t);const st=papan()?(P.hn===0?3:P.hn<3?2:1):(P.ok===5?3:P.ok===4?2:P.ok===3?1:0),lama=(S.pzBest||{})[key()]||0,dtk=Math.round((Date.now()-mulaiT)/1000);
 S.pzBest={...S.pzBest,[key()]:Math.max(lama,st)};save();bunyi(523,659,784);el.dataset.k=P.k;
 el.innerHTML=`${bintang(st)}<h3>${st?'Puzzle selesai!':'Babak selesai'}</h3><p>${t} Waktu ${dtk} detik, petunjuk ${P.hn} kali.</p><p class="mini">${papan()?'3 bintang jika selesai tanpa petunjuk.':'3 bintang jika semua jawaban benar.'} Bintang terbaik di tingkat ini: ${Math.max(lama,st)}.</p><div class="gbar2"><button class="gbtn" data-a="again">↻ Main lagi</button>${P.lv<PLV[P.k].length?`<button class="gbtn" data-lv="${P.lv+1}">Tingkat berikutnya</button>`:''}<button class="gbtn" data-a="set">Pilih tingkat</button><button class="gbtn" data-a="home">Menu puzzle</button></div>`};
el.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;
 if(b.dataset.g==='suara')return gantiSuara(b);
 if(b.dataset.g==='jeda'){jeda=true;jedaT=Date.now();el.innerHTML='<h3>Dijeda</h3><p>Papanmu tetap tersimpan.</p><div class="gbar2"><button class="gbtn" data-g="lanjut">▶ Lanjut</button><button class="gbtn" data-a="again">↻ Ulangi</button><button class="gbtn" data-a="home">Menu puzzle</button></div>'}
 if(b.dataset.g==='lanjut'){jeda=false;mulaiT+=Date.now()-jedaT;draw()}});
el.addEventListener('click',e=>{if(e.target.closest('[data-i],[data-o]'))bunyi(520)},true);
/* geser potongan dengan jari atau mouse */
let dari=null;
el.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-i]');dari=b&&['jig','rel'].includes(P.k)?+b.dataset.i:null});
el.addEventListener('pointerup',e=>{if(dari===null)return;const a=dari;dari=null;const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('#puzzleb [data-i]');if(b&&+b.dataset.i!==a){P.sel=[a];b.click()}});
document.addEventListener('keydown',e=>{if(P.k!=='num'||P.done||jeda||!el.offsetParent)return;const n=P.n,z=P.t.indexOf(0),i={ArrowUp:z+n,ArrowDown:z-n,ArrowLeft:z%n<n-1?z+1:-1,ArrowRight:z%n?z-1:-1}[e.key];
 if(i===undefined)return;e.preventDefault();el.querySelector(`[data-i="${i}"]`)?.click()});
})();

/* ===== Tebak Kata: meja huruf ===== */
(()=>{
const el=$('#tkb'),WAKTU=[0,45,30,40];let iv=0;
const tanya0=tkAsk;tkAsk=()=>{clearInterval(iv);tanya0();el.classList.remove('jeda');
 const inp=$('#tkIn'),rak=el.querySelector('.result.q .tiles');let sisa=WAKTU[LVN.findIndex(n=>T.cat&&T.cat.endsWith(n))]||0;
 inp.maxLength=T.q[T.i][0].length;inp.placeholder='Ketuk huruf atau ketik';
 rak.innerHTML=[...rak.children].map(x=>`<button type="button" class="huruf" data-h="${x.textContent}">${x.textContent}</button>`).join('');
 const sinkron=()=>{const sisaHuruf=[...inp.value.toUpperCase()];rak.querySelectorAll('.huruf').forEach(b=>{const i=sisaHuruf.indexOf(b.dataset.h);b.disabled=i>=0;if(i>=0)sisaHuruf.splice(i,1)})};
 inp.oninput=sinkron;inp.onkeydown=e=>{if(e.key==='Enter')el.querySelector('[data-a="ok"]').click()};
 rak.onclick=e=>{const b=e.target.closest('.huruf');if(!b||T.done)return;e.stopPropagation();inp.value+=b.dataset.h;b.disabled=true;bunyi(520)};
 inp.insertAdjacentHTML('afterend',`<div class="gbar2"><button type="button" class="gbtn" data-t="hapus">⌫ Hapus huruf</button><button type="button" class="gbtn" data-t="jeda">⏸ Jeda</button>${tblSuara()}</div>`);
 el.insertAdjacentHTML('afterbegin',`<progress max="${T.q.length}" value="${T.i}" aria-label="Kemajuan"></progress>${sisa?`<p class="jam">⏱ ${sisa}</p>`:''}`);
 el.onkeyup=null;el.sinkron=sinkron;
 if(sisa)iv=setInterval(()=>{if(!inp.isConnected||T.done)return clearInterval(iv);if(!el.offsetParent||el.classList.contains('jeda'))return;
  el.querySelector('.jam').textContent='⏱ '+--sisa;if(sisa>0)return;clearInterval(iv);T.done=1;bunyi(220,165);const[w,h]=T.q[T.i];
  $('#tkR').innerHTML=`<p class="result">Waktu habis. Jawaban: <b>${w}</b>, petunjuknya "${h}".</p><button class="btn" data-a="next">Lanjut</button>`},1000)};
const klik=el.onclick;el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;
 if(b.dataset.g==='suara')return gantiSuara(b);
 if(t==='hapus'){const inp=$('#tkIn');if(!T.done){inp.value=inp.value.slice(0,-1);el.sinkron()}return}
 if(t==='jeda'){const j=el.classList.toggle('jeda');b.textContent=j?'▶ Lanjut':'⏸ Jeda';return}
 const sebelum=T&&T.ok,sudah=T&&T.done;klik(e);
 if(b.dataset.a==='ok'&&!sudah&&T.done)T.ok>sebelum?bunyi(660,880):bunyi(220,165);
 if(b.dataset.a==='next'&&T.i>=10){clearInterval(iv);el.insertAdjacentHTML('afterbegin',bintang(T.ok>=9?3:T.ok>=7?2:T.ok>=5?1:0));bunyi(523,659,784)}};
})();

/* ===== Arena: Cari yang Beda, Color Match, Catch the Stars ===== */
(()=>{
const LV=['Mudah','Normal','Sulit','Ahli'];
function arena(id,judul,cara,info,main){
 const el=$('#'+id);let iv=0,g=null;
 const stop=()=>clearInterval(iv),dasar=id==='starsb'?15:10;let N=dasar;const key=l=>id+l+(N===dasar?'':'x'+N);el.onchange=e=>{if(e.target.classList.contains('a-n')){N=+e.target.value;menu()}};
 const menu=()=>{stop();g=null;el.innerHTML=`<h3>${judul}</h3><p>${cara}</p><label>Panjang sesi (waktu menyesuaikan)<select class="a-n">${[10,15,20,25].map(n=>`<option ${n===N?'selected':''}>${n}</option>`).join('')}</select></label><div class="pilih">${LV.map((n,l)=>`<button data-l="${l}">${n}<small>${info[l]}</small><small>Rekor: ${(S.arc||{})[key(l)]||0}</small></button>`).join('')}</div>${tblSuara()}`};
 const mulai=l=>{stop();el.classList.remove('jeda');g={l,sc:0,ok:0,n:0,run:0,N,t0:Date.now(),waktu:Math.round([0,60,45,35][l]*Math.max(1,N/dasar)),pesan:''};
  el.innerHTML=`<div class="hud"><span class="a-info"></span><span>Skor <b class="a-sc">0</b></span><span class="a-jam"></span></div><div class="a-main"></div><p class="a-pesan" role="status"></p><div class="gbar2"><button class="gbtn" data-a="jeda">⏸ Jeda</button><button class="gbtn" data-a="ulang">↻ Ulangi</button><button class="gbtn" data-a="menu">Pilih tingkat</button>${tblSuara()}</div>`;
  g.main=el.querySelector('.a-main');g.hit=(ok,pesan)=>{seru(ok);if(ok){g.ok++;g.run++;g.sc+=10+(g.run>2?5:0);bunyi(660,880)}else{g.run=0;bunyi(220,165)}g.pesan=pesan||(ok?(g.run>2?g.run+' beruntun, +5!':'Benar!'):'Belum tepat.')};
  g.tampil=(teks)=>{el.querySelector('.a-info').textContent=teks;el.querySelector('.a-sc').textContent=g.sc;el.querySelector('.a-pesan').textContent=g.pesan};
  g.selesai=(bintangnya,ringkas)=>{stop();const lama=(S.arc||{})[key(g.l)]||0;S.arc={...S.arc,[key(g.l)]:Math.max(lama,g.sc)};mark();save();bunyi(523,659,784);
   el.innerHTML=`${bintang(bintangnya)}<h3>${g.sc} poin${g.sc>lama?', rekor baru!':''}</h3><p>${ringkas}</p><p>Akurasi ${g.n?Math.round(g.ok/g.n*100):0}% · ${Math.round((Date.now()-g.t0)/1000)} detik</p><div class="gbar2"><button class="gbtn" data-l="${g.l}">↻ Main lagi</button>${g.l<3&&bintangnya>1?`<button class="gbtn" data-l="${g.l+1}">Tingkat berikutnya</button>`:''}<button class="gbtn" data-a="menu">Pilih tingkat</button></div>`};
  g.ronde=main(g);
  let detik=g.waktu,hitung=0;const jam=()=>g.waktu?el.querySelector('.a-jam').textContent='⏱ '+detik:el.querySelector('.a-jam').textContent='Santai';jam();
  iv=setInterval(()=>{if(!el.offsetParent||el.classList.contains('jeda'))return;hitung+=100;if(g.tik)g.tik(100);if(g&&g.waktu&&hitung%1000===0&&el.querySelector('.a-jam')){detik--;jam();if(detik<=0)g.habis()}},100)};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.g==='suara')return gantiSuara(b);if(d.l!==undefined)return mulai(+d.l);if(d.a==='menu')return menu();if(d.a==='ulang')return mulai(g.l);
  if(d.a==='jeda'){b.textContent=el.classList.toggle('jeda')?'▶ Lanjut':'⏸ Jeda';return}
  if(g&&g.klik&&!el.classList.contains('jeda'))g.klik(b)};
 el.classList.add('garena');menu();
}
arena('bedab','Cari yang Beda','Temukan satu simbol yang berbeda.',['16 kotak, tanpa waktu','25 kotak, 60 detik','36 kotak, 45 detik','49 kotak, 35 detik'],g=>{
 const sisi=4+g.l,akhir=()=>g.selesai(g.ok>=g.N&&g.n<=g.N*1.1?3:g.ok>=g.N?2:g.ok>=g.N*.6?1:0,`${g.ok} ditemukan dengan ${g.n-g.ok} salah ketuk.`);
 const ronde=()=>{const p=take('bd',BD,1)[0],x=R(0,sisi*sisi-1);g.main.innerHTML=`<div class="petak" style="grid-template-columns:repeat(${sisi},1fr)">${Array.from({length:sisi*sisi},(_,i)=>`<button data-ok="${+(i===x)}">${p[+(i===x)]}</button>`).join('')}</div>`;g.tampil(`Ronde ${g.ok+1}/${g.N}`)};
 g.klik=b=>{if(b.dataset.ok===undefined)return;g.n++;const ok=b.dataset.ok==='1';g.hit(ok);if(!ok){b.disabled=true;return g.tampil(`Ronde ${g.ok+1}/${g.N}`)}g.ok<g.N?ronde():akhir()};
 g.habis=akhir;ronde()});
arena('colorb','Color Match','Pilih nama warna yang benar. Di tingkat Sulit, lihat warna tulisannya, bukan bunyi katanya.',['4 pilihan, tanpa waktu','6 pilihan, 60 detik','Warna tulisan, 45 detik','Arti atau warna, 35 detik'],g=>{
 const akhir=()=>g.selesai(g.ok>=g.N*.9?3:g.ok>=g.N*.7?2:g.ok>=g.N*.5?1:0,`Benar ${g.ok} dari ${g.N}.`);let a;
 const ronde=()=>{const nama=shuf(Object.keys(COL)).slice(0,[4,6,6,8][g.l]),w=pick(nama),lain=pick(nama.filter(x=>x!==w)),arti=g.l===3&&Math.random()<.5;a=arti?lain:w;
   g.main.innerHTML=(g.l===3?`<p class="a-soal">${arti?'Pilih arti katanya':'Pilih warna tulisannya'}</p>`:'')+(g.l>=2?`<div class="kata" style="color:${COL[w]}">${lain}</div>`:`<div class="swatch" style="background:${COL[w]}"></div>`)+`<div class="pilih">${nama.map(n=>`<button data-c="${n}">${n}</button>`).join('')}</div>`;g.tampil(`Soal ${g.n+1}/${g.N}`)};
  g.klik=b=>{const v=b.dataset.c;if(!v)return;g.n++;g.hit(v===a,v===a?'':'Belum tepat, itu '+a+'.');g.n<g.N?ronde():akhir()};
 g.habis=akhir;ronde()});
arena('starsb','Catch the Stars','Tangkap bintang sebelum berpindah tempat.',['Bintang pelan','Lebih cepat, 60 detik','Paling cepat, 45 detik','Ada komet pengecoh, 35 detik'],g=>{
 const jeda=[1800,1200,850,750][g.l];let t=0;
 const akhir=()=>{const r=g.n?g.ok/g.n:0;g.selesai(g.ok>=g.N?(r>=.85?3:r>=.6?2:1):0,`${g.ok} bintang tertangkap dari ${g.n} yang muncul.`)};
 const muncul=()=>{t=0;g.n++;const x=R(3,80);g.main.innerHTML=`<div class="langit"><button data-s="hit" aria-label="Bintang" style="left:${x}%;top:${R(3,76)}%">⭐</button>${g.l===3?`<button data-s="no" aria-label="Komet" style="left:${(x+40)%78+2}%;top:${R(3,76)}%">☄️</button>`:''}</div>`;g.tampil(`${g.ok}/${g.N} bintang`)};
 g.tik=ms=>{if((t+=ms)>=jeda){g.run=0;muncul()}};
 g.klik=b=>{if(!b.dataset.s)return;if(b.dataset.s==='no'){g.hit(false,'Itu komet, bukan bintang.');return g.tampil(`${g.ok}/${g.N} bintang`)}g.hit(true);g.ok<g.N?muncul():akhir()};
 g.habis=akhir;muncul()});
})();

/* ===== Virtual Garden: ilustrasi tanaman ===== */
(()=>{
const el=$('#gd'),WARNA={sun:'#ffc52e',daisy:'#fff3b0',tulip:'#f0567a',rose:'#d62f4f',lav:'#9a7be8',cherry:'#ff9ec4',orchid:'#c65bcf',lily:'#ffe3c2',marigold:'#ff8c1a',bluebell:'#5b7fe0',jasmine:'#ffffff',violet:'#6b3fa0',peony:'#ff6f91',hibiscus:'#e6334d'};
const daun=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="5" fill="#4f9d58" transform="rotate(${r} ${x} ${y})"/>`;
function gambar(t,s){const atas=[74,64,54,42,34,30][s],c=WARNA[t];let isi='';
 if(!s)isi='<ellipse cx="40" cy="73" rx="7" ry="5" fill="#8a5a2f"/>';
 else if(t==='cactus'){const h=8+s*9;isi=`<rect x="30" y="${76-h}" width="20" height="${h}" rx="10" fill="#4f9d58"/>${s>3?`<circle cx="40" cy="${76-h}" r="6" fill="#ff7aa8"/>`:''}`}
 else{isi=`<path d="M40 76V${atas}" stroke="#3f8448" stroke-width="4" fill="none"/>${daun(32,68,30)}${s>1?daun(48,60,-30):''}${s>2?daun(31,50,30):''}${!c&&s>2?daun(48,44,-35)+daun(40,atas,90):''}`;
  if(c&&s===3)isi+=`<ellipse cx="40" cy="${atas}" rx="8" ry="11" fill="${c}"/>`;
  if(c&&s>3)isi+=[0,60,120,180,240,300].map(a=>`<ellipse cx="40" cy="${atas-(s>4?12:9)}" rx="${s>4?8:6}" ry="${s>4?13:10}" fill="${c}" stroke="#00000022" transform="rotate(${a} 40 ${atas})"/>`).join('')+`<circle cx="40" cy="${atas}" r="7" fill="#8a5a1f"/>`}
 return `<svg viewBox="0 0 80 104" role="img" aria-label="Tahap tumbuh ${s+1} dari 6"><g class="goyang">${isi}</g><path d="M22 76h36l-5 26H27Z" fill="#c96f4a"/><rect x="19" y="73" width="42" height="7" rx="3" fill="#e08a62"/></svg>`}
const lama=garden2;garden2=()=>{lama();const g=S.g2;
 el.querySelectorAll('.pl2').forEach((n,i)=>{const p=g.pl[i];n.querySelector('.pv').innerHTML=gambar(p.t,Math.min(5,Math.floor(p.p/2)))});
 el.querySelector('.gdn').insertAdjacentHTML('beforebegin',`<p class="lencana">${[[1,'🌱 Koleksi pertama'],[4,'💐 Empat jenis'],[8,'🏡 Delapan jenis'],[Object.keys(PT).length,'🏆 Semua jenis']].map(([n,t])=>`<span class="${g.col.length>=n?'dapat':''}">${t} ${Math.min(g.col.length,n)}/${n}</span>`).join('')}</p>`);
 el.insertAdjacentHTML('beforeend',`<div class="gbar2">${tblSuara()}</div>`)};
const klik=el.onclick;el.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
 if(b.dataset.g==='suara')return gantiSuara(b);
 const poin=S.g2.pts,jml=S.g2.pl.length;klik(e);if(S.g2.pts>poin||S.g2.pl.length>jml)bunyi(523,784)};
garden2();
})();

/* ===== Daily Mini Challenge: bintang dan runtutan hari ===== */
(()=>{
const el=$('#dailyb');
const beruntun=()=>{let n=0,d=new Date(today()+'T12:00');while((S.dch||{})[d.toLocaleDateString('en-CA')]!==undefined){n++;d.setDate(d.getDate()-1)}return n};
const lama=dask;dask=m=>{const selesai=!dy.q[dy.i];if(selesai&&(S.dch||{})[today()]===undefined){S.dch={...S.dch,[today()]:dy.ok};S.dchN={...S.dchN,[today()]:dy.q.length};save();bunyi(523,659,784)}
 lama(m);const hari=(S.dch||{})[today()];
 el.insertAdjacentHTML('afterbegin',`<div class="titik">${dy.q.map((_,i)=>`<i class="${i<dy.i?'sudah':''}"></i>`).join('')}</div><p class="api">🔥 ${beruntun()} hari beruntun${hari!==undefined?`, hasil pertama hari ini ${hari}/${(S.dchN||{})[today()]||5}`:''}</p>`);
 if(selesai)el.insertAdjacentHTML('afterbegin',bintang(dy.ok/dy.q.length>=.9?3:dy.ok/dy.q.length>=.7?2:dy.ok/dy.q.length>=.5?1:0));
 el.insertAdjacentHTML('beforeend',`<div class="gbar2">${tblSuara()}</div>`);
 const inp=$('#dyIn');if(inp)inp.onkeydown=e=>{if(e.key==='Enter')el.querySelector('[data-d="ok"]').click()}};
const klik=el.onclick;el.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.g==='suara')return gantiSuara(b);
 const ok=dy.ok,i=dy.i;klik(e);if(dy.i>i&&dy.i<dy.q.length)dy.ok>ok?bunyi(660,880):bunyi(220,165)};
dask();
})();

/* ===== Heart Catcher: tiga kecepatan, jeda, bintang ===== */
(()=>{
const a=$('#hcArena'),mulai=$('#hcStart'),info=$('#hcInfo'),V=[['Santai',950],['Cepat',700],['Kilat',520],['Ahli',400]];let v=0,g=null;
a.insertAdjacentHTML('beforebegin',`<div class="pilih" id="hcV">${V.map((x,i)=>`<button type="button" data-v="${i}" aria-pressed="${!i}">${x[0]}</button>`).join('')}</div>`);
mulai.insertAdjacentHTML('afterend',`<div class="gbar2" id="hcB"><button type="button" class="gbtn" data-g="jeda">⏸ Jeda</button>${tblSuara()}</div>`);
const stop=()=>{if(g)clearInterval(g.iv);g=null};
$('#hcV').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;v=+b.dataset.v;stop();a.innerHTML='';info.textContent=`Kecepatan ${V[v][0]}. Tekan Mulai.`;$('#hcV').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))};
mulai.onclick=()=>{stop();a.innerHTML='<button class="hc" aria-label="Hati">💗</button>';const h=a.firstChild;const D=+$('#hcD').value;g={s:0,l:D*1000,t:0,jeda:false};
 const tulis=()=>info.textContent=`Skor: ${g.s}, sisa ${Math.ceil(g.l/1000)} detik`,pindah=()=>{g.t=0;h.style.left=R(2,80)+'%';h.style.top=R(2,74)+'%'};
 h.onclick=()=>{if(!g||g.jeda)return;g.s++;bunyi(700);seru(1);pindah();tulis()};pindah();tulis();
 g.iv=setInterval(()=>{if(g.jeda||!a.offsetParent)return;g.l-=100;g.t+=100;if(g.t>=V[v][1])pindah();tulis();if(g.l>0)return;
  const s=g.s,k=D===20?'hc':'hc'+D,rekor=s>(S[k]||0);stop();S[k]=Math.max(S[k]||0,s);mark();save();bunyi(523,659,784);
  a.innerHTML=`<div class="end">${bintang(s>=D*.9?3:s>=D*.6?2:s>=D*.3?1:0)}<p>${s} hati tertangkap${rekor?', rekor baru!':''}</p></div>`;info.textContent='Rekor terbaikmu: '+S[k]},100)};
$('#hcB').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.g==='suara')return gantiSuara(b);if(g){g.jeda=!g.jeda;a.classList.toggle('jeda',g.jeda);b.textContent=g.jeda?'▶ Lanjut':'⏸ Jeda'}};
mulai.addEventListener('click',()=>{a.classList.remove('jeda');$('#hcB [data-g="jeda"]').textContent='⏸ Jeda'});
})();

/* ===== Color Your Mood: pola untuk diwarnai, bisa digeser ===== */
(()=>{
const pix=$('#pix'),sel=[...pix.children],P={'Bebas':'','Acak simetris':'0'.repeat(64),'Hati':'0000000001100110111111111111111101111110001111000001100000000000','Bunga':'0001100001011010001111001110011111100111001111000101101000011000','Bintang':'0001100000011000111111110111111000111100011111100110011011000011'};
pix.insertAdjacentHTML('beforebegin',`<label class="mini">Pola <select id="pixP">${Object.keys(P).map(k=>`<option>${k}</option>`).join('')}</select></label>`);
pix.insertAdjacentHTML('afterend','<p class="mini" id="pixI" role="status"></p>');
let selesai=false;
const cek=()=>{const p=P[$('#pixP').value];if(!p){$('#pixI').textContent='';return}
 const total=sel.filter((_,i)=>p[i]==='1').length,isi=sel.filter((x,i)=>p[i]==='1'&&x.style.background).length;
 $('#pixI').textContent=isi<total?`${isi} dari ${total} kotak bertitik sudah diwarnai.`:'Polanya lengkap! ✨';if(isi===total&&!selesai)bunyi(523,659,784);selesai=isi===total};
$('#pixP').onchange=()=>{if($('#pixP').value==='Acak simetris')P['Acak simetris']=Array.from({length:8},()=>{const h=Array.from({length:4},()=>Math.random()<.5?'1':'0').join('');return h+[...h].reverse().join('')}).join('');const p=P[$('#pixP').value];selesai=false;sel.forEach((x,i)=>{x.style.background='';x.classList.toggle('pola',p[i]==='1')});cek()};
const warnai=x=>{if(x&&x.classList.contains('px')){x.style.background=pc;cek()}};
let tekan=false;pix.addEventListener('pointerdown',e=>{tekan=true;warnai(e.target)});addEventListener('pointerup',()=>{if(tekan){tekan=false;mark();save()}});
addEventListener('pointercancel',()=>tekan=false);
pix.addEventListener('pointermove',e=>{if(tekan)warnai(document.elementFromPoint(e.clientX,e.clientY))});
pix.addEventListener('click',cek);$('#pixClr').addEventListener('click',()=>{selesai=false;cek()});$('#pixRnd').addEventListener('click',cek);
})();

/* ===== Stress Relief dan Fun Corner ===== */
(()=>{
const suara=(sesudah)=>{const d=document.createElement('div');d.className='gbar2';d.innerHTML=tblSuara();d.onclick=e=>{const b=e.target.closest('button');if(b)gantiSuara(b)};sesudah.append(d)};
/* Bubble Pop: tiga ukuran dan waktu */
let n=30,mulai=0;const bubBox=$('#bub');
bubBox.insertAdjacentHTML('beforebegin','<div class="pilih" id="bubV"><button type="button" data-n="20">20</button><button type="button" data-n="30" aria-pressed="true">30</button><button type="button" data-n="42">42</button></div>');
const isi=()=>{mulai=0;bubBox.innerHTML='<button class="bub" aria-label="Gelembung"></button>'.repeat(n);$('#bubN').textContent='Dipecahkan: 0/'+n};
bubBox.onclick=e=>{const b=e.target.closest('.bub');if(!b||b.classList.contains('pop'))return;mulai=mulai||Date.now();b.classList.add('pop');bunyi(500+Math.random()*400);
 const k=bubBox.querySelectorAll('.pop').length;$('#bubN').textContent=k<n?`Dipecahkan: ${k}/${n}`:`Semua pecah dalam ${Math.round((Date.now()-mulai)/1000)} detik 🫧`;if(k===n){mark();save()}};
$('#bubNew').onclick=isi;$('#bubV').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;n=+b.dataset.n;$('#bubV').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));isi()};isi();suara(bubBox.parentElement);
/* Pilihan pola napas */
const POLA={'Santai 4-4-6':null,'Kotak 4-4-4-4':[['Tarik napas…',4,1.45],['Tahan…',4,1.45],['Hembuskan pelan…',4,1],['Tahan…',4,1]],'Tenang 5-5':[['Tarik napas…',5,1.45],['Hembuskan pelan…',5,1]],'Segitiga 4-4-4':[['Tarik napas…',4,1.45],['Tahan…',4,1.45],['Hembuskan pelan…',4,1]],'Lembut 4-6':[['Tarik napas…',4,1.45],['Hembuskan pelan…',6,1]]};
$('#bGo').insertAdjacentHTML('beforebegin',`<label class="mini">Pola napas <select id="bPola">${Object.keys(POLA).map(k=>`<option>${k}</option>`).join('')}</select></label>`);
$('#bPola').onchange=e=>{window.polaNapas=POLA[e.target.value];if(bon){bon=false;breathe(false)}};
/* Grounding: kemajuan */
const cek=$('#stress').querySelector('.chk input').closest('.card'),kotak=[...cek.querySelectorAll('.chk input')];
cek.insertAdjacentHTML('beforeend','<progress max="5" value="0" aria-label="Kemajuan grounding"></progress><p class="mini" role="status"></p><button type="button" class="btn ghost sm">Mulai lagi</button>');
const hitung=()=>{const k=kotak.filter(x=>x.checked).length;cek.querySelector('progress').value=k;cek.querySelector('[role=status]').textContent=k===5?'Sudah lengkap. Ambil waktu sebentar sebelum lanjut, ya.':''};
kotak.forEach(x=>x.addEventListener('change',hitung));cek.querySelector('button').onclick=()=>{kotak.forEach(x=>x.checked=false);hitung()};
$('#wrGo').addEventListener('click',()=>bunyi(520,660,880));
/* Kuis self-care: kemajuan */
const q0=quiz;quiz=()=>{q0();if(qi<QZ.length)$('#quiz').insertAdjacentHTML('afterbegin',`<progress max="${QZ.length}" value="${qi}" aria-label="Kemajuan"></progress>`)};quiz();
/* Tebak Emoji: kemajuan dan bintang */
const e0=emoji;emoji=()=>{e0();if(ei>=EG.length){const r=es/EG.length;$('#egQ').insertAdjacentHTML('afterbegin',bintang(r>=.9?3:r>=.7?2:r>=.5?1:0));bunyi(523,659,784)}
 else $('#egScore').insertAdjacentHTML('beforeend',` <progress max="${EG.length}" value="${ei}" aria-label="Kemajuan"></progress>`)};
$('#egOpt').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)bunyi(600)},true);emoji();
/* Pujian, kejutan, taman bunga */
['#cmpBtn','#surBtn'].forEach(id=>$(id).addEventListener('click',()=>{const r=$('#cmpRes');r.classList.remove('muncul');void r.offsetWidth;r.classList.add('muncul');bunyi(660,880)}));
$('#plant').addEventListener('click',()=>bunyi(523,784));
$('#clearG').onclick=()=>{if(S.garden.length&&confirm('Hapus semua bunga di taman ini?')){S.garden=[];save();garden()}};
suara($('#garden').parentElement);
})();

/* ===== Accordion: Pojok Kesehatan, Pojok Merawat Diri, Music Corner ===== */
(()=>{
let urut=0;
const buat=(judul,klik)=>{const id='akd'+(++urut),it=document.createElement('div');it.className='akd';
 it.innerHTML=`<button type="button" class="akd-h" id="${id}h" aria-expanded="false" aria-controls="${id}"><span class="akd-j"></span><span class="akd-i" aria-hidden="true">⌄</span></button><div class="akd-p" id="${id}" role="region" aria-labelledby="${id}h"><div><div class="akd-isi"></div></div></div>`;
 const h=it.firstChild,o={it,h,isi:it.querySelector('.akd-isi'),buka:v=>{it.classList.toggle('buka',v);h.setAttribute('aria-expanded',v)}};
 it.querySelector('.akd-j').textContent=judul;h.onclick=()=>klik(o);return o};
/* Daftar tab/chip menjadi judul accordion; isi asli dipindah ke bawah judulnya.
   satu=true: satu kotak isi dipakai bergantian. satu=false: isi disalin, boleh banyak terbuka. */
function dariTombol(tab,kotak,satu){const daftar=document.createElement('div');daftar.className='akd-list';tab.before(daftar);
 const item=[...tab.querySelectorAll('button')].map((b,n)=>{const a=buat(b.textContent.trim(),o=>{if(o.it.classList.contains('buka'))o.buka(false);else tab.querySelectorAll('button')[n].click()});daftar.append(a.it);return a});
 tab.addEventListener('click',e=>{const n=[...tab.querySelectorAll('button')].indexOf(e.target.closest('button'));if(n<0)return;
  setTimeout(()=>{if(satu){item.forEach(o=>o.buka(false));item[n].isi.append(kotak);kotak.hidden=false}else item[n].isi.innerHTML=kotak.innerHTML;item[n].buka(true)})},true);
 tab.hidden=true;kotak.hidden=true}
dariTombol($('#ideas'),$('#ideaRes'),false);
})();

/* ===== Pojok Kesehatan: tampilan asli, tujuh judul kelompok bisa dibuka-tutup ===== */
document.querySelectorAll('#hOld>h3, #hw>h3').forEach((h3,n)=>{
 const tab=h3.nextElementSibling,kotak=tab.nextElementSibling,grup=document.createElement('div'),panel=document.createElement('div'),isi=document.createElement('div'),b=document.createElement('button');
 grup.className='hk';panel.className='hk-p';panel.id='hk'+n;
 h3.before(grup);grup.append(h3,panel);panel.append(isi);isi.append(tab,kotak);
 b.type='button';b.className='hk-h';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',panel.id);
 b.innerHTML='<span></span><i aria-hidden="true">⌄</i>';b.firstChild.append(...h3.childNodes);h3.append(b);
 let t;const buka=v=>{clearTimeout(t);grup.classList.remove('penuh');grup.classList.toggle('buka',v);b.setAttribute('aria-expanded',v);if(v)t=setTimeout(()=>grup.classList.add('penuh'),400)};
 b.onclick=()=>buka(!grup.classList.contains('buka'));
 tab.addEventListener('click',()=>{if(!grup.classList.contains('buka'))buka(true)},true);
});

/* ===== Games: kosakata tambahan English ===== */
(()=>{const W={easy:'house=rumah,door=pintu,window=jendela,chair=kursi,table=meja,book=buku,pencil=pensil,bag=tas,shoe=sepatu,shirt=kemeja,hat=topi,bed=tempat tidur,spoon=sendok,fork=garpu,plate=piring,glass=gelas,rice=nasi,bread=roti,egg=telur,milk=susu,salt=garam,sugar=gula,fish=ikan,bird=burung,cow=sapi,goat=kambing,horse=kuda,duck=bebek,ant=semut,bee=lebah,snake=ular,frog=katak,rabbit=kelinci,mouse=tikus,moon=bulan,star=bintang,sky=langit,rain=hujan,wind=angin,fire=api,stone=batu,sand=pasir,tree=pohon,leaf=daun,flower=bunga,root=akar,river=sungai,sea=laut,mountain=gunung,island=pulau,head=kepala,hair=rambut,eye=mata,ear=telinga,nose=hidung,mouth=mulut,tooth=gigi,hand=tangan,finger=jari,foot=kaki,mother=ibu,father=ayah,child=anak,friend=teman,teacher=guru,eat=makan,drink=minum,sleep=tidur,run=berlari,walk=berjalan,read=membaca,write=menulis,sing=bernyanyi,swim=berenang,big=besar,small=kecil,hot=panas,cold=dingin,new=baru,old=tua',
normal:'market=pasar,library=perpustakaan,kitchen=dapur,bathroom=kamar mandi,ceiling=langit-langit,floor=lantai,wall=dinding,roof=atap,stairs=tangga,mirror=cermin,blanket=selimut,pillow=bantal,towel=handuk,soap=sabun,knife=pisau,bridge=jembatan,road=jalan,village=desa,city=kota,harbor=pelabuhan,airport=bandara,luggage=koper,map=peta,weather=cuaca,cloud=awan,thunder=guntur,lightning=kilat,rainbow=pelangi,forest=hutan,waterfall=air terjun,beach=pantai,field=ladang,farmer=petani,fisherman=nelayan,nurse=perawat,driver=sopir,tailor=penjahit,neighbor=tetangga,guest=tamu,shoulder=bahu,elbow=siku,knee=lutut,chin=dagu,forehead=dahi,throat=tenggorokan,borrow=meminjam,lend=meminjamkan,choose=memilih,forget=melupakan,remember=mengingat,arrive=tiba,leave=berangkat,carry=membawa,throw=melempar,catch=menangkap,wash=mencuci,sweep=menyapu,cook=memasak,paint=melukis,climb=memanjat,whisper=berbisik,shout=berteriak,laugh=tertawa,cry=menangis,hungry=lapar,thirsty=haus,tired=lelah,angry=marah,afraid=takut,shy=malu,brave=berani,lazy=malas,diligent=rajin,expensive=mahal,cheap=murah,heavy=berat,narrow=sempit',
hard:'achievement=pencapaian,advice=nasihat,appointment=janji temu,behavior=perilaku,benefit=manfaat,challenge=tantangan,choice=pilihan,community=masyarakat,courage=keberanian,custom=adat,danger=bahaya,decision=keputusan,development=perkembangan,effort=usaha,environment=lingkungan,evidence=bukti,experience=pengalaman,freedom=kebebasan,future=masa depan,government=pemerintah,growth=pertumbuhan,habit=kebiasaan,happiness=kebahagiaan,health=kesehatan,honesty=kejujuran,improvement=peningkatan,income=penghasilan,knowledge=pengetahuan,law=hukum,loss=kerugian,opinion=pendapat,opportunity=kesempatan,patience=kesabaran,peace=perdamaian,purpose=maksud,requirement=persyaratan,research=penelitian,responsibility=tanggung jawab,safety=keselamatan,solution=penyelesaian,strength=kekuatan,success=keberhasilan,trust=kepercayaan,value=nilai,weakness=kelemahan,wisdom=kebijaksanaan,achieve=meraih,avoid=menghindari,compare=membandingkan,complain=mengeluh,consider=mempertimbangkan,deliver=mengantarkan,describe=menggambarkan,encourage=menyemangati,explain=menjelaskan,forgive=memaafkan,gather=mengumpulkan,ignore=mengabaikan,increase=menambah,decrease=mengurangi,maintain=memelihara,persuade=membujuk,postpone=menunda,prevent=mencegah,refuse=menolak,suggest=menyarankan,ancient=kuno,annoying=menjengkelkan,available=tersedia,common=umum,rare=langka,confident=percaya diri,curious=penasaran,generous=dermawan,humble=rendah hati,reliable=dapat diandalkan,stubborn=keras kepala,thoughtful=penuh perhatian,urgent=mendesak,wealthy=kaya,accurate=tepat,ambitious=berambisi,flexible=luwes,obvious=jelas,temporary=sementara,permanent=tetap,fragile=rapuh,sincere=tulus,harvest=panen,drought=kekeringan,flood=banjir,earthquake=gempa bumi,agreement=kesepakatan,argument=perdebatan,attention=perhatian,balance=keseimbangan,belief=keyakinan,memory=ingatan,promise=janji,silence=keheningan,journey=perjalanan,shadow=bayangan,treasure=harta karun,victory=kemenangan'};
const ex=Object.values(EN.Vocabulary).flat().map(s=>{const[p,o]=s.split('|');return p+' '+o.split(';')[0]}).join(' ');
for(const lv in W){const a=W[lv].split(',').map(x=>x.split('='));a.forEach(([en,id],i)=>{if(new RegExp('\\b'+en+'\\b','i').test(ex))return;const j=i%2,opt=[0,1,3].map(k=>a[(i+k)%a.length][j?0:1]).join(';');
EN.Vocabulary[lv].push(`${j?`Apa bahasa Inggris “${id}”?`:`Apa arti “${en}”?`}|${opt}|${en} = ${id}.|${en}`)})}})();

/* ===== Games: tambahan Emoji Guessing ===== */
(()=>{const G=[
['easy','a','🐶Anjing,🐱Kucing,🐭Tikus,🐹Hamster,🐰Kelinci,🦊Rubah,🐻Beruang,🐼Panda,🐨Koala,🐯Harimau,🦁Singa,🐮Sapi,🐷Babi,🐸Katak,🐵Monyet,🐔Ayam,🐧Penguin,🐤Anak ayam,🦆Bebek,🦅Elang,🦉Burung hantu,🦇Kelelawar,🐺Serigala,🐴Kuda,🦄Unicorn,🐝Lebah,🐛Ulat,🦋Kupu-kupu,🐌Siput,🐞Kepik,🐜Semut,🦟Nyamuk,🦗Jangkrik,🕷️Laba-laba,🦂Kalajengking,🐢Kura-kura,🐍Ular,🦎Kadal,🐙Gurita,🦑Cumi-cumi,🦐Udang,🦀Kepiting,🐡Ikan buntal,🐬Lumba-lumba,🐳Paus,🦈Hiu,🐊Buaya,🦓Zebra,🦍Gorila,🐘Gajah,🦛Kuda nil,🦏Badak,🐪Unta,🦒Jerapah,🦘Kanguru,🐃Kerbau,🐑Domba,🐐Kambing,🦌Rusa,🦃Kalkun,🦚Merak,🦜Burung beo,🦢Angsa,🦩Flamingo,🦝Rakun,🦦Berang-berang,🦥Kungkang,🐿️Tupai,🦔Landak,🐉Naga,🦖T-Rex,🦭Anjing laut,🦞Lobster,🐚Cangkang kerang,🦧Orang utan,🪼Ubur-ubur,🫏Keledai'],
['easy','f','🍎Apel,🍐Pir,🍊Jeruk,🍋Lemon,🍌Pisang,🍉Semangka,🍇Anggur,🍓Stroberi,🫐Bluberi,🍈Melon,🍒Ceri,🍑Persik,🥭Mangga,🍍Nanas,🥥Kelapa,🥝Kiwi,🍅Tomat,🍆Terong,🥑Alpukat,🥦Brokoli,🥬Selada,🥒Mentimun,🌶️Cabai,🫑Paprika,🌽Jagung,🥕Wortel,🧄Bawang putih,🧅Bawang bombai,🥔Kentang,🥐Croissant,🍞Roti,🧀Keju,🥚Telur,🧈Mentega,🥞Panekuk,🧇Wafel,🍗Paha ayam,🌭Hot dog,🍔Hamburger,🍟Kentang goreng,🍕Piza,🥪Sandwich,🌮Taco,🥗Salad,🍿Berondong jagung,🧂Garam,🍙Onigiri,🍚Nasi putih,🍛Nasi kari,🍜Mi kuah,🍝Spageti,🍣Sushi,🥟Pangsit,🍦Es krim,🍩Donat,🍪Kue kering,🎂Kue ulang tahun,🧁Cupcake,🥧Pai,🍫Cokelat,🍬Permen,🍭Lolipop,🍮Puding,🥛Susu,☕Kopi,🧃Jus kotak,🧋Boba,🧊Es batu,🥜Kacang tanah,🍄Jamur'],
['normal','o','📱Ponsel,💻Laptop,⌨️Keyboard,🖨️Printer,📺Televisi,📻Radio,☎️Telepon,🔋Baterai,🔌Steker,💡Lampu bohlam,🔦Senter,🕯️Lilin,🧯Pemadam api,💳Kartu kredit,💎Permata,⚖️Timbangan,🧰Kotak perkakas,🔧Kunci inggris,🔨Palu,🪚Gergaji,⚙️Roda gigi,🧲Magnet,🪓Kapak,🛡️Perisai,🔭Teleskop,🔬Mikroskop,💊Pil,💉Jarum suntik,🩺Stetoskop,🩹Plester,🌡️Termometer,🧹Sapu,🧺Keranjang,🚽Kloset,🚿Pancuran,🛁Bak mandi,🧼Sabun,🪥Sikat gigi,🧽Spons,🪣Ember,🔑Kunci,🚪Pintu,🪑Kursi,🛋️Sofa,🛏️Tempat tidur,🧸Boneka beruang,🪞Cermin,🪟Jendela,🛒Troli belanja,🎁Kado,🎈Balon,✉️Amplop,📦Paket,✏️Pensil,🖊️Pulpen,🖌️Kuas,🖍️Krayon,📅Kalender,📌Paku payung,📎Klip kertas,📏Penggaris,✂️Gunting,🔒Gembok,👓Kacamata,👔Dasi,👕Kaus,👖Celana jin,🧣Syal,🧤Sarung tangan,🧥Mantel,🧦Kaus kaki,👗Gaun,👜Tas tangan,🎒Ransel,👟Sepatu olahraga,👠Sepatu hak tinggi,👑Mahkota,🎓Topi wisuda,💄Lipstik,💍Cincin,⌚Jam tangan,⏰Jam beker,⏳Jam pasir,🧭Kompas,🧵Benang,🎸Gitar,🎹Piano,🎺Terompet,🎻Biola,🥁Drum,🎷Saksofon,🎧Headphone'],
['normal','p','🚗Mobil,🚕Taksi,🚌Bus,🚑Ambulans,🚒Mobil pemadam,🚓Mobil polisi,🚚Truk,🚜Traktor,🏍️Sepeda motor,🚲Sepeda,🛴Skuter,🚄Kereta cepat,✈️Pesawat,🚁Helikopter,🚀Roket,🛸Piring terbang,⛵Perahu layar,🚢Kapal,🛶Kano,⚓Jangkar,🚦Lampu lalu lintas,🏠Rumah,🏫Sekolah,🏥Rumah sakit,🏦Bank,🏭Pabrik,🏰Kastel,🗽Patung Liberty,🕌Masjid,⛪Gereja,⛺Tenda,🎡Bianglala,⛲Air mancur,🏜️Gurun,🏝️Pulau,🌊Ombak,⭐Bintang,🌙Bulan sabit,☀️Matahari,☁️Awan,⚡Petir,⛄Manusia salju,💧Tetesan air,🌪️Puting beliung,🌍Bumi,☄️Komet,🌵Kaktus,🌴Pohon palem,🌲Pohon cemara,🌷Tulip,🌹Mawar,🌻Bunga matahari,🌸Bunga sakura,🍁Daun mapel,🍀Semanggi,🌾Padi'],
['hard','h','🪃Bumerang,🪁Layang-layang,🪀Yoyo,🎯Papan dart,🎱Biliar,🎳Boling,🏓Tenis meja,🏸Bulu tangkis,🥊Tinju,⛳Golf,🛷Kereta luncur,🏹Panahan,🤺Anggar,🧗Panjat tebing,🏄Selancar,🧘Meditasi,🎲Dadu,🏮Lampion,🎐Lonceng angin,🧿Jimat mata biru,🗿Patung moai,⛩️Gerbang torii,🧪Tabung reaksi,🧫Cawan petri,🧬DNA,🦠Mikroba,🧠Otak,🫁Paru-paru,🦴Tulang,🦽Kursi roda,🪤Perangkap tikus,🪝Kait,🪛Obeng,🧮Sempoa,🛎️Bel layanan,🧳Koper,🧷Peniti,🪢Simpul tali,🪵Batang kayu,🪺Sarang burung,🪸Terumbu karang,🫧Gelembung,🛟Pelampung,🪩Bola disko,🫙Stoples,🛝Perosotan,🪭Kipas lipat,🪈Seruling,🪇Marakas,🫚Jahe,🫛Kacang polong,👨‍🚀Astronaut,🕵️Detektif,💂Pengawal istana,🧙Penyihir,🧜Putri duyung,🧛Vampir,🧚Peri'],['easy','a','🐗Babi hutan,🦨Sigung,🦡Luak,🦕Brontosaurus,🦬Bison,🦣Mamut,🪲Kumbang,🪳Kecoak,🪰Lalat,🪱Cacing,🦪Tiram,🐩Anjing pudel,🫎Rusa besar,🐠Ikan tropis,🐦Burung'],['easy','f','🥯Bagel,🥖Baguette,🥓Daging asap,🌯Burrito,🍱Bento,🍘Kerupuk beras,🍤Udang goreng,🍡Dango,🥠Kue keberuntungan,🍧Es serut,🍯Madu,🍵Teh hijau,🌰Kastanye,🫘Kacang merah,🥮Kue bulan,🫓Roti pipih,🥨Pretzel,🥫Makanan kaleng,🍠Ubi bakar'],['normal','o','🖱️Mouse komputer,📷Kamera,🎤Mikrofon,💰Kantong uang,🪜Tangga lipat,⛏️Beliung,🔩Mur dan baut,🔪Pisau,🏺Guci,🔮Bola kristal,📿Tasbih,💈Tiang tukang cukur,🧻Tisu gulung,🪒Pisau cukur,🖼️Pigura,🎀Pita,🪄Tongkat sulap,📮Kotak pos,📝Memo,📁Map berkas,🕶️Kacamata hitam,🥽Kacamata pelindung,👘Kimono,👛Dompet koin,👞Sepatu pria,👢Sepatu bot,🎩Topi pesulap,🌂Payung lipat,🪡Jarum jahit,🧶Benang wol,🪕Banjo,🪗Akordeon'],['normal','p','🚂Lokomotif uap,🚇Kereta bawah tanah,⛽Pompa bensin,🗼Menara,🏨Hotel,🛕Kuil Hindu,🎠Komidi putar,🏖️Pantai,🏔️Gunung bersalju,❄️Kepingan salju,🔥Api'],['hard','h','🏒Hoki es,🥋Seragam bela diri,🎣Memancing,🤿Selam snorkel,🎿Ski,🥌Curling,🏇Balap kuda,🚣Mendayung,🤹Juggling,🧩Puzzle,♟️Pion catur,🃏Kartu joker,🪅Pinata,🎎Boneka Jepang,🎏Bendera ikan koi,🧧Amplop merah,🎋Pohon harapan,🎍Hiasan bambu,🪬Jimat tangan,🕋Kakbah,⚗️Alat suling,🫀Jantung,🦷Gigi,🩸Tetes darah,🩻Rontgen,🩼Kruk,🪔Pelita,🪧Papan protes,🛗Lift,🪠Penyedot kloset,🧴Botol losion,🪦Batu nisan,🪨Batu,🛞Ban,🪫Baterai lemah,🫗Menuang,🪮Sisir rambut,🪿Angsa liar,👩‍🍳Koki,👨‍🌾Petani,👮Polisi,🧑‍⚖️Hakim,🧑‍🏫Guru,🧟Zombie']];
const seen=new Set(Object.values(EM).flat().flatMap(s=>s.split('|').slice(0,2).map(x=>x.toLowerCase())));
for(const [lv,cat,t] of G)for(const item of t.split(',')){const [,em,a]=item.match(/^(.*?)([A-Z].*)$/u);if(seen.has(em)||seen.has(a.toLowerCase()))continue;seen.add(em).add(a.toLowerCase());EM[lv].push(`${em}|${a}|Emoji ini berarti: ${a}.|${cat}`)}})();

/* ===== Games: bank Tebak Kata ===== */
function tkWords(){return new Set([...Object.values(TK).flatMap(t=>t.split(';').map(x=>x.split(':')[0])),...Object.values(KAT).flat().flatMap(t=>t.split(' '))])}
function tkAnagram(v,w){const k=x=>[...x].sort().join('');return k(v)===k(w)&&tkWords().has(v)}
function tkBank(c,l,n){const m=new Map(),add=(w,h)=>m.has(w)||m.set(w,w+':'+h);for(const j of [0,1,2,3].sort((a,b)=>Math.abs(a-l)-Math.abs(b-l))){if(m.size>=n)break;if(c==='Campuran'&&TK[LVN[j]])TK[LVN[j]].split(';').forEach(x=>add(...x.split(':')));(c==='Campuran'?Object.keys(KAT):[c]).forEach(k=>(KAT[k][j]||'').split(' ').filter(Boolean).forEach(w=>add(w,CLUE[k])))}return[...m.values()]}
(()=>{const N={
Hewan:'gajah zebra monyet kucing anjing kambing domba kerbau angsa elang gagak nuri kakatua cendrawasih kasuari pinguin unta badak beruang serigala rubah landak tupai musang luwak trenggiling kukang orangutan gorila simpanse kanguru koala panda macan jaguar banteng anoa babirusa komodo biawak iguana kadal cicak tokek bunglon penyu paus hiu pari belut lele gurame nila tongkol tuna salmon cumi gurita udang kepiting lobster kerang siput cacing lebah tawon nyamuk lalat kecoak jangkrik belalang capung rayap kalajengking kelabang lipan ngengat kumbang ulat merak pelikan bangau flamingo jalak murai kenari perkutut rajawali kelelawar hamster marmut keledai jerapah platipus',
Makanan:'bakso rawon gudeg pecel lontong ketupat opor gulai sambal kerupuk perkedel bakwan risoles lumpia siomay batagor cireng cilok seblak pempek tekwan serabi klepon lemper nagasari lupis cendol dawet wingko bakpia dodol wajik geplak getuk tiwul papeda ketoprak karedok asinan rujak durian rambutan duku langsat salak nangka cempedak sirsak srikaya belimbing jambu manggis kedondong markisa kelengkeng leci anggur stroberi nanas jagung kentang wortel bayam kangkung terong buncis kacang kedelai cokelat biskuit puding sirup jahe kencur kunyit lengkuas serai kemiri ketumbar merica cengkeh',
Profesi:'hakim jaksa pengacara notaris akuntan insinyur montir penjahit pedagang kasir satpam tentara masinis nakhoda pramugari pramusaji barista bidan dosen peneliti wartawan penyiar fotografer desainer programmer animator ilustrator sutradara produser aktor aktris penyanyi komposer pematung pengrajin peternak pekebun penambang pelaut astronom astronaut geolog psikolog psikiater sekretaris bendahara manajer direktur karyawan buruh pelayan pustakawan arkeolog sejarawan penerjemah pemandu penyelam pendaki atlet pelatih wasit kurir pemahat penenun pembatik',
Alam:'langit bumi matahari komet meteor planet galaksi nebula asteroid kabut salju badai petir guntur kilat gerimis topan banjir longsor gempa tsunami kemarau lembah bukit tebing jurang pantai teluk selat samudra rawa muara delta gurun sabana stepa padang tundra karang lumpur tanah kerikil kristal mineral granit marmer lahar lava magma kawah gletser oasis belantara semak rumput lumut jamur bambu beringin cemara mangrove akar batang ranting daun bunga benih tunas kelopak angkasa cakrawala fajar senja gerhana khatulistiwa atmosfer',
Benda:'meja kursi lemari kasur bantal guling selimut seprai cermin jendela pintu tangga pagar atap lantai dinding lampu kipas kulkas televisi radio komputer laptop ponsel kamera kalkulator buku pensil pulpen penghapus penggaris gunting kertas amplop perangko koper ransel dompet payung sepatu sandal kemeja celana jaket selendang sarung topi helm kacamata arloji cincin kalung gelang anting piring mangkuk sendok garpu gelas cangkir teko panci wajan kompor blender setrika sapu ember gayung handuk sabun sisir palu paku gergaji obeng cangkul sabit kapak tali jarum benang gembok kunci lilin baterai kompas teropong timbangan termos keranjang',
Sifat:'sabar ramah rajin jujur berani lembut tulus santun hemat cerdas pandai tangguh mandiri disiplin bijaksana dermawan pemaaf bahagia gembira tenang damai syukur harapan impian semangat kenangan persahabatan kebersamaan ketulusan kejujuran kesabaran keberanian kedamaian kebahagiaan ketenangan kebijaksanaan kemandirian kepercayaan keberhasilan kesederhanaan kehangatan kelembutan ketekunan kepedulian kreativitas imajinasi inspirasi motivasi refleksi optimisme solidaritas toleransi integritas komitmen konsisten antusias perjuangan pengalaman pengetahuan pendidikan perjalanan pertumbuhan perubahan kesempatan tantangan pencapaian keseimbangan keikhlasan penghargaan kesopanan keramahan kecerdasan'};
CLUE.Benda='Nama benda';CLUE.Sifat='Sifat, perasaan, atau kata abstrak';const seen=tkWords();LVN.push('Ahli');
for(const c in N){KAT[c]=KAT[c]||['','',''];while(KAT[c].length<4)KAT[c].push('');
for(const w of N[c].toUpperCase().split(' ')){if(seen.has(w))continue;seen.add(w);const i=w.length<6?0:w.length<8?1:w.length<10?2:3;KAT[c][i]=(KAT[c][i]+' '+w).trim()}}
tkMenu()})();

/* ===== Games: ronde dan variasi Puzzle ===== */
function PN(){return P.size||10}
function pzOdd(l,k=3){let a,b;do[a,b]=shuf(['Hewan','Makanan','Profesi','Benda']);while([a,b].sort().join()==='Hewan,Makanan');const W=c=>shuf(tkBank(c,l,8).map(x=>x.split(':')[0])),g=W(a).slice(0,k),x=W(b)[0];return mc('Mana yang tidak sekelompok?',x,g,`${g.join(', ')} termasuk ${a.toLowerCase()}, sedangkan ${x} termasuk ${b.toLowerCase()}.`,'Cari kelompok yang sama pada tiga kata.')}
SEN.forEach((bank,l)=>{for(const s of 'Aku,Ibu,Ayah,Kakak,Adik,Nenek,Kakek,Kami,Mereka,Dia'.split(','))for(const p of 'membaca buku,menulis surat,minum teh hangat,makan buah segar,melipat baju,menggambar bunga,merapikan meja,menyanyikan lagu,merawat tanaman,mencuci piring'.split(','))for(const t of l?['di rumah','di teras','di kamar','di halaman','di ruang tamu','di rumah nenek']:[''])for(const w of l>1?['Pada pagi hari','Pada sore hari','Setiap akhir pekan','Setelah hujan reda']:[''])bank.push([w,w?s.replace(/^(Aku|Kami|Mereka|Dia)$/,m=>m.toLowerCase()):s,p,t].filter(Boolean).join(' '))});
const pics1=pics;pics=(th,l)=>{const m=new Map();for(let i=0;i<30&&m.size<PN();i++)pics1(th,l).forEach(x=>m.set(x.q+x.a,x));return[...m.values()].slice(0,PN())};
const logic1=logic;logic=(th,l)=>{const m=new Map(),add=x=>m.set(x.a+x.q,x);
if(th==='Yang tidak sekelompok'){logic1(th,l).forEach(add);while(m.size<PN())add(pzOdd(l))}
else if(th==='Hubungan benda')[l,(l+1)%3,(l+2)%3].forEach(j=>{for(let i=0;i<4&&m.size<PN();i++)logic1(th,j).forEach(add)});
else for(let i=0;i<30&&m.size<PN();i++)logic1(th,l).forEach(add);
return[...m.values()].slice(0,PN())};
PICS.push(...'🍎 🌵 🦋 🐘 🚀 🎸 👟 🌲 🐟 ⚓ 🍄 🎩 🦒 ☕ 🔔 🍌'.split(' '));
[['Mata:melihat = Telinga:?|mendengar|mencium|meraba','Ikan:air = Burung:?|udara|tanah|api','Sepatu:kaki = Topi:?|kepala|tangan|leher','Pensil:menulis = Gunting:?|memotong|mengelem|mengukur'],
['Petani:sawah = Nelayan:?|laut|pasar|kebun','Koki:dapur = Dokter:?|rumah sakit|bengkel|studio','Sapi:anak sapi = Kucing:?|anak kucing|kandang|ikan'],
['Buku:perpustakaan = Lukisan:?|galeri|apotek|stasiun','Hujan:banjir = Kemarau:?|kekeringan|pelangi|salju','Huruf:kata = Angka:?|bilangan|kalimat|paragraf']].forEach((a,l)=>ANA[l].push(...a));
[['Kaki:kaus kaki = Tangan:?|sarung tangan|topi|syal'],['Gula:manis = Garam:?|asin|pahit|asam'],['Penulis:novel = Komposer:?|lagu|patung|lukisan','Penggaris:panjang = Arloji:?|waktu|berat|suara']].forEach((a,l)=>ANA[l].push(...a));

/* ===== Games: ronde Fun Corner dan Daily ===== */
const EG0=EG.map(g=>g[0]+'|'+g[1]);
function egNew(){const l=$('#egLv').value,n=+$('#egN').value,m=new Map();($('#egP')&&$('#egP').value==='gab'?(l==='expert'?[...FC.normal,...FC.hard]:[...FC[l],...(l==='easy'?EG0:[])]):(l==='expert'?[...EM.normal,...EM.hard]:EM[l])).forEach(t=>{const x=t.split('|');m.set(x[0],x)});const all=[...m.values()];
EG.splice(0,EG.length,...shuf(all).slice(0,n).map(x=>[x[0],x[1],[x[1],...[...new Set(shuf(all).sort((a,b)=>(b[3]===x[3])-(a[3]===x[3])).map(y=>y[1]))].filter(a=>a!==x[1]).slice(0,l==='expert'?5:3)]]));ei=0;es=0;emoji()}
$('#egScore').insertAdjacentHTML('beforebegin',`<label>Tingkat<select id="egLv"><option value="easy">Easy</option><option value="normal">Normal</option><option value="hard">Hard</option><option value="expert">Expert (6 pilihan)</option></select></label><label>Jumlah soal<select id="egN"><option>10</option><option>15</option><option>20</option><option>25</option></select></label>`);
$('#egLv').onchange=$('#egN').onchange=egNew;egNew();
let dyLv='normal',dyN=10;const DYL=['easy','normal','hard','expert'];
daily=()=>{let seed=+today().replace(/-/g,'')+DYL.indexOf(dyLv)*97;const r=(a,b)=>{seed=(seed*16807)%2147483647;return a+seed%(b-a+1)},m=new Map();
while(m.size<dyN){const a=r(6,30),b=r(2,9),c=r(2,9),d=r(2,9),t=m.size%3,k=DYL.indexOf(dyLv);const[q,v]=[
[[`${a} + ${b}`,a+b],[`${a+b} − ${b}`,a],[`${b} × ${c}`,b*c]],
[[`${a} + ${b} × ${c}`,a+b*c],[`${a} × ${b} − ${c}`,a*b-c],[`${b*c} ÷ ${b} + ${a}`,c+a]],
[[`${a} × ${b} + ${c} × ${d}`,a*b+c*d],[`(${a} + ${b}) × ${c}`,(a+b)*c],[`${b*c*d} ÷ ${b} − ${a}`,c*d-a]],
[[`(${a} + ${b}) × ${c} − ${d} × ${b}`,(a+b)*c-d*b],[`${a}² − ${b} × ${c}`,a*a-b*c],[`(${a*c} ÷ ${c} + ${d}) × ${b}`,(a+d)*b]]][k][t];
if(v>=0)m.set(q,[q,v,`${q} = ${v}. Kerjakan kurung dan pangkat dulu, lalu kali dan bagi, baru tambah dan kurang.`])}
dy={i:0,ok:0,q:[...m.values()]};dask()};
const dask1=dask;dask=msg=>{dask1(msg);if(dy.i===0||!dy.q[dy.i])$('#dailyb').insertAdjacentHTML('afterbegin',`<label>Tingkat<select id="dyLv">${DYL.map(x=>`<option value="${x}" ${x===dyLv?'selected':''}>${x[0].toUpperCase()+x.slice(1)}</option>`).join('')}</select></label><label>Jumlah soal<select id="dyN">${[10,15,20,25].map(n=>`<option ${n===dyN?'selected':''}>${n}</option>`).join('')}</select></label>`)};
$('#dailyb').addEventListener('change',e=>{if(e.target.id==='dyLv')dyLv=e.target.value;else if(e.target.id==='dyN')dyN=+e.target.value;else return;daily()});
daily();

/* ===== Games: durasi Heart Catcher, pola acak, misi gelembung ===== */
(()=>{$('#hcV').insertAdjacentHTML('afterend','<label class="mini">Durasi <select id="hcD"><option value="20">20 detik</option><option value="30">30 detik</option><option value="45">45 detik</option><option value="60">60 detik</option></select></label>');
const P=$('#pixP');P.insertAdjacentHTML('afterend',' <button type="button" class="btn ghost sm">🎲 Pola baru</button>');P.nextElementSibling.onclick=()=>{P.value='Acak simetris';P.onchange()};
const box=$('#bub'),W=[['merah muda','#f78fb3'],['biru','#7ec8e3'],['kuning','#ffd166'],['ungu','#b39ddb']];let misi=0;
box.insertAdjacentHTML('beforebegin','<button type="button" class="btn ghost sm">🎯 Misi warna</button>');
box.previousElementSibling.onclick=()=>{const n=box.children.length||30,pos=R(0,n-1);misi=R(0,3);box.innerHTML=Array.from({length:n},(_,j)=>{const i=j===pos?misi:R(0,3);return`<button class="bub" data-w="${i}" style="background:${W[i][1]}" aria-label="Gelembung ${W[i][0]}"></button>`}).join('');$('#bubN').textContent=`Misi: pecahkan semua yang ${W[misi][0]}.`};
const lama=box.onclick;box.onclick=e=>{const b=e.target.closest('.bub[data-w]');if(!b)return lama(e);if(b.classList.contains('pop'))return;if(+b.dataset.w!==misi){$('#bubN').textContent=`Cari yang ${W[misi][0]} saja.`;return}b.classList.add('pop');b.style.opacity=.25;bunyi(600);const k=box.querySelectorAll(`[data-w="${misi}"]:not(.pop)`).length;$('#bubN').textContent=k?`Warna ${W[misi][0]}: sisa ${k}`:'Misi selesai! 🫧';if(!k){mark();save()}}})();

/* ===== Games: tingkat Expert (ketik jawaban) dan Daily English ===== */
const pola=a=>a.replace(/[^ -]/g,(c,i)=>i?'•':c);
function emX(){return[...EM.normal,...EM.hard].map(t=>t.split('|')).filter(x=>x[3]).map(x=>({q:`${x[0]}<br><small>Ketik jawabannya: ${pola(x[1])}</small>`,a:x[1],in:1,e:x[2]}))}
{const v=enCats.Vocabulary,lama=v.pool;v.lv=[...L3,'expert'];v.pool=lv=>lv!=='expert'?lama(lv):['normal','hard'].flatMap(l=>lama(l)).flatMap(x=>{const m=x.q.match(/^Apa arti “([A-Za-z]+)”\?$/);if(!m)return[];const en=m[1].toLowerCase(),id=x.a.toLowerCase();return[{q:`Ketik bahasa Inggris dari “${id}”<br><small>${pola(en)}</small>`,a:en,in:1,e:`${en} = ${id}.`,w:en}]});
const d=enCats['Daily English Challenge'];d.d='10–25 kata hari ini, bonus +20';d.pool=()=>L3.flatMap(l=>EN.Vocabulary[l]).map((t,i)=>[t,Math.imul((i+1)^(dayNo*7919),2654435761)>>>0]).sort((a,b)=>a[1]-b[1]).slice(0,25).map(([t])=>{const[p,o,e,w]=t.split('|'),op=o.split(';');return{q:p,o:shuf(op),a:op[0],e,w}})}

/* ===== Games: Expert untuk English lain dan Puzzle kuis ===== */
for(const n of ['Grammar','Sentence','Spelling','Riddles']){const v=enCats[n],lama=v.pool;v.lv=[...L3,'expert'];v.pool=lv=>lv!=='expert'?lama(lv):['normal','hard'].flatMap(l=>lama(l)).flatMap(x=>{const salah=shuf(x.o.filter(o=>o!==x.a))[0],a=x.a.replace(/\.$/,'');let p=x.q;
if(a.includes(',')||((n==='Grammar'||n==='Riddles')&&a.includes(' '))||(n==='Grammar'&&!p.includes('___')))return[];
if((n==='Sentence'||n==='Spelling')&&!/^Pilih (kalimat|ejaan) yang benar/.test(x.q))return[];const art=(x.q.match(/\(arti:.*\)/)||[''])[0];if(/look(ing)? forward/i.test(a))return[];
if(n==='Spelling')p=`Tulis ejaan yang benar untuk “${salah}” ${art}`;if(n==='Sentence')p=`Perbaiki kalimat ini ${art}:<br>${salah}`;
return[{q:`${p}<br><small>${pola(a)}</small>`,a,in:1,e:x.e,w:x.w}]})}
['word','pic','log'].forEach(k=>PLV[k]=[...PLV[k].slice(0,3),'Expert']);
{const w3=words;words=(th,l)=>w3(th,l);const g3=logic;logic=(th,l)=>g3(th,l===3&&th!=='Urutan tinggi'?2:l)}

/* ===== Games: ganti emoji yang terlalu baru untuk HP lama ===== */
(()=>{const baru=[...'🪼🫏🫎🪿🪭🪮🪈🪇🫚🫛🫘🫗🫙🛝🛞🛟🪬🩻🩼🫧🪩🪫🪺🪸'];let n=0;
for(const k in EM)EM[k]=EM[k].filter(t=>{const ok=!baru.some(e=>t.split('|')[0].includes(e));if(!ok)n++;return ok});window.emojiDiganti=n;
const seen=new Set(Object.values(EM).flat().flatMap(s=>s.split('|').slice(0,2).map(x=>x.toLowerCase())));
for(const [lv,cat,t] of [['normal','o','🎨Palet cat,🎮Stik game,💾Disket,📀Cakram DVD,📼Kaset video,🎥Kamera film,🎙️Mikrofon studio,📠Mesin faks,🔍Kaca pembesar,📡Antena parabola,🗑️Tempat sampah,🧾Struk belanja,📰Koran,🔖Pembatas buku,🏷️Label harga,📊Grafik batang,📋Papan klip,🗝️Kunci kuno,⛓️Rantai,🧱Batu bata'],['normal','p','🎪Tenda sirkus,🎢Roller coaster,🏟️Stadion,🏗️Derek proyek,🚧Pagar proyek,🛑Rambu berhenti,⛱️Payung pantai,🚠Kereta gantung,🛺Bajaj,⛴️Kapal feri,🚤Perahu motor,🛰️Satelit'],['hard','h','🎭Topeng teater,🎬Papan klaket,🪂Parasut,🏆Piala,🏅Medali,⚽Sepak bola,🏀Bola basket,🏐Bola voli,⚾Bisbol,🎾Tenis,🏏Kriket,⛸️Sepatu es,🛹Papan seluncur,🧨Petasan']])
for(const item of t.split(',')){const [,em,a]=item.match(/^(.*?)([A-Z].*)$/u);if(seen.has(em)||seen.has(a.toLowerCase()))continue;seen.add(em).add(a.toLowerCase());EM[lv].push(`${em}|${a}|Emoji ini berarti: ${a}.|${cat}`)}
egNew()})();

/* ===== Games: bank gabungan emoji khusus Fun Corner ===== */
const FC={};
(()=>{const T={
easy:'🏠🤒Rumah sakit,🏠🍽️Rumah makan,🔥🚃Kereta api,🥚🍳Telur dadar,🥚♨️Telur rebus,🍚🍳Nasi goreng,🍜🍳Mi goreng,🐔🍳Ayam goreng,🍌🍳Pisang goreng,🍌🔥Pisang bakar,🌽🔥Jagung bakar,🐟🔥Ikan bakar,🧊🍵Es teh,🧊🥥Es kelapa,🧊🍊Es jeruk,☕🥛Kopi susu,🍫🥛Susu cokelat,🥜🧈Selai kacang,🎂🧀Kue keju,🌊🐎Kuda laut,⭐🌊Bintang laut,🐟✈️Ikan terbang,🐻❄️Beruang kutub,👕🧼Sabun cuci,🛁🧼Sabun mandi,☂️🌧️Musim hujan,☀️🏜️Musim kemarau,⚽🏟️Lapangan bola,✏️📦Kotak pensil,🌙💡Lampu tidur,🚦🔴Lampu merah,🛏️🚪Kamar tidur,🚿🚪Kamar mandi,🪑📚Meja belajar,🍽️🪑Meja makan,👟⚽Sepatu bola,🎒🏫Tas sekolah,👔🏫Seragam sekolah,💍💒Cincin kawin,🎂🎉Pesta ulang tahun,🔑🏠Kunci rumah,🚗🔑Kunci mobil,🐄🥛Susu sapi,🐐🥛Susu kambing,🥥🌳Pohon kelapa,🕷️🕸️Sarang laba-laba,💧⛰️Air terjun,💧🔥Air panas,💧🥥Air kelapa,👁️💧Air mata,🐸🏊Gaya katak,🦋🏊Gaya kupu-kupu,🔥🏔️Gunung api,❄️🏔️Gunung es,👕🗄️Lemari baju,📚🗄️Rak buku,✍️📘Buku tulis,🎨📘Buku gambar,🍳📖Buku resep,🔒📔Buku harian',
normal:'🎤🏠Karaoke,🍿🎬Nonton bioskop,🛒📅Belanja bulanan,🏃🌅Lari pagi,🚶🌆Jalan sore,😴☀️Tidur siang,🍽️🌙Makan malam,📚🌙Belajar malam,⛺🔥Api unggun,🚴⛰️Sepeda gunung,🌧️⚡Hujan petir,🌧️🧊Hujan es,🌠🙏Bintang jatuh,🌑🌙Gerhana bulan,🌑☀️Gerhana matahari,🌍🥵Pemanasan global,🌳🪓Penebangan pohon,🌱🚿Menyiram tanaman,🧺👕Mencuci baju,🍽️🧽Cuci piring,🧹🏠Bersih-bersih rumah,✂️💇Potong rambut,💅🎨Cat kuku,💊⏰Minum obat,🦷🩺Dokter gigi,🐾🩺Dokter hewan,📞🆘Panggilan darurat,🔇📱Mode senyap,📶❌Tidak ada sinyal,💻🦠Virus komputer,🚗🚕🚌Jalan macet,🎓📜Ijazah,🏆🥇Juara satu,🤝💼Kerja sama,👨‍👩‍👧Keluarga,💌❤️Surat cinta,💔😢Patah hati',
hard:'🍊🤲Buah tangan,🍎❤️Buah hati,🐐⚫Kambing hitam,🪶✋Ringan tangan,📏✋Panjang tangan,🪨🧠Kepala batu,❄️🧠Kepala dingin,🪨❤️Keras hati,🐊😢Air mata buaya,🐊🛣️Buaya darat,🌶️👄Mulut pedas,🍯👄Mulut manis,🌾🙇Ilmu padi,🐸🥥Katak dalam tempurung,🦴🔙Tulang punggung,👁️💰Mata duitan,✋➡️Tangan kanan,🍯🌙Bulan madu,🔵🩸Darah biru,🤫🥇Diam itu emas,🎣🌫️Memancing di air keruh,🤿🥤Sambil menyelam minum air,🐘👁️Gajah di pelupuk mata,🥜🤔🐚Kacang lupa kulit,🐶⚔️🐱Seperti kucing dan anjing,⏳💰Waktu adalah uang,🍬🐜Ada gula ada semut,⛰️🤏Sedikit demi sedikit'};
const seen=new Set(Object.values(EM).flat().map(t=>t.split('|')[1].toLowerCase()));
for(const lv in T)FC[lv]=T[lv].split(',').map(t=>t.match(/^(.*?)([A-Z].*)$/u)).filter(m=>{const a=m[2].toLowerCase(),ok=!seen.has(a);seen.add(a);return ok}).map(m=>`${m[1]}|${m[2]}`);
$('#egLv').closest('label').insertAdjacentHTML('beforebegin','<label>Paket soal<select id="egP"><option value="gab">Gabungan</option><option value="satu">Satu emoji</option></select></label>');
$('#egP').onchange=egNew;egNew()})();
(()=>{const T={
easy:'🦆🥚🧂Telur asin,🍞🍫Roti cokelat,🍞🧀Roti keju,🍞🔥Roti bakar,🍜🐔Mi ayam,🍲🐔Sup ayam,🍚🥣Bubur nasi,🍎🥤Jus apel,🥑🥤Jus alpukat,🥭🥤Jus mangga,🍓🥤Jus stroberi,🥕🥤Jus wortel,🍦🍓Es krim stroberi,🍦🍫Es krim cokelat,🍌🍫Pisang cokelat,🧂🐟Ikan asin,🦐🔥Udang bakar,🍅🌶️Sambal tomat,🥜🥣Bumbu kacang,📚🏠Perpustakaan,💊🏠Apotek,✉️🏢Kantor pos,👮🏢Kantor polisi,🐟🏪Pasar ikan,🌸🏪Toko bunga,📚🏪Toko buku,👟🏪Toko sepatu,🧸🏪Toko mainan,🍞🏪Toko roti,🐘🌳Kebun binatang,🌸🌳Taman bunga,🍵🌳Kebun teh,🍓🌳Kebun stroberi,🐟💧Kolam ikan,🏊💧Kolam renang,🚌🛑Halte bus,🚂🏢Stasiun kereta,🚗🅿️Tempat parkir,🚪🔔Bel pintu,🪟🧵Tirai jendela,🕶️🏊Kacamata renang,🩳🏊Celana renang,👕⚽Baju bola,👞🧽Semir sepatu,🦷🧴Pasta gigi,🧴☀️Tabir surya,🎒⛰️Tas gunung,👢🌧️Sepatu hujan,🥊🧤Sarung tinju,👒🏖️Topi pantai,⛑️🏗️Helm proyek,⛑️🏍️Helm motor,🍼👶Botol susu,👶👕Baju bayi,🐘🌊Gajah laut,🦁🌊Singa laut,🐝👑Ratu lebah,🐜👑Ratu semut,🐓🌅Ayam berkokok,🐕👮Anjing polisi,⛰️⬇️Tanah longsor,🌲🌧️Hutan hujan,🍂💨Daun gugur',
normal:'📷💍Foto pernikahan,👰🤵Pengantin,💃🕺Pesta dansa,🖐️🎸Main gitar,🖐️🎹Main piano,🪡👗Menjahit baju,🎮🕹️Main gim,♟️🧠Main catur,🪁🏃Main layang-layang,🏊🌊Berenang di laut,🧗⛰️Mendaki gunung,🏕️🌲Berkemah di hutan,📸🌄Fotografi alam,🚗🛣️🏡Mudik,🎆🌃Malam tahun baru,🔔🏫Jam masuk sekolah,💻🏠Kerja dari rumah,💻👥Rapat daring,🔌📱Mengisi daya,🛍️💸Belanja boros,🏧💵Tarik tunai,💳🛒Bayar nontunai,📦🛵Kurir paket,🍕🛵Pesan antar,🛵🧍Ojek,🚕📱Taksi daring,👨‍🌾🌾Panen padi,🧁🔥Memanggang kue,🥗💪Pola makan sehat,🏋️💪Angkat beban,🧘🌅Yoga pagi,🤒🌡️Sakit demam,🤧💊Sakit flu,🦷😖Sakit gigi,🤕💊Sakit kepala,🤢🚽Sakit perut',
hard:'🐔👣Cakar ayam,🦅👁️Mata elang,🐑⚔️🐑Adu domba,🐟👁️Mata ikan,👄📢Besar mulut,❤️🔝Tinggi hati,❤️⬇️Rendah hati,❤️🥇Hati emas,🧠💧Otak encer,😐🧱Muka tembok,🦵⬆️Angkat kaki,✋⬆️Angkat tangan,📕🐛Kutu buku,🐛🦘Kutu loncat,🌊➡️Ikut arus,🏠🪜Rumah tangga,🩸🥩Darah daging,🤏🍚Sesuap nasi,💸🤫Uang tutup mulut,🔑🏆Kunci sukses,🌸🏘️Bunga desa,📰💨Kabar angin,🐦🗞️Kabar burung,🚦🟢Lampu hijau,🐴⚫Kuda hitam,🐀👔Tikus berdasi,👦🥇Anak emas,👶🧅Anak bawang,🧂🩹Garam di atas luka'};
const semua=[...Object.values(EM),...Object.values(FC)].flat(),adaA=new Set(semua.map(t=>t.split('|')[1].toLowerCase())),adaE=new Set(semua.map(t=>t.split('|')[0]));
for(const lv in T)for(const item of T[lv].split(',')){const[,e,a]=item.match(/^(.*?)([A-Z].*)$/u);if(adaA.has(a.toLowerCase())||adaE.has(e))continue;adaA.add(a.toLowerCase());adaE.add(e);FC[lv].push(`${e}|${a}`)}
egNew()})();

/* ===== Games: kombo, XP, level, lencana ===== */
var kombo=0;
function lencana(){return[['a','🌱','Langkah awal',s=>s.benar>=1],['b','🔥','Kombo 5',s=>s.best>=5],['c','⚡','Kombo 10',s=>s.best>=10],['d','👑','Kombo 20',s=>s.best>=20],['e','📚','50 benar',s=>s.benar>=50],['f','🏆','250 benar',s=>s.benar>=250],['g','💎','1000 benar',s=>s.benar>=1000],['h','🚀','Level 10',s=>s.xp>=1800]]}
function dataSeru(){return S.seru||(S.seru={xp:0,benar:0,best:0,l:[]})}
function melayang(t){let w=document.getElementById('seruW');if(!w){w=document.createElement('div');w.id='seruW';w.setAttribute('aria-live','polite');document.body.append(w)}const p=document.createElement('p');p.textContent=t;w.append(p);while(w.children.length>2)w.firstChild.remove();setTimeout(()=>p.remove(),1500)}
function hujan(){const d=document.createElement('div');d.className='seru-hujan';for(let i=0;i<30;i++){const e=document.createElement('span');e.textContent=pick(['🎉','✨','💗','⭐','🌸']);e.style.cssText=`left:${R(0,94)}%;animation-delay:${R(0,400)}ms;font-size:${R(16,30)}px`;d.append(e)}document.body.append(d);setTimeout(()=>d.remove(),2200)}
function seru(ok){catatGame(ok);const s=dataSeru();if(!ok){if(kombo>=3)melayang('Kombo putus, ayo lagi! 💪');kombo=0;if(navigator.vibrate)navigator.vibrate(60);return}
kombo++;s.benar++;s.best=Math.max(s.best,kombo);const dapat=10+Math.min(kombo-1,5)*2,lv=Math.floor(s.xp/200);s.xp+=dapat;let pesta=kombo%5===0;
melayang(`+${dapat} XP${kombo>1?` · Kombo x${kombo} 🔥`:''}`);
if(Math.floor(s.xp/200)>lv){melayang(`Naik ke Level ${lv+2}! 🎉`);pesta=true}
for(const[id,e,n,syarat]of lencana())if(!s.l.includes(id)&&syarat(s)){s.l.push(id);melayang(`Lencana baru: ${e} ${n}`);pesta=true}
if(pesta){hujan();bunyi(523,659,784)}save()}
function papanHTML(){setTimeout(hiasKartu);const s=S.seru||{xp:0,benar:0,best:0,l:[]};return`<div class="seru-papan"><b>⭐ Level ${Math.floor(s.xp/200)+1}</b> · ${s.xp%200}/200 XP<progress max="200" value="${s.xp%200}"></progress><small>Jawaban benar: ${s.benar} · Kombo terbaik: ${s.best}</small><div class="seru-lencana">${lencana().map(([id,e,n])=>`<span class="${s.l.includes(id)?'':'kunci'}">${e}<i>${n}</i></span>`).join('')}</div></div>`}

/* ===== Games: Virtual Garden — kebun realistis ===== */
(()=>{const gd=document.getElementById('gd');if(!gd||!document.createElement('canvas').getContext('2d'))return;
// nama, harga benih, harga jual, detik tumbuh, syarat panen, warna hasil
const T={wortel:['Wortel',5,12,40,0,'#f57c1f'],tomat:['Tomat',10,24,60,0,'#e53935'],jagung:['Jagung',14,34,80,2,'#fdd835'],cabai:['Cabai',18,45,90,4,'#d50000'],stroberi:['Stroberi',24,62,100,7,'#ff1744'],padi:['Padi',28,75,120,10,'#d9a521'],terong:['Terong',32,88,130,14,'#6a1b9a'],matahari:['Bunga matahari',40,115,150,20,'#ffc107']};
const F=S.farm||(S.farm={koin:50,panen:0,t:Date.now(),pl:Array.from({length:9},()=>({b:0,k:null,g:0,a:0,f:0,h:0}))});
gd.insertAdjacentHTML('beforebegin',`<div id="farm"><p class="farm-hud">🪙 <b id="fK"></b> koin · 🧺 <b id="fP"></b> panen</p><canvas id="fCv" role="img" aria-label="Lahan kebun"></canvas><p id="fI" aria-live="polite">Pilih alat, lalu ketuk petak tanah. Mulai dengan Cangkul.</p><div class="farm-alat">${[['cangkul','⛏️ Cangkul'],['tanam','🌱 Tanam'],['siram','💧 Siram'],['pupuk','🧪 Pupuk (5)'],['hama','🐛 Basmi hama'],['panen','🧺 Panen']].map(([a,n])=>`<button type="button" data-a="${a}">${n}</button>`).join('')}</div><div class="farm-benih"></div></div><details class="farm-lama"><summary>Taman bunga versi lama</summary></details>`);
const box=document.getElementById('farm');box.nextElementSibling.append(gd);
const cv=document.getElementById('fCv'),c=cv.getContext('2d'),W=360,H=420;cv.width=W*2;cv.height=H*2;c.scale(2,2);
let alat='cangkul',benih='wortel',bintik=[],hujanS=0,n=0;
const acak=i=>{const x=Math.sin(i*99.7)*43758.5;return x-Math.floor(x)};
const pos=i=>{const r=i/3|0,s=[.82,.92,1.02][r];return[180+(i%3-1)*114*s,[195,272,362][r],s]};
const info=t=>document.getElementById('fI').textContent=t;
function hud(){document.getElementById('fK').textContent=F.koin;document.getElementById('fP').textContent=F.panen;
box.querySelector('.farm-benih').innerHTML=Object.entries(T).map(([k,v])=>`<button type="button" data-k="${k}" class="${k===benih?'on':''}" ${F.panen<v[4]?'disabled':''}>${F.panen<v[4]?`🔒 ${v[0]}<small>${v[4]} panen</small>`:`${v[0]}<small>${v[1]} → ${v[2]} koin</small>`}</button>`).join('');
box.querySelectorAll('[data-a]').forEach(b=>b.classList.toggle('on',b.dataset.a===alat))}
function maju(){const now=Date.now(),dt=(now-F.t)/1000;for(const p of F.pl)if(p.k&&!p.h&&p.g<1){const basah=Math.max(0,Math.min((p.a-F.t)/1000,dt));p.g=Math.min(1,p.g+basah*(p.f?1.5:1)/T[p.k][3])}F.t=now}
const percik=(x,y,warna,jml,atas)=>{for(let i=0;i<jml;i++)bintik.push({x:x+R(-22,22),y:y-(atas?R(40,60):R(0,8)),vx:R(-15,15)/10,vy:atas?R(5,20)/10:-R(15,40)/10,u:40,w:warna})};
function aksi(i){maju();const p=F.pl[i],[x,y]=pos(i),v=p.k&&T[p.k];
if(alat==='cangkul'){if(p.k||p.b)return info(p.k?'Petak ini sedang ditanami.':'Tanah sudah gembur. Saatnya menanam.');p.b=1;percik(x,y,'#6d4326',18);bunyi(180,140);info('Tanah gembur. Pilih benih, lalu Tanam.')}
else if(alat==='tanam'){const s=T[benih];if(!p.b||p.k)return info(p.k?'Sudah ada tanaman.':'Cangkul dulu tanahnya.');if(F.koin<s[1])return info('Koin belum cukup untuk '+s[0]+'.');F.koin-=s[1];p.k=benih;p.g=0;percik(x,y,'#e8d39a',10,1);bunyi(440,520);info(s[0]+' ditanam. Siram supaya tumbuh.')}
else if(alat==='siram'){if(!p.b)return info('Cangkul dulu tanahnya.');p.a=Date.now()+45000;percik(x,y,'#4fc3f7',26,1);bunyi(600,500);info('Tanah basah selama 45 detik.')}
else if(alat==='pupuk'){if(!p.k||p.f)return info(p.f?'Sudah dipupuk.':'Belum ada tanaman.');if(F.koin<5)return info('Koin belum cukup.');F.koin-=5;p.f=1;percik(x,y,'#8bc34a',14,1);info('Dipupuk: tumbuh 1,5 kali lebih cepat.')}
else if(alat==='hama'){if(!p.h)return info('Tidak ada hama di sini.');p.h=0;percik(x,y-20,'#9ccc65',12);bunyi(500,700);info('Hama bersih.')}
else{if(!v||p.g<1)return info(v?`${v[0]} baru ${Math.floor(p.g*100)}%${p.h?', ada hama':p.a<Date.now()?', tanah kering':''}.`:'Belum ada yang bisa dipanen.');
const lama=F.panen;F.koin+=v[2];F.panen++;percik(x,y-30,v[5],24);Object.assign(p,{b:0,k:null,g:0,a:0,f:0,h:0});bunyi(660,880,1047);melayang(`🧺 ${v[0]} dipanen! +${v[2]} koin`);
for(const s of Object.values(T))if(s[4]>lama&&s[4]<=F.panen){melayang('🌱 Benih baru: '+s[0]);hujan()}info('Panen berhasil. Cangkul lagi untuk musim berikutnya.')}
if(F.koin<5&&F.pl.every(q=>!q.k)){F.koin=15;info('Kamu dapat bantuan 15 koin untuk benih.')}save();hud()}
const oval=(x,y,rx,ry,w,rot=0)=>{c.fillStyle=w;c.beginPath();c.ellipse(x,y,rx,ry,rot,0,7);c.fill()};
const garis=(x1,y1,qx,qy,x2,y2,w,t)=>{c.strokeStyle=w;c.lineWidth=t;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo(qx,qy,x2,y2);c.stroke()};
const daun=(x,y,a,l,w='#43a047')=>{c.save();c.translate(x,y);c.rotate(a);oval(l/2,0,l/2,l/4.5,w);garis(0,0,l/2,-1,l*.9,0,'#2e7d32',.8);c.restore()};
function tanaman(p,t,i){const g=p.g,m=p.k,w=T[m][5];
if(g<.1){oval(-6,0,3,2,'#e8d39a');oval(5,2,3,2,'#e8d39a');return}
if(m==='padi'){for(let j=-6;j<=6;j++){const h=(48+acak(j+i)*14)*g,tx=j*5;garis(j*3,4,j*3,-h,tx,-h+6,g>.85?'#c0a030':'#558b2f',2);if(g>.7)for(let k=0;k<5;k++)oval(tx+(j<0?-k:k),-h+6+k*3,2,3,g>.9?w:'#aed581')}return}
if(m==='wortel'){for(let j=-3;j<=3;j++){const h=(40-Math.abs(j)*4)*g;garis(0,0,j*3,-h,j*10*g,-h,'#388e3c',2);for(let k=1;k<5;k++)daun(j*2.4*k*g,-h*k/4.5,j<0?3.6:-.4,9*g,'#66bb6a')}if(g>.8){oval(0,3,9,6,w);garis(-5,2,0,4,5,2,'#d96a12',1)}return}
const tinggi={jagung:76,matahari:68,stroberi:24}[m]||52,h=tinggi*g;garis(0,4,2,-h/2,0,-h,m==='jagung'?'#7cb342':'#33691e',m==='jagung'||m==='matahari'?5:3);
for(let j=1;j<=Math.ceil(g*7);j++){const y=-h*j/8,s=j%2?1:-1;if(m==='jagung')garis(0,y,s*22*g,y-18,s*36*g,y+8,'#689f38',4);else daun(0,y,s>0?-.35:3.5,(m==='stroberi'?24:m==='matahari'?28:22)*g)}
if(m==='jagung'){if(g>.6)for(let k=-2;k<=2;k++)garis(0,-h,k*4,-h-12,k*7,-h-9,'#d7b46a',1.5);if(g>.75)for(const s of[-1,1]){oval(s*8,-h*.5,6,14,g>.95?w:'#c5e1a5',s*.4);daun(s*5,-h*.38,s>0?-1.2:-1.9,22,'#8bc34a')}return}
if(m==='matahari'){if(g>.7){const r=(g-.6)*30;for(let k=0;k<16;k++)oval(Math.cos(k*.393)*r,-h+Math.sin(k*.393)*r,r*.55,r*.2,w,k*.393);oval(0,-h,r*.65,r*.65,'#5d4037')}return}
if(g>.55)for(let k=0;k<4;k++){const x=[-13,12,-8,14][k],y=m==='stroberi'?[-6,-4,3,1][k]:-h*[.35,.5,.68,.82][k];if(g<.75){oval(x,y,3,3,m==='tomat'?'#ffeb3b':'#fff');continue}
const u=(g-.7)*3.3,col=g>.95?w:'#9ccc65';if(m==='cabai')garis(x,y,x+5,y+7,x+2,y+14*u,col,4.5);else{oval(x,y+4,(m==='terong'?4.5:5.5)*u,(m==='terong'?10:m==='stroberi'?7:5.5)*u,col);oval(x-2*u,y+2,1.5,2,'#ffffff88');garis(x-3,y-1,x,y+2,x+3,y-1,'#2e7d32',1.5)}}}
function gambar(t){const j=new Date().getHours(),malam=j<6||j>=19,senja=j>=17&&!malam,hujanAktif=Date.now()<hujanS;
let g=c.createLinearGradient(0,0,0,140);(hujanAktif?['#607d8b','#b0bec5']:malam?['#0b1440','#34407a']:senja?['#ff8a65','#ffe0b2']:['#64b5f6','#e1f5fe']).forEach((w,i)=>g.addColorStop(i,w));c.fillStyle=g;c.fillRect(0,0,W,140);
oval(305,36,17,17,malam?'#f5f3ce':'#ffd54f');for(let i=0;i<3;i++){const x=(t/90+i*150)%460-50,y=28+i*18;for(const[a,b,r]of[[0,0,14],[16,-6,17],[34,1,13]])oval(x+a,y+b,r,r*.7,'#ffffffcc')}
oval(70,150,140,55,'#81c784');oval(270,155,170,45,'#66bb6a');g=c.createLinearGradient(0,135,0,H);g.addColorStop(0,'#7cb342');g.addColorStop(1,'#33691e');c.fillStyle=g;c.fillRect(0,138,W,H-138);
c.fillStyle='#a1724b';for(let x=6;x<W;x+=30){c.fillRect(x,122,7,32)}c.fillRect(0,129,W,4);c.fillRect(0,143,W,4);
for(let i=0;i<110;i++){const x=acak(i)*W,y=155+acak(i+200)*(H-160);garis(x,y,x,y-4,x+acak(i+9)*4-2,y-7,'#9ccc65',1)}
F.pl.forEach((p,i)=>{const[x,y,s]=pos(i),basah=p.a>Date.now();c.save();c.translate(x,y);c.scale(s,s);
const bed=(dy,w)=>{c.fillStyle=w;c.beginPath();c.moveTo(-43,-16+dy);c.lineTo(43,-16+dy);c.lineTo(52,24+dy);c.lineTo(-52,24+dy);c.closePath();c.fill()};
bed(6,'#3e2412');bed(0,basah?'#4e2f1b':p.b?'#8d5a34':'#8a7a45');
if(p.b){for(let k=0;k<3;k++)garis(-45+k,-6+k*12,0,-9+k*12,45-k,-6+k*12,basah?'#3a2113':'#6d4326',3);for(let k=0;k<22;k++)oval(acak(i*30+k)*86-43,acak(i*30+k+7)*34-12,2,1.4,basah?'#6b4226':'#a9744a')}
else for(let k=0;k<12;k++){const a=acak(i*20+k)*80-40,b=acak(i*20+k+3)*30-8;garis(a,b,a-3,b-7,a-5,b-9,'#558b2f',1.5);garis(a,b,a+2,b-7,a+5,b-8,'#7cb342',1.5)}
if(p.k){c.save();c.translate(0,6);c.rotate(Math.sin(t/800+i)*.03);tanaman(p,t,i);if(p.h)for(let k=0;k<5;k++)oval(6+k*5,-26+Math.sin(t/150+k)*2,4,4,k===4?'#33691e':'#aeea00');c.restore();
c.fillStyle='#0006';c.fillRect(-30,28,60,5);c.fillStyle=p.g>=1?'#ffd54f':'#81d4fa';c.fillRect(-30,28,60*p.g,5);
c.font='18px sans-serif';c.textAlign='center';const tanda=p.h?'🐛':p.g>=1?'✨':!basah?'💧':'';if(tanda)c.fillText(tanda,34,-38+Math.sin(t/300)*3)}c.restore()});
bintik=bintik.filter(b=>b.u-->0);for(const b of bintik){b.x+=b.vx;b.y+=b.vy;b.vy+=.15;oval(b.x,b.y,2.5,2.5,b.w)}
if(hujanAktif)for(let i=0;i<60;i++){const x=acak(i)*W,y=(acak(i+70)*H+t*.5)%H;garis(x,y,x-2,y+5,x-4,y+10,'#b3e5fc',1.2)}}
cv.onclick=e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;const i=F.pl.findIndex((p,i)=>{const[a,b,s]=pos(i);return Math.abs(x-a)<53*s&&y>b-36*s&&y<b+36*s});if(i>=0)aksi(i)};
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.a)alat=b.dataset.a;else if(b.dataset.k){benih=b.dataset.k;alat='tanam'}else return;hud()});
maju();hud();
(function putar(t){if(cv.offsetParent)gambar(t||0);requestAnimationFrame(putar)})();
setInterval(()=>{if(!cv.offsetParent)return;maju();for(const p of F.pl)if(p.k&&!p.h&&p.g>.2&&p.g<.9&&Math.random()<.004){p.h=1;info('Ada hama! Pakai Basmi hama.')}
if(Date.now()>hujanS&&Math.random()<.006){hujanS=Date.now()+8000;F.pl.forEach(p=>p.a=Date.now()+45000);info('🌧️ Hujan turun, semua petak tersiram.')}if(++n%5===0)save()},1000)})();

/* ===== Games: analogi, kalimat Expert, kartu tenang ===== */
const REL=['Gunting:memotong,Pensil:menulis,Sapu:menyapu,Kuas:melukis,Palu:memaku,Jarum:menjahit,Cangkul:mencangkul,Setrika:menyetrika,Penghapus:menghapus,Kamera:memotret,Termometer:mengukur suhu,Timbangan:menimbang,Penggaris:mengukur panjang,Kompor:memasak,Handuk:mengeringkan badan,Payung:berteduh dari hujan,Sikat gigi:membersihkan gigi,Kipas:mendinginkan udara,Senter:menerangi jalan',
'Lebah:sarang lebah,Kuda:istal,Sapi:kandang sapi,Laba-laba:jaring,Beruang:gua,Ayam:kandang ayam,Anjing:rumah anjing,Ikan:air,Cacing:tanah,Unta:gurun',
'Guru:sekolah,Dokter:rumah sakit,Koki:dapur,Petani:sawah,Nelayan:laut,Pilot:kokpit,Hakim:pengadilan,Pustakawan:perpustakaan,Apoteker:apotek,Masinis:lokomotif,Montir:bengkel,Kasir:meja kasir,Aktor:panggung,Penambang:tambang,Peneliti:laboratorium',
'Penulis:novel,Komposer:lagu,Pelukis:lukisan,Pemahat:patung,Penjahit:pakaian,Arsitek:denah,Tukang roti:roti,Penenun:kain,Perajin gerabah:tembikar,Penyair:puisi,Sutradara:film,Fotografer:foto,Wartawan:berita,Programmer:aplikasi,Peternak:hewan ternak',
'Gandum:tepung terigu,Kedelai:tempe,Susu:keju,Kapas:benang katun,Pasir:kaca,Tanah liat:batu bata,Kayu:kertas,Tebu:gula,Air laut:garam,Kelapa:santan,Singkong:tapioka,Kakao:cokelat,Ulat sutra:sutra,Lateks:karet,Padi:beras'];
function pzAna(l){const[p,q,...sisa]=shuf(REL[pick([[0],[1,2],[3,4],[1,2,3,4]][l])].split(',').map(x=>x.split(':'))),i=l===3?0:1;
return mc(l===3?`? : ${p[1]} = ${q[0]} : ${q[1]}`:`${q[0]} : ${q[1]} = ${p[0]} : ?`,p[i],sisa.slice(0,3).map(x=>x[i]),`${p[0]} : ${p[1]}, sama seperti ${q[0]} : ${q[1]}.`,'Cari hubungan pada pasangan yang lengkap.')}
{const g4=logic;logic=(th,l)=>{const ana=th==='Hubungan benda';if(!ana&&!(th==='Yang tidak sekelompok'&&l===3))return g4(th,l);
const m=new Map();if(ana&&l<3)g4(th,l).slice(0,3).forEach(x=>m.set(x.q+x.a,x));while(m.size<PN()){const x=ana?pzAna(l):pzOdd(3,4);m.set(x.q+x.a,x)}return shuf([...m.values()]).slice(0,PN())}}
SEN[3]=SEN[2].filter(t=>!/adik/i.test(t)).map((t,i)=>t+' '+['bersama Adik','bersama teman','dengan gembira'][i%3]);
(()=>{const A='Tarik napas pelan tiga kali|Sebutkan tiga benda berwarna biru|Dengarkan tiga suara berbeda|Regangkan bahu pelan-pelan|Tulis satu hal yang kamu syukuri|Lemaskan rahang dan dahimu|Lihat ke kejauhan sebentar|Rapikan satu benda kecil|Usap telapak tangan sampai hangat|Hitung mundur dari 20 dengan santai|Senandungkan lagu favoritmu|Buat coretan bebas|Ucapkan satu kalimat baik untuk dirimu|Rasakan telapak kakimu di lantai|Ingat satu momen yang membuatmu tersenyum|Putar pergelangan tangan perlahan|Pejamkan mata sebentar|Amati satu benda dengan teliti|Sebutkan tiga hal yang bisa kamu sentuh|Luruskan punggung dan longgarkan pundak'.split('|'),
B='sebelum membuka ponsel lagi|sebelum tidur|saat baru bangun|di sela tugas|sebelum mulai belajar|setelah mandi|setelah makan|saat menunggu|di dekat jendela|di teras|di kamarmu|di meja belajar|di tempat yang teduh|di halaman|di ruang keluarga|di pagi hari|di siang hari|di sore hari|di malam hari|saat hujan|saat merasa lelah|saat merasa tegang|sebelum berangkat|sepulang beraktivitas|di akhir pekan'.split('|');
const k=$('#bub').closest('.card')||$('#bub').parentElement;
k.insertAdjacentHTML('afterend',`<div class="card" id="tenang"><h3>🍃 Kartu Tenang</h3><p id="tnT" aria-live="polite">Ambil satu kartu, lakukan sesantai mungkin.</p><button type="button" class="btn" data-t="ambil">Ambil kartu</button> <button type="button" class="btn ghost" data-t="ok">Sudah kulakukan</button><p class="mini" id="tnN">Selesai: ${S.tenang||0} kartu</p></div>`);
let ada=false;$('#tenang').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;if(b.dataset.t==='ambil'){$('#tnT').textContent=`${pick(A)} ${pick(B)}.`;ada=true}else if(ada){ada=false;S.tenang=(S.tenang||0)+1;save();$('#tnN').textContent=`Selesai: ${S.tenang} kartu`;$('#tnT').textContent='Bagus. Ambil kartu lain kalau mau.'}}})();

/* ===== Games: kartu menu dan statistik per game ===== */
var gameAktif='';
document.addEventListener('click',e=>{const b=e.target.closest('[data-sub]');if(b)gameAktif=b.dataset.sub},true);
function catatGame(ok){if(!gameAktif)return;const s=dataSeru(),g=s.g||(s.g={}),x=g[gameAktif]||(g[gameAktif]=[0,0]);x[ok?0:1]++}
function hiasKartu(){document.querySelectorAll('.hub-game .gcard').forEach(k=>{const id=k.dataset.sub,x=((S.seru||{}).g||{})[id];let t='✨ Belum dimainkan';
if(id==='gardensec'){if(S.farm)t=`🧺 ${S.farm.panen} panen`}else if(id==='stress'){if(S.tenang)t=`🍃 ${S.tenang} kartu tenang`}else if(x)t=id==='moodgames'?`💗 ${x[0]} tangkapan`:`✓ ${x[0]} benar · ${Math.round(x[0]*100/(x[0]+x[1]))}%`;
let e=k.querySelector('em');if(!e){e=document.createElement('em');k.append(e)}e.textContent=t})}
(()=>{const T={
easy:'🍢🐔Sate ayam,🍢🐐Sate kambing,🍢🐄Sate sapi,🥣🐄Sup daging,🥣🌽Sup jagung,🥣🍓Sop buah,🍧🍇Es campur,🍨🥑Es alpukat,🍨🥭Es mangga,🧊☕Es kopi,🧊🥛Es susu,🍵🍯Teh madu,🍵🍋Teh lemon,🥛🍓Susu stroberi,🥛🍯Susu madu,🥛🫘Susu kedelai,🍞🥜Roti kacang,🍞🥥Roti kelapa,🎂🍫Kue cokelat,🎂🍓Kue stroberi,🍰🥕Kue wortel,🥧🍎Pai apel,🍮🥭Puding mangga,🍮🍫Puding cokelat,🍌🥛Susu pisang,🍠🔥Ubi bakar,🥔🔥Kentang rebus,🌽🧀Jagung keju,🍜🐄Bakso kuah,🍚🥥Nasi uduk,🍚🟡Nasi kuning,🍚🔥Nasi bakar,🐟🍳Ikan goreng,🥬🍲Sayur bayam,🥕🍲Sayur sop,🍳🍅Telur tomat,🥒🥗Salad timun,🍉🥤Jus semangka,🍈🥤Jus melon,🍍🥤Jus nanas,🐦🐪Burung unta,🐟⚔️Ikan pedang,🐈🌳Kucing hutan,🦅🌊Elang laut,🐕🌊Anjing laut,🐷🌳Babi hutan,🐔🌳Ayam hutan,🐝🌳Lebah hutan,🐜🔥Semut api,🐟🦁Ikan singa,🐸🌳Katak pohon,🐍💧Ular air,🐢🌊Penyu laut,🐎⚔️Kuda perang,🐄🥩Daging sapi,🐐🥩Daging kambing,🐔🥩Daging ayam,🐔🪶Bulu ayam,🐑🧶Bulu domba,🌳🏠Rumah pohon,🪵🏠Rumah kayu,🧱🏠Rumah bata,🌳🍃Daun pohon,🍌🍃Daun pisang,🌴🍃Daun kelapa,🌹🌿Tangkai mawar,🌸💧Air mawar,🌾🍚Beras putih,🥥🛢️Minyak kelapa,🌽🛢️Minyak jagung',
normal:'✂️💈Tukang cukur,🪚🪵Tukang kayu,🧱👷Tukang bangunan,🧵👩Tukang jahit,🔧🛵Bengkel motor,🔧🚗Bengkel mobil,📮🚶Tukang pos,🍜🛒Gerobak bakso,🧹🛣️Tukang sapu,👨‍🌾🐄Peternak sapi,👨‍🌾🐔Peternak ayam,🚢👨‍✈️Nakhoda kapal,🚂👨‍✈️Masinis kereta,🚌🧑‍✈️Sopir bus,🚚🧑‍✈️Sopir truk,👨‍🏫🎹Guru musik,👩‍🏫🎨Guru seni,👩‍🏫🧮Guru matematika,🩺👶Dokter anak,🩺👁️Dokter mata,📷🧍Juru foto,🗣️🎤Pembawa acara,⚽🧤Penjaga gawang,🏊🛟Penjaga pantai,🏠👮Satpam rumah,📚🧑Pustakawan sekolah,🖌️🧱Mengecat dinding,🔨🖼️Memasang pigura,🪣🚗Mencuci mobil,🐕🚶Mengajak anjing jalan,🐟🍽️Memberi makan ikan,🌳🌱Menanam pohon,🗑️♻️Daur ulang sampah,📦🎁Membungkus kado,✉️📮Mengirim surat,💵🏦Menabung di bank,🛒🥦Belanja sayur,👕🔥Menyetrika baju,🛏️🧹Merapikan tempat tidur,🪥🌙Sikat gigi malam,🧼✋Cuci tangan,📖😴Membaca sebelum tidur,✏️📝Mengerjakan tugas,🧑‍🤝‍🧑📚Belajar kelompok,🏫🚌Berangkat sekolah,🏠🚶Pulang ke rumah,🌧️🏃Lari kehujanan,☀️🧺Menjemur pakaian,🔥🍢Membakar sate,🎂🕯️Tiup lilin,🎈🏠Dekorasi pesta,🎁😲Kado kejutan,📸👨‍👩‍👧Foto keluarga,🍽️👨‍👩‍👧Makan bersama,🌳🧺Piknik di taman,🎣🏞️Memancing di sungai,🚣🏞️Mendayung di danau,🐎🏃Balap kuda,🚗🏁Balap mobil,🛵🏁Balap motor,🏊🥇Lomba renang,🏃🥇Lomba lari,🎤🏆Lomba menyanyi,⚽🥅Mencetak gol,🏸🏆Juara bulu tangkis,🚦🚶Menyeberang jalan,⛽🚗Isi bensin,🔑🚪Membuka pintu,💡🔌Menyalakan lampu,📺🛋️Menonton televisi,🎧🎵Mendengarkan musik,🌟🔭Mengamati bintang,🌱🌞Pertumbuhan tanaman',
hard:'🖐️🧊Tangan dingin,👣📏Langkah panjang,👂🔥Telinga panas,❤️🔥Semangat membara,🧠🔥Otak panas,❤️🧊Hati beku,❤️💔Hati hancur,❤️🪶Hati lembut,👄🔒Rahasia rapat,👁️🔥Mata merah,🦶🪨Kaki batu,✋🕊️Tangan terbuka,🌙👤Orang malam,🐓🌅Bangun pagi buta,🐌🚶Jalan lambat,🐇💨Lari kencang,🐘🧠Ingatan gajah,🦊🧠Akal rubah,🐝💼Sibuk seperti lebah,🦁❤️Berhati singa,🐔❤️Bernyali ayam,🐢⏳Selambat kura-kura,⚡🏃Secepat kilat,🪨💪Sekuat batu,☁️💭Angan-angan,🌉🤝Jembatan persahabatan,🌱🌳Tumbuh dewasa,🌧️➡️🌈Badai pasti berlalu,🌊⛵Mengarungi hidup,🚪🌟Pintu rezeki,🗝️❤️Kunci hati,📖🔚Akhir cerita,🕯️🌑Cahaya dalam gelap,🧵🪡Benang merah,🔥🌾Api dalam sekam,💧🍃Air di daun talas,🦜🗣️Membeo,🐑🐑🐑Ikut-ikutan,🪞🧍Mawas diri,⚖️🤝Berlaku adil'};
const semua=[...Object.values(EM),...Object.values(FC)].flat(),adaA=new Set(semua.map(t=>t.split('|')[1].toLowerCase())),adaE=new Set(semua.map(t=>t.split('|')[0]));
for(const lv in T)for(const item of T[lv].split(',')){const[,e,a]=item.match(/^(.*?)([A-Z].*)$/u);if(adaA.has(a.toLowerCase())||adaE.has(e))continue;adaA.add(a.toLowerCase());adaE.add(e);FC[lv].push(`${e}|${a}`)}
egNew()})();
(()=>{const T={
easy:'🍢🐟Sate ikan,🥣🐟Sup ikan,🍲🍄Sup jamur,🍜🦐Mi udang,🍚🦐Nasi goreng udang,🍚🥚Nasi telur,🍞🥚Roti telur,🍞🍓Roti stroberi,🍞🍯Roti madu,🎂🥥Kue kelapa,🍰🍌Bolu pisang,🍨🥥Es krim vanila kelapa,🍧🍓Es serut stroberi,🥤🥥Jus kelapa muda,🥤🍅Jus tomat,🥤🍋Jus lemon,🍵🫚Teh jahe,☕🫚Kopi jahe,🥛🫚Susu jahe,🍌🧀Pisang keju,🍠🧀Ubi keju,🍟🧀Kentang keju,🌽🥛Jagung susu,🐟🥫Ikan kaleng,🍄🍳Jamur goreng,🥔🍳Kentang goreng crispy,🍆🍳Terong goreng,🐟🧂🔥Ikan asin bakar,🥜🍫Cokelat kacang,🍯🍋Madu lemon,🐠🪸Ikan karang,🦈🐋Hiu paus,🐜🪵Semut kayu,🐝🍯🏠Sarang madu,🦋🌸Kupu-kupu taman,🐦🌳Burung hutan,🐇🌾Kelinci sawah,🐃🌾Kerbau sawah,🌳🥭Pohon mangga,🌳🍊Pohon jeruk,🌳🍋Pohon lemon,🌴🍌Pohon pisang,🌸🍎Bunga apel,🪨🌊Batu karang,🌊🏖️Ombak pantai,💧🌧️Air hujan,💧🌊Air laut,⛰️❄️Puncak bersalju',
normal:'🧑‍🍳🍕Koki piza,👨‍🔧📺Tukang servis TV,👨‍🔧📱Servis ponsel,🧺💰Jasa laundry,🍞👨‍🍳Pembuat roti,🌸✂️Merangkai bunga,🐟🔪Membersihkan ikan,🥥🔪Membelah kelapa,🌾✂️Memotong padi,🐄🪣Memerah susu,🥚🐔🧺Mengumpulkan telur,🌱🕳️Menanam benih,🌳✂️🌿Memangkas pohon,🍎🧺Memetik apel,🍓🧺Memetik stroberi,🍵🍃🧺Memetik teh,🎣🪱Memasang umpan,🏕️🔥🌙Malam di perkemahan,🚲🌄Gowes pagi,🏃👟Joging,🤸🧘Peregangan badan,🛌📱Rebahan main ponsel,🍿📺Maraton film,📚☕Membaca sambil ngopi,✍️📔Menulis jurnal,🎨🖼️Pameran lukisan,🎭👏Pertunjukan teater,🎪🤡Pertunjukan sirkus,🎡🎢Taman hiburan,🛍️🏬Jalan-jalan ke mal,🧳🏨Menginap di hotel,🛫🧳Berangkat liburan,🗺️🧭Mencari arah,📍🗺️Titik lokasi,🔦🌑Mati lampu,☔🚶Jalan berpayung',
hard:'🧊🚶Sikap dingin,🔥❤️👥Kehangatan keluarga,🌳👨‍👩‍👧Pohon keluarga,🪜🏆Tangga kesuksesan,🕰️💨Waktu cepat berlalu,🌅✨Harapan baru,🌧️❤️Hati sedang mendung,🦋🤢Gugup berdebar,☁️9️⃣Sangat bahagia,🧠⚡Ide cemerlang,💡🧠Dapat ilham,🤝🕊️Berdamai,👣👣Mengikuti jejak,🌱💰Investasi'};
const semua=[...Object.values(EM),...Object.values(FC)].flat(),adaA=new Set(semua.map(t=>t.split('|')[1].toLowerCase())),adaE=new Set(semua.map(t=>t.split('|')[0]));
for(const lv in T)for(const item of T[lv].split(',')){const[,e,a]=item.match(/^(.*?)([A-Z].*)$/u);if(adaA.has(a.toLowerCase())||adaE.has(e))continue;adaA.add(a.toLowerCase());adaE.add(e);FC[lv].push(`${e}|${a}`)}
egNew()})();
