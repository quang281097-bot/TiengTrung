import { useEffect, useRef } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import { money, teaTables, word, type Command, type Game } from './model';
import { spending } from './payment';
import { teas } from './social';
import css from './Campaign.module.css';
import t from './TeaShop.module.css';

const welcome = word('欢迎光临，请坐！|Chào mừng bạn, mời ngồi!');
const drinks = teas.map(([name]) => word(name));
type Table = NonNullable<Game['teaTable']>;
type Speak = (phrase: Phrase) => void;

// The first two tiles in the atlas are the seated characters, then the drinks in menu order.
function Drink({ index }: { index: number }) {
  const tile = index + 2;
  return (
    <i
      aria-hidden
      className={t.drink}
      style={{ backgroundPosition: (tile % 3) * 50 + '% ' + Math.floor(tile / 3) * 50 + '%' }}
    />
  );
}

export function TeaRoom({
  g, sit, say, menuOpen, busy, playerName = 'Tiểu Tuyết',
}: {
  playerName?: string;
  g: Game;
  sit: (table: Table) => void;
  say: Speak;
  menuOpen: boolean;
  busy: boolean;
}) {
  const table = g.teaTable;
  const together = g.today.meeting || g.metDay === g.day;
  const serving = g.queue.find((s) => s.effect === 'drink');
  const item = (g.bill?.item || g.today.tea).split(' · ')[0];
  const drink = serving ? Number(serving.value) : drinks.findIndex((d) => d.text === item);
  const served = !serving || serving === g.queue[0] || g.queue[0].speaker === '小美';
  return (
    <div className={css.scenery} data-night={g.time >= 1140}>
      <div className={t.room} role="group" aria-label="Quán nước · Chọn bàn">
        <button
          type="button"
          className={t.counter}
          aria-label={'Nhân viên quầy nước · ' + welcome.vi}
          title={welcome.vi}
          disabled={busy}
          onClick={() => say(welcome)}
        >
          <span aria-hidden>•••</span>
        </button>
        {!table && <i className={t.entrance} role="img" aria-label={playerName + ' ở cửa quán'} />}
        {teaTables.map((n) => {
          const seated = table === n;
          return (
            <div
              key={n}
              className={t.group}
              style={{ left: n % 2 ? '25.55%' : '74.4%', top: n <= 2 ? '57.5%' : '78.2%' }}
            >
              {seated && (
                <>
                  <i className={t.player} role="img" aria-label={playerName + ' ngồi bàn ' + n} />
                  {together && <i className={t.friend} role="img" aria-label="Tiểu Mỹ ngồi đối diện" />}
                  {served && drinks[drink] && <Drink index={drink} />}
                </>
              )}
              <button
                type="button"
                id={'tea-table-' + n}
                className={t.table}
                aria-label={'Bàn ' + n + (seated ? ' · Xem thực đơn' : ' · Ngồi và xem thực đơn')}
                aria-expanded={seated && menuOpen}
                data-seated={seated}
                disabled={busy}
                onClick={() => sit(n)}
              >
                <span><Icon name="book" size={14} /> Bàn {n}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

import { useReading } from '../thanh-pho-dodo/Reading';

export function TeaWelcome({ g, say, open }: { g: Game; say: Speak; open: () => void }) {
  const {pinyin,meaning}=useReading();
  return (
    <>
      {g.teaTable ? (
        <button type="button" className={css.primary} onClick={open}>
          <Icon name="book" /> Thực đơn · Bàn {g.teaTable}
        </button>
      ) : (
        <button type="button" className={t.welcome} onClick={() => say(welcome)}>
          <Drink index={1} />
          <span>
            <strong lang="zh-CN">{welcome.text}</strong>
            {pinyin && <small lang="zh-Latn">{welcome.pinyin}</small>}
            {meaning && welcome.vi}
          </span>
          <Icon name="volume" size={18} />
        </button>
      )}
      <p className={css.objective}>
        <Icon name="target" size={18} />
        {g.today.meeting && !g.teaTable && 'Tiểu Mỹ đang đợi bạn. '}
        {g.teaTable ? 'Chạm bàn khác để đổi chỗ.' : 'Chạm vào bàn hoặc ghế để ngồi và chọn đồ uống.'}
      </p>
    </>
  );
}

export function TeaMenu({
  g, menu, send, close, say,
}: {
  g: Game;
  menu: Command[];
  send: (key: string) => void;
  close: () => void;
  say: Speak;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const {pinyin,meaning}=useReading();
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: 'nearest' });
  }, [g.teaTable]);
  return (
    <section
      className={css.panel + ' ' + t.menu}
      aria-labelledby="tea-menu"
      onKeyDown={(event) => {
        if (event.key === 'Escape') close();
      }}
    >
      <div className={css.heading}>
        <h2 id="tea-menu" ref={heading} tabIndex={-1}>Thực đơn · Bàn {g.teaTable}</h2>
        <button type="button" onClick={close} aria-label="Đóng thực đơn" title="Đóng thực đơn">
          <Icon name="x" />
        </button>
      </div>
      <div className={t.budget}>
        <b lang="zh-CN">饮品单</b>
        <span>Có thể chi <strong>{money(spending(g))}</strong></span>
      </div>
      {drinks.map((drink, i) => {
        const key = 'order:' + i;
        const order = menu.find((c) => c.key === key);
        return (
          <div className={t.row} key={drink.text}>
            <button
              type="button"
              className={t.order}
              disabled={!order || !!order.disabled}
              onClick={() => send(key)}
            >
              <Drink index={i} />
              <span>
                <strong lang="zh-CN">{drink.text}</strong> {pinyin && <small lang="zh-Latn">{drink.pinyin}</small>}
                {meaning && <span lang="vi">{drink.vi}</span>}
                {order?.disabled && <small className={t.reason}>{order.disabled}</small>}
              </span>
              <b>{money(teas[i][1])}</b>
            </button>
            <button type="button" title="Nghe tên đồ uống" aria-label={'Nghe ' + drink.vi} onClick={() => say(drink)}>
              <Icon name="volume" size={17} />
            </button>
          </div>
        );
      })}
    </section>
  );
}
