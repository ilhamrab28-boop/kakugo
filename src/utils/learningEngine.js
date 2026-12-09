const STORAGE_KEY = 'kakugo_learning_state_v1';

const DEFAULT_STATE = {
  theme: 'washi',
  kanaPassed: false,
  streakDays: 1,
  // Pre-seed basic N5 kanji so Dynamic Furigana immediately demonstrates mixed mastered vs new words
  masteredKanji: {
    '水': { stability: 12.4, reps: 4, lastReview: Date.now() - 86400000 },
    '人': { stability: 18.0, reps: 5, lastReview: Date.now() - 86400000 },
    '言': { stability: 9.2, reps: 3, lastReview: Date.now() - 86400000 },
    '私': { stability: 21.5, reps: 6, lastReview: Date.now() - 86400000 },
    '毎': { stability: 8.5, reps: 3, lastReview: Date.now() - 86400000 },
    '朝': { stability: 7.8, reps: 3, lastReview: Date.now() - 86400000 },
    '日': { stability: 25.0, reps: 7, lastReview: Date.now() - 86400000 },
    '本': { stability: 19.4, reps: 5, lastReview: Date.now() - 86400000 }
  },
  completedGrammarIds: [],
  completedStoryIds: [],
  knownWords: {},
  kotobaSeen: {},
  // --- Gamifikasi (v2) ---
  level: 'N5',
  xp: 0,
  dailyGoal: 60,
  lastActiveDate: null,
  daily: { date: null, xp: 0, kanji: 0, quiz: 0, review: 0 },
  xpLog: {},
  bestCombo: 0,
  quizStats: { answered: 0, correct: 0, rounds: 0, perfect: 0 },
  reviewCount: 0,
  sound: true
};

const DAY_MS = 86400000;

export function todayKey(date = new Date()) {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function freshDaily(state) {
  const today = todayKey();
  return state.daily && state.daily.date === today ? state.daily : { date: today, xp: 0, kanji: 0, quiz: 0, review: 0 };
}

/** Tambah XP + hitung streak harian. `counters` contoh: { kanji: 1 } */
export function applyActivity(state, amount = 0, counters = {}) {
  const today = todayKey();
  const yesterday = todayKey(Date.now() - DAY_MS);
  let streakDays = state.streakDays || 0;
  if (state.lastActiveDate !== today) {
    streakDays = state.lastActiveDate === yesterday ? streakDays + 1 : 1;
  }
  const daily = { ...freshDaily(state) };
  daily.xp += amount;
  for (const [k, v] of Object.entries(counters)) daily[k] = (daily[k] || 0) + v;
  const xpLog = { ...(state.xpLog || {}), [today]: ((state.xpLog || {})[today] || 0) + amount };
  // Simpan log 60 hari terakhir saja
  const keys = Object.keys(xpLog).sort();
  while (keys.length > 60) delete xpLog[keys.shift()];
  return { ...state, xp: (state.xp || 0) + amount, daily, xpLog, streakDays, lastActiveDate: today };
}

export function getDaily(state) {
  return freshDaily(state);
}

/** Level pemain: XP untuk mencapai level L = 40 * (L-1)^2 */
export function playerLevelInfo(xp = 0) {
  const level = Math.floor(Math.sqrt(xp / 40)) + 1;
  const base = 40 * (level - 1) ** 2;
  const next = 40 * level ** 2;
  return { level, base, next, progress: (xp - base) / (next - base) };
}

const RANKS = [
  [1, '見習い', 'Minarai · Murid Baru'],
  [4, '門下生', 'Monkasei · Murid Dojo'],
  [8, '書生', 'Shosei · Pelajar Tekun'],
  [12, '筆士', 'Hisshi · Pendekar Kuas'],
  [17, '師範代', 'Shihandai · Asisten Guru'],
  [23, '先生', 'Sensei · Guru Kanji'],
  [30, '達人', 'Tatsujin · Ahli Sejati']
];

export function rankFor(level) {
  let r = RANKS[0];
  for (const rank of RANKS) if (level >= rank[0]) r = rank;
  return { jp: r[1], title: r[2] };
}

/** Kartu jatuh tempo review: lastReview + stability(hari) <= sekarang */
export function getDueCards(masteredMap, now = Date.now()) {
  return Object.entries(masteredMap)
    .map(([kanji, card]) => ({ kanji, ...card, dueAt: (card.lastReview || 0) + (card.stability || 1) * DAY_MS }))
    .filter((c) => c.dueAt <= now)
    .sort((a, b) => a.dueAt - b.dueAt);
}

export function nextDueAt(masteredMap) {
  const times = Object.values(masteredMap).map((c) => (c.lastReview || 0) + (c.stability || 1) * DAY_MS);
  return times.length ? Math.min(...times) : null;
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      daily: { ...DEFAULT_STATE.daily, ...(parsed.daily || {}) },
      quizStats: { ...DEFAULT_STATE.quizStats, ...(parsed.quizStats || {}) },
      masteredKanji: { ...DEFAULT_STATE.masteredKanji, ...(parsed.masteredKanji || {}) }
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveProgress(nextState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

/**
 * Simplified FSRS-inspired stability update:
 * - grade 4 (Easy / Blind Write Pass): boosts stability x2.4
 * - grade 3 (Good / Guided Pass): boosts stability x1.7
 * - grade 2 (Hard / Sulit): boosts stability x1.2
 * - grade 1 (Forgot / Peeked Furigana in Story): drops stability so it returns to review queue!
 */
export function updateFsrsCard(currentMap, kanjiChar, grade = 3) {
  const prev = currentMap[kanjiChar] || { stability: 1.0, reps: 0 };
  if (grade === 1) {
    const updated = { ...currentMap };
    delete updated[kanjiChar];
    return updated;
  }
  const factor = grade >= 4 ? 2.4 : grade === 2 ? 1.2 : 1.7;
  const nextStability = Number(Math.min(120, Math.max(1.5, prev.stability * factor + 1.2)).toFixed(1));
  return {
    ...currentMap,
    [kanjiChar]: {
      stability: nextStability,
      reps: prev.reps + 1,
      lastReview: Date.now()
    }
  };
}

/**
 * Native Web Speech API Japanese TTS (works offline/online across Chrome, Edge, Safari, Android, iOS)
 */
export function speakJapanese(text, rate = 0.9) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'ja-JP';
  utter.rate = rate;

  const voices = window.speechSynthesis.getVoices();
  const jpVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ja'));
  if (jpVoice) utter.voice = jpVoice;

  window.speechSynthesis.speak(utter);
  return true;
}

/** Efek suara ringan via WebAudio (tanpa file). */
let audioCtx = null;
export function playTone(kind = 'ok') {
  try {
    if (typeof window === 'undefined') return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = audioCtx || new AC();
    const notes = { ok: [660, 880], bad: [220, 180], level: [523, 659, 784, 1047] }[kind] || [660];
    notes.forEach((freq, i) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = kind === 'bad' ? 'square' : 'sine';
      o.frequency.value = freq;
      const t = audioCtx.currentTime + i * 0.09;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(kind === 'bad' ? 0.04 : 0.08, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g).connect(audioCtx.destination);
      o.start(t);
      o.stop(t + 0.2);
    });
  } catch {
    // abaikan
  }
}
