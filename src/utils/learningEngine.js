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
  completedStoryIds: []
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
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
 * - grade 1 (Forgot / Peeked Furigana in Story): drops stability so it returns to review queue!
 */
export function updateFsrsCard(currentMap, kanjiChar, grade = 3) {
  const prev = currentMap[kanjiChar] || { stability: 1.0, reps: 0 };
  if (grade === 1) {
    const updated = { ...currentMap };
    delete updated[kanjiChar];
    return updated;
  }
  const factor = grade >= 4 ? 2.4 : 1.7;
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
