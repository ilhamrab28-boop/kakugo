import React, { useEffect, useRef, useState } from 'react';

export default function HandwritingCanvas({
  lesson,
  stage,
  onChangeStage,
  theme,
  onPassKanji
}) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const currentPathRef = useRef([]);
  const [strokes, setStrokes] = useState([]);
  const [stamped, setStamped] = useState(false);
  const [feedback, setFeedback] = useState('');

  // Reset canvas whenever kanji lesson or stage changes
  useEffect(() => {
    setStrokes([]);
    setStamped(false);
    setFeedback('');
  }, [lesson.id, stage]);

  // Redraw strokes on state or theme change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const inkColor = theme === 'sumi' ? '#F5F2EB' : '#1C1B1A';
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 8.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (const path of strokes) {
      if (path.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(path[0].x, path[0].y);
      for (let i = 1; i < path.length; i++) {
        ctx.lineTo(path[i].x, path[i].y);
      }
      ctx.stroke();
    }
  }, [strokes, theme]);

  function getPoint(e) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height)
    };
  }

  function handlePointerDown(e) {
    if (stamped) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getPoint(e);
    currentPathRef.current = [pt];

    const ctx = canvasRef.current.getContext('2d');
    ctx.strokeStyle = theme === 'sumi' ? '#F5F2EB' : '#1C1B1A';
    ctx.lineWidth = 8.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
  }

  function handlePointerMove(e) {
    if (!isDrawingRef.current) return;
    const pt = getPoint(e);
    currentPathRef.current.push(pt);
    const ctx = canvasRef.current.getContext('2d');
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  }

  function handlePointerUp() {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    if (currentPathRef.current.length > 1) {
      setStrokes((prev) => [...prev, currentPathRef.current]);
      setFeedback('');
    }
    currentPathRef.current = [];
  }

  function handleUndo() {
    setStrokes((prev) => prev.slice(0, -1));
    setStamped(false);
    setFeedback('');
  }

  function handleClear() {
    setStrokes([]);
    setStamped(false);
    setFeedback('');
  }

  function handleValidate() {
    if (strokes.length === 0) {
      setFeedback('Silakan tulis goresan kanji di dalam kotak Genkō Yōshi terlebih dahulu.');
      return;
    }
    const diff = Math.abs(strokes.length - lesson.strokes);
    setStamped(true);
    const grade = stage === 3 && diff <= 2 ? 4 : 3;
    onPassKanji(lesson.kanji, grade);

    if (diff === 0) {
      setFeedback(`Sempurna! Jumlah tarikan (${strokes.length}/${lesson.strokes} goresan) tepat sesuai Kakijun.`);
    } else if (diff <= 2) {
      setFeedback(`Lulus (${strokes.length} goresan, standar: ${lesson.strokes}). Status memori FSRS diperbarui!`);
    } else {
      setFeedback(`Disimpan (${strokes.length} goresan; standar Kakijun untuk ${lesson.kanji} adalah ${lesson.strokes} goresan).`);
    }
  }

  return (
    <div className="card" style={{ borderColor: 'var(--color-border-strong)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--color-ink-hanko)' }}>
            Muscle Memory · Kakijun
          </div>
          <h3 style={{ fontSize: 16 }}>3-Stage Fading Scaffolding</h3>
        </div>
        <span className="badge badge-subtle" style={{ background: 'var(--color-bg-subtle)', borderColor: 'var(--color-border-subtle)' }}>
          Goresan: <strong>{strokes.length}</strong> / {lesson.strokes}
        </span>
      </div>

      {/* Stage Switcher */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, padding: 4, borderRadius: 12, background: 'var(--color-bg-subtle)', marginBottom: 12 }}>
        {[
          [1, '1. Guided'],
          [2, '2. Ghost'],
          [3, '3. Blind Recall']
        ].map(([st, label]) => (
          <button
            key={st}
            type="button"
            onClick={() => onChangeStage(st)}
            style={{
              padding: '7px 6px',
              borderRadius: 9,
              border: 'none',
              fontSize: 12,
              fontWeight: 600,
              background: stage === st ? 'var(--color-accent-hanko)' : 'transparent',
              color: stage === st ? 'var(--color-ink-on-accent)' : 'var(--color-ink-secondary)'
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Prompt Instruction */}
      <div className="card-subtle" style={{ textAlign: 'center', fontSize: 12.5, marginBottom: 14 }}>
        {stage === 1 && (
          <span>
            <strong>Tahap 1 (Guided):</strong> Ikuti bayangan <em>Kyōkasho</em> mulai dari titik merah <strong>1</strong> ({lesson.strokeTip})
          </span>
        )}
        {stage === 2 && (
          <span>
            <strong>Tahap 2 (Ghost Grid):</strong> Bayangan disembunyikan! Tulis <strong>{lesson.kanji}</strong> ({lesson.meaning}) dari ingatan komponennya.
          </span>
        )}
        {stage === 3 && (
          <div>
            <div style={{ fontWeight: 700, color: 'var(--color-ink-hanko)', marginBottom: 2 }}>
              ACTIVE RECALL DARI KOSAKATA:
            </div>
            <div className="font-jp" style={{ fontSize: 16, fontWeight: 700 }}>
              {lesson.blindPromptTarget} — &ldquo;{lesson.blindPromptMeaning}&rdquo;
            </div>
          </div>
        )}
      </div>

      {/* 4-Quadrant Genko Yoshi Box */}
      <div className="genko-wrapper">
        <svg
          viewBox="0 0 280 280"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
        >
          <line x1="140" y1="8" x2="140" y2="272" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="8" y1="140" x2="272" y2="140" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="12" y1="12" x2="268" y2="268" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1" strokeDasharray="4 6" />
          <line x1="268" y1="12" x2="12" y2="268" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1" strokeDasharray="4 6" />
          {stage === 1 && lesson.startDot && (
            <g>
              <circle cx={lesson.startDot.x} cy={lesson.startDot.y} r="7" fill="#D94E34" opacity="0.9" />
              <text x={lesson.startDot.x - 14} y={lesson.startDot.y - 10} fontSize="12" fontWeight="700" fill="#D94E34">
                1
              </text>
            </g>
          )}
        </svg>

        {/* Kyokasho Ghost Guide */}
        <div
          className="font-kyokasho"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 182,
            lineHeight: 1,
            pointerEvents: 'none',
            opacity: stage === 1 ? 0.2 : stamped ? 0.18 : 0,
            transition: 'opacity 0.25s ease'
          }}
        >
          {lesson.kanji}
        </div>

        <canvas
          ref={canvasRef}
          width={280}
          height={280}
          className="genko-canvas"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        />

        {stamped && (
          <div className="hanko-seal">
            <span className="font-hanko" style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.05 }}>合格</span>
            <span style={{ fontSize: 10, fontWeight: 700 }}>LULUS</span>
          </div>
        )}
      </div>

      {feedback && (
        <div style={{ marginTop: 12, fontSize: 12.5, color: stamped ? 'var(--color-ink-bushu)' : 'var(--color-ink-hanko)', textAlign: 'center', fontWeight: 500 }}>
          {feedback}
        </div>
      )}

      {/* Action Row */}
      <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
        <button type="button" className="btn btn-subtle" onClick={handleUndo} disabled={strokes.length === 0}>
          ↶ Undo
        </button>
        <button type="button" className="btn btn-subtle" onClick={handleClear}>
          Bersihkan
        </button>
        {!stamped ? (
          <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={handleValidate}>
            Stempel Hanko ✓
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            style={{ flex: 1 }}
            onClick={() => {
              if (stage < 3) onChangeStage(stage + 1);
              else handleClear();
            }}
          >
            {stage < 3 ? `Lanjut Tahap ${stage + 1} →` : 'Latih Ulang ↻'}
          </button>
        )}
      </div>
    </div>
  );
}
