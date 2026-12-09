import React, { useMemo, useState } from 'react';
import { GRAMMAR_PATTERNS } from '../data/grammarStoriesN4N3';
import { speakJapanese } from '../utils/learningEngine';
import { Check, Target, Volume2, X } from './Icons';

export default function GrammarPatternDeck({ level, completedIds = [], onCorrect }) {
  const patterns = useMemo(() => GRAMMAR_PATTERNS.filter((g) => g.level === level), [level]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const g = patterns[idx];
  const done = patterns.filter((p) => completedIds.includes(p.id)).length;

  function go(next) {
    setIdx((next + patterns.length) % patterns.length);
    setPicked(null);
  }

  function pick(opt) {
    if (picked) return;
    setPicked(opt);
    if (opt === g.quiz.answer) {
      onCorrect(g.id);
      speakJapanese(g.quiz.sentence.replace('＿＿', g.quiz.answer));
    }
  }

  const [before, after] = g.quiz.sentence.split('＿＿');
  const correct = picked === g.quiz.answer;

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <span className="badge badge-particle">文型 · JLPT {level} · Pola {idx + 1}/{patterns.length}</span>
        <span className="badge badge-bushu"><Check size={13} /> {done}/{patterns.length} dikuasai</span>
      </div>

      <div className="pattern-strip">
        {patterns.map((p, i) => (
          <button
            key={p.id}
            type="button"
            title={p.pattern}
            onClick={() => go(i)}
            className={`pattern-dot ${i === idx ? 'current' : ''} ${completedIds.includes(p.id) ? 'done' : ''}`}
          >
            {completedIds.includes(p.id) ? <Check size={14} /> : i + 1}
          </button>
        ))}
      </div>

      <div className="pattern-card pop-in" key={g.id}>
        <div className="font-jp" style={{ fontSize: 26, fontWeight: 700, color: 'var(--color-ink-particle)' }}>{g.pattern}</div>
        <div style={{ fontSize: 15, fontWeight: 700, marginTop: 2 }}>{g.meaning}</div>
        <div style={{ fontSize: 12.5, color: 'var(--color-ink-secondary)', marginTop: 6 }}>
          <strong>Rumus:</strong> {g.formation}
        </div>
        <div className="card-canvas" style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div>
            <div className="font-jp" style={{ fontSize: 17, fontWeight: 600 }}>{g.example.jp}</div>
            <div style={{ fontSize: 12.5, color: 'var(--color-ink-secondary)' }}>{g.example.id}</div>
          </div>
          <button type="button" className="btn btn-subtle btn-icon" onClick={() => speakJapanese(g.example.jp)}>
            <Volume2 size={15} />
          </button>
        </div>
      </div>

      <div>
        <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--color-ink-muted)', marginBottom: 8 }}>
          <span className="inline-ic"><Target size={13} /> KUIS: ISI CELAH YANG TEPAT</span>
        </div>
        <div className="card-canvas font-jp" style={{ fontSize: 19, fontWeight: 600, textAlign: 'center' }}>
          {before}
          <span className={`blank ${picked ? (correct ? 'ok' : 'bad') : ''}`}>{picked ? g.quiz.answer : '？'}</span>
          {after}
        </div>
        <div className="grid-2" style={{ marginTop: 10 }}>
          {g.quiz.options.map((opt) => {
            let cls = 'quiz-option';
            if (picked) {
              if (opt === g.quiz.answer) cls += ' ok';
              else if (opt === picked) cls += ' bad shake';
            }
            return (
              <button key={opt} type="button" className={`${cls} font-jp`} onClick={() => pick(opt)}>
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {picked && (
        <div className={`feedback-bar ${correct ? 'ok' : 'bad'}`}>
          <div style={{ fontSize: 13 }}>
            <strong className="inline-ic">{correct ? <><Check size={14} /> Benar! +XP</> : <><X size={14} /> Belum tepat.</>}</strong> {g.quiz.explain}
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {!correct && (
              <button type="button" className="btn btn-secondary btn-icon" onClick={() => setPicked(null)}>
                Coba lagi
              </button>
            )}
            <button type="button" className="btn btn-primary btn-icon" onClick={() => go(idx + 1)}>
              Pola berikutnya →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
