import { useEffect, useRef, useState } from 'react';
import Icon from '../../../components/ui/Icon';
import { money, word, type QuestId } from '../life/model';
import type { Phrase } from '../gameWords';
import { dodo, type Quest } from './quests';
import { Dodo } from './Dodo';
import { residentByKey } from './residents';
import s from './Dodo.module.css';

const greeting = word('你好，我是多多！|Chào bạn, mình là Dodo!');
const thanks = word('太棒了！谢谢你！|Giỏi lắm! Cảm ơn bạn nhé!');
const icons = { items: 'home', neighbors: 'users', places: 'target' } as const;

export function QuestGiver({ quests, meet }: { quests: Quest[]; meet: () => void }) {
  const mark = quests.some(q => q.status === 'ready') ? '✓'
    : quests.some(q => q.status === 'available') ? '!' : '…';
  return (
    <button type="button" className={s.giver} onClick={meet} aria-label="Dodo · Nhiệm vụ"
      style={{ left: dodo.x, top: dodo.y }}>
      <span className={s.label}>Dodo <b data-ready={mark === '✓'}>{mark}</b></span>
      <Dodo />
    </button>
  );
}

export function QuestTracker({ quests, open }: { quests: Quest[]; open: () => void }) {
  const job = quests.find(q => q.status === 'ready') ?? quests.find(q => q.status === 'active');
  if (!job) return null;
  return (
    <button type="button" className={s.tracker} onClick={open} aria-label="Xem nhiệm vụ Dodo">
      <Icon name={job.status === 'ready' ? 'check' : icons[job.id]} size={17} />
      {job.status === 'ready' ? 'Gặp Dodo nhận thưởng' : job.title}
      <b>{job.found}/{job.targets.length}</b>
    </button>
  );
}

export function QuestBoard({ quests, talking, say, close, act, guide, meet }: {
  quests: Quest[];
  talking: boolean;
  say: (p: Phrase) => void;
  close: () => void;
  act: (action: 'accept' | 'claim', id: QuestId) => void;
  guide: (id: QuestId, key: string) => void;
  meet: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [chosen, setChosen] = useState(() => (quests.find(q => q.status === 'ready')
    ?? quests.find(q => q.status === 'active') ?? quests.find(q => q.status === 'available') ?? quests[0]).id);
  const q = quests.find(item => item.id === chosen)!;
  const next = q.targets.find(t => !t.done);
  const line = q.status === 'claimed' ? thanks : greeting;
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog className={s.board} ref={dialog} aria-label="Nhiệm vụ của Dodo" onCancel={close}>
      <header>
        <div className={s.portrait}><Dodo /></div>
        <div>
          <h2>Dodo <span lang="zh-CN">多多</span></h2>
          <button className={s.greet} type="button" onClick={() => say(line)}>
            <b lang="zh-CN">{line.text}</b><Icon name="volume" size={17} />
          </button>
          <p>{line.vi}</p>
        </div>
        <button type="button" className={s.close} aria-label="Đóng nhiệm vụ" onClick={close}>
          <Icon name="x" size={21} />
        </button>
      </header>
      <div className={s.tabs} role="group" aria-label="Chọn nhiệm vụ">
        {quests.map(item => (
          <button type="button" key={item.id} aria-pressed={chosen === item.id} onClick={() => setChosen(item.id)}>
            <Icon name={icons[item.id]} size={17} />{item.name}
            <small>{item.status === 'available' ? 'Mới' : item.status === 'claimed' ? 'Đã nhận thưởng'
              : item.status === 'ready' ? 'Nhận thưởng' : item.found + '/' + item.targets.length}</small>
          </button>
        ))}
      </div>
      <section>
        <h3>{q.title}<span>+{q.xp} XP　{money(q.coins)}</span></h3>
        <button type="button" className={s.instruction} onClick={() => say(q.line)}>
          <b lang="zh-CN">{q.line.text}</b> <Icon name="volume" size={15} />
          <small>{q.line.vi}</small>
        </button>
        <div className={s.list}>
          {q.targets.map(({ key, phrase, done }, i) => (
            <button key={key} type="button" onClick={() => say(phrase)} data-done={done}>
              <i>{done ? '✓' : i + 1}</i>
              <span>{q.id === 'neighbors' && <small>{residentByKey.get(key)?.name.vi} · </small>}
                <b lang="zh-CN">{phrase.text}</b> <small>{phrase.pinyin}</small>
                <em>{phrase.vi}</em>
              </span>
              <Icon name="volume" size={17} />
            </button>
          ))}
        </div>
        <footer aria-live="polite">
          {q.status === 'claimed' ? (
            <p>✓ Đã nhận {q.xp} XP và {money(q.coins)}. Hẹn bạn ngày mai!</p>
          ) : q.status === 'active' && next ? (
            <>
              <p>Đã xong {q.found}/{q.targets.length} · Làm xong, quay lại gặp Dodo.</p>
              <button type="button" onClick={() => guide(q.id, next.key)}>
                {q.id === 'items' ? 'Đến cửa nhà' : 'Chỉ đường'} <Icon name="target" size={18} />
              </button>
            </>
          ) : !talking ? (
            <button type="button" onClick={meet}>Đến gặp Dodo <Icon name="arrow-right" size={18} /></button>
          ) : q.status === 'ready' ? (
            <button type="button" onClick={() => act('claim', q.id)}>Nhận thưởng <Icon name="star" size={19} /></button>
          ) : (
            <button type="button" onClick={() => act('accept', q.id)}>Nhận nhiệm vụ <Icon name="arrow-right" size={18} /></button>
          )}
        </footer>
      </section>
    </dialog>
  );
}
