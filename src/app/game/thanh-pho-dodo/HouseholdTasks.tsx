import { useState } from 'react';
import { useReading } from './Reading';
import { level, type Game } from '../life/model';
import { shuffled } from '../life/recall';
import { spending } from '../life/payment';
import type { Point } from '../life/walkMap';
import type { Phrase } from '../gameWords';
import { reached } from './cityLife';
import { appliances, vocabularyRound } from './household';
import s from './Phone.module.css';

export function HouseholdTasks({ g, act, p, guide, say }: {
  g: Game; act: (action: string) => void; p: Point; guide: () => void; say: (term: Phrase) => void;
}) {
  const [retry, setRetry] = useState('');
  const {pinyin,short}=useReading();
  const atShop = reached('tech', p);
  return <>
    <div className={s.counter}><b>Sắm đồ gia dụng</b><small>Học từ → Kiểm tra → Đến tiệm</small></div>
    {appliances.map(item => {
      const { stage, term, question, options, label } = vocabularyRound(g, item);
      const owned = g.dodoLife?.owned.includes(item.key);
      const locked = level(g) < item.level;
      const send = (action: string) => act('house:' + item.key + ':' + action);
      return <section className={s.notice} key={item.key}>
        <b>{item.icon} {stage === 2 ? 'Chọn nghĩa đúng' : stage === 1 ? term.vi : short(term.text,term.vi)} · ¥{item.price}</b>
        {owned ? <p>✓ {term.text} · Đã giao về nhà</p>
          : locked ? <p>Mở ở cấp {item.level}</p>
          : !stage ? <>
            {retry === item.key && <p role="alert">Chưa đúng, hãy nghe lại rồi thử nhé.</p>}
            <p><button type="button" onClick={() => say(term)}>🔊 {term.text}{pinyin && ' · '+term.pinyin}</button>
              <button type="button" onClick={() => send('0:study')}>Đã học · Kiểm tra</button></p>
          </> : stage < 3 ? <>
            <p aria-live="polite">{stage}/2 · {question}</p>
            {shuffled(options, g.day + item.price + stage).map(option =>
              <button type="button" key={option.key} onClick={() => {
                setRetry(option === item ? '' : item.key);
                send(stage + ':' + option.key);
              }}>{label(option)}</button>)}
          </> : <p>✓ {term.text} · Đã thuộc
            {atShop ? <button type="button" disabled={spending(g) < item.price * 10}
              onClick={() => send('buy:' + p.x + ':' + p.y)}>{spending(g) < item.price * 10 ? 'Chưa đủ tiền' : 'Mua · ¥' + item.price}</button>
              : <button type="button" onClick={guide}>Đến cửa hàng điện tử</button>}
          </p>}
      </section>;
    })}
  </>;
}
