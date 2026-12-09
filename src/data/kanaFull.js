export const GOJUON_TABLE = [
  { row: 'A', chars: [['あ','ア','a'], ['い','イ','i'], ['う','ウ','u'], ['え','エ','e'], ['お','オ','o']] },
  { row: 'KA', chars: [['か','カ','ka'], ['き','キ','ki'], ['く','ク','ku'], ['け','ケ','ke'], ['こ','コ','ko']] },
  { row: 'SA', chars: [['さ','サ','sa'], ['し','シ','shi'], ['す','ス','su'], ['せ','セ','se'], ['そ','ソ','so']] },
  { row: 'TA', chars: [['た','タ','ta'], ['ち','チ','chi'], ['つ','ツ','tsu'], ['て','テ','te'], ['と','ト','to']] },
  { row: 'NA', chars: [['な','ナ','na'], ['に','ニ','ni'], ['ぬ','ヌ','nu'], ['ね','ネ','ne'], ['の','ノ','no']] },
  { row: 'HA', chars: [['は','ハ','ha'], ['ひ','ヒ','hi'], ['ふ','フ','fu'], ['へ','ヘ','he'], ['ほ','ホ','ho']] },
  { row: 'MA', chars: [['ま','マ','ma'], ['み','ミ','mi'], ['む','ム','mu'], ['め','メ','me'], ['も','モ','mo']] },
  { row: 'YA', chars: [['や','ヤ','ya'], ['ゆ','ユ','yu'], ['よ','ヨ','yo']] },
  { row: 'RA', chars: [['ら','ラ','ra'], ['り','リ','ri'], ['る','ル','ru'], ['れ','レ','re'], ['ろ','ロ','ro']] },
  { row: 'WA / N', chars: [['わ','ワ','wa'], ['を','ヲ','wo'], ['ん','ン','n']] }
];

export const KANA_LOOKALIKES = [
  { pair: 'き vs さ', read: 'ki vs sa', tip: 'Pada tulisan tangan (Kyōkasho), perut lengkung bawah き (2 garis datar) dan さ (1 garis datar) TIDAK menyambung!' },
  { pair: 'シ vs ツ', read: 'shi vs tsu', tip: 'シ (shi) titiknya sejajar vertikal & disapu mendatar dari KIRI ke kanan atas; ツ (tsu) titiknya berjajar di atas & disapu menurun dari ATAS ke kiri bawah.' },
  { pair: 'ソ vs ン', read: 'so vs n', tip: 'ソ (so) ditarik menurun dari ATAS (sekeluarga arah dengan ツ); ン (n) ditarik dari KIRI mendatar naik ke atas (sekeluarga arah dengan シ).' },
  { pair: 'ぬ vs め', read: 'nu vs me', tip: 'Keduanya berasal dari bentuk mirip, tetapi ぬ (nu) memiliki simpul ekor melingkar (seperti ekor mie/noodle) di kanan bawah.' },
  { pair: 'ね vs れ vs わ', read: 'ne vs re vs wa', tip: 'ね punya ekor melingkar, れ mencuat keluar di kanan bawah, sedangkan わ melengkung bulat ke dalam.' },
  { pair: 'ク vs ケ vs タ', read: 'ku vs ke vs ta', tip: 'ク tanpa garis tengah, タ punya garis pendek di dalam (seperti夕 malam), ケ punya tiga tarikan terbuka.' }
];

export const KANA_SKIP_QUESTIONS = [
  {
    prompt: 'きょうと・シティー',
    question: 'Pilih cara baca yang tepat (perhatikan vokal panjang & huruf シ):',
    options: ['Kyōto Shitī', 'Kiyoto Tsuiti', 'Kyōto Tsuitī', 'Kiyōto Nsitī'],
    answer: 'Kyōto Shitī'
  },
  {
    prompt: 'しんぶん を よみます',
    question: 'Bagaimana bunyi kalimat Hiragana di atas?',
    options: ['Shinbun o yomimasu', 'Sobun wo nomimasu', 'Shinbun ni ikimasu', 'Shimbun ga arimasu'],
    answer: 'Shinbun o yomimasu'
  },
  {
    prompt: 'ソン・ツアーズ',
    question: 'Perhatikan perbedaan arah ソ (so) vs ン (n) dan ツ (tsu):',
    options: ['Son Tsuāzu', 'Nso Shiāzu', 'Soo Tsuazu', 'Non Shiāzu'],
    answer: 'Son Tsuāzu'
  },
  {
    prompt: 'がっこう の せんせい',
    question: 'Perhatikan konsonan rangkap っ kecil (sokuon) dan dakuten が:',
    options: ['Gakkō no sensei', 'Gatsukou no sensei', 'Kakkō no zensei', 'Gakou no sense'],
    answer: 'Gakkō no sensei'
  },
  {
    prompt: 'まいあさ みず を のむ',
    question: 'Bagaimana bunyi kalimat kosakata dasar N5 ini?',
    options: ['Maiasa mizu o nomu', 'Meiasa nuzu o momu', 'Maiasa mizu ni yomu', 'Maiza mizu wo noru'],
    answer: 'Maiasa mizu o nomu'
  }
];
