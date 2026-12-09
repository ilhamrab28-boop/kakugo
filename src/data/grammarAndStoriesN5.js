export const BUSHU_FAMILIES_N5 = [
  {
    id: 'gonben',
    glyph: '言',
    name: 'Kata & Bahasa (Gonben)',
    desc: 'Memberi makna komunikasi, bahasa, berbicara, atau membaca. Muncul utuh atau di sisi kiri.',
    kanjiList: ['言', '語', '話', '読', '書']
  },
  {
    id: 'ninben',
    glyph: '人 / 亻',
    name: 'Manusia & Aksi (Hito / Ninben)',
    desc: 'Bentuk dasar 人 atau bentuk samping ramping 亻; menandakan orang, posisi tubuh, atau interaksi sosial.',
    kanjiList: ['人', '休', '何', '会', '今', '入', '大', '天', '先']
  },
  {
    id: 'hi-time',
    glyph: '日',
    name: 'Matahari, Cahaya & Waktu (Hi)',
    desc: 'Menjadi inti dari penanggalan, jam, sinar terang, serta celah cahaya.',
    kanjiList: ['日', '時', '間', '白', '百', '早', '毎', '週'].filter((c) => c !== '早')
  },
  {
    id: 'ki-tree',
    glyph: '木',
    name: 'Pohon, Kayu & Bangunan (Ki)',
    desc: 'Melambangkan pohon, bahan bangunan kayu, akar buku, serta arah matahari terbit di balik pepohonan.',
    kanjiList: ['木', '本', '休', '校', '東', '新', '来']
  },
  {
    id: 'kuchi-mouth',
    glyph: '口 / 囗',
    name: 'Mulut, Pintu & Batas Wilayah',
    desc: '口 kecil berarti mulut/ucapan/lubang pintu, sedangkan 囗 besar yang mengelilingi isi berarti batas wilayah/negara.',
    kanjiList: ['口', '名', '右', '古', '言', '語', '四', '国', '円']
  },
  {
    id: 'mizu-nature',
    glyph: '水 / 雨',
    name: 'Air, Aliran & Cuaca Langit',
    desc: 'Piktograf aliran air, sungai, awan hujan, dan petir pembangkit listrik.',
    kanjiList: ['水', '川', '雨', '電', '気', '空', '山', '田']
  },
  {
    id: 'shoku-life',
    glyph: '食 / 貝',
    name: 'Pangan & Transaksi Sehari-hari',
    desc: '食/飠 berkaitan dengan makan-minum, sedangkan 貝 (kerang uang kuno) dan 車 berkaitan dengan belanja & mobilitas.',
    kanjiList: ['食', '飲', '買', '見', '車', '駅', '道', '行']
  },
  {
    id: 'ukanmuri-home',
    glyph: '宀 / 門',
    name: 'Atap Rumah, Gerbang & Gedung',
    desc: 'Atap pelindung (宀/广) dan gerbang dua daun (門) membentuk kanji tempat, ketenangan, belajar, dan mendengar.',
    kanjiList: ['安', '学', '店', '社', '間', '聞', '高']
  }
];

export const GRAMMAR_PUZZLES_N5 = [
  {
    id: 'g1-de-wo',
    level: 'JLPT N5 · Pola 01',
    translation: 'Saya membaca koran bahasa Jepang di depan stasiun.',
    audioText: '私は駅の前で日本語の新聞を読みます。',
    chunks: ['私', '駅の前', '日本語の新聞'],
    slotRoles: ['1. Topik ?', '2. Lokasi Aksi ?', '3. Objek ?'],
    predicate: '読みます。',
    expected: ['は', 'で', 'を'],
    choices: [
      { p: 'は', role: 'Topik Kalimat' },
      { p: 'で', role: 'Lokasi Aktivitas' },
      { p: 'に', role: 'Tujuan / Eksistensi' },
      { p: 'を', role: 'Objek Langsung' }
    ],
    nuanceTitle: 'Komparasi Nuansa: で (de) vs に (ni)',
    nuancePoints: [
      'Gunakan で untuk tempat suatu AKSI aktif berlangsung (駅の前で読む = membaca di depan stasiun).',
      'Gunakan に untuk titik tujuan gerak atau keberadaan statis (駅に行く = pergi ke stasiun / 駅にいる = berada di stasiun).'
    ]
  },
  {
    id: 'g2-time-ni',
    level: 'JLPT N5 · Pola 02',
    translation: 'Pada hari Minggu jam tujuh, saya bertemu teman di sekolah.',
    audioText: '日曜日の七時に学校で友だちに会います。',
    chunks: ['日曜日の七時', '学校', '友だち'],
    slotRoles: ['1. Titik Waktu ?', '2. Lokasi Aksi ?', '3. Sasaran Temu ?'],
    predicate: '会います。',
    expected: ['に', 'で', 'に'],
    choices: [
      { p: 'に', role: 'Waktu Spesifik / Sasaran' },
      { p: 'で', role: 'Lokasi Aktivitas' },
      { p: 'を', role: 'Objek Langsung' },
      { p: 'は', role: 'Topik' }
    ],
    nuanceTitle: 'Jebakan Klasik N5: 会う (Bertemu) Memakai に, Bukan を!',
    nuancePoints: [
      'Dalam bahasa Jepang, bertemu seseorang menunjukkan arah sasaran interaksi: 友だちに会う (bukan 友だちを会う).',
      'Jam dan nama hari spesifik memakai に (七時に), sedangkan waktu relatif seperti 今日 (hari ini) atau 毎日 (setiap hari) tanpa に.'
    ]
  },
  {
    id: 'g3-means-de-he',
    level: 'JLPT N5 · Pola 03',
    translation: 'Setiap hari saya pergi ke perusahaan naik kereta listrik.',
    audioText: '毎日私は電車で会社へ行きます。',
    chunks: ['毎日私', '電車', '会社'],
    slotRoles: ['1. Topik ?', '2. Alat/Transportasi ?', '3. Arah Tujuan ?'],
    predicate: '行きます。',
    expected: ['は', 'で', 'へ'],
    choices: [
      { p: 'は', role: 'Topik' },
      { p: 'で', role: 'Alat / Kendaraan' },
      { p: 'へ', role: 'Arah Gerak (dibaca e)' },
      { p: 'を', role: 'Objek' }
    ],
    nuanceTitle: 'Komparasi: 会社へ行く vs 会社に行く',
    nuancePoints: [
      'へ (dibaca "e") menekankan arah perjalanan menuju tujuan, sedangkan に menekankan titik sampainya—keduanya alami dengan 行く/来る.',
      'Partikel で selain lokasi aksi juga menandai ALAT atau KENDARAAN (電車で行く = pergi dengan kereta; 日本語で話す = bicara pakai bahasa Jepang).'
    ]
  },
  {
    id: 'g4-ga-arimasu',
    level: 'JLPT N5 · Pola 04',
    translation: 'Di luar toko ada mobil putih yang baru.',
    audioText: '店の外に新しい白い車があります。',
    chunks: ['店の外', '新しい白い車'],
    slotRoles: ['1. Titik Keberadaan ?', '2. Subjek Eksistensi ?'],
    predicate: 'あります。',
    expected: ['に', 'が'],
    choices: [
      { p: 'に', role: 'Lokasi Keberadaan Statis' },
      { p: 'が', role: 'Subjek Informasi Baru' },
      { p: 'で', role: 'Lokasi Aktivitas' },
      { p: 'を', role: 'Objek' }
    ],
    nuanceTitle: 'Komparasi: あります (Benda Mati) vs います (Makhluk Hidup)',
    nuancePoints: [
      'Keberadaan statis (ada/berada) wajib memakai lokasi + に + benda/orang + が.',
      'Gunakan あります untuk benda tak bernyawa/tumbuhan (車, 本, 花) dan います untuk manusia/hewan yang bergerak sendiri (人, 子ども, 友だち).'
    ]
  },
  {
    id: 'g5-kara-made',
    level: 'JLPT N5 · Pola 05',
    translation: 'Saya belajar bahasa Jepang dari jam sembilan pagi sampai jam dua belas.',
    audioText: '午前九時から十二時まで日本語を勉強します。',
    chunks: ['午前九時', '十二時', '日本語'],
    slotRoles: ['1. Titik Mulai ?', '2. Titik Akhir ?', '3. Objek Belajar ?'],
    predicate: '勉強します。',
    expected: ['から', 'まで', 'を'],
    choices: [
      { p: 'から', role: 'Dari (Waktu/Tempat)' },
      { p: 'まで', role: 'Sampai (Batas)' },
      { p: 'を', role: 'Objek Langsung' },
      { p: 'に', role: 'Titik Waktu' }
    ],
    nuanceTitle: 'Pasangan Rentang: ~から ~まで',
    nuancePoints: [
      'から menandai titik awal waktu maupun ruang (九時から = dari jam 9; 東京から = dari Tokyo).',
      'まで menandai batas akhir (十二時まで = sampai jam 12; 駅まで歩く = berjalan sampai stasiun).'
    ]
  },
  {
    id: 'g6-to-mo',
    level: 'JLPT N5 · Pola 06',
    translation: 'Saya membeli air dan makanan bersama ibu.',
    audioText: '母と水と食べ物を買います。',
    chunks: ['母', '水', '食べ物'],
    slotRoles: ['1. Bersama Siapa ?', '2. Dan (Kata Benda) ?', '3. Objek Beli ?'],
    predicate: '買います。',
    expected: ['と', 'と', 'を'],
    choices: [
      { p: 'と', role: 'Bersama / Dan (Lengkap)' },
      { p: 'を', role: 'Objek Langsung' },
      { p: 'で', role: 'Lokasi / Alat' },
      { p: 'が', role: 'Subjek' }
    ],
    nuanceTitle: 'Dua Fungsi Utama Partikel と (to)',
    nuancePoints: [
      'Setelah orang + kata kerja aksi, と berarti "bersama dengan" (母と買う = membeli bersama ibu).',
      'Di antara dua kata benda, と berarti "dan" untuk daftar lengkap (水と食べ物 = air dan makanan).Catatan: と tidak bisa menggabungkan dua kalimat/kata kerja!'
    ]
  }
];

export const CONJUGATION_DRILLS_N5 = [
  { verb: '食べる', hira: 'たべる (Makan)', group: 'Grup 2 · Ichidan', targetForm: 'Negatif (Nai-Form)', ruleHint: 'Ichidan: Buang る, langsung tambah ない.', options: ['食べない', '食べらない', '食わない', '食べます'], answer: '食べない' },
  { verb: '見る', hira: 'みる (Melihat)', group: 'Grup 2 · Ichidan', targetForm: 'Lampau Sopan (Mashita)', ruleHint: 'Ichidan: Buang る, tambah ました.', options: ['見ました', '見りました', '見いた', '見ません'], answer: '見ました' },
  { verb: '読む', hira: 'よむ (Membaca)', group: 'Grup 1 · Godan (-mu)', targetForm: 'Sambung (Te-Form)', ruleHint: 'Akhiran む / ぶ / ぬ melebur menjadi んで.', options: ['読んで', '読いて', '読みて', '読って'], answer: '読んで' },
  { verb: '飲む', hira: 'のむ (Minum)', group: 'Grup 1 · Godan (-mu)', targetForm: 'Negatif Biasa (Nai-Form)', ruleHint: 'Godan: Ubah vokal u → a (む → ま) + ない.', options: ['飲まない', '飲ない', '飲めない', '飲みない'], answer: '飲まない' },
  { verb: '書く', hira: 'かく (Menulis)', group: 'Grup 1 · Godan (-ku)', targetForm: 'Sambung (Te-Form)', ruleHint: 'Akhiran く berubah menjadi いて (kecuali 行く).', options: ['書いて', '書って', '書んで', '書きて'], answer: '書いて' },
  { verb: '行く', hira: 'いく (Pergi)', group: 'Grup 1 · Pengecualian', targetForm: 'Sambung (Te-Form)', ruleHint: 'Pengecualian wajib N5: 行く menjadi 行って (bukan 行いて)!', options: ['行って', '行いて', '行きて', '行んで'], answer: '行って' },
  { verb: '買う', hira: 'かう (Membeli)', group: 'Grup 1 · Godan (-u)', targetForm: 'Negatif Biasa (Nai-Form)', ruleHint: 'Akhiran vokal う berubah menjadi わ (bukan あ!) + ない.', options: ['買わない', '買あない', '買ない', '買いません'], answer: '買わない' },
  { verb: '話す', hira: 'はなす (Berbicara)', group: 'Grup 1 · Godan (-su)', targetForm: 'Sambung (Te-Form)', ruleHint: 'Akhiran す berubah menjadi して.', options: ['話して', '話って', '話いて', '話んで'], answer: '話して' },
  { verb: '来る', hira: 'くる (Datang)', group: 'Grup 3 · Irregular', targetForm: 'Sopan (Masu-Form)', ruleHint: 'Kata kerja tak beraturan: 来る (kuru) berubah bunyi menjadi 来ます (kimasu)!', options: ['来ます (きます)', '来ます (くます)', '来ります', '来ない (こない)'], answer: '来ます (きます)' },
  { verb: '高い', hira: 'たかい (Tinggi / Mahal)', group: 'Kata Sifat-i (形容詞)', targetForm: 'Bentuk Negatif', ruleHint: 'Kata sifat-i: Ubah い terakhir menjadi くない.', options: ['高くない', '高いじゃない', '高かない', '高くなかった'], answer: '高くない' }
];

export const IMMERSION_STORIES_N5 = [
  {
    id: 'story-1-morning',
    title: 'Bab 1 — Pagi di Kedai Kopi Stasiun',
    levelTag: 'Level Awal N5 · 92% Kosakata Inti (i + 1)',
    audioText: '毎朝、私は駅の前の店で日本語の新聞を読みます。日曜日は家でゆっくり休みます。',
    translationId: 'Setiap pagi, saya membaca koran bahasa Jepang di kedai depan stasiun. Hari Minggu saya beristirahat santai di rumah.',
    quizQuestion: 'Kapan dan di mana pembicara beristirahat dengan santai?',
    quizOptions: [
      { id: 'a', text: 'Setiap pagi di dalam kereta listrik', correct: false },
      { id: 'b', text: 'Pada hari Minggu di rumah', correct: true },
      { id: 'c', text: 'Pada hari Sabtu di perusahaan', correct: false }
    ],
    tokens: [
      { key: 's1-1', word: '毎朝', ruby: 'まいあさ', kanjiChars: ['毎', '朝'], mean: 'Setiap pagi', bushu: '毎 (Setiap) + 朝 (Pagi)' },
      { type: 'plain', text: '、' },
      { key: 's1-2', word: '私', ruby: 'わたし', kanjiChars: ['私'], mean: 'Saya', bushu: '禾 (Padi) + 厶 (Pribadi)' },
      { type: 'particle', text: 'は' },
      { key: 's1-3', word: '駅', ruby: 'えき', kanjiChars: ['駅'], mean: 'Stasiun', bushu: '馬 (Kuda) + 尺 (Ukuran)' },
      { type: 'particle', text: 'の' },
      { key: 's1-4', word: '前', ruby: 'まえ', kanjiChars: ['前'], mean: 'Depan', bushu: '月 + 刂 (Memotong maju ke depan)' },
      { type: 'particle', text: 'の' },
      { key: 's1-5', word: '店', ruby: 'みせ', kanjiChars: ['店'], mean: 'Toko / Kedai', bushu: '广 (Atap bangunan) + 占 (Bunyi TEN)' },
      { type: 'particle', text: 'で' },
      { key: 's1-6', word: '日本語', ruby: 'にほんご', kanjiChars: ['日', '本', '語'], mean: 'Bahasa Jepang', bushu: '語 = 言 (Kata) + 五 (Bunyi GO) + 口 (Mulut)' },
      { type: 'particle', text: 'の' },
      { key: 's1-7', word: '新聞', ruby: 'しんぶん', kanjiChars: ['新', '聞'], mean: 'Koran / Surat kabar', bushu: '新 (Baru) + 聞 (門 Gerbang + 耳 Telinga)' },
      { type: 'particle', text: 'を' },
      { key: 's1-8', word: '読みます', ruby: 'よみます', kanjiChars: ['読'], mean: 'Membaca', bushu: '読 = 言 (Kata) + 売 (Lantang)' },
      { type: 'plain', text: '。' },
      { key: 's1-9', word: '日曜日', ruby: 'にちようび', kanjiChars: ['日'], mean: 'Hari Minggu', bushu: '日 (Matahari / Hari)' },
      { type: 'particle', text: 'は' },
      { key: 's1-10', word: '家', ruby: 'いえ', kanjiChars: ['家'], mean: 'Rumah (+1 Kata Konteks)', bushu: '宀 (Atap rumah) + 豕' },
      { type: 'particle', text: 'で' },
      { key: 's1-11', word: 'ゆっくり', ruby: '', kanjiChars: [], mean: 'Dengan santai / perlahan', bushu: 'Adverbia Hiragana N5' },
      { key: 's1-12', word: '休みます', ruby: 'やすみます', kanjiChars: ['休'], mean: 'Beristirahat', bushu: '休 = 亻 (Orang) + 木 (Pohon)' },
      { type: 'plain', text: '。' }
    ]
  },
  {
    id: 'story-2-campus',
    title: 'Bab 2 — Teman Baru di Universitas',
    levelTag: 'Level Menengah N5 · Angka, Sekolah & Bahasa',
    audioText: '私の大学は東京の東にあります。今日、学校の近くで外国の友だちに会いました。一緒に安い店で昼ご飯を食べました。',
    translationId: 'Universitas saya berada di sebelah timur Tokyo. Hari ini saya bertemu teman dari luar negeri di dekat sekolah. Kami makan siang bersama di kedai yang murah.',
    quizQuestion: 'Bagaimana harga kedai tempat mereka makan siang bersama?',
    quizOptions: [
      { id: 'a', text: 'Sangat mahal (高い)', correct: false },
      { id: 'b', text: 'Murah (安い)', correct: true },
      { id: 'c', text: 'Tutup karena hujan', correct: false }
    ],
    tokens: [
      { key: 's2-1', word: '私', ruby: 'わたし', kanjiChars: ['私'], mean: 'Saya', bushu: '禾 + 厶' },
      { type: 'particle', text: 'の' },
      { key: 's2-2', word: '大学', ruby: 'だいがく', kanjiChars: ['大', '学'], mean: 'Universitas', bushu: '大 (Besar) + 学 (Belajar: 子 Anak di bawah atap)' },
      { type: 'particle', text: 'は' },
      { key: 's2-3', word: '東京', ruby: 'とうきょう', kanjiChars: ['東'], mean: 'Tokyo', bushu: '東 (Timur: 日 Matahari di balik 木 Pohon)' },
      { type: 'particle', text: 'の' },
      { key: 's2-4', word: '東', ruby: 'ひがし', kanjiChars: ['東'], mean: 'Sebelah timur', bushu: '日 + 木' },
      { type: 'particle', text: 'に' },
      { key: 's2-5', word: 'あります', ruby: '', kanjiChars: [], mean: 'Ada / berada (benda/tempat)', bushu: 'Kata kerja eksistensi N5' },
      { type: 'plain', text: '。' },
      { key: 's2-6', word: '今日', ruby: 'きょう', kanjiChars: ['今', '日'], mean: 'Hari ini (bacaan khusus!)', bushu: '今 (Sekarang) + 日 (Hari)' },
      { type: 'plain', text: '、' },
      { key: 's2-7', word: '学校', ruby: 'がっこう', kanjiChars: ['学', '校'], mean: 'Sekolah / Kampus', bushu: '学 + 校 (木 Kayu + 交 Bunyi KŌ)' },
      { type: 'particle', text: 'の' },
      { key: 's2-8', word: '近く', ruby: 'ちかく', kanjiChars: ['近'], mean: 'Di dekat (+1 Konteks)', bushu: '辶 (Jalan) + 斤' },
      { type: 'particle', text: 'で' },
      { key: 's2-9', word: '外国', ruby: 'がいこく', kanjiChars: ['外', '国'], mean: 'Luar negeri', bushu: '外 (Luar) + 国 (囗 Batas + 玉 Permata)' },
      { type: 'particle', text: 'の' },
      { key: 's2-10', word: '友だち', ruby: 'ともだち', kanjiChars: ['友'], mean: 'Teman', bushu: '友 (Dua tangan berjabat)' },
      { type: 'particle', text: 'に' },
      { key: 's2-11', word: '会いました', ruby: 'あいました', kanjiChars: ['会'], mean: 'Telah bertemu', bushu: '会 (Berkumpul di bawah satu atap 人)' },
      { type: 'plain', text: '。' },
      { key: 's2-12', word: '一緒に', ruby: 'いっしょに', kanjiChars: ['一'], mean: 'Bersama-sama (+1 Konteks)', bushu: '一 (Satu)' },
      { key: 's2-13', word: '安い', ruby: 'やすい', kanjiChars: ['安'], mean: 'Murah', bushu: '宀 (Atap) + 女 (Perempuan tenang)' },
      { key: 's2-14', word: '店', ruby: 'みせ', kanjiChars: ['店'], mean: 'Kedai / Toko', bushu: '广 + 占' },
      { type: 'particle', text: 'で' },
      { key: 's2-15', word: '昼ご飯', ruby: 'ひるごはん', kanjiChars: [], mean: 'Makan siang', bushu: 'Kosakata pangan N5' },
      { type: 'particle', text: 'を' },
      { key: 's2-16', word: '食べました', ruby: 'たべました', kanjiChars: ['食'], mean: 'Telah makan', bushu: '食 (人 Tudung + 良 Baik)' },
      { type: 'plain', text: '。' }
    ]
  },
  {
    id: 'story-3-trip',
    title: 'Bab 3 — Perjalanan Kereta Melihat Gunung & Sungai',
    levelTag: 'Level Mahir N5 · Alam, Waktu & Belanja',
    audioText: '先週の土曜日、父と母と電車で北の山へ行きました。空は青くて、川の水はとてもきれいでした。母は白い花を三つ買いました。',
    translationId: 'Sabtu minggu lalu, bersama ayah dan ibu saya pergi ke gunung utara naik kereta listrik. Langitnya biru, dan air sungainya sangat jernih. Ibu membeli tiga tangkai bunga putih.',
    quizQuestion: 'Berapa banyak bunga putih yang dibeli oleh Ibu?',
    quizOptions: [
      { id: 'a', text: 'Tiga tangkai (三つ)', correct: true },
      { id: 'b', text: 'Lima tangkai (五つ)', correct: false },
      { id: 'c', text: 'Sepuluh tangkai (十)', correct: false }
    ],
    tokens: [
      { key: 's3-1', word: '先週', ruby: 'せんしゅう', kanjiChars: ['先', '週'], mean: 'Minggu lalu', bushu: '先 (Terdahulu) + 週 (辶 Jalan + 周)' },
      { type: 'particle', text: 'の' },
      { key: 's3-2', word: '土曜日', ruby: 'どようび', kanjiChars: ['土', '日'], mean: 'Hari Sabtu', bushu: '土 (Tanah) + 日 (Hari)' },
      { type: 'plain', text: '、' },
      { key: 's3-3', word: '父', ruby: 'ちち', kanjiChars: ['父'], mean: 'Ayah', bushu: '父 (Ayah)' },
      { type: 'particle', text: 'と' },
      { key: 's3-4', word: '母', ruby: 'はは', kanjiChars: ['母'], mean: 'Ibu', bushu: '母 (Ibu)' },
      { type: 'particle', text: 'と' },
      { key: 's3-5', word: '電車', ruby: 'でんしゃ', kanjiChars: ['電', '車'], mean: 'Kereta listrik', bushu: '電 (雨 Hujan + Petir) + 車 (Roda kendaraan)' },
      { type: 'particle', text: 'で' },
      { key: 's3-6', word: '北', ruby: 'きた', kanjiChars: ['北'], mean: 'Utara', bushu: '北 (Dua orang saling memunggungi)' },
      { type: 'particle', text: 'の' },
      { key: 's3-7', word: '山', ruby: 'やま', kanjiChars: ['山'], mean: 'Gunung', bushu: '山 (Tiga puncak gunung)' },
      { type: 'particle', text: 'へ' },
      { key: 's3-8', word: '行きました', ruby: 'いきました', kanjiChars: ['行'], mean: 'Telah pergi', bushu: '行 (Persimpangan jalan)' },
      { type: 'plain', text: '。' },
      { key: 's3-9', word: '空', ruby: 'そら', kanjiChars: ['空'], mean: 'Langit', bushu: '穴 (Kubah) + 工 (Bunyi KŪ)' },
      { type: 'particle', text: 'は' },
      { key: 's3-10', word: '青くて', ruby: 'あおくて', kanjiChars: [], mean: 'Biru dan...', bushu: 'Konjugasi Te-form kata sifat' },
      { type: 'plain', text: '、' },
      { key: 's3-11', word: '川', ruby: 'かわ', kanjiChars: ['川'], mean: 'Sungai', bushu: '川 (Tiga arus sungai)' },
      { type: 'particle', text: 'の' },
      { key: 's3-12', word: '水', ruby: 'みず', kanjiChars: ['水'], mean: 'Air', bushu: '水 (Arus & percikan air)' },
      { type: 'particle', text: 'は' },
      { key: 's3-13', word: 'とてもきれいでした', ruby: '', kanjiChars: [], mean: 'Sangat jernih / indah (lampau)', bushu: 'Kata sifat-na lampau sopan' },
      { type: 'plain', text: '。' },
      { key: 's3-14', word: '母', ruby: 'はは', kanjiChars: ['母'], mean: 'Ibu', bushu: '母' },
      { type: 'particle', text: 'は' },
      { key: 's3-15', word: '白い', ruby: 'しろい', kanjiChars: ['白'], mean: 'Putih', bushu: '白 (Sinar matahari terbit)' },
      { key: 's3-16', word: '花', ruby: 'はな', kanjiChars: ['花'], mean: 'Bunga', bushu: '艹 (Tumbuhan) + 化 (Bunyi KA)' },
      { type: 'particle', text: 'を' },
      { key: 's3-17', word: '三つ', ruby: 'みっつ', kanjiChars: ['三'], mean: 'Tiga buah', bushu: '三 (Tiga garis)' },
      { key: 's3-18', word: '買いました', ruby: 'かいました', kanjiChars: ['買'], mean: 'Telah membeli', bushu: '罒 (Jaring) + 貝 (Kerang uang)' },
      { type: 'plain', text: '。' }
    ]
  }
];
