import type { ReactNode } from 'react';
import type { Article, Picture, Word } from '../types.ts';
import { FIGURES } from '../data/pictures.ts';

// The three figures, drawn with SVG (a picture made of shapes, it is sharp on every screen).
// Each figure has the colour of its article: blue lion, red ballerina, green airplane.

const SKIN = '#c98d68';
const TIGHTS = '#f4c9c4';
const HAIR = '#3b2418';
const FUR = '#f8cb6b';
const DARK_FUR = '#8a5a1c';
const DARK_GREEN = '#005c38';
const BLACK = '#14191f';

// 14 circles around the head are the lion's hair.
const MANE = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  return { x: Math.round(120 + Math.cos(angle) * 55), y: Math.round(108 + Math.sin(angle) * 55) };
});

// The lion has two parts. Why: things in his mouth go between his face and his nose.
const lionBack = (
  <>
    {MANE.map(({ x, y }, i) => (
      <circle key={i} cx={x} cy={y} r="19" fill={i % 2 ? '#2d86b8' : 'var(--der)'} />
    ))}
    <circle cx="120" cy="108" r="54" fill="var(--der)" />
    <circle cx="86" cy="76" r="12" fill="#f3b94d" />
    <circle cx="154" cy="76" r="12" fill="#f3b94d" />
    <circle cx="86" cy="76" r="6" fill="#b9772a" />
    <circle cx="154" cy="76" r="6" fill="#b9772a" />
    <ellipse cx="120" cy="110" rx="43" ry="42" fill={FUR} />
    <circle cx="103" cy="99" r="6" fill={BLACK} />
    <circle cx="137" cy="99" r="6" fill={BLACK} />
    <circle cx="105" cy="97" r="2" fill="#fff" />
    <circle cx="139" cy="97" r="2" fill="#fff" />
    <path d="M94 88 q9 -7 17 -2 M129 86 q8 -5 17 2" stroke={DARK_FUR} strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M102 124 q18 34 36 0 z" fill="#7a1f1f" />
  </>
);

const lionFront = (
  <>
    <ellipse cx="109" cy="119" rx="14" ry="10" fill="#fff0cc" />
    <ellipse cx="131" cy="119" rx="14" ry="10" fill="#fff0cc" />
    <path d="M111 108 h18 l-9 10 z" fill={BLACK} />
    <path
      d="M96 118 l-22 -5 M96 122 l-22 3 M144 118 l22 -5 M144 122 l22 3"
      stroke={DARK_FUR}
      strokeWidth="2"
      strokeLinecap="round"
    />
  </>
);

const lion = (
  <>
    {lionBack}
    {lionFront}
  </>
);

const ballerina = (
  <>
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M114 128 L112 184" stroke={TIGHTS} strokeWidth="9" />
      <path d="M126 128 L148 152 L122 166" stroke={TIGHTS} strokeWidth="9" />
      <path d="M112 180 l0 14" stroke="var(--die)" strokeWidth="10" />
      <path d="M126 164 l-9 4" stroke="var(--die)" strokeWidth="10" />
      <path d="M108 88 C78 78 76 44 108 30" stroke={SKIN} strokeWidth="7" />
      <path d="M132 88 C162 78 164 44 132 30" stroke={SKIN} strokeWidth="7" />
    </g>
    <path d="M116 72 h8 v16 h-8 z" fill={SKIN} />
    <path d="M106 86 q14 7 28 0 l-4 34 h-20 z" fill="var(--die)" />
    <ellipse cx="120" cy="124" rx="56" ry="14" fill="var(--die)" />
    <ellipse cx="120" cy="119" rx="47" ry="11" fill="#e8505a" />
    <ellipse cx="120" cy="115" rx="35" ry="8" fill="#f79aa0" />
    <circle cx="120" cy="41" r="8" fill={HAIR} />
    <circle cx="120" cy="60" r="17" fill={SKIN} />
    <path d="M103 60 a17 17 0 0 1 34 0 q-17 -12 -34 0 z" fill={HAIR} />
    <g fill="none" strokeLinecap="round">
      <path d="M110 62 q3 3 6 0 M124 62 q3 3 6 0" stroke={BLACK} strokeWidth="2" />
      <path d="M115 69 q5 4 10 0" stroke="#7a1f1f" strokeWidth="2.4" />
    </g>
  </>
);

const airplane = (
  <>
    <path d="M52 92 L30 48 h26 L86 88 z" fill={DARK_GREEN} />
    <path
      d="M36 98 C36 82 60 78 92 78 H168 C196 78 214 92 214 104 C214 117 196 124 168 124 H88 C58 124 36 116 36 98 z"
      fill="var(--das)"
    />
    <path d="M42 108 C52 120 70 124 88 124 H168 C192 124 209 118 213 108 z" fill="#7cc9a4" />
    <path d="M112 106 L88 154 h24 L154 106 z" fill={DARK_GREEN} />
    {[86, 106, 126, 146].map((x) => (
      <circle key={x} cx={x} cy="95" r="5.5" fill="#d9f1fb" />
    ))}
    <circle cx="181" cy="95" r="9" fill="#fff" />
    <circle cx="184" cy="96" r="4.5" fill={BLACK} />
    <path d="M188 111 q8 4 15 -3" stroke={BLACK} strokeWidth="3" fill="none" strokeLinecap="round" />
  </>
);

function Drawing({ label, viewBox, children }: { label: string; viewBox: string; children: ReactNode }) {
  return (
    <svg className="drawing" viewBox={viewBox} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

// Only the figure, for example the lion on the "der" button.
export function Figure({ article }: { article: Article }) {
  return (
    <Drawing label={FIGURES[article]} viewBox={article === 'die' ? '20 12 200 188' : '24 24 196 168'}>
      {{ der: lion, die: ballerina, das: airplane }[article]}
    </Drawing>
  );
}

interface Layout {
  // Middle point and size of the thing.
  x: number;
  y: number;
  size: number;
  // Move or shrink the figure, so there is room for the thing.
  move?: string;
}

const LAYOUTS: Record<Article, Partial<Record<Picture['place'], Layout>>> = {
  der: {
    mouth: { x: 120, y: 149, size: 62 },
    head: { x: 120, y: 34, size: 62, move: 'translate(0 16)' },
    beside: { x: 192, y: 146, size: 74, move: 'translate(-36 0)' },
  },
  die: {
    hands: { x: 120, y: 27, size: 44, move: 'translate(14 22) scale(.88)' },
    beside: { x: 184, y: 134, size: 82, move: 'translate(-40 0)' },
    under: { x: 120, y: 156, size: 84, move: 'translate(36 -8) scale(.7)' },
  },
  das: {
    under: { x: 120, y: 146, size: 88, move: 'translate(22 -22) scale(.82)' },
    on: { x: 120, y: 140, size: 96, move: 'translate(22 4) scale(.82)' },
    nose: { x: 200, y: 112, size: 70, move: 'translate(-30 8) scale(.92)' },
    face: { x: 170, y: 104, size: 66, move: 'translate(-12 10)' },
    top: { x: 122, y: 56, size: 66, move: 'translate(0 26)' },
  },
};

// The figure together with the thing, for example the lion with cheese in his hair.
export function Scene({ word }: { word: Word }) {
  const { emoji, place } = word.picture!;
  const { x, y, size, move } = LAYOUTS[word.article][place]!;
  const thing = (
    <text x={x} y={y} fontSize={size} textAnchor="middle" dominantBaseline="central">
      {emoji}
    </text>
  );
  // What is behind the thing, and what is in front of it?
  const layers: Record<Article, { behind?: ReactNode; front?: ReactNode }> = {
    der: place === 'mouth' ? { behind: lionBack, front: lionFront } : { behind: lion },
    die: { front: ballerina },
    das: place === 'under' || place === 'on' ? { front: airplane } : { behind: airplane },
  };
  const { behind, front } = layers[word.article];
  return (
    <Drawing label={`${FIGURES[word.article]} and ${word.meaning}`} viewBox="0 0 240 200">
      {behind && <g transform={move}>{behind}</g>}
      {thing}
      {front && <g transform={move}>{front}</g>}
    </Drawing>
  );
}
