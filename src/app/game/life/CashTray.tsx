import { change, notes, total } from './wallet';
import { money, type Game } from './model';
import css from './Campaign.module.css';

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
                <button data-choice type="button" disabled={busy || left <= 0} key={n} onClick={() => send('@bill' + n)}>
                  {money(n)} <small>×{left}</small>
                </button>
              );
            })}
          </div>
          <button data-game-undo type="button" className={css.secondary} disabled={busy} onClick={() => send('@clear')}>
            Lấy lại tiền
          </button>
        </>
      )}
    </>
  );
}
