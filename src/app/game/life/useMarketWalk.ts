import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { approach, distance, routeTo, steer, type Point } from './marketMotion';

export const directions = [
  { key: 'ArrowUp', label: 'Lên', x: 0, y: -1 },
  { key: 'ArrowDown', label: 'Xuống', x: 0, y: 1 },
  { key: 'ArrowLeft', label: 'Trái', x: -1, y: 0 },
  { key: 'ArrowRight', label: 'Phải', x: 1, y: 0 },
];
const bindings = new Map(
  directions.flatMap((dir, i) =>
    [dir.key, ['w', 's', 'a', 'd'][i]].map((key) => [key.toLowerCase(), dir] as const),
  ),
);
const neutral = { x: 0, y: 0 };

export function useMarketWalk(initial: Point, paused: boolean, busy: boolean) {
  const [pose, setPose] = useState({
    position: initial,
    left: false,
    row: 0,
    frame: 1,
    moved: false,
    stick: neutral,
  });
  const input = useRef({
    pose,
    keys: new Set<string>(),
    pointer: -1,
    stick: neutral,
    path: [] as Point[],
    arrive: undefined as (() => void) | undefined,
    wake: (_immediate = false) => {},
  });

  useEffect(() => {
    const control = input.current;
    let raf = 0;
    let last = 0;
    let stride = 0;
    function tick(time: number) {
      raf = 0;
      const dt = Math.min(0.125, Math.max(0, time - last) / 1000);
      last = Math.max(last, time);
      let { x, y } = control.stick;
      if (control.pointer === -1) {
        for (const key of control.keys) {
          const dir = bindings.get(key)!;
          x += dir.x;
          y += dir.y;
        }
      }
      const scale = Math.max(1, Math.hypot(x, y));
      const stick = { x: x / scale, y: y / scale };
      const goal = control.path[0];
      const from = current.position;
      const position = goal ? approach(from, goal, dt) : steer(from, stick, dt);
      if (goal && position === goal) control.path.shift();
      if (goal && !control.path.length && control.arrive) {
        const arrive = control.arrive;
        control.arrive = undefined;
        arrive();
      }
      const delta = distance(from, position);
      const dx = position.x - from.x;
      const dy = position.y - from.y;
      const walking = delta > 0.00001;
      stride = walking ? stride + delta : 0;
      const frame = walking ? Math.floor(stride / 5) % 4 : 1;
      if (walking || current.frame !== frame || stick.x !== current.stick.x || stick.y !== current.stick.y) {
        current = {
          position,
          stick,
          frame,
          moved: current.moved || walking,
          left: dx ? dx < 0 : current.left,
          row: !walking ? current.row : Math.abs(dx) * 1.6 > Math.abs(dy) ? 1 : dy > 0 ? 2 : 0,
        };
        control.pose = current;
        setPose(current);
      }
      if (x || y || control.path.length || walking) raf = requestAnimationFrame(tick);
    }
    function wake(immediate = false) {
      if (immediate) {
        // Process a tap even when pointerup or keyup arrives before the next frame.
        cancelAnimationFrame(raf);
        const now = performance.now();
        last = now - 45;
        tick(now);
        return;
      }
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
    function down(e: KeyboardEvent) {
      const key = e.key.toLowerCase();
      if (
        !bindings.has(key) ||
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        (e.target as HTMLElement)?.closest('select,input,textarea,[contenteditable=true]')
      )
        return;
      e.preventDefault();
      if (e.repeat || control.keys.has(key)) return;
      control.path = [];
      control.arrive = undefined;
      control.keys.add(key);
      wake(true);
    }
    function up(e: KeyboardEvent) {
      control.keys.delete(e.key.toLowerCase());
    }
    function stop() {
      control.keys.clear();
      control.pointer = -1;
      control.stick = neutral;
      control.path = [];
      control.arrive = undefined;
      cancelAnimationFrame(raf);
      raf = 0;
      if (current.frame !== 1 || current.stick.x || current.stick.y) {
        current = { ...current, frame: 1, stick: neutral };
        control.pose = current;
        setPose(current);
      }
    }
    // A submitted sign may still be walking to its destination during feedback.
    const pending = control.path;
    const arrive = control.arrive;
    let current = control.pose;
    control.wake = wake;
    stop();
    if (!paused) {
      control.path = pending;
      if (!busy) control.arrive = arrive;
      if (pending.length) wake();
      if (!busy) {
        window.addEventListener('keydown', down);
        window.addEventListener('keyup', up);
      }
    }
    window.addEventListener('blur', stop);
    document.addEventListener('visibilitychange', stop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', stop);
      document.removeEventListener('visibilitychange', stop);
    };
  }, [paused, busy]);

  function goTo(point: Point, arrive?: () => void) {
    if (paused || busy) return;
    const control = input.current;
    control.keys.clear();
    control.pointer = -1;
    control.stick = neutral;
    control.path = routeTo(control.pose.position, point);
    control.arrive = arrive;
    control.wake();
  }

  function push(e: PointerEvent<HTMLDivElement>) {
    const control = input.current;
    if (e.pointerId !== control.pointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const length = Math.hypot(x, y);
    const strength = Math.min(1, Math.max(0, (length - 0.075) / 0.21));
    const sx = Math.abs(x) < length * 0.15 ? 0 : x;
    const sy = Math.abs(y) < length * 0.15 ? 0 : y;
    const mag = Math.hypot(sx, sy);
    control.stick = mag ? { x: (sx / mag) * strength, y: (sy / mag) * strength } : neutral;
    control.wake(e.type === 'pointerdown');
  }
  function press(e: PointerEvent<HTMLDivElement>) {
    if (paused || busy || e.button !== 0 || !e.isPrimary) return;
    e.preventDefault();
    const control = input.current;
    control.path = [];
    control.arrive = undefined;
    control.keys.clear();
    control.pointer = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
    push(e);
  }
  function release(e: PointerEvent<HTMLDivElement>) {
    const control = input.current;
    if (e.pointerId !== control.pointer) return;
    control.pointer = -1;
    control.stick = neutral;
    control.wake();
  }
  function nudge(direction: Point) {
    goTo(steer(pose.position, direction, 0.12));
  }
  return {
    ...pose,
    goTo,
    nudge,
    pad: {
      onPointerDown: press,
      onPointerMove: push,
      onPointerUp: release,
      onPointerCancel: release,
      onLostPointerCapture: release,
    },
  };
}
