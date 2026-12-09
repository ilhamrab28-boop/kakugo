import React, { useEffect, useMemo, useState } from 'react';
import { Award, PartyPopper, Sparkles, Target } from 'lucide-react';

const TOAST_ICONS = { xp: Sparkles, level: PartyPopper, goal: Target, badge: Award };

const COLORS = ['#D94E34', '#F2B33D', '#2E6F40', '#2B4C7E', '#7B4B94', '#F48FB1'];

/** Ledakan confetti CSS ringan; dipicu setiap kali burstKey berubah. */
export function Confetti({ burstKey }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!burstKey) return undefined;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 1900);
    return () => clearTimeout(t);
  }, [burstKey]);

  const pieces = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.35,
        dur: 1.1 + Math.random() * 0.8,
        rot: Math.random() * 360,
        drift: (Math.random() - 0.5) * 160,
        color: COLORS[i % COLORS.length],
        shape: i % 3
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [burstKey]
  );

  if (!visible) return null;
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className={`confetti-piece shape-${p.shape}`}
          style={{
            left: `${p.left}%`,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            '--rot': `${p.rot}deg`,
            '--drift': `${p.drift}px`
          }}
        />
      ))}
    </div>
  );
}

export function Toasts({ items }) {
  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} className={`toast toast-${t.tone === 'goal' ? 'level' : t.tone}`}>
          {React.createElement(TOAST_ICONS[t.tone] || Sparkles, { size: 15 })}
          {t.text}
        </div>
      ))}
    </div>
  );
}

export function ProgressRing({ value = 0, size = 80, stroke = 8, color = 'var(--color-accent-hanko)', track = 'var(--color-bg-subtle)' }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value || 0));
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - v)}
        style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(.2,.8,.2,1)' }}
      />
    </svg>
  );
}
