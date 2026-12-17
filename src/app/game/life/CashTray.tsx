import { useState } from 'react';
import Icon from '../../../components/ui/Icon';
import { goods, quantities } from './kitchen';
import { Product } from './Product';
import { change, notes, total } from './wallet';
import { money, type Game } from './model';
import css from './Campaign.module.css';

export function Quantity({
  item,
  price,
  max = quantities.length,
  disabled,
  send,
}: {
  item: string;
  price: number;
  max?: number;
  disabled: boolean;
  send: (a: string) => void;
}) {
  const [amount, setAmount] = useState(1);
  const { unit, name } = goods[item];
  return (
    <div className={css.quantity}>
      <div className={css.heading}>
        <Product name={item} />
        <b>{name.replace('|', ' · ')}</b>
        <strong>{money(price * amount)}</strong>
      </div>
      <div className={css.stepper}>
        <button
          type="button"
          disabled={disabled || amount === 1}
          aria-label="Giảm số lượng"
          onClick={() => setAmount(amount - 1)}
        >
          −
        </button>
        <output>
          {amount} {unit}
        </output>
        <button
          type="button"
          disabled={disabled || amount >= max}
          aria-label="Tăng số lượng"
          onClick={() => setAmount(amount + 1)}
        >
          +
        </button>
      </div>
      <button
        type="button"
        className={css.primary}
        disabled={disabled}
        onClick={() => send(quantities[amount - 1] + unit)}
      >
        Thêm vào giỏ · {money(price * amount)}
      </button>
    </div>
  );
}

export function CashTray({ g, send, busy }: { g: Game; send: (a: string) => void; busy: boolean }) {
  const s = g.queue[0],
    b = g.bill;
  const till = s.effect === 'till';
  const cash = b && s.effect === 'pay';
  const amount = b && (cash ? b.tray : change(b.offered));
  return (
    <>
      {b && amount && (
        <>
          <p>
            Hóa đơn {money(b.price)} · Đưa {money(total(b.tray))}
          </p>
          <div className={css.tray}>
            {!cash && 'Tiền thối '}
            {notes
              .filter((n) => amount[n])
              .map((n) => (
                <b key={n}>
                  {money(n)} × {amount[n]}
                </b>
              ))}
            {!total(amount) && (cash ? 'Chạm vào tiền để đưa lên khay' : '¥0')}
          </div>
        </>
      )}
      {till && (
        <div className={css.tray}>
          Két quán
          {notes
            .filter((n) => g.today.till[n])
            .map((n) => (
              <b key={n}>
                {money(n)} × {g.today.till[n]}
              </b>
            ))}
          <strong>Đã lấy {money(total(g.today.till))}</strong>
        </div>
      )}
      {(cash || till) && (
        <>
          <div className={css.notes}>
            {notes.map((n) => {
              const left = till ? 10 - (g.today.till[n] || 0) : (g.wallet[n] || 0) - (b?.tray[n] || 0);
              return (
                <button type="button" disabled={busy || left <= 0} key={n} onClick={() => send('@bill' + n)}>
                  {money(n)} <small>×{left}</small>
                </button>
              );
            })}
          </div>
          <button type="button" className={css.secondary} disabled={busy} onClick={() => send('@clear')}>
            Lấy lại tiền
          </button>
        </>
      )}
    </>
  );
}
