import kanjivgMap from './kanjivgN5.json';

export const N5_CHAPTERS = [
  { id: 'all', label: 'Semua N5 (103)', desc: 'Seluruh 103 Kanji standar JLPT N5 berurutan topologis.' },
  { id: 'numbers', label: '1. Angka & Uang (14)', desc: 'Fondasi garis mendatar, vertikal, dan satuan bilangan.' },
  { id: 'time', label: '2. Hari & Waktu (18)', desc: 'Elemen kalender Jepang, jam, minggu, dan siklus waktu.' },
  { id: 'people', label: '3. Manusia & Tubuh (14)', desc: 'Bushu orang, keluarga, dan anggota pancaindra.' },
  { id: 'nature', label: '4. Alam & Cuaca (8)', desc: 'Piktograf gunung, sungai, sawah, langit, dan hujan.' },
  { id: 'direction', label: '5. Arah & Posisi (12)', desc: 'Orientasi ruang, kompas mata angin, depan-belakang.' },
  { id: 'places', label: '6. Tempat & Sekolah (11)', desc: 'Negara, stasiun, toko, listrik, kendaraan, dan kampus.' },
  { id: 'language', label: '7. Bahasa & Komunikasi (6)', desc: 'Keluarga Bushu 言 (kata), membaca, menulis, mendengar.' },
  { id: 'verbs', label: '8. Kata Kerja Inti (10)', desc: 'Pergi, makan, minum, melihat, membeli, istirahat, bertemu.' },
  { id: 'adjectives', label: '9. Kata Sifat & Ukuran (10)', desc: 'Besar-kecil, mahal-murah, baru-lama, banyak-sedikit.' }
];

export const RADICAL_NAMES_ID = {
  '一': 'Garis Satu (Ichi)',
  '丨': 'Garis Tegak',
  '丶': 'Titik Tetes',
  '丿': 'Sapuan Miring',
  '乙': 'Kait Lengkung',
  '二': 'Dua Garis (Ni)',
  '亠': 'Tutup Atas',
  '人': 'Orang (Hito)',
  '亻': 'Orang Samping (Ninben)',
  '儿': 'Kaki Manusia (Hitoashi)',
  '入': 'Masuk (Iru)',
  '八': 'Delapan / Belah (Hachi)',
  '冂': 'Kotak Terbuka (Keigamae)',
  '冖': 'Tudung (Wakanmuri)',
  '冫': 'Es Dua Titik',
  '几': 'Meja Kecil',
  '凵': 'Wadah Terbuka',
  '刀': 'Pedang (Katana)',
  '刂': 'Pisau Samping (Rittō)',
  '力': 'Tenaga (Chikara)',
  '勹': 'Bungkus (Tsutsumi)',
  '匕': 'Sendok (Saji)',
  '十': 'Sepuluh / Palang (Jū)',
  '卜': 'Ramalan (Boku)',
  '厂': 'Tebing (Gandare)',
  '厶': 'Pribadi (Mu)',
  '又': 'Tangan Kanan / Lagi',
  '口': 'Mulut / Lubang (Kuchi)',
  '囗': 'Pagar Keliling (Kunigamae)',
  '土': 'Tanah (Tsuchi)',
  '士': 'Kesatria / Sarjana',
  '夕': 'Senja / Malam (Yūbe)',
  '大': 'Besar / Rentang (Ōkii)',
  '女': 'Perempuan (Onna)',
  '子': 'Anak (Ko)',
  '宀': 'Atap Rumah (Ukanmuri)',
  '寸': 'Ukuran Jari (Sun)',
  '小': 'Kecil (Chiisai)',
  '山': 'Gunung (Yama)',
  '川': 'Sungai (Kawa)',
  '工': 'Kerja / Perkakas',
  '己': 'Diri',
  '巾': 'Kain (Haba)',
  '干': 'Tiang / Kering',
  '广': 'Atap Tebing (Madare)',
  '弓': 'Busur Panah',
  '彳': 'Langkah Jalan (Gyōninben)',
  '心': 'Hati / Pikiran',
  '戈': 'Tombak',
  '手': 'Tangan (Te)',
  '扌': 'Tangan Samping',
  '日': 'Matahari / Hari (Hi)',
  '曰': 'Berkata Datar',
  '月': 'Bulan / Daging (Tsuki)',
  '木': 'Pohon / Kayu (Ki)',
  '欠': 'Menguap / Kurang (Akubi)',
  '止': 'Jejak Berhenti',
  '母': 'Ibu (Haha)',
  '比': 'Membandingkan',
  '気': 'Uap / Energi',
  '水': 'Air (Mizu)',
  '氵': 'Air Samping (Sanzui)',
  '火': 'Api (Hi)',
  '灬': 'Api Bawah (Rekka)',
  '父': 'Ayah (Chichi)',
  '牛': 'Sapi',
  '玉': 'Permata (Tama)',
  '王': 'Raja / Giok',
  '生': 'Tumbuh / Hidup',
  '田': 'Sawah (Ta)',
  '白': 'Putih / Sinar (Shiro)',
  '目': 'Mata (Me)',
  '矢': 'Anak Panah',
  '石': 'Batu',
  '示': 'Altar / Tanda',
  '礻': 'Altar Samping (Shimesuhen)',
  '禾': 'Padi',
  '穴': 'Gua / Angkasa (Ana)',
  '立': 'Berdiri (Tatsu)',
  '竹': 'Bambu',
  '米': 'Beras',
  '糸': 'Benang',
  '耳': 'Telinga (Mimi)',
  '肉': 'Daging',
  '自': 'Hidung / Sendiri',
  '舌': 'Lidah (Shita)',
  '艸': 'Rumput',
  '艹': 'Rumput / Daun (Kusakanmuri)',
  '行': 'Persimpangan Jalan',
  '見': 'Melihat (Miru)',
  '言': 'Kata / Ucapan (Gonben)',
  '貝': 'Kerang / Harta (Kai)',
  '足': 'Kaki (Ashi)',
  '車': 'Kereta / Roda (Kuruma)',
  '辶': 'Jalan Tempuh (Shinnyō)',
  '⻌': 'Jalan Tempuh (Shinnyō)',
  '金': 'Emas / Logam (Kane)',
  '長': 'Panjang (Nagai)',
  '門': 'Gerbang Dua Daun (Mon)',
  '雨': 'Hujan / Awan (Ame)',
  '青': 'Biru / Hijau',
  '食': 'Makan / Pangan (Shoku)',
  '飠': 'Pangan Samping (Shokuhen)',
  '馬': 'Kuda (Uma)',
  '高': 'Menara Tinggi (Takai)'
};

// Compact tuple schema:
// [kanji, chapter, meaning, onyomi, kunyomi, mnemonic, [[vocabWord, vocabHira, vocabMean], ...], customKeisei]
const RAW_N5 = [
  // 1. NUMBERS (14)
  ['一', 'numbers', 'Satu', 'イチ', 'ひと.つ', 'Satu tarikan jari mendatar dari kiri ke kanan melambangkan angka SATU.', [['一つ','ひとつ','Satu buah'], ['一月','いちがつ','Bulan Januari']]],
  ['二', 'numbers', 'Dua', 'ニ', 'ふた.つ', 'Dua garis sejajar (atas pendek, bawah mantap) melambangkan angka DUA.', [['二つ','ふたつ','Dua buah'], ['二月','にがつ','Bulan Februari']]],
  ['三', 'numbers', 'Tiga', 'サン', 'みっ.つ', 'Tiga garis mendatar bertumpuk rapi melambangkan angka TIGA.', [['三つ','みっつ','Tiga buah'], ['三月','さんがつ','Bulan Maret']]],
  ['四', 'numbers', 'Empat', 'シ', 'よん / よっ.つ', 'Jendela kotak (囗) yang dibagi sepasang tirai (儿) menjadi EMPAT sudut.', [['四月','しがつ','Bulan April'], ['四つ','よっつ','Empat buah']]],
  ['五', 'numbers', 'Lima', 'ゴ', 'いつ.つ', 'Persilangan garis di antara langit dan bumi; juga komponen induk bunyi GO (語).', [['五つ','いつつ','Lima buah'], ['五月','ごがつ','Bulan Mei']], 'Induk Bunyi GO (五 → 吾, 語, 悟)'],
  ['六', 'numbers', 'Enam', 'ロク', 'むっ.つ', 'Tutup atas (亠) dengan dua kaki (八) terbuka seperti meja berkaki ENAM.', [['六つ','むっつ','Enam buah'], ['六百','ろっぴゃく','Enam ratus']]],
  ['七', 'numbers', 'Tujuh', 'シチ', 'なな / なな.つ', 'Garis mendatar yang ditebas miring ke kanan membentuk kail angka TUJUH.', [['七時','しちじ','Jam tujuh'], ['七つ','ななつ','Tujuh buah']]],
  ['八', 'numbers', 'Delapan', 'ハチ', 'やっ.つ', 'Dua sapuan melebar ke bawah melambangkan keberuntungan yang terus terbuka (DELAPAN).', [['八つ','やっつ','Delapan buah'], ['八月','はちがつ','Bulan Agustus']]],
  ['九', 'numbers', 'Sembilan', 'キュウ / ク', 'ここの.つ', 'Lengan yang merentang dan menekuk kuat meraih angka SEMBILAN.', [['九時','くじ','Jam sembilan'], ['九つ','ここのつ','Sembilan buah']]],
  ['十', 'numbers', 'Sepuluh', 'ジュウ', 'とお', 'Dua tangan disilangkan tegak lurus menandakan genap SEPULUH jari.', [['十日','とおか','Tanggal 10 / 10 hari'], ['十分','じゅっぷん','Sepuluh menit']]],
  ['百', 'numbers', 'Seratus', 'ヒャク', 'もも', 'Satu (一) keping sinar putih (白) bernilai genap SERATUS.', [['百円','ひゃくえん','Seratus yen'], ['三百','さんびゃく','Tiga ratus']], '一 + 白 (Putih)'],
  ['千', 'numbers', 'Seribu', 'セン', 'ち', 'Sapuan miring (丿) di atas sepuluh (十) melipatgandakan nilai menjadi SERIBU.', [['千円','せんえん','Seribu yen'], ['三千','さんぜん','Tiga ribu']]],
  ['万', 'numbers', 'Sepuluh Ribu', 'マン', 'よろず', 'Garis atap dengan kail kokoh penopang nilai besar SEPULUH RIBU Jepang.', [['一万円','いちまんえん','10.000 yen'], ['万国','ばんこく','Seluruh bangsa']]],
  ['円', 'numbers', 'Yen / Lingkaran', 'エン', 'まる.い', 'Bingkai loket bank (冂) tempat menukar koin bundar mata uang YEN.', [['百円','ひゃくえん','100 yen'], ['円い','まるい','Bulat / bundar']]],

  // 2. TIME & CALENDAR (18)
  ['日', 'time', 'Matahari / Hari', 'ニチ / ジツ', 'ひ / か', 'Jendela langit bercahaya di tengah—piktograf MATAHARI dan satuan HARI.', [['日曜日','にちようび','Hari Minggu'], ['毎日','まいにち','Setiap hari']]],
  ['月', 'time', 'Bulan', 'ゲツ / ガツ', 'つき', 'Sabit melengkung dengan dua awan tipis—piktograf BULAN di langit malam.', [['月曜日','げつようび','Hari Senin'], ['今月','こんげつ','Bulan ini']]],
  ['火', 'time', 'Api', 'カ', 'ひ', 'Nyala unggun di tengah dengan dua percikan bara di kiri-kanan (API).', [['火曜日','かようび','Hari Selasa'], ['花火','はなび','Kembang api']]],
  ['水', 'time', 'Air', 'スイ', 'みず', 'Arus sungai utama di tengah dengan riak percikan AIR di kiri dan kanan.', [['水曜日','すいようび','Hari Rabu'], ['お水','おみず','Air minum']]],
  ['木', 'time', 'Pohon / Kayu', 'モク / ボク', 'き', 'Batang tegak dengan dahan di atas dan akar menjalar di bawah (POHON).', [['木曜日','もくようび','Hari Kamis'], ['木','き','Pohon']]],
  ['金', 'time', 'Emas / Uang', 'キン', 'かね', 'Di bawah atap tambang gunung (人) berkilau dua butir bijih EMAS & UANG.', [['金曜日','きんようび','Hari Jumat'], ['お金','おかね','Uang']]],
  ['土', 'time', 'Tanah', 'ド / ト', 'つち', 'Tunas tanaman (+) yang tumbuh menembus lapisan permukaan TANAH (一).', [['土曜日','どようび','Hari Sabtu'], ['土','つち','Tanah']]],
  ['午', 'time', 'Tengah Hari', 'ゴ', 'うま', 'Jarum matahari tepat tegak di titik puncak TENGAH HARI (siang).', [['午前','ごぜん','Pagi (AM)'], ['午後','ごご','Siang/Sore (PM)']], 'Induk Bunyi GO (午 → 許)'],
  ['年', 'time', 'Tahun', 'ネン', 'とし', 'Tumpukan panen padi yang dipikul petani sekali setiap siklus TAHUN.', [['今年','ことし','Tahun ini'], ['来年','らいねん','Tahun depan']]],
  ['時', 'time', 'Waktu / Jam', 'ジ', 'とき', 'Posisi matahari (日) yang ditandai lonceng kuil (寺) penunjuk JAM.', [['何時','なんじ','Jam berapa'], ['時間','じかん','Waktu / durasi']], 'Keisei: 日 (Matahari) + 寺 (Bunyi JI)'],
  ['分', 'time', 'Menit / Membagi', 'ブン / フン', 'わ.ける', 'Pedang (刀) membelah sesuatu menjadi dua bagian (八) sama rata (MENIT/BAGI).', [['五分','ごふん','Lima menit'], ['分かる','わかる','Mengerti / paham']], 'Induk Bunyi FUN/BUN (分 → 粉)'],
  ['半', 'time', 'Setengah', 'ハン', 'なか.ば', 'Garis tengah yang membelah dua tanduk tepat menjadi SETENGAH (30 menit).', [['半分','はんぶん','Setengah bagian'], ['七時半','しちじはん','Jam setengah delapan']], 'Induk Bunyi HAN (半 → 伴)'],
  ['今', 'time', 'Sekarang', 'コン', 'いま', 'Atap penutup (人) yang mengunci momen tepat pada detik SEKARANG.', [['今日','きょう','Hari ini'], ['今','いま','Sekarang']]],
  ['先', 'time', 'Terdahulu / Depan', 'セン', 'さき', 'Kaki manusia (儿) yang sudah melangkah maju lebih DULU di depan.', [['先生','せんせい','Guru / pengajar'], ['先週','せんしゅう','Minggu lalu']], 'Induk Bunyi SEN (先 → 洗 Mencuci)'],
  ['来', 'time', 'Datang / Berikutnya', 'ライ', 'く.る', 'Bulir gandum di pohon yang dinanti-nanti DATANG saat musim panen tiba.', [['来る','くる','Datang'], ['来週','らいしゅう','Minggu depan']]],
  ['週', 'time', 'Minggu (Pekan)', 'シュウ', 'しゅう', 'Putaran penuh keliling (周) di sepanjang jalan waktu (辶) selama satu MINGGU.', [['今週','こんしゅう','Minggu ini'], ['週末','しゅうまつ','Akhir pekan']], 'Keisei: 辶 (Jalan) + 周 (Bunyi SHŪ)'],
  ['毎', 'time', 'Setiap', 'マイ', 'ごと', 'Kasih seorang ibu (母) yang merawat anaknya tanpa putus SETIAP hari.', [['毎朝','まいあさ','Setiap pagi'], ['毎日','まいにち','Setiap hari']]],
  ['間', 'time', 'Antara / Selang', 'カン / ケン', 'あいだ / ま', 'Sinar matahari (日) yang mengintip di ANTARA celah pintu gerbang (門).', [['時間','じかん','Waktu'], ['間','あいだ','Di antara']]],

  // 3. PEOPLE, FAMILY & BODY (14)
  ['人', 'people', 'Orang / Manusia', 'ジン / ニン', 'ひと', 'Dua kaki yang saling menopang saat MANUSIA melangkah.', [['日本人','にほんじん','Orang Jepang'], ['一人','ひとり','Satu orang / sendiri']]],
  ['子', 'people', 'Anak', 'シ', 'こ', 'Bayi kecil dengan kepala bulat dan kedua tangan terentang minta digendong (ANAK).', [['子ども','こども','Anak-anak'], ['女の子','おんなのこ','Anak perempuan']]],
  ['女', 'people', 'Perempuan', 'ジョ', 'おんな', 'Sosok anggun yang duduk bersimpuh menyilangkan tangan (PEREMPUAN).', [['女性','じょせい','Wanita'], ['女の人','おんなのひと','Orang perempuan']]],
  ['男', 'people', 'Laki-laki', 'ダン / ナン', 'おとこ', 'Mengerahkan tenaga (力) membajak sawah (田) adalah peran tradisional LAKI-LAKI.', [['男の人','おとこのひと','Orang laki-laki'], ['男子','だんし','Pemuda / putra']]],
  ['父', 'people', 'Ayah', 'フ', 'ちち', 'Tangan tegas yang memegang kapak batu pelindung keluarga (AYAH).', [['父','ちち','Ayah (sendiri)'], ['お父さん','おとうさん','Ayah (sopan)']]],
  ['母', 'people', 'Ibu', 'ボ', 'はは', 'Sosok hangat yang mendekap dan menyusui dua buah hatinya (IBU).', [['母','はは','Ibu (sendiri)'], ['お母さん','おかあさん','Ibu (sopan)']]],
  ['友', 'people', 'Teman / Sahabat', 'ユウ', 'とも', 'Dua tangan kanan (又) yang saling berjabat erat sebagai TEMAN.', [['友だち','ともだち','Teman'], ['友人','ゆうじん','Sahabat']]],
  ['生', 'people', 'Hidup / Lahir', 'セイ / ショウ', 'い.きる / う.まれる', 'Tunas muda yang menembus tanah (土) penuh daya HIDUP.', [['学生','がくせい','Pelajar / mahasiswa'], ['生まれる','うまれる','Lahir']], 'Induk Bunyi SEI (生 → 性, 姓)'],
  ['名', 'people', 'Nama', 'メイ / ミョウ', 'な', 'Saat senja gelap (夕), orang memanggil dengan mulut (口) menyebutkan NAMA.', [['名前','なまえ','Nama'], ['有名','ゆうめい','Terkenal']]],
  ['目', 'people', 'Mata', 'モク', 'め', 'Bentuk kelopak dan pupil MATA yang diputar berdiri vertikal.', [['目','め','Mata'], ['一日目','いちにちめ','Hari pertama']]],
  ['耳', 'people', 'Telinga', 'ジ', 'みみ', 'Lekuk daun TELINGA lengkap dengan cuping di bagian bawah.', [['耳','みみ','Telinga'], ['耳鼻科','じびか','Klinik THT']]],
  ['口', 'people', 'Mulut', 'コウ / ク', 'くち', 'Kotak terbuka sederhana yang menggambarkan MULUT atau pintu.', [['口','くち','Mulut'], ['出口','でぐち','Pintu keluar']]],
  ['手', 'people', 'Tangan', 'シュ', 'て', 'Telapak TANGAN dengan jari-jari terentang dan pergelangan di bawah.', [['手','て','Tangan'], ['手紙','てがみ','Surat']]],
  ['足', 'people', 'Kaki / Cukup', 'ソク', 'あし / た.りる', 'Tempurung lutut (口) di atas telapak dan pergelangan KAKI yang melangkah.', [['足','あし','Kaki'], ['足りる','たりる','Cukup']]],

  // 4. NATURE & WEATHER (8)
  ['山', 'nature', 'Gunung', 'サン', 'やま', 'Tiga puncak pegunungan dengan puncak tertinggi menjulang di tengah (GUNUNG).', [['山','やま','Gunung'], ['富士山','ふじさん','Gunung Fuji']]],
  ['川', 'nature', 'Sungai', 'セン', 'かわ', 'Tiga garis aliran air yang mengalir berkelok lembut (SUNGAI).', [['川','かわ','Sungai'], ['小川','おがわ','Sungai kecil']]],
  ['田', 'nature', 'Sawah', 'デン', 'た', 'Petak-petak pematang irigasi SAWAH dilihat dari atas bukit.', [['田んぼ','たんぼ','Sawah'], ['田中さん','たなかさん','Tuan Tanaka']]],
  ['天', 'nature', 'Langit / Surga', 'テン', 'あま', 'Bentangan cakrawala tertinggi di atas kepala manusia besar (大) adalah LANGIT.', [['天気','てんき','Cuaca'], ['天ぷら','てんぷら','Tempura']]],
  ['気', 'nature', 'Energi / Udara', 'キ / ケ', 'き', 'Kepulan uap (气) yang naik dari beras hangat (米) membawa ENERGI kehidupan.', [['元気','げんき','Sehat / bersemangat'], ['天気','てんき','Cuaca']]],
  ['雨', 'nature', 'Hujan', 'ウ', 'あめ', 'Awan mendung di langit dengan empat titik rintik HUJAN turun di bawahnya.', [['雨','あめ','Hujan'], ['大雨','おおあめ','Hujan deras']]],
  ['空', 'nature', 'Langit / Kosong', 'クウ', 'そら / あ.く', 'Kubah angkasa luas (穴) hasil pahatan agung (工) adalah LANGIT terbuka.', [['空','そら','Langit'], ['空港','くうこう','Bandara']], 'Keisei: 穴 (Kubah) + 工 (Bunyi KŪ)'],
  ['花', 'nature', 'Bunga', 'カ', 'はな', 'Tanaman berdaun (艹) yang berubah mekar (化) indah menjadi BUNGA.', [['花','はな','Bunga'], ['花見','はなみ','Menikmati bunga sakura']], 'Keisei: 艹 (Tumbuhan) + 化 (Bunyi KA)'],

  // 5. DIRECTIONS & POSITIONS (12)
  ['上', 'direction', 'Atas / Naik', 'ジョウ', 'うえ / あ.がる', 'Tiang penanda yang berdiri di ATAS garis dasar lantai.', [['上','うえ','Atas'], ['上手','じょうず','Mahir / pintar']]],
  ['下', 'direction', 'Bawah / Turun', 'カ / ゲ', 'した / さ.がる', 'Akar penanda yang menggantung di BAWAH garis permukaan.', [['下','した','Bawah'], ['地下鉄','ちかてつ','Kereta bawah tanah']]],
  ['中', 'direction', 'Tengah / Dalam', 'チュウ', 'なか', 'Anak panah vertikal yang menembus tepat di TENGAH sasaran kotak.', [['中','なか','Dalam / tengah'], ['一日中','いちにちじゅう','Seharian penuh']], 'Induk Bunyi CHŪ (中 → 仲, 忠)'],
  ['外', 'direction', 'Luar', 'ガイ / ゲ', 'そと / ほか', 'Ramalan (卜) yang dilakukan di LUAR tenda saat malam senja (夕).', [['外','そと','Luar'], ['外国','がいこく','Luar negeri']]],
  ['右', 'direction', 'Kanan', 'ウ / ユウ', 'みぎ', 'Tangan yang membantu menyuapkan makanan ke mulut (口) adalah tangan KANAN.', [['右','みぎ','Kanan'], ['右手','みぎて','Tangan kanan']]],
  ['左', 'direction', 'Kiri', 'サ', 'ひだり', 'Tangan yang memegang penggaris kerja (工) mendampingi tangan kanan adalah KIRI.', [['左','ひだり','Kiri'], ['左手','ひだりて','Tangan kiri']]],
  ['前', 'direction', 'Depan / Sebelum', 'ゼン', 'まえ', 'Perahu (月) yang memotong ombak (刂) melaju lurus ke DEPAN.', [['前','まえ','Depan'], ['名前','なまえ','Nama']]],
  ['後', 'direction', 'Belakang / Setelah', 'ゴ / コウ', 'うし.ろ / あと', 'Melangkah di jalan (彳) sambil terikat benang kecil sehingga tertinggal di BELAKANG.', [['後ろ','うしろ','Belakang'], ['午後','ごご','Sore (PM)']]],
  ['東', 'direction', 'Timur', 'トウ', 'ひがし', 'Matahari pagi (日) terbit bersinar di balik dahan pohon (木) di ufuk TIMUR.', [['東','ひがし','Timur'], ['東京','とうきょう','Tokyo']]],
  ['西', 'direction', 'Barat', 'セイ / サイ', 'にし', 'Burung kembali bertengger ke sarangnya saat matahari terbenam di BARAT.', [['西','にし','Barat'], ['西口','にしぐち','Pintu keluar barat']]],
  ['南', 'direction', 'Selatan', 'ナン', 'みなみ', 'Rumah kaca hangat tempat tanaman uang (羊/￥) tumbuh subur menghadap SELATAN.', [['南','みなみ','Selatan'], ['南口','みなみぐち','Pintu selatan']]],
  ['北', 'direction', 'Utara', 'ホク', 'きた', 'Dua orang duduk saling memunggungi karena hembusan angin dingin dari UTARA.', [['北','きた','Utara'], ['北海道','ほっかいどう','Hokkaidō']]],

  // 6. PLACES, SOCIETY & SCHOOL (11)
  ['国', 'places', 'Negara', 'コク', 'くに', 'Harta permata giok (玉) yang dijaga ketat oleh perbatasan benteng (囗) sebuah NEGARA.', [['国','くに','Negara'], ['外国人','がいこくじん','Orang asing']]],
  ['社', 'places', 'Perusahaan / Kuil', 'シャ', 'やしろ', 'Altar suci (礻) di atas tanah (土) tempat masyarakat berkumpul dan membangun PERUSAHAAN.', [['会社','かいしゃ','Perusahaan'], ['神社','じんじゃ','Kuil Shinto']]],
  ['店', 'places', 'Toko / Kedai', 'テン', 'みせ', 'Bangunan beratap (广) yang menempati lokasi strategis (占) untuk membuka TOKO.', [['店','みせ','Toko'], ['喫茶店','きっさてん','Kedai kopi']], 'Keisei: 广 (Bangunan) + 占 (Bunyi TEN)'],
  ['駅', 'places', 'Stasiun', 'エキ', 'えき', 'Pos pemberhentian kereta kuda cepat (馬) setiap jarak ukur (尺) kini menjadi STASIUN.', [['駅','えき','Stasiun'], ['駅前','えきまえ','Depan stasiun']]],
  ['道', 'places', 'Jalan / Cara', 'ドウ', 'みち', 'Kepala pemimpin (首) yang melangkah menuntun di sepanjang JALAN raya (辶).', [['道','みち','Jalan'], ['水道','すいどう','Saluran air']]],
  ['車', 'places', 'Mobil / Kendaraan', 'シャ', 'くるま', 'Kereta dilihat dari atas: poros tengah diapit dua roda di sisi luar (MOBIL).', [['車','くるま','Mobil'], ['電車','でんしゃ','Kereta listrik']]],
  ['電', 'places', 'Listrik', 'デン', 'いなずま', 'Kilatan petir berekor yang menyambar dari awan hujan (雨) menghasilkan LISTRIK.', [['電車','でんしゃ','Kereta listrik'], ['電話','でんわ','Telepon']]],
  ['学', 'places', 'Belajar / Ilmu', 'ガク', 'まな.ぶ', 'Seorang anak (子) di bawah atap sekolah dengan tiga cahaya ilmu di atasnya (BELAJAR).', [['学生','がくせい','Pelajar'], ['大学','だいがく','Universitas']]],
  ['校', 'places', 'Sekolah', 'コウ', 'こう', 'Bangunan kayu (木) tempat para siswa saling bertukar ilmu (交) adalah SEKOLAH.', [['学校','がっこう','Sekolah'], ['校長','こうちょう','Kepala sekolah']], 'Keisei: 木 (Kayu) + 交 (Bunyi KŌ)'],
  ['本', 'places', 'Buku / Asal', 'ホン', 'もと', 'Garis tanda di pangkal akar pohon (木) menunjukkan asal-usul ilmu alias BUKU.', [['本','ほん','Buku'], ['日本','にほん','Jepang']]],
  ['何', 'places', 'Apa', 'カ', 'なに / なん', 'Orang (亻) yang memikul beban bertanya: "APA yang bisa (可) saya bantu?"', [['何','なに','Apa'], ['何人','なんにん','Berapa orang']], 'Keisei: 亻 (Orang) + 可 (Bunyi KA)'],

  // 7. LANGUAGE & COMMUNICATION (6)
  ['言', 'language', 'Berkata / Kata', 'ゲン / ゴン', 'い.う / こと', 'Gelombang suara yang keluar teratur dari mulut (口) saat seseorang BERKATA.', [['言う','いう','Berkata'], ['言葉','ことば','Kata / bahasa']]],
  ['語', 'language', 'Bahasa', 'ゴ', 'かた.る', 'Kata-kata (言) yang diucapkan lima (五) mulut (口) membentuk sebuah BAHASA.', [['日本語','にほんご','Bahasa Jepang'], ['英語','えいご','Bahasa Inggris']], 'Keisei: 言 (Kata) + 吾 (Bunyi GO)'],
  ['話', 'language', 'Berbicara / Cerita', 'ワ', 'はな.す / はなし', 'Kata-kata (言) yang meluncur lincah dari gerakan lidah (舌) saat BERBICARA.', [['話す','はなす','Berbicara'], ['電話','でんわ','Telepon']]],
  ['読', 'language', 'Membaca', 'ドク', 'よ.む', 'Mengucapkan kata-kata (言) selantang penjual (売) berita artinya MEMBACA.', [['読む','よむ','Membaca'], ['読書','どくしょ','Kegiatan membaca']]],
  ['書', 'language', 'Menulis', 'ショ', 'か.く', 'Tangan memegang kuas tegak menggoreskan tinta di atas lembaran matahari (日) untuk MENULIS.', [['書く','かく','Menulis'], ['辞書','じしょ','Kamus']]],
  ['聞', 'language', 'Mendengar / Bertanya', 'ブン / モン', 'き.く', 'Memasang telinga (耳) rapat-rapat di celah gerbang (門) untuk MENDENGAR kabar.', [['聞く','きく','Mendengar / bertanya'], ['新聞','しんぶん','Koran']], 'Keisei: 門 (Bunyi MON) + 耳 (Telinga)'],

  // 8. CORE VERBS (10)
  ['行', 'verbs', 'Pergi / Baris', 'コウ / ギョウ', 'い.く / おこな.う', 'Persimpangan empat arah jalan raya tempat orang melangkah PERGI.', [['行く','いく','Pergi'], ['銀行','ぎんこう','Bank']]],
  ['出', 'verbs', 'Keluar', 'シュツ', 'で.る / だ.す', 'Puncak tunas yang menyembul KELUAR berlapis-lapis menembus lembah.', [['出る','でる','Keluar'], ['出口','でぐち','Pintu keluar']]],
  ['入', 'verbs', 'Masuk', 'ニュウ', 'はい.る / い.れる', 'Akar tanaman atau tirai tenda yang condong mengarah MASUK ke dalam.', [['入る','はいる','Masuk'], ['入口','いりぐち','Pintu masuk']]],
  ['見', 'verbs', 'Melihat', 'ケン', 'み.る', 'Mata besar (目) yang diberi sepasang kaki (儿) berjalan berkeliling untuk MELIHAT.', [['見る','みる','Melihat'], ['花見','はなみ','Melihat sakura']]],
  ['食', 'verbs', 'Makan', 'ショク', 'た.べる', 'Di bawah tudung saji (人) tersimpan hidangan baik (良) yang siap DIMAKAN.', [['食べる','たべる','Makan'], ['食事','しょくじ','Makan / santapan']]],
  ['飲', 'verbs', 'Minum', 'イン', 'の.む', 'Menghadap sajian pangan (飠) sambil membuka mulut menganga (欠) untuk MINUM.', [['飲む','のむ','Minum'], ['飲み物','のみもの','Minuman']]],
  ['買', 'verbs', 'Membeli', 'バイ', 'か.う', 'Menjaring (罒) barang berharga dengan kerang uang (貝) artinya MEMBELI.', [['買う','かう','Membeli'], ['買い物','かいもの','Belanja']]],
  ['休', 'verbs', 'Istirahat / Libur', 'キュウ', 'やす.む', 'Seorang manusia (亻) bersandar nyaman di batang pohon (木) untuk ISTIRAHAT.', [['休む','やすむ','Beristirahat'], ['夏休み','なつやすみ','Libur musim panas']]],
  ['立', 'verbs', 'Berdiri', 'リツ', 'た.つ', 'Sosok orang merentangkan bahu dengan kedua kaki menapak tanah (一) sedang BERDIRI.', [['立つ','たつ','Berdiri'], ['国立','こくりつ','Nasional / negeri']]],
  ['会', 'verbs', 'Bertemu', 'カイ', 'あ.う', 'Di bawah satu atap besar (人), kepulan suara orang berkumpul untuk BERTEMU.', [['会う','あう','Bertemu'], ['会社','かいしゃ','Perusahaan']]],

  // 9. ADJECTIVES & CONTRASTS (10)
  ['大', 'adjectives', 'Besar', 'ダイ / タイ', 'おお.きい', 'Orang (人) yang merentangkan kedua tangannya selebar mungkin terlihat BESAR.', [['大きい','おおきい','Besar'], ['大学','だいがく','Universitas']]],
  ['小', 'adjectives', 'Kecil', 'ショウ', 'ちい.さい / こ', 'Sebatang kayu yang diraut tipis mengikis dua serpihan KECIL di kiri-kanan.', [['小さい','ちいさい','Kecil'], ['小学校','しょうがっこう','Sekolah dasar']]],
  ['高', 'adjectives', 'Tinggi / Mahal', 'コウ', 'たか.い', 'Menara gerbang istana bertingkat dua yang menjulang TINGGI dan MAHAL.', [['高い','たかい','Tinggi / mahal'], ['高校','こうこう','SMA']]],
  ['安', 'adjectives', 'Murah / Tenang', 'アン', 'やす.い', 'Perempuan (女) yang berada aman di bawah atap rumah (宀) merasa TENANG; harga pun MURAH.', [['安い','やすい','Murah'], ['安心','あんしん','Tenang / lega']]],
  ['新', 'adjectives', 'Baru', 'シン', 'あたら.しい', 'Memotong (斤) kayu pohon berdiri (親/木) menghasilkan papan segar yang masih BARU.', [['新しい','あたらしい','Baru'], ['新聞','しんぶん','Koran']]],
  ['古', 'adjectives', 'Lama / Tua', 'コ', 'ふる.い', 'Kisah yang sudah diteruskan melewati sepuluh (十) mulut generasi (口) adalah kisah LAMA.', [['古い','ふるい','Tua / lama (benda)'], ['中古','ちゅうこ','Barang bekas']], 'Induk Bunyi KO (古 → 固, 個, 枯)'],
  ['長', 'adjectives', 'Panjang / Ketua', 'チョウ', 'なが.い', 'Rambut sepuh yang terurai PANJANG berkibar melambangkan seorang KETUA.', [['長い','ながい','Panjang'], ['社長','しゃちょう','Direktur utama']]],
  ['多', 'adjectives', 'Banyak', 'タ', 'おお.い', 'Malam senja (夕) demi malam senja (夕) berlapis-lapis menandakan jumlah yang BANYAK.', [['多い','おおい','Banyak'], ['多分','たぶん','Mungkin']]],
  ['少', 'adjectives', 'Sedikit', 'ショウ', 'すく.ない / すこ.し', 'Sesuatu yang sudah kecil (小) masih diiris miring lagi sehingga tersisa SEDIKIT.', [['少し','すこし','Sedikit'], ['少ない','すくない','Jumlahnya sedikit']]],
  ['白', 'adjectives', 'Putih', 'ハク / ビャク', 'しろ / しろ.い', 'Seberkas pancaran sinar pertama di atas matahari terbit (日) tampak PUTIH bersih.', [['白い','しろい','Putih'], ['白紙','はくし','Kertas kosong']], 'Induk Bunyi HAKU (白 → 拍, 泊)']
];

function buildBlindPrompt(kanjiChar, primaryVocab) {
  const [word, hira, mean] = primaryVocab;
  // Highlight the target kanji position for Stage 3 Blind Recall
  const maskedWord = word.replace(kanjiChar, ' [ ? ] ');
  return {
    maskedWord,
    hira,
    mean,
    fullWord: word
  };
}

export const KANJI_N5_ALL = RAW_N5.map(([kanji, chapter, meaning, onyomi, kunyomi, mnemonic, vocabTuples, customKeisei], index) => {
  const kvg = kanjivgMap[kanji] || { strokes: [], elements: [], radical: kanji, phon: null };
  const rawParts = kvg.elements.length > 0 ? kvg.elements.slice(0, 3) : [kvg.radical || kanji];

  const parts = rawParts.map((glyph) => {
    const isPhon = kvg.phon && glyph === kvg.phon;
    return {
      glyph,
      role: isPhon ? 'KOMPONEN BUNYI' : 'BUSHU / UNSUR',
      name: RADICAL_NAMES_ID[glyph] || `Komponen ${glyph}`,
      type: isPhon ? 'keisei' : 'bushu'
    };
  });

  const vocab = vocabTuples.map(([word, hira, mean]) => ({ word, hira, mean }));
  const blindPrompt = buildBlindPrompt(kanji, vocabTuples[0]);

  return {
    order: index + 1,
    id: `n5-${index + 1}-${kanji}`,
    kanji,
    chapter,
    meaning,
    onyomi,
    kunyomi,
    strokes: kvg.strokes.length || 1,
    strokePaths: kvg.strokes,
    radical: kvg.radical || kanji,
    radicalName: RADICAL_NAMES_ID[kvg.radical] || `Bushu ${kvg.radical || kanji}`,
    phoneticComponent: kvg.phon,
    keiseiNote: customKeisei || (kvg.phon ? `Keisei Moji · Komponen Bunyi: ${kvg.phon}` : null),
    parts,
    mnemonic,
    vocab,
    blindPrompt
  };
});
