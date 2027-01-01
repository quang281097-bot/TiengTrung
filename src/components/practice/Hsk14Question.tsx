import { memo } from 'react';
import Image from 'next/image';
import { pinyin } from 'pinyin-pro';
import { hanziLength, isPaperAnswerCorrect, type PaperQuestion } from '../../data/hsk14';

const letters = 'ABCDEF';
const instructions = {
  judge: 'Chọn đúng hoặc sai',
  pictures: 'Chọn tranh phù hợp',
  choice: 'Chọn đáp án đúng',
  match: 'Chọn câu tương ứng',
  fill: 'Điền từ vào chỗ trống',
  order: 'Sắp xếp từ thành câu',
  sequence: 'Sắp xếp ba câu theo thứ tự',
  character: 'Điền chữ Hán theo Pinyin',
  sentence: 'Dùng từ đã cho để đặt câu theo tranh',
  component: 'Chọn bộ phận còn thiếu của chữ Hán',
  cloze: 'Điền câu vào chỗ trống không đánh số',
  essay: 'Viết đoạn văn từ 80 chữ Hán',
};

function Chinese({ text, phonetic }: { text: string; phonetic: boolean }) {
  return <span className="h14-chinese" lang="zh-CN">
    {phonetic && /[\u4e00-\u9fff]/.test(text) && (
      <span className="h14-pinyin" lang="zh-Latn" aria-hidden="true" data-reading={pinyin(text)} />
    )}
    {text}
  </span>;
}

function feedback(q: PaperQuestion) {
  const key = q.answers[0];
  const option = q.options?.[letters.indexOf(key)];
  const [passage, statement] = q.prompt?.split('★') ?? [];
  switch (q.kind) {
    case 'judge':
      return key === '√'
        ? 'Nội dung phù hợp với ' + (q.image ? 'hình minh họa.' : q.transcript || !statement ? 'đoạn nghe.' : 'thông tin trong bài.')
        : 'Nội dung không khớp với ' + (q.image ? 'hình minh họa.' : q.transcript || !statement ? 'đoạn nghe.' : 'thông tin trong bài.');
    case 'essay':
      return 'Bài viết cần kể về chuyến đi đáng nhớ nhất, có ít nhất 80 chữ Hán, diễn đạt mạch lạc và đúng ngữ pháp.';
    case 'component':
      return 'Ghép phần ' + option + ' vào hình để được từ “' + ['写字', '这样', '房间', '小时', '没有'][q.number - 51] + '”.';
    case 'cloze':
      return 'Vị trí ' + q.number + ' cần điền “' + option + '”. Hãy đọc lại hai vế trước và sau chỗ trống.';
    case 'fill':
      return 'Câu hoàn chỉnh sau khi điền ' + option + ' là “' + passage.replace('（）', option!) + '”';
    case 'match':
      return 'Đọc liền hai vế để kiểm tra ý nghĩa của cặp câu “' + passage + '” ↔ “' + option + '”';
    case 'character':
      return 'Thay phần phiên âm bằng chữ ' + key + ' để được “' + passage.replace(/（[^）]+）/, key) + '”';
    case 'sequence':
      return 'Đoạn văn sau khi sắp xếp là “' + [...key].map(c => q.options![letters.indexOf(c)]).join('，') + '。”';
    case 'order':
      return 'Đối chiếu vị trí chủ ngữ, động từ và các thành phần bổ nghĩa trong câu hoàn chỉnh.';
    case 'sentence':
      return 'Có thể có nhiều cách viết đúng. Câu cần dùng “' + passage + '”, đúng ngữ pháp và diễn tả được tranh.';
    case 'pictures':
      return 'Đối chiếu người, đồ vật và hành động trong tranh ' + key + ' với ' + (passage ? 'câu đã cho.' : 'nội dung nghe.');
    case 'choice': {
      const evidence = (q.transcript || passage || '').split(/[。！？★]/).find(line =>
        option && option.length >= 2 && line.includes(option) && !line.includes('问：'));
      return evidence ? 'Chi tiết có chứa “' + option + '” là “' + evidence + '”.'
        : 'Đối chiếu ý của “' + option + '” với ' + (passage ? 'đoạn văn.' : 'câu hỏi trong bài nghe.');
    }
  }
}

type Props = {
  code: string;
  q: PaperQuestion;
  answer: string;
  flagged: boolean;
  review: boolean;
  phonetic: boolean;
  selfMarked: number[];
  onChange: (n: number, value: string) => void;
  onFlag: (n: number) => void;
};

function Hsk14Question({ code, q, answer, flagged, review, phonetic, selfMarked, onChange, onFlag }: Props) {
  const n = q.number;
  const correct = review && isPaperAnswerCorrect(q, answer, selfMarked);
  const resultClass = correct ? 'is-correct' : 'is-wrong';
  const options = q.kind === 'judge' ? ['Đúng', 'Sai'] : q.options ?? [];
  const imageDir = '/hsk/papers/' + code + '/';
  const ordered = q.kind === 'sequence' || q.kind === 'order';
  const writing = q.kind === 'character' || q.kind === 'sentence';
  const tokens = q.kind === 'sequence' ? [...answer] : answer.split(' ').filter(Boolean);
  const inputLabel = 'Câu ' + n;
  const [text, question] = (q.prompt ?? '').split('★');
  const answerKey = q.answers.join(' / ');
  const hasAnswer = Boolean(answer.trim());
  const state = review ? (correct ? 'is-review-correct' : 'is-review-wrong') : hasAnswer ? 'is-answered' : '';

  return (
    <article id={'h14-q-' + n} data-question-number={n} aria-label={inputLabel}
      className={`hsk-q-card ${state} ${flagged ? 'is-flagged' : ''}`}>
      <div className="hsk-q-head">
        <div className="hsk-q-num-group">
          <span className="hsk-q-num">{n}</span>
          <strong className="h14-task">{instructions[q.kind]}</strong>
          {review && <span className={'hsk-status-tag ' + resultClass}>
            {!hasAnswer ? 'Bỏ trống' : correct ? 'Đúng' : 'Chưa đúng'}
          </span>}
        </div>
        {!review ? <button className={'hsk-flag-btn' + (flagged ? ' is-active' : '')}
          aria-label={'Đánh dấu câu ' + n} aria-pressed={flagged} onClick={() => onFlag(n)}>
          {flagged ? '★' : '☆'} <span>Đánh dấu</span>
        </button> : flagged && <span aria-label="Đã đánh dấu">★</span>}
      </div>
      {q.image && q.kind !== 'pictures' && (
        <Image className="h14-illustration" src={imageDir + q.image + '.webp'} width={295} height={180}
          unoptimized alt={'Tranh câu ' + n} />
      )}
      {text && <div className="hsk-q-prompt">
        <Chinese text={text.replace('（）', '（　　）')} phonetic={phonetic} />
        {question && <strong className="h14-prompt"><Chinese text={'★ ' + question} phonetic={phonetic} /></strong>}
      </div>}
      {q.kind === 'essay' ? <>
        <textarea lang="zh-CN" className="hsk-textarea" aria-label={inputLabel} readOnly={review}
          value={answer} maxLength={1200} onChange={e => onChange(n, e.target.value)} />
        <small>{hanziLength(answer)} chữ Hán · tối thiểu 80 chữ</small>
      </> : ordered ? (
        <>
          <div className={q.kind === 'order' ? 'hsk-word-chips' : 'h14-sequence'}>
            {options.map((option, i) => {
              const value = q.kind === 'sequence' ? letters[i] : option;
              const used = tokens.filter(x => x === value).length >=
                (q.kind === 'sequence' ? 1 : options.slice(0, i + 1).filter(x => x === value).length);
              return <button key={i} lang="zh-CN" disabled={review || used}
                className={'hsk-word-chip' + (used && !review ? ' is-used' : '')}
                onClick={() => onChange(n, [...tokens, value].join(q.kind === 'sequence' ? '' : ' '))}>
                {q.kind === 'sequence' && <b>{value}　</b>}{option}
              </button>;
            })}
          </div>
          <div className="hsk-writing-input-row">
            <output aria-label={'Thứ tự câu ' + n} className="hsk-text-input">
              {answer || (review ? 'Bỏ trống' : 'Chọn lần lượt các phần bên trên')}
            </output>
            {!review && <button className="hsk-btn hsk-btn-secondary hsk-btn-sm" disabled={!answer}
              onClick={() => onChange(n, tokens.slice(0, -1).join(q.kind === 'sequence' ? '' : ' '))}>Hoàn tác</button>}
          </div>
        </>
      ) : writing ? (
        <input className="hsk-text-input" lang="zh-CN" aria-label={inputLabel} readOnly={review}
          placeholder={review ? 'Bỏ trống' : q.kind === 'character' ? 'Nhập một chữ Hán' : 'Nhập câu tiếng Trung'}
          value={answer} maxLength={q.kind === 'character' ? 12 : 180} onChange={e => onChange(n, e.target.value)} />
      ) : (
        <div className={'hsk-options-grid' + (q.kind === 'pictures' ? ' h14-pictures' : '')}>
          {options.map((option, i) => {
            const value = q.kind === 'judge' ? ['√', '×'][i] : letters[i];
            const picked = answer === value;
            const color = review && q.answers.includes(value) ? 'is-correct' : picked ? (review ? 'is-wrong' : 'is-selected') : '';
            return (
              <button key={value} className={'hsk-option-btn ' + color} aria-pressed={picked}
                aria-disabled={review} onClick={() => { if (!review && !window.getSelection()?.toString()) onChange(n, picked ? '' : value); }}>
                <span className="hsk-option-letter">{value}</span>
                {q.kind === 'pictures' ? (
                  <Image width={220} height={160} unoptimized alt={'Tranh ' + value}
                    src={imageDir + q.image + ((q.offset ?? 0) + i) + '.webp'} />
                ) : q.kind === 'judge' ? option : <Chinese text={option} phonetic={phonetic && q.kind !== 'component'} />}
              </button>
            );
          })}
        </div>
      )}
      {!review && hasAnswer && ordered && <button className="hsk-flag-btn" onClick={() => onChange(n, '')}>Xếp lại</button>}
      {review && <div className="hsk-transcript-box">
        <strong className="hsk-transcript-head">{q.kind === 'essay' ? 'Bài viết' : (q.kind === 'sentence' ? 'Câu gợi ý' : 'Đáp án') + ' · ' + answerKey}
          {selfMarked.includes(n) && ' · Tự chấm'}</strong>
        {q.transcript && <>
          <strong className="hsk-transcript-head">Lời thoại</strong>
          <div className="hsk-transcript-line">
            {q.transcript.split(/(?=[男女问]：|★)/).map((line, i) => (
              <div key={i}><Chinese text={line} phonetic={phonetic} /></div>
            ))}
          </div>
        </>}
        {q.explanationVi && <p>{q.explanationVi}</p>}
        {(!q.explanationVi || q.kind === 'fill' || q.kind === 'cloze') && <p>{feedback(q)}</p>}
      </div>}
    </article>
  );
}

export default memo(Hsk14Question);
