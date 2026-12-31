import { useReading } from '../thanh-pho-dodo/Reading';
import { useEffect, useState } from 'react';
import { checkoutStop, entry, stops, distance, type Point } from './marketMotion';
import { directions, useMarketWalk } from './useMarketWalk';
import type { Phrase } from '../gameWords';
import { pressedKey } from '../pressedKey';
import { checkoutSign, goods, sections } from './kitchen';
import { word, type Counts, type Step } from './model';
import m from './Market.module.css';

const signs = sections.map((name, i) => ({ ...word(name), ...stops[i], index: i }));
const cashier = { ...word(checkoutSign), ...checkoutStop, index: -1 };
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
  free: boolean;
  needs: Counts;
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
  free,
  needs,
  paid,
}: FloorProps) {
  const aisle = step?.id === 'dodo-checkout';
  const hunting = step?.type === 'hunt';
  const shelf = step?.shelf;
  const checkout = paid || step?.effect === 'checkout' || step?.type === 'pay';
  const { position, left, row, frame, stick, pad, nudge } = useMarketWalk(
    checkout ? checkoutStop : !aisle && shelf !== undefined ? stops[shelf] : entry,
    paused,
    busy,
  );
  const {t,short}=useReading();
  const [inspect, setInspect] = useState<Phrase>();
  const options = (aisle || free ? [...signs, cashier] : signs).filter(
    (p) => !aisle || step?.choices.some((c) => c.text === p.text),
  );
  const active = options.reduce(
    (best, item) => (distance(item, position) < distance(best, position) ? item : best),
    options[0] || signs[0],
  );
  const nearby = distance(active, position) < 17;
  const guide = hunting ? signs[goods[step.answer].section].text : step?.answer;
  useEffect(() => {
    setInspect(undefined);
  }, [step?.id, position]);
  useEffect(() => {
    if (!inspect) return;
    const id = window.setTimeout(() => setInspect(undefined), 2400);
    return () => window.clearTimeout(id);
  }, [inspect]);

  function visit(sign: typeof cashier) {
    if (busy || paused) return;
    if (hunting || free) {
      if (hunting && sign.index < 0) {
        setInspect(word('还没买齐。|Bạn chưa lấy đủ hàng.'));
        return;
      }
      if (distance(sign, position) >= 17) {
        setInspect({...sign, vi: sign.index < 0 ? 'Đến gần quầy để thanh toán' : 'Đến gần ' + sign.vi.toLowerCase() + ' để xem hàng'});
        return;
      }
      setInspect(undefined);
      browse(sign.index);
    } else if (aisle && step?.choices.some((c) => c.text === sign.text)) {
      choose(sign.text);
    } else if (!step || checkout) interact();
    else {
      setInspect(sign);
      say(sign);
    }
  }
  function interactNearby() {
    if (hunting || free || (aisle && nearby)) visit(active);
    else if (aisle) setInspect({...active, vi:'Đến gần quầy để tương tác'});
    else interact();
  }
  useEffect(() => {
    if (paused || busy) return;
    const keys = (event: KeyboardEvent) => {
      if (
        !event.repeat &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        pressedKey(event) === 'e' &&
        !(event.target as HTMLElement)?.closest('select, input, textarea,[contenteditable=true]')
      )
        interactNearby();
    };
    window.addEventListener('keydown', keys);
    return () => window.removeEventListener('keydown', keys);
  });
  return (
    <div className={m.world}>
      <div className={m.floor}>
        {[...signs, cashier].map((sign) => {
          const till = sign.index < 0;
          const needed = free && Object.keys(needs).some((k) => goods[k].section === sign.index);
          return (
            <button
              type="button"
              key={sign.text}
              className={till ? m.tillSign : m.sign}
              data-island={sign.y > 50}
              data-active={nearby && active === sign}
              data-guide={needed || ((!!aisle || hunting) && help && guide === sign.text)}
              aria-label={sign.text + ' · ' + sign.vi}
              style={till ? undefined : { left: sign.x + '%', top: sign.y < 50 ? '6%' : '49%' }}
              onClick={() => visit(sign)}
              disabled={busy || paused}
            >
              <span>
                <b>{t(sign.text,sign.vi,true)}</b>
              </span>
            </button>
          );
        })}
        <div
          className={m.person}
          role="img"
          aria-label="Tiểu Tuyết đẩy xe mua hàng"
          style={styleAt(position)}
          data-left={left}
        >
          <div style={{ backgroundPosition: (frame * 100) / 3 + '% ' + row * 50 + '%' }} />
        </div>
        {inspect && (
          <div className={m.wordBubble} role="status">
            {t(inspect.text,inspect.vi)}
          </div>
        )}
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
      </div>
      <nav className={m.actions} aria-label="Thao tác siêu thị">
        <button type="button" onClick={talk} disabled={busy} aria-label="Nhân viên siêu thị">
          <span>•••</span> {short("对话","Nói chuyện")}
        </button>
        <small>WASD / ↑ ↓ ← → {short('移动','để di chuyển')}</small>
        <button type="button" onClick={interactNearby} disabled={busy} title="Phím E">
          <kbd>E</kbd> {nearby && (free || hunting || aisle) ? short(active.text,active.vi) : short('互动','Tương tác')}
        </button>
      </nav>
    </div>
  );
}
