import React, { useState } from 'react';
import { CONJUGATION_DRILLS_N5, GRAMMAR_PUZZLES_N5 } from '../data/grammarAndStoriesN5';
import { speakJapanese } from '../utils/learningEngine';

export default function GrammarDojoView() {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const puzzle = GRAMMAR_PUZZLES_N5[puzzleIdx];
  const [slots, setSlots] = useState(Array(puzzle.expected.length).fill(null));

  const [conjIdx, setConjIdx] = useState(0);
  const [pickedConj, setPickedConj] = useState(null);
  const [conjStreak, setConjStreak] = useState(0);
  const drill = CONJUGATION_DRILLS_N5[conjIdx];

  function switchPuzzle(nextIdx) {
    setPuzzleIdx(nextIdx);
    setSlots(Array(GRAMMAR_PUZZLES_N5[nextIdx].expected.length).fill(null));
  }

  function handlePickParticle(p) {
    const emptyIdx = slots.findIndex((s) => s === null);
    if (emptyIdx === -1) return;
    const next = [...slots];
    next[emptyIdx] = p;
    setSlots(next);
  }

  function clearSlot(idx) {
    const next = [...slots];
    next[idx] = null;
    setSlots(next);
  }

  const allFilled = slots.every(Boolean);
  const isCorrect = allFilled && slots.every((val, i) => val === puzzle.expected[i]);

  return (
    <div className="split-studio">
      {/* LEFT: 6 N5 S-O-V Particle Role Puzzles */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <span className="badge badge-particle">助詞 · {puzzle.level}</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {GRAMMAR_PUZZLES_N5.map((g, i) => (
              <button
                key={g.id}
                type="button"
                className="btn btn-subtle btn-icon"
                style={{
                  background: i === puzzleIdx ? 'var(--color-semantic-particle)' : 'var(--color-bg-subtle)',
                  color: i === puzzleIdx ? '#FFFFFF' : 'var(--color-ink-primary)'
                }}
                onClick={() => switchPuzzle(i)}
              >
                #{i + 1}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontSize: 12.5, color: 'var(--color-ink-secondary)' }}>
            Susun partikel berdasarkan peran kata di depannya:
          </div>
          <h3 style={{ fontSize: 17, marginTop: 4 }}>&ldquo;{puzzle.translation}&rdquo;</h3>
        </div>

        <div
          className="card-canvas font-jp"
          style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, fontSize: 17 }}
        >
          {puzzle.chunks.map((chunk, idx) => (
            <React.Fragment key={`${chunk}-${idx}`}>
              <span
                style={{
                  padding: '5px 11px',
                  borderRadius: 10,
                  background: 'var(--color-bg-surface)',
                  border: '1px solid var(--color-border-subtle)',
                  fontWeight: 700
                }}
              >
                {chunk}
              </span>
              <button
                type="button"
                onClick={() => clearSlot(idx)}
                style={{
                  padding: '5px 12px',
                  borderRadius: 10,
                  border: '2px dashed var(--color-semantic-particle)',
                  background: 'var(--color-semantic-particle-soft)',
                  color: 'var(--color-ink-particle)',
                  fontWeight: 700,
                  fontSize: 14
                }}
                title="Klik untuk mengosongkan slot"
              >
                {slots[idx] || puzzle.slotRoles[idx]}
              </button>
            </React.Fragment>
          ))}
          <span style={{ fontWeight: 700, color: 'var(--color-ink-bushu)', paddingLeft: 4 }}>
            {puzzle.predicate}
          </span>
        </div>

        <div>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--color-ink-muted)', marginBottom: 8 }}>
            KETUK CHIP PARTIKEL UNTUK MENGISI SLOT:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {puzzle.choices.map((c) => (
              <button
                key={c.p}
                type="button"
                className="btn btn-subtle"
                onClick={() => handlePickParticle(c.p)}
              >
                <span className="font-jp" style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-ink-particle)' }}>
                  {c.p}
                </span>
                <span style={{ fontSize: 12, color: 'var(--color-ink-secondary)' }}>({c.role})</span>
              </button>
            ))}
            <button
              type="button"
              className="btn btn-secondary btn-icon"
              onClick={() => setSlots(Array(puzzle.expected.length).fill(null))}
            >
              Reset
            </button>
          </div>
        </div>

        {allFilled && (
          <div
            className="card-subtle"
            style={{
              background: isCorrect ? 'var(--color-semantic-bushu-soft)' : 'var(--color-accent-hanko-soft)',
              borderColor: isCorrect ? 'var(--color-semantic-bushu)' : 'var(--color-accent-hanko)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 10
            }}
          >
            <div style={{ fontSize: 13 }}>
              {isCorrect ? (
                <>
                  <strong>✓ Tepat sekali!</strong> Kalimat utuh: <span className="font-jp">{puzzle.audioText}</span>
                </>
              ) : (
                <>
                  <strong>Belum tepat.</strong> Urutan peran yang benar adalah{' '}
                  <strong>{puzzle.expected.join(' → ')}</strong>. Ketuk slot partikel untuk memperbaiki!
                </>
              )}
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {isCorrect && (
                <>
                  <button type="button" className="btn btn-subtle btn-icon" onClick={() => speakJapanese(puzzle.audioText)}>
                    🔊 Audio
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-icon"
                    onClick={() => switchPuzzle((puzzleIdx + 1) % GRAMMAR_PUZZLES_N5.length)}
                  >
                    Pola Berikutnya →
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        <div className="card-subtle" style={{ fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: 'var(--color-ink-particle)', marginBottom: 4 }}>
            {puzzle.nuanceTitle}
          </div>
          {puzzle.nuancePoints.map((pt, i) => (
            <div key={i} style={{ marginTop: 3 }}>• {pt}</div>
          ))}
        </div>
      </div>

      {/* RIGHT: 10 Verb & Adjective Conjugation Reflex Drills */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="badge badge-hanko">⚡ Konjugasi Refleks ({conjIdx + 1}/{CONJUGATION_DRILLS_N5.length})</span>
          <span className="badge badge-bushu">Streak: {conjStreak}🔥</span>
        </div>

        <div className="card-canvas" style={{ textAlign: 'center', padding: 18 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-ink-muted)' }}>{drill.group}</div>
          <div className="font-jp" style={{ fontSize: 34, fontWeight: 700, margin: '4px 0' }}>{drill.verb}</div>
          <div className="font-jp" style={{ fontSize: 13, color: 'var(--color-ink-secondary)' }}>{drill.hira}</div>
          <div style={{ marginTop: 10, fontSize: 13, fontWeight: 700, color: 'var(--color-ink-hanko)' }}>
            Ubah ke: {drill.targetForm}
          </div>
        </div>

        <div className="grid-2">
          {drill.options.map((opt) => {
            const isPicked = pickedConj === opt;
            const isAnswer = opt === drill.answer;
            let bg = 'var(--color-bg-subtle)';
            let border = 'var(--color-border-subtle)';
            if (pickedConj) {
              if (isAnswer) {
                bg = 'var(--color-semantic-bushu-soft)';
                border = 'var(--color-semantic-bushu)';
              } else if (isPicked) {
                bg = 'var(--color-accent-hanko-soft)';
                border = 'var(--color-accent-hanko)';
              }
            }
            return (
              <button
                key={opt}
                type="button"
                className="font-jp"
                onClick={() => {
                  if (!pickedConj) {
                    setConjStreak((s) => (opt === drill.answer ? s + 1 : 0));
                  }
                  setPickedConj(opt);
                  if (opt === drill.answer) speakJapanese(opt.split(' ')[0]);
                }}
                style={{
                  padding: '12px 10px',
                  borderRadius: 12,
                  border: `1.5px solid ${border}`,
                  background: bg,
                  color: 'var(--color-ink-primary)',
                  fontSize: 16.5,
                  fontWeight: 700
                }}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div className="card-subtle" style={{ fontSize: 12.5, flex: 1 }}>
            <strong>Rumus:</strong> {drill.ruleHint}
          </div>
          <button
            type="button"
            className="btn btn-primary btn-icon"
            onClick={() => {
              setConjIdx((conjIdx + 1) % CONJUGATION_DRILLS_N5.length);
              setPickedConj(null);
            }}
          >
            Lanjut →
          </button>
        </div>
      </div>
    </div>
  );
}
