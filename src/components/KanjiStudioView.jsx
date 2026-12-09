import React, { useEffect, useMemo, useState } from 'react';
import { CHAPTERS_BY_LEVEL, KANJI_BY_LEVEL, LEVELS, loadStrokePaths } from '../data/kanjiCatalog';
import { speakJapanese } from '../utils/learningEngine';
import HandwritingCanvas from './HandwritingCanvas';
import { Check, ChevronLeft, ChevronRight, LevelIcon, Volume2 } from './Icons';

export default function KanjiStudioView({
  initialStage = 1,
  selectedKanjiChar = null,
  onSelectKanjiChar,
  theme,
  masteredKanji,
  onPassKanji,
  level = 'N5',
  onChangeLevel = () => {}
}) {
  const KANJI_N5_ALL = KANJI_BY_LEVEL[level];
  const N5_CHAPTERS = useMemo(
    () => [{ id: 'all', label: `Semua ${level} (${KANJI_N5_ALL.length})` }, ...CHAPTERS_BY_LEVEL[level]],
    [level, KANJI_N5_ALL.length]
  );
  const [chapter, setChapter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'todo' | 'mastered'
  const [query, setQuery] = useState('');
  const [stage, setStage] = useState(initialStage);
  const [activeChar, setActiveChar] = useState(selectedKanjiChar || KANJI_N5_ALL[0].kanji);

  useEffect(() => {
    setStage(initialStage);
  }, [initialStage]);

  useEffect(() => {
    if (selectedKanjiChar) {
      setActiveChar(selectedKanjiChar);
      setChapter('all');
      setStatusFilter('all');
      setQuery('');
    }
  }, [selectedKanjiChar]);

  useEffect(() => {
    setChapter('all');
    setActiveChar((cur) => (KANJI_N5_ALL.some((k) => k.kanji === cur) ? cur : KANJI_N5_ALL[0].kanji));
  }, [level]);

  const filteredList = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KANJI_N5_ALL.filter((item) => {
      if (chapter !== 'all' && item.chapter !== chapter) return false;
      const isMast = Boolean(masteredKanji[item.kanji]);
      if (statusFilter === 'todo' && isMast) return false;
      if (statusFilter === 'mastered' && !isMast) return false;
      if (!q) return true;
      return (
        item.kanji.includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.onyomi.toLowerCase().includes(q) ||
        item.kunyomi.toLowerCase().includes(q) ||
        item.vocab.some((v) => v.word.includes(q) || v.hira.includes(q) || v.mean.toLowerCase().includes(q))
      );
    });
  }, [chapter, statusFilter, query, masteredKanji, KANJI_N5_ALL]);

  const lesson = useMemo(
    () => KANJI_N5_ALL.find((k) => k.kanji === activeChar) || filteredList[0] || KANJI_N5_ALL[0],
    [activeChar, filteredList, KANJI_N5_ALL]
  );

  // Vektor goresan N4/N3 dimuat lazy
  const [strokeState, setStrokeState] = useState({ kanji: null, paths: [] });
  useEffect(() => {
    let alive = true;
    if (lesson.strokePaths && lesson.strokePaths.length) {
      setStrokeState({ kanji: lesson.kanji, paths: lesson.strokePaths });
      return undefined;
    }
    loadStrokePaths(lesson.kanji).then((paths) => {
      if (alive) setStrokeState({ kanji: lesson.kanji, paths });
    });
    return () => {
      alive = false;
    };
  }, [lesson]);
  const strokesReady = strokeState.kanji === lesson.kanji;
  const canvasLesson = useMemo(
    () => ({ ...lesson, strokePaths: strokesReady ? strokeState.paths : [] }),
    [lesson, strokesReady, strokeState]
  );

  // Find related N5 Kanji sharing the same Radical or Phonetic component
  const relatedSiblings = useMemo(() => {
    return KANJI_N5_ALL.filter(
      (k) =>
        k.kanji !== lesson.kanji &&
        (k.radical === lesson.radical ||
          (lesson.phoneticComponent && k.phoneticComponent === lesson.phoneticComponent) ||
          k.parts.some((p) => p.glyph === lesson.kanji || lesson.parts.some((lp) => lp.glyph === p.glyph)))
    ).slice(0, 6);
  }, [lesson, KANJI_N5_ALL]);

  function selectChar(ch) {
    setActiveChar(ch);
    if (onSelectKanjiChar) onSelectKanjiChar(ch);
  }

  function stepKanji(delta) {
    const list = filteredList.length > 0 ? filteredList : KANJI_N5_ALL;
    const idx = list.findIndex((k) => k.kanji === lesson.kanji);
    const nextIdx = idx === -1 ? 0 : (idx + delta + list.length) % list.length;
    selectChar(list[nextIdx].kanji);
  }

  const masteryInfo = masteredKanji[lesson.kanji];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* CHAPTER & SEARCH EXPLORER FOR ALL 103 N5 KANJI */}
      <div className="card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <div className="segmented small">
              {LEVELS.map((l) => (
                <button key={l.id} type="button" className={level === l.id ? 'active' : ''} onClick={() => onChangeLevel(l.id)}>
                  <LevelIcon level={l.id} size={13} /> {l.id}
                </button>
              ))}
            </div>
            <span style={{ fontSize: 12.5, color: 'var(--color-ink-secondary)' }}>
              Menampilkan <strong>{filteredList.length}</strong> dari {KANJI_N5_ALL.length} Kanji {level} ·{' '}
              <strong style={{ color: 'var(--color-ink-bushu)' }}>
                {KANJI_N5_ALL.filter((k) => masteredKanji[k.kanji]).length} dikuasai
              </strong>
            </span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kanji, arti, bacaan..."
              style={{
                padding: '6px 12px',
                borderRadius: 10,
                border: '1px solid var(--color-border-strong)',
                background: 'var(--color-bg-canvas)',
                color: 'var(--color-ink-primary)',
                fontSize: 13,
                minWidth: 190
              }}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{
                padding: '6px 10px',
                borderRadius: 10,
                border: '1px solid var(--color-border-strong)',
                background: 'var(--color-bg-canvas)',
                color: 'var(--color-ink-primary)',
                fontSize: 12.5
              }}
            >
              <option value="all">Semua Status</option>
              <option value="todo">Belum Dikuasai</option>
              <option value="mastered">Sudah Lulus</option>
            </select>
          </div>
        </div>

        {/* Chapter Strip */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 4 }}>
          {N5_CHAPTERS.map((ch) => {
            const active = chapter === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setChapter(ch.id);
                  const firstInChap = KANJI_N5_ALL.find((k) => ch.id === 'all' || k.chapter === ch.id);
                  if (firstInChap) selectChar(firstInChap.kanji);
                }}
                className="btn btn-icon"
                style={{
                  whiteSpace: 'nowrap',
                  background: active ? 'var(--color-accent-hanko)' : 'var(--color-bg-subtle)',
                  color: active ? 'var(--color-ink-on-accent)' : 'var(--color-ink-primary)',
                  borderColor: active ? 'transparent' : 'var(--color-border-subtle)'
                }}
              >
                {ch.label}
              </button>
            );
          })}
        </div>

        {/* Compact 103-Kanji Selector Tiles */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 5,
            maxHeight: 118,
            overflowY: 'auto',
            padding: 6,
            borderRadius: 12,
            background: 'var(--color-bg-canvas)',
            border: '1px solid var(--color-border-subtle)'
          }}
        >
          {filteredList.map((item) => {
            const isMast = Boolean(masteredKanji[item.kanji]);
            const isCurr = item.kanji === lesson.kanji;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectChar(item.kanji)}
                className="font-kyokasho"
                title={`#${item.order} ${item.kanji} — ${item.meaning}`}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 9,
                  fontSize: 18,
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: isCurr
                    ? '2px solid var(--color-accent-hanko)'
                    : isMast
                    ? '1.5px solid var(--color-semantic-bushu)'
                    : '1px solid var(--color-border-subtle)',
                  background: isCurr
                    ? 'var(--color-accent-hanko)'
                    : isMast
                    ? 'var(--color-semantic-bushu-soft)'
                    : 'var(--color-bg-surface)',
                  color: isCurr ? 'var(--color-ink-on-accent)' : 'var(--color-ink-primary)'
                }}
              >
                {item.kanji}
              </button>
            );
          })}
          {filteredList.length === 0 && (
            <div style={{ fontSize: 12.5, color: 'var(--color-ink-muted)', padding: 6 }}>
              Tidak ada kanji yang cocok dengan filter pencarian.
            </div>
          )}
        </div>
      </div>

      {/* ACTIVE KANJI HEADER & PREV/NEXT BAR */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
          <span className={`lvl-tag lvl-${level.toLowerCase()}`}>{level}</span>
          <span className="badge badge-hanko">#{lesson.levelOrder || lesson.order} / {KANJI_N5_ALL.length}</span>
          <span style={{ fontSize: 14, fontWeight: 700 }}>{lesson.kanji} — {lesson.meaning}</span>
          <span style={{ fontSize: 13, color: 'var(--color-ink-secondary)' }}>
            ({lesson.strokes} goresan · On: <strong>{lesson.onyomi}</strong> · Kun: <strong>{lesson.kunyomi}</strong>)
          </span>
          {masteryInfo && (
            <span className="badge badge-bushu"><Check size={13} /> FSRS Stabilitas: {masteryInfo.stability}h</span>
          )}
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          <button type="button" className="btn btn-secondary btn-icon" onClick={() => stepKanji(-1)}>
            <ChevronLeft size={14} /> Sebelumnya
          </button>
          <button type="button" className="btn btn-secondary btn-icon" onClick={() => stepKanji(1)}>
            Berikutnya <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* SPLIT STUDIO: LEFT PEDAGOGY + RIGHT VECTOR HANDWRITING CANVAS */}
      <div className="split-studio">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* 1. Bushu & Element Deconstruction */}
          <div className="card">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--color-ink-muted)' }}>
                1. Dekonstruksi Unsur &amp; Bushu ({lesson.radicalName})
              </span>
              {lesson.keiseiNote && <span className="badge badge-keisei">{lesson.keiseiNote}</span>}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              {lesson.parts.map((part, i) => (
                <React.Fragment key={`${part.glyph}-${i}`}>
                  <div
                    style={{
                      padding: '10px 14px',
                      borderRadius: 14,
                      textAlign: 'center',
                      minWidth: 104,
                      background: part.type === 'keisei' ? 'var(--color-semantic-keisei-soft)' : 'var(--color-semantic-bushu-soft)',
                      border: `1.5px solid ${part.type === 'keisei' ? 'var(--color-semantic-keisei)' : 'var(--color-semantic-bushu)'}`
                    }}
                  >
                    <div style={{ fontSize: 10, fontWeight: 700, color: part.type === 'keisei' ? 'var(--color-ink-keisei)' : 'var(--color-ink-bushu)' }}>
                      {part.role}
                    </div>
                    <div className="font-kyokasho" style={{ fontSize: 34, fontWeight: 600, lineHeight: 1.2, margin: '3px 0' }}>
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
                <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--color-ink-hanko)' }}>KANJI {level}</div>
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

          {/* 2. Context Vocabulary */}
          <div className="card">
            <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--color-ink-muted)', marginBottom: 12 }}>
              2. Kosakata Kontekstual Frekuensi Tinggi (Ketuk Audio untuk Mendengar)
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
                  <button
                    type="button"
                    className="btn btn-subtle btn-icon"
                    onClick={() => speakJapanese(v.hira)}
                  >
                    <Volume2 size={14} /> Audio
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Related Bushu / Component Siblings */}
          {relatedSiblings.length > 0 && (
            <div className="card">
              <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--color-ink-muted)', marginBottom: 10 }}>
                3. Kanji {level} Sekeluarga (Komponen / Bushu Serupa — Klik untuk Pindah)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {relatedSiblings.map((sib) => (
                  <button
                    key={sib.id}
                    type="button"
                    onClick={() => selectChar(sib.kanji)}
                    className="btn btn-subtle"
                    style={{ padding: '6px 12px' }}
                  >
                    <span className="font-kyokasho" style={{ fontSize: 20, fontWeight: 600 }}>{sib.kanji}</span>
                    <span style={{ fontSize: 12, color: 'var(--color-ink-secondary)' }}>{sib.meaning}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: REAL-TIME KANJIVG VECTOR HANDWRITING PAD */}
        {strokesReady ? (
        <HandwritingCanvas
          lesson={canvasLesson}
          stage={stage}
          onChangeStage={setStage}
          theme={theme}
          onPassKanji={onPassKanji}
          onNextKanji={() => stepKanji(1)}
        />
        ) : (
          <div className="card" style={{ minHeight: 360, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 10 }}>
            <div className="spinner" />
            <div style={{ fontSize: 13, color: 'var(--color-ink-secondary)' }}>Memuat vektor goresan KanjiVG…</div>
          </div>
        )}
      </div>
    </div>
  );
}
