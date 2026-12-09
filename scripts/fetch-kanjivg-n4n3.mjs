/**
 * Membangun src/data/kanjiMetaN4N3.json + kanjiStrokesN4N3.json untuk kanji JLPT N4 & N3.
 * - Daftar level & bacaan On/Kun: davidluzgouveia/kanji-data (MIT, turunan KANJIDIC2 — CC BY-SA 4.0)
 * - Vektor goresan & komponen: KanjiVG (CC BY-SA 3.0)
 * Kanji yang sudah ada di kurikulum 103 N5 KakuGo dilewati.
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const N5_EXISTING = [...'一二三四五六七八九十百千万円日月火水木金土午年時分半今先来週毎間人子女男父母友生名目耳口手足山川田天気雨空花上下中外右左前後東西南北国社店駅道車電学校本何言語話読書聞行出入見食飲買休立会大小高安新古長多少白'];

const toKata = (s) => s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
const toHex5 = (ch) => ch.codePointAt(0).toString(16).padStart(5, '0');

function parseKanjiVg(svgText, kanjiChar) {
  const sec = svgText.split('<g id="kvg:StrokeNumbers')[0] || svgText;
  const strokes = [...sec.matchAll(/<path[^>]*\bd="([^"]+)"[^>]*\/?>/g)].map((m) => m[1]);
  const elements = [];
  for (const m of sec.matchAll(/kvg:element="([^"]+)"/g)) {
    if (m[1] !== kanjiChar && !elements.includes(m[1])) elements.push(m[1]);
  }
  const rad = sec.match(/kvg:element="([^"]+)"[^>]*kvg:radical="general"|kvg:radical="general"[^>]*kvg:element="([^"]+)"/);
  const phon = sec.match(/kvg:phon="([^"]+)"/);
  return {
    strokes,
    elements,
    radical: rad ? rad[1] || rad[2] : elements[0] || kanjiChar,
    phon: phon ? phon[1] : null
  };
}

async function main() {
  const res = await fetch('https://raw.githubusercontent.com/davidluzgouveia/kanji-data/master/kanji.json');
  const data = await res.json();
  const skip = new Set(N5_EXISTING);
  const pick = (lvl) =>
    Object.entries(data)
      .filter(([k, v]) => v.jlpt_new === lvl && !skip.has(k))
      .sort((a, b) => (a[1].freq || 9999) - (b[1].freq || 9999));
  const targets = [...pick(4).map((e) => ['N4', ...e]), ...pick(3).map((e) => ['N3', ...e])];

  const out = {};
  for (let i = 0; i < targets.length; i += 20) {
    await Promise.all(
      targets.slice(i, i + 20).map(async ([level, ch, info]) => {
        const r = await fetch(`https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${toHex5(ch)}.svg`);
        if (!r.ok) throw new Error(`KanjiVG gagal ${ch}: ${r.status}`);
        out[ch] = {
          level,
          on: (info.readings_on || []).map(toKata).join(' / '),
          kun: (info.readings_kun || []).slice(0, 3).join(' / '),
          ...parseKanjiVg(await r.text(), ch)
        };
      })
    );
    process.stdout.write(`${Math.min(i + 20, targets.length)}/${targets.length}\n`);
  }
  // Pertahankan urutan frekuensi
  const ordered = {};
  for (const [, ch] of targets) ordered[ch] = out[ch];
  // Meta (dibundel langsung) dan vektor goresan (dimuat lazy saat latihan menulis)
  const meta = {};
  const strokes = {};
  for (const [ch, v] of Object.entries(ordered)) {
    const { strokes: paths, ...rest } = v;
    meta[ch] = { ...rest, strokeCount: paths.length };
    strokes[ch] = paths;
  }
  await fs.writeFile(path.resolve('src/data/kanjiMetaN4N3.json'), JSON.stringify(meta), 'utf8');
  await fs.writeFile(path.resolve('src/data/kanjiStrokesN4N3.json'), JSON.stringify(strokes), 'utf8');
  console.log(`Tersimpan ${targets.length} kanji (meta + goresan)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
