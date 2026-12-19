import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { distance, mapSize, type WalkArea, type Point } from './walkMap';

const zero = { x: 0, y: 0 };
const keys: Record<string, Point> = {
  arrowup: { x: 0, y: -1 },
  arrowdown: { x: 0, y: 1 },
  arrowleft: { x: -1, y: 0 },
  arrowright: { x: 1, y: 0 },
};
const aliases: Record<string, string> = { w: 'arrowup', s: 'arrowdown', a: 'arrowleft', d: 'arrowright' };
const velocity = 172; // Map pixels per second.

export function useMapWalk(start: Point, paused: boolean, area: WalkArea, stopAtRed?: (from: Point, to: Point) => boolean) {
  const { routeTo, slide } = area;
  const [pose, setPose] = useState({
    p: start,
    row: 2,
    flip: false,
    walking: false,
    stick: zero,
    route: [] as Point[],
  });
  const input = useRef({
    pose,
    held: new Set<string>(),
    stick: zero,
    pointer: -1,
    wake: (_tap = false) => {},
  });
  const stop = useCallback(() => {
    const c = input.current;
    c.held.clear();
    c.pointer = -1;
    c.stick = zero;
    c.pose = { ...c.pose, stick: zero, walking: false, route: [] };
    setPose(c.pose);
  }, []);
  useEffect(() => {
    const c = input.current;
    if (paused) {
      stop();
      return;
    }
    let raf = 0,
      last = 0;
    function advance(now: number) {
      raf = 0;
      const goal = c.pose.route.at(-1);
      const outside = area.bounds.width > mapSize.width;
      const gapToEnd = goal && outside ? distance(c.pose.p, goal) : 0;
      // Long trips accelerate, then slow down for the last few steps.
      const pace = outside ? Math.min(3.8, 1.35 + gapToEnd / 620) : 1;
      let remaining = Math.min(0.06, Math.max(0, (now - last) / 1000)) * velocity * pace;
      last = now;
      const prev = c.pose;
      let { p, route } = prev;
      let { x, y } = c.stick;
      for (const k of c.held) {
        x += keys[k].x;
        y += keys[k].y;
      }
      const len = Math.max(1, Math.hypot(x, y));
      const stick = { x: x / len, y: y / len };
      while (remaining > 0 && (route.length || x || y)) {
        const goal = route[0];
        const gap = goal ? distance(p, goal) : Infinity;
        const step = Math.min(3, remaining, gap);
        const q = goal
          ? gap <= step
            ? goal
            : { x: p.x + ((goal.x - p.x) * step) / gap, y: p.y + ((goal.y - p.y) * step) / gap }
          : slide(p, step * stick.x, step * stick.y);
        if (goal && stopAtRed?.(p, q)) break;
        if (q === goal) route = route.slice(1);
        p = q;
        remaining -= step;
      }
      const dx = p.x - prev.p.x,
        dy = p.y - prev.p.y;
      const walking = Math.abs(dx) + Math.abs(dy) > 0.001;
      if (
        walking ||
        prev.walking ||
        prev.route !== route ||
        prev.stick.x !== stick.x ||
        prev.stick.y !== stick.y
      ) {
        c.pose = {
          p,
          route,
          walking,
          stick,
          row: !walking ? prev.row : Math.abs(dx) > Math.abs(dy) ? 1 : dy > 0 ? 2 : 0,
          flip: walking ? dx < 0 : prev.flip,
        };
        setPose(c.pose);
      }
      if (x || y || route.length || walking) raf = requestAnimationFrame(advance);
    }
    c.wake = (tap = false) => {
      if (raf && !tap) return;
      cancelAnimationFrame(raf);
      last = performance.now();
      if (tap) {
        last -= 36;
        advance(performance.now());
      } else raf = requestAnimationFrame(advance);
    };
    function key(e: KeyboardEvent) {
      // Vietnamese IMEs can report "Process" instead of the held WASD key.
      const raw = /^Key[WASD]$/.test(e.code) ? e.code.slice(3).toLowerCase() : e.key.toLowerCase();
      return aliases[raw] || raw;
    }
    function down(e: KeyboardEvent) {
      const k = key(e);
      if (
        !Object.hasOwn(keys, k) ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        (e.target as HTMLElement)?.closest('dialog,input,select,textarea,[contenteditable=true]')
      )
        return;
      e.preventDefault();
      if (e.repeat || c.held.has(k)) return;
      c.pose = { ...c.pose, route: [] };
      c.stick = zero;
      c.pointer = -1;
      c.held.add(k);
      c.wake(true);
    }
    const up = (e: KeyboardEvent) => {
      c.held.delete(key(e));
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', stop);
    document.addEventListener('visibilitychange', stop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', stop);
      document.removeEventListener('visibilitychange', stop);
    };
  }, [paused, stop, slide, area, stopAtRed]);
  const go = useCallback(
    (point: Point) => {
      const c = input.current;
      stop();
      c.pose = { ...c.pose, route: routeTo(c.pose.p, point) };
      setPose(c.pose);
      c.wake();
    },
    [stop, routeTo],
  );
  function stick(e: PointerEvent<HTMLDivElement>) {
    const c = input.current;
    if (e.pointerId !== c.pointer) return;
    const r = e.currentTarget.getBoundingClientRect();
    let x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.5;
    const size = Math.hypot(x, y);
    if (Math.abs(x) < 0.2 * size) x = 0;
    if (Math.abs(y) < 0.2 * size) y = 0;
    const speed = Math.max(0.26, Math.hypot(x, y));
    c.stick = size < 0.07 ? zero : { x: x / speed, y: y / speed };
    c.wake(e.type === 'pointerdown');
  }
  function release(e: PointerEvent<HTMLDivElement>) {
    if (input.current.pointer === e.pointerId) stop();
  }
  return {
    ...pose,
    bounds: area.bounds,
    stop,
    go,
    pad: {
      onPointerDown(e: PointerEvent<HTMLDivElement>) {
        if (!e.isPrimary || e.button !== 0 || paused) return;
        e.preventDefault();
        stop();
        input.current.pointer = e.pointerId;
        e.currentTarget.setPointerCapture(e.pointerId);
        stick(e);
      },
      onPointerMove: stick,
      onPointerUp: release,
      onPointerCancel: release,
      onLostPointerCapture: release,
    },
  };
}
