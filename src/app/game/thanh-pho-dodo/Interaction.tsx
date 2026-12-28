import { useState } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import { CashTray } from '../life/CashTray';
import { limit, word } from '../life/model';
import { Product } from '../life/Product';
import { CafeItem } from './CafeArt';
import { lessonItems, reviewingMenu } from './cafeLesson';
import { KeyHint, TimedRound } from './GameControls';
import type { useGameSession } from '../life/useGameSession';
import s from './Pixel.module.css';

type Props = {
  session: ReturnType<typeof useGameSession>;
  speak: (phrase: Phrase) => void;
};

function MenuLesson({ session, speak }: Props) {
  const { visible: g, step, animation, send } = session;
  const [study, setStudy] = useState(!g.today.service.learned && !g.attempt.misses);
  if (!step) return null;
  const busy = !!animation;
  return <>
    <div className={s.heading} data-game-round>
      <b>{study ? (reviewingMenu(g) ? 'Ôn 5 món trước ca' : '5 món mới hôm nay') : step.speaker}</b>
      <button type="button" disabled={busy} onClick={() => send('@leave')}>Trở lại</button>
    </div>
    {study ? <>
      <small>Chạm từng món để nghe. Chọn đúng nghĩa của cả 5 món để mở ca làm.</small>
      <div className={s.lessonList}>
        {lessonItems(g).map(word).map(item =>
          <button type="button" key={item.text} onClick={() => speak(item)}>
            <CafeItem name={item.text} />
            <span><b lang="zh-CN">{item.text}</b> · {item.vi}<small>{item.pinyin}</small></span>
            <Icon name="volume" size={17} />
          </button>)}
      </div>
      <button type="button" data-game-submit className={s.primary} onClick={() => setStudy(false)}>
        {g.today.service.learned ? 'Tiếp tục kiểm tra' : 'Kiểm tra 5 món'}
      </button>
    </> : <>
      <button type="button" data-game-repeat className={s.listen} onClick={() => speak(step.prompt)}>
        <Icon name="volume" size={20} />
        <span><b lang="zh-CN">{step.prompt.text}</b><small>{step.prompt.pinyin}</small></span>
      </button>
      <div className={s.heading}>
        <b>Đây là món nào?</b>
        <button type="button" disabled={busy} onClick={() => setStudy(true)}>Xem lại 5 món</button>
      </div>
      {!!g.attempt.misses && !busy && <span role="status">{g.feedback}</span>}
      <div className={s.options}>
        {step.choices.map(choice =>
          <button type="button" data-choice key={choice.text} disabled={busy} onClick={() => send(choice.text)}>
            <CafeItem name={choice.text} />{choice.vi}
          </button>)}
      </div>
    </>}
  </>;
}

export function Interaction({ session, speak }: Props) {
  const { step: item, visible: g, animation, send, elapsed } = session;
  if (!item) return null;
  if (item.id === 'dodo-menu') return <MenuLesson session={session} speak={speak} />;
  const busy = !!animation;
  const paying = item.effect === 'pay' || item.effect === 'till';
  const quiz = item.id === 'dodo-review' || item.id === 'dodo-exam';
  const hint = g.attempt.hint || g.attempt.misses >= 2;
  const customer = item.id === 'dodo-customer' || item.id === 'dodo-apology' || item.id === 'dodo-situation';
  const time = Math.max(0, Math.ceil(limit(g, item) - (animation?.elapsed ?? elapsed)));
  const message = item.id === 'dodo-cash' && g.bill && g.bill.purpose !== 'groceries' ? g.bill.item : '';
  return (
    <>
      <div data-game-round className={s.heading}>
        <b>{item.speaker}{customer && item.type === 'talk' && ' · Chọn cách trả lời'}</b>
        <button type="button" onClick={() => send('@leave')} disabled={busy}>
          <Icon name="arrow-left" size={16}/> {item.id === 'dodo-exam' ? 'Dừng thi' : 'Trở lại'}
        </button>
      </div>
      {item.id === 'dodo-review' && item.reviewList && (
        <details className={s.reviewList}>
          <summary>Danh sách ôn · {item.reviewList.length} từ</summary>
          <ol>{item.reviewList.map((text, i) => {
            const learned = item.reviewed?.includes(text);
            const term = g.words[text]?.term;
            return <li key={text} aria-current={text === item.answer ? 'step' : undefined}>
              {i + 1}. {term?.vi}
              {learned && term && <button type="button" onClick={() => speak(term)}>
                <Icon name="volume" size={14} /> {text} · {term.pinyin} ✓
              </button>}
            </li>;
          })}</ol>
        </details>
      )}
      {message && <strong lang="zh-CN">{message}</strong>}
      <button type="button" data-game-repeat className={s.listen} onClick={() => speak(item.prompt)} aria-label="Nghe lại">
        <Icon name="volume" size={20}/>
        <span>
          <b lang="zh-CN">{item.prompt.text}</b>
          <small>{item.prompt.pinyin}</small>
          {!customer && <span>{item.prompt.vi}</span>}
        </span>
      </button>
      {!item.free && (
        <div className={s.heading}>
          <span>{g.attempt.late ? 'Hết giờ · Thử lại' : time + ' giây'}</span>
          {item.id === 'dodo-customer' && !g.today.service.mistaken && !g.today.service.slow && !hint &&
            <small>{elapsed <= 10 ? 'Tip trong ' + Math.ceil(10 - elapsed) + 's' : 'Đã quá giờ tip'}</small>}
          {!customer && item.id !== 'dodo-exam' &&
            <button type="button" onClick={() => send('@hint')} disabled={busy || hint}>Gợi ý</button>}
        </div>
      )}
      {!customer && hint && !item.free && item.id !== 'dodo-exam' && (
        <p>{item.clue || item.choices.find(c => c.text === item.answer)?.vi} · <b lang="zh-CN">{item.answer}</b></p>
      )}
      {g.feedback && !!g.attempt.misses && !busy && <b role="status">{g.feedback}</b>}
      <CashTray g={g} send={send} busy={busy}/>
      <KeyHint />
      {!item.spots && <TimedRound seconds={item.free ? 20 : 0}>
        <div className={s.options} data-reply={customer && item.type !== 'order'}>
          {item.choices.map(choice => (
            <button type="button" key={choice.text} disabled={busy} onClick={() => send(choice.text)}
              data-choice={!paying || undefined} data-game-submit={paying || undefined}>
              {!quiz && item.type === 'order' && (g.at === 'cafe'
                ? <CafeItem name={choice.text.split('，')[0]} />
                : <Product name={choice.text.split('，')[0]} />)}
              <b lang="zh-CN">{choice.text}</b>
              {!quiz && <small>{customer ? choice.pinyin : choice.vi}</small>}
            </button>
          ))}
        </div>
      </TimedRound>}
      {item.id === 'dodo-register' && item.register && (
        <small>{word('找零|Trả tiền thối').pinyin} · Chọn tiền trong két rồi xác nhận.</small>
      )}
    </>
  );
}
