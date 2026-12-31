import { useEffect, useMemo, useRef } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import type { Game } from '../life/model';
import type { Point } from '../life/walkMap';
import { cityView, useCityLayout } from './CityMapProvider';
import { foodLabel, foodLeft, hasCat, packPrice } from './petCare';
import { spending } from '../life/payment';
import { lesson, visitXp } from './visits';
import { RecallExercise } from '../life/RecallExercise';
import { KeyHint, TimedRound } from './GameControls';
import { needsRecall, shuffled } from '../life/recall';
import s from './VenueVisit.module.css';

type Props = {
  winter: boolean;
  g: Game;
  id: string;
  name: Phrase;
  say: (phrase: Phrase) => void;
  answer: (text: string) => void;
  buyFood?: () => void;
  close: () => void;
  next: () => void;
  story: boolean;
  point?: Point;
};

import { useReading } from './Reading';

export function VenueVisit({ g, id, name, say, answer, buyFood, close, next, story }: Props) {
  const {pinyin,meaning,t}=useReading();
  const dialog = useRef<HTMLDialogElement>(null);
  const item = useMemo(() => lesson(id, g.day), [id, g.day]);
  const choices = shuffled(item.choices, g.day + (g.today.errors[item.answer] || 0));
  const xp = visitXp(g, id);
  const layout = useCityLayout();
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog ref={dialog} className={s.visit} aria-label={name.vi} onCancel={close}>
      <header style={cityView(layout, id)}>
        <button type="button" aria-label="Đóng địa điểm" onClick={close}><Icon name="x" /></button>
        <span>Phố DoDo</span>
      </header>
      <section>
        <button type="button" className={s.title} onClick={() => say(name)}>
          {t(name.text,name.vi)} <Icon name="volume" size={16} />
        </button>
        {id === 'pets' && hasCat(g) && <button type="button" className={s.line}
          disabled={spending(g) < packPrice} onClick={buyFood}>
          {foodLabel} · {spending(g) < packPrice ? 'Chưa đủ tiền' : 'Còn ' + foodLeft(g) + ' phần'}
        </button>}
        {needsRecall(g, item) ? <RecallExercise line={item.prompt} say={say} submit={answer} /> : <TimedRound seconds={xp ? 0 : 20}>
        <button type="button" data-game-repeat className={s.line} onClick={() => say(item.prompt)}>
          <Icon name="volume" size={20} />
          <strong lang="zh-CN">{item.prompt.text}</strong>
          {pinyin && <span lang="zh-Latn">{item.prompt.pinyin}</span>}
        </button>
        {meaning && <p lang="vi">{item.prompt.vi}</p>}
        {!xp && <p role="status">Chọn nghĩa đúng cho câu trên.</p>}
        <div className={s.answers}>
          {choices.map(c => (
            <button key={c.text} type="button" data-choice={!xp || undefined} data-right={!!xp && c.text === item.answer}
              onClick={() => xp ? say(c) : answer(c.text)}>
              <span>{c.vi}</span>
              {xp > 0 && (
                <><b lang="zh-CN">{c.text}</b><Icon name="volume" size={15} /></>
              )}
            </button>
          ))}
        </div>
        {!xp && <KeyHint />}
        </TimedRound>}
        {xp > 0 && (
          <footer>
            <b>✓ Hôm nay +{xp} XP</b>
            <button type="button" data-game-submit onClick={next}>{story ? 'Tiếp tục câu chuyện' : 'Xem điểm tiếp theo trên bản đồ'} <Icon name="arrow-right" size={16} /></button>
          </footer>
        )}
      </section>
    </dialog>
  );
}
