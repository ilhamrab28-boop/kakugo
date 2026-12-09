import React, { useState } from 'react';
import { Check, Volume2, Zap } from './Icons';
import { GOJUON_TABLE, KANA_LOOKALIKES, KANA_SKIP_QUESTIONS } from '../data/kanaFull';
import { speakJapanese } from '../utils/learningEngine';

export default function KanaOnboardingView({ kanaPassed, onCompleteSkipTest }) {
  const [tab, setTab] = useState('chart'); // 'chart' | 'lookalikes' | 'quiz'
  const [scriptType, setScriptType] = useState('both'); // 'both' | 'hira' | 'kata'
  const [selectedCell, setSelectedCell] = useState(['あ', 'ア', 'a']);
  const [answers, setAnswers] = useState({});

  const allAnswered = KANA_SKIP_QUESTIONS.every((_, idx) => Boolean(answers[idx]));
  const score = KANA_SKIP_QUESTIONS.reduce((acc, q, idx) => acc + (answers[idx] === q.answer ? 1 : 0), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div>
          <span className="badge badge-hanko">Fondasi Lengkap · 46 Hiragana &amp; 46 Katakana</span>
          <h2 style={{ fontSize: 22, marginTop: 8 }}>Tabel Gojūon Kyōkasho, Huruf Mirip &amp; Skip Test</h2>
          <p style={{ fontSize: 13.5, color: 'var(--color-ink-secondary)', margin: '4px 0 0' }}>
            Ketuk huruf Kana mana saja untuk mendengar suara aslinya dan mengamati bentuk standar tulisan tangan Jepang (<em>Kyōkasho-tai</em>).
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button
            type="button"
            className={`btn ${tab === 'chart' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setTab('chart')}
          >
            Tabel 46 Gojūon
          </button>
          <button
            type="button"
            className={`btn ${tab === 'lookalikes' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setTab('lookalikes')}
          >
            6 Pasang Huruf Mirip
          </button>
          <button
            type="button"
            className={`btn ${tab === 'quiz' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setTab('quiz')}
          >
            {kanaPassed ? <><Check size={14} /> Lulus Skip Test</> : <><Zap size={14} /> Skip Test 60 Detik</>}
          </button>
        </div>
      </div>

      {tab === 'chart' && (
        <div className="split-studio">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-ink-muted)', textTransform: 'uppercase' }}>
                Tabel Gojūon Interaktif (Ketuk untuk Audio)
              </span>
              <div style={{ display: 'flex', gap: 4 }}>
                {[
                  ['both', 'あ + ア'],
                  ['hira', 'Hiragana'],
                  ['kata', 'Katakana']
                ].map(([id, lbl]) => (
                  <button
                    key={id}
                    type="button"
                    className="btn btn-subtle btn-icon"
                    style={{
                      background: scriptType === id ? 'var(--color-accent-hanko)' : 'var(--color-bg-subtle)',
                      color: scriptType === id ? 'var(--color-ink-on-accent)' : 'var(--color-ink-primary)'
                    }}
                    onClick={() => setScriptType(id)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {GOJUON_TABLE.map((r) => (
                <div
                  key={r.row}
                  style={{ display: 'grid', gridTemplateColumns: '58px repeat(5, minmax(0, 1fr))', gap: 6, alignItems: 'center' }}
                >
                  <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--color-ink-muted)' }}>{r.row}</span>
                  {r.chars.map(([hira, kata, romaji]) => {
                    const isSel = selectedCell[2] === romaji;
                    return (
                      <button
                        key={romaji}
                        type="button"
                        onClick={() => {
                          setSelectedCell([hira, kata, romaji]);
                          speakJapanese(hira, 0.9);
                        }}
                        className="card-canvas"
                        style={{
                          padding: '7px 4px',
                          textAlign: 'center',
                          borderColor: isSel ? 'var(--color-accent-hanko)' : 'var(--color-border-subtle)',
                          background: isSel ? 'var(--color-accent-hanko-soft)' : 'var(--color-bg-canvas)'
                        }}
                      >
                        <div className="font-kyokasho" style={{ fontSize: 19, fontWeight: 600, lineHeight: 1.2 }}>
                          {scriptType === 'hira' ? hira : scriptType === 'kata' ? kata : `${hira} ${kata}`}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--color-ink-secondary)', marginTop: 2 }}>{romaji}</div>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Right Inspection Card Comparing Textbook Kyōkasho vs Print Gothic */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <span className="badge badge-bushu">Perbandingan Bentuk Tulisan Tangan vs Cetakan</span>
            <div className="grid-2">
              <div className="card-canvas" style={{ textAlign: 'center', padding: 18 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-ink-hanko)' }}>
                  TULISAN TANGAN (KYŌKASHO)
                </div>
                <div className="font-kyokasho" style={{ fontSize: 64, fontWeight: 600, lineHeight: 1.2, margin: '6px 0' }}>
                  {selectedCell[0]}・{selectedCell[1]}
                </div>
                <div style={{ fontSize: 12, color: 'var(--color-ink-secondary)' }}>Acuan standar saat menulis</div>
              </div>

              <div className="card-canvas" style={{ textAlign: 'center', padding: 18 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-ink-keisei)' }}>
                  CETAKAN LAYAR (GOTHIC UI)
                </div>
                <div className="font-jp" style={{ fontSize: 60, fontWeight: 500, lineHeight: 1.25, margin: '6px 0' }}>
                  {selectedCell[0]}・{selectedCell[1]}
                </div>
                <div style={{ fontSize: 12, color: 'var(--color-ink-secondary)' }}>Acuan saat membaca artikel</div>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => speakJapanese(selectedCell[0], 0.85)}
            >
              <Volume2 size={15} /> Dengarkan Pengucapan 「{selectedCell[0]} / {selectedCell[1]}」 ({selectedCell[2].toUpperCase()})
            </button>
          </div>
        </div>
      )}

      {tab === 'lookalikes' && (
        <div className="grid-2">
          {KANA_LOOKALIKES.map((item) => (
            <div key={item.pair} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="font-kyokasho" style={{ fontSize: 32, fontWeight: 600 }}>{item.pair}</span>
                <span className="badge badge-keisei">{item.read}</span>
              </div>
              <p style={{ fontSize: 13.5, color: 'var(--color-ink-secondary)', margin: 0 }}>{item.tip}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'quiz' && (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h3 style={{ fontSize: 17 }}>5 Soal Diagnostik Kilat Hiragana &amp; Katakana</h3>
          {KANA_SKIP_QUESTIONS.map((q, idx) => (
            <div key={q.prompt} className="card-canvas" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="font-kyokasho" style={{ fontSize: 24, fontWeight: 600 }}>{q.prompt}</span>
                <span style={{ fontSize: 12, color: 'var(--color-ink-muted)' }}>Soal {idx + 1} / {KANA_SKIP_QUESTIONS.length}</span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--color-ink-secondary)' }}>{q.question}</div>
              <div className="grid-2">
                {q.options.map((opt) => {
                  const picked = answers[idx] === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      className="btn btn-subtle"
                      onClick={() => setAnswers((prev) => ({ ...prev, [idx]: opt }))}
                      style={{
                        borderColor: picked ? 'var(--color-accent-hanko)' : 'var(--color-border-subtle)',
                        background: picked ? 'var(--color-accent-hanko-soft)' : 'var(--color-bg-surface)'
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {allAnswered && (
            <div
              className="card-subtle"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                background: score >= 4 ? 'var(--color-semantic-bushu-soft)' : 'var(--color-accent-hanko-soft)',
                borderColor: score >= 4 ? 'var(--color-semantic-bushu)' : 'var(--color-accent-hanko)'
              }}
            >
              <div>
                <strong>Skor Anda: {score} / {KANA_SKIP_QUESTIONS.length}.</strong>{' '}
                {score >= 4
                  ? 'Luar biasa! Anda siap langsung mempelajari seluruh 103 Kanji JLPT N5.'
                  : 'Tinjau sejenak tab 6 Pasang Huruf Mirip sebelum mengulangi tes.'}
              </div>
              {score >= 4 && (
                <button type="button" className="btn btn-primary" onClick={onCompleteSkipTest}>
                  Lulus! Buka Kurikulum 103 Kanji N5 →
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
