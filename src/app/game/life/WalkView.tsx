import { useReading } from '../thanh-pho-dodo/Reading';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import { homeSpriteSize } from './homeMotion';
import { PixelCat } from './PixelCat';
import { HeroSprite } from './Sprites';
import { CatLook } from '../thanh-pho-dodo/Doll';
import type { Game } from './model';
import { clamp, mapSize, type Point, type Rect, type WalkArea } from './walkMap';
import type { useMapWalk } from './useMapWalk';
import c from './City.module.css';

// House and district previews each cover a single tile. The minimap covers the world.
const at = (p: Point) => ({ left: p.x, top: p.y });
export const perc = (p: Point, town = mapSize) => ({
  left: (p.x * 100) / town.width + '%',
  top: (p.y * 100) / town.height + '%',
});

// The route is only a visual guide on the open map.
export function MapMarkers({ area, player, destination, points }: {
  area: WalkArea;
  player: Point;
  destination?: Point;
  points?: string;
}) {
  const { bounds } = area;
  return <>
    {points && <svg className={c.previewPath} viewBox={`0 0 ${bounds.width} ${bounds.height}`} aria-hidden>
      <polyline points={points} />
      <polyline points={points} />
    </svg>}
    <i className={c.you} style={perc(player, bounds)} role="img" aria-label="Vị trí của bạn" />
    {destination && <span className={c.pin} style={perc(destination, bounds)} role="img" aria-label="Điểm cần đến" />}
  </>;
}

export function WalkPad({ walk }: { walk: ReturnType<typeof useMapWalk> }) {
  const { stick, pad } = walk;
  return (
    <div className={c.pad} aria-label="Cần di chuyển" {...pad}>
      <span>▲</span>
      <span>▼</span>
      <span>◀</span>
      <span>▶</span>
      <i style={{ transform: 'translate(' + stick.x * 79 + '%,' + stick.y * 79 + '%)' }} />
    </div>
  );
}

export function WalkView({
  game,
  walk,
  waypoint,
  coat,
  cat = false,
  house = false,
  district,
  inspecting,
  night,
  weather,
  overview,
  scenery,
  backdrop,
  shortcut,
  panorama = 0,
  children,
}: {
  walk: ReturnType<typeof useMapWalk>;
  waypoint?: Point;
  coat?: boolean;
  game: Game;
  cat?: boolean;
  house?: boolean;
  district?: string;
  inspecting?: Rect;
  night: boolean;
  weather?: number;
  overview: () => void;
  scenery: ReactNode;
  backdrop?: ReactNode;
  shortcut?: ReactNode;
  panorama?: number;
  children: ReactNode;
}) {
  const {short}=useReading();
  const boutique = game.dodoSeasons?.boutique;
  const world = useRef<HTMLDivElement>(null);
  const { p, row, flip, walking, bounds: town } = walk;
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [zoom, setZoom] = useState(1);
  // At a station face the item, regardless of the last turn on the way there.
  const dx = inspecting ? (inspecting[0] + inspecting[2]) / 2 - p.x : 0;
  const dy = inspecting ? (inspecting[1] + inspecting[3]) / 2 - p.y : 0;
  const facing = inspecting ? (Math.abs(dx) > 48 ? 1 : dy > 0 ? 2 : 0) : row;
  const street = Math.max(size.w / 1550, size.h / 945);
  const wide = Math.min(street, size.h / 1820, size.w / 930);
  const frame = house ? Math.max(size.w / 1280, size.h / 920) : street + (wide - street) * panorama;
  // Allow space on both sides for the player and the highlighted object at high zoom.
  const fit = inspecting ? size.w / (Math.abs(dx) + 112) : Infinity;
  const scale = Math.max(
    size.w / town.width,
    size.h / (town.height + 75),
    Math.min(Math.min(2.2, frame) * zoom, fit),
  );
  // Pan only as far as needed to keep the inspected item beside the player on narrow screens.
  const half = size.w / 2;
  const margin = Math.min(92, half - Math.abs(dx) * scale / 2);
  const pan = Math.sign(dx) * Math.max(0, Math.abs(dx) * scale + margin - half);
  const cameraX = clamp(p.x * scale + pan - half, 0, Math.max(0, town.width * scale - size.w));
  // Leave enough room to see the player above the touch controls at the southern edge.
  const maxY =
    Math.max(
      town.height * scale,
      (town.height - (house ? 55 : 54)) * scale + Math.min(house && size.w <= 740 ? 223 : 185, size.h * 0.38),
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
      data-inspecting={inspecting !== undefined}
    >
      <div
        className={c.world}
        data-weather={weather}
        style={{
          width: town.width,
          height: town.height,
          transform: 'translate3d(' + -cameraX + 'px,' + -cameraY + 'px,0) scale(' + scale + ')',
        }}
      >
        {backdrop}
        {scenery}
        {cat && <PixelCat target={p} house={house}>{boutique?.pet ?
          <CatLook item={boutique.pet} width={house?76:24}/>:undefined}</PixelCat>}
        <div
          role="img"
          aria-label="Tiểu Tuyết"
          className={c.hero}
          data-coat={coat}
          style={{ ...at(p), width: house ? homeSpriteSize : undefined }}
        >
          <HeroSprite game={game} row={facing} walking={walking} left={facing === 1 && (inspecting ? dx < 0 : flip)} coat={coat} />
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
          {backdrop}
          <span style={perc(p, town)} />
          {waypoint && <i style={perc(waypoint, town)} />}
          <b>
            <Icon name="target" size={14} /> {house ? short('户型图','Sơ đồ') : district || 'Bản đồ'}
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
        {shortcut}
      </aside>

      <WalkPad walk={walk} />

      {children}
    </main>
  );
}
