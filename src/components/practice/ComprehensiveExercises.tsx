'use client';

import { Fragment, type ReactNode } from 'react';
import type { ComprehensiveLesson } from '../../data/comprehensiveTypes';
import Hsk3ImageCrop from './Hsk3ImageCrop';
import styles from './ComprehensiveExercises.module.css';

type Attempt = { fields: Record<string, string>; checked: boolean };
export type ComprehensiveAttempts = Record<string, Attempt>;

const empty: Attempt = { fields: {}, checked: false };
const clean = (value: string) => value.normalize('NFKC').replace(/[\s\p{P}]/gu, '');
const pageLabel = (page: number) => String(page).padStart(3, '0');

function fillBlanks(text: string, control: (slot: number) => ReactNode) {
  return text.split('_').map((part, i) => (
    <Fragment key={i}>{i > 0 && control(i - 1)}{part}</Fragment>
  ));
}

function BookPicture({ lesson, picture }: {
  lesson: number;
  picture: ComprehensiveLesson['pictures'][number];
}) {
  if ('art' in picture) {
    return <Hsk3ImageCrop crop={picture} className={styles.photo} />;
  }
  const [page, x, y, width, height] = picture.crop;
  return (
    <div role="img" aria-label={picture.alt} className={styles.photo} style={{
      aspectRatio: `${width} / ${height}`,
      backgroundImage: `url("/lessons/hsk2-lesson${lesson}/page-${pageLabel(page)}.jpg")`,
      backgroundSize: `${124000 / width}% ${175200 / height}%`,
      backgroundPosition: `${100 * x / (1240 - width)}% ${100 * y / (1752 - height)}%`,
    }} />
  );
}

function Actions({ attempt, update, results, pictures = false }: {
  attempt: Attempt;
  update: (attempt: Attempt) => void;
  results: (boolean | null)[];
  pictures?: boolean;
}) {
  const completed = results.filter(result => result !== null).length;
  const total = results.length;
  const matched = results.filter(Boolean).length;
  if (!attempt.checked) {
    return (
      <div className={styles.actions}>
        <button className="lx-button lx-button-sm" type="button" disabled={completed < total}
          onClick={() => update({ ...attempt, checked: true })}>
          Kiểm tra ({completed}/{total})
        </button>
      </div>
    );
  }
  return (
    <div className={styles.actions}>
      <strong role="status">{pictures ? 'Khớp mẫu' : 'Đúng'} {matched}/{total}</strong>
      <button type="button" className="lx-button lx-button-sm" onClick={() => update({ ...attempt, checked: false })}>
        Sửa bài
      </button>
      <button type="button" className="lx-button lx-button-ghost lx-button-sm" onClick={() => update(empty)}>
        Làm lại
      </button>
      {pictures && matched < total && <small>Mỗi tranh có thể có nhiều cách diễn đạt. Câu chưa khớp mẫu vẫn có thể đúng.</small>}
    </div>
  );
}

export default function ComprehensiveExercises({
  level, lesson, data, attempts, onChange, showMeaning,
}: {
  level: 2 | 3;
  lesson: number;
  data: ComprehensiveLesson;
  attempts: ComprehensiveAttempts;
  onChange: (next: ComprehensiveAttempts) => void;
  showMeaning: boolean;
}) {
  const { startPage, banks, pictures } = data;
  const last = pictures[pictures.length - 1];
  const lastPage = 'page' in last ? last.page : last.crop[0];
  const pictureAttempt = attempts.pictures ?? empty;
  const updatePictures = (next: Attempt) => onChange({ ...attempts, pictures: next });
  const pictureResults = pictures.map(({ samples }, i) => {
    const values = samples[0].map((_, slot) => clean(pictureAttempt.fields[`${i}-${slot}`] ?? ''));
    if (!values.every(Boolean)) return null;
    return samples.some(variant => variant.every((answers, slot) => answers.includes(values[slot])));
  });

  return (
    <section className={styles.root} aria-label="Bài tập tổng hợp trong giáo trình">
      <div className="tb-section-ribbon-row">
        <div className="tb-section-ribbon">
          <span className="tb-ribbon-zh" lang="zh-CN">综合练习</span>
          <span className="tb-ribbon-en">Bài tập tổng hợp</span>
        </div>
        <small>Giáo trình · tr. {pageLabel(startPage)}{lastPage !== startPage && '–' + pageLabel(lastPage)}</small>
      </div>

      <h3 className={styles.heading}><span lang="zh-CN">选词填空。</span> Chọn từ thích hợp điền vào chỗ trống.</h3>
      {banks.map(({ words, rows }, bank) => {
        const attempt = attempts[bank] ?? empty;
        const update = (next: Attempt) => onChange({ ...attempts, [bank]: next });
        const results = rows.map((row, i) => attempt.fields[i] ? attempt.fields[i] === row.answer : null);
        const first = bank * 5 + 1;
        return (
          <section key={bank} className={styles.bank} aria-label={`Chọn từ, câu ${first} đến ${first + 4}`}>
            <div className={styles.words}>
              {words.map((word, i) => (
                <span key={word}><b>{'ABCDE'[i]}</b><span lang="zh-CN">{word}</span></span>
              ))}
            </div>
            {rows.map(({ text, note }, i) => (
              <div key={i} className={styles.row}>
                <b>({first + i})</b>
                <div>
                  <div lang="zh-CN" className={styles.prompt}>
                    {fillBlanks(text, () => (
                      <select aria-label={`Câu ${first + i}, chọn từ`}
                        disabled={attempt.checked} value={attempt.fields[i] ?? ''}
                        data-match={attempt.checked ? results[i] : undefined}
                        onChange={e => update({ fields: { ...attempt.fields, [i]: e.target.value }, checked: false })}>
                        <option value="">＿＿＿</option>
                        {words.map((word, j) => <option key={word} value={word}>{'ABCDE'[j]}　{word}</option>)}
                      </select>
                    ))}
                  </div>
                  {attempt.checked && <small className={results[i] ? styles.match : styles.miss}>
                    {results[i] ? '✓ Đúng' : 'Chưa đúng'}
                  </small>}
                  {note && <aside className={styles.note}>
                    <strong lang="zh-CN">小语助力</strong> <span lang="zh-CN">{note.zh}</span>
                    {showMeaning && <div>{note.vi}</div>}
                  </aside>}
                </div>
              </div>
            ))}
            <Actions attempt={attempt} update={update} results={results} />
          </section>
        );
      })}

      <h3 className={styles.heading}>
        <span lang="zh-CN">用本课新学的词语和语言点描述图片。</span>{' '}
        Dùng từ ngữ và ngữ pháp đã học trong bài để miêu tả tranh.
      </h3>
      <div className={level === 2 ? styles.grid : styles.stack}>
        {pictures.map((picture, i) => (
          <div key={i} className={styles.card} role="group" aria-label={`Tranh ${i + 1}`}>
            <BookPicture picture={picture} lesson={lesson} />
            <div>
              <div lang="zh-CN" className={styles.prompt}>
                {fillBlanks(picture.text, slot => {
                  const key = `${i}-${slot}`;
                  const value = pictureAttempt.fields[key] ?? '';
                  return (
                    <input type="text" lang="zh-CN" autoComplete="off" spellCheck={false}
                      aria-label={`Tranh ${i + 1}, ô ${slot + 1}`} value={value}
                      style={{ width: `${Math.max(5, Array.from(value).length + 1.5)}em` }}
                      readOnly={pictureAttempt.checked}
                      onChange={e => updatePictures({
                        fields: { ...pictureAttempt.fields, [key]: e.target.value }, checked: false,
                      })} />
                  );
                })}
              </div>
              {pictureAttempt.checked && <small className={pictureResults[i] ? styles.match : styles.miss}>
                {pictureResults[i] ? '✓ Khớp mẫu' : 'Chưa khớp mẫu'}
              </small>}
            </div>
          </div>
        ))}
      </div>
      <Actions pictures attempt={pictureAttempt} update={updatePictures} results={pictureResults} />
    </section>
  );
}
