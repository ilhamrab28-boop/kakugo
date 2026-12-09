// Katalog Kanji terpadu KakuGo: N5 (103) + N4 + N3.
import { KANJI_N5_ALL, N5_CHAPTERS, RADICAL_NAMES_ID } from './kanji103N5';
import { RAW_N4 } from './kanjiN4';
import { RAW_N3_A } from './kanjiN3a';
import { RAW_N3_B } from './kanjiN3b';
import metaN4N3 from './kanjiMetaN4N3.json';

export const LEVELS = [
  { id: 'N5', label: 'JLPT N5', title: 'Pemula', color: 'var(--lvl-n5)', emoji: '🌱', desc: 'Fondasi: angka, waktu, keluarga, kata kerja inti.' },
  { id: 'N4', label: 'JLPT N4', title: 'Dasar Lanjut', color: 'var(--lvl-n4)', emoji: '🌸', desc: 'Kehidupan sehari-hari, musim, keluarga, sekolah & kerja.' },
  { id: 'N3', label: 'JLPT N3', title: 'Menengah', color: 'var(--lvl-n3)', emoji: '🗻', desc: 'Berita, emosi, masyarakat, bisnis & kosakata abstrak.' }
];

const UNIT_SIZE = 20;
const UNIT_THEMES = {
  N4: ['Inti Harian', 'Gerak & Pikiran', 'Rumah & Dunia', 'Ilmu & Kota', 'Aktivitas', 'Waktu & Seni', 'Alam & Warna', 'Keluarga & Makan'],
  N3: [
    'Politik & Negara', 'Keputusan & Hasil', 'Ekonomi & Info', 'Penilaian & Hak', 'Perasaan & Hubungan',
    'Kemampuan & Proses', 'Pekerjaan & Biaya', 'Bahaya & Sekolah', 'Komunikasi & Kerja', 'Nasib & Harapan',
    'Pengamatan & Harga', 'Gerak & Kecepatan', 'Bahaya & Tanggung Jawab', 'Rumah Tangga', 'Kebiasaan & Emosi',
    'Kegiatan & Jalan Hidup', 'Mimpi & Malam', 'Tubuh & Sehari-hari', 'Sifat & Benda'
  ]
};

function compactToKanji(level, line, index, offset) {
  const [kanji, meaning, vocabStr] = line.split('|');
  const meta = metaN4N3[kanji];
  if (!meta) throw new Error(`Meta KanjiVG tidak ditemukan: ${kanji}`);
  const vocab = vocabStr.split(';').map((v) => {
    const [word, hira, mean] = v.split(',');
    return { word, hira, mean };
  });
  const unit = Math.floor(index / UNIT_SIZE);
  const rawParts = meta.elements.length > 0 ? meta.elements.slice(0, 3) : [meta.radical || kanji];
  const parts = rawParts.map((glyph) => {
    const isPhon = meta.phon && glyph === meta.phon;
    return {
      glyph,
      role: isPhon ? 'KOMPONEN BUNYI' : 'BUSHU / UNSUR',
      name: RADICAL_NAMES_ID[glyph] || `Komponen ${glyph}`,
      type: isPhon ? 'keisei' : 'bushu'
    };
  });
  const partText = parts.map((p) => `${p.glyph} (${p.name.replace(/^Komponen /, '')})`).join(' + ');
  const mnemonic =
    parts.length > 1 || parts[0].glyph !== kanji
      ? `Rakit komponennya: ${partText} → bayangkan gabungannya bermakna "${meaning.toUpperCase()}". Ingat lewat kosakata 「${vocab[0].word}」 (${vocab[0].mean}).`
      : `Kanji dasar "${meaning.toUpperCase()}" — kenali bentuknya lewat kosakata 「${vocab[0].word}」 (${vocab[0].mean}).`;
  const primary = vocab.find((v) => v.word.includes(kanji)) || vocab[0];
  return {
    level,
    order: offset + index + 1,
    levelOrder: index + 1,
    id: `${level.toLowerCase()}-${index + 1}-${kanji}`,
    kanji,
    chapter: `${level.toLowerCase()}-u${unit + 1}`,
    meaning,
    onyomi: meta.on || '—',
    kunyomi: meta.kun || '—',
    strokes: meta.strokeCount || 1,
    strokePaths: null, // dimuat lazy (lihat loadStrokePaths)
    radical: meta.radical || kanji,
    radicalName: RADICAL_NAMES_ID[meta.radical] || `Bushu ${meta.radical || kanji}`,
    phoneticComponent: meta.phon,
    keiseiNote: meta.phon ? `Keisei Moji · Komponen Bunyi: ${meta.phon}` : null,
    parts,
    mnemonic,
    vocab,
    blindPrompt: {
      maskedWord: primary.word.replace(kanji, ' [ ? ] '),
      hira: primary.hira,
      mean: primary.mean,
      fullWord: primary.word
    }
  };
}

const N5 = KANJI_N5_ALL.map((k) => ({ ...k, level: 'N5', levelOrder: k.order, chapter: k.chapter }));
const N4 = RAW_N4.map((line, i) => compactToKanji('N4', line, i, N5.length));
const N3 = [...RAW_N3_A, ...RAW_N3_B].map((line, i) => compactToKanji('N3', line, i, N5.length + N4.length));

export const KANJI_BY_LEVEL = { N5, N4, N3 };
export const KANJI_ALL = [...N5, ...N4, ...N3];
export const KANJI_MAP = new Map(KANJI_ALL.map((k) => [k.kanji, k]));
export const TOTAL_KANJI = KANJI_ALL.length;

function buildUnits(level, list) {
  const count = Math.ceil(list.length / UNIT_SIZE);
  return Array.from({ length: count }, (_, u) => {
    const items = list.slice(u * UNIT_SIZE, (u + 1) * UNIT_SIZE);
    const theme = UNIT_THEMES[level][u] || `Unit ${u + 1}`;
    return {
      id: `${level.toLowerCase()}-u${u + 1}`,
      label: `${u + 1}. ${theme} (${items.length})`,
      desc: `${level} Unit ${u + 1} · ${items.map((k) => k.kanji).slice(0, 6).join(' ')}…`
    };
  });
}

export const CHAPTERS_BY_LEVEL = {
  N5: N5_CHAPTERS.filter((c) => c.id !== 'all'),
  N4: buildUnits('N4', N4),
  N3: buildUnits('N3', N3)
};

let strokeCache = null;
/** Muat vektor goresan N4/N3 secara lazy (chunk terpisah, ±400KB). */
export async function loadStrokePaths(kanji) {
  const item = KANJI_MAP.get(kanji);
  if (!item) return [];
  if (item.level === 'N5') return item.strokePaths || [];
  if (!strokeCache) {
    const mod = await import('./kanjiStrokesN4N3.json');
    strokeCache = mod.default || mod;
  }
  return strokeCache[kanji] || [];
}

export function levelOf(kanji) {
  return KANJI_MAP.get(kanji)?.level || null;
}
