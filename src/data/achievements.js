// Lencana pencapaian KakuGo. `stats` dihitung di App.
export const ACHIEVEMENTS = [
  { id: 'first-stroke', icon: 'brush', title: 'Goresan Pertama', desc: 'Lulus menulis 1 kanji', check: (s) => s.passedAny },
  { id: 'n5-half', icon: 'sprout', title: 'Tunas N5', desc: 'Kuasai 50 kanji N5', check: (s) => s.byLevel.N5 >= 50 },
  { id: 'n5-full', icon: 'trees', title: 'Tamat N5', desc: 'Kuasai seluruh 103 kanji N5', check: (s) => s.byLevel.N5 >= 103 },
  { id: 'n4-start', icon: 'flower', title: 'Mekar N4', desc: 'Kuasai 25 kanji N4', check: (s) => s.byLevel.N4 >= 25 },
  { id: 'n4-full', icon: 'castle', title: 'Tamat N4', desc: 'Kuasai seluruh kanji N4', check: (s) => s.byLevel.N4 >= s.totalByLevel.N4 },
  { id: 'n3-start', icon: 'mountain', title: 'Pendaki N3', desc: 'Kuasai 50 kanji N3', check: (s) => s.byLevel.N3 >= 50 },
  { id: 'n3-full', icon: 'crown', title: 'Penakluk N3', desc: 'Kuasai seluruh kanji N3', check: (s) => s.byLevel.N3 >= s.totalByLevel.N3 },
  { id: 'streak-3', icon: 'flame', title: 'Api Kecil', desc: 'Streak belajar 3 hari', check: (s) => s.streak >= 3 },
  { id: 'streak-7', icon: 'sparkles', title: 'Seminggu Penuh', desc: 'Streak belajar 7 hari', check: (s) => s.streak >= 7 },
  { id: 'combo-10', icon: 'zap', title: 'Kombo Petir', desc: 'Kombo 10 jawaban benar di Kuis Kilat', check: (s) => s.bestCombo >= 10 },
  { id: 'perfect', icon: 'target', title: 'Sempurna', desc: 'Selesaikan 1 ronde kuis tanpa salah', check: (s) => s.perfectRounds >= 1 },
  { id: 'reviewer', icon: 'repeat', title: 'Penjaga Ingatan', desc: 'Selesaikan 30 review SRS', check: (s) => s.reviews >= 30 },
  { id: 'grammar-10', icon: 'puzzle', title: 'Arsitek Kalimat', desc: 'Kuasai 10 pola grammar', check: (s) => s.grammar >= 10 },
  { id: 'stories', icon: 'book', title: 'Kutu Buku', desc: 'Lulus kuis 4 cerita', check: (s) => s.stories >= 4 },
  { id: 'kotoba-100', icon: 'languages', title: 'Kolektor Kotoba', desc: 'Hafalkan 100 kosakata', check: (s) => (s.kotoba || 0) >= 100 },
  { id: 'xp-1000', icon: 'gem', title: 'Seribu XP', desc: 'Kumpulkan 1.000 XP', check: (s) => s.xp >= 1000 }
];
