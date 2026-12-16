import { useEffect, useRef, useState, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import { clamp, mapSize as town, type Point } from './walkMap';
import type { useMapWalk } from './useMapWalk';
import c from './City.module.css';

// Both maps use the same image coordinates and avatar.
const at = (p: Point) => ({ left: p.x, top: p.y });
export const perc = (p: Point) => ({
  left: (p.x * 100) / town.width + '%',
  top: (p.y * 100) / town.height + '%',
});

export function WalkView({
  walk,
  house = false,
  inspecting = false,
  night,
  weather,
  paused,
  overview,
  walkTo,
  scenery,
  children,
}: {
  walk: ReturnType<typeof useMapWalk>;
  house?: boolean;
  inspecting?: boolean;
  night: boolean;
  weather?: number;
  paused: boolean;
  overview: () => void;
  walkTo: (p: Point) => void;
  scenery: ReactNode;
  children: ReactNode;
}) {
  const world = useRef<HTMLDivElement>(null);
  const { p, row, flip, walking, route, stick, pad } = walk;
  const goal = route.at(-1);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [zoom, setZoom] = useState(1);
  const scale = Math.max(
    size.w / town.width,
    size.h / (town.height + 75),
    Math.min(2.2, house ? Math.max(size.w / 1050, size.h / 770) : Math.max(size.w / 850, size.h / 680)) *
      zoom,
  );
  const cameraX = clamp(p.x * scale - size.w * 0.5, 0, Math.max(0, town.width * scale - size.w));
  // Leave enough room to see the player above the touch controls at the southern edge.
  const maxY =
    Math.max(
      town.height * scale,
      (house ? 969 : 970) * scale + Math.min(house && size.w <= 740 ? 223 : 185, size.h * 0.38),
    ) - size.h;
  const cameraY = clamp(p.y * scale - size.h * 0.62, 0, Math.max(0, maxY));

  useEffect(() => {
    const root = world.current!;
    const resize = () => setSize({ w: root.clientWidth, h: root.clientHeight });
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(root);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <main
      ref={world}
      className={c.city}
      aria-label={house ? 'Nhà của Tiểu Tuyết' : 'Thành phố DoDo'}
      data-night={night}
      data-house={house}
      data-inspecting={inspecting}
    >
      <div
        className={c.world}
        data-weather={weather}
        style={{
          width: town.width,
          height: town.height,
          transform: 'translate3d(' + -cameraX + 'px,' + -cameraY + 'px,0) scale(' + scale + ')',
        }}
        onClick={(e) => {
          if (e.target !== e.currentTarget || paused) return;
          const r = e.currentTarget.getBoundingClientRect();

          walkTo({ x: (e.clientX - r.left) / scale, y: (e.clientY - r.top) / scale });
        }}
      >
        {goal && (
          <svg className={c.track} viewBox="0 0 1536 1024" aria-hidden>
            <polyline points={[p, ...route].map((q) => q.x + ',' + q.y).join(' ')} />
            <ellipse cx={goal.x} cy={goal.y} rx="14" ry="8" />
          </svg>
        )}
        {scenery}
        <div
          role="img"
          aria-label="Tiểu Tuyết"
          className={c.hero}
          data-walking={walking}
          data-left={row === 1 && flip}
          style={at(p)}
        >
          <i style={{ backgroundPositionY: [0, 48, 98.5][row] + '%' }} />
        </div>
      </div>
      <aside
        className={c.navigator}
        data-wide={size.w > town.width * scale * 0.85}
        data-lower={house && p.y < 465}
      >
        <button
          type="button"
          className={c.mini}
          aria-label={house ? 'Mở sơ đồ nhà' : 'Mở bản đồ toàn thành phố'}
          onClick={overview}
        >
          <span style={perc(p)} />
          {goal && <i style={perc(goal)} />}
          <b>
            <Icon name="target" size={14} /> {house ? 'Sơ đồ' : 'Bản đồ'}
          </b>
        </button>
        <div className={c.zooms}>
          <button
            type="button"
            aria-label="Phóng to"
            onClick={() => setZoom((v) => Math.min(v + 0.2, 1.6))}
            disabled={zoom >= 1.59}
          >
            +
          </button>
          <button
            type="button"
            aria-label="Thu nhỏ"
            onClick={() => setZoom((v) => Math.max(v - 0.2, 0.6))}
            disabled={zoom <= 0.61}
          >
            −
          </button>
        </div>
      </aside>

      <div className={c.pad} aria-label="Cần di chuyển" {...pad}>
        <span>▲</span>
        <span>▼</span>
        <span>◀</span>
        <span>▶</span>
        <i style={{ transform: 'translate(' + stick.x * 79 + '%,' + stick.y * 79 + '%)' }} />
      </div>

      {children}
    </main>
  );
}
