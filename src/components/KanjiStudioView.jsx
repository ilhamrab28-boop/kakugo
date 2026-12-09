import React, { useState } from 'react';
import { KANJI_LESSONS } from '../data/curriculumN5';
import { speakJapanese } from '../utils/learningEngine';
import HandwritingCanvas from './HandwritingCanvas';

export default function KanjiStudioView({
  initialStage = 1,
  theme,
  masteredKanji,
  onPassKanji
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [stage, setStage] = useState(initialStage);
  const lesson = KANJI_LESSONS[activeIdx];
  const masteryInfo = masteredKanji[lesson.kanji];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Top Lesson Picker Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          paddingBottom: 14,
          borderBottom: '1px solid var(--color-border-subtle)'
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
          <span className="badge badge-hanko">{lesson.jlpt}</span>
          <span style={{ fontSize: 13, color: 'var(--color-ink-secondary)' }}>
            {lesson.strokes} Goresan · On: <strong>{lesson.onyomi}</strong> · Kun: <strong>{lesson.kunyomi}</strong>
          </span>
          {masteryInfo && (
            <span className="badge badge-bushu">
              ✓ FSRS Stabilitas: {masteryInfo.stability} hari
            </span>
          )}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {KANJI_LESSONS.map((item, idx) => {
            const isMastered = Boolean(masteredKanji[item.kanji]);
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="btn btn-icon font-jp"
                style={{
                  background: isActive ? 'var(--color-accent-hanko)' : 'var(--color-bg-surface)',
                  color: isActive ? 'var(--color-ink-on-accent)' : 'var(--color-ink-primary)',
                  borderColor: isMastered ? 'var(--color-semantic-bushu)' : 'var(--color-border-subtle)'
                }}
              >
                {item.kanji} {isMastered ? '✓' : ''}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Split Studio */}
      <div className="split-studio">
        {/* LEFT COLUMN: Bushu Deconstruction, Keisei Sound Family, Context Vocab */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* 1. Bushu Chunking Equation */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--color-ink-muted)' }}>
                1. Dekonstruksi Komponen (Visual Chunking)
              </span>
              <span className="badge badge-bushu">{lesson.parts.length} Chunk Mudah</span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              {lesson.parts.map((part, i) => (
                <React.Fragment key={`${part.glyph}-${i}`}>
                  <div
                    style={{
                      padding: '10px 14px',
                      borderRadius: 14,
                      textAlign: 'center',
                      minWidth: 106,
                      background: part.type === 'bushu' ? 'var(--color-semantic-bushu-soft)' : 'var(--color-semantic-keisei-soft)',
                      border: `1.5px solid ${part.type === 'bushu' ? 'var(--color-semantic-bushu)' : 'var(--color-semantic-keisei)'}`
                    }}
                  >
                    <div style={{ fontSize: 10, fontWeight: 700, color: part.type === 'bushu' ? 'var(--color-ink-bushu)' : 'var(--color-ink-keisei)' }}>
                      {part.role}
                    </div>
                    <div className="font-kyokasho" style={{ fontSize: 34, fontWeight: 600, lineHeight: 1.2, margin: '4px 0' }}>
                      {part.glyph}
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 500 }}>{part.name}</div>
                  </div>
                  {i < lesson.parts.length - 1 && (
                    <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--color-ink-muted)' }}>+</span>
                  )}
                </React.Fragment>
              ))}

              <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--color-ink-muted)' }}>=</span>

              <div
                style={{
                  padding: '10px 16px',
                  borderRadius: 14,
                  textAlign: 'center',
                  minWidth: 112,
                  background: 'var(--color-bg-canvas)',
                  border: '2px solid var(--color-accent-hanko)'
                }}
              >
                <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--color-ink-hanko)' }}>TARGET KANJI</div>
                <div className="font-kyokasho" style={{ fontSize: 40, fontWeight: 600, lineHeight: 1.15, margin: '2px 0' }}>
                  {lesson.kanji}
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 700 }}>{lesson.meaning}</div>
              </div>
            </div>

            <div className="card-subtle" style={{ fontSize: 13.5 }}>
              <strong>Cerita Mnemonic:</strong> {lesson.mnemonic}
            </div>
          </div>

          {/* 2. Keisei Moji Phonetic Family */}
          <div className="card">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <span className="badge badge-keisei">
                形声文字 · Pola Keluarga Komponen: {lesson.keiseiSound}
              </span>
              <span style={{ fontSize: 12, color: 'var(--color-ink-muted)' }}>
                80% Kanji mengikuti pola arti + bunyi
              </span>
            </div>

            <div className="grid-4">
              {lesson.keiseiFamily.map((fam) => (
                <div
                  key={fam.char}
                  className="card-canvas"
                  style={{
                    textAlign: 'center',
                    padding: 10,
                    background: fam.active ? 'var(--color-semantic-keisei-soft)' : 'var(--color-bg-canvas)',
                    borderColor: fam.active ? 'var(--color-semantic-keisei)' : 'var(--color-border-subtle)'
                  }}
                >
                  <div className="font-kyokasho" style={{ fontSize: 28, fontWeight: 600 }}>{fam.char}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-ink-keisei)' }}>{fam.read}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--color-ink-secondary)' }}>{fam.mean}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Context-First High-Frequency Vocabulary */}
          <div className="card">
            <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--color-ink-muted)', marginBottom: 12 }}>
              2. Kunci Cara Baca Lewat Kosakata Kontekstual (Ketuk 🔊 untuk Audio)
            </div>
            <div className="grid-2">
              {lesson.vocab.map((v) => (
                <div
                  key={v.word}
                  className="card-canvas"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}
                >
                  <div>
                    <div className="font-jp" style={{ fontSize: 12, color: 'var(--color-ink-secondary)' }}>{v.hira}</div>
                    <div className="font-jp" style={{ fontSize: 20, fontWeight: 700 }}>{v.word}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--color-ink-secondary)' }}>{v.mean}</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                    <button
                      type="button"
                      className="btn btn-subtle btn-icon"
                      onClick={() => speakJapanese(v.hira)}
                      title="Dengarkan pengucapan bahasa Jepang"
                    >
                      🔊 Audio
                    </button>
                    <span style={{ fontSize: 11, color: 'var(--color-ink-muted)' }}>{v.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: 3-Stage Handwriting Pad */}
        <HandwritingCanvas
          lesson={lesson}
          stage={stage}
          onChangeStage={setStage}
          theme={theme}
          onPassKanji={onPassKanji}
        />
      </div>
    </div>
  );
}
