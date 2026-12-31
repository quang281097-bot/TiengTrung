import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import { word } from '../life/model';
import { residentReplies } from './residentReplies';
import { spritePosition, type Resident } from './residents';
import s from './NewCityMap.module.css';

type Props = {
  person: Resident;
  memoryLine?: string;
  readLetter?: () => void;
  muted: boolean;
  say: (line: Phrase) => void;
  onClose: () => void;
};

import { useReading } from './Reading';

function Line({ line }: { line: Phrase }) {
  const {pinyin,meaning}=useReading();
  return (
    <span>
      <strong lang="zh-CN">{line.text}</strong>
      {pinyin && <small lang="zh-Latn">{line.pinyin}</small>}
      {meaning && <small lang="vi">{line.vi}</small>}
    </span>
  );
}

export function ResidentChat({ person, muted, say, onClose, memoryLine, readLetter }: Props) {
  const {t}=useReading();
  const dialog = useRef<HTMLDialogElement>(null);
  const choices = useMemo(() => residentReplies(person), [person]);
  const [selected, setSelected] = useState<number>();
  const turn = selected === undefined ? undefined : choices[selected];
  const close = () => dialog.current?.close();

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  function bubble(line: Phrase, player = false) {
    return (
      <button type="button" className={s.chatLine} data-player={player}
        title={player ? 'Nghe lời của bạn' : 'Nghe lại lời nhân vật'} onClick={() => say(line)}>
        <Line line={line} />
        <Icon name="volume" size={18} />
      </button>
    );
  }

  return (
    <dialog ref={dialog} className={s.agenda} aria-label={`Trò chuyện với ${person.name.vi}`} onClose={onClose}>
      <header>
        <i className={s.chatAvatar} style={{ backgroundPosition: spritePosition(person.tile) }} />
        <h2>{t(person.name.text,person.name.vi)}</h2>
        <button type="button" onClick={close} aria-label="Đóng trò chuyện"><Icon name="x" /></button>
      </header>
      {memoryLine && bubble(word(memoryLine))}
      {readLetter && <button type="button" className={s.goBtn} onClick={readLetter}>{t('打开来信','Mở thư của bạn')}</button>}
      {bubble(person.lines[0])}
      <div aria-live="polite">
        {turn ? (
          <>
            {bubble(turn.player, true)}
            {bubble(turn.reply)}
          </>
        ) : (
          <div className={s.chatChoices} role="group" aria-label="Chọn lời đáp">
            <b>{t("你怎么回答？","Bạn đáp thế nào?")}</b>
            {choices.map(({ player, reply }, i) => (
              <button key={player.text} type="button" className={s.chatLine} onClick={() => {
                setSelected(i);
                if (!muted) say(reply);
              }}>
                <Line line={player} />
                <Icon name="chevron-right" size={18} />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className={s.agendaBtns}>
        {turn && <button type="button" onClick={() => setSelected(undefined)}>{t("换个回答","Đáp cách khác")}</button>}
        <button type="button" className={s.goBtn} onClick={close}>{t("再见","Tạm biệt")}</button>
      </div>
    </dialog>
  );
}
