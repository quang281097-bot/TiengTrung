'use client';

import Image from 'next/image';
import { useState, type ReactNode } from 'react';
import type { Hsk4Lesson, Hsk4Options } from '../../data/hsk4Catalog';
import styles from './Hsk4Lesson.module.css';

const letter = (i: number) => String.fromCharCode(65 + i);
type Blank = (i: number) => ReactNode;

function Match({ exercise, title, paragraph, children }: {
  exercise: Hsk4Options;
  title: string;
  paragraph?: boolean;
  children: (blank: Blank) => ReactNode;
}) {
  const { choices, answers } = exercise;
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [graded, setGraded] = useState(false);
  const total = answers.length;
  const score = answers.filter((answer, i) => picks[i] === answer).length;
  const count = Object.keys(picks).length;

  function blank(i: number) {
    const correct = picks[i] === answers[i];
    return <span className={styles.blank} data-result={graded ? (correct ? 'right' : 'wrong') : undefined}>
      <select aria-label={`${title}, ô ${i + 1}`} value={picks[i] ?? ''} disabled={graded}
        lang="zh-CN" onChange={(event) => setPicks({ ...picks, [i]: Number(event.target.value) })}>
        <option disabled value="">{i + 1} · …</option>
        {choices.map((word, k) => <option key={word} value={k}>{letter(k)}{!paragraph && ' · ' + word}</option>)}
      </select>
      {graded && <strong>{correct ? '✓' : '✗ ' + choices[answers[i]]}</strong>}
      {paragraph && picks[i] !== undefined && (!graded || correct) && <span>{choices[picks[i]]}</span>}
    </span>;
  }

  return <section className={styles.exercise}>
    <h3>{title}</h3>
    {paragraph && <ol className={styles.bank} type="A" lang="zh-CN">
      {choices.map((word) => <li key={word}>{word}</li>)}
    </ol>}
    {children(blank)}
    <div className={styles.actions}>
      {graded
        ? <button className="lx-button lx-button-ghost" onClick={() => { setPicks({}); setGraded(false); }}>Làm lại</button>
        : <button className="lx-button" disabled={count < total} onClick={() => setGraded(true)}>Kiểm tra</button>}
      <span role="status">{graded ? `Đúng ${score}/${total} câu` : `Đã chọn ${count}/${total}`}</span>
    </div>
  </section>;
}

function Photo({ n, index, prompt }: { n: number; index: number; prompt?: string }) {
  const base = `/lessons/hsk4-practice/${n}`;
  if (prompt) {
    return <Image unoptimized src={`${base}-sentence-${index + 1}.webp`}
      width={280} height={190} alt={`Tranh đặt câu với ${prompt}`} />;
  }
  return <Image unoptimized src={`${base}-warm-${index + 1}.webp?v=cast-1`}
    className={styles.warmupImage} width={408} height={304} alt={`Hình khởi động ${index + 1}`} />;
}

export function Warmup({ lesson, meaning }: { lesson: Hsk4Lesson; meaning: boolean }) {
  const { lessonNumber: n, goals, warmup } = lesson;
  return <article className={styles.card}>
    <section className={styles.goals}>
      <h2>Mục tiêu bài học</h2>
      <ol>{goals.map((goal) => <li key={goal}>{goal}</li>)}</ol>
    </section>
    <h2>Khởi động <small lang="zh-CN">热身</small></h2>
    <Match title={warmup.flavors ? '1. Chọn tên món ăn trong từng hình' : '1. Chọn từ phù hợp với từng hình'} exercise={warmup}>
      {(blank) => <div className={styles.photos}>{warmup.answers.map((_, i) =>
        <div key={i}><Photo n={n} index={i} />{blank(i)}</div>)}</div>}
    </Match>
    {warmup.flavors && <Match title="Chọn hương vị đặc trưng của mỗi món" exercise={warmup.flavors}>
      {(blank) => <div className={styles.photos}>{warmup.answers.map((_, i) =>
        <div key={i}><Photo n={n} index={i} />{blank(i)}</div>)}</div>}
    </Match>}
    <section className={styles.exercise}>
      <h3>2. Hỏi đáp theo cặp</h3>
      <p>Thay phiên hỏi và trả lời theo trải nghiệm của bạn.</p>
      <div className={styles.groups}>
        {warmup.prompts.map((q, i) => <label key={q.hanzi}>
          <span lang="zh-CN" className={styles.chinese}>{i + 1}. {q.hanzi}</span>
          {meaning && <span className={styles.translation}>{q.meaningVi}</span>}
          <textarea aria-label={`Trả lời câu ${i + 1}`} rows={2} placeholder="Ghi ý trả lời bằng tiếng Trung…" />
        </label>)}
      </div>
    </section>
  </article>;
}

function Sentence({ n, index, prompt, example }: { n: number; index: number; prompt: string; example: string }) {
  const [value, setValue] = useState('');
  return <div>
    <Photo n={n} index={index} prompt={prompt} />
    <strong className={styles.chinese} lang="zh-CN">{index + 1}. {prompt}</strong>
    <textarea lang="zh-CN" value={value} aria-label={`Đặt câu với ${prompt}`} rows={2}
      onChange={(event) => setValue(event.target.value)} placeholder="Viết câu của bạn…" />
    {value.trim() && <p role="status">{value.includes(prompt) ? 'Đã dùng từ gợi ý.' : `Nhớ dùng từ ${prompt} trong câu.`}</p>}
    <details><summary>Xem câu tham khảo</summary><p lang="zh-CN">{example}</p></details>
  </div>;
}

export function Comprehensive({ lesson }: { lesson: Hsk4Lesson }) {
  const { banks, paragraph, pictures, examples, pages, editorNote } = lesson.comprehensive;
  return <article className={styles.card}>
    <span className={styles.kicker}>综合练习 · Giáo trình HSK {lesson.volume} · Trang {pages.join('–')}</span>
    <h2>Luyện tập tổng hợp</h2>
    {editorNote && <details className={styles.listening}>
      <summary>Ghi chú biên tập</summary><p>{editorNote}</p>
    </details>}
    {banks.map((bank, k) => <Match key={k} title={k ? '1B. Điền từ vào hội thoại' : '1A. Chọn từ điền vào câu'} exercise={bank}>
      {(blank) => <ol className={styles.fill} start={1 + k * banks[0].questions.length}>
        {bank.questions.map((q, i) => {
          const [left, right] = q.split('~');
          return <li key={q} lang="zh-CN">{left}{blank(i)}{right}</li>;
        })}
      </ol>}
    </Match>)}
    <Match title="2. Chọn phương án hoàn thành đoạn văn" exercise={paragraph} paragraph>
      {(blank) => <p className={styles.paragraph} lang="zh-CN">{paragraph.text.split('~').map((part, i) =>
        <span key={i}>{i > 0 && blank(i - 1)}{part}</span>)}</p>}
    </Match>
    <section className={styles.exercise}>
      <h3>3. Nhìn tranh và đặt câu với từ gợi ý</h3>
      <div className={styles.photos}>
        {pictures.map((prompt, i) => <Sentence key={prompt} n={lesson.lessonNumber} index={i} prompt={prompt} example={examples[i]} />)}
      </div>
    </section>
  </article>;
}
