import React, { useState } from 'react';
import { BUSHU_TREES } from '../data/curriculumN5';
import { speakJapanese } from '../utils/learningEngine';

export default function BushuTreeView({ masteredKanji, onOpenKanjiStudio }) {
  const [selectedKey, setSelectedKey] = useState('sanzui');
  const tree = BUSHU_TREES[selectedKey];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <span className="badge badge-bushu">Topological Dependency Graph · JLPT N5</span>
        <h2 style={{ fontSize: 22, marginTop: 8 }}>Peta Pohon Komponen Bushu → Membuka Kanji &amp; Kosakata</h2>
        <p style={{ fontSize: 13.5, color: 'var(--color-ink-secondary)', margin: '4px 0 0' }}>
          Pilih komponen dasar (Bushu) di bawah untuk melihat bagaimana menguasai 1 bentuk dasar mempermudah puluhan kanji turunan berikutnya.
        </p>
      </div>

      <div className="grid-4">
        {Object.entries(BUSHU_TREES).map(([key, item]) => {
          const active = key === selectedKey;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedKey(key)}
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
              <span className="font-kyokasho" style={{ fontSize: 34, fontWeight: 600, color: 'var(--color-ink-bushu)' }}>
                {item.glyph}
              </span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>{item.name}</div>
                <div style={{ fontSize: 12, color: 'var(--color-ink-muted)' }}>{item.nodes.length} Kanji turunan</div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card-subtle" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <div style={{ fontSize: 13.5 }}>
            <strong>Peran Semantik {tree.glyph}:</strong> {tree.desc}
          </div>
          <button type="button" className="btn btn-primary btn-icon" onClick={onOpenKanjiStudio}>
            Latih Menulis di Studio →
          </button>
        </div>

        <div className="grid-2">
          {tree.nodes.map((node) => {
            const isMastered = Boolean(masteredKanji[node.char]);
            return (
              <div
                key={node.char}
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
                    {node.char}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14.5 }}>{node.mean}</div>
                    <div className="font-jp" style={{ fontSize: 12.5, color: 'var(--color-ink-secondary)' }}>{node.read}</div>
                    <div className="font-jp" style={{ fontSize: 12, color: 'var(--color-ink-keisei)', marginTop: 2 }}>
                      Membuka: {node.vocab}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                  <span className={`badge ${isMastered ? 'badge-bushu' : 'badge-hanko'}`}>
                    {isMastered ? 'Dikuasai ✓' : 'Siap Dilatih'}
                  </span>
                  <button
                    type="button"
                    className="btn btn-subtle btn-icon"
                    onClick={() => speakJapanese(node.vocab.split(' ')[0])}
                  >
                    🔊
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
