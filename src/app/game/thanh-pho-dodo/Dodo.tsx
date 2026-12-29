import { memo, useEffect, useState } from 'react';
import { getImageProps } from 'next/image';
import s from './Dodo.module.css';

// Painted portraits share one sheet. View boxes use its original 1536 × 1024 coordinates.
const { props: atlas } = getImageProps({
  src: '/game/dodo-guide-v2.png', alt: '', width: 480, height: 320,
});
const frames = {
  guide: '70 0 764 764',
  happy: '812 29 358 358',
  curious: '1157 37 362 362',
};

// Rows of public/game/anim/dodo.webp, drawn by tools/dodo-animation/dodo.py. Seconds are per loop.
const rows = {
  idle: [0, 2.6], hello: [1, 1.5], happy: [2, 1.1], think: [3, 2.8],
  talk: [4, 1.6], read: [5, 3.2], walk: [6, 0.9], sleep: [7, 3.6],
} as const;
type DodoMove = keyof typeof rows;

type DodoMood = 'calm' | 'near' | 'ready';
const routines: Record<DodoMood, readonly DodoMove[]> = {
  calm: ['idle', 'idle', 'hello', 'idle', 'read', 'read', 'idle', 'think'],
  near: ['hello', 'talk', 'talk', 'idle', 'idle'],
  ready: ['happy', 'happy', 'idle', 'hello', 'idle'],
};

function DodoSprite({ move, winter = false, onLoop }: {
  move: DodoMove; winter?: boolean; onLoop?: () => void;
}) {
  const [row, seconds] = rows[move];
  return <i className={s.sprite} data-move={move} onAnimationIteration={onLoop} style={{
    backgroundImage: `url('/game/anim/dodo${winter ? '-winter' : ''}.webp')`,
    backgroundPositionY: row * 100 / 7 + '%',
    animationDuration: seconds + 's',
  }} />;
}

/** Plays one move per loop. With reduced motion no loop ever ends, so Dodo keeps still. */
function StreetDodo({ winter, mood }: { winter: boolean; mood: DodoMood }) {
  const [step, setStep] = useState(0);
  useEffect(() => setStep(0), [mood]);
  const routine = routines[mood];
  return (
    <span className={s.street} aria-hidden="true" data-pose="map" data-winter={winter}>
      {/* A new key restarts the strip at its first frame. */}
      <DodoSprite key={mood + step} move={routine[step % routine.length]} winter={winter}
        onLoop={() => setStep(n => (n + 1) % routine.length)} />
    </span>
  );
}

type DodoProps = { winter?: boolean; pose?: 'map' | keyof typeof frames; mood?: DodoMood };

export const Dodo = memo(function Dodo({ winter = false, pose = 'map', mood = 'calm' }: DodoProps) {
  if (pose === 'map') return <StreetDodo winter={winter} mood={mood} />;
  return (
    <svg className={s.owl} aria-hidden="true" viewBox={frames[pose]} data-pose={pose} data-winter={winter}>
      <image href={atlas.src} width="1536" height="1024" preserveAspectRatio="none" />
    </svg>
  );
});
