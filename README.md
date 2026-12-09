# KakuGo (書く語) — Aplikasi PWA Belajar & Latihan Bahasa Jepang

**KakuGo (書く語)** adalah aplikasi *Responsive Web / PWA* untuk belajar bahasa Jepang dari fondasi Kana & JLPT N5 yang dirancang berdasarkan sains kognitif dan metode pembelajaran modern:

1. **Dekonstruksi *Bushu* & Pola Bunyi *Keisei Moji* (形声文字):** Memecah kanji rumit menjadi 2–3 *chunk* komponen visual serta mengelompokkan keluarga komponen fonetik (*On'yomi* yang sama, seperti `青` → `清`, `晴`, `精` = `SEI`).
2. **Latihan Menulis *3-Stage Fading Scaffolding* (*Muscle Memory*):** Kotak *Genkō Yōshi* interaktif (mendukung jari, mouse, dan *Stylus/Apple Pencil*) menggunakan tipografi buku teks asli Jepang (**`Klee One` / *Kyōkasho-tai***) melalui 3 tahap: *1. Guided Trace* → *2. Ghost Grid* → *3. Blind Vocab Recall* dengan stempel **`合格` (Hanko)**.
3. **Pohon Ketergantungan *Bushu* (*Topological Dependency Tree*):** Mengajarkan komponen dasar tepat sebelum kanji turunannya dibuka.
4. **Grammar S-O-V & Drill Konjugasi Refleks:** Penyusunan blok kalimat berbasis peran partikel (`は`, `が`, `を`, `に`, `で`) disertai catatan nuansa kontras (`で vs に`) dan latihan cepat perubahan bentuk kata kerja (*Ichidan vs Godan*).
5. **Immersion `i + 1` (*Dynamic Furigana* & *Blind-First Listening*):** Menyembunyikan furigana secara otomatis khusus pada kanji yang sudah dikuasai pengguna (terhubung langsung ke status memori **FSRS**), lengkap dengan *Text-to-Speech* bahasa Jepang (`ja-JP`) dan perekam suara *Shadowing*.

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Deploy ke Vercel

Repositori ini sudah dilengkapi `vercel.json` untuk Vite SPA + PWA:
1. Buka **Vercel Dashboard** → **Add New Project**.
2. Pilih repositori GitHub **`kakugo`**.
3. Klik **Deploy** (Framework Preset: `Vite`, Build Command: `npm run build`, Output Directory: `dist` akan terdeteksi otomatis).

---

## Desain Sistem (*Modern Washi & Sumi*)

Mendukung **Light Washi (`#FAF8F5`)** dan **Dark Sumi (`#131312`)** yang disinkronkan dengan token *Figma Design System*:
* **Hanko Vermilion (`#D94E34`):** Aksi utama & stempel kelulusan menulis.
* **Bushu Matcha (`#2E6F40`):** Penanda komponen arti (*radical*).
* **Keisei Indigo (`#2B4C7E`):** Penanda komponen petunjuk bunyi (*On'yomi*).
* **Particle Plum (`#7B4B94`):** Penanda peran struktur partikel kalimat.
