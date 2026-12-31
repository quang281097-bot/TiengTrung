import { useEffect, useRef, useState } from 'react';
import { useReading } from '../thanh-pho-dodo/Reading';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import { recallKey, recallText, recallTiles } from './recall';
import s from './RecallExercise.module.css';

type Props = {
  line: Phrase;
  say: (line: Phrase) => void;
  submit: (input: string) => void;
  hint?: string;
};

export function RecallDialog({ back, ...props }: Props & { back: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog ref={ref} className={s.modal} aria-label="Ôn lại câu vừa học" onCancel={back}>
    <RecallExercise {...props} />
    <button className={s.back} type="button" onClick={back}>Về menu</button>
  </dialog>;
}

export function RecallExercise({ line, say, submit, hint }: Props) {
  const {pinyin,meaning}=useReading();
  const [round, setRound] = useState<ReturnType<typeof recallTiles>>();
  const [picked, setPicked] = useState<number[]>([]);
  const [missed, setMissed] = useState(false);
  const result = round ? picked.map(i => round.tiles[i]).join('') : '';
  function start() {
    setRound(recallTiles(line, Math.floor(Math.random() * 0x100000000)));
    setPicked([]);
    setMissed(false);
  }
  function check() {
    if (result === recallText(line)) submit(recallKey(line));
    else {
      setMissed(true);
      setRound(undefined);
    }
  }
  return <div className={s.exercise} data-game-round>
    <strong role="status">{round ? 'Ghép lại câu vừa học' : missed ? 'Chưa khớp. Xem lại thứ tự nhé!' : 'Chưa đúng. Ôn lại một chút nhé!'}</strong>
    <button data-game-repeat className={s.sound} type="button" onClick={() => say(line)} aria-label="Nghe lại câu tiếng Trung">
      <Icon name="volume" size={19} />
      {round ? 'Nghe lại' : <span><b lang="zh-CN">{line.text}</b>{pinyin && <small lang="zh-Latn">{line.pinyin}</small>}</span>}
    </button>
    {meaning && line.vi && <span lang="vi">{line.vi}</span>}
    {!round ? <>
      {hint && <span>{hint}</span>}
      <span>Ghi nhớ câu này rồi ghép lại để mở lượt trả lời mới.</span>
      <button data-game-submit className={s.primary} type="button" onClick={start}>Bắt đầu ghép</button>
    </> : <>
      <div className={s.result} aria-live="polite">
        <b lang="zh-CN">{result || '…'}</b> <small>{picked.length}/{round.count}</small>
      </div>
      <div className={s.tiles}>
        {round.tiles.map((part, i) => <button data-choice key={i} type="button" lang="zh-CN"
          disabled={picked.includes(i) || picked.length === round.count}
          onClick={() => setPicked([...picked, i])}>{part}</button>)}
      </div>
      <div className={s.controls}>
        <button type="button" onClick={() => setRound(undefined)}>Xem lại</button>
        <button data-game-undo type="button" disabled={!picked.length} onClick={() => setPicked(picked.slice(0, -1))}>Xóa cuối</button>
        <button data-game-submit type="button" className={s.primary} disabled={picked.length !== round.count} onClick={check}>Kiểm tra</button>
      </div>
    </>}
  </div>;
}
