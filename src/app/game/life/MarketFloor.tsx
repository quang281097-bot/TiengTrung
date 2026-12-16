import { useEffect, useState } from 'react';
import { checkoutStop, entry, stops, distance, type Point } from './marketMotion';
import { directions, useMarketWalk } from './useMarketWalk';
import type { Phrase } from '../story';
import { checkoutSign, goods, sections } from './kitchen';
import { word, type Step } from './model';
import { Product } from './Product';
import m from './Market.module.css';

const areas = [
  ['西红柿', 40, 13],
  ['鸡蛋', 26.6, 20],
  ['油', 57, 45],
  ['猪肉', 73, 14],
  ['可乐', 73, 81],
  ['苹果', 57, 14],
  ['牙膏', 23, 76],
  ['生抽', 26.6, 45],
] as const;
const signs = sections.map((name, i) => {
  const [item, left, top] = areas[i];
  return { ...word(name), item, left, top, ...stops[i] };
});
const cashier = { ...word(checkoutSign), ...checkoutStop, top: 39, left: 91 };
const styleAt = (pos: Point) => ({ left: pos.x + '%', top: pos.y + '%' });

type FloorProps = {
  step?: Step;
  busy: boolean;
  help: boolean;
  paused: boolean;
  choose: (key: string) => void;
  browse: (index: number) => void;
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
  browse,
  say,
  talk,
  interact,
  bag,
  count,
  paid,
}: FloorProps) {
  const aisle = step?.id.startsWith('aisle-') || step?.id === 'dodo-checkout';
  const hunting = step?.type === 'hunt';
  const shelf = step?.shelf;
  const checkout = paid || step?.effect === 'checkout' || step?.type === 'pay';
  const { position, moved, left, row, frame, stick, pad, nudge, goTo } = useMarketWalk(
    checkout ? checkoutStop : !aisle && shelf !== undefined ? stops[shelf] : entry,
    paused,
    busy,
  );
  const [zoom, setZoom] = useState(false);
  const [inspect, setInspect] = useState<Phrase>();
  const findingTill = step?.id === 'aisle-checkout' || step?.id === 'dodo-checkout';
  const options = (findingTill ? [...signs, cashier] : signs).filter(
    (p) => !aisle || step?.choices.some((c) => c.text === p.text),
  );
  const active = options.reduce<Phrase & Point>(
    (best, item) => (distance(item, position) < distance(best, position) ? item : best),
    options[0] || signs[0],
  );
  const nearby = moved && distance(active, position) < 17;
  const guide = hunting ? signs[goods[step.answer].section].text : step?.answer;
  useEffect(() => {
    setInspect(undefined);
  }, [step?.id]);
  useEffect(() => {
    if (!inspect) return;
    const id = window.setTimeout(() => setInspect(undefined), 2400);
    return () => window.clearTimeout(id);
  }, [inspect]);

  function visit(sign: Phrase & Point) {
    if (busy || paused) return;
    if (hunting) {
      const i = signs.findIndex((p) => p.text === sign.text);
      if (i < 0) {
        setInspect(word('还没买齐。|Bạn chưa lấy đủ hàng.'));
        return;
      }
      setInspect(sign);
      goTo(sign, () => {
        setInspect(undefined);
        browse(i);
      });
      return;
    }
    goTo(sign);
    if (aisle && step?.choices.some((c) => c.text === sign.text)) {
      choose(sign.text);
    } else {
      setInspect(sign);
      say(sign);
    }
  }
  function interactNearby() {
    if (hunting) visit(active);
    else if (!aisle) interact();
    else if (nearby) visit(active);
    else goTo(active);
  }
  useEffect(() => {
    if (paused || busy) return;
    const keys = (event: KeyboardEvent) => {
      if (
        !event.repeat &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        event.key.toLowerCase() === 'e' &&
        !(event.target as HTMLElement)?.closest('select, input, textarea,[contenteditable=true]')
      )
        interactNearby();
    };
    window.addEventListener('keydown', keys);
    return () => window.removeEventListener('keydown', keys);
  });
  return (
    <div
      className={m.floor}
      data-side={position.x < 28 ? 'left' : position.x >= 55 ? 'right' : 'center'}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        goTo({
          x: (100 * (event.clientX - rect.left)) / rect.width,
          y: (100 * (event.clientY - rect.top)) / rect.height,
        });
      }}
    >
      <div className={m.signs} data-aisle={!!aisle || hunting}>
        {signs.map((sign, i) => {
          if (aisle && !step?.choices.some((c) => c.text === sign.text)) return null;
          return (
            <button
              type="button"
              key={sign.text}
              className={m.sign}
              data-area={i}
              data-active={(!!aisle || hunting) && nearby && active === sign}
              data-guide={(!!aisle || hunting) && help && guide === sign.text}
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
          data-active={findingTill && nearby && active === cashier}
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
        role="img"
        aria-label="Tiểu Tuyết đẩy xe mua hàng"
        style={{ ...styleAt(position), height: position.y * 0.33 + 4 + '%' }}
        data-left={left}
      >
        <div style={{ backgroundPosition: (frame * 100) / 3 + '% ' + row * 50 + '%' }} />
      </div>
      {!moved && !checkout && shelf === undefined && (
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
          {[...signs, cashier].map((s, i) => (
            <i key={i} data-guide={(!!aisle || hunting) && help && guide === s.text} style={styleAt(s)}>
              {zoom && s.text}
            </i>
          ))}
          <b style={styleAt(position)} />
        </span>
        <strong>{zoom ? '−' : '+'}</strong>
      </button>
      <div className={m.pad} aria-label="Di chuyển xe" {...pad}>
        {directions.map((dir) => (
          <button
            key={dir.key}
            type="button"
            aria-label={dir.label}
            disabled={busy || paused}
            onClick={(e) => {
              if (e.detail === 0) nudge(dir);
            }}
          />
        ))}
        <i style={{ transform: 'translate(' + stick.x * 72 + '%,' + stick.y * 72 + '%)' }} />
      </div>
      <nav className={m.actions} aria-label="Thao tác siêu thị">
        <button type="button" onClick={talk} disabled={busy}>
          <span className={m.bubble}>•••</span>Nói chuyện
        </button>
        <button type="button" onClick={interactNearby} disabled={busy} title="Phím E">
          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden>
            <path d="M9 16V5a2 2 0 0 1 4 0v9h1V3a2 2 0 0 1 4 0v11h1V5a2 2 0 0 1 4 0v10h1V9a2 2 0 0 1 4 0v10c0 7-4 12-11 12-6 0-9-4-11-8l-4-7c-1-3 2-5 4-3z" />
          </svg>
          {hunting ? active.vi : aisle && nearby ? active.vi : 'Tương tác'}
        </button>
        <button type="button" onClick={bag}>
          <span className={m.bag} />
          {count > 0 && <b>{count}</b>}Túi đồ
        </button>
      </nav>
    </div>
  );
}
