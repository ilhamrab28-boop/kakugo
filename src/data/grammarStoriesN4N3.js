// Grammar, drill konjugasi & cerita Dynamic Furigana untuk JLPT N4 dan N3.

// ---------------------------------------------------------------------------
// 1. KARTU POLA GRAMMAR + KUIS ISIAN
// quiz.sentence memakai "＿＿" sebagai celah yang harus diisi.
// ---------------------------------------------------------------------------
export const GRAMMAR_PATTERNS = [
  // ---------------- N4 ----------------
  {
    id: 'n4-ta-koto-ga-aru', level: 'N4', pattern: '〜たことがある', meaning: 'Pernah melakukan sesuatu',
    formation: 'KK bentuk-た + ことがある',
    example: { jp: '富士山に登ったことがあります。', id: 'Saya pernah mendaki Gunung Fuji.' },
    quiz: { sentence: '日本の映画を見た＿＿があります。', options: ['こと', 'もの', 'ところ', 'はず'], answer: 'こと', explain: 'Pengalaman masa lalu: た + ことがある.' }
  },
  {
    id: 'n4-tari-tari', level: 'N4', pattern: '〜たり〜たりする', meaning: 'Melakukan antara lain A, B (contoh aktivitas)',
    formation: 'KK-た + り、KK-た + り + する',
    example: { jp: '週末は本を読んだり、音楽を聞いたりします。', id: 'Akhir pekan saya membaca buku, mendengarkan musik, dsb.' },
    quiz: { sentence: '休みの日は掃除をしたり、買い物を＿＿します。', options: ['したり', 'して', 'しながら', 'すると'], answer: 'したり', explain: 'Pasangan たり〜たりする menyebut contoh kegiatan.' }
  },
  {
    id: 'n4-nagara', level: 'N4', pattern: '〜ながら', meaning: 'Sambil (dua aksi bersamaan)',
    formation: 'KK bentuk-ます (buang ます) + ながら',
    example: { jp: '音楽を聞きながら勉強します。', id: 'Saya belajar sambil mendengarkan musik.' },
    quiz: { sentence: 'テレビを見＿＿ご飯を食べます。', options: ['ながら', 'たり', 'てから', 'のに'], answer: 'ながら', explain: 'Batang ます (見) + ながら = sambil menonton.' }
  },
  {
    id: 'n4-te-kara', level: 'N4', pattern: '〜てから', meaning: 'Setelah melakukan …',
    formation: 'KK bentuk-て + から',
    example: { jp: '手を洗ってから食べてください。', id: 'Tolong makan setelah mencuci tangan.' },
    quiz: { sentence: '宿題をして＿＿遊びに行きます。', options: ['から', 'まで', 'ので', 'より'], answer: 'から', explain: 'て-form + から menunjukkan urutan: setelah PR, baru bermain.' }
  },
  {
    id: 'n4-potential', level: 'N4', pattern: '〜（ら）れる / 〜える (Potensial)', meaning: 'Bisa / mampu melakukan',
    formation: 'Godan: u→e + る (読む→読める) · Ichidan: る→られる · する→できる',
    example: { jp: '私は漢字が少し読めます。', id: 'Saya bisa membaca sedikit kanji.' },
    quiz: { sentence: '日本語が少し＿＿。', options: ['話せます', '話します', '話されます', '話させます'], answer: '話せます', explain: '話す (Godan) → 話せる = bisa berbicara. Objek potensial biasanya memakai が.' }
  },
  {
    id: 'n4-volitional', level: 'N4', pattern: '〜（よ）う / 〜ましょう', meaning: 'Ayo … / mari (ajakan atau niat)',
    formation: 'Godan: u→o + う (行く→行こう) · Ichidan: る→よう',
    example: { jp: '一緒に帰ろう。', id: 'Ayo pulang bersama.' },
    quiz: { sentence: '明日、映画を見に＿＿。', options: ['行こう', '行け', '行かない', '行った'], answer: '行こう', explain: 'Bentuk ajakan kasual 行く → 行こう.' }
  },
  {
    id: 'n4-tsumori', level: 'N4', pattern: '〜つもりだ', meaning: 'Bermaksud / berencana',
    formation: 'KK bentuk kamus / ない + つもり',
    example: { jp: '来年、日本へ留学するつもりです。', id: 'Tahun depan saya berencana kuliah di Jepang.' },
    quiz: { sentence: '夏休みに国へ帰る＿＿です。', options: ['つもり', 'ため', 'ばかり', 'まま'], answer: 'つもり', explain: 'Rencana pribadi: kamus + つもりです.' }
  },
  {
    id: 'n4-tara', level: 'N4', pattern: '〜たら', meaning: 'Kalau / setelah (kondisional)',
    formation: 'Bentuk lampau (た) + ら',
    example: { jp: '駅に着いたら、電話してください。', id: 'Kalau sudah tiba di stasiun, tolong telepon.' },
    quiz: { sentence: '雨が降っ＿＿、試合は中止です。', options: ['たら', 'ても', 'ながら', 'たり'], answer: 'たら', explain: 'Kondisi: 降った + ら = kalau hujan turun.' }
  },
  {
    id: 'n4-ba', level: 'N4', pattern: '〜ば', meaning: 'Jika … (kondisi umum)',
    formation: 'Godan: u→e + ば (行く→行けば) · い-adj: い→ければ',
    example: { jp: '安ければ、買います。', id: 'Jika murah, saya beli.' },
    quiz: { sentence: 'この薬を飲め＿＿、すぐ治りますよ。', options: ['ば', 'たら', 'と', 'て'], answer: 'ば', explain: '飲む → 飲めば = jika diminum.' }
  },
  {
    id: 'n4-temo', level: 'N4', pattern: '〜ても', meaning: 'Meskipun / walaupun',
    formation: 'KK bentuk-て + も',
    example: { jp: '雨が降っても行きます。', id: 'Meskipun hujan, saya tetap pergi.' },
    quiz: { sentence: 'いくら勉強し＿＿、分かりません。', options: ['ても', 'たら', 'ながら', 'てから'], answer: 'ても', explain: 'いくら〜ても = sebanyak apa pun …, tetap.' }
  },
  {
    id: 'n4-sou-look', level: 'N4', pattern: '〜そうだ (tampaknya)', meaning: 'Kelihatannya … (dari penampilan)',
    formation: 'Batang ます / い-adj tanpa い + そう',
    example: { jp: 'このケーキはおいしそうですね。', id: 'Kue ini kelihatannya enak, ya.' },
    quiz: { sentence: '空が暗いですね。雨が降り＿＿です。', options: ['そう', 'よう', 'らしい', 'はず'], answer: 'そう', explain: 'Dugaan dari pengamatan langsung: 降り + そう.' }
  },
  {
    id: 'n4-passive', level: 'N4', pattern: '〜（ら）れる (Pasif)', meaning: 'Di- (kalimat pasif)',
    formation: 'Godan: u→a + れる (叱る→叱られる) · Ichidan: る→られる',
    example: { jp: '先生に褒められました。', id: 'Saya dipuji oleh guru.' },
    quiz: { sentence: '電車の中で足を＿＿。', options: ['踏まれました', '踏みました', '踏めました', '踏ませました'], answer: '踏まれました', explain: 'Pasif penderitaan: 踏む → 踏まれる (kaki saya terinjak).' }
  },
  {
    id: 'n4-causative', level: 'N4', pattern: '〜（さ）せる (Kausatif)', meaning: 'Menyuruh / membiarkan',
    formation: 'Godan: u→a + せる (行く→行かせる) · Ichidan: る→させる',
    example: { jp: '母は子供に野菜を食べさせました。', id: 'Ibu menyuruh anaknya makan sayur.' },
    quiz: { sentence: '部長は私に資料を＿＿。', options: ['作らせました', '作られました', '作れました', '作りました'], answer: '作らせました', explain: 'Kausatif: 作る → 作らせる = menyuruh membuat.' }
  },
  {
    id: 'n4-te-shimau', level: 'N4', pattern: '〜てしまう', meaning: 'Terlanjur / sudah tuntas (sering menyesal)',
    formation: 'KK bentuk-て + しまう (kasual: 〜ちゃう)',
    example: { jp: '財布を忘れてしまいました。', id: 'Saya terlanjur lupa dompet.' },
    quiz: { sentence: '大切な皿を割って＿＿。', options: ['しまいました', 'おきました', 'みました', 'いきました'], answer: 'しまいました', explain: 'Penyesalan atas tindakan tak disengaja: て + しまう.' }
  },
  {
    id: 'n4-te-oku', level: 'N4', pattern: '〜ておく', meaning: 'Melakukan lebih dulu (persiapan)',
    formation: 'KK bentuk-て + おく',
    example: { jp: '旅行の前にホテルを予約しておきます。', id: 'Sebelum wisata, saya pesan hotel dulu.' },
    quiz: { sentence: '会議の前に資料を読んで＿＿ください。', options: ['おいて', 'しまって', 'みて', 'あって'], answer: 'おいて', explain: 'Persiapan sebelumnya: 読んでおく.' }
  },
  {
    id: 'n4-noni', level: 'N4', pattern: '〜のに', meaning: 'Padahal … (kontras + kecewa)',
    formation: 'Bentuk biasa + のに (な-adj/KB + なのに)',
    example: { jp: '約束したのに、彼は来ませんでした。', id: 'Padahal sudah janji, dia tidak datang.' },
    quiz: { sentence: 'たくさん勉強した＿＿、試験に落ちました。', options: ['のに', 'ので', 'から', 'ために'], answer: 'のに', explain: 'のに untuk hasil yang bertentangan dengan harapan.' }
  },
  {
    id: 'n4-hou-ga-ii', level: 'N4', pattern: '〜ほうがいい', meaning: 'Sebaiknya …',
    formation: 'KK-た + ほうがいい / KK-ない + ほうがいい',
    example: { jp: '熱があるなら、休んだほうがいいですよ。', id: 'Kalau demam, sebaiknya istirahat.' },
    quiz: { sentence: '夜遅くまでゲームをしない＿＿いいです。', options: ['ほうが', 'ことが', 'ために', 'ばかり'], answer: 'ほうが', explain: 'Saran negatif: ない + ほうがいい.' }
  },
  {
    id: 'n4-keigo', level: 'N4', pattern: 'Keigo: いらっしゃる / 参る', meaning: 'Bahasa hormat (sonkeigo) & merendah (kenjōgo)',
    formation: '行く/来る/いる → いらっしゃる (hormat) · 参る (merendah)',
    example: { jp: '社長は会議室にいらっしゃいます。', id: 'Direktur (yang terhormat) berada di ruang rapat.' },
    quiz: { sentence: '（自分のこと）明日、私がそちらへ＿＿。', options: ['参ります', 'いらっしゃいます', '召し上がります', 'ご覧になります'], answer: '参ります', explain: 'Untuk tindakan diri sendiri pakai kenjōgo: 参ります.' }
  },

  // ---------------- N3 ----------------
  {
    id: 'n3-you-ni-naru', level: 'N3', pattern: '〜ようになる', meaning: 'Menjadi bisa / mulai (perubahan bertahap)',
    formation: 'KK kamus / potensial + ようになる',
    example: { jp: '毎日練習して、泳げるようになりました。', id: 'Berlatih setiap hari, akhirnya saya jadi bisa berenang.' },
    quiz: { sentence: '日本に来てから、納豆が食べられる＿＿なりました。', options: ['ように', 'ために', 'ことに', 'そうに'], answer: 'ように', explain: 'Perubahan kemampuan: potensial + ようになる.' }
  },
  {
    id: 'n3-you-ni-suru', level: 'N3', pattern: '〜ようにする', meaning: 'Berusaha agar / membiasakan',
    formation: 'KK kamus / ない + ようにする',
    example: { jp: '毎朝、野菜を食べるようにしています。', id: 'Saya berusaha makan sayur setiap pagi.' },
    quiz: { sentence: '健康のために、夜遅く食べない＿＿しています。', options: ['ように', 'ことに', 'ばかりに', 'わけに'], answer: 'ように', explain: 'Kebiasaan yang diupayakan: ないようにする.' }
  },
  {
    id: 'n3-koto-ni-suru', level: 'N3', pattern: '〜ことにする / 〜ことになる', meaning: 'Memutuskan (sendiri) / diputuskan (oleh keadaan)',
    formation: 'KK kamus + ことにする / ことになる',
    example: { jp: '来月から大阪の支店で働くことになりました。', id: 'Sudah diputuskan saya bekerja di cabang Osaka mulai bulan depan.' },
    quiz: { sentence: '健康のために、たばこをやめる＿＿しました。', options: ['ことに', 'ように', 'ために', 'わけに'], answer: 'ことに', explain: 'Keputusan pribadi: ことにする.' }
  },
  {
    id: 'n3-wake', level: 'N3', pattern: '〜わけだ / 〜わけではない', meaning: 'Pantas saja / bukan berarti',
    formation: 'Bentuk biasa + わけだ / わけではない',
    example: { jp: '嫌いなわけではありませんが、あまり食べません。', id: 'Bukan berarti tidak suka, tapi jarang makan.' },
    quiz: { sentence: '彼は十年アメリカに住んでいた。英語が上手な＿＿だ。', options: ['わけ', 'はず', 'ばかり', 'まま'], answer: 'わけ', explain: 'Kesimpulan logis "pantas saja": わけだ.' }
  },
  {
    id: 'n3-hazu', level: 'N3', pattern: '〜はずだ', meaning: 'Seharusnya / semestinya (keyakinan logis)',
    formation: 'Bentuk biasa + はずだ (な-adj + な / KB + の)',
    example: { jp: '荷物は明日届くはずです。', id: 'Paketnya seharusnya tiba besok.' },
    quiz: { sentence: '鍵をかけた＿＿なのに、ドアが開いている。', options: ['はず', 'わけ', 'つもり', 'よう'], answer: 'はず', explain: 'Keyakinan yang ternyata tidak sesuai: はずなのに.' }
  },
  {
    id: 'n3-tame-ni', level: 'N3', pattern: '〜ために', meaning: 'Demi / untuk (tujuan) · karena (sebab)',
    formation: 'KK kamus / KB + の + ために',
    example: { jp: '家を買うために貯金しています。', id: 'Saya menabung untuk membeli rumah.' },
    quiz: { sentence: '大学に合格する＿＿、毎日勉強しています。', options: ['ために', 'ように', 'ばかりに', 'うちに'], answer: 'ために', explain: 'Tujuan dengan subjek & kehendak yang sama: ために.' }
  },
  {
    id: 'n3-uchi-ni', level: 'N3', pattern: '〜うちに', meaning: 'Selagi / sebelum keadaan berubah',
    formation: 'KK-る / ない / い-adj / な-adj + な / KB + の + うちに',
    example: { jp: '温かいうちに食べてください。', id: 'Silakan makan selagi masih hangat.' },
    quiz: { sentence: '若い＿＿、いろいろな国へ行きたい。', options: ['うちに', 'あいだ', 'までに', 'ところ'], answer: 'うちに', explain: 'Selagi masih muda (sebelum berubah): うちに.' }
  },
  {
    id: 'n3-bakari', level: 'N3', pattern: '〜てばかりいる / 〜たばかり', meaning: 'Melulu … / baru saja …',
    formation: 'KK-て + ばかりいる · KK-た + ばかり',
    example: { jp: '日本に来たばかりで、まだ慣れていません。', id: 'Baru saja datang ke Jepang, jadi belum terbiasa.' },
    quiz: { sentence: '弟はゲームをして＿＿いる。', options: ['ばかり', 'だけ', 'しか', 'ほど'], answer: 'ばかり', explain: 'Kritik "melulu": てばかりいる.' }
  },
  {
    id: 'n3-tokoro', level: 'N3', pattern: '〜ところだ', meaning: 'Baru akan / sedang / baru saja',
    formation: 'Kamus + ところ (akan) · ている + ところ (sedang) · た + ところ (baru saja)',
    example: { jp: '今、家を出るところです。', id: 'Sekarang saya baru mau keluar rumah.' },
    quiz: { sentence: 'ちょうど今、駅に着いた＿＿です。', options: ['ところ', 'ばかり', 'はず', 'つもり'], answer: 'ところ', explain: 'た + ところ = baru saja (tepat setelah).' }
  },
  {
    id: 'n3-rashii', level: 'N3', pattern: '〜らしい', meaning: 'Katanya / kelihatannya · khas (seperti)',
    formation: 'Bentuk biasa + らしい · KB + らしい (khas)',
    example: { jp: '明日は雪が降るらしいです。', id: 'Katanya besok akan turun salju.' },
    quiz: { sentence: '田中さんは会社を辞める＿＿よ。', options: ['らしい', 'そう', 'みたいな', 'ように'], answer: 'らしい', explain: 'Informasi kabar angin: らしい.' }
  },
  {
    id: 'n3-you-da', level: 'N3', pattern: '〜ようだ / 〜みたいだ', meaning: 'Sepertinya / seperti',
    formation: 'Bentuk biasa + ようだ (KB + の + ようだ) · kasual: みたいだ',
    example: { jp: '誰か来たようです。', id: 'Sepertinya ada yang datang.' },
    quiz: { sentence: 'まるで夢の＿＿な一日でした。', options: ['よう', 'そう', 'らしい', 'はず'], answer: 'よう', explain: 'Perumpamaan まるで〜のようだ = seperti mimpi.' }
  },
  {
    id: 'n3-ni-yoru-to', level: 'N3', pattern: '〜によると', meaning: 'Menurut … (sumber info)',
    formation: 'KB + によると / によれば',
    example: { jp: '天気予報によると、明日は晴れるそうです。', id: 'Menurut prakiraan cuaca, besok katanya cerah.' },
    quiz: { sentence: 'ニュース＿＿、事故があったそうです。', options: ['によると', 'について', 'に対して', 'にとって'], answer: 'によると', explain: 'Sumber info + によると, sering dipasangkan dengan そうだ.' }
  },
  {
    id: 'n3-ni-totte', level: 'N3', pattern: '〜にとって', meaning: 'Bagi …',
    formation: 'KB + にとって',
    example: { jp: '私にとって、家族が一番大切です。', id: 'Bagi saya, keluarga yang paling penting.' },
    quiz: { sentence: '子供＿＿、この本は少し難しい。', options: ['にとって', 'によって', 'について', 'として'], answer: 'にとって', explain: 'Sudut pandang/penilaian: にとって.' }
  },
  {
    id: 'n3-ni-tsuite', level: 'N3', pattern: '〜について', meaning: 'Tentang / mengenai',
    formation: 'KB + について',
    example: { jp: '日本の文化について発表します。', id: 'Saya akan presentasi tentang budaya Jepang.' },
    quiz: { sentence: '環境問題＿＿レポートを書きました。', options: ['について', 'にとって', 'によって', 'に比べて'], answer: 'について', explain: 'Topik pembahasan: について.' }
  },
  {
    id: 'n3-sae', level: 'N3', pattern: '〜さえ〜ば', meaning: 'Asalkan … saja',
    formation: 'KB + さえ + KK-ば',
    example: { jp: 'お金さえあれば、何でも買える。', id: 'Asal ada uang, apa pun bisa dibeli.' },
    quiz: { sentence: '時間＿＿あれば、手伝いますよ。', options: ['さえ', 'しか', 'ばかり', 'こそ'], answer: 'さえ', explain: 'Syarat minimal: さえ〜ば.' }
  },
  {
    id: 'n3-kawari-ni', level: 'N3', pattern: '〜かわりに', meaning: 'Sebagai ganti / sebaliknya',
    formation: 'KK kamus / KB + の + かわりに',
    example: { jp: '部長のかわりに、私が会議に出ます。', id: 'Saya menghadiri rapat menggantikan kepala bagian.' },
    quiz: { sentence: '英語を教えてもらう＿＿、日本語を教えます。', options: ['かわりに', 'ために', 'うちに', 'わりに'], answer: 'かわりに', explain: 'Imbal balik/pengganti: かわりに.' }
  },
  {
    id: 'n3-ppanashi', level: 'N3', pattern: '〜っぱなし', meaning: 'Dibiarkan begitu saja (terus-menerus)',
    formation: 'Batang ます + っぱなし',
    example: { jp: '電気をつけっぱなしで寝てしまった。', id: 'Saya tertidur dengan lampu dibiarkan menyala.' },
    quiz: { sentence: '窓を開け＿＿にしないでください。', options: ['っぱなし', 'たまま', 'ながら', 'かけ'], answer: 'っぱなし', explain: '開ける → 開けっぱなし = dibiarkan terbuka.' }
  },
  {
    id: 'n3-ba-hodo', level: 'N3', pattern: '〜ば〜ほど', meaning: 'Semakin … semakin …',
    formation: 'KK-ば + KK kamus + ほど',
    example: { jp: '練習すればするほど、上手になります。', id: 'Semakin berlatih, semakin mahir.' },
    quiz: { sentence: '日本語は勉強すればする＿＿面白い。', options: ['ほど', 'だけ', 'ばかり', 'くらい'], answer: 'ほど', explain: 'Pola korelasi ば〜ほど.' }
  }
];

// ---------------------------------------------------------------------------
// 2. DRILL KONJUGASI N4 / N3
// ---------------------------------------------------------------------------
export const CONJUGATION_DRILLS_ADV = [
  { level: 'N4', verb: '読む', hira: 'よむ (Membaca)', group: 'Grup 1 · Godan', targetForm: 'Potensial (bisa)', ruleHint: 'Godan: vokal u → e + る (む → める).', options: ['読める', '読まれる', '読ませる', '読もう'], answer: '読める' },
  { level: 'N4', verb: '食べる', hira: 'たべる (Makan)', group: 'Grup 2 · Ichidan', targetForm: 'Potensial (bisa)', ruleHint: 'Ichidan: る → られる.', options: ['食べられる', '食べれる (kasual salah ujian)', '食べさせる', '食べよう'], answer: '食べられる' },
  { level: 'N4', verb: '行く', hira: 'いく (Pergi)', group: 'Grup 1 · Godan', targetForm: 'Ajakan (Volitional)', ruleHint: 'Godan: vokal u → o + う (く → こう).', options: ['行こう', '行けよう', '行かよう', '行きよう'], answer: '行こう' },
  { level: 'N4', verb: '待つ', hira: 'まつ (Menunggu)', group: 'Grup 1 · Godan', targetForm: 'Kondisional 〜ば', ruleHint: 'Godan: vokal u → e + ば (つ → てば).', options: ['待てば', '待たば', '待ちば', '待つば'], answer: '待てば' },
  { level: 'N4', verb: '来る', hira: 'くる (Datang)', group: 'Grup 3 · Irregular', targetForm: 'Potensial (bisa)', ruleHint: '来る → 来られる (こられる).', options: ['来られる (こられる)', '来れる (くれる)', '来させる (こさせる)', '来よう (こよう)'], answer: '来られる (こられる)' },
  { level: 'N4', verb: 'する', hira: 'する (Melakukan)', group: 'Grup 3 · Irregular', targetForm: 'Kausatif (menyuruh)', ruleHint: 'する → させる.', options: ['させる', 'される', 'できる', 'しよう'], answer: 'させる' },
  { level: 'N4', verb: '書く', hira: 'かく (Menulis)', group: 'Grup 1 · Godan', targetForm: 'Pasif (ditulis)', ruleHint: 'Godan: vokal u → a + れる (く → かれる).', options: ['書かれる', '書ける', '書かせる', '書こう'], answer: '書かれる' },
  { level: 'N4', verb: '飲む', hira: 'のむ (Minum)', group: 'Grup 1 · Godan', targetForm: 'Perintah (Imperatif)', ruleHint: 'Godan: vokal u → e (む → め).', options: ['飲め', '飲みろ', '飲もう', '飲まれ'], answer: '飲め' },
  { level: 'N4', verb: '寝る', hira: 'ねる (Tidur)', group: 'Grup 2 · Ichidan', targetForm: 'Perintah (Imperatif)', ruleHint: 'Ichidan: る → ろ.', options: ['寝ろ', '寝れ', '寝よ', '寝ら'], answer: '寝ろ' },
  { level: 'N4', verb: '買う', hira: 'かう (Membeli)', group: 'Grup 1 · Godan (-u)', targetForm: 'Kausatif (menyuruh)', ruleHint: 'Akhiran う → わ + せる.', options: ['買わせる', '買あせる', '買させる', '買えさせる'], answer: '買わせる' },
  { level: 'N3', verb: '待つ', hira: 'まつ (Menunggu)', group: 'Grup 1 · Godan', targetForm: 'Kausatif-Pasif (dipaksa)', ruleHint: 'Godan: u → a + される (待たされる) / せられる.', options: ['待たされる', '待たせる', '待たれる', '待てる'], answer: '待たされる' },
  { level: 'N3', verb: '食べる', hira: 'たべる (Makan)', group: 'Grup 2 · Ichidan', targetForm: 'Kausatif-Pasif (dipaksa)', ruleHint: 'Ichidan: る → させられる.', options: ['食べさせられる', '食べられさせる', '食べさせる', '食べされる'], answer: '食べさせられる' },
  { level: 'N3', verb: '言う', hira: 'いう (Berkata)', group: 'Sonkeigo', targetForm: 'Bahasa Hormat', ruleHint: '言う → おっしゃる (hormat) · 申す (merendah).', options: ['おっしゃる', '申す', '伺う', '拝見する'], answer: 'おっしゃる' },
  { level: 'N3', verb: '見る', hira: 'みる (Melihat)', group: 'Kenjōgo', targetForm: 'Bahasa Merendah', ruleHint: '見る → 拝見する (merendah) · ご覧になる (hormat).', options: ['拝見する', 'ご覧になる', 'お見えになる', '見られる'], answer: '拝見する' }
];

// ---------------------------------------------------------------------------
// 3. CERITA DYNAMIC FURIGANA (format ringkas)
// [kata|furigana|arti] = kata · {x} = partikel · teks lain = tanda baca
// ---------------------------------------------------------------------------
const RAW_STORIES = [
  {
    id: 'story-n4-1', level: 'N4',
    title: 'N4 · Bab 1 — Libur Musim Panas di Kyoto',
    levelTag: 'Level N4 · Musim, Wisata & Keluarga',
    translationId:
      'Musim panas lalu, saya pergi wisata ke Kyoto bersama keluarga. Kami menginap di penginapan Jepang yang tua dan makan masakan Jepang. Adik perempuan saya memotret banyak foto kuil. Pengalaman yang menyenangkan.',
    quizQuestion: 'Siapa yang memotret banyak foto kuil?',
    quizOptions: [
      { id: 'a', text: 'Kakak laki-laki', correct: false },
      { id: 'b', text: 'Adik perempuan', correct: true },
      { id: 'c', text: 'Ayah', correct: false }
    ],
    text:
      '[去年|きょねん|Tahun lalu]{の}[夏|なつ|Musim panas]、[家族|かぞく|Keluarga]{と}[京都|きょうと|Kyoto]{へ}[旅行|りょこう|Wisata]{に}[行きました|いきました|Telah pergi]。[古い|ふるい|Tua]' +
      '[旅館|りょかん|Penginapan Jepang]{に}[泊まって|とまって|Menginap dan]、[日本料理|にほんりょうり|Masakan Jepang]{を}[食べました|たべました|Telah makan]。[妹|いもうと|Adik perempuan]{は}' +
      '[お寺|おてら|Kuil Buddha]{の}[写真|しゃしん|Foto]{を}[たくさん||Banyak][撮りました|とりました|Telah memotret]。[楽しい|たのしい|Menyenangkan][経験|けいけん|Pengalaman]{でした}。'
  },
  {
    id: 'story-n4-2', level: 'N4',
    title: 'N4 · Bab 2 — Ke Rumah Sakit karena Demam',
    levelTag: 'Level N4 · Kesehatan & Saran',
    translationId:
      'Pagi ini saya demam sejak bangun tidur, jadi saya bolos kerja dan pergi ke rumah sakit. Dokter berkata, "Sebaiknya minum obat dan istirahat dengan baik." Malamnya kakak perempuan saya datang dan membuatkan makanan.',
    quizQuestion: 'Apa saran dokter?',
    quizOptions: [
      { id: 'a', text: 'Minum obat dan beristirahat', correct: true },
      { id: 'b', text: 'Berolahraga di taman', correct: false },
      { id: 'c', text: 'Tetap pergi bekerja', correct: false }
    ],
    text:
      '[今朝|けさ|Pagi ini]、[起きた|おきた|Bangun][時|とき|Saat]{から}[熱|ねつ|Demam]{が}[あったので||Ada, sehingga]、[仕事|しごと|Pekerjaan]{を}[休んで|やすんで|Bolos lalu]' +
      '[病院|びょういん|Rumah sakit]{へ}[行きました|いきました|Telah pergi]。[医者|いしゃ|Dokter]{は}「[薬|くすり|Obat]{を}[飲んで|のんで|Minum lalu]、[よく||Dengan baik][休んだ|やすんだ|Beristirahat]' +
      '[ほうがいい||Sebaiknya]{です}」{と}[言いました|いいました|Telah berkata]。[夜|よる|Malam]{は}[姉|あね|Kakak perempuan]{が}[来て|きて|Datang dan]、[ご飯|ごはん|Makanan]{を}[作って|つくって|Membuatkan][くれました||(untuk saya)]。'
  },
  {
    id: 'story-n3-1', level: 'N3',
    title: 'N3 · Bab 1 — Hari Pertama Bekerja',
    levelTag: 'Level N3 · Kerja, Perasaan & Tanggung Jawab',
    translationId:
      'Mulai bulan ini saya bekerja di sebuah perusahaan dagang. Di hari pertama saya sangat gugup, tapi senior saya dengan ramah menjelaskan isi pekerjaan. Saya merasa harus berusaha keras karena tanggung jawabnya besar.',
    quizQuestion: 'Bagaimana perasaan pembicara di hari pertama?',
    quizOptions: [
      { id: 'a', text: 'Bosan dan mengantuk', correct: false },
      { id: 'b', text: 'Sangat gugup', correct: true },
      { id: 'c', text: 'Marah pada senior', correct: false }
    ],
    text:
      '[今月|こんげつ|Bulan ini]{から}[商社|しょうしゃ|Perusahaan dagang]{で}[働く|はたらく|Bekerja][ことになりました||Sudah diputuskan]。[初日|しょにち|Hari pertama]{は}[とても||Sangat]' +
      '[緊張しました|きんちょうしました|Gugup]{が}、[先輩|せんぱい|Senior]{が}[優しく|やさしく|Dengan ramah][仕事|しごと|Pekerjaan]{の}[内容|ないよう|Isi]{を}[説明して|せつめいして|Menjelaskan][くれました||(untuk saya)]。' +
      '[責任|せきにん|Tanggung jawab]{が}[重い|おもい|Berat]{ので}、[努力|どりょく|Usaha keras]{しなければならない}{と}[感じました|かんじました|Merasa]。'
  },
  {
    id: 'story-n3-2', level: 'N3',
    title: 'N3 · Bab 2 — Kabar Topan dan Kereta Terakhir',
    levelTag: 'Level N3 · Berita, Cuaca & Dugaan',
    translationId:
      'Menurut prakiraan cuaca, katanya topan akan datang malam ini. Kereta sepertinya akan berhenti, jadi saya memutuskan pulang lebih cepat dari biasanya. Di jalan angin bertiup kencang dan payung saya patah, tapi untungnya saya bisa naik kereta terakhir.',
    quizQuestion: 'Apa yang terjadi pada payung pembicara?',
    quizOptions: [
      { id: 'a', text: 'Tertinggal di kantor', correct: false },
      { id: 'b', text: 'Dicuri di stasiun', correct: false },
      { id: 'c', text: 'Patah karena angin kencang', correct: true }
    ],
    text:
      '[天気予報|てんきよほう|Prakiraan cuaca]{によると}、[今夜|こんや|Malam ini][台風|たいふう|Topan]{が}[来る|くる|Datang][そうです||Katanya]。[電車|でんしゃ|Kereta]{が}[止まる|とまる|Berhenti]' +
      '[らしい||Sepertinya]{ので}、[いつもより||Dibanding biasanya][早く|はやく|Lebih cepat][帰る|かえる|Pulang][ことにしました||Saya memutuskan]。[途中|とちゅう|Di tengah jalan]{で}[強い|つよい|Kencang]' +
      '[風|かぜ|Angin]{が}[吹いて|ふいて|Bertiup dan][傘|かさ|Payung]{が}[折れて|おれて|Patah][しまいました||(sayangnya)]{が}、[幸い|さいわい|Untungnya][終電|しゅうでん|Kereta terakhir]{に}[乗る|のる|Naik]{ことができました}。'
  }
];

const CJK = /[一-鿿々]/;

function parseStory(raw, kanjiInfo) {
  const tokens = [];
  const re = /\[([^|\]]+)\|([^|\]]*)\|([^\]]+)\]|\{([^}]+)\}|([^[{]+)/g;
  let m;
  let n = 0;
  while ((m = re.exec(raw.text)) !== null) {
    if (m[1]) {
      n += 1;
      const word = m[1];
      const kanjiChars = [...new Set([...word].filter((c) => CJK.test(c)))];
      const bushu = kanjiChars.length
        ? kanjiChars.map((c) => kanjiInfo(c)).join(' · ')
        : 'Kata Hiragana / ekspresi gramatikal';
      tokens.push({ key: `${raw.id}-${n}`, word, ruby: m[2], kanjiChars, mean: m[3], bushu });
    } else if (m[4]) {
      tokens.push({ type: 'particle', text: m[4] });
    } else if (m[5]) {
      tokens.push({ type: 'plain', text: m[5] });
    }
  }
  const audioText = tokens.map((t) => t.word || t.text).join('');
  return { ...raw, tokens, audioText };
}

export function buildAdvancedStories(kanjiInfo) {
  return RAW_STORIES.map((s) => parseStory(s, kanjiInfo));
}
