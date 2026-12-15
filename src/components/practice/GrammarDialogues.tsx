'use client';

import { Fragment } from 'react';
import type { DialoguePractice } from '../../data/hsk2Types';
import Icon from '../ui/Icon';
import styles from './GrammarDialogues.module.css';

type Attempt = { fields: Record<string, string>; checked: boolean };
export type DialogueAttempts = Record<string, Attempt>;

const empty: Attempt = { fields: {}, checked: false };
const normalize = (value: string) => value.normalize('NFKC').replace(/[\s\p{P}]/gu, '');

export default function GrammarDialogues({
  practice, attempt = empty, onChange, showPinyin, showMeaning,
}: {
  practice: DialoguePractice;
  attempt?: Attempt;
  onChange: (next: Attempt) => void;
  showPinyin: boolean;
  showMeaning: boolean;
}) {
  const { fields, checked } = attempt;
  const { items, page } = practice;
  const results = items.map(({ accepted }, row) => accepted.map((choices, slot) => {
    const value = normalize(fields[`${row}-${slot}`] ?? '');
    return value ? choices.some(choice => normalize(choice) === value) : null;
  }));
  const complete = results.filter(row => row.every(value => value !== null)).length;
  const matches = results.filter(row => row.every(Boolean)).length;

  return (
    <section className="tb-grammar-practice-box" aria-label="Hoàn thành hội thoại">
      <div className={styles.header}>
        <div>
          <span className="tb-red-square" aria-hidden="true" />
          <strong lang="zh-CN">完成对话。</strong>{' '}
          <span lang="en">Complete the dialogues.</span>
        </div>
        <small>Giáo trình · tr. {page}</small>
      </div>
      <p className={styles.instructions}>Điền chữ Hán vào chỗ trống để hoàn thành hội thoại.</p>
      <div className="tb-gp-items">
        {items.map(({ turns, cue }, row) => {
          let slot = 0;
          const matched = results[row].every(Boolean);
          return (
            <div key={row} className={styles.card} role="group" aria-label={`Hội thoại ${row + 1}`}>
              <div className={styles.number}>{row + 1}</div>
              <div className={styles.lines}>
                {turns.map(({ zh, pinyin, vi }, index) => {
                  const speaker = index % 2 === 0 ? 'A' : 'B';
                  const onlyBlank = !normalize(zh);
                  return (
                    <div className={styles.line} key={index}>
                      <strong className={styles.speaker}>{speaker}</strong>
                      <div>
                        <div lang="zh-CN" className={styles.chinese}>
                          {zh.split('_').map((part, i) => {
                            if (!i) return part;
                            const gap = slot++;
                            const name = `${row}-${gap}`;
                            return (
                              <Fragment key={i}>
                                <input
                                  type="text" lang="zh-CN" autoComplete="off" spellCheck={false}
                                  className={onlyBlank ? styles.full : styles.blank}
                                  aria-label={`Hội thoại ${row + 1}, lượt ${speaker}, ô ${gap + 1}`}
                                  value={fields[name] ?? ''}
                                  readOnly={checked}
                                  data-match={checked ? results[row][gap] : undefined}
                                  onChange={e => onChange({
                                    fields: { ...fields, [name]: e.target.value }, checked: false,
                                  })}
                                />
                                {part}
                              </Fragment>
                            );
                          })}
                        </div>
                        {!onlyBlank && showPinyin && <div className="tb-ex-py">{pinyin}</div>}
                        {!onlyBlank && showMeaning && <div className="tb-ex-vi">{vi}</div>}
                      </div>
                    </div>
                  );
                })}
                {cue && <div className={styles.cue}>Dùng <span lang="zh-CN">{cue}</span></div>}
                {checked && (
                  <div className={matched ? styles.match : styles.retry}>
                    {matched ? '✓ Khớp mẫu' : 'Chưa khớp mẫu'}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="tb-ex-actions">
        {!checked ? (
          <button type="button" className="lx-button lx-button-sm"
            disabled={complete < items.length} onClick={() => onChange({ fields, checked: true })}>
            <Icon name="check" size={15} />
            Kiểm tra ({complete}/{items.length})
          </button>
        ) : (
          <>
            <strong role="status">Khớp mẫu {matches}/{items.length} hội thoại</strong>
            <button type="button" className="lx-button lx-button-sm" onClick={() => onChange({ fields, checked: false })}>
              Sửa bài
            </button>
            <button type="button" className="lx-button lx-button-ghost lx-button-sm" onClick={() => onChange(empty)}>
              Làm lại
            </button>
          </>
        )}
      </div>
      {checked && matches < items.length && (
        <p className={styles.instructions}>Hội thoại có thể có nhiều cách trả lời. Câu chưa khớp mẫu vẫn có thể đúng.</p>
      )}
    </section>
  );
}
