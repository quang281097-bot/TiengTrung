import { useEffect, useRef } from 'react';

// Render in screen space. Camera movement never increases the canvas size.
export function Snowfall({ paused = false }: { paused?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = canvas.current!;
    const context = node.getContext('2d');
    if (!context) return;
    const ctx = context;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const flakes = Array.from({ length: 220 }, () => ({
      x: Math.random(), y: Math.random(), depth: Math.random(), phase: Math.random() * Math.PI * 2,
    }));
    let frame = 0, elapsed = 0, last = 0;
    function draw(now: number) {
      if (last) elapsed += Math.min(now - last, 50) / 1000;
      last = now;
      const w = node.clientWidth, h = node.clientHeight;
      const count = Math.min(flakes.length, Math.ceil(w * h / 6300));
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#fff';
      for (let i = 0; i < count; i++) {
        const f = flakes[i];
        const speed = 26 + f.depth * 65;
        const x = (f.x * (w + 80) + speed * elapsed * 0.21) % (w + 80) - 40;
        const y = (f.y * (h + 12) + speed * elapsed) % (h + 12) - 6;
        ctx.globalAlpha = 0.45 + f.depth * 0.5;
        ctx.beginPath();
        ctx.arc(x + 18 * Math.sin(elapsed * 0.8 + f.phase), y, 0.85 + f.depth ** 2 * 2.15, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!document.hidden && !paused && !reduced.matches) frame = requestAnimationFrame(draw);
    }
    const refresh = () => {
      cancelAnimationFrame(frame);
      const ratio = Math.min(1.5, window.devicePixelRatio || 1);
      node.width = Math.round(node.clientWidth * ratio);
      node.height = Math.round(node.clientHeight * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      last = 0;
      draw(performance.now());
    };
    const observer = new ResizeObserver(refresh);
    observer.observe(node);
    reduced.addEventListener('change', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener('change', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [paused]);
  return <canvas aria-hidden ref={canvas} style={{
    position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none',
  }} />;
}
