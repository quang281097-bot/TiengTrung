'use client';

import Link from 'next/link';
import { useEffect, useId, useState } from 'react';
import type { Hsk4Lesson, Hsk4Word } from '../../data/hsk4Catalog';
import { openQuickDictionaryLookup } from '../../lib/quickLookup';
import type { ChineseSpeech } from '../../lib/useChineseSpeech';
import SpeakButton from './SpeakButton';
import styles from './Hsk4Lesson.module.css';

type Ink = { types: string[]; strokes: string[]; medians: [number, number][][] };
type Shape = { layout: string; radical: string; parts: { name: string; steps: number[] }[] };
type Data = { ink: Record<string, Ink>; shapes: Record<string, Shape> };

const names: Record<string, string> = {
  h: 'Ngang 一', p: 'Phẩy 丿', pp: 'Phẩy nằm 丿', d: 'Chấm 丶', dz: 'Chấm trái 丶', n: 'Mác ㇏',
  t: 'Hất ㇀', s: 'Sổ 丨', hz: 'Ngang gập 𠃍', hzt: 'Ngang gập hất ㇊', hg: 'Ngang móc 乛',
  hp: 'Ngang phẩy ㇇', hzg: 'Ngang gập móc 𠃌', sg: 'Sổ móc 亅', wg: 'Cong móc ㇁',
  hzzp: 'Ngang gập cong phẩy ㇋', st: 'Sổ hất 𠄌', swg: 'Sổ cong móc 乚', pd: 'Phẩy chấm 𡿨',
  xg: 'Nghiêng móc ㇂', wog: 'Nằm móc ㇃', pz: 'Phẩy gập 𠃋', hpwg: 'Ngang phẩy cong móc ㇌',
  szp: 'Sổ gập phẩy ㇞', hwg: 'Ngang gập cong móc ㇈', sz: 'Sổ gập ∟', szzg: 'Sổ gập gập móc ㇉',
  hw: 'Ngang gập cong ㇍', hxg: 'Ngang nghiêng móc ㇈', sw: 'Sổ cong ㇄', hzzzg: 'Ngang gập gập gập móc ㇡',
};

function strokeLabel(ink: Ink, i: number) {
  const [x, y] = ink.medians[i][0];
  const label = Array.from(names[ink.types[i]]);
  const symbol = label.pop();
  const vertical = y > 558 ? 'trên' : y < 217 ? 'dưới' : 'giữa';
  const horizontal = x < 342 ? 'trái' : x > 682 ? 'phải' : 'giữa';
  const start = vertical === 'giữa' && horizontal === 'giữa' ? 'tâm ô' : vertical + ' ' + horizontal;
  return `${i+1}. ${label.join('').trim()} (${symbol}) · từ ${start}`;
}

function rule({ radical, layout, parts }: Shape) {
  if (parts.at(-1)?.name === '辶') return 'Viết phần bên trong trước, bộ 辶 sau cùng.';
  if (radical === '走' && parts[0]?.name === '走') return 'Viết bộ 走 trước, sau đó viết phần bên phải.';
  if (layout === 'Bao kín') return 'Viết khung ngoài, viết phần bên trong rồi đóng đáy.';
  if (layout.startsWith('Trái')) return 'Viết lần lượt từ trái sang phải. Chú ý độ rộng của từng phần.';
  if (layout.startsWith('Trên')) return 'Viết từ trên xuống dưới. Canh các phần theo trục dọc của ô.';
  return 'Theo thứ tự nét bên dưới. Chấm tròn chỉ vị trí đặt bút.';
}

function StrokeGuide({ char, ink, shape }: { char: string; ink: Ink; shape: Shape }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const id = useId().replace(/:/g, '');
  const last = ink.strokes.length - 1;
  const path = ink.medians[step];
  const [x, y] = path[0];
  const active = shape.parts.find((part) => part.steps.includes(step + 1));

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (step === last) setPlaying(false);
      else setStep(step + 1);
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [step, last, playing]);

  function jump(i: number) {
    setPlaying(false);
    setStep(i);
  }

  return <div className={styles.guide}>
    <section>
      <h2>Thứ tự viết <span lang="zh-CN">{char}</span> <small>· {last + 1} nét</small></h2>
      <svg className={styles.grid} viewBox="0 0 1024 1024" role="img" aria-label={`Chữ ${char}, nét ${step + 1} trên ${last + 1}`}>
        <path d="M0 0L1024 1024M0 1024L1024 0M512 0V1024M0 512H1024" stroke="#e5ccba" strokeWidth="4" strokeDasharray="18 14" />
        <g transform="translate(0 900) scale(1 -1)">
          {ink.strokes.map((d, i) => <path key={i} d={d} fill={i < step ? '#312820' : '#e4dfd7'} />)}
          <clipPath id={id}><path d={ink.strokes[step]} /></clipPath>
          <polyline key={step} className={styles.pen} points={path.map((pt) => pt.join(',')).join(' ')}
            fill="none" stroke="var(--accent)" strokeWidth="222" strokeLinecap="round" strokeLinejoin="round"
            clipPath={`url(#${id})`} pathLength="1" />
          <circle cx={x} cy={y} r="24" stroke="white" fill="var(--teal)" strokeWidth="8" />
        </g>
      </svg>
      <p className={styles.currentStep} aria-live="polite">{strokeLabel(ink, step)}</p>
      <div className={styles.controls}>
        <button disabled={!step} onClick={() => jump(step - 1)} aria-label="Nét trước">←</button>
        <button onClick={() => { if (step === last && !playing) setStep(0); setPlaying(!playing); }}>
          {playing ? 'Tạm dừng' : step === last ? 'Viết lại' : 'Viết tự động'}
        </button>
        <button disabled={step === last} onClick={() => jump(step + 1)} aria-label="Nét sau">→</button>
      </div>
    </section>
    <section>
      <h2>Cấu tạo chữ</h2>
      <p>{shape.layout} · Bộ thủ <strong lang="zh-CN">{shape.radical}</strong></p>
      <div className={styles.parts}>{shape.parts.map((part) =>
        <button key={part.steps[0]} aria-pressed={active === part} onClick={() => jump(part.steps[0] - 1)}>
          <strong lang="zh-CN">{part.name}</strong> nét {part.steps.join(', ')}
        </button>)}</div>
      <p>{rule(shape)}</p>
      <div className={styles.steps}>{ink.types.map((_, i) =>
        <button key={i} aria-current={i === step ? 'step' : undefined} onClick={() => jump(i)}>{strokeLabel(ink, i)}</button>)}</div>
    </section>
  </div>;
}

async function readData<T>(file: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(`/lessons/hsk4-writing/${file}.json`, { signal });
  if (!response.ok) throw new Error();
  return response.json();
}

export default function Hsk4WordGuide({ lesson, word, back, speech, meaning, pinyin }: {
  lesson: Hsk4Lesson; word: Hsk4Word; back: () => void; speech: ChineseSpeech; meaning: boolean; pinyin: boolean;
}) {
  const [selected, setSelected] = useState(0);
  const [data, setData] = useState<Data>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const chars = Array.from(word.hanzi).filter((x) => /\p{Script=Han}/u.test(x));
  const char = chars[selected];
  const example = lesson.sections.flatMap((s) => s.lines).find((line) => line.hanzi.includes(word.hanzi));

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    Promise.all([
      readData<Data['ink']>(String(lesson.lessonNumber), signal),
      readData<Data['shapes']>('components', signal),
    ]).then(([ink, shapes]) => { if (!signal.aborted) setData({ ink, shapes }); })
      .catch(() => { if (!signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [lesson.lessonNumber, attempt]);

  return <article className={styles.card}>
    <button className={styles.returnLink} onClick={back}>← Trở lại bài {lesson.lessonNumber}</button>
    <div className={styles.header}>
      <div>
        <h1 lang="zh-CN">{word.hanzi} <SpeakButton speech={speech} text={word.hanzi} pinyin={word.pinyin} label="Nghe từ" /></h1>
        {pinyin && <div className={styles.pinyin}>{word.pinyin}</div>}
        {meaning && <p>{word.meaningVi}</p>}
      </div>
      <div className={styles.actions}>
        <button className="lx-button lx-button-ghost" onClick={() => openQuickDictionaryLookup(word.hanzi, { ...word, hskLevel: 4 })}>Tra từ điển</button>
        <Link href={`/writing?chars=${encodeURIComponent(chars.join(''))}`} className="lx-button">Luyện viết · In A4</Link>
      </div>
    </div>
    <nav className={styles.parts} aria-label="Chọn chữ để tập viết">
      {chars.map((c, i) => <button key={i} onClick={() => setSelected(i)} aria-pressed={selected === i}>
        <strong lang="zh-CN">{c}</strong> Chữ {i + 1}
      </button>)}
    </nav>
    {data?.ink[char] && data.shapes[char]
      ? <StrokeGuide key={selected} char={char} ink={data.ink[char]} shape={data.shapes[char]} />
      : failed || data
        ? <button className={styles.returnLink} onClick={() => { setFailed(false); setData(undefined); setAttempt(attempt+1); }}>Chưa tải được nét chữ. Thử lại</button>
        : <p role="status">Đang tải nét chữ…</p>}
    {example && <section className={styles.summary}>
      <strong>Ví dụ trong bài</strong>
      <p className={styles.chinese} lang="zh-CN">{example.hanzi}</p>
      {pinyin && <p className={styles.pinyin}>{example.pinyin}</p>}
      {meaning && <p>{example.meaningVi}</p>}
    </section>}
  </article>;
}
