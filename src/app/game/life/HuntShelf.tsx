import { useEffect, useRef } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import { goods, orderLine, quantities, sections, unitPrice } from './kitchen';
import { money, word, type Game } from './model';
import { Product } from './Product';
import { KeyHint } from '../thanh-pho-dodo/GameControls';
import m from './Market.module.css';

type Props = {
  cancelItem?: () => void;
  listen?: boolean;
  g: Game;
  shelf: number;
  help: boolean;
  busy: boolean;
  feedback?: string;
  error: boolean;
  timer: string;
  say: (phrase: Phrase) => void;
  choose: (answer: string) => void;
  close: () => void;
};

import { useReading } from '../thanh-pho-dodo/Reading';

export function HuntShelf({ g, shelf, help, busy, feedback, error, timer, say, choose, close, cancelItem, listen }: Props) {
  const {pinyin,meaning,t}=useReading();
  const ref = useRef<HTMLDialogElement>(null);
  const s = g.queue[0];
  const qty = s.effect === 'cart';
  const target = s.value!;
  const item = word(goods[target].name);
  const section = word(sections[shelf]);
  const pending = Object.keys(g.list).filter((k) => !g.cart[k]);
  const items = s.choices.filter((c) => goods[c.text]?.section === shelf);
  const price = unitPrice(target, g);
  const shown = feedback || (g.attempt.misses ? g.feedback : '');
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  useEffect(() => {
    const panel = ref.current!;
    panel.scrollTop = 0;
    panel.querySelector<HTMLButtonElement>('[data-pick]:not(:disabled)')?.focus({ preventScroll: true });
  }, [s.id]);
  return (
    <dialog
      ref={ref}
      className={m.hunt}
      aria-label={section.vi}
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) { if (qty) cancelItem?.(); else close(); }
      }}
    >
      <div className={m.shopTitle}>
        <button type="button" disabled={busy} onClick={() => say(section)}>
          <Icon name="volume" size={17} /> {t(section.text,section.vi)}
        </button>
        {timer && (
          <span>
            <Icon name="clock" size={14} /> {timer}
          </span>
        )}
        {(!qty || cancelItem) && (
          <button type="button" disabled={busy} onClick={qty ? cancelItem : close} aria-label="Trở lại siêu thị">
            <Icon name="x" size={22} />
          </button>
        )}
      </div>
      <div className={m.ticket}>
        <div className={m.huntHead}>
          <strong>
            {qty ? 'Chọn số lượng để thêm vào giỏ' : 'Tìm theo hình · Còn ' + pending.length + ' món'}
          </strong>
          <button type="button" onClick={() => choose('@hint')} disabled={help || busy}>
            <Icon name="bulb" size={16} /> Gợi ý
          </button>
        </div>
        {qty ? (
          <>
            <button data-game-repeat className={m.readOrder} type="button" onClick={() => say(s.prompt)} disabled={busy}>
              <Product name={target} />
              {listen && !pinyin && !meaning ? <span>Nghe số lượng</span> : t(s.prompt.text,s.prompt.vi)}
              <Icon name="volume" size={20} />
            </button>
            <p>
              {t(item.text,item.vi)} · {money(price)}/{goods[target].unit}
            </p>
          </>
        ) : (
          <div className={m.requests}>
            {pending.map((k, i) => {
              const line = word(orderLine(k, g.list[k]));
              return (
                <button data-game-repeat key={k} type="button" disabled={busy} onClick={() => say(line)}>
                  <Icon name="volume" size={15} />
                  {listen && !pinyin && !meaning ? 'Món ' + (i + 1) : t(line.text,line.vi)}
                </button>
              );
            })}
          </div>
        )}
        {help && (
          <p className={m.clue}>
            {qty ? t(s.prompt.text,s.prompt.vi) : <>{t(item.text,item.vi)} — {word(sections[goods[target].section]).text}</>}
          </p>
        )}
        {shown && (
          <p role="status" className={m.notice} data-error={error}>
            {shown}
            {s.id.startsWith('dodo-') && error && !busy && /^[\u4e00-\u9fff]/.test(shown) &&
              <button type="button" aria-label="Nghe lời sửa" onClick={() =>
                say(word(qty ? shown.split('。')[0] + '。' : shown.split(' ')[0] + '，' + target))}>
                <Icon name="volume" size={18} />
              </button>}
          </p>
        )}
        {qty ? (
          <div className={m.amounts}>
            {quantities.map((n, i) => {
              const answer = n + goods[target].unit;
              return (
                <button
                  key={n}
                  type="button"
                  data-pick
                  disabled={busy}
                  onClick={() => choose(answer)}
                  data-guide={help && answer === s.answer}
                >
                  <b>{i + 1}</b>
                  <small>{money(price * (i + 1))}</small>
                </button>
              );
            })}
          </div>
        ) : (
          <div className={m.rack} data-wide={items.length > 9} role="group" aria-label="Hàng trên kệ">
            {items.map((c) => (
              <button
                key={c.text}
                type="button"
                data-pick
                aria-label={c.text}
                data-guide={help && c.text === target}
                data-taken={!!g.cart[c.text]}
                disabled={busy || !!g.cart[c.text]}
                onClick={() => choose(c.text)}
              >
                <Product name={c.text} />
                <small>{g.cart[c.text] ? '✓ ' + c.text : money(unitPrice(c.text, g))}</small>
              </button>
            ))}
          </div>
        )}
        {!qty && (
          <button type="button" className={m.leaveShelf} disabled={busy} onClick={close}>
            ← Đi quầy khác · Esc
          </button>
        )}
        <KeyHint />
      </div>
    </dialog>
  );
}
