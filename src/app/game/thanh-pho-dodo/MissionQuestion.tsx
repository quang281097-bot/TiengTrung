'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import { word } from '../life/model';
import { shuffled } from '../life/recall';
import type { Mission50Step } from './missions50';
import { WorkTicket } from './WorkTicket';
import s from './MissionTalk.module.css';

const han = /\p{Script=Han}/u;
const pinyinKey = 'dodo:pinyin';

// Pinyin is a reading aid the player keeps on. The game also works without storage.
function savedPinyin() {
  try {
    return localStorage.getItem(pinyinKey) === '1';
  } catch {
    return false;
  }
}

function Chinese({ text, pinyin }: { text: string; pinyin: boolean }) {
  const chinese = han.test(text);
  return <span>
    <b lang={chinese ? 'zh-CN' : undefined}>{text}</b>
    {pinyin && chinese && <small lang="zh-Latn">{word(text).pinyin}</small>}
  </span>;
}

// The first miss only asks to listen again. The hint waits for the second one.
export function missLine(step: Mission50Step, misses: number) {
  if (misses < 1) return '';
  if (misses === 1) return 'Chưa đúng. Nghe lại rồi thử tiếp nhé.';
  // Some word orders have no hint of their own. Give away how the sentence starts.
  return step.mode === 'arrange' && step.hint === step.task
    ? 'Gợi ý: bắt đầu bằng “' + step.answers.slice(0, 2).join(' ') + '”.'
    : 'Gợi ý: ' + step.hint;
}

// One question of the journey: the sentence, two reading aids and the answers.
// Mount it with a key per step so words, numbers and hints never carry over.
export function MissionQuestion({ id, index, step, wrong, muted, say, submit }: {
  id: number;
  index: number;
  step: Mission50Step;
  wrong: number;
  muted: boolean;
  say: (line: Phrase) => void;
  submit: (answer: string) => void;
}) {
  const { line, mode, answers } = step;
  const [first] = useState(wrong);
  const misses = wrong - first;
  const [pinyin, setPinyin] = useState(() => !step.call && savedPinyin());
  // The meaning gives many answers away, so it closes again with every question.
  const [meaning, setMeaning] = useState(false);
  const [picks, setPicks] = useState<number[]>([]);
  const [amount, setAmount] = useState('');
  // A phone call stays a listening exercise until the player asks to read it.
  const listen = !!step.call && !muted && !pinyin && !meaning;
  // Replies in Chinese speak for themselves. Everything else needs its instruction.
  const task = step.call || mode !== 'answer' || !han.test(answers[0]);

  // Starting and ending speech both refresh the parent callback. Only a new
  // question or a miss may schedule playback.
  const voice = useRef({ say, muted, line });
  voice.current = { say, muted, line };
  const asked = useRef(false);
  useEffect(() => {
    asked.current = false;
    const timer = window.setTimeout(() => {
      const now = voice.current;
      if (!asked.current && !now.muted && !document.hidden) now.say(now.line);
    }, misses ? 400 : 80);
    return () => window.clearTimeout(timer);
  }, [misses]);

  const order = useMemo(() => {
    const mixed = shuffled(answers.map((_, i) => i), id * 97 + index * 31 + wrong * 7);
    if (mode === 'arrange' && mixed.every((v, i) => v === i)) mixed.reverse();
    return mixed;
  }, [answers, mode, id, index, wrong]);

  function reply(answer: string) {
    if (step.call) setAmount('');
    setPicks([]);
    submit(answer);
  }
  function togglePinyin() {
    setPinyin(!pinyin);
    if (step.call) return;
    try {
      localStorage.setItem(pinyinKey, pinyin ? '0' : '1');
    } catch { /* Keep the choice for this question. */ }
  }

  return <>
    <button type="button" className={s.line} data-game-repeat title="Nghe lại" onClick={() => {
      asked.current = true;
      say(line);
    }}>
      <Icon name="volume" size={20} />
      <span>
        {listen ? <strong>Nghe lại cuộc gọi</strong> : <strong lang="zh-CN">{line.text}</strong>}
        {pinyin && <small lang="zh-Latn">{line.pinyin}</small>}
        {meaning && <em>{line.vi}</em>}
      </span>
    </button>
    <div className={s.aids}>
      <button type="button" aria-pressed={pinyin} onClick={togglePinyin}>Pinyin</button>
      <button type="button" aria-pressed={meaning} onClick={() => setMeaning(!meaning)}>Nghĩa</button>
      {misses > 0 && <p className={s.miss} role="alert">{missLine(step, misses)}</p>}
    </div>
    {task && <p className={s.task}>{step.task}</p>}
    {step.receipt && <p className={s.receipt}>Phiếu hàng · Số lượng và đơn giá<br/>{step.receipt}</p>}
    {mode === 'pack' && step.stock ? (
      <WorkTicket lines={step.stock} submit={reply}/>
    ) : mode === 'number' ? (
      <form className={s.amount} onSubmit={e => {
        e.preventDefault();
        if (amount) reply(amount);
      }}>
        <input aria-label={step.task} autoComplete="off" inputMode="numeric" placeholder="Nhập kết quả"
          value={amount} onChange={e => setAmount(e.target.value.replace(/\D/g, '').slice(0, 6))} />
        <button type="submit" disabled={!amount} className={s.main}>Trả lời</button>
      </form>
    ) : mode === 'answer' ? (
      <div className={s.answers} role="group" aria-label={step.task}>
        {order.map((i, n) => (
          <button key={i} type="button" data-choice onClick={() => reply(String(i))}>
            <kbd>{n + 1}</kbd>
            <Chinese text={answers[i]} pinyin={pinyin} />
          </button>
        ))}
      </div>
    ) : (
      <>
        <p className={s.sentence} aria-live="polite" data-empty={!picks.length}>
          {picks.length ? picks.map(i => answers[i]).join(han.test(answers[0]) ? ' ' : ' → ') : 'Chọn từng phần theo đúng thứ tự'}
        </p>
        <div className={s.tiles} role="group" aria-label={step.task}>
          {order.map(i => (
            <button key={i} type="button" data-pick disabled={picks.includes(i)} onClick={() => setPicks([...picks, i])}>
              <Chinese text={answers[i]} pinyin={pinyin} />
            </button>
          ))}
        </div>
        <div className={s.row}>
          <button type="button" data-game-undo disabled={!picks.length} onClick={() => setPicks(picks.slice(0, -1))}>Bỏ từ cuối</button>
          <button type="button" className={s.main} data-game-submit disabled={picks.length !== answers.length}
            onClick={() => reply(picks.join(','))}>Trả lời</button>
        </div>
      </>
    )}
  </>;
}
