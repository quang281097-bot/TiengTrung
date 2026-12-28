'use client';

import { useEffect, useRef } from 'react';
import s from './TetFestive.module.css';

type Petal = {
  x: number;
  y: number;
  depth: number;
  phase: number;
  spin: number;
  spinSpeed: number;
  kind: 'peach' | 'apricot' | 'petal-pink' | 'petal-gold' | 'sparkle';
};

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
};

const FIREWORK_PALETTES = [
  ['#ff5252', '#ffd54f', '#fff3c4'],
  ['#ff8a65', '#ffca28', '#ffecb3'],
  ['#ff6b9d', '#ffd166', '#fff5f7'],
  ['#ffd54f', '#ffe082', '#ff7043'],
];

function drawFivePetalFlower(
  ctx: CanvasRenderingContext2D,
  r: number,
  petalColor: string,
  innerColor: string,
  stamenColor: string,
) {
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5;
    ctx.save();
    ctx.rotate(a);
    ctx.fillStyle = petalColor;
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.62, r * 0.42, r * 0.58, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = innerColor;
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.42, r * 0.2, r * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = stamenColor;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
  ctx.fill();
}

function drawLoosePetal(ctx: CanvasRenderingContext2D, r: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.bezierCurveTo(r * 0.85, -r * 0.5, r * 0.75, r * 0.65, 0, r);
  ctx.bezierCurveTo(-r * 0.75, r * 0.65, -r * 0.85, -r * 0.5, 0, -r);
  ctx.fill();
}

const LANTERNS = [
  { side: 'left' as const, offset: '3.5%', drop: 14, char: '福', delay: '0s', size: 1 },
  { side: 'left' as const, offset: '10.5%', drop: 24, char: '春', delay: '-1.3s', size: 0.86 },
  { side: 'right' as const, offset: '10.5%', drop: 24, char: '吉', delay: '-0.8s', size: 0.86 },
  { side: 'right' as const, offset: '3.5%', drop: 14, char: '福', delay: '-2.1s', size: 1 },
];

export function TetFestive({ paused = false }: { paused?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    const context = node.getContext('2d');
    if (!context) return;
    const ctx = context;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const petals: Petal[] = Array.from({ length: 84 }, (_, i) => {
      const mod = i % 10;
      const kind: Petal['kind'] =
        mod < 2
          ? 'peach'
          : mod < 4
            ? 'apricot'
            : mod < 7
              ? 'petal-pink'
              : mod < 9
                ? 'petal-gold'
                : 'sparkle';
      return {
        x: Math.random(),
        y: Math.random(),
        depth: 0.25 + Math.random() * 0.75,
        phase: Math.random() * Math.PI * 2,
        spin: Math.random() * Math.PI * 2,
        spinSpeed: (Math.random() > 0.5 ? 1 : -1) * (0.9 + Math.random() * 1.4),
        kind,
      };
    });

    const sparks: Spark[] = [];
    let nextBurst = 0.8;
    let frame = 0;
    let elapsed = 0;
    let last = 0;

    function spawnFirework(w: number, h: number) {
      const cx = w * (0.14 + Math.random() * 0.72);
      const cy = h * (0.1 + Math.random() * 0.24);
      const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
      const count = 26 + Math.floor(Math.random() * 14);
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.18;
        const speed = 42 + Math.random() * 78;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 1.05 + Math.random() * 0.55,
          color: palette[i % palette.length],
          size: 1.4 + Math.random() * 1.7,
        });
      }
    }

    function draw(now: number) {
      const dt = last ? Math.min(now - last, 50) / 1000 : 0;
      elapsed += dt;
      last = now;

      const w = node!.clientWidth;
      const h = node!.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // Gentle occasional Lunar New Year fireworks in upper sky
      if (!reduced.matches && dt > 0 && elapsed >= nextBurst) {
        spawnFirework(w, h);
        nextBurst = elapsed + 2.4 + Math.random() * 2.8;
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.life += dt;
        if (sp.life >= sp.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        sp.vx *= 0.982;
        sp.vy = sp.vy * 0.982 + 28 * dt;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        const t = 1 - sp.life / sp.maxLife;
        ctx.save();
        ctx.globalAlpha = t * t * 0.85;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * (0.45 + t * 0.7), 0, Math.PI * 2);
        ctx.fill();
        // Soft spark trail
        ctx.strokeStyle = sp.color;
        ctx.lineWidth = Math.max(0.8, sp.size * 0.55);
        ctx.beginPath();
        ctx.moveTo(sp.x, sp.y);
        ctx.lineTo(sp.x - sp.vx * 0.045, sp.y - sp.vy * 0.045);
        ctx.stroke();
        ctx.restore();
      }

      // Drifting peach blossoms (hoa đào), apricot blossoms (hoa mai), petals & gold dust
      const count = Math.min(petals.length, Math.max(28, Math.ceil((w * h) / 16500)));
      for (let i = 0; i < count; i++) {
        const p = petals[i];
        const fallSpeed = 20 + p.depth * 42;
        const driftX = 14 + p.depth * 18;
        const x = ((p.x * (w + 100) + driftX * elapsed * 0.75) % (w + 100)) - 50 +
          Math.sin(elapsed * 0.95 + p.phase) * (16 + p.depth * 12);
        const y = ((p.y * (h + 40) + fallSpeed * elapsed) % (h + 40)) - 20;

        ctx.save();
        ctx.translate(x, y);

        if (p.kind === 'sparkle') {
          const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(elapsed * 2.6 + p.phase));
          ctx.globalAlpha = twinkle * 0.72;
          ctx.fillStyle = '#ffe082';
          const r = 1.3 + p.depth * 1.4;
          ctx.beginPath();
          ctx.moveTo(0, -r * 1.7);
          ctx.lineTo(r * 0.5, -r * 0.5);
          ctx.lineTo(r * 1.7, 0);
          ctx.lineTo(r * 0.5, r * 0.5);
          ctx.lineTo(0, r * 1.7);
          ctx.lineTo(-r * 0.5, r * 0.5);
          ctx.lineTo(-r * 1.7, 0);
          ctx.lineTo(-r * 0.5, -r * 0.5);
          ctx.closePath();
          ctx.fill();
        } else {
          const rot = p.spin + elapsed * p.spinSpeed;
          const tumble = 0.45 + 0.55 * Math.abs(Math.cos(elapsed * 1.3 + p.phase));
          ctx.rotate(rot);
          ctx.scale(tumble, 1);
          ctx.globalAlpha = 0.62 + p.depth * 0.34;
          const r = 3.2 + p.depth * 4.4;
          if (p.kind === 'peach') {
            drawFivePetalFlower(ctx, r, '#ff9eb8', '#ffd6e2', '#ffe066');
          } else if (p.kind === 'apricot') {
            drawFivePetalFlower(ctx, r, '#ffd54f', '#fff3b0', '#e65100');
          } else if (p.kind === 'petal-pink') {
            drawLoosePetal(ctx, r * 0.85, '#ff8fb1');
          } else {
            drawLoosePetal(ctx, r * 0.85, '#ffca28');
          }
        }
        ctx.restore();
      }

      if (!document.hidden && !paused && !reduced.matches) {
        frame = requestAnimationFrame(draw);
      }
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

  return (
    <div className={s.layer} aria-hidden="true">
      <div className={s.warmGlow} />
      <canvas ref={canvas} className={s.canvas} />
      <div className={s.garland}>
        {LANTERNS.map((l, idx) => (
          <div
            key={idx}
            className={s.lanternWrap}
            style={{
              [l.side]: l.offset,
              paddingTop: l.drop,
              animationDelay: l.delay,
              transform: `scale(${l.size})`,
            }}
          >
            <i className={s.cord} />
            <div className={s.lantern}>
              <span className={s.capTop} />
              <span className={s.body} lang="zh-CN">
                {l.char}
              </span>
              <span className={s.capBottom} />
              <span className={s.tassel} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
