'use client';

import type { Hsk4Section } from '../../data/hsk4Catalog';
import styles from './Hsk4Lesson.module.css';

export type GrammarAttempt = { choice?: number; order: number[]; checked?: boolean; reveal?: boolean };

// Thứ tự cố định khi quay lại bài khóa. Các cụm trùng chữ vẫn chọn được độc lập.
function shuffled(parts: string[]) {
  const ids = parts.map((_, i) => i);
  let seed = Array.from(parts.join('')).reduce((n, ch) => n + ch.charCodeAt(0), 0);
  for (let i = ids.length - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % i;
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids;
}

export default function Hsk4GrammarPractice({ grammar, attempt, update, meaning }: {
  grammar: Hsk4Section['grammar'];
  attempt: GrammarAttempt;
  update: (next: GrammarAttempt) => void;
  meaning: boolean;
}) {
  const { prompt, choices, answer, parts, meaningVi } = grammar.practice;
  const { choice, order, checked, reveal } = attempt;
  const sentence = parts.join('');
  const correct = order.map(i => parts[i]).join('') === sentence;
  const done = checked && correct;
  const score = Number(choice === answer) + Number(Boolean(done));

  function setOrder(next: number[]) {
    update({ ...attempt, order: next, checked: false, reveal: false });
  }

  return <section className={styles.practice} aria-label="Bài tập ngữ pháp">
    <div className={styles.wordHeading}>
      <h3>Bài tập ngữ pháp</h3>
      <strong aria-live="polite">Đúng {score}/2</strong>
    </div>
    <p className={styles.practiceNote}>Bài tập bổ sung của DoDo</p>
    <fieldset className={styles.task}>
      <legend>1. Chọn từ hoặc cụm từ điền vào chỗ trống</legend>
      <p lang="zh-CN">{choice === answer ? prompt.replace('＿＿', choices[answer]) : prompt}</p>
      <div className={styles.pieces}>
        {choices.map((text, i) => <button type="button" lang="zh-CN" key={text}
          aria-pressed={choice === i} disabled={choice === answer}
          data-status={choice === i ? (i === answer ? 'yes' : 'no') : undefined}
          onClick={() => update({ ...attempt, choice: i })}>{text}</button>)}
      </div>
      {choice !== undefined && <div role="status" data-status={choice === answer ? 'yes' : 'no'}>
        {choice === answer ? 'Chính xác!' : `Chưa đúng. Thử lại theo mẫu “${grammar.form}”.`}
      </div>}
    </fieldset>
    <fieldset className={styles.task}>
      <legend>2. Sắp xếp các cụm từ thành câu</legend>
      {meaning && <p>{meaningVi}</p>}
      <div className={`${styles.pieces} ${styles.assembled}`} aria-label="Câu của bạn">
        {!order.length && <span>Chọn các cụm từ bên dưới để ghép câu.</span>}
        {order.map(i => <button type="button" key={i} lang="zh-CN" title="Bấm để bỏ cụm này"
          disabled={done} onClick={() => setOrder(order.filter(id => id !== i))}>{parts[i]}</button>)}
      </div>
      {!done && <div className={styles.pieces}>
        {shuffled(parts).map(i => <button type="button" key={i} lang="zh-CN" disabled={order.includes(i)}
          onClick={() => setOrder([...order, i])}>{parts[i]}</button>)}
      </div>}
      {checked && <div role="status" data-status={correct ? 'yes' : 'no'}>
        {correct ? 'Chính xác!' : 'Thứ tự chưa khớp câu mẫu. Chọn lại một cụm trong câu để bỏ ra.'}
      </div>}
      {reveal && <p lang="zh-CN">{sentence}</p>}
      {!done && <div className={styles.actions}>
        <button type="button" className="lx-button" disabled={order.length !== parts.length}
          onClick={() => update({ ...attempt, checked: true })}>Kiểm tra</button>
        <button type="button" className={styles.returnLink} disabled={!order.length} onClick={() => setOrder([])}>Xếp lại</button>
        {checked && !reveal && <button type="button" className={styles.returnLink}
          onClick={() => update({ ...attempt, reveal: true })}>Xem câu mẫu</button>}
      </div>}
    </fieldset>
    {(choice !== undefined || order.length > 0) && <button type="button" className={styles.returnLink}
      onClick={() => update({ order: [] })}>Làm lại cả hai câu</button>}
  </section>;
}
