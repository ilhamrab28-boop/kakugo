import React, { useState } from 'react';
import { KANA_ROWS, KANA_SKIP_QUIZ } from '../data/curriculumN5';
import { speakJapanese } from '../utils/learningEngine';

export default function KanaOnboardingView({ kanaPassed, onCompleteSkipTest }) {
  const [mode, setMode] = useState('overview'); // 'overview' | 'quiz'
  const [answers, setAnswers] = useState({});

  const allAnswered = KANA_SKIP_QUIZ.every((_, idx) => Boolean(answers[idx]));
  const score = KANA_SKIP_QUIZ.reduce((acc, q, idx) => acc + (answers[idx] === q.answer ? 1 : 0), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div>
          <span className="badge badge-hanko">Fondasi Pra-Kanji · Hiragana &amp; Katakana</span>
          <h2 style={{ fontSize: 22, marginTop: 8 }}>Fondasi Kana Kyōkasho &amp; Tes Lompat Level (Skip Test)</h2>
          <p style={{ fontSize: 13.5, color: 'var(--color-ink-secondary)', margin: '4px 0 0' }}>
            Pelajari perbedaan bentuk cetak komputer vs tulisan tangan asli Jepang (<em>き, さ, シ vs ツ, ソ vs ン</em>), atau ambil Skip Test 60 detik jika sudah hafal Kana.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className={`btn ${mode === 'overview' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setMode('overview')}
          >
            Kartu Kana Kyōkasho
          </button>
          <button
            type="button"
            className={`btn ${mode === 'quiz' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setMode('quiz')}
          >
            {kanaPassed ? '✓ Lulus Skip Test (Ulangi)' : '⚡ Ambil Skip Test 60 Detik'}
          </button>
        </div>
      </div>

      {mode === 'overview' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {KANA_ROWS.map((row) => (
            <div key={row.title} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <h3 style={{ fontSize: 16 }}>{row.title}</h3>
                <div style={{ fontSize: 12.5, color: 'var(--color-ink-secondary)', marginTop: 2 }}>{row.tip}</div>
              </div>

              <div className="grid-3">
                {row.items.map((item) => (
                  <div
                    key={item.romaji}
                    className="card-canvas"
                    style={{ display: 'flex', flexDirection: 'column', gap: 6 }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div className="font-kyokasho" style={{ fontSize: 32, fontWeight: 600 }}>
                        {item.hira} <span style={{ color: 'var(--color-ink-muted)', fontSize: 24 }}>/</span> {item.kata}
                      </div>
                      <button
                        type="button"
                        className="btn btn-subtle btn-icon"
                        onClick={() => speakJapanese(item.hira)}
                      >
                        🔊 {item.romaji.toUpperCase()}
                      </button>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--color-ink-secondary)' }}>{item.note}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h3 style={{ fontSize: 17 }}>Tes Diagnostik Kilat Hiragana &amp; Katakana</h3>
          {KANA_SKIP_QUIZ.map((q, idx) => (
            <div key={q.prompt} className="card-canvas" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="font-kyokasho" style={{ fontSize: 24, fontWeight: 600 }}>{q.prompt}</span>
                <span style={{ fontSize: 12, color: 'var(--color-ink-muted)' }}>Soal {idx + 1} / {KANA_SKIP_QUIZ.length}</span>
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
                background: score === KANA_SKIP_QUIZ.length ? 'var(--color-semantic-bushu-soft)' : 'var(--color-accent-hanko-soft)',
                borderColor: score === KANA_SKIP_QUIZ.length ? 'var(--color-semantic-bushu)' : 'var(--color-accent-hanko)'
              }}
            >
              <div>
                <strong>Skor Anda: {score} / {KANA_SKIP_QUIZ.length}.</strong>{' '}
                {score >= 2
                  ? 'Fondasi Kana Anda siap! Anda dapat langsung masuk ke jalur Bushu & Kanji JLPT N5.'
                  : 'Disarankan meninjau kartu pasangan Kana mirip (シ vs ツ, ソ vs ン) sebelum lanjut ke Kanji.'}
              </div>
              {score >= 2 && (
                <button type="button" className="btn btn-primary" onClick={onCompleteSkipTest}>
                  Buka Dashboard JLPT N5 →
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
