import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { Phrase } from '../story';
import { checkoutSign, sections } from './kitchen';
import { word, type Step } from './model';
import { Product } from './Scene';
import m from './Market.module.css';

type Point = { x: number; y: number };
// Signs are pinned to the illustrated displays. Stops are on the walkable side of each display.
const areas = [
  ['西红柿', 40, 14, 42, 54],
  ['鸡蛋', 26.6, 20, 40, 57],
  ['油', 61, 41, 51, 62],
  ['猪肉', 73, 14, 52, 49],
  ['可乐', 71, 53, 55, 75],
  ['苹果', 57, 14, 47, 48],
  ['牙膏', 23, 72, 36, 83],
  ['生抽', 26, 40, 39, 67],
] as const;
const signs = sections.map((name, i) => {
  const [item, left, top, x, y] = areas[i];
  return { ...word(name), item, left, top, x, y };
});
const start = { x: 46, y: 81 };
const desk = { x: 50, y: 55 };
const cashier = { ...word(checkoutSign), ...desk, item: '', top: 38, left: 91 };
const styleAt = (pos: Point) => ({ left: pos.x + '%', top: pos.y + '%' });
const arrows: Record<string, [number, number]> = {
  ArrowUp: [0, -6],
  ArrowDown: [0, 6],
  ArrowLeft: [-4, 0],
  ArrowRight: [4, 0],
};
const directions = ['Lên', 'Xuống', 'Trái', 'Phải'];
const limit = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

type FloorProps = {
  step?: Step;
  busy: boolean;
  help: boolean;
  paused: boolean;
  choose: (key: string) => void;
  say: (line: Phrase) => void;
  talk: () => void;
  interact: () => void;
  bag: () => void;
  count: number;
  paid: boolean;
};

export function MarketFloor({
  step,
  busy,
  help,
  paused,
  choose,
  say,
  talk,
  interact,
  bag,
  count,
  paid,
}: FloorProps) {
  const aisle = step?.id.startsWith('aisle-');
  const shelf = step?.shelf;
  const checkout = paid || step?.effect === 'checkout' || step?.type === 'pay';
  const [position, setPosition] = useState<Point>(
    checkout ? desk : !aisle && shelf !== undefined ? signs[shelf] : start,
  );
  const [zoom, setZoom] = useState(false);
  const [manual, setManual] = useState(false);
  const [facingLeft, setFacingLeft] = useState(false);
  const [inspect, setInspect] = useState<Phrase>();
  const stick = useRef<{ x: number; y: number }>();
  const findingTill = step?.id === 'aisle-checkout';
  const active = (findingTill ? [...signs, cashier] : signs).reduce<Phrase & Point>((best, item) => {
    const distance = (p: Point) => Math.hypot((p.x - position.x) * 1.8, p.y - position.y);
    return distance(item) < distance(best) ? item : best;
  }, signs[0]);
  const current = step?.id;
  useEffect(() => {
    setInspect(undefined);
    setManual(false);
    if (checkout) setPosition(desk);
    else if (!aisle && shelf !== undefined) setPosition(signs[shelf]);
    else if (aisle) setPosition(start);
    setFacingLeft(!aisle && shelf !== undefined && signs[shelf].x < start.x);
  }, [current, checkout, aisle, shelf]);
  useEffect(() => {
    if (!inspect) return;
    const id = window.setTimeout(() => setInspect(undefined), 2400);
    return () => window.clearTimeout(id);
  }, [inspect]);

  function walk(dx: number, dy: number) {
    if (busy || paused) return;
    setManual(true);
    if (dx) setFacingLeft(dx < 0);
    setPosition((p) => {
      const y = limit(p.y + dy, 48, 89);
      const spread = Math.max(0, (y - 62) / 4);
      return { x: limit(p.x + dx, 39 - spread, 52 + spread), y };
    });
  }
  function visit(sign: Phrase & Point) {
    if (busy || paused) return;
    setManual(true);
    setFacingLeft(sign.x < start.x);
    setPosition(sign);
    if (aisle && step?.choices.some((c) => c.text === sign.text)) {
      choose(sign.text);
    } else {
      setInspect(sign);
      say(sign);
    }
  }
  function interactNearby() {
    if (aisle && manual) visit(active);
    else if (aisle) {
      setManual(true);
      setPosition(active);
    } else interact();
  }
  useEffect(() => {
    if (paused || busy) return;
    const keys = (event: KeyboardEvent) => {
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        (event.target as HTMLElement)?.closest('select, input, textarea')
      )
        return;
      const dir = arrows[event.key];
      if (dir) {
        event.preventDefault();
        walk(...dir);
      } else if (event.key.toLowerCase() === 'e' && !event.repeat) interactNearby();
    };
    window.addEventListener('keydown', keys);
    return () => window.removeEventListener('keydown', keys);
  });
  function drag(e: PointerEvent<HTMLDivElement>) {
    if (!stick.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const dx = e.clientX - stick.current.x,
      dy = e.clientY - stick.current.y;
    if (Math.hypot(dx, dy) < 13) return;
    walk(Math.abs(dx) > 8 ? Math.sign(dx) * 4 : 0, Math.abs(dy) > 8 ? Math.sign(dy) * 6 : 0);
    stick.current = { x: e.clientX, y: e.clientY };
  }
  return (
    <div className={m.floor}>
      <div className={m.signs} data-aisle={!!aisle}>
        {signs.map((sign, i) => {
          if (aisle && !step?.choices.some((c) => c.text === sign.text)) return null;
          return (
            <button
              type="button"
              key={sign.text}
              className={m.sign}
              data-area={i}
              data-active={!!aisle && manual && active === sign}
              data-guide={!!aisle && help && step?.answer === sign.text}
              aria-label={sign.text + ' · ' + sign.vi}
              style={{ left: sign.left + '%', top: sign.top + '%' }}
              onClick={() => visit(sign)}
              disabled={busy}
            >
              <Product name={sign.item} />
              <span>
                <b lang="zh-CN">{sign.text}</b>
                {sign.vi}
              </span>
            </button>
          );
        })}
        <button
          type="button"
          className={m.tillSign}
          aria-label="收银区 · Quầy thu ngân"
          data-guide={findingTill && help}
          data-active={findingTill && manual && active === cashier}
          onClick={checkout ? interact : () => visit(cashier)}
          disabled={busy}
        >
          <i>¥</i>
          <span>
            <b lang="zh-CN">收银区</b>Quầy thu ngân
          </span>
        </button>
      </div>
      <button
        type="button"
        aria-label="Nhân viên siêu thị"
        className={m.clerk}
        onClick={talk}
        disabled={busy}
      >
        <i>!</i>
      </button>
      <div
        className={m.person}
        style={{ ...styleAt(position), height: position.y * 0.36 + 1 + '%' }}
        data-left={facingLeft}
      >
        <div key={position.x + '-' + position.y} />
      </div>
      {!manual && !checkout && shelf === undefined && (
        <div className={m.path}>
          <i />
          <i />
          <i />
        </div>
      )}
      {inspect && (
        <div className={m.wordBubble} role="status">
          {inspect.text} · {inspect.pinyin} · {inspect.vi}
        </div>
      )}
      <button
        type="button"
        className={m.minimap}
        data-zoom={zoom}
        aria-label={zoom ? 'Thu nhỏ sơ đồ' : 'Phóng to sơ đồ'}
        aria-pressed={zoom}
        onClick={() => setZoom(!zoom)}
      >
        <span>
          {signs.map((s, i) => (
            <i
              key={i}
              data-guide={!!aisle && help && step?.answer === s.text}
              style={{ left: s.left + '%', top: s.top + '%' }}
            >
              {zoom && s.text}
            </i>
          ))}
          <b style={styleAt(position)} />
        </span>
        <strong>{zoom ? '−' : '+'}</strong>
      </button>
      <div
        className={m.pad}
        aria-label="Di chuyển xe"
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('button')) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          stick.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerMove={drag}
        onLostPointerCapture={() => {
          stick.current = undefined;
        }}
      >
        {Object.entries(arrows).map(([key, dir], i) => (
          <button
            key={key}
            type="button"
            aria-label={directions[i]}
            onClick={() => walk(...dir)}
            disabled={busy}
          />
        ))}
        <i
          style={{
            transform: 'translate(' + (position.x - 46) * 2.1 + '%,' + (position.y - 69) * 1.1 + '%)',
          }}
        />
      </div>
      <nav className={m.actions} aria-label="Thao tác siêu thị">
        <button type="button" onClick={talk} disabled={busy}>
          <span className={m.bubble}>•••</span>Nói chuyện
        </button>
        <button type="button" onClick={interactNearby} disabled={busy} title="Phím E">
          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden>
            <path d="M9 16V5a2 2 0 0 1 4 0v9h1V3a2 2 0 0 1 4 0v11h1V5a2 2 0 0 1 4 0v10h1V9a2 2 0 0 1 4 0v10c0 7-4 12-11 12-6 0-9-4-11-8l-4-7c-1-3 2-5 4-3z" />
          </svg>
          {aisle && manual ? active.vi : 'Tương tác'}
        </button>
        <button type="button" onClick={bag}>
          <span className={m.bag} />
          {count > 0 && <b>{count}</b>}Túi đồ
        </button>
      </nav>
    </div>
  );
}
