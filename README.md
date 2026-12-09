# KakuGo (書く語) — Aplikasi PWA Belajar & Latihan Bahasa Jepang (Full JLPT N5)

**KakuGo (書く語)** adalah aplikasi *Responsive Web / PWA* untuk belajar bahasa Jepang dari fondasi Hiragana/Katakana hingga seluruh **103 Kanji standar JLPT N5**:

1. **103 Kanji JLPT N5 Terstruktur dalam 9 Bab Topologis (`kanji103N5.js`):** Lengkap dengan dekonstruksi komponen arti (*Bushu*), petunjuk komponen bunyi (*Keisei Moji*), cerita *mnemonic* bahasa Indonesia, dan **206+ kosakata kontekstual**.
2. **Validasi Urutan Goresan Vektor *KanjiVG* & Animasi *Kakijun* (`strokeValidator.js`):** Memeriksa arah, titik awal, dan urutan setiap tarikan garis pada kotak 4 kuadran *Genkō Yōshi* melalui 3 tahap (*1. Guided Trace* → *2. Ghost Grid* → *3. Blind Vocab Recall*) serta stempel kelulusan **`合格` (Hanko)**.
3. **Tabel Penuh 46 Hiragana & 46 Katakana (*Kyōkasho* vs *Gothic*) + Skip Test (`kanaFull.js`):** Membandingkan bentuk tulisan tangan asli Jepang dengan huruf cetak layar beserta 6 pasangan huruf mirip (`き/さ`, `シ/ツ`, `ソ/ン`).
4. **Grammar S-O-V (6 Pola Partikel) & 10 Drill Konjugasi Refleks (`grammarAndStoriesN5.js`):** Dilengkapi catatan komparasi nuansa (`で vs に`, `あります vs います`, `~から ~まで`).
5. **3 Bab Cerita *Dynamic Furigana* (`i + 1`) & *Blind-First Listening*:** Furigana disembunyikan otomatis khusus pada kanji yang sudah dikuasai pengguna (tersinkronisasi dengan memori **FSRS** di `localStorage`), dilengkapi audio *Native TTS (`ja-JP`)* dan perekam suara *Shadowing*.

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Deploy ke Vercel

Repositori ini sudah dilengkapi `vercel.json` untuk Vite SPA + PWA:
1. Buka **Vercel Dashboard** → **Add New Project**.
2. Pilih repositori GitHub **`ilhamrab28-boop/kakugo`**.
3. Klik **Deploy** (`Vite` dan folder `dist` otomatis terdeteksi).

---

## Lisensi & Atribusi Dataset

* Data vektor urutan goresan dan struktur komponen Kanji (`src/data/kanjivgN5.json`) bersumber dari **[KanjiVG](https://kanjivg.tagaini.net/)** karya **Ulrich Apel**, dilisensikan di bawah **[Creative Commons Attribution-ShareAlike 3.0 (CC BY-SA 3.0)](https://creativecommons.org/licenses/by-sa/3.0/)**.
