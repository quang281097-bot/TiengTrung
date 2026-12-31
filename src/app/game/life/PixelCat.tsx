import { useEffect, useRef, useState } from 'react';
import { distance, type Point } from './walkMap';
import s from './PixelCat.module.css';

// Each row in muop.png contains four 40 × 40 frames. Mirror only the side view while walking.
const rows = { sit: 0, stand: 1, side: 2, front: 3, back: 4, sleep: 5, stretch: 6 };
type Pose = keyof typeof rows;
type CatState = Point & { left: boolean; pose: Pose; frame: number };

export function MuopSprite({ pose = 'sit', frame = 0, size = 40 }: {
  pose?: Pose;
  frame?: number;
  size?: number;
}) {
  return (
    <span
      aria-hidden
      className={s.sprite}
      data-pose={pose}
      style={{
        width: size,
        height: size,
        backgroundPositionX: `${frame * 100 / 3}%`,
        backgroundPositionY: `${rows[pose] * 100 / 6}%`,
      }}
    />
  );
}

function beside(target: Point, gap: number): CatState {
  const left = target.x < gap + 20;
  return { x: target.x + (left ? gap : -gap), y: target.y + 4, left, pose: 'sit', frame: 0 };
}

export function PixelCat({ target, house = false, children }: { target: Point; house?: boolean; children?: React.ReactNode }) {
  // Keep Mướp roughly a third of Tiểu Tuyết's height at each map scale.
  const size = house ? 68 : 20;
  const gap = house ? 72 : 28;
  const [cat, setCat] = useState(() => beside(target, gap));
  const current = useRef(cat);
  const goal = useRef(target);
  const raf = useRef<number | null>(null);
  const stride = useRef(0);

  // Keep one chase in progress as the player moves. Stop requesting frames when Mướp rests.
  useEffect(() => {
    goal.current = target;
    if (raf.current !== null || distance(current.current, target) <= gap + 0.5) return;
    let last = performance.now();

    function tick(now: number) {
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      const cur = current.current;
      const dest = goal.current;
      const dist = distance(cur, dest);
      if (dist > 360 || dist <= gap + 0.5) {
        current.current = dist > 360 ? beside(dest, gap) : { ...cur, pose: 'stand', frame: 0 };
        stride.current = 0;
        raf.current = null;
      } else {
        const dx = dest.x - cur.x;
        const dy = dest.y - cur.y;
        const speed = Math.min(260, Math.max(95, (dist - gap) * 4.2));
        const step = Math.min(dist - gap, speed * dt);
        const sideways = Math.abs(dx) > Math.abs(dy) * 0.9;
        stride.current += step;
        current.current = {
          x: cur.x + dx / dist * step,
          y: cur.y + dy / dist * step,
          left: sideways ? dx < 0 : cur.left,
          pose: sideways ? 'side' : dy < 0 ? 'back' : 'front',
          frame: Math.floor(stride.current / (house ? 18 : 12)) % 4,
        };
        raf.current = requestAnimationFrame(tick);
      }
      setCat(current.current);
    }
    raf.current = requestAnimationFrame(tick);
  }, [target, gap, house]);

  useEffect(() => () => {
    if (raf.current !== null) cancelAnimationFrame(raf.current);
    raf.current = null;
  }, []);

  useEffect(() => {
    const rest = {
      stand: ['sit', 1100],
      sit: ['sleep', 12500],
      sleep: ['stretch', 8500],
      stretch: ['sit', 950],
    } as const;
    if (cat.pose === 'side' || cat.pose === 'front' || cat.pose === 'back') return;
    const [pose, delay] = rest[cat.pose];
    const timer = window.setTimeout(() => {
      if (raf.current !== null) return;
      current.current = { ...current.current, pose };
      setCat(current.current);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [cat.pose]);

  const flip = cat.left && cat.pose !== 'front' && cat.pose !== 'back';
  return (
    <div
      role="img"
      aria-label="Mèo Mướp"
      className={s.companion}
      style={{
        left: cat.x,
        top: cat.y,
        transform: `translate(-50%, -90%) scaleX(${flip ? -1 : 1})`,
        zIndex: cat.y < target.y ? 2 : 5,
      }}
    >
      {children ?? <MuopSprite pose={cat.pose} frame={cat.frame} size={size} />}
    </div>
  );
}
