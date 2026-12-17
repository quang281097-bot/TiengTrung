import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import type { Game } from '../life/model';
import { districtAt, districts, doors, inDistrict } from './districts';
import { DistrictArt } from './DistrictArt';
import { lesson, visitXp } from './visits';
import s from './VenueVisit.module.css';

type Props = {
  winter: boolean;
  g: Game;
  id: string;
  name: Phrase;
  say: (phrase: Phrase) => void;
  answer: (text: string) => void;
  close: () => void;
  next: () => void;
  story: boolean;
};

export function VenueVisit({ winter, g, id, name, say, answer, close, next, story }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [wrong, setWrong] = useState<string[]>([]);
  const item = useMemo(() => lesson(id, g.day), [id, g.day]);
  const xp = visitXp(g, id);
  const zone = districtAt(doors[id]);
  const district = districts[zone];
  const door = inDistrict(doors[id], zone);
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog ref={dialog} className={s.visit} aria-label={name.vi} onCancel={close}>
      <header style={id === 'fashion' ? undefined : { backgroundImage: 'url(' + (winter ? district.winter : district.image) + ')',
        backgroundPosition: (100 * (door.x / 1536 * 3.1 - 0.5) / 2.1) + '% ' + (door.y > 800 ? '100%' : door.y > 500 ? '44%' : '0%') }}>
        {id === 'fashion' && <div className={s.fashion}><DistrictArt zone={zone} winter={winter} /></div>}
        <button type="button" aria-label="Đóng địa điểm" onClick={close}><Icon name="x" /></button>
        <span>{district.name}</span>
      </header>
      <section>
        <button type="button" className={s.title} onClick={() => say(name)}>
          <b lang="zh-CN">{name.text}</b> {name.vi} <Icon name="volume" size={16} />
        </button>
        <button type="button" className={s.line} onClick={() => say(item.prompt)}>
          <Icon name="volume" size={20} />
          <strong lang="zh-CN">{item.prompt.text}</strong>
          <span>{item.prompt.pinyin}</span>
        </button>
        <p role="status">{xp ? item.prompt.vi : wrong.length ? 'Thử lại nhé! Chạm vào câu để nghe lại.' : 'Chọn nghĩa đúng cho câu trên.'}</p>
        <div className={s.answers}>
          {item.choices.map(c => (
            <button key={c.text} type="button" data-right={!!xp && c.text === item.answer}
              data-wrong={!xp && wrong.includes(c.text)}
              onClick={() => {
                if (xp || wrong.includes(c.text)) return say(c);
                if (c.text !== item.answer) setWrong([...wrong, c.text]);
                answer(c.text);
              }}>
              <span>{c.vi}</span>
              {(xp > 0 || wrong.includes(c.text)) && (
                <><b lang="zh-CN">{c.text}</b><Icon name="volume" size={15} /></>
              )}
            </button>
          ))}
        </div>
        {xp > 0 && (
          <footer>
            <b>✓ Hôm nay +{xp} XP</b>
            <button type="button" onClick={next}>{story ? 'Tiếp tục câu chuyện' : 'Điểm tiếp theo'} <Icon name="arrow-right" size={16} /></button>
          </footer>
        )}
      </section>
    </dialog>
  );
}
