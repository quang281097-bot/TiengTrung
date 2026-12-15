import Icon from '../../../components/ui/Icon';
import { lines, place, stop } from './travel';
import { change, notes, total } from './wallet';
import { limit, money, rank, type Game } from './model';
import { Product } from './Scene';
import css from './Campaign.module.css';

export function Challenge({
  g,
  send,
  elapsed,
  practice,
  busy,
  muted,
  listen,
  playing,
}: {
  g: Game;
  send: (a: string) => void;
  elapsed: number;
  practice: boolean;
  busy: boolean;
  muted: boolean;
  listen: () => void;
  playing: boolean;
}) {
  const s = g.queue[0],
    a = g.attempt,
    b = g.bill,
    r = g.route,
    duration = limit(g, s);
  const help = a.hint || a.misses >= 2;
  const stage = help ? 1 : rank(g, s);
  const hidden = !help && !muted && (stage === 4 || s.cue === 'listen');
  const visual = !help && (s.cue === 'memory' || (stage === 7 && s.art === 'wake'));
  const percent = Math.max(0, 100 - (elapsed * 100) / duration);
  const till = s.effect === 'till';
  const cash = b && s.effect === 'pay';
  const amount = b && (cash ? b.tray : change(b.offered));
  return (
    <section className={css.panel}>
      <div className={css.heading}>
        <b lang="zh-CN">{s.speaker}</b>
        <div>
          <button type="button" disabled={busy} onClick={listen} title="Nghe lại" aria-label="Nghe lại">
            <Icon name={playing ? 'headphones' : 'volume'} />
          </button>
          <button type="button" disabled={busy || a.hint} onClick={() => send('@hint')}>
            <Icon name="bulb" size={16} /> Gợi ý
          </button>
        </div>
      </div>
      <div className={css.dialogue}>
        {visual ? (
          <h2>{s.cue === 'memory' ? 'Bước tiếp theo là gì?' : 'Quan sát Nhất Tuyết'}</h2>
        ) : hidden ? (
          <h2>Nghe và chọn đáp án</h2>
        ) : (
          <>
            <h2 lang="zh-CN">{s.prompt.text}</h2>
            {stage <= 2 && <span>{s.prompt.pinyin}</span>}
            {(stage === 1 || s.id.startsWith('review-')) && <p>{s.prompt.vi}</p>}
          </>
        )}
      </div>
      {r && (
        <small>
          Đến {place(r.dest).vi} ·{' '}
          {r.mode === 'bus' ? lines[r.line].map(stop).join(' → ') : 'Đang ở ' + place(g.at).vi}
        </small>
      )}
      {(s.id === 'find' || s.id.startsWith('tool-')) && (
        <small>Chạm trực tiếp vào đồ vật trong phòng hoặc chọn bên dưới.</small>
      )}
      {s.id === 'order-out' && <b>Đã chọn · {s.clue}</b>}
      {help && (
        <p className={css.notice}>
          {s.clue || s.prompt.vi} {!s.free && <strong lang="zh-CN">{s.answer}</strong>}
        </p>
      )}
      {!busy && g.feedback && (a.misses > 0 || a.late) && (
        <b className={css.error} role="alert">
          {g.feedback}
        </b>
      )}
      <div className={css.timer} data-low={percent < 26 && !practice}>
        <div>
          <i style={{ width: (practice ? 100 : percent) + '%' }} />
        </div>
        <small>{practice ? 'Luyện tập' : Math.max(0, Math.ceil(duration - elapsed)) + 's'}</small>
      </div>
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
      <div
        className={css.answers}
        data-many={s.choices.length > 4}
        data-long={s.choices.some((c) => c.text.length > 8)}
      >
        {s.choices.map((c, i) => (
          <button
            type="button"
            key={c.text}
            disabled={busy}
            data-guide={help && s.answer === c.text && !s.free}
            onClick={() => send(c.text)}
          >
            <span className={css.key}>{String.fromCharCode(65 + i)}</span>
            <Product name={c.text} />
            <span>
              <strong lang="zh-CN">{c.text}</strong>
              {stage <= 2 && <small>{c.pinyin}</small>}
              {stage === 1 && <b>{c.vi}</b>}
            </span>
          </button>
        ))}
      </div>
      {s.free && <small>Chọn theo sở thích của bạn.</small>}
    </section>
  );
}
