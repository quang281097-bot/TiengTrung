import { type ReactNode, useId } from 'react';
import type { Phrase } from '../story';
import { rooms } from './home';
import { level, word, type Game } from './model';
import css from './Stations.module.css';

export function DentalItem({ paste }: { paste?: boolean }) {
  return (
    <svg viewBox="0 0 44 76" stroke="#593e32" strokeWidth="2.3" strokeLinejoin="round" fill="#fffdf3">
      {paste ? (
        <>
          <path d="M6 4h32l-4 50-5 8H15l-5-8Z" />
          <path d="M7 12h30l-2 28-25 9z" fill="#70d1ca" />
          <path d="M17 22q5 2 10 0 6 2 1 13l-3 4-3-8-4 8q-10-15-1-17Z" strokeWidth="1.4" />
          <rect x="13" y="61" width="18" height="11" fill="#ef785e" rx="2" />
          <path d="M7 8h30M17 65v4m5-4v4m5-4v4" strokeWidth="1.4" />
        </>
      ) : (
        <>
          <path d="M14 6q5-4 8 1v21l6 27v13q-6 9-12 0l-1-28-2-11Z" fill="#46c1b6" />
          <path d="M22 7h11v20H22Z" />
          <path d="M24 12h9m-9 5h9m-9 5h9" stroke="#559cca" />
          <path d="M20 44l2 18" stroke="#fff" strokeLinecap="round" strokeWidth="4" />
        </>
      )}
    </svg>
  );
}

function bottle(color: string, label: string, pump: boolean) {
  return (
    <svg viewBox="0 0 54 88" stroke="#67452d" strokeWidth="2.5" strokeLinejoin="round">
      {pump ? (
        <path d="M14 5h20v5h-5v9h-6v-9h-9Z" fill="#edbd6d" />
      ) : (
        <rect x="17" y="7" width="20" height="13" rx="5" fill="#ffefd0" />
      )}
      <path d="M17 17h20v7q11 5 11 16v34q0 9-9 9H15q-9 0-9-9V40q0-11 11-16Z" fill={color} />
      <path
        d="M13 41v-4q1-5 6-6"
        stroke="white"
        opacity=".8"
        fill="none"
        strokeLinecap="round"
        strokeWidth="4"
      />
      <rect x="10" y="44" width="34" height="27" rx="9" fill="#fff6db" strokeWidth="1.5" />
      <text x="27" y="64" textAnchor="middle" fontWeight="bold" fontSize="19" stroke="none" fill="#644328">
        {label}
      </text>
    </svg>
  );
}

// Coordinates refer to the same 600 × 400 room as the furniture below.
const fixtures: Record<string, [number, number, number, number, ReactNode]> = {
  牙刷: [298, 154, 46, 79, <DentalItem key="brush" />],
  牙膏: [468, 154, 46, 79, <DentalItem paste key="paste" />],
  沐浴露: [94, 40, 54, 88, bottle('#f2a65f', '浴', true)],
  洗发水: [157, 40, 54, 88, bottle('#6cc29c', '洗', true)],
  护发素: [221, 40, 54, 88, bottle('#df9eb2', '护', false)],
  镜子: [
    348,
    10,
    120,
    143,
    <svg key="mirror" viewBox="0 0 120 143">
      <ellipse cx="60" cy="71" rx="56" ry="66" fill="#df9859" stroke="#86502b" strokeWidth="5" />
      <ellipse cx="60" cy="71" rx="48" ry="58" fill="#9ed5df" stroke="#ad673c" strokeWidth="3" />
      <path d="m23 82 58-58m-50 74 62-62" stroke="white" opacity=".67" strokeWidth="9" />
    </svg>,
  ],
  毛巾: [
    520,
    113,
    73,
    111,
    <svg key="towel" viewBox="0 0 73 111" stroke="#78502d" strokeWidth="3">
      <rect x="2" y="7" width="69" height="8" rx="4" fill="#e59242" />
      <path d="M13 5h47l-1 98H12Z" fill="#ffdb81" />
      <path d="M14 82h44M14 91h44" stroke="#de8159" strokeWidth="5" />
      <path d="M22 10v65m25-65v65" stroke="#ffefa7" strokeWidth="6" />
    </svg>,
  ],
  浴球: [
    14,
    144,
    67,
    75,
    <svg key="puff" viewBox="0 0 67 75" stroke="#a15a51" strokeWidth="2.5">
      <path d="M31 26Q20 3 34 3t2 23" fill="none" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse
          key={a}
          transform={'rotate(' + a + ' 33 46)'}
          cx="33"
          cy="34"
          rx="14"
          ry="16"
          fill="#ffa59d"
        />
      ))}
      <path d="M24 39q15-18 23 1t-17 18q-12-5 1-15t7 6" fill="#ffd4b4" />
    </svg>,
  ],
  花洒: [
    8,
    12,
    78,
    117,
    <svg key="shower" viewBox="0 0 78 117" fill="#f2c678" stroke="#7b5132" strokeWidth="3">
      <path d="M9 112V32Q9 6 31 6t22 26h-7q0-19-15-19T16 32v80Z" />
      <path d="M28 48q21-37 43 0Z" />
      <rect x="25" y="46" width="49" height="7" rx="3" />
      <path d="m34 61-6 15m20-15v20m13-20 7 15" stroke="#4e99b0" strokeDasharray="6 3" />
    </svg>,
  ],
  浴缸: [
    6,
    222,
    212,
    114,
    <svg key="tub" viewBox="0 0 212 114" stroke="#835738" strokeWidth="3" fill="#fff9e8">
      <path d="M39 88v18h13l5-16m99 0 6 16h13V88" fill="#c68b46" />
      <path d="M10 25q8 65 38 68h118q25 0 36-68Z" fill="#ffe8c4" />
      <ellipse cx="106" cy="26" rx="103" ry="21" />
      <ellipse cx="106" cy="25" rx="90" ry="13" fill="#a0ddd7" />
      <path d="M42 29q-9-9 3-14 3-17 18-9 11 0 13 15 12 1 9 9" stroke="#bbddd5" />
      <path d="M31 53q8 23 27 25h43" fill="none" stroke="white" strokeWidth="6" />
    </svg>,
  ],
  洗手池: [
    347,
    159,
    118,
    107,
    <svg key="sink" viewBox="0 0 118 107" stroke="#795237" strokeWidth="3" fill="#fff9eb">
      <path d="M5 64q5 38 29 38h50q24 0 29-38Z" fill="#ffe7bd" />
      <ellipse cx="59" cy="64" rx="54" ry="14" />
      <ellipse cx="59" cy="65" rx="39" ry="7" fill="#92c7ce" />
      <path d="M53 54V24q0-17 16-17t16 22h-9q0-13-7-13t-7 9v29Z" fill="#efb963" />
      <path d="M32 53V41h-6m54 12V41h8" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>,
  ],
};

export function Bathroom({
  g,
  explore,
  onTap,
  success,
  busy,
}: {
  g: Game;
  explore?: boolean;
  onTap?: (p: Phrase) => void;
  success?: boolean;
  busy?: boolean;
}) {
  const id = useId();
  const s = g.queue[0];
  const choosing = explore || s?.id.startsWith('find');
  const hint = g.attempt.hint || g.attempt.misses >= 2;
  return (
    <div className={css.bath}>
      <svg viewBox="0 0 600 400" aria-hidden="true">
        <defs>
          <pattern id={id} width="45" height="45" patternUnits="userSpaceOnUse">
            <rect width="45" height="45" fill="#a9d5c8" />
            <rect x="2" y="2" width="41" height="41" rx="4" stroke="#d8f0d8" fill="#bde2cf" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="600" height="400" fill="#f8d9a1" />
        <rect width="600" height="294" fill={'url(#' + id + ')'} />
        <path
          d="M0 294h600M0 350h600M100 294 40 400m160-106-30 106m130-106v106m100-106 30 106m70-106 60 106"
          stroke="#dda870"
          fill="none"
          strokeWidth="3"
        />
        <path d="M0 0h300L0 310Zm367 0h55L100 340H45Z" fill="#fff9c6" opacity=".32" />
        <g fill="#ca8347" stroke="#945c32" strokeWidth="3">
          <rect x="89" y="124" width="198" height="11" rx="4" />
          <rect x="302" y="243" width="212" height="79" rx="5" />
          <rect x="295" y="231" width="226" height="14" rx="4" fill="#ffc374" />
          {[314, 414].map((x) => (
            <g key={x}>
              <rect x={x} y="252" width="88" height="60" rx="5" fill="#e9a85c" />
              <circle cx={x + 44} cy="264" r="5" fill="#ffde88" />
            </g>
          ))}
        </g>
        <ellipse cx="392" cy="352" rx="136" ry="29" fill="#8bbca6" stroke="#fff1c1" strokeWidth="5" />
      </svg>
      {rooms.bathroom!.map((pair) => {
        const p = word(pair);
        const [x, y, w, h, object] = fixtures[p.text];
        const enabled = choosing && !busy && (explore || s.choices.some((c) => c.text === p.text));
        const held =
          !explore &&
          ((p.text === '牙刷' &&
            (s?.id === 'find-paste' || s?.id === 'brush' || (success && s?.id === 'find'))) ||
            (p.text === '牙膏' && ((s?.id === 'find-paste' && success) || (s?.id === 'brush' && !success))));
        return (
          <button
            key={pair}
            type="button"
            className={css.fixture}
            disabled={!enabled}
            data-held={held}
            data-hint={!!enabled && !explore && hint && s.answer === p.text}
            aria-label={p.text + ' · ' + p.vi}
            title={p.vi}
            onClick={() => onTap?.(p)}
            style={{ left: x / 6 + '%', top: y / 4 + '%', width: w / 6 + '%', height: h / 4 + '%' }}
          >
            {object}
            {choosing && !busy && (explore || level(g) < 3 || hint) && <span lang="zh-CN">{p.text}</span>}
          </button>
        );
      })}
    </div>
  );
}
