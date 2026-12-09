import React, { useEffect, useMemo, useRef, useState } from 'react';
import { KANJI_BY_LEVEL, KANJI_MAP, LEVELS } from '../data/kanjiCatalog';
import { getDueCards, nextDueAt, speakJapanese } from '../utils/learningEngine';
import {
  Check, CircleHelp, Coffee, Frown, Heart, InkBrushIcon, Languages, LevelIcon, Meh, Mic2, RefreshCw, Repeat, Settings2,
  Shuffle, Smile, Star, Timer, Laugh, Zap, X
} from './Icons';

const ROUND_SIZE = 10;
const QUESTION_TIME = 15; // detik

const MODES = [
  { id: 'meaning', icon: Languages, label: 'Kanji → Arti' },
  { id: 'reading', icon: Mic2, label: 'Kosakata → Bacaan' },
  { id: 'reverse', icon: RefreshCw, label: 'Arti → Kanji' },
  { id: 'mix', icon: Shuffle, label: 'Campuran' }
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function makeQuestion(item, pool, mode) {
  const m = mode === 'mix' ? MODES[Math.floor(Math.random() * 3)].id : mode;
  const others = shuffle(pool.filter((k) => k.kanji !== item.kanji)).slice(0, 12);
  if (m === 'meaning') {
    const wrong = [...new Set(others.map((k) => k.meaning).filter((x) => x !== item.meaning))].slice(0, 3);
    return { mode: m, item, prompt: item.kanji, promptClass: 'q-kanji', sub: 'Apa arti kanji ini?', options: shuffle([item.meaning, ...wrong]), answer: item.meaning, speak: item.vocab[0].hira };
  }
  if (m === 'reading') {
    const v = item.vocab[Math.floor(Math.random() * item.vocab.length)];
    const wrong = [...new Set(others.flatMap((k) => k.vocab.map((x) => x.hira)).filter((h) => h !== v.hira))].slice(0, 3);
    return { mode: m, item, prompt: v.word, promptClass: 'q-word', sub: `Bagaimana cara membacanya? (${v.mean})`, options: shuffle([v.hira, ...wrong]), answer: v.hira, speak: v.hira };
  }
  const wrong = others.map((k) => k.kanji).slice(0, 3);
  return { mode: m, item, prompt: item.meaning, promptClass: 'q-meaning', sub: 'Pilih kanji yang tepat', options: shuffle([item.kanji, ...wrong]), answer: item.kanji, optionClass: 'opt-kanji', speak: item.vocab[0].hira };
}

export default function PracticeArenaView({ level, masteredKanji, onQuizAnswer, onQuizRoundEnd, onReviewGrade, onPracticeKanji }) {
  const [tab, setTab] = useState('quiz');
  const due = useMemo(() => getDueCards(masteredKanji), [masteredKanji]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card hero-mini">
        <div>
          <span className="badge badge-hanko">道場 Arena Latihan</span>
          <h2 style={{ fontSize: 22, marginTop: 8 }}>Asah ingatan: Kuis Kilat &amp; Review SRS</h2>
          <p style={{ fontSize: 13, color: 'var(--color-ink-secondary)', margin: '4px 0 0' }}>
            Kuis berwaktu dengan kombo XP, plus kartu review yang jatuh tempo menurut algoritma FSRS.
          </p>
        </div>
        <div className="segmented">
          <button type="button" className={tab === 'quiz' ? 'active' : ''} onClick={() => setTab('quiz')}><Zap size={14} /> Kuis Kilat</button>
          <button type="button" className={tab === 'review' ? 'active' : ''} onClick={() => setTab('review')}>
            <Repeat size={14} /> Review SRS {due.length > 0 && <span className="seg-count hot">{due.length}</span>}
          </button>
        </div>
      </div>
      {tab === 'quiz' ? (
        <QuickQuiz level={level} masteredKanji={masteredKanji} onAnswer={onQuizAnswer} onRoundEnd={onQuizRoundEnd} onPracticeKanji={onPracticeKanji} />
      ) : (
        <SrsReview due={due} masteredKanji={masteredKanji} onGrade={onReviewGrade} onPracticeKanji={onPracticeKanji} />
      )}
    </div>
  );
}

function QuickQuiz({ level, masteredKanji, onAnswer, onRoundEnd, onPracticeKanji }) {
  const [scope, setScope] = useState(level);
  const [mode, setMode] = useState('meaning');
  const [round, setRound] = useState(null); // { questions, idx, picked, combo, correct, xp, misses, hearts }
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const timerRef = useRef(null);

  useEffect(() => setScope(level), [level]);

  const pool = useMemo(() => {
    if (scope === 'mastered') return Object.keys(masteredKanji).map((c) => KANJI_MAP.get(c)).filter(Boolean);
    return KANJI_BY_LEVEL[scope] || KANJI_BY_LEVEL.N5;
  }, [scope, masteredKanji]);

  function start() {
    const base = pool.length >= 4 ? pool : KANJI_BY_LEVEL.N5;
    const picks = shuffle(base).slice(0, ROUND_SIZE);
    const distractorPool = base.length >= 8 ? base : KANJI_BY_LEVEL[level];
    setRound({ questions: picks.map((it) => makeQuestion(it, distractorPool, mode)), idx: 0, picked: null, combo: 0, maxCombo: 0, correct: 0, xp: 0, misses: [], hearts: 3, done: false });
    setTimeLeft(QUESTION_TIME);
  }

  const q = round && !round.done ? round.questions[round.idx] : null;

  useEffect(() => {
    clearInterval(timerRef.current);
    if (!q || round.picked !== null) return undefined;
    timerRef.current = setInterval(() => {
      const t = timeRef.current - 0.1;
      if (t <= 0) {
        clearInterval(timerRef.current);
        setTimeLeft(0);
        timeRef.current = 0;
        answer('__timeout__');
      } else {
        setTimeLeft(t);
      }
    }, 100);
    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round?.idx, round?.picked, round?.done]);

  const roundRef = useRef(round);
  roundRef.current = round;
  const timeRef = useRef(timeLeft);
  timeRef.current = timeLeft;

  function answer(opt) {
    const r = roundRef.current;
    if (!r || r.picked !== null || r.done) return;
    const cur = r.questions[r.idx];
    const ok = opt === cur.answer;
    const combo = ok ? r.combo + 1 : 0;
    const gained = ok ? 5 + Math.min(combo - 1, 5) * 2 + (timeRef.current > QUESTION_TIME / 2 ? 2 : 0) : 0;
    onAnswer(ok, gained, combo);
    if (ok) speakJapanese(cur.speak, 1);
    const nextRound = {
      ...r,
      picked: opt,
      combo,
      maxCombo: Math.max(r.maxCombo, combo),
      correct: r.correct + (ok ? 1 : 0),
      xp: r.xp + gained,
      hearts: ok ? r.hearts : r.hearts - 1,
      misses: ok ? r.misses : [...r.misses, cur.item]
    };
    roundRef.current = nextRound;
    setRound(nextRound);
  }

  function next() {
    const r = roundRef.current;
    const finished = r.idx + 1 >= r.questions.length || r.hearts <= 0;
    if (finished) {
      onRoundEnd({ correct: r.correct, total: r.idx + 1, perfect: r.correct === r.questions.length, maxCombo: r.maxCombo });
      setRound({ ...r, done: true });
    } else {
      setRound({ ...r, idx: r.idx + 1, picked: null });
    }
    setTimeLeft(QUESTION_TIME);
  }

  if (!round) {
    return (
      <div className="card quiz-setup">
        <div>
          <div className="section-label">1. Pilih Cakupan</div>
          <div className="choice-row">
            {LEVELS.map((l) => (
              <button key={l.id} type="button" className={`choice-chip ${scope === l.id ? 'active' : ''}`} onClick={() => setScope(l.id)}>
                <LevelIcon level={l.id} size={14} /> {l.label} <small>{KANJI_BY_LEVEL[l.id].length}</small>
              </button>
            ))}
            <button type="button" className={`choice-chip ${scope === 'mastered' ? 'active' : ''}`} onClick={() => setScope('mastered')}>
              <Star size={14} /> Sudah Dikuasai <small>{Object.keys(masteredKanji).length}</small>
            </button>
          </div>
        </div>
        <div>
          <div className="section-label">2. Pilih Mode</div>
          <div className="grid-4">
            {MODES.map((m) => (
              <button key={m.id} type="button" className={`mode-card ${mode === m.id ? 'active' : ''}`} onClick={() => setMode(m.id)}>
                <span className="mode-icon"><m.icon size={24} strokeWidth={1.8} /></span>
                <span style={{ fontWeight: 700, fontSize: 13 }}>{m.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="quiz-rules">
          <span><CircleHelp size={13} /> {ROUND_SIZE} soal</span>
          <span><Timer size={13} /> {QUESTION_TIME} detik/soal</span>
          <span><Heart size={13} /> 3 nyawa</span>
          <span><Zap size={13} /> Kombo = bonus XP</span>
        </div>
        <button type="button" className="btn btn-primary btn-lg" onClick={start}>
          Mulai Kuis Kilat →
        </button>
      </div>
    );
  }

  if (round.done) {
    const total = round.questions.length;
    const acc = Math.round((round.correct / Math.max(1, round.idx + 1)) * 100);
    const stars = acc >= 90 ? 3 : acc >= 70 ? 2 : acc >= 40 ? 1 : 0;
    return (
      <div className="card result-card pop-in">
        <div className="result-stars">
          {[1, 2, 3].map((i) => (
            <span key={i} className={i <= stars ? 'star on' : 'star'} style={{ animationDelay: `${i * 0.15}s` }}><Star size={44} fill="currentColor" strokeWidth={1.5} /></span>
          ))}
        </div>
        <h2 style={{ fontSize: 24 }}>{stars === 3 ? '素晴らしい! Luar biasa!' : stars >= 2 ? 'よくできました! Bagus!' : 'がんばって! Terus berlatih!'}</h2>
        <div className="result-stats">
          <div><strong>{round.correct}/{total}</strong><span>Benar</span></div>
          <div><strong>{acc}%</strong><span>Akurasi</span></div>
          <div><strong>{round.maxCombo}×</strong><span>Kombo Maks</span></div>
          <div><strong>+{round.xp}</strong><span>XP</span></div>
        </div>
        {round.misses.length > 0 && (
          <div style={{ width: '100%' }}>
            <div className="section-label">Perlu diulang — klik untuk latihan menulis</div>
            <div className="choice-row">
              {round.misses.map((m) => (
                <button key={m.kanji} type="button" className="choice-chip" onClick={() => onPracticeKanji(m.kanji)}>
                  <span className="font-kyokasho" style={{ fontSize: 18 }}>{m.kanji}</span> {m.meaning}
                </button>
              ))}
            </div>
          </div>
        )}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          <button type="button" className="btn btn-primary" onClick={start}><Repeat size={15} /> Main Lagi</button>
          <button type="button" className="btn btn-secondary" onClick={() => setRound(null)}><Settings2 size={15} /> Ganti Mode</button>
        </div>
      </div>
    );
  }

  const pct = (timeLeft / QUESTION_TIME) * 100;
  return (
    <div className="card quiz-play">
      <div className="quiz-hud">
        <span className="badge badge-keisei">Soal {round.idx + 1}/{round.questions.length}</span>
        <span className="hearts">
          {[0, 1, 2].map((i) => (
            <Heart key={i} size={18} className={i < round.hearts ? 'heart on' : 'heart'} fill={i < round.hearts ? 'currentColor' : 'none'} />
          ))}
        </span>
        <span className={`combo inline-ic ${round.combo >= 3 ? 'hot' : ''}`}><Zap size={14} /> {round.combo}× · +{round.xp} XP</span>
      </div>
      <div className="timer-track">
        <div className={`timer-fill ${pct < 30 ? 'low' : ''}`} style={{ width: `${pct}%` }} />
      </div>
      <div className="quiz-prompt pop-in" key={round.idx}>
        <div className={`font-kyokasho ${q.promptClass}`}>{q.prompt}</div>
        <div style={{ fontSize: 13.5, color: 'var(--color-ink-secondary)' }}>{q.sub}</div>
      </div>
      <div className="grid-2">
        {q.options.map((opt) => {
          let cls = 'quiz-option';
          if (round.picked !== null) {
            if (opt === q.answer) cls += ' ok';
            else if (opt === round.picked) cls += ' bad shake';
            else cls += ' dim';
          }
          return (
            <button key={opt} type="button" className={`${cls} ${q.optionClass === 'opt-kanji' ? 'font-kyokasho opt-kanji' : 'font-jp'}`} onClick={() => answer(opt)}>
              {opt}
            </button>
          );
        })}
      </div>
      {round.picked !== null && (
        <div className={`feedback-bar ${round.picked === q.answer ? 'ok' : 'bad'}`}>
          <div style={{ fontSize: 13 }}>
            <strong className="inline-ic">{round.picked === q.answer ? <><Check size={14} /> Benar!</> : round.picked === '__timeout__' ? <><Timer size={14} /> Waktu habis!</> : <><X size={14} /> Salah.</>}</strong>{' '}
            <span className="font-jp">{q.item.kanji}</span> = {q.item.meaning} · On: {q.item.onyomi} · Kun: {q.item.kunyomi}
          </div>
          <button type="button" className="btn btn-primary btn-icon" onClick={next} autoFocus>
            {round.idx + 1 >= round.questions.length || (round.hearts <= 0) ? 'Lihat Hasil →' : 'Lanjut →'}
          </button>
        </div>
      )}
    </div>
  );
}

function formatDue(ts) {
  if (!ts) return '—';
  const diff = ts - Date.now();
  if (diff <= 0) return 'sekarang';
  const h = Math.round(diff / 3600000);
  if (h < 24) return `${h} jam lagi`;
  return `${Math.round(h / 24)} hari lagi`;
}

function SrsReview({ due, masteredKanji, onGrade, onPracticeKanji }) {
  const [queue, setQueue] = useState(() => due.map((d) => d.kanji));
  const [revealed, setRevealed] = useState(false);
  const [sessionDone, setSessionDone] = useState(0);

  useEffect(() => {
    // tambahkan kartu jatuh tempo baru tanpa mengacak antrean berjalan
    setQueue((q) => {
      const extra = due.map((d) => d.kanji).filter((k) => !q.includes(k));
      return extra.length ? [...q, ...extra] : q;
    });
  }, [due]);

  const current = queue.length ? KANJI_MAP.get(queue[0]) : null;

  function grade(g) {
    onGrade(current.kanji, g);
    setQueue((q) => q.slice(1));
    setRevealed(false);
    setSessionDone((n) => n + 1);
  }

  if (!current) {
    return (
      <div className="card result-card">
        <div className="empty-icon"><Coffee size={40} strokeWidth={1.6} /></div>
        <h2 style={{ fontSize: 22 }}>Semua review beres!</h2>
        <p style={{ color: 'var(--color-ink-secondary)', fontSize: 14, margin: 0, textAlign: 'center' }}>
          {sessionDone > 0 ? `Anda menyelesaikan ${sessionDone} kartu sesi ini. ` : ''}
          Kartu berikutnya jatuh tempo: <strong>{formatDue(nextDueAt(masteredKanji))}</strong>. Kuasai kanji baru di Studio agar masuk antrean.
        </p>
      </div>
    );
  }

  const card = masteredKanji[current.kanji];
  return (
    <div className="card srs-card">
      <div className="quiz-hud">
        <span className="badge badge-keisei">Sisa {queue.length} kartu</span>
        <span className={`lvl-tag lvl-${current.level.toLowerCase()}`}>{current.level}</span>
        <span className="badge badge-bushu">Stabilitas {card?.stability ?? '-'} hari</span>
      </div>
      <button type="button" className={`flip-card ${revealed ? 'revealed' : ''}`} onClick={() => setRevealed(true)}>
        <div className="font-kyokasho" style={{ fontSize: 96, lineHeight: 1.1 }}>{current.kanji}</div>
        {!revealed ? (
          <div style={{ fontSize: 13, color: 'var(--color-ink-muted)' }}>Ingat arti &amp; bacaannya, lalu ketuk untuk membuka</div>
        ) : (
          <div className="pop-in" style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 700 }}>{current.meaning}</div>
            <div style={{ fontSize: 13, color: 'var(--color-ink-secondary)' }}>On: {current.onyomi} · Kun: {current.kunyomi}</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
              {current.vocab.map((v) => (
                <span key={v.word} className="vocab-pill font-jp" onClick={(e) => { e.stopPropagation(); speakJapanese(v.hira); }}>
                  {v.word} <small>{v.hira}</small> · {v.mean}
                </span>
              ))}
            </div>
          </div>
        )}
      </button>
      {revealed ? (
        <div className="grade-row">
          <button type="button" className="grade g1" onClick={() => grade(1)}><Frown size={20} /> Lupa<small>ulang dari awal</small></button>
          <button type="button" className="grade g2" onClick={() => grade(2)}><Meh size={20} /> Sulit<small>×1.2</small></button>
          <button type="button" className="grade g3" onClick={() => grade(3)}><Smile size={20} /> Bagus<small>×1.7</small></button>
          <button type="button" className="grade g4" onClick={() => grade(4)}><Laugh size={20} /> Mudah<small>×2.4</small></button>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
          <button type="button" className="btn btn-primary" onClick={() => setRevealed(true)}>Buka Jawaban</button>
          <button type="button" className="btn btn-secondary" onClick={() => onPracticeKanji(current.kanji)}><InkBrushIcon size={15} /> Tulis di Studio</button>
        </div>
      )}
    </div>
  );
}
