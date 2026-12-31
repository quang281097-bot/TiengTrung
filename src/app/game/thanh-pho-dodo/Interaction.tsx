import { useState } from 'react';
import { useReading } from './Reading';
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
  const {t,short}=useReading();
  const [study, setStudy] = useState(!g.today.service.learned && !g.attempt.misses);
  if (!step) return null;
  const busy = !!animation;
  return <>
    <div className={s.heading} data-game-round>
      <b>{study ? (reviewingMenu(g)?short('上班前复习五种饮料','Ôn 5 món trước ca'):short('今天的五种新品','5 món mới hôm nay')) : short('菜单测验',step.speaker)}</b>
      <button type="button" disabled={busy} onClick={() => send('@leave')}>{short("返回","Trở lại")}</button>
    </div>
    {study ? <>
      <small>{short("点击饮料听发音。认出五种饮料就可以开始工作了。","Chạm từng món để nghe. Chọn đúng nghĩa của cả 5 món để mở ca làm.")}</small>
      <div className={s.lessonList}>
        {lessonItems(g).map(word).map(item =>
          <button type="button" key={item.text} onClick={() => speak(item)}>
            <CafeItem name={item.text} />
            {t(item.text,item.vi)}
            <Icon name="volume" size={17} />
          </button>)}
      </div>
      <button type="button" data-game-submit className={s.primary} onClick={() => setStudy(false)}>
        {g.today.service.learned ? short('继续测验','Tiếp tục kiểm tra') : short('开始测验','Kiểm tra 5 món')}
      </button>
    </> : <>
      <button type="button" data-game-repeat className={s.listen} onClick={() => speak(step.prompt)}>
        <Icon name="volume" size={20} />
        {t(step.prompt.text,step.prompt.vi)}
      </button>
      <div className={s.heading}>
        <b>{short("这是哪种饮料？","Đây là món nào?")}</b>
        <button type="button" disabled={busy} onClick={() => setStudy(true)}>{short("复习五种饮料","Xem lại 5 món")}</button>
      </div>
      {!!g.attempt.misses && !busy && <span role="status">{short('请再试一次。',g.feedback)}</span>}
      <div className={s.options}>
        {step.choices.map(choice =>
          <button type="button" data-choice key={choice.text} disabled={busy} onClick={() => send(choice.text)}>
            <CafeItem name={choice.text} />{t(choice.text,choice.vi)}
          </button>)}
      </div>
    </>}
  </>;
}

export function Interaction({ session, speak }: Props) {
  const {t,short,meaning,pinyin}=useReading();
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
        <b>{short(customer?'顾客':paying?'收银台':quiz?'复习':'练习',item.speaker)}{customer && item.type === 'talk' && short(' · 选择回答',' · Chọn cách trả lời')}</b>
        <button type="button" onClick={() => send('@leave')} disabled={busy}>
          <Icon name="arrow-left" size={16}/> {item.id === 'dodo-exam' ? short('结束考试','Dừng thi') : short('返回','Trở lại')}
        </button>
      </div>
      {item.id === 'dodo-review' && item.reviewList && (
        <details className={s.reviewList}>
          <summary>{short('复习单','Danh sách ôn')} · {item.reviewList.length}</summary>
          <ol>{item.reviewList.map((text, i) => {
            const learned = item.reviewed?.includes(text);
            const term = g.words[text]?.term;
            return <li key={text} aria-current={text === item.answer ? 'step' : undefined}>
              {i + 1}. {meaning ? term?.vi : learned ? text : '…'}
              {learned && term && <button type="button" onClick={() => speak(term)}>
                <Icon name="volume" size={14} /> {text} {pinyin && term.pinyin} ✓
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
          {pinyin && <small>{item.prompt.pinyin}</small>}
          {meaning && <span lang="vi">{item.prompt.vi}</span>}
        </span>
      </button>
      {!item.free && (
        <div className={s.heading}>
          <span>{g.attempt.late ? short('时间到 · 再试一次','Hết giờ · Thử lại') : time + short('秒',' giây')}</span>
          {item.id === 'dodo-customer' && !g.today.service.mistaken && !g.today.service.slow && !hint &&
            <small>{elapsed <= 10 ? short('小费倒计时 ','Tip trong ') + Math.ceil(10 - elapsed) + 's' : short('小费时间已过','Đã quá giờ tip')}</small>}
          {!customer && item.id !== 'dodo-exam' &&
            <button type="button" onClick={() => send('@hint')} disabled={busy || hint}>{short("提示","Gợi ý")}</button>}
        </div>
      )}
      {!customer && hint && (meaning || g.attempt.hint) && !item.free && item.id !== 'dodo-exam' && (
        <p>{item.clue || item.choices.find(c => c.text === item.answer)?.vi} · <b lang="zh-CN">{item.answer}</b></p>
      )}
      {g.feedback && !!g.attempt.misses && !busy && <b role="status">{short('请再试一次。',g.feedback)}</b>}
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
              {pinyin && <small>{choice.pinyin}</small>}
              {meaning && !quiz && <small lang="vi">{choice.vi}</small>}
            </button>
          ))}
        </div>
      </TimedRound>}
      {item.id === 'dodo-register' && item.register && (
        <small>{t('找零 · 选好零钱再确认。','Trả tiền thối · Chọn tiền trong két rồi xác nhận.')}</small>
      )}
    </>
  );
}
