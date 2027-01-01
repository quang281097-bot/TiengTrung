'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import Icon from '../../../../components/ui/Icon';
import type { Phrase } from '../../gameWords';
import { useGameSound } from '../../useGameSound';
import { PixelCat } from '../../life/PixelCat';
import { WEST_MAP_IMAGE, WEST_MAP_W as MAP_W, NEW_MAP_H as MAP_H } from '../../thanh-pho-dodo/newCityLayout';
import { CityBackdrop, useCityCamera } from '../../thanh-pho-dodo/CityCamera';
import s from './PixelMapDemo.module.css';

const SPEED = 178; // px / sec in map coordinates
const HERO_RADIUS = 10;

type Rect = readonly [x1: number, y1: number, x2: number, y2: number];
type Point = { x: number; y: number };

// Union of walkable sidewalks, roads, staircases, home front yard, and pocket park paths.
const WALKABLE_RECTS: Rect[] = [
  // Top terrace sidewalk & landing above upper stairs
  [18, 28, 738, 66],
  [334, 0, 422, 74],
  // Upper stone staircase
  [340, 62, 416, 350],
  // Central stone pedestrian avenue (between streetlamps)
  [328, 336, 428, 1228],
  // Lower stone staircase
  [340, 1220, 416, 1344],

  // Home (家) front yard path + open gate + doorstep
  [162, 294, 200, 354],
  [154, 276, 224, 304],

  // Sidewalk in front of Home (家) and Tea House (茶馆)
  [18, 340, 738, 378],
  // Tea house entrance pocket
  [468, 326, 618, 348],
  // Upper horizontal road + crosswalks
  [18, 374, 738, 434],

  // Sidewalk & street in front of Café (咖啡店) and Supermarket (超市)
  [18, 686, 738, 720],
  // Café entrance pocket
  [208, 674, 260, 692],
  // Supermarket entrance pocket
  [544, 672, 616, 692],

  // Sidewalk in front of Bakery (面包店) and Bookstore (书店)
  [18, 938, 738, 978],
  // Bakery & Bookstore door pockets
  [190, 928, 240, 944],
  [522, 928, 578, 944],
  // Lower horizontal road + crosswalks
  [18, 974, 738, 1044],

  // Pocket park (lower left) — entrance paths & lawn around fountain
  [212, 1036, 260, 1086],
  [276, 1110, 334, 1178],
  [34, 1068, 286, 1218],

  // Flower shop (花店, lower right) — side entrance + front garden walk
  [424, 1138, 512, 1188],
  [474, 1166, 736, 1222],
  [554, 1040, 616, 1180],
  [638, 1158, 690, 1196],
];

// Solid obstacles inside walkable rects (e.g., park fountain & big tree trunks).
const SOLID_RECTS: Rect[] = [
  // Park stone fountain
  [114, 1094, 198, 1178],
  // Park top shade tree trunk
  [144, 1042, 186, 1102],
  // Flower garden tree trunk
  [514, 1140, 560, 1196],
];

type PlaceSpot = {
  id: string;
  x: number;
  y: number;
  doorX: number;
  doorY: number;
  radius: number;
  phrase: Phrase;
  desc: string;
  accent: string;
};

const SPOTS: PlaceSpot[] = [
  {
    id: 'home',
    x: 190,
    y: 294,
    doorX: 190,
    doorY: 296,
    radius: 56,
    phrase: { text: '家', pinyin: 'jiā', vi: 'Nhà của Tiểu Tuyết' },
    desc: 'Ngôi nhà mái ngói có sân vườn gỗ, hộp thư và chú mèo cam nằm hiên.',
    accent: '#c85a32',
  },
  {
    id: 'teahouse',
    x: 540,
    y: 342,
    doorX: 540,
    doorY: 346,
    radius: 62,
    phrase: { text: '茶馆', pinyin: 'cháguǎn', vi: 'Tiệm trà' },
    desc: 'Mái ngói xanh, đèn lồng đỏ và bàn trà nhỏ bên đường.',
    accent: '#1f7a5a',
  },
  {
    id: 'cafe',
    x: 234,
    y: 694,
    doorX: 234,
    doorY: 696,
    radius: 62,
    phrase: { text: '咖啡店', pinyin: 'kāfēidiàn', vi: 'Quán cà phê' },
    desc: 'Mái hiên sọc nâu–kem, bàn ghế ngoài trời và bảng menu chữ A.',
    accent: '#7c4a28',
  },
  {
    id: 'supermarket',
    x: 580,
    y: 694,
    doorX: 580,
    doorY: 696,
    radius: 74,
    phrase: { text: '超市', pinyin: 'chāoshì', vi: 'Siêu thị' },
    desc: 'Mặt tiền rộng xanh–cam, cửa kính tự động, kệ trái cây và hàng xe đẩy.',
    accent: '#2c8a4b',
  },
  {
    id: 'bakery',
    x: 214,
    y: 948,
    doorX: 214,
    doorY: 950,
    radius: 60,
    phrase: { text: '面包店', pinyin: 'miànbāodiàn', vi: 'Tiệm bánh' },
    desc: 'Mái hiên đỏ–trắng, giỏ bánh mì đặt trước cửa và tủ bánh vàng ươm.',
    accent: '#c76926',
  },
  {
    id: 'bookstore',
    x: 548,
    y: 948,
    doorX: 548,
    doorY: 950,
    radius: 62,
    phrase: { text: '书店', pinyin: 'shūdiàn', vi: 'Hiệu sách' },
    desc: 'Mặt tiền xanh navy cổ điển, giá sách đầy ắp và hòm thư đỏ cạnh cửa.',
    accent: '#28527a',
  },
  {
    id: 'flowershop',
    x: 662,
    y: 1184,
    doorX: 662,
    doorY: 1186,
    radius: 64,
    phrase: { text: '花店', pinyin: 'huādiàn', vi: 'Tiệm hoa' },
    desc: 'Nhà kính nhỏ bên hông cùng các kệ hướng dương và hoa chậu rực rỡ.',
    accent: '#c24c72',
  },
  {
    id: 'fountain',
    x: 156,
    y: 1190,
    doorX: 156,
    doorY: 1192,
    radius: 66,
    phrase: { text: '公园', pinyin: 'gōngyuán', vi: 'Công viên đài phun nước' },
    desc: 'Khoảng xanh yên bình có đài phun nước, ghế gỗ và bồn hoa.',
    accent: '#2b7a9b',
  },
];

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

function insideRect(x: number, y: number, r: Rect) {
  return x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3];
}

function isWalkable(x: number, y: number) {
  if (x < HERO_RADIUS || x > MAP_W - HERO_RADIUS || y < HERO_RADIUS || y > MAP_H - HERO_RADIUS) {
    return false;
  }
  const inWalk = WALKABLE_RECTS.some((r) => insideRect(x, y, r));
  if (!inWalk) return false;
  const inSolid = SOLID_RECTS.some((r) => insideRect(x, y, r));
  return !inSolid;
}

export default function PixelMapDemo() {
  const { say, muted, toggleSound } = useGameSound(true);

  // Start Tiểu Tuyết right on the stone path outside her Home (家)
  const posRef = useRef<Point>({ x: 184, y: 356 });
  const targetRef = useRef<Point | null>(null);
  const keysRef = useRef(new Set<string>());
  const stickRef = useRef({ x: 0, y: 0 });
  const facingRef = useRef<{ row: 0 | 1 | 2; left: boolean }>({ row: 2, left: false });
  const walkingRef = useRef(false);

  const [pos, setPos] = useState<Point>({ x: 184, y: 356 });
  const [facing, setFacing] = useState<{ row: 0 | 1 | 2; left: boolean }>({ row: 2, left: false });
  const [walking, setWalking] = useState(false);
  const [tapPing, setTapPing] = useState<(Point & { id: number }) | null>(null);
  const [stickUi, setStickUi] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1.15);
  const [coat, setCoat] = useState(false);
  const [freeWalk, setFreeWalk] = useState(false);
  const [showZones, setShowZones] = useState(false);
  const [announced, setAnnounced] = useState<PlaceSpot | null>(null);

  const freeWalkRef = useRef(freeWalk);
  freeWalkRef.current = freeWalk;

  // Find nearby landmark
  const nearby = useMemo(() => {
    let best: PlaceSpot | null = null;
    let bestDist = Infinity;
    for (const sp of SPOTS) {
      const d = Math.hypot(pos.x - sp.x, pos.y - sp.y);
      if (d <= sp.radius && d < bestDist) {
        best = sp;
        bestDist = d;
      }
    }
    return best;
  }, [pos.x, pos.y]);

  const speakSpot = useCallback(
    (spot: PlaceSpot) => {
      setAnnounced(spot);
      if (!muted) say(spot.phrase);
    },
    [muted, say],
  );

  // Keyboard listeners
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) {
        e.preventDefault();
        keysRef.current.add(k);
        targetRef.current = null;
      } else if (k === 'e' && nearby) {
        e.preventDefault();
        speakSpot(nearby);
      }
    };
    const up = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
    };
    const blur = () => {
      keysRef.current.clear();
      stickRef.current = { x: 0, y: 0 };
      setStickUi({ x: 0, y: 0 });
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', blur);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', blur);
    };
  }, [nearby, speakSpot]);

  // Main 60fps movement loop with wall-sliding collision
  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const keys = keysRef.current;
      let vx = stickRef.current.x;
      let vy = stickRef.current.y;
      if (keys.has('arrowleft') || keys.has('a')) vx -= 1;
      if (keys.has('arrowright') || keys.has('d')) vx += 1;
      if (keys.has('arrowup') || keys.has('w')) vy -= 1;
      if (keys.has('arrowdown') || keys.has('s')) vy += 1;

      const mag = Math.hypot(vx, vy);
      if (mag > 0.08) {
        const scale = Math.min(1, mag);
        vx = (vx / mag) * scale;
        vy = (vy / mag) * scale;
        targetRef.current = null;
      } else if (targetRef.current) {
        const dx = targetRef.current.x - posRef.current.x;
        const dy = targetRef.current.y - posRef.current.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 4) {
          targetRef.current = null;
          vx = 0;
          vy = 0;
        } else {
          vx = dx / dist;
          vy = dy / dist;
        }
      } else {
        vx = 0;
        vy = 0;
      }

      const moving = Math.hypot(vx, vy) > 0.05;
      if (moving) {
        const cur = posRef.current;
        const nextX = clamp(cur.x + vx * SPEED * dt, HERO_RADIUS, MAP_W - HERO_RADIUS);
        const nextY = clamp(cur.y + vy * SPEED * dt, HERO_RADIUS, MAP_H - HERO_RADIUS);

        let movedX = cur.x;
        let movedY = cur.y;
        const can = (x: number, y: number) => freeWalkRef.current || isWalkable(x, y);

        if (can(nextX, nextY)) {
          movedX = nextX;
          movedY = nextY;
        } else {
          if (can(nextX, cur.y)) movedX = nextX;
          if (can(movedX, nextY)) movedY = nextY;
        }

        // Stop click-to-walk if blocked completely
        if (targetRef.current && Math.hypot(movedX - cur.x, movedY - cur.y) < 0.15) {
          targetRef.current = null;
        }

        const nextRow: 0 | 1 | 2 =
          Math.abs(vx) > Math.abs(vy) * 0.9 ? 1 : vy < 0 ? 0 : 2;
        const nextLeft = nextRow === 1 ? vx < 0 : facingRef.current.left;

        if (movedX !== cur.x || movedY !== cur.y) {
          posRef.current = { x: movedX, y: movedY };
          setPos({ x: movedX, y: movedY });
        }
        if (nextRow !== facingRef.current.row || nextLeft !== facingRef.current.left) {
          facingRef.current = { row: nextRow, left: nextLeft };
          setFacing({ row: nextRow, left: nextLeft });
        }
      }

      const actuallyMoving =
        moving && (keysRef.current.size > 0 || Math.hypot(stickRef.current.x, stickRef.current.y) > 0.08 || !!targetRef.current);
      if (actuallyMoving !== walkingRef.current) {
        walkingRef.current = actuallyMoving;
        setWalking(actuallyMoving);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const { viewportRef, scale, transform } = useCityCamera(pos, zoom, 2.6, MAP_W);

  // Tap/click on map to walk there
  const handleMapClick = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = clamp((e.clientX - rect.left) / scale, HERO_RADIUS, MAP_W - HERO_RADIUS);
    const my = clamp((e.clientY - rect.top) / scale, HERO_RADIUS, MAP_H - HERO_RADIUS);
    targetRef.current = { x: mx, y: my };
    setTapPing({ x: mx, y: my, id: Date.now() });
  };

  // Virtual joystick handlers
  const joyActive = useRef<number | null>(null);
  const updateJoystick = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.36;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    const clamped = dist > maxR ? maxR / dist : 1;
    const nx = (dx * clamped) / maxR;
    const ny = (dy * clamped) / maxR;
    stickRef.current = { x: nx, y: ny };
    setStickUi({ x: nx, y: ny });
  };

  const teleportTo = (spot: PlaceSpot) => {
    targetRef.current = null;
    posRef.current = { x: spot.doorX, y: spot.doorY };
    setPos({ x: spot.doorX, y: spot.doorY });
    facingRef.current = { row: 2, left: false };
    setFacing({ row: 2, left: false });
    speakSpot(spot);
  };

  return (
    <main ref={viewportRef} className={s.stage} aria-label="Thử di chuyển trên map thành phố">
      <div
        className={s.world}
        style={{
          width: MAP_W,
          height: MAP_H,
          transform,
        }}
        onPointerDown={handleMapClick}
      >
        <CityBackdrop src={WEST_MAP_IMAGE} width={MAP_W} className={s.mapImg} />

        {showZones && (
          <svg className={s.debugSvg} viewBox={`0 0 ${MAP_W} ${MAP_H}`} aria-hidden>
            {WALKABLE_RECTS.map((r, i) => (
              <rect
                key={`w-${i}`}
                x={r[0]}
                y={r[1]}
                width={r[2] - r[0]}
                height={r[3] - r[1]}
                fill="rgba(56, 217, 130, 0.25)"
                stroke="rgba(22, 163, 74, 0.7)"
                strokeWidth="1.5"
              />
            ))}
            {SOLID_RECTS.map((r, i) => (
              <rect
                key={`s-${i}`}
                x={r[0]}
                y={r[1]}
                width={r[2] - r[0]}
                height={r[3] - r[1]}
                fill="rgba(239, 68, 68, 0.35)"
                stroke="rgba(220, 38, 38, 0.9)"
                strokeWidth="1.5"
              />
            ))}
          </svg>
        )}

        {/* Subtle landmark pins */}
        {SPOTS.map((sp) => {
          const isNear = nearby?.id === sp.id;
          return (
            <button
              key={sp.id}
              type="button"
              className={s.spotDot}
              data-near={isNear}
              style={{ left: sp.x, top: sp.y, '--accent': sp.accent } as React.CSSProperties}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => {
                if (isNear) speakSpot(sp);
                else {
                  targetRef.current = { x: sp.doorX, y: sp.doorY };
                  setTapPing({ x: sp.doorX, y: sp.doorY, id: Date.now() });
                }
              }}
              aria-label={`${sp.phrase.text} · ${sp.phrase.vi}`}
              title={`${sp.phrase.text} (${sp.phrase.pinyin}) · ${sp.phrase.vi}`}
            />
          );
        })}

        {/* Click-to-walk target ripple */}
        {tapPing && (
          <span
            key={tapPing.id}
            className={s.ping}
            style={{ left: tapPing.x, top: tapPing.y }}
            aria-hidden
          />
        )}

        <PixelCat target={pos} />

        {/* Animated Pixel Tiểu Tuyết */}
        <div
          role="img"
          aria-label="Tiểu Tuyết"
          className={s.hero}
          data-walking={walking}
          data-left={facing.row === 1 && facing.left}
          data-coat={coat}
          style={{ left: pos.x, top: pos.y }}
        >
          <i style={{ backgroundPositionY: `${[0, 48, 98.5][facing.row]}%` }} />
        </div>
      </div>

      {/* Top HUD */}
      <header className={s.hud}>
        <div className={s.hudLeft}>
          <Link href="/game/thanh-pho-dodo" className={s.pillBtn}>
            <Icon name="arrow-left" size={16} /> Bản gốc
          </Link>
          <div className={s.titleChip}>
            <strong>Tiểu Tuyết · Thử Map Mới</strong>
            <span>WASD / Mũi tên / Chạm đường để đi</span>
          </div>
        </div>

        <div className={s.hudRight}>
          <button
            type="button"
            className={s.pillBtn}
            aria-pressed={coat}
            onClick={() => setCoat((v) => !v)}
          >
            {coat ? '🧥 Áo xanh' : '👗 Trang phục gốc'}
          </button>
          <button
            type="button"
            className={s.pillBtn}
            aria-pressed={freeWalk}
            onClick={() => setFreeWalk((v) => !v)}
            title="Tắt va chạm để đi tự do khắp ảnh"
          >
            {freeWalk ? '🕊 Đi xuyên tường' : '🧱 Bám đường'}
          </button>
          <button
            type="button"
            className={s.pillBtn}
            aria-pressed={showZones}
            onClick={() => setShowZones((v) => !v)}
          >
            {showZones ? 'Ẩn vùng đi' : 'Xem vùng đi'}
          </button>
          <button
            type="button"
            className={s.iconBtn}
            onClick={() => toggleSound()}
            aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}
          >
            <Icon name={muted ? 'muted' : 'volume'} size={18} />
          </button>
        </div>
      </header>

      {/* Quick teleport / landmark bar */}
      <nav className={s.quickBar} aria-label="Đi nhanh tới địa điểm">
        {SPOTS.map((sp) => (
          <button
            key={sp.id}
            type="button"
            className={s.quickChip}
            data-active={nearby?.id === sp.id}
            onClick={() => teleportTo(sp)}
          >
            <b lang="zh-CN">{sp.phrase.text}</b>
            <span>{sp.phrase.vi.replace(' của Tiểu Tuyết', '').replace(' đài phun nước', '')}</span>
          </button>
        ))}
      </nav>

      {/* Zoom controls */}
      <div className={s.zoomBox}>
        <button
          type="button"
          aria-label="Phóng to"
          onClick={() => setZoom((z) => clamp(Number((z + 0.2).toFixed(2)), 0.75, 2.0))}
        >
          +
        </button>
        <button
          type="button"
          aria-label="Thu nhỏ"
          onClick={() => setZoom((z) => clamp(Number((z - 0.2).toFixed(2)), 0.75, 2.0))}
        >
          −
        </button>
      </div>

      {/* Nearby interactive location banner */}
      {(nearby || announced) && (
        <aside className={s.spotCard} role="status">
          {(() => {
            const active = nearby ?? announced!;
            return (
              <>
                <div className={s.spotText}>
                  <div className={s.spotHead}>
                    <strong lang="zh-CN">{active.phrase.text}</strong>
                    <em>{active.phrase.pinyin}</em>
                    <span>· {active.phrase.vi}</span>
                  </div>
                  <p>{active.desc}</p>
                </div>
                <button
                  type="button"
                  className={s.speakBtn}
                  onClick={() => speakSpot(active)}
                >
                  <Icon name="volume" size={16} /> Nghe <kbd>E</kbd>
                </button>
              </>
            );
          })()}
        </aside>
      )}

      {/* Virtual Joystick */}
      <div
        className={s.pad}
        aria-label="Cần di chuyển"
        onPointerDown={(e) => {
          joyActive.current = e.pointerId;
          e.currentTarget.setPointerCapture(e.pointerId);
          targetRef.current = null;
          updateJoystick(e);
        }}
        onPointerMove={(e) => {
          if (joyActive.current === e.pointerId) updateJoystick(e);
        }}
        onPointerUp={(e) => {
          if (joyActive.current === e.pointerId) {
            joyActive.current = null;
            stickRef.current = { x: 0, y: 0 };
            setStickUi({ x: 0, y: 0 });
          }
        }}
        onPointerCancel={() => {
          joyActive.current = null;
          stickRef.current = { x: 0, y: 0 };
          setStickUi({ x: 0, y: 0 });
        }}
      >
        <span>▲</span>
        <span>▼</span>
        <span>◀</span>
        <span>▶</span>
        <i style={{ transform: `translate(${stickUi.x * 78}%, ${stickUi.y * 78}%)` }} />
      </div>
    </main>
  );
}
