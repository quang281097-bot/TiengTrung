'use client';

import AnswerHint from './AnswerHint';
import type { QuizItem } from '../../data/practiceData';
import Icon from '../ui/Icon';

export default function QuizQuestion({
  index,
  question,
  selected,
  onSelect,
  lang,
  translation,
  answerHint = false,
}: {
  index: number;
  question: Omit<QuizItem, 'id'>;
  selected: number | undefined;
  onSelect: (option: number) => void;
  lang?: string;
  translation?: string;
  answerHint?: boolean;
}) {
  const answered = selected !== undefined;
  const correct = selected === question.answer;
  const normalizeOption = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return trimmed;
    return trimmed.charAt(0).toLocaleUpperCase('vi-VN') + trimmed.slice(1);
  };

  return (
    <fieldset className="lx-question">
      <legend>
        <span className="lx-question-index">Câu {index + 1}</span>
        {lang ? <span lang={lang}>{question.prompt}</span> : question.prompt}
        {translation && <small lang="vi">{translation}</small>}
      </legend>

      <div className="lx-options">
        {question.options.map((option, i) => {
          const showCorrect = answered && i === question.answer && (!answerHint || correct);
          let state = '';
          if (answered) {
            if (showCorrect) state = ' is-correct';
            else if (i === selected) state = ' is-wrong';
            else state = ' is-dim';
          }
          return (
            <button
              key={option}
              type="button"
              className={`lx-option${state}`}
              onClick={() => onSelect(i)}
              disabled={answered}
              aria-pressed={selected === i}
            >
              <span className="lx-option-key" aria-hidden="true">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="lx-option-text" lang={lang}>{normalizeOption(option)}</span>
              {showCorrect && <Icon name="check" size={16} strokeWidth={2.2} />}
              {answered && i === selected && !correct && <Icon name="x" size={16} strokeWidth={2.2} />}
            </button>
          );
        })}
      </div>

      {answered && (
        <p className={`lx-feedback${correct ? ' is-correct' : ' is-wrong'}`} role="status">
          {correct ? 'Chính xác!' : answerHint ? 'Chưa đúng.' : (
            <>Chưa đúng. Đáp án là “<span lang={lang}>{normalizeOption(question.options[question.answer])}</span>”.</>
          )}
        </p>
      )}
      {answerHint && (
        <AnswerHint key={answered ? 'review' : 'practice'}>
          <strong>{String.fromCharCode(65 + question.answer)}. </strong>
          <span lang={lang}>{normalizeOption(question.options[question.answer])}</span>
        </AnswerHint>
      )}
    </fieldset>
  );
}
