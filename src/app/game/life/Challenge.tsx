import Icon from '../../../components/ui/Icon';
import { fieldNames, tipSeconds } from './counter';
import { lines, place, stop } from './travel';
import { CashTray } from './CashTray';
import { limit, money, rank, type Game } from './model';
import { Product } from './Product';
import css from './Campaign.module.css';

type QuestionProps = {
  g: Game;
  send: (a: string) => void;
  elapsed: number;
  practice: boolean;
  busy: boolean;
  muted: boolean;
  listen: () => void;
  playing: boolean;
};

export function Challenge(props: QuestionProps) {
  return <section className={css.panel}><QuestionContent {...props} /></section>;
}

export function QuestionContent({
  g, send, elapsed, practice, busy, muted, listen, playing, playerName = 'Nhất Tuyết',
}: QuestionProps & { playerName?: string }) {
  const s = g.queue[0],
    a = g.attempt,
    r = g.route,
    duration = limit(g, s);
  const help = a.hint || a.misses >= 2;
  const quiz = s.id.startsWith('quiz-') || s.id.startsWith('exam-word-') || s.id.startsWith('review-');
  const stage = help ? 1 : quiz ? 3 : rank(g, s);
  const hidden = !help && !muted && (stage === 4 || s.cue === 'listen');
  const visual = !help && (s.cue === 'memory' || (stage === 7 && s.art === 'wake'));
  const percent = Math.max(0, 100 - (elapsed * 100) / duration);
  const service = g.today.service;
  return (
    <>
      <div className={css.heading}>
        <b lang="zh-CN">{s.speaker === 'Nhất Tuyết' ? playerName : s.speaker}</b>
        <div>
          <button type="button" disabled={busy} onClick={listen} title="Nghe lại" aria-label="Nghe lại">
            <Icon name={playing ? 'headphones' : 'volume'} />
          </button>
          <button type="button" disabled={busy || a.hint} onClick={() => send('@hint')}>
            <Icon name="bulb" size={16} /> Gợi ý
          </button>
        </div>
      </div>
      {s.customer && (
        <div className={css.ticket}>
          <b>
            {s.ticket
              ? fieldNames[s.ticket.field]
              : s.effect === 'complaint'
                ? 'Khách phàn nàn'
                : s.register
                  ? 'Thu ngân'
                  : 'Pha chế'}
          </b>
          <span>
            Đã phục vụ {service.completed}/{service.guests} · Tip {money(service.tips)}
          </span>
        </div>
      )}
      <div className={css.dialogue}>
        {visual ? (
          <h2>{s.cue === 'memory' ? 'Bước tiếp theo là gì?' : 'Quan sát ' + playerName}</h2>
        ) : hidden ? (
          <h2>Nghe và chọn đáp án</h2>
        ) : (
          <>
            <h2 lang="zh-CN">{s.prompt.text}</h2>
            {stage <= 2 && <span>{s.prompt.pinyin}</span>}
            {(quiz || stage === 1) && <p>{s.prompt.vi}</p>}
          </>
        )}
      </div>
      {r && (
        <small>
          Đến {place(r.dest).vi} ·{' '}
          {r.mode === 'bus' ? lines[r.line].map(stop).join(' → ') : 'Đang ở ' + place(g.at).vi}
          {s.showMap && ' · Đang hướng về phía ' + ['bắc', 'đông', 'nam', 'tây'][r.heading]}
        </small>
      )}
      {s.spots ? (
        <small>Chạm vào hình đồ vật trong phòng để trả lời.</small>
      ) : (
        (s.id.startsWith('find') || s.id.startsWith('tool-')) && (
          <small>Chạm trực tiếp vào đồ vật trong phòng hoặc chọn bên dưới.</small>
        )
      )}
      {s.ticket && !practice && !service.mistaken && !service.slow && !a.hint && !a.late && (
        <small>
          {elapsed <= tipSeconds
            ? 'Đúng ngay trong ' + Math.ceil(tipSeconds - elapsed) + ' giây nữa để nhận tip.'
            : 'Đã quá thời gian nhận tip cho đơn này.'}
        </small>
      )}
      {(s.id === 'lock' || s.id === 'lock-bike') && (
        <small>Sai 3 lần có thể mất trộm. Hãy khóa cẩn thận.</small>
      )}
      {g.today.lostXp > 0 && (s.id === 'late' || s.id === 'greet') && (
        <b className={css.error}>Vào ca sau 09:30 · −{g.today.lostXp} XP</b>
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
        <small>
          {practice
            ? 'Luyện tập'
            : a.late
              ? 'Hết giờ · Thử tiếp'
              : Math.max(0, Math.ceil(duration - elapsed)) + 's'}
        </small>
      </div>
      <CashTray g={g} send={send} busy={busy} />
      {!s.spots && (
        <div
          className={css.answers}
          data-menu={!!s.ticket || s.effect === 'breakfast'}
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
              {!s.ticket && s.effect !== 'breakfast' && (
                <span className={css.key}>{String.fromCharCode(65 + i)}</span>
              )}
              {!quiz && <Product name={c.text} />}
              <span>
                <strong lang="zh-CN">{c.text}</strong>
                {stage <= 2 && <small>{c.pinyin}</small>}
                {stage === 1 && <b>{c.vi}</b>}
              </span>
            </button>
          ))}
        </div>
      )}
      {s.free && <small>Chọn theo sở thích của bạn.</small>}
    </>
  );
}
