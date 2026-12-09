import React, { useEffect, useMemo, useRef, useState } from 'react';
import { evaluateKanjiStroke, sampleSvgPath } from '../utils/strokeValidator';
import { speakJapanese } from '../utils/learningEngine';
import { Lightbulb, Play, RotateCcw, Undo2, Volume2 } from './Icons';

export default function HandwritingCanvas({
  lesson,
  stage,
  onChangeStage,
  theme,
  onPassKanji,
  onNextKanji
}) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const activeStrokePtsRef = useRef([]);

  const [completedCount, setCompletedCount] = useState(0);
  const [scores, setScores] = useState([]);
  const [missStreak, setMissStreak] = useState(0);
  const [showHintStroke, setShowHintStroke] = useState(false);
  const [stamped, setStamped] = useState(false);
  const [feedback, setFeedback] = useState({ text: '', tone: 'neutral' });
  const [replayingIdx, setReplayingIdx] = useState(null);

  const strokePaths = lesson.strokePaths || [];
  const totalStrokes = strokePaths.length || lesson.strokes || 1;

  // Precompute start point & initial direction vector of active stroke in 109x109 viewBox coordinates
  const activeGuide = useMemo(() => {
    const d = strokePaths[completedCount];
    if (!d) return null;
    const pts280 = sampleSvgPath(d, 8);
    if (pts280.length < 2) return null;
    const scaleBack = 109 / 280;
    return {
      x1: pts280[0].x * scaleBack,
      y1: pts280[0].y * scaleBack,
      x2: pts280[Math.min(3, pts280.length - 1)].x * scaleBack,
      y2: pts280[Math.min(3, pts280.length - 1)].y * scaleBack
    };
  }, [strokePaths, completedCount]);

  // Reset state whenever Kanji or Stage changes
  useEffect(() => {
    setCompletedCount(0);
    setScores([]);
    setMissStreak(0);
    setShowHintStroke(false);
    setStamped(false);
    setReplayingIdx(null);
    setFeedback({ text: '', tone: 'neutral' });
    clearLiveCanvas();
  }, [lesson.id, stage]);

  // Stroke-by-stroke Kakijun Replay Animation timer
  useEffect(() => {
    if (replayingIdx === null) return undefined;
    if (replayingIdx >= totalStrokes) {
      const doneTimer = setTimeout(() => setReplayingIdx(null), 650);
      return () => clearTimeout(doneTimer);
    }
    const timer = setTimeout(() => {
      setReplayingIdx((prev) => (prev !== null ? prev + 1 : null));
    }, 460);
    return () => clearTimeout(timer);
  }, [replayingIdx, totalStrokes]);

  function clearLiveCanvas() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
  }

  function getPoint(e) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height)
    };
  }

  function handlePointerDown(e) {
    if (stamped || replayingIdx !== null) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getPoint(e);
    activeStrokePtsRef.current = [pt];

    const ctx = canvasRef.current.getContext('2d');
    ctx.clearRect(0, 0, 280, 280);
    ctx.strokeStyle = theme === 'sumi' ? '#F5F2EB' : '#1C1B1A';
    ctx.lineWidth = 7.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
  }

  function handlePointerMove(e) {
    if (!isDrawingRef.current) return;
    const pt = getPoint(e);
    activeStrokePtsRef.current.push(pt);
    const ctx = canvasRef.current.getContext('2d');
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  }

  function handlePointerUp() {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    const rawPts = activeStrokePtsRef.current;
    activeStrokePtsRef.current = [];
    clearLiveCanvas();

    if (rawPts.length < 2) return;

    const expectedPath = strokePaths[completedCount];
    const result = evaluateKanjiStroke(rawPts, expectedPath, completedCount);

    if (!result.valid) {
      const nextMiss = missStreak + 1;
      setMissStreak(nextMiss);
      if (nextMiss >= 2) setShowHintStroke(true);
      setFeedback({
        text: nextMiss >= 2 ? `${result.message} (Garis bantu goresan ke-${completedCount + 1} ditampilkan)` : result.message,
        tone: 'error'
      });
      return;
    }

    // Valid stroke! Advance Kakijun counter & snap to clean KanjiVG vector stroke
    const nextCount = completedCount + 1;
    const nextScores = [...scores, result.score];
    setCompletedCount(nextCount);
    setScores(nextScores);
    setMissStreak(0);
    setShowHintStroke(false);

    if (nextCount >= totalStrokes) {
      const avgScore = Math.round(nextScores.reduce((a, b) => a + b, 0) / nextScores.length);
      setStamped(true);
      const fsrsGrade = stage === 3 && avgScore >= 82 ? 4 : 3;
      onPassKanji(lesson.kanji, fsrsGrade);
      speakJapanese(lesson.vocab[0]?.hira || lesson.kanji, 0.92);
      setFeedback({
        text: `Lulus Kakijun! Seluruh ${totalStrokes} goresan tepat (Akurasi Vektor: ${avgScore}%).`,
        tone: 'success'
      });
    } else {
      setFeedback({
        text: `✓ Goresan ${nextCount}/${totalStrokes} tepat (${result.score}%) — lanjutkan goresan ke-${nextCount + 1}.`,
        tone: 'success'
      });
    }
  }

  function handleReset() {
    setCompletedCount(0);
    setScores([]);
    setMissStreak(0);
    setShowHintStroke(false);
    setStamped(false);
    setReplayingIdx(null);
    setFeedback({ text: '', tone: 'neutral' });
    clearLiveCanvas();
  }

  function handleUndo() {
    if (completedCount === 0 || stamped) return;
    setCompletedCount((c) => Math.max(0, c - 1));
    setScores((s) => s.slice(0, -1));
    setShowHintStroke(false);
    setFeedback({ text: 'Goresan terakhir dibatalkan.', tone: 'neutral' });
  }

  const avgAccuracy = scores.length > 0
    ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
    : null;

  const inkStrokeColor = theme === 'sumi' ? '#F5F2EB' : '#1C1B1A';
  const ghostStrokeColor = theme === 'sumi' ? 'rgba(245, 242, 235, 0.16)' : 'rgba(28, 27, 26, 0.14)';

  return (
    <div className="card" style={{ borderColor: 'var(--color-border-strong)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--color-ink-hanko)' }}>
            KanjiVG Vector Engine · Kakijun
          </div>
          <h3 style={{ fontSize: 16 }}>3-Stage Fading Scaffolding</h3>
        </div>
        <span className="badge" style={{ background: 'var(--color-bg-subtle)', borderColor: 'var(--color-border-subtle)' }}>
          Goresan: <strong>{completedCount}</strong> / {totalStrokes}
        </span>
      </div>

      {/* 3-Stage Tabs */}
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

      {/* Contextual Stage Prompt */}
      <div className="card-subtle" style={{ textAlign: 'center', fontSize: 12.5, marginBottom: 12 }}>
        {stage === 1 && (
          <span>
            <strong>Tahap 1 (Guided):</strong> Tarik goresan mengikuti garis merah putus-putus mulai dari titik <strong>{Math.min(completedCount + 1, totalStrokes)}</strong>.
          </span>
        )}
        {stage === 2 && (
          <span>
            <strong>Tahap 2 (Ghost Grid):</strong> Tanpa bayangan! Tulis <strong>{lesson.kanji}</strong> ({lesson.meaning}) sesuai urutan {totalStrokes} goresan.
          </span>
        )}
        {stage === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3, alignItems: 'center' }}>
            <div style={{ fontWeight: 700, color: 'var(--color-ink-hanko)', fontSize: 11.5 }}>
              SOAL BLIND RECALL DARI KOSAKATA:
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="font-jp" style={{ fontSize: 17, fontWeight: 700 }}>
                {lesson.blindPrompt.maskedWord} ({lesson.blindPrompt.hira})
              </span>
              <button
                type="button"
                className="btn btn-subtle btn-icon"
                onClick={() => speakJapanese(lesson.blindPrompt.hira)}
              >
                <Volume2 size={14} />
              </button>
            </div>
            <div style={{ fontSize: 12, color: 'var(--color-ink-secondary)' }}>
              Arti: &ldquo;{lesson.blindPrompt.mean}&rdquo; — Tulis kanji yang hilang!
            </div>
          </div>
        )}
      </div>

      {/* 4-Quadrant Genkō Yōshi + KanjiVG Vector Layer + Pointer Canvas */}
      <div className="genko-wrapper">
        {/* Background Grid + KanjiVG Vector Strokes (viewBox 0 0 109 109 scales cleanly to 280x280) */}
        <svg
          viewBox="0 0 109 109"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
        >
          {/* Genko Yoshi Crosshairs */}
          <line x1="54.5" y1="3" x2="54.5" y2="106" stroke="currentColor" strokeOpacity="0.16" strokeWidth="0.7" strokeDasharray="2.5 2.5" />
          <line x1="3" y1="54.5" x2="106" y2="54.5" stroke="currentColor" strokeOpacity="0.16" strokeWidth="0.7" strokeDasharray="2.5 2.5" />
          <line x1="5" y1="5" x2="104" y2="104" stroke="currentColor" strokeOpacity="0.06" strokeWidth="0.5" strokeDasharray="2 2.5" />
          <line x1="104" y1="5" x2="5" y2="104" stroke="currentColor" strokeOpacity="0.06" strokeWidth="0.5" strokeDasharray="2 2.5" />

          {/* Ghost Full Character (Stage 1 or during Replay) */}
          {(stage === 1 || replayingIdx !== null) &&
            strokePaths.map((d, idx) => (
              <path
                key={`ghost-${idx}`}
                d={d}
                fill="none"
                stroke={ghostStrokeColor}
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}

          {/* Replay Animation Layer */}
          {replayingIdx !== null &&
            strokePaths.slice(0, replayingIdx + 1).map((d, idx) => (
              <path
                key={`replay-${idx}`}
                d={d}
                fill="none"
                stroke={idx === replayingIdx ? '#D94E34' : inkStrokeColor}
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}

          {/* Validated Completed User Strokes (Snapped to clean KanjiVG calligraphy paths) */}
          {replayingIdx === null &&
            strokePaths.slice(0, completedCount).map((d, idx) => (
              <path
                key={`done-${idx}`}
                d={d}
                fill="none"
                stroke={inkStrokeColor}
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}

          {/* Active Next-Stroke Guide (Stage 1 always, or Stage 2/3 when Hint requested / 2 misses) */}
          {replayingIdx === null && !stamped && (stage === 1 || showHintStroke) && strokePaths[completedCount] && (
            <g>
              <path
                d={strokePaths[completedCount]}
                fill="none"
                stroke="#D94E34"
                strokeOpacity="0.65"
                strokeWidth="3.2"
                strokeDasharray="3 2.5"
                strokeLinecap="round"
              />
              {activeGuide && (
                <>
                  <circle cx={activeGuide.x1} cy={activeGuide.y1} r="3.4" fill="#D94E34" />
                  <text
                    x={Math.max(4, activeGuide.x1 - 7)}
                    y={Math.max(10, activeGuide.y1 - 4)}
                    fontSize="7"
                    fontWeight="700"
                    fill="#D94E34"
                  >
                    {completedCount + 1}
                  </text>
                </>
              )}
            </g>
          )}
        </svg>

        {/* Live Pointer Drawing Canvas */}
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

        {/* Red Japanese Hanko Pass Stamp */}
        {stamped && (
          <div className="hanko-seal">
            <span className="font-hanko" style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.05 }}>合格</span>
            <span style={{ fontSize: 10, fontWeight: 700 }}>{avgAccuracy ? `${avgAccuracy}%` : 'LULUS'}</span>
          </div>
        )}
      </div>

      {/* Live Coaching Feedback */}
      <div
        style={{
          minHeight: 22,
          marginTop: 10,
          fontSize: 12.5,
          textAlign: 'center',
          fontWeight: 500,
          color:
            feedback.tone === 'error'
              ? 'var(--color-ink-hanko)'
              : feedback.tone === 'success'
              ? 'var(--color-ink-bushu)'
              : 'var(--color-ink-secondary)'
        }}
      >
        {feedback.text || 'Goreskan tarikan sesuai urutan Kakijun menggunakan mouse, jari, atau stylus.'}
      </div>

      {/* Control Buttons */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
        <button
          type="button"
          className="btn btn-subtle btn-icon"
          onClick={() => setReplayingIdx(0)}
          disabled={replayingIdx !== null}
          title="Putar animasi urutan goresan resmi KanjiVG"
        >
          <Play size={14} /> Animasi Urutan
        </button>

        {stage > 1 && !stamped && (
          <button
            type="button"
            className="btn btn-subtle btn-icon"
            onClick={() => setShowHintStroke(true)}
          >
            <Lightbulb size={14} /> Hint Goresan
          </button>
        )}

        <button
          type="button"
          className="btn btn-subtle btn-icon"
          onClick={handleUndo}
          disabled={completedCount === 0 || stamped}
        >
          <Undo2 size={14} /> Undo
        </button>

        <button type="button" className="btn btn-subtle btn-icon" onClick={handleReset}>
          <RotateCcw size={14} /> Ulang
        </button>

        {stamped && (
          <button
            type="button"
            className="btn btn-primary btn-icon"
            style={{ marginLeft: 'auto' }}
            onClick={() => {
              if (stage < 3) onChangeStage(stage + 1);
              else if (onNextKanji) onNextKanji();
            }}
          >
            {stage < 3 ? `Tahap ${stage + 1} →` : 'Kanji Berikutnya →'}
          </button>
        )}
      </div>
    </div>
  );
}
