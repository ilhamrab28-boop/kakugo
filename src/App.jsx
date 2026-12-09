import React, { useEffect, useState } from 'react';
import { KANJI_LESSONS } from './data/curriculumN5';
import { loadProgress, saveProgress, updateFsrsCard } from './utils/learningEngine';
import KanjiStudioView from './components/KanjiStudioView';
import BushuTreeView from './components/BushuTreeView';
import GrammarDojoView from './components/GrammarDojoView';
import ImmersionStoryView from './components/ImmersionStoryView';
import KanaOnboardingView from './components/KanaOnboardingView';

const NAV_ITEMS = [
  { id: 'dojo', icon: '⛩️', label: "Today's Dojo", shortLabel: 'Dojo' },
  { id: 'kanji', icon: '✍️', label: 'Kanji & Menulis', shortLabel: 'Kanji' },
  { id: 'tree', icon: '🌿', label: 'Pohon Bushu', shortLabel: 'Bushu' },
  { id: 'grammar', icon: '🧩', label: 'Grammar & Konjugasi', shortLabel: 'Grammar' },
  { id: 'immersion', icon: '🎧', label: 'Reading & Listening', shortLabel: 'Cerita' },
  { id: 'kana', icon: 'あ', label: 'Fondasi Kana / Skip', shortLabel: 'Kana' }
];

export default function App() {
  const [progress, setProgress] = useState(() => loadProgress());
  const [activeTab, setActiveTab] = useState('dojo');
  const [kanjiInitialStage, setKanjiInitialStage] = useState(1);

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

  const masteredCount = Object.keys(progress.masteredKanji).length;
  const dueBlindWriteCount = KANJI_LESSONS.filter((k) => !progress.masteredKanji[k.kanji]).length;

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
                <div style={{ fontSize: 11.5, color: 'var(--color-ink-muted)' }}>JLPT N5 · PWA Studio</div>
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
                  {item.id === 'kanji' && dueBlindWriteCount > 0 && (
                    <span className="badge badge-hanko" style={{ padding: '1px 7px', fontSize: 11 }}>
                      {dueBlindWriteCount}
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
            <span>Kanji Dikuasai (FSRS)</span>
            <strong style={{ color: 'var(--color-ink-bushu)' }}>{masteredCount} Kanji</strong>
          </div>
          <div style={{ height: 6, borderRadius: 99, background: 'var(--color-bg-subtle)', overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${Math.min(100, Math.round((masteredCount / 15) * 100))}%`,
                background: 'var(--color-semantic-bushu)'
              }}
            />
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
              <div style={{ fontSize: 11, color: 'var(--color-ink-muted)' }}>{masteredCount} Kanji FSRS Aktif</div>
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
                  <span className="badge badge-hanko">Alur Belajar Terpadu · JLPT N5</span>
                  <h1 style={{ fontSize: 26, marginTop: 8 }}>おはよう! Siap latihan bahasa Jepang hari ini?</h1>
                  <p style={{ fontSize: 14, color: 'var(--color-ink-secondary)', margin: '4px 0 0' }}>
                    Setiap kanji yang Anda tulis dan lulus di Kanji Studio otomatis menyembunyikan furigana-nya di dalam cerita Reading!
                  </p>
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setKanjiInitialStage(1);
                    setActiveTab('kanji');
                  }}
                >
                  Mulai Sesi Harian (15 Menit) →
                </button>
              </div>

              {/* 4-Pillar Pedagogical Pipeline */}
              <div className="card">
                <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--color-ink-muted)', marginBottom: 12 }}>
                  4 Pilar Metode Efektif KakuGo (Klik kartu untuk langsung masuk)
                </div>
                <div className="grid-4">
                  <button
                    type="button"
                    className="card-canvas"
                    style={{ textAlign: 'left', cursor: 'pointer' }}
                    onClick={() => setActiveTab('tree')}
                  >
                    <div style={{ fontWeight: 700, color: 'var(--color-ink-bushu)' }}>1. Pohon Bushu</div>
                    <div style={{ fontSize: 12.5, color: 'var(--color-ink-secondary)', marginTop: 4 }}>
                      Pahami komponen arti (氵, 言, 亻) sebelum menyentuh kanji belasan garis.
                    </div>
                  </button>

                  <button
                    type="button"
                    className="card-canvas"
                    style={{ textAlign: 'left', cursor: 'pointer', borderColor: 'var(--color-accent-hanko)' }}
                    onClick={() => {
                      setKanjiInitialStage(1);
                      setActiveTab('kanji');
                    }}
                  >
                    <div style={{ fontWeight: 700, color: 'var(--color-ink-hanko)' }}>2. Keisei &amp; Menulis</div>
                    <div style={{ fontSize: 12.5, color: 'var(--color-ink-secondary)', marginTop: 4 }}>
                      Pola bunyi On&apos;yomi + latihan tulis 3 tahap berfont buku teks Kyōkasho.
                    </div>
                  </button>

                  <button
                    type="button"
                    className="card-canvas"
                    style={{ textAlign: 'left', cursor: 'pointer' }}
                    onClick={() => setActiveTab('grammar')}
                  >
                    <div style={{ fontWeight: 700, color: 'var(--color-ink-particle)' }}>3. Grammar &amp; Refleks</div>
                    <div style={{ fontSize: 12.5, color: 'var(--color-ink-secondary)', marginTop: 4 }}>
                      Susun kalimat S-O-V dengan peran partikel &amp; latih konjugasi spontan.
                    </div>
                  </button>

                  <button
                    type="button"
                    className="card-canvas"
                    style={{ textAlign: 'left', cursor: 'pointer' }}
                    onClick={() => setActiveTab('immersion')}
                  >
                    <div style={{ fontWeight: 700, color: 'var(--color-ink-keisei)' }}>4. Dynamic Furigana</div>
                    <div style={{ fontSize: 12.5, color: 'var(--color-ink-secondary)', marginTop: 4 }}>
                      Baca cerita i+1 tanpa furigana pada kanji hafal + Blind Audio &amp; Shadowing.
                    </div>
                  </button>
                </div>
              </div>

              {/* Action Cards: Blind Writing Review & Kana Skip */}
              <div className="grid-2">
                <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
                  <div>
                    <span className="badge badge-hanko">Muscle Memory Recall</span>
                    <h3 style={{ fontSize: 18, marginTop: 8 }}>
                      {dueBlindWriteCount > 0
                        ? `${dueBlindWriteCount} Kanji Menunggu Latihan Tulis & Stempel Hanko`
                        : 'Semua Kanji Sampel N5 Telah Lulus Stempel Hanko!'}
                    </h3>
                    <p style={{ fontSize: 13, color: 'var(--color-ink-secondary)', margin: '6px 0 0' }}>
                      Uji kemampuan menulis kanji langsung dari soal kosakata Hiragana di kanvas kosong (Tahap 3 Blind Recall).
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      setKanjiInitialStage(3);
                      setActiveTab('kanji');
                    }}
                  >
                    Buka Blind Recall Canvas →
                  </button>
                </div>

                <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
                  <div>
                    <span className="badge badge-bushu">
                      {progress.kanaPassed ? '✓ Fondasi Kana Lulus' : 'Pemula / Penempatan Level'}
                    </span>
                    <h3 style={{ fontSize: 18, marginTop: 8 }}>Fondasi Hiragana &amp; Katakana + Skip Test</h3>
                    <p style={{ fontSize: 13, color: 'var(--color-ink-secondary)', margin: '6px 0 0' }}>
                      Pelajari perbedaan huruf mirip (き, さ, シ vs ツ, ソ vs ン) dalam bentuk tulisan tangan asli Jepang.
                    </p>
                  </div>
                  <button type="button" className="btn btn-secondary" onClick={() => setActiveTab('kana')}>
                    Buka Modul Kana &amp; Skip Test →
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'kanji' && (
            <KanjiStudioView
              initialStage={kanjiInitialStage}
              theme={progress.theme}
              masteredKanji={progress.masteredKanji}
              onPassKanji={handlePassKanji}
            />
          )}

          {activeTab === 'tree' && (
            <BushuTreeView
              masteredKanji={progress.masteredKanji}
              onOpenKanjiStudio={() => {
                setKanjiInitialStage(1);
                setActiveTab('kanji');
              }}
            />
          )}

          {activeTab === 'grammar' && <GrammarDojoView />}

          {activeTab === 'immersion' && (
            <ImmersionStoryView
              masteredKanji={progress.masteredKanji}
              onToggleKanjiMastery={handleToggleStoryKanji}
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
