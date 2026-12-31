'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import { journeyText, useReading } from './Reading';
import { word } from '../life/model';
import { shuffled } from '../life/recall';
import type { Mission50Step } from './missions50';
import { WorkTicket } from './WorkTicket';
import s from './MissionTalk.module.css';

import answerMeanings from './answerMeanings.json';

const glosses: Record<string,string> = answerMeanings;
const han = /\p{Script=Han}/u;
function Chinese({ answer, pinyin, meaning }: { answer: string; pinyin: boolean; meaning: boolean }) {
  const text = journeyText(answer);
  const chinese = han.test(text);
  const gloss = answer === text ? glosses[answer] : answer;
  return <span>
    <b lang={chinese ? 'zh-CN' : undefined}>{text}</b>
    {pinyin && chinese && <small lang="zh-Latn">{word(text).pinyin}</small>}
    {meaning && gloss && <small lang="vi">{gloss}</small>}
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
  const {pinyin,meaning}=useReading();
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


  return <>
    <button type="button" className={s.line} data-game-repeat title="Nghe lại" onClick={() => {
      asked.current = true;
      say(line);
    }}>
      <Icon name="volume" size={20} />
      <span>
        {listen ? <strong lang="zh-CN">再听一遍</strong> : <strong lang="zh-CN">{line.text}</strong>}
        {pinyin && <small lang="zh-Latn">{line.pinyin}</small>}
        {meaning && <em lang="vi">{line.vi}</em>}
      </span>
    </button>
    {misses > 0 && <p className={s.miss} role="alert">{meaning ? missLine(step, misses) : misses === 1 ? '再听一遍，试试看。' : '请在设置里打开越南语释义。'}</p>}
    {task && <p className={s.task}><span lang="zh-CN">{journeyText(step.task)}</span>
      {pinyin && <small lang="zh-Latn"> {word(journeyText(step.task)).pinyin}</small>}
      {meaning && <small lang="vi"> · {step.task}</small>}</p>}
    {step.receipt && <p className={s.receipt}>{meaning ? 'Phiếu hàng · Số lượng và đơn giá' : '订单 · 数量和单价'}<br/>{meaning ? step.receipt : step.receiptZh}</p>}
    {mode === 'pack' && step.stock ? (
      <WorkTicket lines={step.stock} submit={reply} pinyin={pinyin} meaning={meaning}/>
    ) : mode === 'number' ? (
      <form className={s.amount} onSubmit={e => {
        e.preventDefault();
        if (amount) reply(amount);
      }}>
        <input aria-label={step.task} autoComplete="off" inputMode="numeric" placeholder={meaning ? 'Nhập kết quả' : '输入答案'}
          value={amount} onChange={e => setAmount(e.target.value.replace(/\D/g, '').slice(0, 6))} />
        <button type="submit" disabled={!amount} className={s.main}>{meaning?'Trả lời':'回答'}</button>
      </form>
    ) : mode === 'answer' ? (
      <div className={s.answers} role="group" aria-label={step.task}>
        {order.map((i, n) => (
          <button key={i} type="button" data-choice onClick={() => reply(String(i))}>
            <kbd>{n + 1}</kbd>
            <Chinese answer={answers[i]} pinyin={pinyin} meaning={meaning} />
          </button>
        ))}
      </div>
    ) : (
      <>
        <p className={s.sentence} aria-live="polite" data-empty={!picks.length}>
          {picks.length ? picks.map(i => journeyText(answers[i])).join(han.test(answers[0]) ? ' ' : ' → ') : meaning ? 'Chọn từng phần theo đúng thứ tự' : '按顺序选择'}
        </p>
        <div className={s.tiles} role="group" aria-label={step.task}>
          {order.map(i => (
            <button key={i} type="button" data-pick disabled={picks.includes(i)} onClick={() => setPicks([...picks, i])}>
              <Chinese answer={answers[i]} pinyin={pinyin} meaning={meaning} />
            </button>
          ))}
        </div>
        <div className={s.row}>
          <button type="button" data-game-undo disabled={!picks.length} onClick={() => setPicks(picks.slice(0, -1))}>{meaning?'Bỏ từ cuối':'撤销'}</button>
          <button type="button" className={s.main} data-game-submit disabled={picks.length !== answers.length}
            onClick={() => reply(picks.join(','))}>{meaning?'Trả lời':'回答'}</button>
        </div>
      </>
    )}
  </>;
}
