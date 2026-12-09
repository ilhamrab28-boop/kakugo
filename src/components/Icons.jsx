// Sistem ikon KakuGo: Lucide (ISC) + ikon kustom bertema Jepang.
import React from 'react';
import {
  Award, BookOpen, Brush, Castle, Crown, Flame, Flower2, Gem, Languages, Mountain, Puzzle, Repeat, Sparkles, Sprout, Target, Trees, Zap
} from 'lucide-react';

export * from 'lucide-react';

function base(size, rest) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    ...rest
  };
}

/** Gerbang torii — ikon kustom untuk menu Dojo. */
export function ToriiIcon({ size = 18, ...rest }) {
  return (
    <svg {...base(size, rest)}>
      <path d="M2.5 5.5c3 .9 6.2 1.3 9.5 1.3s6.5-.4 9.5-1.3" />
      <path d="M4.5 10h15" />
      <path d="M7 7v13.5" />
      <path d="M17 7v13.5" />
      <path d="M12 7v3" />
    </svg>
  );
}

/** Kuas & tetes tinta — ikon kustom untuk latihan menulis kanji. */
export function InkBrushIcon({ size = 18, ...rest }) {
  return (
    <svg {...base(size, rest)}>
      <path d="M19.5 3.5 10 13" />
      <path d="M10 13c-2.5-.3-4.4 1.3-4.8 3.6-.3 1.7-1.2 2.9-2.7 3.4 3.6 1 7.6.3 8.9-2.6.6-1.4.2-3.3-1.4-4.4Z" />
      <path d="M17.5 14.5c0 1.4-1.1 2.5-2.5 2.5" opacity=".55" />
    </svg>
  );
}

/** Cap hanko persegi — ikon kustom untuk lencana/stempel. */
export function HankoIcon({ size = 18, ...rest }) {
  return (
    <svg {...base(size, rest)}>
      <rect x="4" y="4" width="16" height="16" rx="3.5" />
      <path d="M9 8v8M15 8v8M9 12h6" />
    </svg>
  );
}

const LEVEL_ICONS = { N5: Sprout, N4: Flower2, N3: Mountain };

export function LevelIcon({ level, size = 16, ...rest }) {
  const C = LEVEL_ICONS[level] || Sprout;
  return <C size={size} {...rest} />;
}

const ACHV_ICONS = {
  brush: Brush, sprout: Sprout, trees: Trees, flower: Flower2, castle: Castle, mountain: Mountain, crown: Crown,
  flame: Flame, sparkles: Sparkles, zap: Zap, target: Target, repeat: Repeat, puzzle: Puzzle, book: BookOpen, gem: Gem, award: Award, languages: Languages
};

export function AchvIcon({ name, size = 26, ...rest }) {
  const C = ACHV_ICONS[name] || Award;
  return <C size={size} strokeWidth={1.8} {...rest} />;
}

/** Huruf あ dalam bingkai — ikon kustom untuk Tabel Kana. */
export function KanaIcon({ size = 18, ...rest }) {
  return (
    <svg {...base(size, rest)}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <text x="12" y="16.3" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor" stroke="none" fontFamily="'Noto Sans JP', sans-serif">あ</text>
    </svg>
  );
}
