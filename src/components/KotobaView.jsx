import React, { useEffect, useMemo, useState } from 'react';
import { LEVELS } from '../data/kanjiCatalog';
import { KOTOBA_BY_LEVEL, KOTOBA_CATEGORIES } from '../data/kotobaCatalog';
import { speakJapanese } from '../utils/learningEngine';
import {
  BookOpenText, Check, ChevronRight, Eye, EyeOff, Layers, LevelIcon, List, RotateCcw, Search, Shuffle, Star, Volume2, X
} from './Icons';

const PAGE = 60;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function KotobaView({ level, onChangeLevel, knownWords = {}, onToggleKnown, onPracticeKanji }) {
  const [mode, setMode] = useState('list');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [hideMeaning, setHideMeaning] = useState(false);
  const [limit, setLimit] = useState(PAGE);

  const words = KOTOBA_BY_LEVEL[level];
  const knownCount = words.filter((w) => knownWords[w.word]).length;

  useEffect(() => {
    setLimit(PAGE);
  }, [level, query, category, status]);

  const counts = useMemo(() => {
    const c = {};
    for (const w of words) c[w.category] = (c[w.category] || 0) + 1;
    return c;
  }, [words]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return words.filter((w) => {
      if (category !== 'all' && w.category !== category) return false;
      const known = Boolean(knownWords[w.word]);
      if (status === 'todo' && known) return false;
      if (status === 'known' && !known) return false;
      if (!q) return true;
      return w.word.includes(q) || w.hira.includes(q) || w.mean.toLowerCase().includes(q);
    });
  }, [words, query, category, status, knownWords]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card hero-mini">
        <div>
          <span className="badge badge-keisei"><BookOpenText size={13} /> 言葉 Daftar Kotoba</span>
          <h2 style={{ fontSize: 22, marginTop: 8 }}>Kosakata JLPT {level}: {words.length} kata</h2>
          <p style={{ fontSize: 13, color: 'var(--color-ink-secondary)', margin: '4px 0 0' }}>
            Kosakata dari kanji level ini plus kata inti (kata ganti, keterangan, katakana, ungkapan). Tandai yang sudah hafal untuk mendapat XP.
          </p>
          <div className="kotoba-progress">
            <div className="unit-track" style={{ flex: 1 }}>
              <span style={{ width: `${(knownCount / Math.max(1, words.length)) * 100}%` }} />
            </div>
            <strong>{knownCount}/{words.length} hafal</strong>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
          <div className="segmented">
            {LEVELS.map((l) => (
              <button key={l.id} type="button" className={level === l.id ? 'active' : ''} onClick={() => onChangeLevel(l.id)}>
                <LevelIcon level={l.id} size={14} /> {l.id} <span className="seg-count">{KOTOBA_BY_LEVEL[l.id].length}</span>
              </button>
            ))}
          </div>
          <div className="segmented small">
            <button type="button" className={mode === 'list' ? 'active' : ''} onClick={() => setMode('list')}><List size={14} /> Daftar</button>
            <button type="button" className={mode === 'cards' ? 'active' : ''} onClick={() => setMode('cards')}><Layers size={14} /> Kartu Hafalan</button>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <label className="search-box">
            <Search size={15} />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari kata, bacaan, atau arti…" />
          </label>
          <div className="segmented small">
            {[['all', 'Semua'], ['todo', 'Belum hafal'], ['known', 'Sudah hafal']].map(([id, label]) => (
              <button key={id} type="button" className={status === id ? 'active' : ''} onClick={() => setStatus(id)}>{label}</button>
            ))}
          </div>
          {mode === 'list' && (
            <button type="button" className="btn btn-subtle btn-icon" onClick={() => setHideMeaning((v) => !v)}>
              {hideMeaning ? <Eye size={14} /> : <EyeOff size={14} />} {hideMeaning ? 'Tampilkan arti' : 'Sembunyikan arti'}
            </button>
          )}
        </div>
        <div className="choice-row">
          <button type="button" className={`choice-chip small ${category === 'all' ? 'active' : ''}`} onClick={() => setCategory('all')}>
            Semua <small>{words.length}</small>
          </button>
          {KOTOBA_CATEGORIES.filter((c) => counts[c]).map((c) => (
            <button key={c} type="button" className={`choice-chip small ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
              {c} <small>{counts[c]}</small>
            </button>
          ))}
        </div>
      </div>

      {mode === 'list' ? (
        <>
          <div className="kotoba-grid">
            {filtered.slice(0, limit).map((w) => {
              const known = Boolean(knownWords[w.word]);
              return (
                <div key={w.word} className={`kotoba-card ${known ? 'known' : ''}`}>
                  <div className="kotoba-top">
                    <span className="kotoba-cat">{w.category}</span>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button type="button" className="icon-btn" onClick={() => speakJapanese(w.hira)} aria-label={`Dengarkan ${w.word}`}>
                        <Volume2 size={15} />
                      </button>
                      <button
                        type="button"
                        className={`icon-btn ${known ? 'on' : ''}`}
                        onClick={() => onToggleKnown(w.word, !known)}
                        aria-label={known ? 'Tandai belum hafal' : 'Tandai sudah hafal'}
                        title={known ? 'Sudah hafal' : 'Tandai hafal'}
                      >
                        {known ? <Check size={15} /> : <Star size={15} />}
                      </button>
                    </div>
                  </div>
                  {w.hira !== w.word && <div className="font-jp kotoba-reading">{w.hira}</div>}
                  <div className="font-jp kotoba-word">{w.word}</div>
                  <div className={`kotoba-mean ${hideMeaning ? 'hidden' : ''}`} onClick={() => setHideMeaning(false)}>{w.mean}</div>
                  {w.kanji.length > 0 && (
                    <div className="kotoba-kanji">
                      {w.kanji.map((k) => (
                        <button key={k} type="button" className="font-kyokasho" onClick={() => onPracticeKanji(k)} title={`Latih menulis ${k}`}>
                          {k}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {filtered.length === 0 && (
            <div className="card" style={{ textAlign: 'center', color: 'var(--color-ink-muted)', fontSize: 13.5 }}>
              Tidak ada kata yang cocok dengan filter.
            </div>
          )}
          {filtered.length > limit && (
            <button type="button" className="btn btn-secondary" style={{ alignSelf: 'center' }} onClick={() => setLimit((l) => l + PAGE)}>
              Tampilkan lebih banyak ({filtered.length - limit} lagi) <ChevronRight size={15} />
            </button>
          )}
        </>
      ) : (
        <FlashDeck key={`${level}-${category}-${status}-${query}`} words={filtered} knownWords={knownWords} onToggleKnown={onToggleKnown} />
      )}
    </div>
  );
}

function FlashDeck({ words, knownWords, onToggleKnown }) {
  const [deck, setDeck] = useState(() => shuffle(words).slice(0, 20));
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState({ known: 0, again: 0 });

  if (deck.length === 0) {
    return <div className="card" style={{ textAlign: 'center', color: 'var(--color-ink-muted)' }}>Tidak ada kata untuk dilatih pada filter ini.</div>;
  }

  if (idx >= deck.length) {
    return (
      <div className="card result-card pop-in">
        <div className="empty-icon"><Check size={40} strokeWidth={1.6} /></div>
        <h2 style={{ fontSize: 22 }}>Sesi kartu selesai!</h2>
        <div className="result-stats" style={{ gridTemplateColumns: 'repeat(2, 1fr)', maxWidth: 360 }}>
          <div><strong>{score.known}</strong><span>Hafal</span></div>
          <div><strong>{score.again}</strong><span>Perlu diulang</span></div>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setDeck(shuffle(words).slice(0, 20));
            setIdx(0);
            setRevealed(false);
            setScore({ known: 0, again: 0 });
          }}
        >
          <Shuffle size={15} /> Acak 20 kartu baru
        </button>
      </div>
    );
  }

  const w = deck[idx];
  function answer(known) {
    if (known && !knownWords[w.word]) onToggleKnown(w.word, true);
    if (!known && knownWords[w.word]) onToggleKnown(w.word, false);
    setScore((s) => ({ known: s.known + (known ? 1 : 0), again: s.again + (known ? 0 : 1) }));
    setIdx((i) => i + 1);
    setRevealed(false);
  }

  return (
    <div className="card srs-card">
      <div className="quiz-hud">
        <span className="badge badge-keisei">Kartu {idx + 1}/{deck.length}</span>
        <span className="kotoba-cat">{w.category}</span>
        <button type="button" className="icon-btn" onClick={() => speakJapanese(w.hira)} aria-label="Dengarkan"><Volume2 size={16} /></button>
      </div>
      <div className="timer-track"><div className="timer-fill" style={{ width: `${(idx / deck.length) * 100}%` }} /></div>
      <button type="button" className={`flip-card ${revealed ? 'revealed' : ''}`} onClick={() => { setRevealed(true); speakJapanese(w.hira); }}>
        <div className="font-jp" style={{ fontSize: w.word.length > 6 ? 36 : 56, fontWeight: 700, lineHeight: 1.2 }}>{w.word}</div>
        {!revealed ? (
          <div style={{ fontSize: 13, color: 'var(--color-ink-muted)' }}>Ingat bacaan &amp; artinya, lalu ketuk untuk membuka</div>
        ) : (
          <div className="pop-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div className="font-jp" style={{ fontSize: 18, color: 'var(--color-ink-keisei)' }}>{w.hira}</div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>{w.mean}</div>
          </div>
        )}
      </button>
      {revealed ? (
        <div className="grade-row" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <button type="button" className="grade g1" onClick={() => answer(false)}><RotateCcw size={20} /> Ulangi lagi</button>
          <button type="button" className="grade g4" onClick={() => answer(true)}><Check size={20} /> Sudah hafal</button>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
          <button type="button" className="btn btn-primary" onClick={() => { setRevealed(true); speakJapanese(w.hira); }}>Buka Jawaban</button>
          <button type="button" className="btn btn-secondary" onClick={() => answer(false)}><X size={15} /> Lewati</button>
        </div>
      )}
    </div>
  );
}
