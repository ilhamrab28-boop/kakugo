// Katalog Kotoba (kosakata) per level JLPT: gabungan kosakata dari data kanji + kosakata inti tambahan.
import { KANJI_BY_LEVEL, KANJI_MAP } from './kanjiCatalog';
import { KOTOBA_EXTRA } from './kotobaExtra';

export const KOTOBA_CATEGORIES = [
  'Kata Benda', 'Kata Kerja', 'Kata Sifat', 'Keterangan', 'Kata Ganti', 'Kata Tanya', 'Penghubung', 'Katakana', 'Ungkapan'
];

const RANK = { N5: 5, N4: 4, N3: 3 };
const HIRA_TAIL = /[ぁ-ゖ]$/;
const NOT_VERB = /[一二三四五六七八九幾]つ$/;
const NOT_ADJ = new Set(['お願い', '間違い', '思い出', '寒気', '一杯', '幸い', '年寄り', '目覚まし', '支払い', 'お見舞い']);

const OVERRIDE = {
  早く: 'Keterangan', 恐らく: 'Keterangan', 主に: 'Keterangan', 特に: 'Keterangan', 必ず: 'Keterangan', 確かに: 'Keterangan',
  実は: 'Keterangan', 例えば: 'Keterangan', 全然: 'Keterangan', 非常に: 'Keterangan', 一緒に: 'Keterangan', 偶然: 'Keterangan',
  突然: 'Keterangan', 多分: 'Keterangan', 少し: 'Keterangan', お互いに: 'Keterangan', 幸い: 'Keterangan', 結局: 'Keterangan',
  絶対: 'Keterangan', 実際: 'Keterangan', 今: 'Keterangan', 'お願い': 'Ungkapan', 腹が立つ: 'Ungkapan', 役に立つ: 'Ungkapan',
  失礼: 'Ungkapan', 何: 'Kata Tanya', 何人: 'Kata Tanya', 何時: 'Kata Tanya', 何歳: 'Kata Tanya', 幾つ: 'Kata Tanya', 幾ら: 'Kata Tanya',
  私: 'Kata Ganti', 彼: 'Kata Ganti', 彼女: 'Kata Ganti', 君: 'Kata Ganti', 自分: 'Kata Ganti', 皆さん: 'Kata Ganti', 皆: 'Kata Ganti', 他: 'Kata Ganti'
};
const NA_ADJ = new Set([
  '便利', '不便', '有名', '親切', '大切', '簡単', '自由', '特別', '元気', '上手', '安全', '必要', '重要', '大変', '好き', '大好き', '得意',
  '苦手', '丁寧', '安心', '不安', '正直', '複雑', '快適', '適当', '平和', '平等', '危険', '幸せ', '不幸', '豊富', '完全', '勝手', '結構',
  '熱心', '残念', '迷惑', '無理', '十分', '素直', '真面目', '贅沢', '地味', '派手', '可能', '困難', '必死', '偉大', '陽気', '冷静', '静か',
  '確か', '同じ', '色々', '貧乏', '多忙', '不満', '面倒', '夢中', '偶数'
]);
NA_ADJ.delete('偶数');

function guessCategory(word, hira) {
  if (OVERRIDE[word]) return OVERRIDE[word];
  if (NA_ADJ.has(word)) return 'Kata Sifat';
  if (/^[お御ご]/.test(word) && !/^(起|思|置|送|覚|驚|教|押|落|終|泳|怒|追|遅)/.test(word.slice(0, 1))) {
    // お金, お茶, ご飯 dsb.
    if (!HIRA_TAIL.test(word)) return 'Kata Benda';
  }
  if (!HIRA_TAIL.test(word) || word.length < 2) return 'Kata Benda';
  if (/する$/.test(word)) return 'Kata Kerja';
  if (/い$/.test(word) && /い$/.test(hira) && !NOT_ADJ.has(word)) return 'Kata Sifat';
  if (/[うくぐすつぬぶむる]$/.test(word) && !NOT_VERB.test(word)) return 'Kata Kerja';
  return 'Kata Benda';
}

function levelOfWord(word, fallback) {
  let lvl = fallback;
  for (const ch of word) {
    const k = KANJI_MAP.get(ch);
    if (k && RANK[k.level] < RANK[lvl]) lvl = k.level;
  }
  return lvl;
}

function build() {
  const byWord = new Map();
  for (const level of ['N5', 'N4', 'N3']) {
    for (const k of KANJI_BY_LEVEL[level]) {
      for (const v of k.vocab) {
        if (byWord.has(v.word)) continue;
        byWord.set(v.word, {
          word: v.word,
          hira: v.hira,
          mean: v.mean,
          level: levelOfWord(v.word, level),
          category: guessCategory(v.word, v.hira),
          kanji: [...v.word].filter((c) => KANJI_MAP.has(c)),
          source: 'kanji'
        });
      }
    }
  }
  for (const level of ['N5', 'N4', 'N3']) {
    for (const line of KOTOBA_EXTRA[level]) {
      const [word, reading, mean, category] = line.split('|');
      const prev = byWord.get(word);
      byWord.set(word, {
        word,
        hira: reading || word,
        mean,
        level: prev ? prev.level : level,
        category,
        kanji: [...word].filter((c) => KANJI_MAP.has(c)),
        source: prev ? 'kanji' : 'inti'
      });
    }
  }
  const out = { N5: [], N4: [], N3: [] };
  for (const item of byWord.values()) out[item.level].push(item);
  return out;
}

export const KOTOBA_BY_LEVEL = build();
export const KOTOBA_TOTAL = KOTOBA_BY_LEVEL.N5.length + KOTOBA_BY_LEVEL.N4.length + KOTOBA_BY_LEVEL.N3.length;
