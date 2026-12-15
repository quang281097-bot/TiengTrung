'use client';

import type { PassageActivities } from '../../data/hsk2Types';
import Icon from '../ui/Icon';
import TextbookChoiceExercise, { type ChoiceProgress } from './TextbookChoiceExercise';
import styles from './PassageQuiz.module.css';

type Answers = Partial<Record<'listening' | 'reading', ChoiceProgress>>;
export type LessonPassageAnswers = Record<number, Answers>;

export default function PassageQuiz({
  activities, answers = {}, onChange, narrative, showPinyin, showMeaning, audioTrackLabel, playing, onPlay,
}: {
  activities: PassageActivities;
  answers?: Answers;
  onChange: (answers: Answers) => void;
  narrative: boolean;
  showPinyin: boolean;
  showMeaning: boolean;
  audioTrackLabel: string;
  playing: boolean;
  onPlay: () => void;
}) {
  const { listening, reading, discussion } = activities;

  return (
    <div className={styles.quiz}>
      <TextbookChoiceExercise
        title="Nghe hiểu"
        instructionZh={narrative ? '听两遍课文，选择正确答案。' : '听两遍对话，选择正确答案。'}
        instructionVi={narrative
          ? 'Nghe bài khóa hai lần và chọn đáp án đúng.'
          : 'Nghe hội thoại hai lần và chọn đáp án đúng.'}
        questions={listening}
        showPinyin={showPinyin}
        showMeaning={showMeaning}
        audioTrackLabel={audioTrackLabel}
        playing={playing}
        onPlay={onPlay}
        progress={answers.listening}
        onChange={progress => onChange({ ...answers, listening: progress })}
      />
      {reading.length > 0 && (
        <TextbookChoiceExercise
          title="Đọc hiểu"
          instructionZh={narrative ? '朗读课文，选择正确答案。' : '分角色朗读对话，选择正确答案。'}
          instructionVi={narrative
            ? 'Đọc to bài khóa rồi chọn đáp án đúng.'
            : 'Phân vai đọc hội thoại rồi chọn đáp án đúng.'}
          questions={reading}
          showPinyin={showPinyin}
          showMeaning={showMeaning}
          progress={answers.reading}
          onChange={progress => onChange({ ...answers, reading: progress })}
        />
      )}
      {discussion && (
        <section className={styles.discussion} aria-label="Thảo luận">
          <h3><Icon name="chat" size={20} />Thảo luận</h3>
          <strong lang="zh-CN">{discussion.zh}</strong>
          {showMeaning && <p>{discussion.vi}</p>}
        </section>
      )}
    </div>
  );
}
