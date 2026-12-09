import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CHAPTERS_BY_LEVEL, KANJI_ALL, KANJI_BY_LEVEL, KANJI_MAP, LEVELS } from './data/kanjiCatalog';
import { GRAMMAR_PATTERNS } from './data/grammarStoriesN4N3';
import { ACHIEVEMENTS } from './data/achievements';
import {
  applyActivity,
  getDaily,
  getDueCards,
  loadProgress,
  playTone,
  playerLevelInfo,
  rankFor,
  saveProgress,
  todayKey,
  updateFsrsCard
} from './utils/learningEngine';
import KanjiStudioView from './components/KanjiStudioView';
import BushuTreeView from './components/BushuTreeView';
import GrammarDojoView from './components/GrammarDojoView';
import ImmersionStoryView from './components/ImmersionStoryView';
import KanaOnboardingView from './components/KanaOnboardingView';
import PracticeArenaView from './components/PracticeArenaView';
import KotobaView from './components/KotobaView';
import { KOTOBA_BY_LEVEL } from './data/kotobaCatalog';
import { Confetti, ProgressRing, Toasts } from './components/Celebrations';
import {
  AchvIcon, BellOff, Bell, Check, CircleCheck, Flame, Headphones, InkBrushIcon, LevelIcon, Lock, Moon, Network, Puzzle,
  Repeat, ScrollText, Sun, Target, ToriiIcon, KanaIcon, Trophy, TrendingUp, Zap, Award, Castle, ChevronRight, Turtle, Footprints, BookOpenText
} from './components/Icons';

const NAV_ITEMS = [
  { id: 'dojo', icon: ToriiIcon, label: 'Dojo Hari Ini', shortLabel: 'Dojo' },
  { id: 'kanji', icon: InkBrushIcon, label: 'Kanji & Menulis', shortLabel: 'Kanji' },
  { id: 'arena', icon: Zap, label: 'Kuis & Review SRS', shortLabel: 'Kuis' },
  { id: 'kotoba', icon: BookOpenText, label: 'Daftar Kotoba', shortLabel: 'Kotoba' },
  { id: 'grammar', icon: Puzzle, label: 'Grammar N5–N3', shortLabel: 'Grammar' },
  { id: 'immersion', icon: Headphones, label: 'Cerita & Listening', shortLabel: 'Cerita' },
  { id: 'tree', icon: Network, label: 'Pohon Bushu', shortLabel: 'Bushu' },
  { id: 'kana', icon: KanaIcon, label: 'Tabel Kana & Skip', shortLabel: 'Kana' }
];
const MOBILE_NAV = ['dojo', 'kanji', 'kotoba', 'arena', 'grammar', 'immersion'];

function greeting() {
  const h = new Date().getHours();
  if (h < 11) return ['おはよう!', 'Selamat pagi'];
  if (h < 17) return ['こんにちは!', 'Selamat siang'];
  return ['こんばんは!', 'Selamat malam'];
}

export default function App() {
  const [progress, setProgress] = useState(() => loadProgress());
  const [activeTab, setActiveTab] = useState('dojo');
  const [kanjiInitialStage, setKanjiInitialStage] = useState(1);
  const [selectedKanjiChar, setSelectedKanjiChar] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [confettiKey, setConfettiKey] = useState(0);
  const toastId = useRef(0);
  const level = progress.level || 'N5';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', progress.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', progress.theme === 'sumi' ? '#131312' : '#FAF8F5');
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const pushToast = useCallback((text, tone = 'xp') => {
    toastId.current += 1;
    const id = toastId.current;
    setToasts((t) => [...t.slice(-3), { id, text, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
  }, []);

  const celebrate = useCallback(() => setConfettiKey((k) => k + 1), []);

  const progressRef = useRef(progress);
  progressRef.current = progress;

  /** Pusat pemberian XP: hitung naik level & target harian (tanpa efek samping di updater) */
  const earn = useCallback(
    (amount, reason, counters = {}, mutate = (st) => st) => {
      const prev = progressRef.current;
      const before = playerLevelInfo(prev.xp || 0).level;
      const goalBefore = getDaily(prev).xp >= (prev.dailyGoal || 60);
      const next = mutate(applyActivity(prev, amount, counters));
      progressRef.current = next;
      setProgress(next);
      const after = playerLevelInfo(next.xp).level;
      const goalAfter = getDaily(next).xp >= (next.dailyGoal || 60);
      if (amount > 0) pushToast(`+${amount} XP · ${reason}`);
      if (after > before) {
        pushToast(`Naik ke Level ${after}! ${rankFor(after).jp}`, 'level');
        celebrate();
        if (prev.sound) playTone('level');
      } else if (goalAfter && !goalBefore) {
        pushToast('Target harian tercapai!', 'goal');
        celebrate();
        if (prev.sound) playTone('level');
      }
    },
    [pushToast, celebrate]
  );

  function setLevel(nextLevel) {
    setProgress((prev) => ({ ...prev, level: nextLevel }));
  }

  function toggleTheme() {
    setProgress((prev) => ({ ...prev, theme: prev.theme === 'washi' ? 'sumi' : 'washi' }));
  }

  function toggleSound() {
    setProgress((prev) => ({ ...prev, sound: !prev.sound }));
  }

  function handlePassKanji(kanjiChar, grade = 3) {
    const gained = grade >= 4 ? 35 : 20;
    if (progress.sound) playTone('ok');
    earn(gained, `Lulus menulis 「${kanjiChar}」`, { kanji: 1 }, (s) => ({
      ...s,
      writeCount: (s.writeCount || 0) + 1,
      masteredKanji: updateFsrsCard(s.masteredKanji, kanjiChar, grade)
    }));
  }

  function handleToggleStoryKanji(kanjiChars, shouldMaster) {
    setProgress((prev) => {
      let nextMap = { ...prev.masteredKanji };
      for (const ch of kanjiChars) nextMap = updateFsrsCard(nextMap, ch, shouldMaster ? 3 : 1);
      return { ...prev, masteredKanji: nextMap };
    });
  }

  function openKanjiForPractice(kanjiChar, stage = 1) {
    const item = KANJI_MAP.get(kanjiChar);
    if (item && item.level !== level) setLevel(item.level);
    setSelectedKanjiChar(kanjiChar);
    setKanjiInitialStage(stage);
    setActiveTab('kanji');
  }

  function handleQuizAnswer(ok, gained, combo) {
    if (progress.sound) playTone(ok ? 'ok' : 'bad');
    if (ok) {
      earn(gained, combo >= 3 ? `Kombo ${combo}×!` : 'Jawaban benar', {}, (s) => ({
        ...s,
        bestCombo: Math.max(s.bestCombo || 0, combo),
        quizStats: { ...s.quizStats, answered: s.quizStats.answered + 1, correct: s.quizStats.correct + 1 }
      }));
    } else {
      setProgress((s) => ({ ...s, quizStats: { ...s.quizStats, answered: s.quizStats.answered + 1 } }));
    }
  }

  function handleQuizRoundEnd({ perfect }) {
    earn(perfect ? 25 : 10, perfect ? 'Ronde sempurna!' : 'Ronde selesai', { quiz: 1 }, (s) => ({
      ...s,
      quizStats: { ...s.quizStats, rounds: s.quizStats.rounds + 1, perfect: s.quizStats.perfect + (perfect ? 1 : 0) }
    }));
    if (perfect) celebrate();
  }

  function handleReviewGrade(kanjiChar, grade) {
    earn(grade === 1 ? 2 : 8, `Review 「${kanjiChar}」`, { review: 1 }, (s) => ({
      ...s,
      reviewCount: (s.reviewCount || 0) + 1,
      masteredKanji: updateFsrsCard(s.masteredKanji, kanjiChar, grade)
    }));
  }

  function handleCompleteGrammar(id) {
    setProgress((s) =>
      s.completedGrammarIds.includes(id) ? s : { ...s, completedGrammarIds: [...s.completedGrammarIds, id] }
    );
  }

  function handleCompleteStory(id) {
    if (progress.completedStoryIds.includes(id)) return;
    earn(30, 'Lulus kuis cerita', {}, (s) => ({ ...s, completedStoryIds: [...s.completedStoryIds, id] }));
    celebrate();
  }

  function handleToggleKnown(word, known) {
    const prev = progressRef.current;
    const map = prev.knownWords || {};
    if (known) {
      if (map[word]) return;
      const firstTime = !(prev.kotobaSeen || {})[word];
      const mutate = (s) => ({
        ...s,
        knownWords: { ...(s.knownWords || {}), [word]: Date.now() },
        kotobaSeen: { ...(s.kotobaSeen || {}), [word]: 1 }
      });
      if (firstTime) earn(2, 'Kotoba hafal', {}, mutate);
      else {
        const n = mutate(prev);
        progressRef.current = n;
        setProgress(n);
      }
    } else {
      if (!map[word]) return;
      const next = { ...map };
      delete next[word];
      const n = { ...prev, knownWords: next };
      progressRef.current = n;
      setProgress(n);
    }
  }

  // ---- Statistik turunan ----
  const byLevel = useMemo(() => {
    const out = { N5: 0, N4: 0, N3: 0 };
    for (const ch of Object.keys(progress.masteredKanji)) {
      const k = KANJI_MAP.get(ch);
      if (k) out[k.level] += 1;
    }
    return out;
  }, [progress.masteredKanji]);
  const totalByLevel = { N5: KANJI_BY_LEVEL.N5.length, N4: KANJI_BY_LEVEL.N4.length, N3: KANJI_BY_LEVEL.N3.length };
  const masteredTotal = byLevel.N5 + byLevel.N4 + byLevel.N3;
  const levelList = KANJI_BY_LEVEL[level];
  const remaining = levelList.filter((k) => !progress.masteredKanji[k.kanji]);
  const nextRecommended = remaining[0] || levelList[0];
  const lvlInfo = playerLevelInfo(progress.xp || 0);
  const rank = rankFor(lvlInfo.level);
  const daily = getDaily(progress);
  const dueCount = getDueCards(progress.masteredKanji).length;
  const stats = {
    byLevel,
    totalByLevel,
    passedAny: (progress.writeCount || 0) > 0,
    streak: progress.lastActiveDate === todayKey() || progress.lastActiveDate === todayKey(Date.now() - 86400000) ? progress.streakDays || 0 : 0,
    bestCombo: progress.bestCombo || 0,
    perfectRounds: progress.quizStats.perfect,
    reviews: progress.reviewCount || 0,
    grammar: progress.completedGrammarIds.length,
    stories: progress.completedStoryIds.length,
    kotoba: Object.keys(progress.knownWords || {}).length,
    xp: progress.xp || 0
  };
  const unlocked = ACHIEVEMENTS.filter((a) => a.check(stats));

  // Lencana baru → notifikasi
  const seenBadges = useRef(null);
  useEffect(() => {
    const ids = unlocked.map((a) => a.id);
    if (seenBadges.current === null) {
      seenBadges.current = new Set(ids);
      return;
    }
    for (const a of unlocked) {
      if (!seenBadges.current.has(a.id)) {
        seenBadges.current.add(a.id);
        pushToast(`Lencana baru: ${a.title}`, 'badge');
        celebrate();
      }
    }
  }, [unlocked.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const [hello, helloId] = greeting();
  const currentLevelMeta = LEVELS.find((l) => l.id === level);
  const quests = [
    { icon: Target, label: `Kumpulkan ${progress.dailyGoal} XP`, value: daily.xp, target: progress.dailyGoal, go: 'arena' },
    { icon: InkBrushIcon, label: 'Lulus menulis 2 kanji', value: daily.kanji, target: 2, go: 'kanji' },
    { icon: Zap, label: 'Selesaikan 1 ronde Kuis Kilat', value: daily.quiz, target: 1, go: 'arena' },
    { icon: Repeat, label: dueCount > 0 ? `Review ${Math.min(5, dueCount)} kartu SRS` : 'Review kartu SRS (belum ada)', value: daily.review, target: Math.max(1, Math.min(5, dueCount || 1)), go: 'arena' }
  ];

  return (
    <div className="app-shell">
      <Confetti burstKey={confettiKey} />
      <Toasts items={toasts} />

      {/* SIDEBAR DESKTOP */}
      <aside className="sidebar">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="logo-seal font-hanko">書語</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, lineHeight: 1.15 }}>KakuGo</div>
                <div style={{ fontSize: 11.5, color: 'var(--color-ink-muted)' }}>JLPT N5 → N3 · {KANJI_ALL.length} Kanji</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              <button type="button" className="btn btn-subtle btn-icon" onClick={toggleSound} title="Efek suara">
                {progress.sound ? <Bell size={15} /> : <BellOff size={15} />}
              </button>
              <button type="button" className="btn btn-subtle btn-icon" onClick={toggleTheme} title="Tema Washi / Sumi">
                {progress.theme === 'washi' ? <Moon size={15} /> : <Sun size={15} />}
              </button>
            </div>
          </div>

          {/* Kartu pemain mini */}
          <div className="player-mini">
            <div className="player-avatar font-hanko">{rank.jp.slice(0, 1)}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
                <strong>Lv {lvlInfo.level} · {rank.jp}</strong>
                <span title="Streak" className="inline-ic streak-ic"><Flame size={13} /> {stats.streak}</span>
              </div>
              <div className="xp-track"><div className="xp-fill" style={{ width: `${Math.round(lvlInfo.progress * 100)}%` }} /></div>
              <div style={{ fontSize: 10.5, color: 'var(--color-ink-muted)', marginTop: 3 }}>
                {progress.xp} / {lvlInfo.next} XP
              </div>
            </div>
          </div>

          <LevelSwitcher level={level} onChange={setLevel} byLevel={byLevel} totalByLevel={totalByLevel} />

          <nav style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button key={item.id} type="button" onClick={() => setActiveTab(item.id)} className={`nav-item ${active ? 'active' : ''}`}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="nav-icon"><item.icon size={18} /></span>
                    <span>{item.label}</span>
                  </span>
                  {item.id === 'kanji' && (
                    <span className="badge badge-hanko nav-badge">{byLevel[level]}/{totalByLevel[level]}</span>
                  )}
                  {item.id === 'arena' && dueCount > 0 && <span className="badge badge-keisei nav-badge">{dueCount}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        <div style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: 12, fontSize: 12, color: 'var(--color-ink-secondary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span>Total Kanji Dikuasai</span>
            <strong style={{ color: 'var(--color-ink-bushu)' }}>{masteredTotal} / {KANJI_ALL.length}</strong>
          </div>
          <div className="stack-bar">
            {LEVELS.map((l) => (
              <div key={l.id} style={{ width: `${(byLevel[l.id] / KANJI_ALL.length) * 100}%`, background: l.color }} />
            ))}
          </div>
          <div style={{ fontSize: 10.5, color: 'var(--color-ink-muted)', marginTop: 8 }}>
            Data goresan SVG: KanjiVG (CC BY-SA 3.0)
          </div>
        </div>
      </aside>

      <div className="main-area">
        {/* HEADER MOBILE */}
        <header className="top-mobile-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div className="logo-seal small font-hanko">書語</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.1 }}>KakuGo</div>
              <div style={{ fontSize: 11, color: 'var(--color-ink-muted)' }}>Lv {lvlInfo.level} · {stats.streak} hari streak · {progress.xp} XP</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <select className="level-select" value={level} onChange={(e) => setLevel(e.target.value)} aria-label="Pilih level JLPT">
              {LEVELS.map((l) => (
                <option key={l.id} value={l.id}>{l.id}</option>
              ))}
            </select>
            <button type="button" className="btn btn-subtle btn-icon" onClick={() => setActiveTab('tree')} aria-label="Pohon Bushu"><Network size={15} /></button>
            <button type="button" className="btn btn-subtle btn-icon" onClick={() => setActiveTab('kana')} aria-label="Tabel Kana"><span className="font-jp" style={{ fontWeight: 700 }}>あ</span></button>
            <button type="button" className="btn btn-subtle btn-icon" onClick={toggleTheme}>
              {progress.theme === 'washi' ? <Moon size={15} /> : <Sun size={15} />}
            </button>
          </div>
        </header>

        <main className="page-container" key={activeTab}>
          {activeTab === 'dojo' && (
            <div className="fade-up" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* HERO */}
              <section className="hero">
                <div className="hero-glyph font-hanko" aria-hidden="true">{nextRecommended.kanji}</div>
                <div className="hero-body">
                  <span className="hero-chip inline-ic"><LevelIcon level={level} size={14} /> Fokus {currentLevelMeta.label} · {currentLevelMeta.title}</span>
                  <h1 className="hero-title">
                    <span className="font-jp">{hello}</span> {helloId}, siap naik level?
                  </h1>
                  <p className="hero-sub">
                    Anda menguasai <strong>{masteredTotal}</strong> dari <strong>{KANJI_ALL.length}</strong> kanji N5–N3.
                    {dueCount > 0 ? ` Ada ${dueCount} kartu menunggu review.` : ' Semua review sudah beres — saatnya kanji baru!'}
                  </p>
                  <div className="hero-actions">
                    <button type="button" className="btn btn-light btn-lg" onClick={() => openKanjiForPractice(nextRecommended.kanji, 1)}>
                      <InkBrushIcon size={17} /> Lanjut 「{nextRecommended.kanji}」 {nextRecommended.meaning}
                    </button>
                    <button type="button" className="btn btn-ghost-light btn-lg" onClick={() => setActiveTab('arena')}>
                      <Zap size={17} /> Kuis Kilat
                    </button>
                  </div>
                </div>
                <div className="hero-stats">
                  <div className="ring-wrap">
                    <ProgressRing value={Math.min(1, daily.xp / progress.dailyGoal)} size={108} stroke={10} color="#FFE7A3" track="rgba(255,255,255,0.22)" />
                    <div className="ring-label">
                      <strong>{daily.xp}</strong>
                      <span>/ {progress.dailyGoal} XP</span>
                    </div>
                  </div>
                  <div className="hero-mini-stats">
                    <div><Flame size={16} /><strong>{stats.streak}</strong><small>hari streak</small></div>
                    <div><Castle size={16} /><strong>Lv {lvlInfo.level}</strong><small>{rank.jp}</small></div>
                    <div><Award size={16} /><strong>{unlocked.length}</strong><small>lencana</small></div>
                  </div>
                </div>
              </section>

              {/* LEVEL CARDS */}
              <section className="grid-3">
                {LEVELS.map((l) => {
                  const pct = byLevel[l.id] / totalByLevel[l.id];
                  const grammarCount =
                    l.id === 'N5' ? 6 : GRAMMAR_PATTERNS.filter((g) => g.level === l.id).length;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      className={`level-card lvl-card-${l.id.toLowerCase()} ${level === l.id ? 'active' : ''}`}
                      onClick={() => setLevel(l.id)}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                        <div style={{ textAlign: 'left' }}>
                          <div className="level-name inline-ic"><LevelIcon level={l.id} size={17} style={{ color: l.color }} /> {l.label}</div>
                          <div className="level-title">{l.title}</div>
                        </div>
                        <div className="ring-wrap small">
                          <ProgressRing value={pct} size={62} stroke={7} color={l.color} />
                          <div className="ring-label"><strong>{Math.round(pct * 100)}%</strong></div>
                        </div>
                      </div>
                      <div className="level-desc">{l.desc}</div>
                      <div className="level-meta">
                        <span>漢 {byLevel[l.id]}/{totalByLevel[l.id]} kanji</span>
                        <span>言 {KOTOBA_BY_LEVEL[l.id].length} kata</span>
                        <span>文 {grammarCount} pola</span>
                        <span>{level === l.id ? <span className="inline-ic"><CircleCheck size={13} /> Aktif</span> : <span className="inline-ic">Pilih <ChevronRight size={13} /></span>}</span>
                      </div>
                    </button>
                  );
                })}
              </section>

              <div className="grid-2">
                {/* DAILY QUESTS */}
                <section className="card">
                  <div className="section-head">
                    <span className="section-label inline-ic"><ScrollText size={14} /> Misi Harian</span>
                    <span style={{ fontSize: 12, color: 'var(--color-ink-muted)' }}>Reset tiap tengah malam</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {quests.map((q) => {
                      const done = q.value >= q.target;
                      return (
                        <button key={q.label} type="button" className={`quest ${done ? 'done' : ''}`} onClick={() => setActiveTab(q.go)}>
                          <span className="quest-icon">{done ? <Check size={18} /> : <q.icon size={18} />}</span>
                          <span style={{ flex: 1, textAlign: 'left' }}>
                            <span style={{ fontWeight: 600, fontSize: 13.5 }}>{q.label}</span>
                            <span className="quest-track"><span style={{ width: `${Math.min(100, (q.value / q.target) * 100)}%` }} /></span>
                          </span>
                          <span className="quest-count">{Math.min(q.value, q.target)}/{q.target}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* WEEKLY XP */}
                <section className="card">
                  <div className="section-head">
                    <span className="section-label inline-ic"><TrendingUp size={14} /> XP 7 Hari Terakhir</span>
                    <span style={{ fontSize: 12, color: 'var(--color-ink-muted)' }}>Akurasi kuis {progress.quizStats.answered ? Math.round((progress.quizStats.correct / progress.quizStats.answered) * 100) : 0}%</span>
                  </div>
                  <WeekChart xpLog={progress.xpLog || {}} goal={progress.dailyGoal} />
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 12, alignItems: 'center' }}>
                    <span style={{ fontSize: 12, color: 'var(--color-ink-secondary)' }}>Target harian:</span>
                    {[30, 60, 120].map((g) => (
                      <button
                        key={g}
                        type="button"
                        className={`choice-chip small ${progress.dailyGoal === g ? 'active' : ''}`}
                        onClick={() => setProgress((s) => ({ ...s, dailyGoal: g }))}
                      >
                        {g === 30 ? <Turtle size={14} /> : g === 60 ? <Footprints size={14} /> : <Flame size={14} />} {g === 30 ? 'Santai' : g === 60 ? 'Normal' : 'Serius'} {g}
                      </button>
                    ))}
                  </div>
                </section>
              </div>

              {/* CHAPTERS OF CURRENT LEVEL */}
              <section className="card">
                <div className="section-head">
                  <span className="section-label inline-ic">
                    <LevelIcon level={level} size={14} /> Peta Unit {level} ({totalByLevel[level]} Kanji)
                  </span>
                  <span style={{ fontSize: 12, color: 'var(--color-ink-bushu)', fontWeight: 600 }}>
                    {Math.round((byLevel[level] / totalByLevel[level]) * 100)}% selesai
                  </span>
                </div>
                <div className="grid-3">
                  {CHAPTERS_BY_LEVEL[level].map((ch) => {
                    const items = levelList.filter((k) => k.chapter === ch.id);
                    const done = items.filter((k) => progress.masteredKanji[k.kanji]).length;
                    const firstTodo = items.find((k) => !progress.masteredKanji[k.kanji]) || items[0];
                    const complete = done === items.length;
                    return (
                      <button key={ch.id} type="button" className={`unit-card ${complete ? 'complete' : ''}`} onClick={() => openKanjiForPractice(firstTodo.kanji, 1)}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                          <span style={{ fontWeight: 700, fontSize: 13.5 }}>{ch.label}</span>
                          <span className={`badge ${complete ? 'badge-bushu' : 'badge-hanko'}`} style={{ padding: '1px 8px', fontSize: 11 }}>
                            {complete ? <Check size={12} /> : `${done}/${items.length}`}
                          </span>
                        </div>
                        <div className="unit-track"><span style={{ width: `${(done / items.length) * 100}%` }} /></div>
                        <div className="font-kyokasho unit-glyphs">
                          {items.slice(0, 10).map((k) => (
                            <span key={k.kanji} className={progress.masteredKanji[k.kanji] ? 'got' : ''}>{k.kanji}</span>
                          ))}
                          {items.length > 10 ? <span className="more">…</span> : null}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* ACHIEVEMENTS */}
              <section className="card">
                <div className="section-head">
                  <span className="section-label inline-ic"><Trophy size={14} /> Lencana Pencapaian</span>
                  <span style={{ fontSize: 12, color: 'var(--color-ink-muted)' }}>{unlocked.length}/{ACHIEVEMENTS.length} terbuka</span>
                </div>
                <div className="badge-grid">
                  {ACHIEVEMENTS.map((a) => {
                    const got = unlocked.includes(a);
                    return (
                      <div key={a.id} className={`achv ${got ? 'got' : ''}`} title={a.desc}>
                        <div className="achv-icon">{got ? <AchvIcon name={a.icon} /> : <Lock size={22} strokeWidth={1.8} />}</div>
                        <div className="achv-title">{a.title}</div>
                        <div className="achv-desc">{a.desc}</div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'kanji' && (
            <KanjiStudioView
              initialStage={kanjiInitialStage}
              selectedKanjiChar={selectedKanjiChar}
              onSelectKanjiChar={setSelectedKanjiChar}
              theme={progress.theme}
              masteredKanji={progress.masteredKanji}
              onPassKanji={handlePassKanji}
              level={level}
              onChangeLevel={setLevel}
            />
          )}

          {activeTab === 'arena' && (
            <PracticeArenaView
              level={level}
              masteredKanji={progress.masteredKanji}
              onQuizAnswer={handleQuizAnswer}
              onQuizRoundEnd={handleQuizRoundEnd}
              onReviewGrade={handleReviewGrade}
              onPracticeKanji={(ch) => openKanjiForPractice(ch, 1)}
            />
          )}

          {activeTab === 'tree' && (
            <BushuTreeView masteredKanji={progress.masteredKanji} onPracticeKanji={(ch) => openKanjiForPractice(ch, 1)} />
          )}

          {activeTab === 'kotoba' && (
            <KotobaView
              level={level}
              onChangeLevel={setLevel}
              knownWords={progress.knownWords || {}}
              onToggleKnown={handleToggleKnown}
              onPracticeKanji={(ch) => openKanjiForPractice(ch, 1)}
            />
          )}

          {activeTab === 'grammar' && (
            <GrammarDojoView
              level={level}
              onEarnXp={(amt, reason) => earn(amt, reason)}
              completedGrammarIds={progress.completedGrammarIds}
              onCompleteGrammar={handleCompleteGrammar}
            />
          )}

          {activeTab === 'immersion' && (
            <ImmersionStoryView
              masteredKanji={progress.masteredKanji}
              onToggleKanjiMastery={handleToggleStoryKanji}
              onPracticeKanji={(ch) => openKanjiForPractice(ch, 1)}
              level={level}
              completedStoryIds={progress.completedStoryIds}
              onCompleteStory={handleCompleteStory}
            />
          )}

          {activeTab === 'kana' && (
            <KanaOnboardingView
              kanaPassed={progress.kanaPassed}
              onCompleteSkipTest={() => {
                earn(40, 'Lulus Skip Test Kana', {}, (s) => ({ ...s, kanaPassed: true }));
                setActiveTab('dojo');
              }}
            />
          )}
        </main>

        {/* NAVIGASI BAWAH MOBILE */}
        <nav className="mobile-bottom-nav">
          {MOBILE_NAV.map((id) => {
            const item = NAV_ITEMS.find((n) => n.id === id);
            const active = activeTab === id;
            return (
              <button key={id} type="button" onClick={() => setActiveTab(id)} className={`mnav-item ${active ? 'active' : ''}`}>
                <span style={{ position: 'relative', display: 'inline-flex' }}>
                  <item.icon size={20} />
                  {id === 'arena' && dueCount > 0 && <span className="dot" />}
                </span>
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

function LevelSwitcher({ level, onChange, byLevel, totalByLevel }) {
  return (
    <div className="level-switcher">
      {LEVELS.map((l) => (
        <button key={l.id} type="button" className={`ls-item ${level === l.id ? 'active' : ''}`} onClick={() => onChange(l.id)} style={{ '--c': l.color }}>
          <span className="ls-emoji"><LevelIcon level={l.id} size={17} /></span>
          <span className="ls-id">{l.id}</span>
          <span className="ls-count">{byLevel[l.id]}/{totalByLevel[l.id]}</span>
        </button>
      ))}
    </div>
  );
}

function WeekChart({ xpLog, goal }) {
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(Date.now() - (6 - i) * 86400000);
    const key = todayKey(d);
    return { key, xp: xpLog[key] || 0, label: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'][d.getDay()] };
  });
  const max = Math.max(goal, ...days.map((d) => d.xp));
  return (
    <div className="week-chart" role="img" aria-label="Grafik XP tujuh hari terakhir">
      {days.map((d, i) => (
        <div key={d.key} className="week-col">
          <span className="week-val">{d.xp || ''}</span>
          <div className="week-barbox">
            <div className="goal-line" style={{ bottom: `${(goal / max) * 100}%` }}>{i === 6 && <span>target</span>}</div>
            <div className={`week-bar ${d.xp >= goal ? 'hit' : ''} ${i === 6 ? 'today' : ''}`} style={{ height: `${Math.max(3, (d.xp / max) * 100)}%` }} />
          </div>
          <span className="week-label">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
