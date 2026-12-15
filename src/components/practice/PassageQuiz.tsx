'use client';

import type { PassageActivities } from '../../data/hsk2Types';
import Icon from '../ui/Icon';
import QuizQuestion from './QuizQuestion';
import styles from './PassageQuiz.module.css';

type Part = 'listening' | 'reading';
type Answers = Partial<Record<Part, Record<number, number>>>;
export type LessonPassageAnswers = Record<number, Answers>;

export default function PassageQuiz({
  activities, answers = {}, onChange, narrative, showMeaning, playing, onPlay,
}: {
  activities: PassageActivities;
  answers?: Answers;
  onChange: (answers: Answers) => void;
  narrative: boolean;
  showMeaning: boolean;
  playing: boolean;
  onPlay: () => void;
}) {
  const { discussion } = activities;
  const trueFalse = activities.listening[0].options[0] === '对';
  const listeningHint = trueFalse
    ? 'Nghe hai lần rồi chọn đúng (对) hoặc sai (错).'
    : 'Nghe hai lần rồi chọn đáp án đúng cho mỗi câu.';
  const readingHint = narrative
    ? 'Đọc to bài khóa rồi chọn đáp án đúng.'
    : 'Phân vai đọc hội thoại rồi chọn đáp án đúng.';

  function renderPart(part: Part) {
    const questions = activities[part];
    if (!questions.length) return null;

    const listening = part === 'listening';
    const title = listening ? 'Nghe hiểu' : 'Đọc hiểu';
    const choices = answers[part] ?? {};
    const count = Object.keys(choices).length;
    const score = questions.filter((q, i) => choices[i] === q.answer).length;

    return (
      <section className={styles.part} aria-label={title}>
        <div className={styles.header}>
          <h3>
            <Icon name={listening ? 'headphones' : 'book'} size={20} />
            {title}
          </h3>
          <span className={styles.score} role="status">
            {count === questions.length
              ? `Đúng ${score}/${questions.length} câu`
              : `Đã chọn ${count}/${questions.length} câu`}
          </span>
          <div className={styles.actions}>
            {listening && (
              <button type="button" onClick={onPlay}>
                <Icon name={playing ? 'stop' : 'volume'} size={16} />
                {playing ? 'Tạm dừng' : 'Nghe lại'}
              </button>
            )}
            <button type="button" disabled={!count} aria-label={`Làm lại phần ${title.toLowerCase()}`}
              onClick={() => onChange({ ...answers, [part]: {} })}>
              <Icon name="rotate" size={16} />
              Làm lại
            </button>
          </div>
        </div>
        <p className={styles.hint}>{listening ? listeningHint : readingHint}</p>
        {questions.map((question, index) => (
          <QuizQuestion
            answerHint
            key={question.prompt}
            index={index}
            question={question}
            lang="zh-CN"
            translation={showMeaning ? question.vi : undefined}
            selected={choices[index]}
            onSelect={choice => onChange({ ...answers, [part]: { ...choices, [index]: choice } })}
          />
        ))}
      </section>
    );
  }

  return (
    <div className={styles.quiz}>
      {renderPart('listening')}
      {renderPart('reading')}
      {discussion && (
        <section className={styles.part} aria-label="Thảo luận">
          <h3><Icon name="chat" size={20} />Thảo luận</h3>
          <strong lang="zh-CN">{discussion.zh}</strong>
          {showMeaning && <p className={styles.hint}>{discussion.vi}</p>}
        </section>
      )}
    </div>
  );
}
