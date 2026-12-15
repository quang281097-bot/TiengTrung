'use client';

import AnswerHint from './AnswerHint';
import { useState } from 'react';
import type { LessonWarmup as WarmupData, WarmupMatch, WarmupPractice, WarmupTerm } from '../../data/lessonWarmup';
import { openQuickDictionaryLookup } from '../../lib/quickLookup';
import type { ChineseSpeech } from '../../lib/useChineseSpeech';
import Icon from '../ui/Icon';
import IllustrationPanel from './IllustrationPanel';
import SpeakButton from './SpeakButton';
import styles from './LessonWarmup.module.css';

type Display = { showPinyin: boolean; showMeaning: boolean; speech: ChineseSpeech };
const letter = (index: number) => String.fromCharCode(65 + index);

function Term({ term: [hanzi, pinyin, meaning], display }: { term: WarmupTerm; display: Display }) {
  return (
    <span className={styles.term}>
      <strong lang="zh-CN">{hanzi}</strong>
      {display.showPinyin && <span className={styles.pinyin}>{pinyin}</span>}
      {display.showMeaning && <span className={styles.meaning}>{meaning}</span>}
    </span>
  );
}

function Match({ exercise, display, part }: { exercise: WarmupMatch; display: Display; part: number }) {
  const { words, items, diagram } = exercise;
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [graded, setGraded] = useState(false);
  const count = Object.keys(picks).length;
  const score = items.filter((item, i) => picks[i] === item.answer).length;

  return (
    <section className={styles.exercise}>
      <h3>{part}. {exercise.title}</h3>
      <div className={styles.bank} data-size={words.length}>
        {words.map((term, i) => {
          const [hanzi, pinyin, meaningVi] = term;
          return (
            <div key={hanzi} className={styles.word}>
              <button type="button" title={`Tra từ ${hanzi}`} className={styles.lookup}
                onClick={() => openQuickDictionaryLookup(hanzi, { hanzi, pinyin, meaningVi })}>
                <b>{letter(i)}</b>
                <Term term={term} display={display} />
              </button>
              <SpeakButton speech={display.speech} text={hanzi} pinyin={pinyin} small
                speakKey={`warmup-${part}-word-${i}`} label={`Nghe ${hanzi}`} />
            </div>
          );
        })}
      </div>
      {diagram && (
        <div className={styles.diagram}>
          <IllustrationPanel {...diagram} />
          <svg viewBox="0 0 100 66" aria-hidden="true">
            {items.map(({ pin }, i) => {
              if (!pin) return null;
              const [x, y, labelX, labelY] = pin;
              return (
                <g key={i}>
                  <line x1={x} y1={y * .66} x2={labelX} y2={labelY * .66} />
                  <circle cx={x} cy={y * .66} r="1.5" />
                  <circle className={styles.marker} cx={labelX} cy={labelY * .66} r="4" />
                  <text x={labelX} y={labelY * .66 + 1.6} textAnchor="middle">{i + 1}</text>
                </g>
              );
            })}
          </svg>
        </div>
      )}
      <div className={styles.items} data-size={items.length}>
        {items.map(({ answer, picture, prompt }, i) => {
          const correct = picks[i] === answer;
          return (
            <div key={i} className={styles.item} data-result={graded ? (correct ? 'right' : 'wrong') : undefined}>
              {typeof picture === 'string' ? (
                <div className={styles.arrow} role="img" aria-label={picture === 'left' ? 'Mũi tên sang trái' : 'Mũi tên sang phải'}>
                  <Icon name={picture === 'left' ? 'arrow-left' : 'arrow-right'} size={60} strokeWidth={3} />
                </div>
              ) : picture && <IllustrationPanel {...picture} className={styles.picture} />}
              {prompt && <Term term={prompt} display={display} />}
              <label className={styles.choice}>
                <b>{i + 1}</b>
                <span aria-hidden="true" className={styles.selection}>
                  {picks[i] ? <span lang="zh-CN">{picks[i]}</span> : 'Chọn từ'}
                  <Icon name="chevron-down" size={15} />
                </span>
                <select value={picks[i] ?? ''} aria-label={`Phần ${part}, ô ${i + 1}`} disabled={graded}
                  onChange={event => setPicks({ ...picks, [i]: event.currentTarget.value })}>
                  <option value="" disabled>Chọn từ</option>
                  {words.map(([word], k) => <option key={word} lang="zh-CN" value={word}>{letter(k)} · {word}</option>)}
                </select>
              </label>
              {graded && <strong className={styles.result}>
                {correct ? '✓ Đúng' : '✗ Chưa đúng'}
                </strong>}
                <AnswerHint key={graded ? 'review' : 'practice'}><span lang="zh-CN">{answer}</span></AnswerHint>
            </div>
          );
        })}
      </div>
      <div className="tb-ex-actions">
        {graded ? (
          <button type="button" className="lx-button lx-button-ghost" onClick={() => { setPicks({}); setGraded(false); }}>
            <Icon name="rotate" size={15} /> Làm lại
          </button>
        ) : (
          <button type="button" className="lx-button" disabled={count !== items.length} onClick={() => setGraded(true)}>
            Kiểm tra
          </button>
        )}
        <span className="tb-ex-status-pill" role="status">
          {graded ? `Đúng ${score}/${items.length} câu` : `Đã chọn ${count}/${items.length}`}
        </span>
      </div>
    </section>
  );
}

function Practice({ exercise, display }: { exercise: WarmupPractice; display: Display }) {
  const { questions, pictures, columns, title } = exercise;
  return (
    <section className={styles.exercise}>
      <h3>2. {title}</h3>
      <div className={styles.questions} data-survey={!!columns}>
        {questions.map((question, i) => {
          const picture = pictures?.[i];
          return (
            <div key={question[0]} className={styles.question}>
              {picture && <IllustrationPanel {...picture} className={styles.picture} />}
              <div className={styles.prompt}>
                <Term term={question} display={display} />
                <SpeakButton speech={display.speech} text={question[0]} pinyin={question[1]} small
                  speakKey={`warmup-question-${i}`} label={`Nghe câu ${i + 1}`} />
              </div>
              {columns ? (
                <div className={styles.survey}>
                  {columns.map(column => (
                    <label key={column}>{column}
                      <input lang="zh-CN" aria-label={`${question[0]} · ${column}`} />
                    </label>
                  ))}
                </div>
              ) : (
                <textarea aria-label={`Trả lời câu ${i + 1} · ${question[0]}`} lang="zh-CN" rows={2}
                  placeholder="Viết câu trả lời bằng tiếng Trung…" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function LessonWarmup({ exercises, stopTrack, speech, showPinyin, showMeaning }: Display & {
  exercises: WarmupData;
  stopTrack: () => void;
}) {
  const display: Display = {
    showPinyin, showMeaning,
    speech: { ...speech, speak(items, options) { stopTrack(); speech.speak(items, options); } },
  };
  return (
    <section className={styles.warmup} aria-label="Khởi động">
      <div className="tb-section-ribbon-row">
        <div className="tb-section-ribbon">
          <span className="tb-ribbon-zh" lang="zh-CN">热身</span>
          <span className="tb-ribbon-en">Khởi động · Warm-Up</span>
        </div>
      </div>
      {exercises.map((exercise, i) => 'words' in exercise
        ? <Match key={i} part={i + 1} exercise={exercise} display={display} />
        : <Practice key={i} exercise={exercise} display={display} />)}
    </section>
  );
}
