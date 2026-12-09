import fs from 'node:fs/promises';
import path from 'node:path';

const N5_KANJI = [
  // 1. Angka & Mata Uang (14)
  '一','二','三','四','五','六','七','八','九','十','百','千','万','円',
  // 2. Hari, Kalender & Waktu (18)
  '日','月','火','水','木','金','土','午','年','時','分','半','今','先','来','週','毎','間',
  // 3. Manusia, Keluarga & Tubuh (14)
  '人','子','女','男','父','母','友','生','名','目','耳','口','手','足',
  // 4. Alam & Cuaca (8)
  '山','川','田','天','気','雨','空','花',
  // 5. Arah & Posisi (12)
  '上','下','中','外','右','左','前','後','東','西','南','北',
  // 6. Tempat, Masyarakat & Sekolah (11)
  '国','社','店','駅','道','車','電','学','校','本','何',
  // 7. Bahasa & Komunikasi (6)
  '言','語','話','読','書','聞',
  // 8. Kata Kerja Inti (10)
  '行','出','入','見','食','飲','買','休','立','会',
  // 9. Kata Sifat & Ukuran/Warna (10)
  '大','小','高','安','新','古','長','多','少','白'
];

const unique = [...new Set(N5_KANJI)];
if (unique.length !== 103) {
  throw new Error(`Expected 103 unique N5 Kanji, got ${unique.length}`);
}

function toHex5(ch) {
  return ch.codePointAt(0).toString(16).padStart(5, '0');
}

function parseKanjiVg(svgText, kanjiChar) {
  const strokePathsSection = svgText.split('<g id="kvg:StrokeNumbers')[0] || svgText;
  const pathRegex = /<path[^>]*\bd="([^"]+)"[^>]*\/?>/g;
  const strokes = [];
  let m;
  while ((m = pathRegex.exec(strokePathsSection)) !== null) {
    strokes.push(m[1]);
  }

  const elemRegex = /kvg:element="([^"]+)"/g;
  const elements = [];
  while ((m = elemRegex.exec(strokePathsSection)) !== null) {
    if (m[1] !== kanjiChar && !elements.includes(m[1])) {
      elements.push(m[1]);
    }
  }

  const radMatch = strokePathsSection.match(/kvg:element="([^"]+)"[^>]*kvg:radical="general"|kvg:radical="general"[^>]*kvg:element="([^"]+)"/);
  const radical = radMatch ? (radMatch[1] || radMatch[2]) : (elements[0] || kanjiChar);

  const phonMatch = strokePathsSection.match(/kvg:phon="([^"]+)"/);
  const phon = phonMatch ? phonMatch[1] : null;

  return { strokes, elements, radical, phon };
}

async function main() {
  const result = {};
  const batchSize = 15;
  for (let i = 0; i < unique.length; i += batchSize) {
    const slice = unique.slice(i, i + batchSize);
    await Promise.all(
      slice.map(async (ch) => {
        const hex = toHex5(ch);
        const url = `https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${hex}.svg`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Failed ${ch} (${hex}): ${res.status}`);
        const xml = await res.text();
        result[ch] = parseKanjiVg(xml, ch);
      })
    );
    process.stdout.write(`Fetched ${Math.min(i + batchSize, unique.length)}/${unique.length}\n`);
  }

  const outPath = path.resolve('src/data/kanjivgN5.json');
  await fs.writeFile(outPath, JSON.stringify(result), 'utf8');
  const stat = await fs.stat(outPath);
  console.log(`Saved ${Object.keys(result).length} KanjiVG records (${(stat.size / 1024).toFixed(1)} KB) to ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
