export const KANA_ROWS = [
  {
    title: 'Baris Vokal Dasar (A-I-U-E-O)',
    tip: 'Perhatikan di font Kyōkasho, tarikan garis lebih luwes seperti kuas/pensil asli dibanding font komputer.',
    items: [
      { hira: 'あ', kata: 'ア', romaji: 'a', note: 'Asal dari kanji 安 (aman)' },
      { hira: 'い', kata: 'イ', romaji: 'i', note: 'Dua garis sejajar melengkung' },
      { hira: 'う', kata: 'ウ', romaji: 'u', note: 'Titik atas dulu, baru lengkung' },
      { hira: 'え', kata: 'エ', romaji: 'e', note: 'Katakana エ mirip huruf I kapital / perkakas 工' },
      { hira: 'お', kata: 'オ', romaji: 'o', note: 'Satu tarikan simpul lembut, titik di kanan' }
    ]
  },
  {
    title: 'Pasangan Kana Mirip yang Sering Tertukar',
    tip: 'Gunakan arah tarikan awal (muscle memory) untuk membedakan pasangan Katakana & Hiragana ini!',
    items: [
      { hira: 'き', kata: 'キ', romaji: 'ki', note: 'Di tulisan tangan (Kyōkasho), perut bawah き TIDAK menyambung!' },
      { hira: 'さ', kata: 'サ', romaji: 'sa', note: 'Sama seperti き, perut bawah さ terpisah saat ditulis tangan' },
      { hira: 'し', kata: 'シ', romaji: 'shi', note: 'シ ditarik mendatar dari KIRI ke kanan bawah (seperti流れる)' },
      { hira: 'つ', kata: 'ツ', romaji: 'tsu', note: 'ツ ditarik menurun dari ATAS ke kiri bawah' },
      { hira: 'そ', kata: 'ソ', romaji: 'so', note: 'ソ dimulai dari atas turun ke bawah (mirip ツ tapi 2 garis)' },
      { hira: 'ん', kata: 'ン', romaji: 'n', note: 'ン dimulai mendatar dari kiri lalu naik ke kanan atas (mirip シ)' }
    ]
  }
];

export const KANA_SKIP_QUIZ = [
  {
    prompt: 'きょうと (シティー)',
    question: 'Pilih cara baca yang tepat (perhatikan perbedaan シ vs ツ dan vokal panjang):',
    options: ['Kyōto Shitī', 'Kiyoto Tsuiti', 'Kyōto Tsuitī', 'Kiyōtoonsiti'],
    answer: 'Kyōto Shitī'
  },
  {
    prompt: 'しんぶん を よみます',
    question: 'Apa bunyi kalimat Hiragana di atas?',
    options: ['Shinbun o yomimasu', 'Sobun wo nomimasu', 'Shinbun ni ikimasu', 'Shimbun ga arimasu'],
    answer: 'Shinbun o yomimasu'
  },
  {
    prompt: 'ソン・ツアーズ',
    question: 'Perhatikan ソ (so) vs ン (n) serta ツ (tsu):',
    options: ['Son Tsuāzu', 'Nso Shiāzu', 'Soo Tsuazu', 'Non Shiāzu'],
    answer: 'Son Tsuāzu'
  }
];

export const KANJI_LESSONS = [
  {
    id: 'sei-clear',
    kanji: '清',
    meaning: 'Jernih / Murni',
    jlpt: 'N5–N4 Keisei Core',
    strokes: 11,
    strokeTip: 'Tulis 3 titik air (氵) di kiri dari atas ke bawah terlebih dahulu, lalu komponen 青 (atas dulu baru 月 di bawah).',
    startDot: { x: 62, y: 66 },
    onyomi: 'セイ (SEI)',
    kunyomi: 'きよ.い (kiyo-i)',
    keiseiSound: 'SEI (青)',
    keiseiFamily: [
      { char: '青', read: 'SEI', mean: 'Biru / Hijau' },
      { char: '清', read: 'SEI', mean: 'Jernih (Air 氵)', active: true },
      { char: '晴', read: 'SEI', mean: 'Cerah (Matahari 日)' },
      { char: '精', read: 'SEI', mean: 'Energi / Sari (Beras 米)' }
    ],
    parts: [
      { role: 'BUSHU ARTI', glyph: '氵', name: 'Air (Sanzui)', type: 'bushu' },
      { role: 'KOMPONEN BUNYI', glyph: '青', name: 'Biru · Bunyi SEI', type: 'keisei' }
    ],
    mnemonic: 'Air (氵) yang berwarna kebiruan (青) sangat JERNIH (清) dan otomatis mewarisi cara baca On\'yomi "SEI".',
    blindPromptTarget: '[せい]すい',
    blindPromptAudio: 'せいすい',
    blindPromptMeaning: 'Air jernih / mata air (清水)',
    vocab: [
      { word: '清水', hira: 'せいすい', mean: 'Air jernih / mata air', tag: 'On\'yomi SEI' },
      { word: '清い', hira: 'きよい', mean: 'Murni / bersih', tag: 'Kun\'yomi' }
    ]
  },
  {
    id: 'go-language',
    kanji: '語',
    meaning: 'Bahasa / Kata',
    jlpt: 'JLPT N5 · Wajib',
    strokes: 14,
    strokeTip: 'Jangan lihat sebagai 14 garis! Tulis blok kiri 言 (7 goresan), lalu kanan atas 五 (4 goresan), tutup dengan 口 (3 goresan).',
    startDot: { x: 68, y: 54 },
    onyomi: 'ゴ (GO)',
    kunyomi: 'かた.る (kata-ru)',
    keiseiSound: 'GO (五 + 口 = 吾)',
    keiseiFamily: [
      { char: '五', read: 'GO', mean: 'Lima' },
      { char: '吾', read: 'GO', mean: 'Diriku' },
      { char: '語', read: 'GO', mean: 'Bahasa (Kata 言)', active: true },
      { char: '悟', read: 'GO', mean: 'Sadar (Hati 忄)' }
    ],
    parts: [
      { role: 'BUSHU ARTI', glyph: '言', name: 'Kata (Gonben)', type: 'bushu' },
      { role: 'KOMPONEN BUNYI', glyph: '五', name: 'Lima · Bunyi GO', type: 'keisei' },
      { role: 'BUSHU PENDUKUNG', glyph: '口', name: 'Mulut (Kuchi)', type: 'bushu' }
    ],
    mnemonic: 'Ucapan (言) yang keluar dari lima (五) mulut (口) membentuk BAHASA (語) dan berbunyi "GO".',
    blindPromptTarget: 'にほん[ご]',
    blindPromptAudio: 'にほんご',
    blindPromptMeaning: 'Bahasa Jepang (日本語)',
    vocab: [
      { word: '日本語', hira: 'にほんご', mean: 'Bahasa Jepang', tag: 'JLPT N5 Core' },
      { word: '英語', hira: 'えいご', mean: 'Bahasa Inggris', tag: 'JLPT N5 Core' },
      { word: '物語', hira: 'ものがたり', mean: 'Cerita / kisah', tag: 'Kun\'yomi' }
    ]
  },
  {
    id: 'kyuu-rest',
    kanji: '休',
    meaning: 'Istirahat / Libur',
    jlpt: 'JLPT N5 · Dasar',
    strokes: 6,
    strokeTip: 'Mulai dari radikal orang (亻) di sisi kiri (miring lalu tegak), lanjutkan pohon (木: mendatar, tegak, sapu kiri, sapu kanan).',
    startDot: { x: 72, y: 56 },
    onyomi: 'キュウ (KYŪ)',
    kunyomi: 'やす.む (yasu-mu)',
    keiseiSound: 'Ideografis (会意文字)',
    keiseiFamily: [
      { char: '人', read: 'JIN / hito', mean: 'Orang (Dasar)' },
      { char: '木', read: 'MOKU / ki', mean: 'Pohon (Dasar)' },
      { char: '休', read: 'KYŪ / yasu', mean: 'Istirahat', active: true },
      { char: '体', read: 'TAI / karada', mean: 'Tubuh (亻+ 本)' }
    ],
    parts: [
      { role: 'BUSHU ARTI', glyph: '亻', name: 'Orang (Ninben)', type: 'bushu' },
      { role: 'BUSHU ARTI', glyph: '木', name: 'Pohon (Ki)', type: 'bushu' }
    ],
    mnemonic: 'Seorang manusia (亻) bersandar di bawah pohon rindang (木) untuk BERISTIRAHAT (休).',
    blindPromptTarget: '[やす]みの日',
    blindPromptAudio: 'やすみのひ',
    blindPromptMeaning: 'Hari libur (休みの日)',
    vocab: [
      { word: '休む', hira: 'やすむ', mean: 'Beristirahat / libur', tag: 'Kata Kerja N5' },
      { word: '夏休み', hira: 'なつやすみ', mean: 'Liburan musim panas', tag: 'Kosakata N5' },
      { word: '休日', hira: 'きゅうじつ', mean: 'Hari libur resmi', tag: 'On\'yomi KYŪ' }
    ]
  },
  {
    id: 'doku-read',
    kanji: '読',
    meaning: 'Membaca',
    jlpt: 'JLPT N5 · Wajib',
    strokes: 14,
    strokeTip: 'Blok kiri 言 (kata) ditulis ramping, lalu kanan 売 (士 di atas, 冖 tudung, dan 儿 dua kaki di bawah).',
    startDot: { x: 68, y: 54 },
    onyomi: 'ドク (DOKU)',
    kunyomi: 'よ.む (yo-mu)',
    keiseiSound: 'DOKU / TOKU (売)',
    keiseiFamily: [
      { char: '言', read: 'GEN / i-u', mean: 'Kata / Ucapan' },
      { char: '売', read: 'BAI / u-ru', mean: 'Menjual' },
      { char: '読', read: 'DOKU / yo-mu', mean: 'Membaca', active: true },
      { char: '続', read: 'ZOKU / tsuzu-ku', mean: 'Berlanjut (糸+売)' }
    ],
    parts: [
      { role: 'BUSHU ARTI', glyph: '言', name: 'Kata (Gonben)', type: 'bushu' },
      { role: 'KOMPONEN KANAN', glyph: '売', name: 'Menjual / Suara Lantang', type: 'keisei' }
    ],
    mnemonic: 'Mengucapkan kata-kata (言) selantang pedagang yang menjual (売) koran artinya MEMBACA (読).',
    blindPromptTarget: 'しんぶんを[よ]む',
    blindPromptAudio: 'しんぶんをよむ',
    blindPromptMeaning: 'Membaca koran (新聞を読む)',
    vocab: [
      { word: '読む', hira: 'よむ', mean: 'Membaca', tag: 'Kata Kerja N5' },
      { word: '読書', hira: 'どくしょ', mean: 'Kegiatan membaca buku', tag: 'On\'yomi DOKU' }
    ]
  },
  {
    id: 'shoku-eat',
    kanji: '食',
    meaning: 'Makan / Makanan',
    jlpt: 'JLPT N5 · Wajib',
    strokes: 9,
    strokeTip: 'Mulai dari atap segitiga 人 di atas, titik pendek di bawah atap, lalu bagian 良 di tengah-bawah.',
    startDot: { x: 138, y: 44 },
    onyomi: 'ショク (SHOKU)',
    kunyomi: 'た.べる (ta-beru)',
    keiseiSound: 'Akar Bushu Pangan (食)',
    keiseiFamily: [
      { char: '食', read: 'SHOKU / ta-beru', mean: 'Makan (Dasar)', active: true },
      { char: '飲', read: 'IN / no-mu', mean: 'Minum (飠+欠)' },
      { char: '飯', read: 'HAN / meshi', mean: 'Nasi / Makan (飠+反)' },
      { char: '館', read: 'KAN', mean: 'Gedung / Penginapan' }
    ],
    parts: [
      { role: 'ATAP PELINDUNG', glyph: '人', name: 'Atap / Tutup Saji', type: 'bushu' },
      { role: 'KOMPONEN INTI', glyph: '良', name: 'Baik / Lezat (Rō)', type: 'keisei' }
    ],
    mnemonic: 'Di bawah tudung saji (人) tersimpan sajian yang baik (良) untuk DIMAKAN (食).',
    blindPromptTarget: 'あさごはんを[た]べる',
    blindPromptAudio: 'あさごはんをたべる',
    blindPromptMeaning: 'Makan sarapan (朝ご飯を食べる)',
    vocab: [
      { word: '食べる', hira: 'たべる', mean: 'Makan', tag: 'Kata Kerja N5' },
      { word: '食事', hira: 'しょくじ', mean: 'Santapan / makan bersama', tag: 'On\'yomi SHOKU' },
      { word: '食堂', hira: 'しょくどう', mean: 'Kantin / ruang makan', tag: 'JLPT N5' }
    ]
  }
];

export const BUSHU_TREES = {
  sanzui: {
    glyph: '氵',
    name: 'Air (Sanzui / 水)',
    desc: 'Bentuk 3 tetes air di sisi kiri; memberi makna cairan, aliran, cuaca, atau kebersihan.',
    nodes: [
      { char: '水', read: 'みず / スイ', mean: 'Air (Bentuk Dasar)', vocab: '水曜日 (Hari Rabu)' },
      { char: '洗', read: 'あら.う / セン', mean: 'Mencuci (+ 先 Dulu)', vocab: '手洗い (Cuci tangan)' },
      { char: '泳', read: 'およ.ぐ / エイ', mean: 'Berenang (+ 永 Panjang)', vocab: '泳ぐ (Berenang)' },
      { char: '清', read: 'きよ.い / セイ', mean: 'Jernih (+ 青 SEI)', vocab: '清水 (Air jernih)' },
      { char: '海', read: 'うみ / カイ', mean: 'Laut (+ 毎 Setiap)', vocab: '海外 (Luar negeri)' }
    ]
  },
  gonben: {
    glyph: '言',
    name: 'Kata / Ucapan (Gonben)',
    desc: 'Muncul pada kanji yang berkaitan dengan bahasa, komunikasi, membaca, atau berdiskusi.',
    nodes: [
      { char: '言', read: 'い.う / ゲン', mean: 'Berkata (Bentuk Dasar)', vocab: '言葉 (Kata/Bahasa)' },
      { char: '話', read: 'はな.す / ワ', mean: 'Berbicara (+ 舌 Lidah)', vocab: '電話 (Telepon)' },
      { char: '語', read: 'かた.る / ゴ', mean: 'Bahasa (+ 五 + 口)', vocab: '日本語 (Bahasa Jepang)' },
      { char: '読', read: 'よ.む / ドク', mean: 'Membaca (+ 売 Lantang)', vocab: '新聞を読む (Baca koran)' }
    ]
  },
  ninben: {
    glyph: '亻',
    name: 'Orang (Ninben / 人)',
    desc: 'Bentuk ramping 人 di sisi kiri; menandakan posisi, tindakan, atau kondisi manusia.',
    nodes: [
      { char: '人', read: 'ひと / ジン', mean: 'Orang (Bentuk Dasar)', vocab: '日本人 (Orang Jepang)' },
      { char: '休', read: 'やす.む / キュウ', mean: 'Istirahat (+ 木 Pohon)', vocab: '夏休み (Libur musim panas)' },
      { char: '体', read: 'からだ / タイ', mean: 'Tubuh (+ 本 Inti)', vocab: '体 (Tubuh)' },
      { char: '何', read: 'なに / カ', mean: 'Apa (+ 可 Bisa)', vocab: '何時 (Jam berapa)' }
    ]
  },
  shokuhen: {
    glyph: '食',
    name: 'Pangan / Makan (Shoku)',
    desc: 'Menjadi induk untuk semua kosakata makan, minum, nasi, dan jamuan.',
    nodes: [
      { char: '食', read: 'た.べる / ショク', mean: 'Makan (Bentuk Dasar)', vocab: '食べる (Makan)' },
      { char: '飲', read: 'の.む / イン', mean: 'Minum (+ 欠 Menganga)', vocab: '飲み物 (Minuman)' },
      { char: '飯', read: 'めし / ハン', mean: 'Nasi / Santapan', vocab: '朝ご飯 (Sarapan)' }
    ]
  }
};

export const GRAMMAR_PUZZLES = [
  {
    id: 'g-station-read',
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
    nuanceTitle: 'Komparasi Nuansa: で vs に untuk Tempat',
    nuancePoints: [
      'Gunakan で (de) untuk lokasi tempat suatu AKSI berlangsung (駅の前で読む = membaca di depan stasiun).',
      'Gunakan に (ni) untuk titik arah tujuan atau keberadaan statis (駅に行く = pergi ke stasiun / 駅にいる = ada di stasiun).'
    ]
  },
  {
    id: 'g-sunday-rest',
    translation: 'Pada hari Minggu, saya beristirahat di rumah.',
    audioText: '日曜日に家で休みます。',
    chunks: ['日曜日', '家'],
    slotRoles: ['1. Waktu Spesifik ?', '2. Lokasi Aktivitas ?'],
    predicate: '休みます。',
    expected: ['に', 'で'],
    choices: [
      { p: 'に', role: 'Titik Waktu / Hari' },
      { p: 'で', role: 'Lokasi Aktivitas' },
      { p: 'を', role: 'Objek Langsung' },
      { p: 'へ', role: 'Arah Gerak' }
    ],
    nuanceTitle: 'Komparasi Waktu: Kapan Memakai に?',
    nuancePoints: [
      'Waktu spesifik pada kalender/jam (日曜日, 七時) memakai partikel に.',
      'Waktu relatif yang berubah tergantung hari ini (毎朝 setiap pagi, 今日 hari ini, 明日 besok) TIDAK memakai に!'
    ]
  }
];

export const CONJUGATION_DRILLS = [
  {
    verb: '食べる',
    hira: 'たべる (Makan)',
    group: 'Grup 2 · Ichidan (Ru-Verb)',
    targetForm: 'Bentuk Negatif (Nai-Form)',
    ruleHint: 'Grup 2 (Ichidan): Cukup buang る di akhir, lalu tempelkan ない.',
    options: ['食べない', '食べらない', '食わない', '食べます'],
    answer: '食べない'
  },
  {
    verb: '読む',
    hira: 'よむ (Membaca)',
    group: 'Grup 1 · Godan (U-Verb)',
    targetForm: 'Bentuk Sambung (Te-Form)',
    ruleHint: 'Akhiran む / ぶ / ぬ mengalami perubahan bunyi sengau menjadi んで.',
    options: ['読いて', '読んで', '読みて', '読って'],
    answer: '読んで'
  },
  {
    verb: '休む',
    hira: 'やすむ (Istirahat)',
    group: 'Grup 1 · Godan (U-Verb)',
    targetForm: 'Bentuk Lampau (Ta-Form)',
    ruleHint: 'Sama seperti Te-form! Akhiran む berubah menjadi んだ untuk bentuk lampau.',
    options: ['休んだ', '休いた', '休みた', '休った'],
    answer: '休んだ'
  },
  {
    verb: '行く',
    hira: 'いく (Pergi)',
    group: 'Grup 1 · Pengecualian Khusus',
    targetForm: 'Bentuk Sambung (Te-Form)',
    ruleHint: 'Pengecualian terkenal N5: 行く TIDAK menjadi 行いて, melainkan 行って!',
    options: ['行って', '行いて', '行きて', '行んで'],
    answer: '行って'
  }
];

export const IMMERSION_STORIES = [
  {
    id: 'story-morning-cafe',
    title: 'Cerita Mini N5 #01 — Pagi di Kedai Kopi Stasiun',
    comprehensionRate: '92% Kosakata Dikuasai (i + 1)',
    audioText: '毎朝、私は駅の喫茶店で日本語の新聞を読みます。日曜日は家でゆっくり休みます。',
    quizQuestion: 'Apa yang dilakukan pembicara pada hari Minggu (日曜日)?',
    quizOptions: [
      { id: 'a', text: 'Pergi bekerja ke stasiun pagi-pagi', correct: false },
      { id: 'b', text: 'Beristirahat dengan santai di rumah', correct: true },
      { id: 'c', text: 'Membeli buku bahasa Inggris di toko', correct: false }
    ],
    tokens: [
      { key: 'maiasa', word: '毎朝', ruby: 'まいあさ', kanjiChars: ['毎', '朝'], mean: 'Setiap pagi', bushu: '毎 (Setiap) + 朝 (Pagi: 十+日+十+月)' },
      { type: 'plain', text: '、' },
      { key: 'watashi', word: '私', ruby: 'わたし', kanjiChars: ['私'], mean: 'Saya', bushu: '禾 (Padi) + 厶 (Pribadi)' },
      { type: 'particle', text: 'は' },
      { key: 'eki', word: '駅', ruby: 'えき', kanjiChars: ['駅'], mean: 'Stasiun (+1 Kata Konteks)', bushu: '馬 (Kuda pos) + 尺 (Ukuran jarak)' },
      { type: 'particle', text: 'の' },
      { key: 'kissaten', word: '喫茶店', ruby: 'きっさてん', kanjiChars: ['喫', '茶', '店'], mean: 'Kedai kopi (+1 Kata Konteks)', bushu: '口 (Mulut) + 艹 (Daun teh) + 店 (Toko)' },
      { type: 'particle', text: 'で' },
      { key: 'nihongo', word: '日本語', ruby: 'にほんご', kanjiChars: ['日', '本', '語'], mean: 'Bahasa Jepang', bushu: '語 = 言 (Kata) + 五 (Bunyi GO) + 口 (Mulut)' },
      { type: 'particle', text: 'の' },
      { key: 'shinbun', word: '新聞', ruby: 'しんぶん', kanjiChars: ['新', '聞'], mean: 'Koran / Surat kabar', bushu: '新 (Baru) + 聞 (Mendengar: 門 Gerbang + 耳 Telinga)' },
      { type: 'particle', text: 'を' },
      { key: 'yomimasu', word: '読みます', ruby: 'よみます', kanjiChars: ['読'], mean: 'Membaca (bentuk sopan)', bushu: '読 = 言 (Kata) + 売 (Lantang)' },
      { type: 'plain', text: '。' },
      { key: 'nichiyoubi', word: '日曜日', ruby: 'にちようび', kanjiChars: ['日', '曜'], mean: 'Hari Minggu', bushu: '日 (Matahari) + 曜 (Cahaya hari)' },
      { type: 'particle', text: 'は' },
      { key: 'ie', word: '家', ruby: 'いえ', kanjiChars: ['家'], mean: 'Rumah', bushu: '宀 (Atap rumah) + 豕 (Ternak di bawah atap)' },
      { type: 'particle', text: 'で' },
      { key: 'yukkuri', word: 'ゆっくり', ruby: '', kanjiChars: [], mean: 'Dengan santai / perlahan', bushu: 'Adverbia Hiragana N5' },
      { key: 'yasumimasu', word: '休みます', ruby: 'やすみます', kanjiChars: ['休'], mean: 'Beristirahat', bushu: '休 = 亻 (Orang) + 木 (Pohon)' },
      { type: 'plain', text: '。' }
    ]
  }
];
