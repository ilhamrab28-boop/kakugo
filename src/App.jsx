import React, { useEffect, useState } from 'react';
import { KANJI_N5_ALL, N5_CHAPTERS } from './data/kanji103N5';
import { loadProgress, saveProgress, updateFsrsCard } from './utils/learningEngine';
import KanjiStudioView from './components/KanjiStudioView';
import BushuTreeView from './components/BushuTreeView';
import GrammarDojoView from './components/GrammarDojoView';
import ImmersionStoryView from './components/ImmersionStoryView';
import KanaOnboardingView from './components/KanaOnboardingView';

const NAV_ITEMS = [
  { id: 'dojo', icon: '⛩️', label: "Today's Dojo", shortLabel: 'Dojo' },
  { id: 'kanji', icon: '✍️', label: '103 Kanji & Menulis', shortLabel: 'Kanji' },
  { id: 'tree', icon: '🌿', label: 'Pohon Bushu', shortLabel: 'Bushu' },
  { id: 'grammar', icon: '🧩', label: 'Grammar & Konjugasi', shortLabel: 'Grammar' },
  { id: 'immersion', icon: '🎧', label: 'Cerita & Listening', shortLabel: 'Cerita' },
  { id: 'kana', icon: 'あ', label: 'Tabel Kana & Skip', shortLabel: 'Kana' }
];

const N5_SET = new Set(KANJI_N5_ALL.map((k) => k.kanji));

export default function App() {
  const [progress, setProgress] = useState(() => loadProgress());
  const [activeTab, setActiveTab] = useState('dojo');
  const [kanjiInitialStage, setKanjiInitialStage] = useState(1);
  const [selectedKanjiChar, setSelectedKanjiChar] = useState('語');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', progress.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', progress.theme === 'sumi' ? '#131312' : '#FAF8F5');
    }
    saveProgress(progress);
  }, [progress]);

  function toggleTheme() {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'washi' ? 'sumi' : 'washi'
    }));
  }

  function handlePassKanji(kanjiChar, grade = 3) {
    setProgress((prev) => ({
      ...prev,
      masteredKanji: updateFsrsCard(prev.masteredKanji, kanjiChar, grade)
    }));
  }

  function handleToggleStoryKanji(kanjiChars, shouldMaster) {
    setProgress((prev) => {
      let nextMap = { ...prev.masteredKanji };
      for (const ch of kanjiChars) {
        nextMap = updateFsrsCard(nextMap, ch, shouldMaster ? 3 : 1);
      }
      return { ...prev, masteredKanji: nextMap };
    });
  }

  function openKanjiForPractice(kanjiChar, stage = 1) {
    setSelectedKanjiChar(kanjiChar);
    setKanjiInitialStage(stage);
    setActiveTab('kanji');
  }

  const masteredN5Count = Object.keys(progress.masteredKanji).filter((c) => N5_SET.has(c)).length;
  const remainingN5 = KANJI_N5_ALL.filter((k) => !progress.masteredKanji[k.kanji]);
  const nextRecommendedKanji = remainingN5[0] || KANJI_N5_ALL[0];

  return (
    <div className="app-shell">
      {/* DESKTOP / TABLET LEFT SIDEBAR */}
      <aside className="sidebar">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                className="font-hanko"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 11,
                  background: 'var(--color-accent-hanko)',
                  color: 'var(--color-ink-on-accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 15
                }}
              >
                書語
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, lineHeight: 1.15 }}>KakuGo</div>
                <div style={{ fontSize: 11.5, color: 'var(--color-ink-muted)' }}>Full JLPT N5 · 103 Kanji</div>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-subtle btn-icon"
              onClick={toggleTheme}
              title="Ubah tema Light Washi / Dark Sumi"
            >
              {progress.theme === 'washi' ? '🌙 Sumi' : '☀️ Washi'}
            </button>
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    borderRadius: 12,
                    border: 'none',
                    textAlign: 'left',
                    fontSize: 13.5,
                    fontWeight: active ? 700 : 500,
                    background: active ? 'var(--color-accent-hanko-soft)' : 'transparent',
                    color: active ? 'var(--color-ink-hanko)' : 'var(--color-ink-primary)'
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </span>
                  {item.id === 'kanji' && (
                    <span className="badge badge-hanko" style={{ padding: '1px 7px', fontSize: 11 }}>
                      {masteredN5Count}/103
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Pedagogical Color Legend */}
          <div className="card-subtle" style={{ fontSize: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ fontWeight: 700, fontSize: 11, textTransform: 'uppercase', color: 'var(--color-ink-muted)' }}>
              Kode Warna Metode
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 9, height: 9, borderRadius: 99, background: 'var(--color-semantic-bushu)' }} />
              <span><strong>Bushu</strong> — Komponen Arti</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 9, height: 9, borderRadius: 99, background: 'var(--color-semantic-keisei)' }} />
              <span><strong>Keisei</strong> — Pola Bunyi On&apos;yomi</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 9, height: 9, borderRadius: 99, background: 'var(--color-semantic-particle)' }} />
              <span><strong>Partikel</strong> — Peran S-O-V</span>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: 14, fontSize: 12, color: 'var(--color-ink-secondary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span>Progres JLPT N5 (FSRS)</span>
            <strong style={{ color: 'var(--color-ink-bushu)' }}>{masteredN5Count} / 103</strong>
          </div>
          <div style={{ height: 6, borderRadius: 99, background: 'var(--color-bg-subtle)', overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${Math.min(100, Math.round((masteredN5Count / 103) * 100))}%`,
                background: 'var(--color-semantic-bushu)'
              }}
            />
          </div>
          <div style={{ fontSize: 10.5, color: 'var(--color-ink-muted)', marginTop: 8 }}>
            Data goresan SVG: KanjiVG (CC BY-SA 3.0)
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="main-area">
        {/* MOBILE STICKY HEADER */}
        <header className="top-mobile-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              className="font-hanko"
              style={{
                width: 32,
                height: 32,
                borderRadius: 9,
                background: 'var(--color-accent-hanko)',
                color: 'var(--color-ink-on-accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: 13
              }}
            >
              書語
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.1 }}>KakuGo (書く語)</div>
              <div style={{ fontSize: 11, color: 'var(--color-ink-muted)' }}>{masteredN5Count}/103 Kanji N5</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 6 }}>
            <button type="button" className="btn btn-subtle btn-icon" onClick={() => setActiveTab('kana')}>
              あ Kana
            </button>
            <button type="button" className="btn btn-subtle btn-icon" onClick={toggleTheme}>
              {progress.theme === 'washi' ? '🌙' : '☀️'}
            </button>
          </div>
        </header>

        <main className="page-container">
          {activeTab === 'dojo' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <div>
                  <span className="badge badge-hanko">Kurikulum Penuh JLPT N5 · 103 Kanji + KanjiVG Vector</span>
                  <h1 style={{ fontSize: 26, marginTop: 8 }}>おはよう! Siap latihan bahasa Jepang hari ini?</h1>
                  <p style={{ fontSize: 14, color: 'var(--color-ink-secondary)', margin: '4px 0 0' }}>
                    Anda telah menguasai <strong>{masteredN5Count} dari 103 Kanji JLPT N5</strong>. Setiap kanji yang lulus ditulis otomatis menyembunyikan furigana-nya di cerita Reading!
                  </p>
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => openKanjiForPractice(nextRecommendedKanji.kanji, 1)}
                >
                  Lanjut Belajar 「{nextRecommendedKanji.kanji} ({nextRecommendedKanji.meaning})」 →
                </button>
              </div>

              {/* 9 Topological Chapters Overview */}
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
                  <span style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--color-ink-muted)' }}>
                    9 Bab Topologis JLPT N5 (103 Kanji · 206+ Kosakata)
                  </span>
                  <span style={{ fontSize: 12, color: 'var(--color-ink-bushu)', fontWeight: 600 }}>
                    {Math.round((masteredN5Count / 103) * 100)}% Selesai
                  </span>
                </div>

                <div className="grid-3">
                  {N5_CHAPTERS.filter((c) => c.id !== 'all').map((ch) => {
                    const chapItems = KANJI_N5_ALL.filter((k) => k.chapter === ch.id);
                    const done = chapItems.filter((k) => Boolean(progress.masteredKanji[k.kanji])).length;
                    const firstTodo = chapItems.find((k) => !progress.masteredKanji[k.kanji]) || chapItems[0];
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => openKanjiForPractice(firstTodo.kanji, 1)}
                        className="card-canvas"
                        style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 6 }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontWeight: 700, fontSize: 13.5 }}>{ch.label}</span>
                          <span className={`badge ${done === chapItems.length ? 'badge-bushu' : 'badge-hanko'}`} style={{ padding: '1px 8px', fontSize: 11 }}>
                            {done}/{chapItems.length}
                          </span>
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--color-ink-secondary)' }}>{ch.desc}</div>
                        <div className="font-kyokasho" style={{ fontSize: 17, color: 'var(--color-ink-primary)', letterSpacing: 2 }}>
                          {chapItems.slice(0, 8).map((k) => k.kanji).join(' ')}
                          {chapItems.length > 8 ? ' …' : ''}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quick Study Modules */}
              <div className="grid-2">
                <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
                  <div>
                    <span className="badge badge-hanko">Muscle Memory · Blind Recall</span>
                    <h3 style={{ fontSize: 18, marginTop: 8 }}>
                      Uji Tulis Tanpa Bayangan ({remainingN5.length} Kanji Tersisa)
                    </h3>
                    <p style={{ fontSize: 13, color: 'var(--color-ink-secondary)', margin: '6px 0 0' }}>
                      Validasi vektor <em>KanjiVG</em> memeriksa urutan &amp; arah tarikan goresan Anda secara langsung dari soal kosakata Hiragana.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => openKanjiForPractice(nextRecommendedKanji.kanji, 3)}
                  >
                    Mulai Blind Recall 「{nextRecommendedKanji.kanji}」 →
                  </button>
                </div>

                <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
                  <div>
                    <span className="badge badge-keisei">Comprehensible Input (i + 1)</span>
                    <h3 style={{ fontSize: 18, marginTop: 8 }}>3 Bab Cerita Dynamic Furigana &amp; Blind Audio</h3>
                    <p style={{ fontSize: 13, color: 'var(--color-ink-secondary)', margin: '6px 0 0' }}>
                      Latih pendengaran tanpa teks terlebih dahulu, lalu baca cerita dengan furigana yang otomatis beradaptasi sesuai hafalan 103 Kanji Anda.
                    </p>
                  </div>
                  <button type="button" className="btn btn-secondary" onClick={() => setActiveTab('immersion')}>
                    Buka Immersion Studio →
                  </button>
                </div>
              </div>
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
            />
          )}

          {activeTab === 'tree' && (
            <BushuTreeView
              masteredKanji={progress.masteredKanji}
              onPracticeKanji={(ch) => openKanjiForPractice(ch, 1)}
            />
          )}

          {activeTab === 'grammar' && <GrammarDojoView />}

          {activeTab === 'immersion' && (
            <ImmersionStoryView
              masteredKanji={progress.masteredKanji}
              onToggleKanjiMastery={handleToggleStoryKanji}
              onPracticeKanji={(ch) => openKanjiForPractice(ch, 1)}
            />
          )}

          {activeTab === 'kana' && (
            <KanaOnboardingView
              kanaPassed={progress.kanaPassed}
              onCompleteSkipTest={() => {
                setProgress((prev) => ({ ...prev, kanaPassed: true }));
                setActiveTab('dojo');
              }}
            />
          )}
        </main>

        {/* MOBILE BOTTOM NAVIGATION */}
        <nav className="mobile-bottom-nav">
          {NAV_ITEMS.slice(0, 5).map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '6px 2px',
                  borderRadius: 10,
                  border: 'none',
                  fontSize: 11,
                  fontWeight: active ? 700 : 500,
                  background: active ? 'var(--color-accent-hanko-soft)' : 'transparent',
                  color: active ? 'var(--color-ink-hanko)' : 'var(--color-ink-secondary)'
                }}
              >
                <span style={{ fontSize: 16 }}>{item.icon}</span>
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
