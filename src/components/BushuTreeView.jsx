import React, { useMemo, useState } from 'react';
import { BUSHU_FAMILIES_N5 } from '../data/grammarAndStoriesN5';
import { KANJI_ALL, KANJI_MAP } from '../data/kanjiCatalog';

const VARIANTS = { 水: ['氵'], 人: ['亻'], 食: ['飠'], 言: ['訁'], 木: [], 日: [], 口: [], 宀: ['广'], 雨: [], 貝: [], 門: [] };
import { speakJapanese } from '../utils/learningEngine';
import { InkBrushIcon, Volume2 } from './Icons';

export default function BushuTreeView({ masteredKanji, onPracticeKanji }) {
  const [selectedId, setSelectedId] = useState(BUSHU_FAMILIES_N5[0].id);
  const family = BUSHU_FAMILIES_N5.find((f) => f.id === selectedId) || BUSHU_FAMILIES_N5[0];

  const familyNodes = useMemo(() => {
    const base = family.kanjiList.map((ch) => KANJI_MAP.get(ch)).filter(Boolean);
    const glyphs = [...family.glyph].filter((c) => /[\u2E80-\u9FFF]/.test(c));
    const all = new Set(glyphs.flatMap((g) => [g, ...(VARIANTS[g] || [])]));
    const advanced = KANJI_ALL.filter(
      (k) => k.level !== 'N5' && !family.kanjiList.includes(k.kanji) && (all.has(k.radical) || k.parts.some((p) => all.has(p.glyph)))
    );
    return [...base, ...advanced];
  }, [family]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <span className="badge badge-bushu">Topological Dependency Graph · 8 Keluarga Bushu Inti · N5 → N3</span>
        <h2 style={{ fontSize: 22, marginTop: 8 }}>Peta Pohon Komponen Bushu → Membuka Kanji N5, N4 &amp; N3</h2>
        <p style={{ fontSize: 13.5, color: 'var(--color-ink-secondary)', margin: '4px 0 0' }}>
          Pilih keluarga radikal dasar di bawah, lalu klik kanji mana saja untuk langsung berlatih urutan goresan vektornya di Kanji Studio.
        </p>
      </div>

      <div className="grid-4">
        {BUSHU_FAMILIES_N5.map((item) => {
          const active = item.id === selectedId;
          const doneCount = item.kanjiList.filter((c) => Boolean(masteredKanji[c])).length;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className="card"
              style={{
                padding: 14,
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                background: active ? 'var(--color-semantic-bushu-soft)' : 'var(--color-bg-surface)',
                borderColor: active ? 'var(--color-semantic-bushu)' : 'var(--color-border-subtle)'
              }}
            >
              <span className="font-kyokasho" style={{ fontSize: 28, fontWeight: 600, color: 'var(--color-ink-bushu)', flexShrink: 0 }}>
                {item.glyph}
              </span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{item.name}</div>
                <div style={{ fontSize: 11.5, color: 'var(--color-ink-muted)' }}>
                  {doneCount}/{item.kanjiList.length} Kanji dikuasai
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card-subtle" style={{ fontSize: 13.5 }}>
          <strong>Fungsi Makna {family.glyph}:</strong> {family.desc}
        </div>

        <div className="grid-2">
          {familyNodes.map((node) => {
            const isMastered = Boolean(masteredKanji[node.kanji]);
            const primaryVocab = node.vocab[0];
            return (
              <div
                key={node.id}
                className="card-canvas"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    className="font-kyokasho"
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      background: 'var(--color-bg-surface)',
                      border: `1.5px solid ${isMastered ? 'var(--color-semantic-bushu)' : 'var(--color-border-strong)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 28,
                      fontWeight: 600,
                      flexShrink: 0
                    }}
                  >
                    {node.kanji}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14.5 }}>
                      <span className={`lvl-tag lvl-${node.level.toLowerCase()}`}>{node.level}</span> {node.meaning} ({node.strokes} goresan)
                    </div>
                    <div className="font-jp" style={{ fontSize: 12, color: 'var(--color-ink-secondary)' }}>
                      On: {node.onyomi} · Kun: {node.kunyomi}
                    </div>
                    {primaryVocab && (
                      <div className="font-jp" style={{ fontSize: 12, color: 'var(--color-ink-keisei)', marginTop: 2 }}>
                        Kosakata: {primaryVocab.word} ({primaryVocab.hira}) — {primaryVocab.mean}
                      </div>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6, flexShrink: 0 }}>
                  <button
                    type="button"
                    className={`btn btn-icon ${isMastered ? 'btn-subtle' : 'btn-primary'}`}
                    onClick={() => onPracticeKanji(node.kanji)}
                  >
                    <InkBrushIcon size={14} /> {isMastered ? 'Latih Lagi' : 'Tulis'}
                  </button>
                  {primaryVocab && (
                    <button
                      type="button"
                      className="btn btn-subtle btn-icon"
                      onClick={() => speakJapanese(primaryVocab.hira)}
                    >
                      <Volume2 size={14} /> Audio
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
