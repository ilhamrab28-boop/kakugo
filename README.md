# KakuGo (書く語) — Aplikasi PWA Belajar & Latihan Bahasa Jepang (JLPT N5 → N3)

**KakuGo (書く語)** adalah aplikasi *Responsive Web / PWA* untuk belajar bahasa Jepang dari fondasi Hiragana/Katakana hingga seluruh **103 Kanji standar JLPT N5**:

1. **103 Kanji JLPT N5 Terstruktur dalam 9 Bab Topologis (`kanji103N5.js`):** Lengkap dengan dekonstruksi komponen arti (*Bushu*), petunjuk komponen bunyi (*Keisei Moji*), cerita *mnemonic* bahasa Indonesia, dan **206+ kosakata kontekstual**.
2. **Validasi Urutan Goresan Vektor *KanjiVG* & Animasi *Kakijun* (`strokeValidator.js`):** Memeriksa arah, titik awal, dan urutan setiap tarikan garis pada kotak 4 kuadran *Genkō Yōshi* melalui 3 tahap (*1. Guided Trace* → *2. Ghost Grid* → *3. Blind Vocab Recall*) serta stempel kelulusan **`合格` (Hanko)**.
3. **Tabel Penuh 46 Hiragana & 46 Katakana (*Kyōkasho* vs *Gothic*) + Skip Test (`kanaFull.js`):** Membandingkan bentuk tulisan tangan asli Jepang dengan huruf cetak layar beserta 6 pasangan huruf mirip (`き/さ`, `シ/ツ`, `ソ/ン`).
4. **Grammar S-O-V (6 Pola Partikel) & 10 Drill Konjugasi Refleks (`grammarAndStoriesN5.js`):** Dilengkapi catatan komparasi nuansa (`で vs に`, `あります vs います`, `~から ~まで`).
5. **3 Bab Cerita *Dynamic Furigana* (`i + 1`) & *Blind-First Listening*:** Furigana disembunyikan otomatis khusus pada kanji yang sudah dikuasai pengguna (tersinkronisasi dengan memori **FSRS** di `localStorage`), dilengkapi audio *Native TTS (`ja-JP`)* dan perekam suara *Shadowing*.

### 🆕 Versi 0.2 — Upgrade hingga JLPT N3

6. **613 Kanji N5 + N4 + N3** (103 N5 · 144 N4 · 366 N3) dengan arti bahasa Indonesia, bacaan On/Kun, 2 kosakata per kanji, dekonstruksi komponen otomatis, dan validasi goresan *KanjiVG* untuk semua level. N4 dibagi 8 unit, N3 dibagi 19 unit. Vektor goresan N4/N3 dimuat *lazy* (chunk terpisah).
7. **Pemilih Level Global (N5/N4/N3)** — Studio Kanji, Kuis, Grammar, dan Cerita mengikuti level aktif.
8. **Arena Latihan ⚡** — *Kuis Kilat* berwaktu (Kanji→Arti, Kosakata→Bacaan, Arti→Kanji, Campuran) dengan kombo, nyawa, bintang hasil; dan *Review SRS* untuk kartu yang jatuh tempo (Lupa/Sulit/Bagus/Mudah).
9. **Grammar N4 & N3** — 36 kartu pola (〜たことがある, 〜ば, pasif/kausatif, keigo, 〜ようになる, 〜はずだ, 〜によると, dll.) lengkap dengan contoh, audio, dan kuis isian; 14 drill konjugasi lanjutan (potensial, volitional, kondisional, pasif, kausatif, kausatif-pasif, keigo).
10. **4 Cerita Baru N4/N3** dengan Dynamic Furigana yang tersinkron ke kanji yang sudah dikuasai.
11. **Gamifikasi** — XP & level pemain dengan gelar (見習い → 達人), streak harian, target harian (30/60/120 XP), misi harian, grafik XP 7 hari, 15 lencana pencapaian, notifikasi XP, confetti, dan efek suara (bisa dimatikan).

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

* Daftar level JLPT dan bacaan On/Kun kanji N4/N3 (`src/data/kanjiMetaN4N3.json`) diambil dari **[kanji-data](https://github.com/davidluzgouveia/kanji-data)** (MIT), yang bersumber dari **KANJIDIC2** (EDRDG, CC BY-SA 4.0). Regenerasi: `npm run data:n4n3`.
* Data vektor urutan goresan dan struktur komponen Kanji (`src/data/kanjivgN5.json`, `src/data/kanjiStrokesN4N3.json`) bersumber dari **[KanjiVG](https://kanjivg.tagaini.net/)** karya **Ulrich Apel**, dilisensikan di bawah **[Creative Commons Attribution-ShareAlike 3.0 (CC BY-SA 3.0)](https://creativecommons.org/licenses/by-sa/3.0/)**.
